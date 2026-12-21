const { test } = require('@playwright/test');
const { HomePage } = require('../pages/home.page');

test('Verify Scroll Up using Arrow Button and Scroll Down', async ({ page }) => {

  const homePage = new HomePage(page);

  // Step 1: Navigate to Home page
  await homePage.navigate();

  // Step 2: Scroll down to the bottom
  await homePage.scrollToBottom();

  // Step 3: Verify Subscription section
  await homePage.subscription.verifySubscriptionSection();

  // Step 4: Click Scroll Up arrow
  await homePage.clickScrollUpButton();

  // Step 5: Verify page scrolled to the top
  await homePage.verifyPageScrolledToTop();

});