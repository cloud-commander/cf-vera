import { render, screen, fireEvent } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { ExperienceOverlay } from "../ExperienceOverlay";
import { useExperience } from "@/context/ExperienceContext";
import type { Mock } from "vitest";

vi.mock("@/context/ExperienceContext", () => ({
  useExperience: vi.fn(),
}));

describe("ExperienceOverlay", () => {
  const mockDismiss = vi.fn();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("renders lesson modal correctly", () => {
    (useExperience as Mock).mockReturnValue({
      activeMoment: {
        id: "test-lesson",
        type: "lesson",
        title: "Test Lesson Title",
        description: "Test lesson description content.",
      },
      dismissMoment: mockDismiss,
    });

    render(<ExperienceOverlay />);

    expect(screen.getByText("Experience Moment")).toBeInTheDocument();
    expect(screen.getByText("Test Lesson Title")).toBeInTheDocument();
    expect(
      screen.getByText("Test lesson description content."),
    ).toBeInTheDocument();
    expect(screen.getByText("Got it")).toBeInTheDocument();
  });

  it("renders assurance sidebar correctly", () => {
    (useExperience as Mock).mockReturnValue({
      activeMoment: {
        id: "test-assurance",
        type: "assurance",
        title: "Security Verified",
        message: "Trust the system.",
        executive: "CTO",
        avatar: "🚀",
      },
      dismissMoment: mockDismiss,
    });

    render(<ExperienceOverlay />);

    expect(screen.getByText("CTO ASSURANCE")).toBeInTheDocument();
    expect(screen.getByText("🚀")).toBeInTheDocument();
    expect(screen.getByText("Security Verified")).toBeInTheDocument();
    expect(screen.getByText("Trust the system.")).toBeInTheDocument();
  });

  it("calls dismissMoment when clicking buttons", () => {
    (useExperience as Mock).mockReturnValue({
      activeMoment: {
        id: "test-lesson",
        type: "lesson",
        title: "Test Lesson",
        description: "Desc",
      },
      dismissMoment: mockDismiss,
    });

    render(<ExperienceOverlay />);
    fireEvent.click(screen.getByText("Got it"));
    expect(mockDismiss).toHaveBeenCalled();
  });
});
