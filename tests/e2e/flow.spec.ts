import { test, expect } from "@playwright/test";

test.describe("Vera Financial Group E2E", () => {
  test("should navigate through all main sections and trigger demo modes", async ({
    page,
  }) => {
    // Start at Home
    await page.goto("/");

    // Check Home Hero
    await expect(page.getByText(/Future of Global Finance/i)).toBeVisible();

    // Navigate to Narrative (About)
    await page.click("text=Narrative");
    await expect(page).toHaveURL(/.*about/);
    await expect(page.getByText(/A Unified Vision/i)).toBeVisible();

    // Trigger Demo Toast from Header
    await page.click("text=Contact");
    await expect(page.getByText(/Demo Mode/i)).toBeVisible();
  });

  test("should enforce posture-based access for Sarah (Managed)", async ({
    page,
  }) => {
    await page.goto("/internal");

    // Select a persona (Lead Infrastructure Architect - Managed)
    await page.click("text=Lead Infrastructure Architect");

    // Check for Secure Gateway (Login state)
    await expect(page.getByText(/Secure Access Gateway/i)).toBeVisible();

    // Wait for Turnstile (Demo key should pass quickly)
    // In E2E, the button might be disabled initially.
    // We wait for it to become enabled.
    const loginButton = page.getByRole("button", { name: /One-Time PIN/i });
    await expect(loginButton).toBeEnabled({ timeout: 10000 });

    // Simulate Login
    await loginButton.click();

    // Check for Digital Workspace (Authenticated state)
    await expect(page.getByText(/Digital Workspace/i)).toBeVisible();
    await expect(page.getByText("MANAGED", { exact: true })).toBeVisible();

    // Verify Aura Dashboard is fully accessible
    await page.click("text=Aura Pay Dashboard");
    await expect(page.getByText(/Aura Pay | Engine Control/i)).toBeVisible();
  });

  test("should restrict access for James (Unmanaged)", async ({ page }) => {
    await page.goto("/internal");

    // Select a persona (External Integration Partner - Unmanaged)
    await page.click("text=External Integration Partner");

    // Wait for Turnstile and Login
    const loginButton = page.getByRole("button", { name: /One-Time PIN/i });
    await expect(loginButton).toBeEnabled();
    await loginButton.click();

    // Check for Digital Workspace
    await expect(page.getByText(/Digital Workspace/i)).toBeVisible();
    await expect(page.getByText("UNMANAGED", { exact: true })).toBeVisible();

    // Verify Aura Dashboard is LOCKED in the Portal
    await expect(page.getByText(/Secure Access Required/i)).toBeVisible();

    // Attempt to navigate directly to it
    await page.goto("/internal/aura");

    // Check for Access Denied view in AuraDashboard.tsx
    await expect(
      page.getByText(/HTML5 Clientless access is restricted/i),
    ).toBeVisible();
    await expect(
      page.getByText(/Install Cloudflare WARP client/i),
    ).toBeVisible();

    // Return to portal via button
    await page.click("text=Return to Portal");
    await expect(page.getByText(/Digital Workspace/i)).toBeVisible();
  });
});
