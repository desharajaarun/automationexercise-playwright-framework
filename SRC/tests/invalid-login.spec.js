const { test } = require('../fixtures/user.fixture');
const { SignupPage } = require('../pages/signup.page');

test('Login User with incorrect email and password', async ({ page, fakeUser }) => {
  const signupPage = new SignupPage(page);

  await signupPage.navigate();
  await signupPage.goToSignupLogin();

  await signupPage.login(fakeUser.email, fakeUser.password);

  await signupPage.verifyLoginError();
});