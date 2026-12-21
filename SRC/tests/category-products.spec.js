const { test } = require('@playwright/test');
const { CategoryPage } = require('../pages/category.page');

test('View Category Products', async ({ page }) => {
  const categoryPage = new CategoryPage(page);

  // Step 1: Navigate to Home page
  await categoryPage.navigate();

  // Step 2: Verify Category sidebar
  await categoryPage.verifyCategorySidebar();

  // Step 3: Open Women category
  await categoryPage.openWomenCategory();

  // Step 4: Select Women Dress category
  await categoryPage.openWomenDressCategory();

  // Step 5: Verify Women category products
  await categoryPage.verifyWomenCategoryPage();

  // Step 6: Open Men category
  await categoryPage.openMenCategory();

  // Step 7: Verify Men Jeans category is visible
  await categoryPage.verifyMenJeansCategoryVisible();

  // Step 8: Select Men Jeans category
  await categoryPage.openMenJeansCategory();

  // Step 9: Verify Men category products
  await categoryPage.verifyMenCategoryPage();
});