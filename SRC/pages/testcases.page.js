
const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class TestCasesPage extends BasePage {

  constructor(page) {
    super(page);

    this.homeLink =
      page.getByRole('link', { name: 'Home' });

    this.testCasesLink =
      page.getByRole('link', {
        name: 'Test Cases',
        exact: true
      });

   this.testCasesHeading =
  page.locator('b').filter({ hasText: /^Test Cases$/i });
  
  }

  async verifyHomePage() {
    await expect(this.homeLink).toBeVisible();
  }

  async goToTestCasesPage() {
    await this.testCasesLink.click();
  }

  async verifyTestCasesPage() {
    await expect(this.page).toHaveURL(/test_cases/);
    await expect(this.testCasesHeading).toBeVisible();
  }

}

module.exports = { TestCasesPage };
