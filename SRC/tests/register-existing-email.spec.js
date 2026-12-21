const { test } = require('../fixtures/user.fixture');
const { SignupPage } = require('../pages/signup.page');

test('Register User with existing email', async ({ page, uniqueUser }) => {
  const signupPage = new SignupPage(page);

  await signupPage.navigate();
  await signupPage.goToSignupLogin();

  await signupPage.attemptSignup({
    name: uniqueUser.name,
    email: uniqueUser.email
  });

  await signupPage.verifyExistingEmailError();
});