
const { expect } = require('@playwright/test');

class BasePage {

  constructor(page) {
    this.page = page;

    // Common navigation elements
    this.signupLoginLink =
      page.getByRole('link', { name: 'Signup / Login' });

    this.logoutLink =
      page.getByRole('link', { name: 'Logout' });

    this.deleteAccountLink =
      page.getByRole('link', { name: 'Delete Account' });
  }

  // Navigate to a page
  async navigate(path = '/') {
    await this.page.goto(path, {
      waitUntil: 'domcontentloaded',
      timeout: 60000
    });
  }


// Logout user
async logout() {
  await expect(this.logoutLink).toBeVisible();

  await this.logoutLink.click({
    noWaitAfter: true
  });

  // Wait until the logout request redirects or reaches its endpoint
  await expect(this.page).toHaveURL(
    /\/(logout|login)(?:\?|$)/,
    { timeout: 30000 }
  );

  // Ensure the browser ends on the login page
  if (this.page.url().includes('/logout')) {
    await this.navigate('/login');
  }

  await expect(this.page).toHaveURL(/\/login(?:\?|$)/, {
    timeout: 30000
  });
}
  // Delete account
  async deleteAccount() {
    await expect(this.deleteAccountLink).toBeVisible();
    await this.deleteAccountLink.click();

    await expect(this.page).toHaveURL(/\/delete_account/);
  }

}

module.exports = { BasePage };
