import { defineConfig } from "vitest/config";

export default defineConfig({
  test: {
    name: "unit",
    environment: "node",
    include: ["functions/**/*.{test,spec}.ts"],
    exclude: ["src/**/*", "node_modules/**/*"],
    globals: true,
    alias: {
      "cloudflare:workers": "./functions/mocks/cloudflare-workers.ts",
    },
  },
});
