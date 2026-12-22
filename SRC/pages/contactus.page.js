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

    this.successMessage = page.locator(
      '#contact-page .status.alert-success'
    );

    this.homeLink = page.locator('a.btn.btn-success[href="/"]');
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
    // Wait until the website's submit handler is attached
    await this.page.waitForFunction(() => {
      const form = document.querySelector('#contact-us-form');
      const jq = window.jQuery;

      return Boolean(
        form &&
        jq &&
        jq._data(form, 'events')?.submit?.length
      );
    }, null, { timeout: 20000 });

    // Accept the confirmation dialog
    this.page.once('dialog', async dialog => {
      await dialog.accept();
    });

    await this.submitButton.click();
  }

  async verifySubmissionSuccess() {
    await expect(this.successMessage).toBeVisible({
      timeout: 10000
    });

    await expect(this.successMessage).toHaveText(
      'Success! Your details have been submitted successfully.'
    );
  }

  async goToHome() {
    await this.homeLink.click();
  }
}

module.exports = { ContactUsPage };