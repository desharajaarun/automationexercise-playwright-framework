const { BasePage } = require('./base.page');
const { expect } = require('@playwright/test');

class CategoryPage extends BasePage {
  constructor(page) {
    super(page);

    // Category sidebar
    this.categorySidebar = page.locator('.left-sidebar');

    // Category navigation
    this.womenCategory = page.locator('a[href="#Women"]');
    this.menCategory = page.locator('a[href="#Men"]');

    // Subcategories
    this.womenDressCategory = page.locator(
      'a[href="/category_products/2"]'
    );

    this.menJeansCategory = page.locator(
      'a[href="/category_products/6"]'
    );

    // Category page heading
    this.categoryHeading = page.locator('h2.title.text-center');
  }

  async verifyCategorySidebar() {
    await expect(this.categorySidebar).toBeVisible();
  }

  async openWomenCategory() {
    await this.womenCategory.click();
  }

  async openMenCategory() {
    await this.menCategory.click();
  }

  // Reusable subcategory navigation
  async openSubcategory(parentCategory, subcategory) {
    if (!(await subcategory.isVisible())) {
      await parentCategory.click();
    }

    await expect(subcategory).toBeVisible();
    await subcategory.click();
  }

  async openWomenDressCategory() {
    await this.openSubcategory(
      this.womenCategory,
      this.womenDressCategory
    );
  }
async verifyMenJeansCategoryVisible() {
  await expect(this.menJeansCategory).toBeVisible();
}
  async openMenJeansCategory() {
    await this.openSubcategory(
      this.menCategory,
      this.menJeansCategory
    );
  }

  async verifyWomenCategoryPage() {
    await expect(this.categoryHeading).toContainText('Women');
  }

  async verifyMenCategoryPage() {
    await expect(this.categoryHeading).toContainText('Men');
  }

}

module.exports = { CategoryPage };