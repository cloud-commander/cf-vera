// DLP Regex Patterns (UK PII)
const PII_PATTERNS = {
  NI_NUMBER: /[A-CEGHJ-PR-TW-Z][A-CEGHJ-NPR-TW-Z](?:\s*\d){6}\s*[A-D]/i,
  SORT_CODE: /\b\d{2}-\d{2}-\d{2}\b/,
  CREDIT_CARD: /\b(?:\d{4}[-\s]?){3}\d{4}\b/,
};

export function scanForPII(text: string): boolean {
  // Basic ReDoS safety: prevent huge backtracks by limiting length
  if (text.length > 5000) return true; // Aggressive block for unexpected length

  return (
    PII_PATTERNS.NI_NUMBER.test(text) ||
    PII_PATTERNS.SORT_CODE.test(text) ||
    PII_PATTERNS.CREDIT_CARD.test(text)
  );
}

/**
 * Deterministic Session ID generation
 */
export async function deriveSessionId(email: string): Promise<string> {
  const enc = new TextEncoder();
  const hashBuffer = await crypto.subtle.digest("SHA-256", enc.encode(email));
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map((b) => b.toString(16).padStart(2, "0")).join("");
}
