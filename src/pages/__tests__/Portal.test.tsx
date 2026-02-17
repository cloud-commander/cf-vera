import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Portal } from "../Portal";
import { MemoryRouter } from "react-router-dom";
import { SessionContext } from "@/context/SessionContext";
import { ExperienceContext } from "@/context/ExperienceContext";
import { HelmetProvider } from "react-helmet-async";

// Mock dependencies
const mockTriggerMoment = vi.fn();

const renderPortal = (isAuthenticated: boolean) => {
  return render(
    <SessionContext.Provider
      value={{
        isAuthenticated,
        user: isAuthenticated
          ? {
              name: "Test User",
              email: "test@example.com",
              sub: "test-sub",
              access_role: "staff",
              device_posture: "managed",
              exp: 123,
            }
          : null,
        login: vi.fn(),
        logout: vi.fn(),
        isLoading: false,
        enroll: vi.fn(),
      }}
    >
      <ExperienceContext.Provider
        value={{
          triggerMoment: mockTriggerMoment,
          activeMoment: null,
          dismissMoment: vi.fn(),
          completedMoments: new Set(),
          resetProgress: vi.fn(),
          persona: "staff",
          setPersona: vi.fn(),
        }}
      >
        <HelmetProvider>
          <MemoryRouter>
            <Portal />
          </MemoryRouter>
        </HelmetProvider>
      </ExperienceContext.Provider>
    </SessionContext.Provider>,
  );
};

describe("Portal Page", () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows loading state when not authenticated", () => {
    renderPortal(false);
    expect(
      screen.getByText("Authenticating via Cloudflare Access..."),
    ).toBeInTheDocument();
  });

  it("shows dashboard content when authenticated", () => {
    renderPortal(true);
    // Check for main header
    expect(screen.getByText("Vera Intranet")).toBeInTheDocument();
    // Check for links
    expect(screen.getByText("Digital Workspace")).toBeInTheDocument();
    expect(screen.getByText("ROI Calculator")).toBeInTheDocument();
  });

  it("triggers welcome moment on authentication", () => {
    renderPortal(true);
    expect(mockTriggerMoment).toHaveBeenCalledWith("portal-welcome");
  });

  it("does not trigger welcome moment if not authenticated", () => {
    renderPortal(false);
    expect(mockTriggerMoment).not.toHaveBeenCalled();
  });
});
