// QAD test distribution matrix (End-to-End layer): catalog browsing to product
// details. These journeys need active products in the configured Supabase
// project, so they skip (with a reason) when the catalog has no products.
// Traceability: PRD-F1 product catalog, PRD-F2 product details, QAD-TC catalog filters.
import { expect, type Page, test } from "@playwright/test";

async function openCatalogWithProducts(page: Page) {
  await page.goto("/product");
  await expect(page.getByPlaceholder(/Search for windows, doors/)).toBeVisible();

  const viewProduct = page.getByRole("link", { name: "View Product" });
  const hasProducts = await viewProduct
    .first()
    .waitFor({ state: "visible", timeout: 15_000 })
    .then(() => true)
    .catch(() => false);
  test.skip(!hasProducts, "No active products are available from the configured Supabase project");
  return viewProduct;
}

test("customer opens a product from the catalog", async ({ page }) => {
  const viewProduct = await openCatalogWithProducts(page);
  await viewProduct.first().click();
  await expect(page).toHaveURL(/\/product-details\/[^/]+$/);
});

test("catalog search reports when nothing matches", async ({ page }) => {
  await openCatalogWithProducts(page);
  const query = "zz-e2e-no-such-product";
  await page.getByPlaceholder(/Search for windows, doors/).fill(query);
  await expect(page.getByText(`No products match "${query}"`, { exact: false })).toBeVisible();
});
