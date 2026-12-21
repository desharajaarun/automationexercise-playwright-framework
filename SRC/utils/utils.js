
const fs = require('fs/promises');
const path = require('path');

async function getSnapshot(page, snapshotName) {
  const debugMode =
    (process.env.DEBUG_MODE || 'false').toLowerCase() === 'true';

  if (!debugMode) {
    return;
  }

  const snapshotDir = path.join(
    process.cwd(),
    'test-results',
    'snapshots'
  );

  await fs.mkdir(snapshotDir, { recursive: true });

  const filePath = path.join(
    snapshotDir,
    `${path.basename(snapshotName)}.png`
  );

  await page.screenshot({
    path: filePath,
    fullPage: true
  });
}

module.exports = { getSnapshot };
