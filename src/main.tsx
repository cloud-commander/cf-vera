import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { HelmetProvider } from "react-helmet-async";
import "./index.css";
import App from "./App.tsx";
import { logger } from "@/lib/logger";
import { injectMockHeaders } from "@/mocks/headers";

// Inject mock Zero Trust headers in development
injectMockHeaders();

// Global error handlers for institutional monitoring
window.addEventListener("error", (event) => {
  logger.error("Global window error", {
    message: event.message,
    source: event.filename,
    line: event.lineno,
  });
});

window.addEventListener("unhandledrejection", (event) => {
  logger.error("Unhandled promise rejection", {
    reason: event.reason?.message || event.reason,
  });
});

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
);
