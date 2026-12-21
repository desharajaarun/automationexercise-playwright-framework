const { test } = require('@playwright/test');
const { ProductsPage } = require('../pages/products.page');

test('Add Review on Product', async ({ page }) => {
  const productsPage = new ProductsPage(page);

  // Step 1: Navigate to Home page
  await productsPage.navigate();

  // Step 2: Navigate to Products page
  await productsPage.openProductsPage();

  // Step 3: Open first product
  await productsPage.openFirstProduct();

  // Step 4: Verify review section
  await productsPage.verifyReviewSection();

  // Step 5: Submit product review
  await productsPage.submitProductReview(
    'Test User',
    'testuser@mail.com',
    'This product is really good. Automated review test.'
  );

  // Step 6: Verify review submission
  await productsPage.verifyReviewSubmitted();
});