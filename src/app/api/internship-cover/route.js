/**
 * Dynamic Internship & Course Cover Image Generator
 * Generates original 16:9 SVG cover artwork tailored to each programme's title, domain, mode, and duration.
 */

const PALETTES = [
  { bg1: "#1e1b4b", bg2: "#4338ca", accent: "#fcd34d", glow: "#06b6d4" },
  { bg1: "#0f172a", bg2: "#3730a3", accent: "#fcd34d", glow: "#818cf8" },
  { bg1: "#172554", bg2: "#1d4ed8", accent: "#fcd34d", glow: "#38bdf8" },
  { bg1: "#064e3b", bg2: "#047857", accent: "#fcd34d", glow: "#34d399" },
  { bg1: "#134e4a", bg2: "#0f766e", accent: "#fcd34d", glow: "#2dd4bf" },
  { bg1: "#3b0764", bg2: "#6d28d9", accent: "#fcd34d", glow: "#c084fc" },
];

function hashString(str) {
  let hash = 2166136261;
  for (let i = 0; i < str.length; i++) {
    hash ^= str.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function escapeXml(text) {
  return String(text || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function wrapTitle(title, maxCharsPerLine = 26, maxLines = 3) {
  const words = String(title || "Training & Internship")
    .trim()
    .split(/\s+/)
    .filter(Boolean);
  const lines = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= maxCharsPerLine) {
      current = candidate;
    } else {
      if (current) lines.push(current);
      current = word;
      if (lines.length === maxLines) break;
    }
  }

  if (current && lines.length < maxLines) {
    lines.push(current);
  }

  if (lines.length === maxLines) {
    const joined = lines.join(" ");
    if (words.join(" ").length > joined.length) {
      const last = lines[maxLines - 1];
      lines[maxLines - 1] =
        last.length > maxCharsPerLine - 3
          ? `${last.slice(0, maxCharsPerLine - 3)}...`
          : `${last}...`;
    }
  }

  return lines.length ? lines : ["Training & Internship"];
}

export async function GET(request) {
  const { searchParams } = new URL(request.url);
  const title = (searchParams.get("title") || "Industrial Training & Internship").trim();
  const domain = (searchParams.get("domain") || "Skill Programme").trim();
  const mode = (searchParams.get("mode") || "Online").trim();
  const duration = (searchParams.get("duration") || "120 Hours").trim();

  const seed = hashString(`${title}|${domain}`);
  const palette = PALETTES[seed % PALETTES.length];
  const lines = wrapTitle(title);

  const fontSize = lines.length >= 3 ? 32 : lines.length === 2 ? 38 : 42;
  const lineHeight = fontSize * 1.22;
  const totalTextHeight = lines.length * lineHeight;
  const startY = Math.round(234 - totalTextHeight / 2 + fontSize * 0.78);
  const eyebrowY = Math.max(126, startY - fontSize - 8);

  const titleSvg = lines
    .map(
      (line, idx) =>
        `<text x="56" y="${Math.round(startY + idx * lineHeight)}" fill="#ffffff" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="${fontSize}" font-weight="800" letter-spacing="-0.02em">${escapeXml(line)}</text>`
    )
    .join("");

  const rawDomain = domain.length > 38 ? `${domain.slice(0, 35)}...` : domain;
  const safeDomainUpper = escapeXml(rawDomain.toUpperCase());

  const rawMeta = `${mode} • ${duration}`;
  const safeMeta = escapeXml(rawMeta);
  const metaBadgeWidth = Math.min(250, Math.max(125, rawMeta.length * 8.1 + 34));
  const metaBadgeX = 744 - metaBadgeWidth;

  const footerLabel =
    duration.toLowerCase() === "course"
      ? "Verified Skill Course"
      : "Verified 120-Hour Training & Internship";

  const svg = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450" viewBox="0 0 800 450" role="img" aria-label="${escapeXml(title)}">
  <defs>
    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${palette.bg1}" />
      <stop offset="100%" stop-color="${palette.bg2}" />
    </linearGradient>
    <radialGradient id="orb1" cx="85%" cy="22%" r="55%">
      <stop offset="0%" stop-color="${palette.glow}" stop-opacity="0.3" />
      <stop offset="100%" stop-color="${palette.glow}" stop-opacity="0" />
    </radialGradient>
    <radialGradient id="orb2" cx="15%" cy="85%" r="45%">
      <stop offset="0%" stop-color="${palette.accent}" stop-opacity="0.18" />
      <stop offset="100%" stop-color="${palette.accent}" stop-opacity="0" />
    </radialGradient>
    <pattern id="grid" width="32" height="32" patternUnits="userSpaceOnUse">
      <path d="M 32 0 L 0 0 0 32" fill="none" stroke="#ffffff" stroke-opacity="0.05" stroke-width="1" />
    </pattern>
  </defs>

  <rect width="800" height="450" fill="url(#bg)" />
  <rect width="800" height="450" fill="url(#grid)" />
  <rect width="800" height="450" fill="url(#orb1)" />
  <rect width="800" height="450" fill="url(#orb2)" />

  <rect x="0" y="0" width="8" height="450" fill="${palette.accent}" />
  <circle cx="710" cy="110" r="88" fill="none" stroke="#ffffff" stroke-opacity="0.1" stroke-width="1.5" />
  <circle cx="710" cy="110" r="54" fill="none" stroke="${palette.accent}" stroke-opacity="0.25" stroke-width="1.5" />

  <!-- Top-Right Mode & Duration Pill (inside safe zone for h-48 object-cover cards) -->
  <rect x="${metaBadgeX}" y="66" width="${metaBadgeWidth}" height="32" rx="16" fill="${palette.accent}" />
  <text x="${metaBadgeX + metaBadgeWidth / 2}" y="87" text-anchor="middle" fill="#0f172a" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="800">${safeMeta}</text>

  <!-- Domain Eyebrow -->
  <rect x="56" y="${eyebrowY - 12}" width="26" height="3" rx="1.5" fill="${palette.accent}" />
  <text x="92" y="${eyebrowY - 7}" fill="${palette.accent}" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="800" letter-spacing="0.08em">${safeDomainUpper}</text>

  <!-- Programme Title -->
  ${titleSvg}

  <!-- Bottom Footer (inside safe zone for h-48 object-cover cards) -->
  <line x1="56" y1="334" x2="744" y2="334" stroke="#ffffff" stroke-opacity="0.16" stroke-width="1" />
  <rect x="56" y="348" width="28" height="28" rx="7" fill="${palette.accent}" />
  <text x="70" y="367" text-anchor="middle" fill="#0f172a" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="13" font-weight="900">KP</text>
  <text x="96" y="367" fill="#ffffff" fill-opacity="0.95" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="16" font-weight="800">KpInterns</text>
  <text x="190" y="367" fill="#ffffff" fill-opacity="0.7" font-family="system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="14" font-weight="600">• ${escapeXml(footerLabel)}</text>
</svg>`;

  return new Response(svg, {
    status: 200,
    headers: {
      "Content-Type": "image/svg+xml; charset=utf-8",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
    },
  });
}
