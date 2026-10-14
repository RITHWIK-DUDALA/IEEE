'use server';

// Simple in-memory rate limiting map: ipOrKey -> { count, lockUntil }
const rateLimitMap = new Map<string, { count: number; lockUntil: number }>();

// Helper to clean expired rate limit entries
function cleanupRateLimit() {
  const now = Date.now();
  for (const [key, val] of rateLimitMap.entries()) {
    if (val.lockUntil < now && val.count === 0) {
      rateLimitMap.delete(key);
    }
  }
}

/**
 * Server-side verification for the hackathon problem statements 6-digit access code.
 * The secret passcode is stored on the server and NEVER exposed in client bundles.
 */
export async function verifyPasscodeOnServer(inputCode: string, clientIpKey: string = "default_client"): Promise<{
  success: boolean;
  error?: string;
  cooldownSeconds?: number;
}> {
  cleanupRateLimit();
  const now = Date.now();
  const rateLimit = rateLimitMap.get(clientIpKey) || { count: 0, lockUntil: 0 };

  // Check if locked out due to too many attempts
  if (rateLimit.lockUntil > now) {
    const remaining = Math.ceil((rateLimit.lockUntil - now) / 1000);
    return {
      success: false,
      error: `Too many failed attempts. Security cooldown active for ${remaining}s.`,
      cooldownSeconds: remaining,
    };
  }

  const clean = (inputCode || "").trim();
  if (!clean || clean.length !== 6 || !/^\d{6}$/.test(clean)) {
    return {
      success: false,
      error: "Please enter a valid 6-digit numerical code.",
    };
  }

  // Server-side secret passcode (stored securely on the server)
  const validAccessCode = process.env.HACKATHON_ACCESS_CODE || "141026";

  if (clean === validAccessCode) {
    // Reset rate limiter on success
    rateLimitMap.delete(clientIpKey);
    return { success: true };
  }

  // Failed attempt: increment count
  const newCount = rateLimit.count + 1;
  if (newCount >= 5) {
    // Lock out for 30 seconds after 5 failed attempts
    rateLimitMap.set(clientIpKey, { count: 0, lockUntil: now + 30 * 1000 });
    return {
      success: false,
      error: "Incorrect code. 5 failed attempts reached. Security cooldown active for 30s.",
      cooldownSeconds: 30,
    };
  }

  rateLimitMap.set(clientIpKey, { count: newCount, lockUntil: 0 });
  const attemptsLeft = 5 - newCount;
  return {
    success: false,
    error: `Invalid 6-digit passcode. ${attemptsLeft} attempt${attemptsLeft === 1 ? "" : "s"} remaining before cooldown.`,
  };
}
