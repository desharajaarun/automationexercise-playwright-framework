const { test } = require('@playwright/test');
const { ProductsPage } = require('../pages/products.page');
const { BrandsPage } = require('../pages/brands.page');

test('View and Cart Brand Products', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  const brandsPage = new BrandsPage(page);

  // Step 1: Navigate to Home page
  await productsPage.navigate();

  // Step 2: Navigate to Products page
  await productsPage.clickProductsLink();

  // Step 3: Verify Brands section
  await brandsPage.verifyBrandsSection();

  // Step 4: Open first brand and verify products
  await brandsPage.openBrandAndVerify(0);

  // Step 5: Open second brand and verify products
  await brandsPage.openBrandAndVerify(1);
});