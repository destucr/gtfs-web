/**
 * Thesis Screenshot Capture — BAB IV Gambar 4.11-4.14
 * CMS uses hash routing: http://localhost:5173/#/<page>
 */
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUTPUT_DIR = path.join(__dirname, '..', 'screenshots');
const CMS = 'http://localhost:5173/';
const WEB = 'http://localhost:3001/';
const ROUTE = 'Pasar Segamas - RSUD Goeteng';

const frame = (page) => page.evaluate(() => {
  document.body.style.cssText = 'background:#F2F2F7;margin:0;padding:28px;box-sizing:border-box;';
  const root = document.getElementById('root');
  if (root) root.style.cssText = 'border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,0.14),0 0 1px rgba(0,0,0,0.08);overflow:hidden;';
});

const tilesReady = (page, min = 6) => page.waitForFunction(
  (n) => document.querySelectorAll('.leaflet-tile-loaded').length >= n, min, { timeout: 25000 }
).then(() => true, () => false);

async function shoot(page, name, url, prepare, attempts = 4) {
  for (let i = 1; i <= attempts; i++) {
    await page.goto(url, { waitUntil: 'domcontentloaded' });
    await page.reload({ waitUntil: 'domcontentloaded' });
    const hasMap = await page.waitForSelector('.leaflet-container', { timeout: 6000 }).then(() => true, () => false);
    if (prepare) await prepare(page);
    const ok = hasMap ? await tilesReady(page) : true;
    await page.waitForTimeout(2500);
    if (ok) {
      await frame(page);
      await page.screenshot({ path: path.join(OUTPUT_DIR, name) });
      console.log(`  ${name} ✓`);
      return;
    }
    console.log(`  ${name} tiles missing, retry ${i}/${attempts}`);
  }
  throw new Error(`${name}: map tiles never loaded`);
}

(async () => {
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.setDefaultTimeout(60000);

  await shoot(page, 'gambar_4.11_dashboard_cms.png', CMS);

  await shoot(page, 'gambar_4.12_route_studio.png', `${CMS}#/routes`, async (p) => {
    await p.getByText(ROUTE).first().click();
    await p.getByRole('button', { name: /^details$/i }).click().catch(() => {});
  });

  await shoot(page, 'gambar_4.13_trip_jadwal.png', `${CMS}#/routes`, async (p) => {
    await p.getByText(ROUTE).first().click();
    await p.getByRole('button', { name: /^stops$/i }).click();
    await p.waitForSelector('input[type=time]');
  });

  await shoot(page, 'gambar_4.14_web_viewer.png', WEB);

  await browser.close();
})();
