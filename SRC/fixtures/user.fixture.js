const { test: base, expect } = require('@playwright/test');
const { generateUser } = require('../utils/signup');
const { SignupPage } = require('../pages/signup.page');

const test = base.extend({

  // Creates a fresh user and keeps the session logged in
  registeredUser: async ({ page }, use) => {
    const user = generateUser();
    const signupPage = new SignupPage(page);

    await signupPage.navigate();
    await signupPage.goToSignupLogin();
    await signupPage.signup(user);
    await signupPage.fillAccountInformation(user);
    await signupPage.createAccount();
    await signupPage.verifyAccountCreated();
    await signupPage.clickContinue();

    await use(user);
  },

  // Uses the registered user but logs out before the test
  uniqueUser: async ({ page, registeredUser }, use) => {
    const signupPage = new SignupPage(page);

    await signupPage.logout();

    await use(registeredUser);
  },

  // Generates invalid login data
  fakeUser: async ({}, use) => {
    const user = generateUser();
    await use(user);
  }

});

module.exports = { test, expect };
