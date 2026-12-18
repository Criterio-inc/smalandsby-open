// Tar telefonstora skärmbilder av stilproven: node scripts/stilprov-bilder.mjs
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER_PATH);
const rot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
for (const s of ['a', 'b', 'c']) {
  await page.goto(`file://${rot}/stilprov/index.html?stil=${s}`, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  const bredd = await page.evaluate(() => document.documentElement.scrollWidth);
  console.log(s, 'scrollWidth', bredd);
  await page.screenshot({ path: `${rot}/docs/stil/prov-${s}.png` });
}
await browser.close();
