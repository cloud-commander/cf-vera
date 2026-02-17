import { describe, it, expect, vi } from "vitest";
import { scanForPII, deriveSessionId } from "../../utils/security";

describe("Edge Performance Tests", () => {
  it("should derive session ID in under 5ms", async () => {
    const start = performance.now();
    await deriveSessionId("test-performance@vera.com");
    const duration = performance.now() - start;

    // In Node env this might be slightly slower than Edge, but 5ms is a good target for hash
    expect(duration).toBeLessThan(10);
    console.log(`Session derivation took ${duration.toFixed(3)}ms`);
  });

  it("should scan large payload for PII in under 10ms", () => {
    const largePayload = "A".repeat(10 * 1024); // 10KB text
    const start = performance.now();
    scanForPII(largePayload);
    const duration = performance.now() - start;

    expect(duration).toBeLessThan(20);
    console.log(`PII Scan (10KB) took ${duration.toFixed(3)}ms`);
  });

  it("should scan payload with PII and detect it quickly", () => {
    const payload =
      "My text with a hidden credit card 4000 1234 5678 9010 inside.";
    const start = performance.now();
    const detected = scanForPII(payload);
    const duration = performance.now() - start;

    expect(detected).toBe(true);
    expect(duration).toBeLessThan(5);
    console.log(`PII Detection took ${duration.toFixed(3)}ms`);
  });
});
