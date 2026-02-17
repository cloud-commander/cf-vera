import {
  render,
  screen,
  fireEvent,
  act,
  renderHook,
} from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ExperienceProvider, useExperience } from "./ExperienceContext";
import type { Mock } from "vitest";
import React from "react";

// Mock SessionContext to control roles
vi.mock("./SessionContext", () => {
  const actual = vi.importActual("./SessionContext");
  return {
    ...actual,
    useSession: vi.fn(),
    SessionProvider: ({ children }: { children: React.ReactNode }) => (
      <div>{children}</div>
    ),
  };
});

import { useSession } from "./SessionContext";

const TestComponent = ({ triggerId }: { triggerId?: string }) => {
  const { activeMoment, triggerMoment, dismissMoment, persona } =
    useExperience();
  return (
    <div>
      <div data-testid="persona">{persona}</div>
      <div data-testid="active-moment">{activeMoment?.id || "none"}</div>
      <button onClick={() => triggerId && triggerMoment(triggerId)}>
        Trigger
      </button>
      <button onClick={dismissMoment}>Dismiss</button>
    </div>
  );
};

describe("ExperienceContext", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    localStorage.clear();
  });

  it("derives persona from session role (admin -> architect)", () => {
    (useSession as Mock).mockReturnValue({
      isAuthenticated: true,
      user: { access_role: "admin" },
    });

    render(
      <ExperienceProvider>
        <TestComponent />
      </ExperienceProvider>,
    );

    expect(screen.getByTestId("persona")).toHaveTextContent("architect");
  });

  it("derives persona from session role (contractor -> contractor)", () => {
    (useSession as Mock).mockReturnValue({
      isAuthenticated: true,
      user: { access_role: "contractor" },
    });

    render(
      <ExperienceProvider>
        <TestComponent />
      </ExperienceProvider>,
    );

    expect(screen.getByTestId("persona")).toHaveTextContent("contractor");
  });

  it("triggers a moment and persists progress on dismissal", async () => {
    vi.useFakeTimers();
    (useSession as Mock).mockReturnValue({
      isAuthenticated: false,
      user: null,
    });

    render(
      <ExperienceProvider>
        <TestComponent triggerId="edge-caching" />
      </ExperienceProvider>,
    );

    fireEvent.click(screen.getByText("Trigger"));

    // edge-caching has a delay (2000ms). Advance timers.
    act(() => {
      vi.advanceTimersByTime(2500);
    });

    expect(screen.getByTestId("active-moment")).toHaveTextContent(
      "edge-caching",
    );

    fireEvent.click(screen.getByText("Dismiss"));
    expect(screen.getByTestId("active-moment")).toHaveTextContent("none");

    const saved = JSON.parse(
      localStorage.getItem("vfg_experience_progress") || "[]",
    );
    expect(saved).toContain("edge-caching");
    vi.useRealTimers();
  });

  // Helper wrapper for renderHook
  const wrapper = ({ children }: { children: React.ReactNode }) => (
    <ExperienceProvider>{children}</ExperienceProvider>
  );

  it("respects delay property", () => {
    vi.useFakeTimers();
    const { result } = renderHook(() => useExperience(), { wrapper });

    act(() => {
      result.current.triggerMoment("edge-headers");
      // edge-headers has delay: 1000
    });

    // Should not be active immediately
    expect(result.current.activeMoment).toBeNull();

    act(() => {
      vi.advanceTimersByTime(1500);
    });

    expect(result.current.activeMoment?.id).toBe("edge-headers");
    vi.useRealTimers();
  });

  it("does not trigger invalid moments", () => {
    const { result } = renderHook(() => useExperience(), { wrapper });
    act(() => {
      result.current.triggerMoment("invalid-id");
    });
    expect(result.current.activeMoment).toBeNull();
  });

  it("prevents triggering a completed moment", () => {
    localStorage.setItem(
      "vfg_experience_progress",
      JSON.stringify(["edge-caching"]),
    );
    (useSession as Mock).mockReturnValue({
      isAuthenticated: false,
      user: null,
    });

    render(
      <ExperienceProvider>
        <TestComponent triggerId="edge-caching" />
      </ExperienceProvider>,
    );

    fireEvent.click(screen.getByText("Trigger"));
    expect(screen.getByTestId("active-moment")).toHaveTextContent("none");
  });

  it("respects persona filtering", () => {
    // edge-headers is for ["public", "architect"]
    // staff should not see it

    (useSession as Mock).mockReturnValue({
      isAuthenticated: true,
      user: { access_role: "staff" }, // persona will be "staff"
    });

    render(
      <ExperienceProvider>
        <TestComponent triggerId="edge-headers" />
      </ExperienceProvider>,
    );

    fireEvent.click(screen.getByText("Trigger"));
    expect(screen.getByTestId("active-moment")).toHaveTextContent("none");
  });
});
