const { test } = require('@playwright/test');
const { generateUser } = require('../utils/signup');

const { SignupPage } = require('../pages/signup.page');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');
const { CheckoutPage } = require('../pages/checkout.page');

test('Place Order - Register before Checkout', async ({ page }) => {
  const user = generateUser();

  const signupPage = new SignupPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Step 1: Navigate to Home page
  await signupPage.navigate();

  // Step 2: Navigate to Signup/Login page
  await signupPage.goToSignupLogin();

  // Step 3: Verify New User Signup form
  await signupPage.verifyNewUserSignupForm();

  // Step 4: Register new user
  await signupPage.signup(user);
  await signupPage.fillAccountInformation(user);
  await signupPage.createAccount();
  await signupPage.clickContinue();

  // Step 5: Verify logged-in user
  await signupPage.verifyLoggedInAs(user.name);

  // Step 6: Navigate to Products page
  await productsPage.openProductsPage();

  // Step 7: Open first product
  await productsPage.openFirstProduct();

  // Step 8: Add product to Cart
  await productsPage.addProductToCart();

  // Step 9: Open Cart
  await cartPage.clickViewCart();

  // Step 10: Verify Cart page
  await cartPage.verifyCartProductCount(1);

  // Step 11: Proceed to Checkout
  await cartPage.proceedToCheckout();

  // Step 12: Verify Checkout details
  await checkoutPage.verifyCheckoutDetails();

  // Step 13: Enter order message
  await checkoutPage.enterOrderMessage('Please deliver fast');

  // Step 14: Place Order
  await checkoutPage.clickPlaceOrder();

  // Step 15: Verify Payment page
  await checkoutPage.verifyPaymentPage();

  // Step 16: Enter Payment details
  await checkoutPage.fillPaymentDetails({
    nameOnCard: 'Test User',
    cardNumber: '4111111111111111',
    cvc: '123',
    expiryMonth: '12',
    expiryYear: '2026'
  });

  // Step 17: Confirm Payment
  await checkoutPage.confirmPayment();

  // Step 18: Verify Order Placed
  await checkoutPage.verifyOrderPlaced();

  // Step 19: Delete Account
  await signupPage.deleteAccount();
  await signupPage.verifyAccountDeleted();
  await signupPage.clickContinue();
});