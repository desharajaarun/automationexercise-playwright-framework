const { test } = require('@playwright/test');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');

test('Search Products and Verify Cart', async ({ page }) => {
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);

  // Step 1: Navigate to Home page
  await productsPage.navigate();

  // Step 2: Verify Home page title
  await productsPage.verifyHomePageTitle();

  // Step 3: Navigate to Products page
  await productsPage.openProductsPage();

  // Step 4: Search for a product
  await productsPage.searchProduct('Men Tshirt');

  // Step 5: Verify searched products
  await productsPage.verifySearchedProducts();
  await productsPage.verifySearchResults();

  // Step 6: Add first searched product to cart
  await productsPage.addFirstSearchedProductToCart();

  // Step 7: Continue shopping
  await productsPage.continueShopping();

  // Step 8: Navigate to Cart page
  await cartPage.goToCartPage();

  // Step 9: Verify product in cart
  await cartPage.verifyProductVisibleInCart('Men Tshirt');
});