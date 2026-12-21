
const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class BrandsPage extends BasePage {
  constructor(page) {
    super(page);

    this.brandsSection = page.locator('.brands_products');
    this.brandLinks = page.locator('.brands-name ul li a');
    this.brandHeading = page.locator('h2.title.text-center');
  }

  async verifyBrandsSection() {
    await expect(this.brandsSection).toBeVisible();
  }

async openBrandAndVerify(index) {
  const brand = this.brandLinks.nth(index);

  const brandText = await brand.innerText();
  const brandName = brandText
    .replace(/\(.*?\)/g, '')
    .trim()
    .toLowerCase();

  await brand.click();

  await expect(this.brandHeading).toContainText(
    new RegExp(brandName, 'i')
  );
}
}

module.exports = { BrandsPage };
