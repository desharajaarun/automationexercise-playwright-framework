const { test } = require('@playwright/test');
const { generateUser } = require('../utils/signup');

const { SignupPage } = require('../pages/signup.page');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');
const { CheckoutPage } = require('../pages/checkout.page');

test('Place Order - Login before Checkout', async ({ page }) => {
  const user = generateUser();

  const signupPage = new SignupPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Step 1: Navigate to Signup/Login page
  await signupPage.navigate('/login');

  // Step 2: Verify Signup form
  await signupPage.verifyNewUserSignupForm();

  // Step 3: Register new user
  await signupPage.signup(user);
  await signupPage.fillAccountInformation(user);
  await signupPage.createAccount();
  await signupPage.clickContinue();

  // Step 4: Verify logged-in user
  await signupPage.verifyLoggedInAs(user.name);

  // Step 5: Logout
  await signupPage.logout();

  // Step 6: Navigate to Login page
  await signupPage.navigate('/login');

  // Step 7: Verify Login page
  await signupPage.verifyLoginPage();

  // Step 8: Login with registered credentials
  await signupPage.login(user.email, user.password);

  // Step 9: Verify logged-in user
  await signupPage.verifyLoggedInAs(user.name);

  // Step 10: Navigate to Products page
  await productsPage.openProductsPage();

  // Step 11: Open first product
  await productsPage.openFirstProduct();

  // Step 12: Add product to Cart
  await productsPage.addProductToCart();

  // Step 13: Open Cart
  await cartPage.clickViewCart();

  // Step 14: Verify Cart page
  await cartPage.verifyCartProductCount(1);

  // Step 15: Proceed to Checkout
  await cartPage.proceedToCheckout();

  // Step 16: Verify Checkout details
  await checkoutPage.verifyCheckoutDetails();

  // Step 17: Enter order message
  await checkoutPage.enterOrderMessage('Deliver fast please');

  // Step 18: Place Order
  await checkoutPage.clickPlaceOrder();

  // Step 19: Verify Payment page
  await checkoutPage.verifyPaymentPage();

  // Step 20: Enter Payment details
  await checkoutPage.fillPaymentDetails({
    nameOnCard: 'Test User',
    cardNumber: '4111111111111111',
    cvc: '123',
    expiryMonth: '12',
    expiryYear: '2026'
  });

  // Step 21: Confirm Payment
  await checkoutPage.confirmPayment();

  // Step 22: Verify Order Placed
  await checkoutPage.verifyOrderPlaced();

  // Step 23: Delete Account
  await signupPage.deleteAccount();
  await signupPage.verifyAccountDeleted();
  await signupPage.clickContinue();
});