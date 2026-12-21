
async function closeAdIfPresent(page) {
  const closeBtn = page.locator(
    '[aria-label="Close"], button:has-text("Close"), button:has-text("Skip")'
  ).first();

  try {
    await closeBtn.waitFor({
      state: 'visible',
      timeout: 2000
    });

    await closeBtn.click();
    console.log('Ad closed');

  } catch {
    // Ad did not appear or could not be closed.
  }
}

module.exports = { closeAdIfPresent };
