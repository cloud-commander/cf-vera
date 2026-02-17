/**
 * Domain Configuration
 *
 * Maps environment to Public and Intranet domains.
 * Used to navigate between the public marketing site and the protected application.
 */

export const DOMAINS = {
  dev: {
    public: "http://localhost:5173",
    app: "http://localhost:5173/internal", // In dev, we just simulate path
  },
  staging: {
    public: "https://vera-staging.cfdemo.link",
    app: "https://app.vera-staging.cfdemo.link",
  },
  production: {
    public: "https://vera.cfdemo.link",
    app: "https://app.vera.cfdemo.link",
  },
};

export function getAppUrl(): string {
  const hostname = window.location.hostname;

  // 1. If already on an app domain, return current origin (prevent loop)
  if (hostname.startsWith("app.")) {
    return window.location.origin;
  }

  // 2. Environment detection
  if (hostname.includes("localhost")) return DOMAINS.dev.app;
  if (hostname.includes("staging")) return DOMAINS.staging.app;
  if (hostname.includes("vera.cfdemo.link")) return DOMAINS.production.app;

  // 3. Fallback - Default to Production App if unknown (safer than relative /internal)
  // or throw error if strictness is preferred. For now, Prod is a safe default.
  return DOMAINS.production.app;
}

export function getPublicUrl(): string {
  const hostname = window.location.hostname;

  // 1. If already on public domain, return current origin
  if (
    !hostname.startsWith("app.") &&
    !hostname.includes("localhost") &&
    !hostname.includes("workers.dev")
  ) {
    return window.location.origin;
  }

  // 2. Environment detection
  if (hostname.includes("localhost")) return DOMAINS.dev.public;
  if (hostname.includes("staging")) return DOMAINS.staging.public;
  if (hostname.includes("vera.cfdemo.link")) return DOMAINS.production.public;

  return DOMAINS.production.public;
}
