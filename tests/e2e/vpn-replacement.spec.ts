import { test, expect } from "@playwright/test";

test.describe("Vera Financial Group VPN Replacement", () => {
  test("should allow James (Unmanaged) to enroll and unlock Aura Dashboard", async ({
    page,
  }) => {
    // 1. Initial State: Login as James via "Unmanaged" persona
    await page.goto("/internal");
    await page.click("text=External Integration Partner");

    // Handle Turnstile (if present, wait for button)
    const loginButton = page.getByRole("button", { name: /One-Time PIN/i });
    await expect(loginButton).toBeEnabled();
    await loginButton.click();

    // NEW: Verify we landed on Intranet
    await expect(
      page.getByText("Vera Intranet", { exact: true }),
    ).toBeVisible();
    await expect(page.getByText("Secure Corporate Network")).toBeVisible();

    // Navigate to Workspace
    await page.click("text=Launch Workspace");
    await expect(page).toHaveURL(/\/internal\/workspace/);

    // Verify "Unmanaged" Posture
    await expect(page.getByText("UNMANAGED", { exact: true })).toBeVisible();

    // 2. Attempt Access to Aura Dashboard
    // Verify visual lock indicator
    // The lock overlay contains "Secure Access Required"
    await expect(
      page.getByText("Secure Access Required", { exact: false }),
    ).toBeVisible();

    // Direct navigation attempt (since clicking is disabled/blocked)
    await page.goto("/internal/aura");

    // 3. Verify Access Denied Remediation Screen
    await expect(page.getByText(/Secure Access Required/i)).toBeVisible();
    await expect(
      page.getByText(/Install Cloudflare WARP client/i),
    ).toBeVisible();

    // 4. Proceed to Enrollment
    await page.click("text=Install Cloudflare WARP client");
    await expect(page).toHaveURL(/\/enroll/);
    await expect(page.getByText(/Device Enrollment/i)).toBeVisible();

    // 5. Run Enrollment Simulation
    await page.click("text=Install & Connect");

    // 6. Verify Unlock & Redirect
    // The enroll process takes ~2s then redirects to /internal/workspace
    await expect(page).toHaveURL(/\/internal\/workspace/, { timeout: 10000 });

    // Verify Posture is now "Managed"
    await expect(page.getByText("MANAGED", { exact: true })).toBeVisible();

    // 7. Verify Aura Dashboard is now Accessible
    await page.goto("/internal/aura");

    // Verify we are actually on the dashboard and not the block page
    await expect(page.getByText(/Aura Pay | Engine Control/i)).toBeVisible();
    await expect(page.getByText(/ALL SYSTEMS OPERATIONAL/i)).toBeVisible();
  });

  test("should display comparison page correctly", async ({ page }) => {
    await page.goto("/compare");
    await expect(
      page.getByText(/Network Architecture Comparison/i),
    ).toBeVisible();
    await expect(page.getByText(/Legacy VPN/i)).toBeVisible();
    await expect(page.getByText(/Cloudflare Zero Trust/i)).toBeVisible();
  });
});
