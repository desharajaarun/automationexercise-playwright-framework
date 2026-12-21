
const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class SignupPage extends BasePage {

  constructor(page) {
    super(page);

    // Signup form locators
    this.signupName =
      this.page.locator('[data-qa="signup-name"]');

    this.signupEmail =
      this.page.locator('[data-qa="signup-email"]');

    this.signupButton =
      this.page.locator('[data-qa="signup-button"]');

    // Login form locators
    this.loginEmail =
      this.page.locator('[data-qa="login-email"]');

    this.loginPassword =
      this.page.locator('[data-qa="login-password"]');

    this.loginButton =
      this.page.locator('[data-qa="login-button"]');

    // Account information locators
    this.genderMale = this.page.locator('#id_gender1');
    this.passwordInput = this.page.locator('#password');

    this.daysSelect = this.page.locator('#days');
    this.monthsSelect = this.page.locator('#months');
    this.yearsSelect = this.page.locator('#years');

    // Address information locators
    this.firstNameInput = this.page.locator('#first_name');
    this.lastNameInput = this.page.locator('#last_name');
    this.companyInput = this.page.locator('#company');
    this.address1Input = this.page.locator('#address1');
    this.address2Input = this.page.locator('#address2');
    this.countrySelect = this.page.locator('#country');
    this.stateInput = this.page.locator('#state');
    this.cityInput = this.page.locator('#city');
    this.zipcodeInput = this.page.locator('#zipcode');
    this.mobileInput = this.page.locator('#mobile_number');

    // Account creation locators
    this.createAccountButton =
      this.page.locator('[data-qa="create-account"]');

    this.accountCreatedHeading =
      this.page.getByRole('heading', {
        name: /account created!/i
      });

    this.continueButton =
      this.page.locator('[data-qa="continue-button"]');

    // Verification locators
    this.accountDeletedHeading =
      this.page.getByText(/account deleted!/i);

    this.loginErrorMessage =
      this.page.getByText(
        'Your email or password is incorrect!',
        { exact: true }
      );

    this.loginPageHeading =
      this.page.getByText(
        'Login to your account',
        { exact: true }
      );

    this.newUserSignupHeading =
      this.page.getByText(
        'New User Signup!',
        { exact: true }
      );

    this.existingEmailError =
      this.page.getByText(
        'Email Address already exist!',
        { exact: true }
      );
  }

  // Navigation
async goToSignupLogin() {
  await this.navigate('/login');

  try {
    await expect(this.signupName).toBeVisible({
      timeout: 30000
    });

    await expect(this.signupEmail).toBeVisible();
  } catch (error) {
    const pageText = await this.page.locator('body').innerText();

    throw new Error(
      `Signup page did not load.\n` +
      `URL: ${this.page.url()}\n` +
      `Page content:\n${pageText.slice(0, 1500)}`
    );
  }
}
  // Registration workflow
async signup(user) {
  await this.signupName.fill(user.name);
  await this.signupEmail.fill(user.email);
  await this.signupButton.click();

  try {
    await expect(this.genderMale).toBeVisible({
      timeout: 15000
    });
  } catch (error) {
    const currentUrl = this.page.url();
    const pageText = await this.page.locator('body').innerText();

    throw new Error(
      `Signup form did not open.\nURL: ${currentUrl}\nPage content:\n${pageText.slice(0, 1500)}`
    );
  }
}

  async fillAccountInformation(user) {
    await this.genderMale.check();
    await this.passwordInput.fill(user.password);

    await this.daysSelect.selectOption('10');
    await this.monthsSelect.selectOption('5');
    await this.yearsSelect.selectOption('1995');

    await this.firstNameInput.fill(user.firstName);
    await this.lastNameInput.fill(user.lastName);
    await this.companyInput.fill(user.company);
    await this.address1Input.fill(user.address1);
    await this.address2Input.fill(user.address2);
    await this.countrySelect.selectOption(user.country);
    await this.stateInput.fill(user.state);
    await this.cityInput.fill(user.city);
    await this.zipcodeInput.fill(user.zipcode);
    await this.mobileInput.fill(user.mobile);
  }

  async createAccount() {
    await this.createAccountButton.click();
  }

  async verifyAccountCreated() {
    await expect(this.accountCreatedHeading).toBeVisible();
  }

  async clickContinue() {
    await this.continueButton.click();
  }

  // Login workflow
  async login(email, password) {
    await this.loginEmail.fill(email);
    await this.loginPassword.fill(password);
    await this.loginButton.click();
  }

  async verifyLoggedInAs(username) {
    await expect(
      this.page.getByText(
        `Logged in as ${username}`,
        { exact: true }
      )
    ).toBeVisible();
  }

  // Existing email registration
  async attemptSignup(user) {
    await this.signupName.fill(user.name);
    await this.signupEmail.fill(user.email);
    await this.signupButton.click();
  }

  // Page verification
  async verifyNewUserSignupForm() {
  await expect(this.signupName).toBeVisible({
    timeout: 45000
  });

  await expect(this.signupEmail).toBeVisible({
    timeout: 15000
  });
}

  async verifyLoginPage() {
    await expect(this.loginPageHeading).toBeVisible();
  }

  async verifyLoginError() {
    await expect(this.loginErrorMessage).toBeVisible();
  }

  async verifyExistingEmailError() {
    await expect(this.existingEmailError).toBeVisible();
  }

async verifyAccountDeleted() {
  await expect(this.page).toHaveURL(/delete_account/, {
    timeout: 30000
  });

  await this.page.waitForLoadState('domcontentloaded');

  await expect(this.accountDeletedHeading).toBeVisible({
    timeout: 30000
  });
}
}
module.exports = { SignupPage };
