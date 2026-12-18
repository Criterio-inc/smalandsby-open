// Skärmbilder för App Store i 6,3-tumsformat (1206 × 2622), som App Store Connect kräver 2026. Kräver att dev-servern kör.
//   PUPPETEER_PATH=…/puppeteer-core node scripts/appstore-bilder.mjs
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER_PATH);
const rot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ut = path.join(rot, 'grafik/appstore');
mkdirSync(ut, { recursive: true });

const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 402, height: 874, deviceScaleFactor: 3, isMobile: true, hasTouch: true });
await page.goto('http://localhost:5196/', { waitUntil: 'networkidle0' });
const vila = (ms = 900) => new Promise((r) => setTimeout(r, ms));
const bild = async (namn) => (await vila(), page.screenshot({ path: `${ut}/${namn}.png` }));
const tryck = (s) => page.tap(s);
const satt = (...rutor) => page.evaluate((r) => r.forEach((n) => (window.spel.tryck(n), window.spel.tryck(n))), rutor);

await page.evaluate(() => (localStorage.clear(), localStorage.setItem('smalandsby:sett-regler', '1'), localStorage.setItem('smalandsby:sett-lognare', '1')));
await page.reload({ waitUntil: 'networkidle0' });
await page.evaluate(() => window.spel.start());
await bild('1-start');

// Fall 1 mitt i lösningen
await page.evaluate(() => window.spel.byt(1));
await satt('person:berglund|plats:hamnen', 'foremal:ara|plats:kvarnen');
await page.evaluate(() => window.spel.tryck('foremal:ljusstake|plats:kyrkan'));
await tryck('[data-steg="1"]');
await bild('2-fall1');

// Tipsrutan förklarar nästa steg
await page.evaluate(() => window.spel.tryck('person:ek|plats:kyrkan'));
await tryck('[data-gor="tips"]');
await bild('3-tips');

// Nattfall med lögnare
await page.evaluate(() => window.spel.byt(7));
await satt('person:ek|foremal:nycklar', 'person:nystrom|plats:prastgarden');
await tryck('[data-steg="1"]');
await bild('4-lognare');

// Upplösningen
await page.evaluate(() => window.spel.byt(3));
await tryck('[data-gor="anklaga"]');
for (const s of ['[data-axel=person][data-id=sjoberg]', '[data-axel=plats][data-id=tornet]', '[data-axel=foremal][data-id=stege]']) await tryck(s);
await tryck('[data-gor="peka"]');
await bild('5-upplosning');

// Anslagstavlan
await page.evaluate(() => (window.spel.losAlla(12), window.spel.tavla()));
await vila(1200);
await bild('6-tavla');

await browser.close();
console.log('Bilder i', ut);
