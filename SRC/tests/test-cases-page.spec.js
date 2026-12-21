const { test } = require('@playwright/test');
const { TestCasesPage } = require('../pages/testcases.page');

test('Verify Test Cases Page', async ({ page }) => {
  const testCasesPage = new TestCasesPage(page);

  // Navigate to application
  await testCasesPage.navigate();

  // Verify Home page
  await testCasesPage.verifyHomePage();

  // Navigate to Test Cases page
  await testCasesPage.goToTestCasesPage();

  // Verify Test Cases page
  await testCasesPage.verifyTestCasesPage();
});