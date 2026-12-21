const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class ContactUsPage extends BasePage {
  constructor(page) {
    super(page);

    // Contact Us page locators
    this.contactUsLink = page.getByRole('link', {
      name: 'Contact us'
    });

    this.nameInput = page.locator('[data-qa="name"]');
    this.emailInput = page.locator('[data-qa="email"]');
    this.subjectInput = page.locator('[data-qa="subject"]');
    this.messageInput = page.locator('[data-qa="message"]');

    this.uploadInput = page.locator('input[name="upload_file"]');
    this.submitButton = page.locator('[data-qa="submit-button"]');

    this.homeLink = page.getByRole('link', { name: 'Home' });
    this.submissionResponseBody = '';
    this.successMessage = page
      .locator('#contact-page')
      .getByText(
        'Success! Your details have been submitted successfully.',
        { exact: true }
      );
  }

  async goToContactUs() {
    await this.contactUsLink.click();
  }

  async fillContactForm(name, email, subject, message) {
    await this.nameInput.fill(name);
    await this.emailInput.fill(email);
    await this.subjectInput.fill(subject);
    await this.messageInput.fill(message);

    // Verify all fields are filled
    await expect(this.nameInput).toHaveValue(name);
    await expect(this.emailInput).toHaveValue(email);
    await expect(this.subjectInput).toHaveValue(subject);
    await expect(this.messageInput).toHaveValue(message);
  }

  async uploadFile(filePath) {
    await this.uploadInput.setInputFiles(filePath);

    await expect(this.uploadInput).toHaveValue(/testfile\.txt/);
  }
async submitForm() {
  const [response] = await Promise.all([
    this.page.waitForResponse(response => {
      const url = new URL(response.url());

      return (
        url.pathname === '/contact_us' &&
        response.request().method() === 'POST'
      );
    }),
    this.submitButton.click()
  ]);

  expect(response.status()).toBe(200);

  this.submissionResponseBody = await response.text();
}

async verifySubmissionSuccess() {
  expect(this.submissionResponseBody).toContain(
    'Success! Your details have been submitted successfully.'
  );
}

  async goToHome() {
    await this.homeLink.click();
  }
}

module.exports = { ContactUsPage };