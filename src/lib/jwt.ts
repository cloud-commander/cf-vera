/**
 * Simple JWT simulation for the ZTNA PoC.
 * In a real environment, this would verify Cloudflare Access signatures.
 */

export interface AccessClaims {
  sub: string;
  email: string;
  name: string;
  access_role: "staff" | "contractor" | "admin";
  device_posture: "managed" | "unmanaged";
  exp: number;
}

export function parseSimulatedJWT(token: string): AccessClaims | null {
  try {
    const parts = token.split(".");
    if (parts.length !== 3) return null;

    // In demo mode, we just decode the payload
    const payload = JSON.parse(atob(parts[1]));
    return payload as AccessClaims;
  } catch {
    return null;
  }
}

export function createSimulatedJWT(claims: Partial<AccessClaims>): string {
  if (!import.meta.env.DEV) {
    throw new Error("Simulated JWTs are only available in development mode.");
  }

  const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
  const payload = btoa(
    JSON.stringify({
      sub: "user@example.com",
      email: "user@example.com",
      name: "Demo User",
      access_role: "staff",
      device_posture: "unmanaged",
      exp: Math.floor(Date.now() / 1000) + 60 * 60, // 1h
      ...claims,
    }),
  );
  const signature = btoa("simulated-signature");
  return `${header}.${payload}.${signature}`;
}
