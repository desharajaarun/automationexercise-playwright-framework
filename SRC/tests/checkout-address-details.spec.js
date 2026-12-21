const { test } = require('@playwright/test');
const { generateUser } = require('../utils/signup');
const { SignupPage } = require('../pages/signup.page');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');
const { CheckoutPage } = require('../pages/checkout.page');

test('Verify Address Details in Checkout Page', async ({ page }) => {

  const user = generateUser();

  const signupPage = new SignupPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Step 1: Navigate to Home page and open Signup/Login
  await signupPage.navigate();
  await signupPage.goToSignupLogin();

  // Step 2: Register a new user
  await signupPage.signup(user);
  await signupPage.fillAccountInformation(user);
  await signupPage.createAccount();
  await signupPage.clickContinue();

  // Step 3: Verify logged-in user
  await signupPage.verifyLoggedInAs(user.name);

  // Step 4: Add first product to cart
  await productsPage.addProductToCartByIndex(0);

  // Step 5: Open Cart
  await cartPage.clickViewCart();

  // Step 6: Proceed to Checkout
  await cartPage.proceedToCheckout();

  // Step 7: Verify delivery address
  await checkoutPage.verifyDeliveryAddress(user);

  // Step 8: Verify billing address
  await checkoutPage.verifyBillingAddress(user);

  // Step 9: Delete account
  await signupPage.deleteAccount();
  await signupPage.verifyAccountDeleted();
  await signupPage.clickContinue();

});