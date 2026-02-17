import {
  render,
  screen,
  fireEvent,
  act,
  waitFor,
} from "@testing-library/react";
import { describe, it, expect, vi, beforeEach } from "vitest";
import { HRBot } from "../HRBot";
import { useSession } from "@/context/SessionContext";
import { useExperience } from "@/context/ExperienceContext";
import type { Mock } from "vitest";

// Mock modules
vi.mock("@/context/SessionContext", () => ({
  useSession: vi.fn(),
}));

vi.mock("@/context/ExperienceContext", () => ({
  useExperience: vi.fn(),
}));

describe("HRBot Component", () => {
  let mockTrigger: Mock;
  let mockWSInstance: any;

  beforeEach(() => {
    vi.clearAllMocks();
    mockTrigger = vi.fn();
    (useExperience as unknown as Mock).mockReturnValue({
      triggerMoment: mockTrigger,
    });
    (useSession as unknown as Mock).mockReturnValue({
      isAuthenticated: true,
      user: { email: "test@example.com", name: "Test User" },
    });

    mockWSInstance = null;

    const MockWS = vi.fn().mockImplementation(function (this: any) {
      this.readyState = 1; // OPEN
      this.send = vi.fn();
      this.close = vi.fn();
      this.onopen = null;
      this.onmessage = null;
      this.onclose = null;
      mockWSInstance = this;
      // Simulate onopen
      Promise.resolve().then(() => this.onopen?.());
    });

    (MockWS as any).CONNECTING = 0;
    (MockWS as any).OPEN = 1;
    (MockWS as any).CLOSING = 2;
    (MockWS as any).CLOSED = 3;

    vi.stubGlobal("WebSocket", MockWS);
  });

  const openBot = async () => {
    await act(async () => {
      render(<HRBot />);
    });
    const toggleBtn = screen.getByTestId("hr-bot-toggle");
    await act(async () => {
      fireEvent.click(toggleBtn);
    });

    // Wait for the bot to be visible
    await waitFor(() =>
      expect(screen.getByText(/Vera Assistant/i)).toBeInTheDocument(),
    );

    // The useEffect that connects WS should run now
    await waitFor(() => expect(window.WebSocket).toHaveBeenCalled());
  };

  it("renders nothing when not authenticated", () => {
    (useSession as unknown as Mock).mockReturnValue({ isAuthenticated: false });
    const { container } = render(<HRBot />);
    expect(container).toBeEmptyDOMElement();
  });

  it("opens and connects WebSocket when clicked", async () => {
    await openBot();
    expect(window.WebSocket).toHaveBeenCalledWith(
      expect.stringContaining("test%40example.com"),
    );
  });

  it("handles incoming messages including processing and assistant", async () => {
    await openBot();

    await act(async () => {
      mockWSInstance.onmessage?.({
        data: JSON.stringify({ status: "processing" }),
      });
    });
    expect(screen.getByTestId("hr-bot-typing")).toBeInTheDocument();

    await act(async () => {
      mockWSInstance.onmessage?.({
        data: JSON.stringify({ content: "Hello from Bot", role: "assistant" }),
      });
    });

    expect(screen.getByText("Hello from Bot")).toBeInTheDocument();
    expect(screen.queryByTestId("hr-bot-typing")).toBeNull();
  });

  it("handles errors and triggers narrative residency", async () => {
    await openBot();

    await act(async () => {
      mockWSInstance.onmessage?.({
        data: JSON.stringify({ error: true, message: "DLP Blocked Data" }),
      });
    });

    expect(screen.getByText(/DLP Blocked Data/i)).toBeInTheDocument();
    expect(mockTrigger).toHaveBeenCalledWith("data-residency");
  });

  it("sends messages and triggers cost control on first message", async () => {
    await openBot();

    const input = screen.getByTestId("hr-bot-input");
    const submitBtn = screen.getByTestId("hr-bot-submit");

    fireEvent.change(input, { target: { value: "How much is my bonus?" } });

    await act(async () => {
      fireEvent.click(submitBtn);
    });

    expect(mockWSInstance.send).toHaveBeenCalledWith("How much is my bonus?");
    expect(mockTrigger).toHaveBeenCalledWith("ai-cost-control");
    expect(screen.getByText("How much is my bonus?")).toBeInTheDocument();
  });

  it("handles reporting false positives", async () => {
    await openBot();

    await act(async () => {
      mockWSInstance.onmessage?.({
        data: JSON.stringify({ error: true, message: "Blocked" }),
      });
    });

    const reportBtn = await screen.findByTestId("hr-bot-report");
    fireEvent.click(reportBtn);

    expect(
      screen.getByText(/Flagged for security review/i),
    ).toBeInTheDocument();
  });

  it("closes WebSocket on close button click", async () => {
    await openBot();

    const closeBtn = screen.getByTestId("hr-bot-close");
    await act(async () => {
      fireEvent.click(closeBtn);
    });

    expect(mockWSInstance.close).toHaveBeenCalled();
  });

  it("handles WebSocket onclose event", async () => {
    await openBot();

    await act(async () => {
      mockWSInstance.onclose?.();
    });

    // Now try to send a message, it should reconnect
    const input = screen.getByTestId("hr-bot-input");
    const submitBtn = screen.getByTestId("hr-bot-submit");

    fireEvent.change(input, { target: { value: "Re-connect test" } });

    await act(async () => {
      fireEvent.click(submitBtn);
    });

    // Should have called WebSocket constructor again
    expect(window.WebSocket).toHaveBeenCalledTimes(2);
  });

  it("returns early if socket is already open", async () => {
    await openBot();
    const callCount = (window.WebSocket as unknown as Mock).mock.calls.length;

    // Trigger send message when socket is open
    const input = screen.getByTestId("hr-bot-input");
    const submitBtn = screen.getByTestId("hr-bot-submit");
    fireEvent.change(input, { target: { value: "Repeat test" } });
    await act(async () => {
      fireEvent.click(submitBtn);
    });

    // Should NOT have called WebSocket constructor again
    expect(window.WebSocket).toHaveBeenCalledTimes(callCount);
  });

  it("handles environment-specific host logic", async () => {
    // Mock location to NOT include localhost:5173
    const originalLocation = window.location;
    Object.defineProperty(window, "location", {
      writable: true,
      value: { ...originalLocation, host: "production.com" },
    });

    await openBot();

    expect(window.WebSocket).toHaveBeenCalledWith(
      expect.stringContaining("production.com"),
    );

    // Reset location
    Object.defineProperty(window, "location", {
      writable: true,
      value: originalLocation,
    });
  });

  it("attempts to reconnect if sending message when socket is null", async () => {
    await openBot();
    // Simulate socket closing and ref being nulled
    await act(async () => {
      mockWSInstance.onclose?.();
    });

    const input = screen.getByTestId("hr-bot-input");
    const submitBtn = screen.getByTestId("hr-bot-submit");
    fireEvent.change(input, { target: { value: "Reconnect test" } });

    await act(async () => {
      fireEvent.click(submitBtn);
    });

    // Should have called WebSocket again
    expect(window.WebSocket).toHaveBeenCalledTimes(2);
  });
});
