// QAD test distribution matrix (End-to-End layer): signed-out visitors are
// redirected away from protected areas, and the login form only enables
// submission for well-formed input. Traceability: QAD-TC32 (customer route
// guard), PRD-F17, BAN-RLS-07 admin route protection in src/lib/supabase/proxy.ts.
import { expect, test } from "@playwright/test";

test("signed-out customer is redirected from My Requests to login", async ({ page }) => {
  await page.goto("/my-requests");
  await expect(page).toHaveURL(/\/login\?next=%2Fmy-requests|\/login\?next=\/my-requests/);
  await expect(page.getByRole("heading", { name: "Welcome back!" })).toBeVisible();
});

test("signed-out visitor is redirected from the admin workbench to admin login", async ({ page }) => {
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/admin\/login$/);
  await expect(page.getByRole("heading", { name: "Admin Portal" })).toBeVisible();
});

test("login button stays disabled until a valid email and password are entered", async ({ page }) => {
  await page.goto("/login");
  const submit = page.getByRole("button", { name: "Log In", exact: true });

  await expect(submit).toBeDisabled();
  await page.getByPlaceholder("you@example.com").fill("not-an-email");
  await page.getByPlaceholder("Enter your password").fill("example-password");
  await expect(submit).toBeDisabled();

  await page.getByPlaceholder("you@example.com").fill("customer@example.com");
  await expect(submit).toBeEnabled();
});
