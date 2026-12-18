// Spelar igenom fall 1 i riktig Chrome i telefonstorlek och sparar bilder i docs/skarmbilder/.
// Kräver att dev-servern kör: PUPPETEER_PATH=…/puppeteer-core node scripts/skarmbilder.mjs
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const require = createRequire(import.meta.url);
const puppeteer = require(process.env.PUPPETEER_PATH);
const rot = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const ut = path.join(rot, 'docs/skarmbilder');
mkdirSync(ut, { recursive: true });

const browser = await puppeteer.launch({ executablePath: '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', headless: true });
const page = await browser.newPage();
await page.setViewport({ width: 390, height: 844, deviceScaleFactor: 2, isMobile: true, hasTouch: true });
await page.goto('http://localhost:5196/', { waitUntil: 'networkidle0' });
const vila = (ms) => new Promise((r) => setTimeout(r, ms));
const tryck = (s) => page.tap(s);
const bild = async (namn, hel = false) => (await vila(500), page.screenshot({ path: `${ut}/${namn}.png`, fullPage: hel }));

await page.evaluate(() => (localStorage.clear(), window.spel.start()));
await bild('0-startskarm', true);
await page.evaluate(() => window.spel.byt(1));
await bild('1-start');
// Ledtråd 1 och 2: Berglund vid hamnen, åran vid kvarnen
for (const n of ['person:berglund|plats:hamnen', 'foremal:ara|plats:kvarnen']) {
  await tryck(`td[data-n="${n}"]`);
  await tryck(`td[data-n="${n}"]`);
}
await tryck('[data-steg="1"]');
await bild('2-bockar-sprider-kryss');
await tryck('[data-gor="anklaga"]');
for (const s of ['[data-axel=person][data-id=ek]', '[data-axel=plats][data-id=kvarnen]', '[data-axel=foremal][data-id=brevkniv]']) await tryck(s);
await tryck('[data-gor="peka"]');
await bild('3-fel-ger-ledtrad');
await tryck('[data-axel=foremal][data-id=ara]');
await tryck('[data-gor="peka"]');
await bild('4-upplosning');
await page.evaluate(() => window.spel.lista());
await bild('5-fallen');
await page.evaluate(() => window.spel.byt(2));
await bild('6-fall2');
await page.evaluate(() => window.spel.byt(3));
await bild('6b-fall3-natt');
await page.evaluate(() => window.spel.byt(4));
await page.evaluate(() => window.spel.tryck('person:holm|plats:stationen'));
await page.evaluate(() => window.spel.tryck('person:holm|plats:stationen'));
await bild('7-fall4-4x4');
await page.evaluate(() => window.scrollTo(0, 9999));
await bild('8-fall4-skrollat');
await page.evaluate(() => window.spel.byt(5));
await bild('9-fall5-lognaren-forklaras');
await tryck('.panel [data-gor="forstatt"]');
await bild('10-fall5-talare');
await page.evaluate(() => window.spel.byt(6));
await bild('10b-fall6');
await page.evaluate(() => window.spel.byt(7));
await tryck('[data-steg="1"]');
await bild('11-fall7-4x4-lognare');
await page.evaluate(() => (window.spel.losAlla(7), window.spel.tavla()));
await bild('12-tavla', true);
await browser.close();
console.log('Bilder i', ut);
