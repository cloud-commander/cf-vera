import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";
import path from "path";

export default defineConfig({
  plugins: [react()],
  test: {
    name: "client",
    environment: "jsdom",
    setupFiles: ["./src/vitest.setup.client.ts"],
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    exclude: ["functions/**/*", "node_modules/**/*"],
    globals: true,
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
});
