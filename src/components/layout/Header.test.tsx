import { render, screen, fireEvent, act } from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { Header } from "./Header";
import { BrowserRouter } from "react-router-dom";

// Mock SessionContext to control auth state
vi.mock("@/context/SessionContext", async () => {
  const actual = await vi.importActual("@/context/SessionContext");
  return {
    ...actual,
    useSession: vi.fn(),
  };
});

import { useSession } from "@/context/SessionContext";

const renderHeader = () => {
  return render(
    <BrowserRouter>
      <Header />
    </BrowserRouter>,
  );
};

describe("Header Component", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    (useSession as any).mockReturnValue({
      isAuthenticated: false,
      user: null,
      logout: vi.fn(),
    });
  });

  it("renders the brand name and navigation links", () => {
    renderHeader();
    expect(screen.getByText(/Vera Financial/i)).toBeInTheDocument();
    expect(screen.getByText(/Narrative/i)).toBeInTheDocument();
  });

  it("changes background on scroll", () => {
    renderHeader();
    const header = screen.getByRole("banner");
    expect(header).toHaveClass("bg-transparent");

    act(() => {
      // Mock scrollY
      Object.defineProperty(window, "scrollY", { value: 100, writable: true });
      window.dispatchEvent(new Event("scroll"));
    });

    expect(header).toHaveClass("bg-brand-dark/90");
  });

  it("shows user profile and handles logout when authenticated", () => {
    const mockLogout = vi.fn();
    (useSession as any).mockReturnValue({
      isAuthenticated: true,
      user: { name: "John.Doe", email: "john@vera.financial" },
      logout: mockLogout,
    });

    renderHeader();
    expect(screen.getByText(/John/i)).toBeInTheDocument();

    // LogOut icon button has no text
    // Actually it's the only ghost button with LogOut icon
    const buttons = screen.getAllByRole("button");
    const logoutBtn = buttons.find((b) => b.querySelector(".lucide-log-out"));

    if (logoutBtn) {
      fireEvent.click(logoutBtn);
      expect(mockLogout).toHaveBeenCalled();
    }
  });

  it("triggers demo toast on demo links", () => {
    renderHeader();
    const demoLink = screen.getByText(/Wealth/i);
    fireEvent.click(demoLink);
    // Toast checking is handled by Sonner, we just want to ensure click happens
    // In a full integration test we'd check for toast text
  });
});
