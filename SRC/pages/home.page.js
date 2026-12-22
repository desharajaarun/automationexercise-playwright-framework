
const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');
const { SubscriptionComponent } = require('../components/subscription.component');

class HomePage extends BasePage {

  constructor(page) {
    super(page);

    // Home page locators
    this.homeLink =
      page.getByRole('link', { name: 'Home' });

    this.heroText =
      page.locator('h2').filter({
        hasText: 'Full-Fledged practice website'
      }).first();

    // Recommended items locators
    this.recommendedItemsSection =
      page.locator('#recommended-item-carousel');

    this.recommendedItemsHeading =
      page.locator('h2').filter({
        hasText: /recommended items/i
      });

    // First product in the active carousel slide
    this.firstRecommendedProduct =
      this.recommendedItemsSection.locator(
        '.item.active .product-image-wrapper'
      ).first();

    this.firstRecommendedAddToCart =
      this.firstRecommendedProduct.locator('a.add-to-cart');

    // Scroll locators
    this.scrollUpButton =
      page.locator('#scrollUp');

    // Components
    this.subscription = new SubscriptionComponent(page);
  }

  // Page verification
  async verifyHomePage() {
    await expect(this.homeLink).toBeVisible();
  }

  async verifyRecommendedItems() {
    await expect(this.recommendedItemsHeading).toBeVisible();
    await expect(this.recommendedItemsSection).toBeVisible();
  }

 async verifyPageScrolledToTop() {
  await expect.poll(
    () => this.page.evaluate(() => window.scrollY)
  ).toBe(0);
}

  // Recommended items interactions
  async scrollToRecommendedItems() {
    await this.recommendedItemsSection.scrollIntoViewIfNeeded();
  }

  async addFirstRecommendedItemToCart() {
  const firstProduct = this.recommendedItemsSection.locator(
    '.item.active .product-image-wrapper'
  ).first();

  await firstProduct.scrollIntoViewIfNeeded();
  await firstProduct.hover();

  const addToCartButton = firstProduct.locator(
    '.productinfo a.add-to-cart'
  );

  await expect(addToCartButton).toBeVisible({
    timeout: 15000
  });

  await addToCartButton.click();

  await expect(this.page.locator('#cartModal')).toBeVisible({
    timeout: 15000
  });
}

  // Page scrolling
  async scrollToBottom() {
    await this.page.evaluate(() =>
      window.scrollTo(0, document.body.scrollHeight)
    );
  }

  async clickScrollUpButton() {
    await this.scrollUpButton.click({ force: true });
  }

  async scrollToTop() {
    await this.page.evaluate(() =>
      window.scrollTo(0, 0)
    );
  }

}

module.exports = { HomePage };
