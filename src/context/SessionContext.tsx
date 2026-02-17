import React, { createContext, useContext, useState, useEffect } from "react";
import { type AccessClaims } from "@/lib/jwt";
import { toast } from "sonner";

interface SessionContextType {
  user: AccessClaims | null;
  isAuthenticated: boolean;
  login: () => void;
  logout: () => void;
  enroll: () => void;
  isLoading: boolean;
}

export const SessionContext = createContext<SessionContextType | undefined>(
  undefined,
);

// Development Fallback User
const DEV_USER: AccessClaims = {
  email: "dev@vera.local",
  sub: "dev-user-123",
  name: "Dev User",
  access_role: "admin",
  device_posture: "managed",
  exp: Date.now() / 1000 + 3600,
};

export function SessionProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AccessClaims | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const initSession = async () => {
      // 1. Check if we are in an environment that supports Access
      const hostname = window.location.hostname;
      const isLocalhost = hostname.includes("localhost");
      const isAppDomain = hostname.startsWith("app.");

      // Optimization: Don't even try to fetch auth on public domains
      if (!isAppDomain && !isLocalhost) {
        setUser(null);
        setIsLoading(false);
        return;
      }

      const hasManualLogout = localStorage.getItem("vfg_manual_logout");

      try {
        const response = await fetch("/api/auth/me");

        if (response.ok) {
          const realUser = await response.json();
          setUser(realUser);
          localStorage.removeItem("vfg_manual_logout");
        } else if (isLocalhost) {
          if (hasManualLogout) {
            console.log("Manual logout detected. Staying logged out.");
            setUser(null);
          } else if (import.meta.env.DEV) {
            console.log("Using Dev User (Localhost Fallback)");
            setUser(DEV_USER);
          } else {
            console.warn(
              "Localhost detected but not in DEV mode. No fallback user.",
            );
            setUser(null);
          }
        } else {
          setUser(null);
        }
      } catch (err) {
        console.warn("Session check failed:", err);
        if (isLocalhost && !hasManualLogout && import.meta.env.DEV) {
          setUser(DEV_USER);
        }
      } finally {
        setIsLoading(false);
      }
    };

    initSession();
  }, []);

  const login = () => {
    localStorage.removeItem("vfg_manual_logout");

    if (window.location.pathname === "/") {
      window.location.href = "/internal";
    } else {
      window.location.reload();
    }
  };

  const logout = () => {
    // Set flag so we don't auto-login immediately on reload (for localhost dev)
    localStorage.setItem("vfg_manual_logout", "true");
    setUser(null);

    const isLocalhost = window.location.hostname.includes("localhost");

    if (isLocalhost) {
      toast.info("Session Ended", { description: "You have been logged out." });
      window.location.href = "/";
    } else {
      // On staging/prod, clear the Cloudflare Access JWT cookie via the built-in logout endpoint
      window.location.href = "/cdn-cgi/access/logout";
    }
  };

  const enroll = () => {
    // WARP enrollment is external
    window.open("https://one.dash.cloudflare.com", "_blank");
  };

  return (
    <SessionContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        login,
        logout,
        enroll,
        isLoading,
      }}
    >
      {children}
    </SessionContext.Provider>
  );
}

export function useSession() {
  const context = useContext(SessionContext);
  if (context === undefined) {
    throw new Error("useSession must be used within a SessionProvider");
  }
  return context;
}
