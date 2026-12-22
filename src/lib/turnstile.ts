const VERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

/** Server-side Turnstile token verification. */
export async function verifyTurnstile(secret: string, token: string, ip?: string): Promise<boolean> {
  if (!token || token.length > 2048) return false;
  const body = new FormData();
  body.append("secret", secret);
  body.append("response", token);
  if (ip) body.append("remoteip", ip);
  try {
    const res = await fetch(VERIFY_URL, { method: "POST", signal: AbortSignal.timeout(8000), body });
    if (!res.ok) return false;
    const result = (await res.json()) as { success?: boolean; "error-codes"?: string[] };
    if (!result.success) console.warn("[turnstile] verification failed", result["error-codes"]);
    return Boolean(result.success);
  } catch (err) {
    console.error("[turnstile] verification request failed", err);
    return false;
  }
}
