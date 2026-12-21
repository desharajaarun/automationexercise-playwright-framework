const { test } = require('@playwright/test');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');

test('Add Products in Cart', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  // Step 1: Navigate to Home page
  await productsPage.navigate();

  // Step 2: Verify Home page
  await productsPage.verifyHomePage();

  // Step 3: Navigate to Products page
  await productsPage.clickProductsLink();

  // Step 4: Add first product to cart
  await productsPage.addProductToCartByIndex(0);

  // Step 5: Continue Shopping
  await productsPage.continueShopping();

  // Step 6: Add second product to cart
  await productsPage.addProductToCartByIndex(1);

  // Step 7: Navigate to Cart page
  await cartPage.clickViewCart();

  // Step 8: Verify two products are present
  await cartPage.verifyCartProductCount(2);

  // Step 9: Verify price, quantity and total
  await cartPage.verifyProductDetailsInCart();
});