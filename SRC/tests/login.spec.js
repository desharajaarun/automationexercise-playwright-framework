const { test } = require('../fixtures/user.fixture');
const { SignupPage } = require('../pages/signup.page');

test('Login User with correct email and password', async ({ page, uniqueUser }) => {

  const signupPage = new SignupPage(page);

  // Navigate to application
  await signupPage.navigate();

  // Open Signup/Login page
  await signupPage.goToSignupLogin();

  // Verify login section
  await signupPage.verifyLoginPage();

  // Login with registered user credentials
  await signupPage.login(uniqueUser.email, uniqueUser.password);

  // Verify successful login
  await signupPage.verifyLoggedInAs(uniqueUser.name);

  // Delete account
  await signupPage.deleteAccount();

  // Verify account deletion
  await signupPage.verifyAccountDeleted();

  // Continue after account deletion
  await signupPage.clickContinue();
});