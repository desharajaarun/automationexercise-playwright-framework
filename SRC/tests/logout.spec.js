const { test } = require('../fixtures/user.fixture');
const { SignupPage } = require('../pages/signup.page');

test('Logout User', async ({ page, uniqueUser }) => {
  const signupPage = new SignupPage(page);

  await signupPage.navigate();
  await signupPage.goToSignupLogin();

  // Verify login page
  await signupPage.verifyLoginPage();

  // Login with valid credentials
  await signupPage.login(uniqueUser.email, uniqueUser.password);

  // Verify successful login
  await signupPage.verifyLoggedInAs(uniqueUser.name);

  // Logout
  await signupPage.logout();

  // Verify logout
  await signupPage.verifyLoginPage();
});