const { test } = require('@playwright/test');
const { ProductsPage } = require('../pages/products.page');

test('Search Product', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  // Step 1: Navigate to Home page
  await productsPage.navigate();

  // Step 2: Verify Home page
  await productsPage.verifyHomePage();

  // Step 3: Navigate to Products page
  await productsPage.clickProductsLink();

  // Step 4: Verify All Products page
  await productsPage.verifyProductsPage();

  // Step 5: Search for a product
  const searchTerm = 'Dress';
  await productsPage.searchProduct(searchTerm);

  // Step 6: Verify Searched Products heading
  await productsPage.verifySearchedProducts();

  // Step 7: Verify search results
  await productsPage.verifySearchResults();
});