const { test } = require('@playwright/test');

const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');

test('Remove Products From Cart', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  // Step 1: Navigate to Home page
  await productsPage.navigate();

  // Step 2: Verify Home page
  await productsPage.verifyHomePage();

  // Step 3: Navigate to Products page
  await productsPage.openProductsPage();

  // Step 4: Open first product
  await productsPage.openFirstProduct();

  // Step 5: Add product to Cart
  await productsPage.addProductToCart();

  // Step 6: Open Cart
  await cartPage.clickViewCart();

  // Step 7: Verify Cart page
  await cartPage.verifyCartProductCount(1);

  // Step 8: Remove product from Cart
  await cartPage.removeFirstProduct();

  // Step 9: Verify Cart is empty
  await cartPage.verifyCartIsEmpty();
});