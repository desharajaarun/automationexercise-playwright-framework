const { test } = require('@playwright/test');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');

test('Verify Product Quantity in Cart', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  // Step 1: Navigate to Home page
  await productsPage.navigate();

  // Step 2: Verify Home page
  await productsPage.verifyHomePage();

  // Step 3: Navigate to Products page
  await productsPage.clickProductsLink();

  // Step 4: Open first product
  await productsPage.openFirstProduct();

  // Step 5: Verify Product Information
  await productsPage.verifyProductInformation();

  // Step 6: Set product quantity to 4
  await productsPage.setProductQuantity(4);

  // Step 7: Add product to Cart
  await productsPage.addProductToCart();

  // Step 8: Open Cart
  await cartPage.clickViewCart();

  // Step 9: Verify product quantity
  await cartPage.verifyProductQuantity(4);
});