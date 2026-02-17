import {
  render,
  screen,
  fireEvent,
  act,
  waitFor,
  within,
} from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import App from "./App";
import React from "react";
import { HelmetProvider } from "react-helmet-async";

// Mock BrowserRouter to use MemoryRouter for stable testing of navigation in jsdom
vi.mock("react-router-dom", async () => {
  const actual = await vi.importActual<any>("react-router-dom");
  return {
    ...actual,
    BrowserRouter: ({ children }: { children: React.ReactNode }) => (
      <actual.MemoryRouter>{children}</actual.MemoryRouter>
    ),
  };
});

describe("Application Integration Flows", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    // Set to desktop size to ensure Nav items (hidden on mobile) are visible
    window.innerWidth = 1280;
    window.innerHeight = 800;
    window.dispatchEvent(new Event("resize"));
  });

  it("renders the Home page initially", () => {
    render(
      <HelmetProvider>
        <App />
      </HelmetProvider>,
    );

    // Ensure no error boundary is shown
    expect(screen.queryByText(/Service Interruption/i)).not.toBeInTheDocument();

    // Home page Hero text - partial match to be safe with split nodes
    expect(screen.getByText(/Future of/i)).toBeInTheDocument();
    expect(screen.getByText(/Global Finance/i)).toBeInTheDocument();
  });

  it("navigates to the About page when clicking a Narrative link", async () => {
    render(
      <HelmetProvider>
        <App />
      </HelmetProvider>,
    );

    // Find link in the header specifically
    const header = await screen.findByRole("banner");
    const aboutLink = within(header).getByRole("link", { name: /Narrative/i });

    await act(async () => {
      fireEvent.click(aboutLink);
    });

    // Wait for the About page content to appear
    await waitFor(
      () => {
        expect(screen.getByText(/A Unified/i)).toBeInTheDocument();
        expect(screen.getByText(/Vision/i)).toBeInTheDocument();
      },
      { timeout: 8000 },
    );
  });

  it("triggers a demo mode toast when clicking non-functional features", async () => {
    render(
      <HelmetProvider>
        <App />
      </HelmetProvider>,
    );

    // Header has the "Contact" button
    const contactButton = screen.getByRole("button", { name: /^Contact$/i });

    fireEvent.click(contactButton);

    // Sonner toasts: Title is "Demo Mode"
    const toastMessage = await screen.findByText(/Demo Mode/i);
    expect(toastMessage).toBeInTheDocument();
  });
});
