const { test } = require('@playwright/test');
const { HomePage } = require('../pages/home.page');
const { CartPage } = require('../pages/cart.page');

test('Add to Cart from Recommended Items', async ({ page }) => {
  const homePage = new HomePage(page);
  const cartPage = new CartPage(page);

  // Step 1: Navigate to Home page
  await homePage.navigate();

  // Step 2: Scroll to Recommended Items
  await homePage.scrollToRecommendedItems();

  // Step 3: Verify Recommended Items section
  await homePage.verifyRecommendedItems();

  // Step 4: Add first recommended item to cart
  await homePage.addFirstRecommendedItemToCart();

  // Step 5: Open Cart from confirmation modal
  await cartPage.clickViewCart();

  // Step 6: Verify cart information
  await cartPage.verifyCartInformation();
  await cartPage.verifyFirstCartProductVisible();
});