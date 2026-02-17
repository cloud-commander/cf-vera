import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { ErrorBoundary } from "./ErrorBoundary";

const ProblemChild = () => {
  throw new Error("Crashed as expected");
};

describe("ErrorBoundary", () => {
  it("renders children when no error occurs", () => {
    render(
      <ErrorBoundary>
        <div>Safe Content</div>
      </ErrorBoundary>,
    );
    expect(screen.getByText("Safe Content")).toBeInTheDocument();
  });

  it("renders the branded fallback when a child crashes", () => {
    // Suppress console.error for expected test failure
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});

    render(
      <ErrorBoundary>
        <ProblemChild />
      </ErrorBoundary>,
    );

    expect(screen.getByText("Service")).toBeInTheDocument();
    expect(screen.getByText(/technical anomaly/i)).toBeInTheDocument();
    expect(screen.getByText("Reference: Error")).toBeInTheDocument();

    consoleSpy.mockRestore();
  });
});
