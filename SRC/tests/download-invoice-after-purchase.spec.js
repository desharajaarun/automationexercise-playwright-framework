const { test, expect } = require('@playwright/test');
const fs = require('fs');
const { generateUser } = require('../utils/signup');
const { SignupPage } = require('../pages/signup.page');
const { ProductsPage } = require('../pages/products.page');
const { CartPage } = require('../pages/cart.page');
const { CheckoutPage } = require('../pages/checkout.page');

test('Download Invoice after Purchase Order', async ({ page }, testInfo) => {

  const user = generateUser();

  const signupPage = new SignupPage(page);
  const productsPage = new ProductsPage(page);
  const cartPage = new CartPage(page);
  const checkoutPage = new CheckoutPage(page);

  // Step 1: Navigate to Products page
  await productsPage.navigate();
  await productsPage.openProductsPage();

  // Step 2: Add first product to cart
  await productsPage.addProductToCartByIndex(0);

  // Step 3: Open Cart and proceed to checkout
  await cartPage.clickViewCart();
  await cartPage.proceedToCheckout();

  // Step 4: Register while checking out
  await checkoutPage.verifyRegisterLoginOption();
  await checkoutPage.clickRegisterLogin();

  await signupPage.signup(user);
  await signupPage.fillAccountInformation(user);
  await signupPage.createAccount();
  await signupPage.clickContinue();

  // Step 5: Verify logged-in user
  await signupPage.verifyLoggedInAs(user.name);

  // Step 6: Return to Cart and proceed to checkout
  await cartPage.goToCartPage();
  await cartPage.proceedToCheckout();

  // Step 7: Verify checkout details and place order
  await checkoutPage.verifyCheckoutDetails();
  await checkoutPage.enterOrderMessage('Deliver fast');
  await checkoutPage.clickPlaceOrder();

  // Step 8: Complete payment
  await checkoutPage.verifyPaymentPage();

  await checkoutPage.fillPaymentDetails({
    nameOnCard: user.name,
    cardNumber: '4111111111111111',
    cvc: '123',
    expiryMonth: '12',
    expiryYear: '2028'
  });

  await checkoutPage.confirmPayment();

  // Step 9: Verify invoice download option
  await checkoutPage.verifyDownloadInvoiceOption();

  // Step 10: Download invoice
  const download = await checkoutPage.downloadInvoice();

  const invoicePath = testInfo.outputPath('invoice.pdf');
  await download.saveAs(invoicePath);

  // Step 11: Verify downloaded invoice
  expect(fs.existsSync(invoicePath)).toBeTruthy();
  expect(fs.statSync(invoicePath).size).toBeGreaterThan(0);

  // Step 12: Delete account
  await signupPage.deleteAccount();
  await signupPage.verifyAccountDeleted();
  await signupPage.clickContinue();

});