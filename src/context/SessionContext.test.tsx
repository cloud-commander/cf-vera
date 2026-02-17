import { renderHook, act, waitFor } from "@testing-library/react";
import { describe, it, expect, beforeEach, vi } from "vitest";
import { SessionProvider, useSession } from "./SessionContext";
import React from "react";

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <SessionProvider>{children}</SessionProvider>
);

describe("SessionContext", () => {
  beforeEach(() => {
    localStorage.clear();
    vi.clearAllMocks();
  });

  it("initializes with user if API returns 200", async () => {
    // Mock successful fetch
    const mockUser = {
      email: "real@vera.financial",
      name: "Real User",
      access_role: "admin",
    };
    vi.stubGlobal(
      "fetch",
      vi.fn().mockResolvedValue({
        ok: true,
        json: () => Promise.resolve(mockUser),
      }),
    );

    const { result } = renderHook(() => useSession(), { wrapper });

    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.user).toEqual(mockUser);
    expect(result.current.isAuthenticated).toBe(true);
  });

  it("falls back to dev user on localhost if API fails", async () => {
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));
    // Assuming location.hostname is mocked as localhost in vitest.setup.ts

    const { result } = renderHook(() => useSession(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.user?.email).toBe("dev@vera.local");
  });

  it("stays logged out if manual logout flag is set", async () => {
    localStorage.setItem("vfg_manual_logout", "true");
    vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ ok: false }));

    const { result } = renderHook(() => useSession(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.user).toBeNull();
  });

  it("handles logout across environments", async () => {
    const { result } = renderHook(() => useSession(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    act(() => {
      result.current.logout();
    });

    expect(result.current.user).toBeNull();
    expect(localStorage.getItem("vfg_manual_logout")).toBe("true");

    // Test non-localhost path for logout
    Object.defineProperty(window, "location", {
      value: { hostname: "app.vera.financial", href: "" },
      writable: true,
    });

    act(() => {
      result.current.logout();
    });
    expect(window.location.href).toBe("/cdn-cgi/access/logout");
  });

  it("handles login and clears manual logout flag", async () => {
    localStorage.setItem("vfg_manual_logout", "true");
    const { result } = renderHook(() => useSession(), { wrapper });

    // Ensure we have the reload mock since we overwrite location in other tests
    (window.location as any).reload = vi.fn();

    await act(async () => {
      result.current.login();
    });

    expect(localStorage.getItem("vfg_manual_logout")).toBeNull();
  });

  it("handles enrollment", () => {
    const windowSpy = vi.spyOn(window, "open").mockImplementation(() => null);
    const { result } = renderHook(() => useSession(), { wrapper });

    act(() => {
      result.current.enroll();
    });

    expect(windowSpy).toHaveBeenCalledWith(
      expect.stringContaining("cloudflare.com"),
      "_blank",
    );
    windowSpy.mockRestore();
  });

  it("handles initialization error with fallback", async () => {
    // Merge with existing location to keep mocks
    Object.defineProperty(window, "location", {
      value: { ...window.location, hostname: "localhost" },
      writable: true,
    });
    vi.stubGlobal(
      "fetch",
      vi.fn().mockRejectedValue(new Error("Network Error")),
    );

    const { result } = renderHook(() => useSession(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));

    expect(result.current.user?.email).toBe("dev@vera.local");
  });

  it("returns null user on non-app domains", async () => {
    Object.defineProperty(window, "location", {
      value: { ...window.location, hostname: "www.google.com" },
      writable: true,
    });

    const { result } = renderHook(() => useSession(), { wrapper });
    await waitFor(() => expect(result.current.isLoading).toBe(false));
    expect(result.current.user).toBeNull();
  });

  it("throws error when used outside provider", () => {
    const consoleSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    expect(() => renderHook(() => useSession())).toThrow(
      "useSession must be used within a SessionProvider",
    );
    consoleSpy.mockRestore();
  });
});
