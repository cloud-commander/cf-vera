import { describe, it, expect, vi, beforeEach, afterEach } from "vitest";
import { logger } from "./logger";

describe("Logger Utility", () => {
  beforeEach(() => {
    vi.spyOn(console, "info").mockImplementation(() => {});
    vi.spyOn(console, "warn").mockImplementation(() => {});
    vi.spyOn(console, "error").mockImplementation(() => {});
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("should format info messages correctly", () => {
    logger.info("Test message", { component: "TestComponent" });
    expect(console.info).toHaveBeenCalledWith(
      expect.stringContaining("[INFO] Test message"),
    );
    expect(console.info).toHaveBeenCalledWith(
      expect.stringContaining('{"component":"TestComponent"}'),
    );
  });

  it("should format error messages with context", () => {
    logger.error("Critical failure", { error: "Stack overflow" });
    expect(console.error).toHaveBeenCalledWith(
      expect.stringContaining("[ERROR] Critical failure"),
    );
    expect(console.error).toHaveBeenCalledWith(
      expect.stringContaining('{"error":"Stack overflow"}'),
    );
  });
});
