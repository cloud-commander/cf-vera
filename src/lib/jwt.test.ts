import { describe, it, expect } from "vitest";
import {
  parseSimulatedJWT,
  createSimulatedJWT,
  type AccessClaims,
} from "./jwt";

describe("Simulated JWT Utility", () => {
  it("creates and parses a simulated JWT", () => {
    const claims: Partial<AccessClaims> = {
      name: "Test User",
      access_role: "admin",
    };
    const token = createSimulatedJWT(claims);
    expect(token).toContain(".");

    const parsed = parseSimulatedJWT(token);
    expect(parsed?.name).toBe("Test User");
    expect(parsed?.access_role).toBe("admin");
    expect(parsed?.sub).toBe("user@example.com"); // default
  });

  it("returns null for invalid tokens", () => {
    expect(parseSimulatedJWT("invalid-token")).toBeNull();
    expect(parseSimulatedJWT("part1.part2")).toBeNull(); // Missing signature part
  });

  it("handles malformed base64 payload", () => {
    // btoa("invalid") = "aW52YWxpZA=="
    // But we need 3 parts
    const malformedPayload = "header." + btoa("{invalid-json}") + ".signature";
    expect(parseSimulatedJWT(malformedPayload)).toBeNull();
  });
});
