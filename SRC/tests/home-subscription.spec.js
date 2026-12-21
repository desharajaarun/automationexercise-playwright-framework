const { test } = require('@playwright/test');
const { HomePage } = require('../pages/home.page');

test('Verify Subscription in Home Page', async ({ page }) => {
  const homePage = new HomePage(page);

  // Step 1: Navigate to Home page
  await homePage.navigate();

  // Step 2: Verify Home page
  await homePage.verifyHomePage();

  // Step 3: Scroll to Subscription section
  await homePage.subscription.scrollToSubscription();

  // Step 4: Verify Subscription heading
  await homePage.subscription.verifySubscriptionSection();

  // Step 5: Subscribe using email address
  await homePage.subscription.subscribe('testuser123@gmail.com');

  // Step 6: Verify successful subscription
  await homePage.subscription.verifySubscriptionSuccess();
});