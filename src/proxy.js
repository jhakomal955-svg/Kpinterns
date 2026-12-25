import { NextResponse } from 'next/server';

const JWT_SECRET = process.env.JWT_SECRET || "kp_interns_jwt_secret_key_2026_secure";

// In-memory store to track contact form POST submissions by IP address
const rateLimitMap = new Map();

function checkInMemoryRateLimit(ip, limit, windowSeconds) {
  const now = Date.now();
  let timestamps = rateLimitMap.get(ip) || [];
  timestamps = timestamps.filter(t => now - t < windowSeconds * 1000);
  
  if (timestamps.length >= limit) {
    return false;
  }
  
  timestamps.push(now);
  rateLimitMap.set(ip, timestamps);
  return true;
}

async function checkRedisRateLimit(ip, limit = 3, windowSeconds = 3600) {
  const url = process.env.UPSTASH_REDIS_REST_URL;
  const token = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (!url || !token) {
    // Fall back to in-memory Map
    return checkInMemoryRateLimit(ip, limit, windowSeconds);
  }

  try {
    const key = `ratelimit:contact:${ip}`;
    // Perform pipelined INCR and TTL
    const res = await fetch(`${url}/pipeline`, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify([
        ["INCR", key],
        ["TTL", key]
      ]),
    });

    if (!res.ok) {
      console.warn("⚠️ Upstash Redis rate limit request failed. Falling back to in-memory limit.");
      return checkInMemoryRateLimit(ip, limit, windowSeconds);
    }

    const [incrResult, ttlResult] = await res.json();
    const currentCount = incrResult.result;
    const ttl = ttlResult.result;

    // If it's the first request, set the expire time
    if (currentCount === 1 || ttl === -1) {
      await fetch(`${url}/EXPIRE/${key}/${windowSeconds}`, {
        method: "POST",
        headers: { Authorization: `Bearer ${token}` }
      });
    }

    return currentCount <= limit;
  } catch (err) {
    console.error("❌ Redis rate limit error:", err);
    return checkInMemoryRateLimit(ip, limit, windowSeconds);
  }
}

// Edge-safe Base64URL decoder
function base64urlToBytes(base64url) {
  let base64 = base64url.replace(/-/g, '+').replace(/_/g, '/');
  while (base64.length % 4) {
    base64 += '=';
  }
  try {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  } catch (e) {
    return null;
  }
}

// Edge-safe JWT Verification
async function verifyJWT(token, secret) {
  try {
    const parts = token.split('.');
    if (parts.length !== 3) return null;

    const [headerB64, payloadB64, signatureB64] = parts;

    const encoder = new TextEncoder();
    const data = encoder.encode(`${headerB64}.${payloadB64}`);
    const keyData = encoder.encode(secret);

    const key = await crypto.subtle.importKey(
      'raw',
      keyData,
      { name: 'HMAC', hash: 'SHA-256' },
      false,
      ['verify']
    );

    const signatureBin = base64urlToBytes(signatureB64);
    if (!signatureBin) return null;

    const isValid = await crypto.subtle.verify(
      'HMAC',
      key,
      signatureBin,
      data
    );

    if (!isValid) return null;

    const payloadBin = base64urlToBytes(payloadB64);
    if (!payloadBin) return null;

    const payloadStr = new TextDecoder().decode(payloadBin);
    const payload = JSON.parse(payloadStr);

    if (payload.exp && Date.now() >= payload.exp * 1000) {
      return null;
    }

    return payload;
  } catch (err) {
    return null;
  }
}

export async function proxy(request) {
  const { pathname } = request.nextUrl;

  // Only apply to /api/ routes
  if (!pathname.startsWith('/api/')) {
    return NextResponse.next();
  }

  // Apply rate limiting to POST /api/contact to prevent database overloading by spammers
  if (pathname === '/api/contact' && request.method === 'POST') {
    const isTest = 
      process.env.PLAYWRIGHT_TEST === "true" || 
      process.env.NODE_ENV === "test" ||
      request.headers.get('x-playwright-test') === 'true';
    if (!isTest) {
      const ip = request.ip || request.headers.get('x-forwarded-for')?.split(',')[0] || '127.0.0.1';
      const isAllowed = await checkRedisRateLimit(ip, 3, 3600);
      
      if (!isAllowed) {
        return new NextResponse(
          JSON.stringify({ error: 'You have submitted too many messages. Please try again after some time.' }),
          { status: 429, headers: { 'content-type': 'application/json' } }
        );
      }
    }
  }

  // 1. Identify public routes that NEVER need auth
  const isPublicRoute = 
    (pathname.startsWith('/api/auth/') && pathname !== '/api/auth/verify') ||
    pathname === '/api/user/login' ||
    pathname === '/api/admin/login' ||
    pathname === '/api/user/forgot-password' ||
    pathname === '/api/admin/forgot-password' ||
    pathname.startsWith('/api/otp/') ||
    pathname === '/api/verify' ||
    pathname === '/api/payment/order' ||
    pathname === '/api/payment/verify' ||
    pathname === '/api/partner-students/register' ||
    pathname === '/api/partner-students/search' ||
    pathname === '/api/coupon/validate' ||
    pathname === '/api/leads/capture' ||
    (pathname === '/api/cloudinary' && request.nextUrl.searchParams.get('public') === 'true') ||
    (pathname === '/api/user' && request.method === 'POST') ||
    (pathname === '/api/admin' && request.method === 'POST') ||
    (pathname === '/api/contact' && request.method === 'POST') ||
    (pathname === '/api/testimonial' && request.method === 'GET') ||
    (pathname === '/api/course' && request.method === 'GET') ||
    (pathname === '/api/internship' && request.method === 'GET') ||
    (pathname === '/api/internship-cover' && request.method === 'GET') ||
    pathname === '/api/migrate-storage';

  const authHeader = request.headers.get('authorization');
  
  // 2. Process authorization header if present
  if (authHeader && authHeader.startsWith('Bearer ')) {
    const token = authHeader.split(' ')[1];
    const decoded = await verifyJWT(token, JWT_SECRET);
    if (decoded) {
      const requestHeaders = new Headers(request.headers);
      requestHeaders.set('x-user-id', decoded._id || '');
      requestHeaders.set('x-user-email', decoded.email || '');
      requestHeaders.set('x-user-role', decoded.role || '');
      return NextResponse.next({
        request: {
          headers: requestHeaders,
        },
      });
    } else {
      // Token is present but expired or invalid.
      // ONLY reject if the route is NOT public.
      if (!isPublicRoute) {
        return new NextResponse(
          JSON.stringify({ error: 'Authentication token is invalid or expired. Please login again.' }),
          { status: 401, headers: { 'content-type': 'application/json' } }
        );
      }
    }
  }

  // 3. If no auth header (or invalid token on a public route), enforce auth only on private routes
  if (!isPublicRoute) {
    return new NextResponse(
      JSON.stringify({ error: 'Authentication token missing. Please login again.' }),
      { status: 401, headers: { 'content-type': 'application/json' } }
    );
  }

  return NextResponse.next();
}

// Config to specify matching routes
export const config = {
  matcher: '/api/:path*',
};
