const { test } = require('@playwright/test');
const { ProductsPage } = require('../pages/products.page');

test('Verify All Products and Product Detail Page', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  // Navigate to Home page
  await productsPage.navigate();

  // Verify Home page
  await productsPage.verifyHomePage();

  // Navigate to Products page
  await productsPage.clickProductsLink();

  // Verify All Products page
  await productsPage.verifyProductsPage();

  // Open first product
  await productsPage.openFirstProduct();

  // Verify Product Detail page
  await productsPage.verifyProductDetailsPage();
});