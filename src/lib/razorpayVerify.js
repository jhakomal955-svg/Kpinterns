import crypto from "crypto";
import Razorpay from "razorpay";

/**
 * Verifies a Razorpay payment using HMAC signature first, then falls back to
 * Razorpay's server-side Payments API (handles mobile UPI intent/redirect edge cases
 * where signature or order_id can be dropped or mismatched on client return).
 */
export async function verifyRazorpayPayment({
  razorpay_payment_id,
  razorpay_order_id,
  razorpay_signature,
  expectedAmountRupees = 0,
}) {
  const keySecret = (process.env.RAZORPAY_KEY_SECRET || "").trim();
  const keyId = (process.env.RAZORPAY_KEY_ID || process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID || "").trim();

  if (!keySecret) {
    return { verified: false, status: 500, error: "Razorpay server secret not configured" };
  }

  const paymentId = typeof razorpay_payment_id === "string" ? razorpay_payment_id.trim() : "";
  const orderId = typeof razorpay_order_id === "string" ? razorpay_order_id.trim() : "";
  const signature = typeof razorpay_signature === "string" ? razorpay_signature.trim() : "";

  if (!paymentId) {
    return {
      verified: false,
      status: 400,
      error: "Payment details are required for paid courses/internships",
    };
  }

  // 1. Primary check: Standard Razorpay HMAC-SHA256 signature verification
  if (orderId && signature) {
    const generatedSignature = crypto
      .createHmac("sha256", keySecret)
      .update(`${orderId}|${paymentId}`)
      .digest("hex");

    if (generatedSignature === signature) {
      return { verified: true, method: "signature" };
    }
  }

  // 2. Fallback check: Fetch payment status directly from Razorpay API
  // Mobile UPI intent flows (GPay, PhonePe, Paytm) occasionally return without a matching client signature.
  if (keyId) {
    try {
      const razorpay = new Razorpay({ key_id: keyId, key_secret: keySecret });
      let payment = await razorpay.payments.fetch(paymentId);

      // On mobile UPI intent, status can briefly be "created" right as the user returns to the browser
      if (payment && payment.status === "created") {
        await new Promise((resolve) => setTimeout(resolve, 1500));
        payment = await razorpay.payments.fetch(paymentId);
      }

      const isPaidStatus = payment && (payment.status === "captured" || payment.status === "authorized");
      const orderMatches = !orderId || !payment?.order_id || payment.order_id === orderId;
      const expectedPaise = Math.round(Number(expectedAmountRupees || 0) * 100);
      const amountMatches = expectedPaise <= 0 || Number(payment?.amount || 0) >= expectedPaise - 100;

      if (isPaidStatus && orderMatches && amountMatches) {
        return { verified: true, method: "razorpay_api", payment };
      }

      console.warn("Razorpay API fallback mismatch:", {
        paymentId,
        orderId,
        fetchedOrderId: payment?.order_id,
        status: payment?.status,
        amount: payment?.amount,
        expectedPaise,
      });
    } catch (err) {
      console.error("Razorpay API payment fetch error:", err?.message || err);
    }
  }

  return {
    verified: false,
    status: 400,
    error: "Invalid payment signature verification failed",
  };
}
