const { chromium } = require('playwright');
const path = require('path');

const OUT = path.join(__dirname, '..', 'screenshots');

(async () => {
  const browser = await chromium.launch();
  const page = await browser.newPage({ deviceScaleFactor: 2 });

  // ── routes.txt screenshot ──────────────────────────────────────────────
  await page.setViewportSize({ width: 1100, height: 420 });
  await page.setContent(`<!DOCTYPE html><html><head><style>
    *{box-sizing:border-box}body{background:#1e1e2e;color:#cdd6f4;
    font-family:'Courier New',monospace;font-size:13px;padding:28px;margin:0}
    .hdr{color:#89b4fa;font-size:11px;text-transform:uppercase;
    letter-spacing:.1em;margin-bottom:14px;font-weight:bold}
    table{border-collapse:collapse;width:100%}
    th{background:#313244;color:#cba6f7;padding:8px 14px;text-align:left;
    font-size:11px;border-bottom:2px solid #45475a}
    td{padding:7px 14px;border-bottom:1px solid #313244;font-size:12px}
    tr:nth-child(even)td{background:#181825}
  </style></head><body>
  <div class=hdr>GTFS Export — routes.txt (5 records)</div>
  <table>
    <tr><th>route_id</th><th>agency_id</th><th>route_short_name</th><th>route_long_name</th><th>route_type</th><th>route_color</th></tr>
    <tr><td>1</td><td>1</td><td>K1</td><td>Terminal - Alun Alun</td><td>3</td><td>007AFF</td></tr>
    <tr><td>2</td><td>1</td><td>K2</td><td>Terminal - Bukateja</td><td>3</td><td>FF9500</td></tr>
    <tr><td>3</td><td>1</td><td>K3</td><td>Sokaraja-Bancar</td><td>3</td><td>a55050</td></tr>
    <tr><td>4</td><td>1</td><td>K4</td><td>Brobot - Purbalingga</td><td>3</td><td>5ca257</td></tr>
    <tr><td>7</td><td>1</td><td>K5</td><td>Padamara - Kalimanah</td><td>3</td><td>f4a4e3</td></tr>
  </table></body></html>`);
  await page.screenshot({ path: `${OUT}/gambar_4.15_routes_txt.png` });
  console.log('  routes.txt screenshot done');

  // ── Wireframe CMS Route Studio ─────────────────────────────────────────
  await page.setViewportSize({ width: 1200, height: 680 });
  await page.setContent(`<!DOCTYPE html><html><head><style>
    *{box-sizing:border-box;margin:0;padding:0;font-family:Arial,sans-serif}
    body{background:#f0f0f0;padding:20px}
    .title{text-align:center;font-size:13px;font-weight:bold;margin-bottom:14px;color:#555;text-transform:uppercase}
    .app{display:flex;height:580px;background:#fff;border:2px solid #ccc;border-radius:4px;overflow:hidden}
    .sidebar{width:200px;border-right:2px solid #ccc;background:#f5f5f5;display:flex;flex-direction:column}
    .sh{padding:10px;border-bottom:1px solid #ccc;font-size:11px;font-weight:bold;background:#e8e8e8;text-align:center}
    .ni{padding:8px 12px;font-size:11px;border-bottom:1px solid #ddd;color:#555}
    .ni.a{background:#e0e8ff;font-weight:bold;color:#333}
    .ri{padding:8px 10px;font-size:10px;border-bottom:1px solid #eee;display:flex;align-items:center;gap:6px}
    .rb{width:24px;height:18px;border-radius:3px;font-size:9px;display:flex;align-items:center;justify-content:center;font-weight:bold;flex-shrink:0;color:#fff}
    .main{flex:1;position:relative;background:#e8eef4}
    .mp{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#aaa;font-size:12px;flex-direction:column;gap:8px;border:2px dashed #ccc}
    .tb{position:absolute;bottom:14px;left:50%;transform:translateX(-50%);display:flex;gap:8px}
    .btn{padding:5px 14px;font-size:10px;border:1.5px solid #999;border-radius:20px;background:#fff;font-weight:bold}
    .rl{position:absolute;top:42%;left:18%;width:64%;height:3px;background:#FF9500}
    .sd{position:absolute;width:10px;height:10px;border-radius:50%;background:orange;border:2px solid #fff}
    .panel{width:230px;border-left:2px solid #ccc;background:#fafafa;display:flex;flex-direction:column}
    .ph{padding:10px;border-bottom:1px solid #ccc;font-size:11px;font-weight:bold;background:#e8e8e8;display:flex;justify-content:space-between}
    .tabs{display:flex;border-bottom:1px solid #ccc}
    .tab{flex:1;padding:5px;text-align:center;font-size:10px;border-bottom:2px solid transparent}
    .tab.a{border-bottom:2px solid #4477ff;font-weight:bold;color:#4477ff}
    .pb{padding:10px;font-size:10px;flex:1}
    .fl{margin-bottom:8px}.fl label{display:block;font-size:9px;color:#888;margin-bottom:2px;text-transform:uppercase}
    .fl .v{border:1px solid #ccc;padding:4px 8px;border-radius:2px;background:#fff;font-size:10px}
  </style></head><body>
  <div class=title>Wireframe Low-Fidelity — CMS Route Studio</div>
  <div class=app>
    <div class=sidebar>
      <div class=sh>EXPLORER</div>
      <div class=ni>Operators (1)</div><div class=ni>Stops (16)</div>
      <div class="ni a">Routes (5)</div><div class=ni>Trips (5)</div>
      <div class=sh style="margin-top:4px">ROUTES</div>
      <div class=ri><div class=rb style=background:#007AFF>K1</div>Terminal - Alun Alun</div>
      <div class=ri style=background:#e8f0ff><div class=rb style=background:#FF9500>K2</div>Terminal - Bukateja</div>
      <div class=ri><div class=rb style=background:#a55050>K3</div>Sokaraja-Bancar</div>
      <div class=ri><div class=rb style=background:#5ca257>K4</div>Brobot - Purbalingga</div>
      <div class=ri><div class=rb style=background:#f4a4e3;color:#333>K5</div>Padamara - Kalimanah</div>
    </div>
    <div class=main>
      <div class=mp>[ Peta Interaktif — Leaflet/CARTO ]<div style=font-size:10px>Jalur rute digambar di atas peta</div></div>
      <div class=rl></div>
      <div class=sd style=top:40%;left:18%></div><div class=sd style=top:40%;left:40%></div>
      <div class=sd style=top:40%;left:62%></div><div class=sd style=top:40%;left:82%></div>
      <div class=tb><div class=btn>+ ADD STOP</div><div class=btn style=background:#111;color:#fff>TRACE PATH</div></div>
    </div>
    <div class=panel>
      <div class=ph><span>K2 Route Studio</span><span style=font-size:10px>x</span></div>
      <div class=tabs><div class=tab>Details</div><div class="tab a">Path</div><div class=tab>Stops</div></div>
      <div class=pb>
        <div class=fl><label>Shape ID</label><div class=v>SHP_K2</div></div>
        <div class=fl><label>Total Points</label><div class=v>412 titik</div></div>
        <div class=fl><label>Road-Snapping</label><div class=v>Aktif (OSRM)</div></div>
        <div class=fl><label>Panjang Jalur</label><div class=v>~12.4 km</div></div>
        <div style=margin-top:14px;padding-top:10px;border-top:1px solid #eee>
          <div class=btn style=width:100%;text-align:center;margin-bottom:6px>Hapus Jalur</div>
          <div class=btn style=width:100%;text-align:center;background:#4477ff;color:#fff;border-color:#4477ff>Simpan Jalur</div>
        </div>
      </div>
    </div>
  </div></body></html>`);
  await page.screenshot({ path: `${OUT}/gambar_4.08_wireframe_cms.png`, fullPage: true });
  console.log('  CMS wireframe done');

  // ── Wireframe Web Viewer ───────────────────────────────────────────────
  await page.setViewportSize({ width: 1200, height: 680 });
  await page.setContent(`<!DOCTYPE html><html><head><style>
    *{box-sizing:border-box;margin:0;padding:0;font-family:Arial,sans-serif}
    body{background:#f0f0f0;padding:20px}
    .title{text-align:center;font-size:13px;font-weight:bold;margin-bottom:14px;color:#555;text-transform:uppercase}
    .app{display:flex;height:580px;background:#222;border:2px solid #444;border-radius:4px;overflow:hidden;position:relative}
    .sb{width:250px;background:#111;color:#eee;display:flex;flex-direction:column;z-index:2}
    .logo{padding:14px;border-bottom:1px solid #333;font-size:13px;font-weight:bold}
    .live{color:#4af;font-size:10px}
    .srch{padding:10px;border-bottom:1px solid #333}
    .srch input{width:100%;background:#222;border:1px solid #444;color:#eee;padding:6px 10px;border-radius:4px;font-size:11px}
    .sec{padding:8px 12px;font-size:9px;color:#888;text-transform:uppercase;letter-spacing:.1em;border-bottom:1px solid #222}
    .ri{padding:8px 12px;display:flex;align-items:center;gap:8px;font-size:11px}
    .dot{width:10px;height:10px;border-radius:50%;flex-shrink:0}
    .ma{flex:1;position:relative;background:#2a3040}
    .mp{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;color:#555;font-size:12px;flex-direction:column;gap:6px}
    .rl{position:absolute;height:3px;transform-origin:left center}
    .vh{position:absolute;width:22px;height:22px;border-radius:50%;border:2px solid #fff;display:flex;align-items:center;justify-content:center;font-size:11px}
    .dt{position:absolute;top:12px;right:12px;background:rgba(0,0,0,.6);color:#eee;padding:5px 12px;border-radius:20px;font-size:10px}
    .leg{position:absolute;bottom:14px;right:14px;background:rgba(0,0,0,.7);color:#eee;padding:8px 12px;font-size:10px;border-radius:6px;line-height:1.8}
  </style></head><body>
  <div class=title>Wireframe Low-Fidelity — Web Viewer Publik</div>
  <div class=app>
    <div class=sb>
      <div class=logo>TRANSIT MAP<br><span class=live>● LIVE ONLINE</span></div>
      <div class=srch><input placeholder="Cari rute atau halte..."></div>
      <div class=sec>Rute Tersedia</div>
      <div class=ri><div class=dot style=background:#007AFF></div>K1 Terminal - Alun Alun</div>
      <div class=ri><div class=dot style=background:#FF9500></div>K2 Terminal - Bukateja</div>
      <div class=ri><div class=dot style=background:#a55050></div>K3 Sokaraja-Bancar</div>
      <div class=ri><div class=dot style=background:#5ca257></div>K4 Brobot - Purbalingga</div>
      <div class=ri><div class=dot style=background:#f4a4e3></div>K5 Padamara - Kalimanah</div>
    </div>
    <div class=ma>
      <div class=mp>[ Peta Publik — Leaflet/CARTO Dark ]<div style=font-size:10px>Rute + posisi kendaraan real-time</div></div>
      <div class=rl style=top:44%;left:22%;width:52%;background:#007AFF;opacity:.7></div>
      <div class=rl style=top:54%;left:18%;width:46%;background:#FF9500;opacity:.7></div>
      <div class=vh style=top:42%;left:46%;background:#007AFF>🚌</div>
      <div class=vh style=top:52%;left:36%;background:#FF9500>🚌</div>
      <div class=dt>☀ Terang &nbsp; 🌙 Gelap</div>
      <div class=leg>● Rute Aktif<br>🚌 Kendaraan (Live)<br>○ Halte</div>
    </div>
  </div></body></html>`);
  await page.screenshot({ path: `${OUT}/gambar_4.09_wireframe_web.png`, fullPage: true });
  console.log('  Web Viewer wireframe done');

  await browser.close();
  console.log('\n Done — 3 images saved to screenshots/');
})();
