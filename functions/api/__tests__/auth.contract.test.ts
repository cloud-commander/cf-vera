import { describe, it, expect, vi } from "vitest";
import worker from "../chat"; // Import default export from chat.ts

describe("Auth API Contract Tests", () => {
  const mockEnv = {
    ENVIRONMENT: "production",
    // Helper to mock other bindings if authentication touches them (it doesn't for /auth/me)
  };

  it("should return 401 if no user headers are present in production", async () => {
    const req = new Request("https://app.vera.cfdemo.link/api/auth/me");
    const res = await worker.fetch(req, mockEnv as any);
    expect(res.status).toBe(401);
  });

  it("should return user details when Access headers are present", async () => {
    const req = new Request("https://app.vera.cfdemo.link/api/auth/me", {
      headers: {
        "Cf-Access-Authenticated-User-Email": "test@vera.com",
        "Cf-Access-Authenticated-User-Name": "Test User",
      },
    });

    const res = await worker.fetch(req, mockEnv as any);
    expect(res.status).toBe(200);
    expect(res.headers.get("Content-Type")).toBe("application/json");

    const body = await res.json<any>();
    expect(body).toHaveProperty("email", "test@vera.com");
    expect(body).toHaveProperty("name", "Test User");
    expect(body).toHaveProperty("access_role", "staff"); // Default role
  });

  it("should map 'admin' alias to admin role", async () => {
    const req = new Request("https://app.vera.cfdemo.link/api/auth/me", {
      headers: {
        "Cf-Access-Authenticated-User-Email": "test+admin@vera.com",
      },
    });

    const res = await worker.fetch(req, mockEnv as any);
    const body = await res.json<any>();
    expect(body.access_role).toBe("admin");
  });

  it("should map 'contractor' alias to contractor role", async () => {
    const req = new Request("https://app.vera.cfdemo.link/api/auth/me", {
      headers: {
        "Cf-Access-Authenticated-User-Email": "test+contractor@vera.com",
      },
    });

    const res = await worker.fetch(req, mockEnv as any);
    const body = await res.json<any>();
    expect(body.access_role).toBe("contractor");
  });
});
