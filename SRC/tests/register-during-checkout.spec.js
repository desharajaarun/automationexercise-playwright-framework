const { test } = require('@playwright/test');
const { generateUser } = require('../utils/signup');

const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');
const { SignupPage } = require('../pages/signup.page');
const { CheckoutPage } = require('../pages/checkout.page');

test('Place Order - Register while Checkout', async ({ page }) => {

  const user = generateUser();

  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const signupPage = new SignupPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Step 1: Navigate to Home page
  await productsPage.navigate();

  // Step 2: Verify Home page
  await productsPage.verifyHomePage();

  // Step 3: Navigate to Products page
  await productsPage.openProductsPage();

  // Step 4: Open first product
  await productsPage.openFirstProduct();

  // Step 5: Add product to Cart
  await productsPage.addProductToCart();

  // Step 6: Open Cart
  await cartPage.clickViewCart();

  // Step 7: Verify Cart page
  await cartPage.verifyCartProductCount(1);

  // Step 8: Proceed to Checkout
  await cartPage.proceedToCheckout();

  // Step 9: Verify Register/Login option
  await checkoutPage.verifyRegisterLoginOption();

  // Step 10: Navigate to Signup page
  await checkoutPage.clickRegisterLogin();

  // Step 11: Register new user
  await signupPage.signup(user);
  await signupPage.fillAccountInformation(user);
  await signupPage.createAccount();
  await signupPage.clickContinue();

  // Step 12: Verify logged-in user
  await signupPage.verifyLoggedInAs(user.name);

  // Step 13: Open Cart again
  await cartPage.goToCartPage();

  // Step 14: Proceed to Checkout
  await cartPage.proceedToCheckout();

  // Step 15: Verify Checkout details
  await checkoutPage.verifyCheckoutDetails();

  // Step 16: Enter order message
  await checkoutPage.enterOrderMessage('Please deliver fast');

  // Step 17: Place Order
  await checkoutPage.clickPlaceOrder();

  // Step 18: Verify Payment page
  await checkoutPage.verifyPaymentPage();

  // Step 19: Enter Payment details
  await checkoutPage.fillPaymentDetails({
    nameOnCard: 'Test User',
    cardNumber: '4111111111111111',
    cvc: '123',
    expiryMonth: '12',
    expiryYear: '2026'
  });

  // Step 20: Confirm Payment
  await checkoutPage.confirmPayment();

  // Step 21: Verify Order Placed
  await checkoutPage.verifyOrderPlaced();

  // Step 22: Delete Account
  await signupPage.deleteAccount();
  await signupPage.verifyAccountDeleted();
  await signupPage.clickContinue();

});