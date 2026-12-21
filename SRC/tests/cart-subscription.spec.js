const { test } = require('@playwright/test');
const { CartPage } = require('../pages/cart.page');

test('Verify Subscription in Cart Page', async ({ page }) => {
  const cartPage = new CartPage(page);

  // Navigate to Home page
  await cartPage.navigate();

  // Navigate to Cart page
  await cartPage.goToCartPage();

  // Scroll to Subscription section
  await cartPage.subscription.scrollToSubscription();

  // Verify Subscription heading
  await cartPage.subscription.verifySubscriptionSection();

  // Subscribe using email address
  await cartPage.subscription.subscribe('testuser456@gmail.com');

  // Verify successful subscription
  await cartPage.subscription.verifySubscriptionSuccess();
});