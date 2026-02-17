import "@testing-library/jest-dom";
import { cleanup } from "@testing-library/react";
import { afterEach, vi } from "vitest";

// Cleanup after each test case
afterEach(() => {
  cleanup();
});

// Mocking scroll-to behavior for institucional stability
Object.defineProperty(window, "scrollTo", { value: vi.fn(), writable: true });

// Mocking IntersectionObserver
class IntersectionObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
  takeRecords = vi.fn();
}

vi.stubGlobal("IntersectionObserver", IntersectionObserverMock);

// Mocking ResizeObserver for sonner/framer-motion
class ResizeObserverMock {
  observe = vi.fn();
  unobserve = vi.fn();
  disconnect = vi.fn();
}

vi.stubGlobal("ResizeObserver", ResizeObserverMock);

// Mocking matchMedia for sonner
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: vi.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(), // deprecated
    removeListener: vi.fn(), // deprecated
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  })),
});

// Mocking WebSocket for the HRBot
class WebSocketMock {
  onopen = vi.fn();
  onmessage = vi.fn();
  onclose = vi.fn();
  onerror = vi.fn();
  readyState = 1; // OPEN
  send = vi.fn();
  close = vi.fn();
  static OPEN = 1;
}

vi.stubGlobal("WebSocket", WebSocketMock);

// Mocking fetch for SessionContext
const mockFetch = vi.fn().mockImplementation((url) => {
  // Return a valid JSON response for the identity endpoint
  if (url.includes("/api/auth/me")) {
    return Promise.resolve({
      ok: true,
      json: () =>
        Promise.resolve({
          email: "test@vera.financial",
          name: "Test User",
          access_role: "staff",
        }),
    });
  }
  return Promise.resolve({ ok: true });
});
vi.stubGlobal("fetch", mockFetch);

// Ensure relative URLs work in tests by providing a base origin
if (typeof window !== "undefined") {
  const base = "http://localhost:5173";
  const url = new URL(base);
  // Delete the existing location object to bypass read-only restrictions in JSDOM
  delete (window as any).location;
  (window as any).location = {
    href: url.href,
    protocol: url.protocol,
    host: url.host,
    hostname: url.hostname,
    port: url.port,
    pathname: url.pathname,
    search: url.search,
    hash: url.hash,
    origin: url.origin,
    reload: vi.fn(),
    assign: vi.fn(),
    replace: vi.fn(),
    toString: () => base,
  };
}

// Mock scrollIntoView as JSDOM doesn't implement it
if (typeof window !== "undefined") {
  Object.defineProperty(window.HTMLElement.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn(),
  });
}
