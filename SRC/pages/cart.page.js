
const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');
const { SubscriptionComponent } = require('../components/subscription.component');

class CartPage extends BasePage {
  constructor(page) {
    super(page);

    this.cartLink = page.locator('a[href="/view_cart"]').first();

    this.removeProductButton = this.page.locator('.cart_delete a');

this.emptyCartMessage = this.page.getByText(
  'Cart is empty!',
  { exact: false }
);

this.subscription = new SubscriptionComponent(page);
  }
  async goToCartPage() {
    await this.cartLink.click();
    await expect(this.page).toHaveURL(/view_cart/);
  }

async clickViewCart() {

  const cartModal = this.page.locator('#cartModal');

  // If confirmation modal is open, close it
  if (await cartModal.isVisible()) {
    const continueShoppingButton =
      cartModal.getByRole('button', {
        name: 'Continue Shopping'
      });

    await continueShoppingButton.click();

    await expect(cartModal).toBeHidden({
      timeout: 15000
    });
  }

  // Click View Cart from the page header
  const viewCartLink =
    this.page.locator('a[href="/view_cart"]:visible').first();

  await expect(viewCartLink).toBeVisible();

  await viewCartLink.click();

  await expect(this.page).toHaveURL(/view_cart/);
}

  async verifyProductQuantity(quantity) {
    await expect(
      this.page.locator('.cart_quantity button')
    ).toHaveText(String(quantity));
  }

async verifyCartProductCount(expectedCount) {
  await expect(
    this.page.locator('#cart_info tbody tr')
  ).toHaveCount(expectedCount);
}


async verifyProductDetailsInCart() {
  const cartRows = this.page.locator('#cart_info tbody tr');

  const count = await cartRows.count();
  expect(count).toBeGreaterThan(0);

  for (let i = 0; i < count; i++) {
    const row = cartRows.nth(i);

    const priceLocator = row.locator('.cart_price');
    const quantityLocator = row.locator('.cart_quantity');
    const totalLocator = row.locator('.cart_total');

    await expect(priceLocator).toBeVisible();
    await expect(quantityLocator).toBeVisible();
    await expect(totalLocator).toBeVisible();

    const priceText = await priceLocator.innerText();
    const quantityText = await quantityLocator.innerText();
    const totalText = await totalLocator.innerText();

    const price = Number(priceText.replace(/[^\d.]/g, ''));
    const quantity = Number(quantityText.replace(/[^\d.]/g, ''));
    const total = Number(totalText.replace(/[^\d.]/g, ''));

    expect(price).toBeGreaterThan(0);
    expect(quantity).toBeGreaterThan(0);
    expect(total).toBe(price * quantity);
  }
}

async proceedToCheckout() {
  await this.page.getByText('Proceed To Checkout', {
    exact: true
  }).click();
}
async removeFirstProduct() {
  await this.removeProductButton.first().click();
}

async verifyCartIsEmpty() {
  const cartRows = this.page.locator('#cart_info tbody tr');

  await expect(cartRows).toHaveCount(0, {
    timeout: 15000
  });

  const visibleEmptyMessage = this.page
    .locator('b:visible')
    .filter({ hasText: 'Cart is empty!' });

  await expect(visibleEmptyMessage).toBeVisible({
    timeout: 15000
  });
}
async verifyProductVisibleInCart(productName) {
  await expect(
    this.page.getByText(productName, { exact: true })
  ).toBeVisible();
}
async verifyCartInformation() {
  await expect(this.page.locator('.cart_info')).toBeVisible();
}

async verifyFirstCartProductVisible() {
  const firstCartProduct = this.page.locator(
    '#cart_info tbody tr'
  ).first();

  await expect(firstCartProduct).toBeVisible({
    timeout: 15000
  });
}

}
module.exports = { CartPage };
