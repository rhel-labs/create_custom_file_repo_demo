const { chromium } = require('playwright');
const path = require('path');

(async () => {
  const browser = await chromium.launch({ headless: true });
  const page = await browser.newPage({ viewport: { width: 1440, height: 900 } });
  await page.goto('file://' + path.resolve('./index.html'), { waitUntil: 'networkidle' });
  await page.waitForTimeout(2000);
  await page.screenshot({ path: '/tmp/logo-slide1.png' });
  await page.keyboard.press('ArrowDown');
  await page.waitForTimeout(500);
  await page.screenshot({ path: '/tmp/logo-slide12.png' });
  await browser.close();
  console.log('Done');
})();
