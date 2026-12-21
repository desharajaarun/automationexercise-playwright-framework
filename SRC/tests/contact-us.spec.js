const { test, expect } = require('@playwright/test');
const path = require('path');
const { ContactUsPage } = require('../pages/contactus.page');

test('Contact Us Form', async ({ page }) => {
  const contactUsPage = new ContactUsPage(page);

  // Step 1: Navigate to Home page
  await contactUsPage.navigate();

  // Step 2: Navigate to Contact Us page
  await contactUsPage.goToContactUs();

  // Step 3: Fill contact form
  await contactUsPage.fillContactForm(
    'Test User',
    'test@test.com',
    'Testing',
    'This is a test message'
  );

  // Step 4: Upload file
  const filePath = path.join(
    __dirname,
    '../assets/testfile.txt'
  );

  await contactUsPage.uploadFile(filePath);

  // Step 5: Submit form and accept confirmation dialog
  await contactUsPage.submitForm();

  // Step 6: Verify successful form submission
  await contactUsPage.verifySubmissionSuccess();

  // Step 7: Return to Home page
  await contactUsPage.goToHome();

  // Step 8: Verify Home page
  await expect(page).toHaveURL('https://automationexercise.com/');
});