const { test } = require('../fixtures/user.fixture');
const { SignupPage } = require('../pages/signup.page');

test('Register User', async ({ page, registeredUser }) => {
  const signupPage = new SignupPage(page);

  await signupPage.verifyLoggedInAs(registeredUser.name);

  await signupPage.deleteAccount();
  await signupPage.verifyAccountDeleted();
});