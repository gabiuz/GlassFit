// QAD test distribution matrix (End-to-End layer): public entry points of the
// customer journey render and link together. Traceability: PRD-F1 catalog
// entry, PRD-F17 account access, DSD public shell.
import { expect, test } from "@playwright/test";

const publicPages = [
  { path: "/", heading: /Smarter\s*Way to Fit\s*Glass & Aluminum/i },
  { path: "/product", heading: /^Product$/ },
  { path: "/privacy", heading: /^Privacy Policy$/ },
  { path: "/terms", heading: /^Terms & Conditions$/ },
  { path: "/login", heading: /Welcome back!/ },
  { path: "/register", heading: /Create an account/ },
  { path: "/admin/login", heading: /Admin Portal/ },
];

for (const { path, heading } of publicPages) {
  test(`public page ${path} renders its main heading`, async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));

    const response = await page.goto(path);
    expect(response?.status(), `HTTP status for ${path}`).toBeLessThan(400);
    await expect(page.getByRole("heading", { level: 1, name: heading })).toBeVisible();
    expect(errors, `uncaught browser errors on ${path}`).toEqual([]);
  });
}

test("home page navigation reaches the product catalog", async ({ page, isMobile }) => {
  test.skip(isMobile, "Header links are collapsed into the mobile menu");

  await page.goto("/", { waitUntil: "networkidle" });
  await page.getByRole("link", { name: "Product Catalog" }).first().click();
  // The dev server compiles a route on its first visit, so allow extra time.
  await expect(page).toHaveURL(/\/product$/, { timeout: 30_000 });
  await expect(page.getByRole("heading", { name: "Browse Glass and Aluminum Products" })).toBeVisible();
});

test("unknown product detail returns the not found page", async ({ page }) => {
  const response = await page.goto("/product-details/e2e-missing-product");
  expect(response?.status()).toBe(404);
});
