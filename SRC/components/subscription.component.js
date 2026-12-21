const { expect } = require('@playwright/test');

class SubscriptionComponent {
  constructor(page) {
    this.page = page;

    this.subscriptionHeading =
      page.getByText('Subscription', { exact: true });

    this.subscriptionEmail =
      page.locator('#susbscribe_email');

    this.subscribeButton =
      page.locator('#subscribe');

    this.subscriptionSuccessMessage =
      page.getByText(
        'You have been successfully subscribed!',
        { exact: true }
      );
  }

  async scrollToSubscription() {
    await this.subscriptionHeading.scrollIntoViewIfNeeded();
  }

  async verifySubscriptionSection() {
    await expect(this.subscriptionHeading).toBeVisible();
  }

  async subscribe(email) {
    await this.subscriptionEmail.fill(email);
    await this.subscribeButton.click();
  }

  async verifySubscriptionSuccess() {
    await expect(this.subscriptionSuccessMessage).toBeVisible();
  }
}

module.exports = { SubscriptionComponent };