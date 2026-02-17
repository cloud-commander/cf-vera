import { describe, it, expect } from "vitest";
import { scanForPII, deriveSessionId } from "./security";

describe("Security Utils", () => {
  describe("scanForPII", () => {
    it("should allow safe text", () => {
      expect(scanForPII("Hello world, this is a safe message.")).toBe(false);
    });

    it("should detect UK National Insurance Numbers", () => {
      expect(scanForPII("My NI number is AB 12 34 56 A")).toBe(true);
      expect(scanForPII("AB123456A")).toBe(true);
    });

    it("should detect Sort Codes", () => {
      expect(scanForPII("My sort code is 12-34-56")).toBe(true);
    });

    it("should detect Credit Card numbers", () => {
      expect(scanForPII("1234 5678 1234 5678")).toBe(true);
      expect(scanForPII("1234-5678-1234-5678")).toBe(true);
    });

    it("should block excessively long text (ReDoS protection)", () => {
      const longText = "a".repeat(5001);
      expect(scanForPII(longText)).toBe(true);
    });
  });

  describe("deriveSessionId", () => {
    it("should generate deterministic hash from email", async () => {
      const email = "test@example.com";
      const id1 = await deriveSessionId(email);
      const id2 = await deriveSessionId(email);
      expect(id1).toBe(id2);
      expect(id1).toMatch(/^[0-9a-f]{64}$/); // SHA-256 hex string length
    });

    it("should generate different hashes for different emails", async () => {
      const id1 = await deriveSessionId("a@example.com");
      const id2 = await deriveSessionId("b@example.com");
      expect(id1).not.toBe(id2);
    });
  });
});
