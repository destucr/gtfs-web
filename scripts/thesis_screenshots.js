/**
 * Thesis Screenshot Capture — BAB IV Gambar 4.11-4.14
 * CMS uses hash routing: http://localhost:5173/#/<page>
 */
const { chromium } = require('playwright');
const path = require('path');
const fs = require('fs');

const OUTPUT_DIR = path.join(__dirname, '..', 'screenshots');

function frame(page) {
  return page.evaluate(() => {
    document.body.style.cssText = 'background:#F2F2F7;margin:0;padding:28px;box-sizing:border-box;';
    const root = document.getElementById('root');
    if (root) {
      root.style.cssText = 'border-radius:12px;box-shadow:0 20px 50px rgba(0,0,0,0.14),0 0 1px rgba(0,0,0,0.08);overflow:hidden;';
    }
  });
}

(async () => {
  console.log('📸 Thesis screenshots starting...\n');
  fs.mkdirSync(OUTPUT_DIR, { recursive: true });

  const browser = await chromium.launch();
  const ctx = await browser.newContext({ viewport: { width: 1600, height: 900 }, deviceScaleFactor: 2 });
  const page = await ctx.newPage();
  page.setDefaultTimeout(60000);

  // ── 4.11  Dashboard / Overview ──────────────────────────────────────────
  process.stdout.write('  4.11 Dashboard CMS... ');
  await page.goto('http://localhost:5173/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(2500);
  await frame(page);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'gambar_4.11_dashboard_cms.png') });
  console.log('✓');

  // ── 4.12  Route Studio – rute dengan jalur tergambar ───────────────────
  process.stdout.write('  4.12 Route Studio (drawn path)... ');
  await page.goto('http://localhost:5173/#/routes', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const routeCard = await page.$('[class*="cursor-pointer"]');
  if (routeCard) {
    await routeCard.click();
    await page.waitForTimeout(1500);
    // Details tab shows the route path drawn on map + info panel
    await page.click('button:has-text("Details")').catch(() => {});
    await page.waitForTimeout(2500);
  }
  await frame(page);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'gambar_4.12_route_studio.png') });
  console.log('✓');

  // ── 4.13  Pengelolaan Trip & Jadwal (Stops tab = cascade schedule) ──────
  process.stdout.write('  4.13 Trip & Jadwal (cascade schedule)... ');
  await page.goto('http://localhost:5173/#/routes', { waitUntil: 'networkidle' });
  await page.waitForTimeout(1500);
  const routeCard2 = await page.$('[class*="cursor-pointer"]');
  if (routeCard2) {
    await routeCard2.click();
    await page.waitForTimeout(1500);
    await page.click('button:has-text("Stops")').catch(() => {});
    await page.waitForTimeout(2500);
  }
  await frame(page);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'gambar_4.13_trip_jadwal.png') });
  console.log('✓');

  // ── 4.14  Web Viewer – peta publik + posisi kendaraan ──────────────────
  process.stdout.write('  4.14 Web Viewer Publik... ');
  await page.goto('http://localhost:3000/', { waitUntil: 'networkidle' });
  await page.waitForTimeout(5000);
  await frame(page);
  await page.screenshot({ path: path.join(OUTPUT_DIR, 'gambar_4.14_web_viewer.png') });
  console.log('✓');

  await browser.close();
  console.log('\n✅ All 4 screenshots saved to screenshots/\n');
})();
