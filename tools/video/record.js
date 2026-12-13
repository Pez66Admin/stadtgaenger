// Bildschirmaufnahmen für das Erklärvideo (iPhone-Größe). BASE=URL der App, sonst localhost.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const OUT = process.env.OUT || 'shots'; fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.BASE || 'http://localhost:8765/';
const LOCAL = !process.env.BASE;
const meta = {}; let n = 0;
(async () => {
  const b = await chromium.launch();
  const c = await b.newContext({ ...devices['iPhone 13'], locale: 'de-DE', timezoneId: 'Europe/Rome',
    geolocation: { latitude: 46.4983, longitude: 11.3548 }, permissions: ['geolocation'] });
  if (LOCAL) {
    await c.route(/leaflet\.min\.js/, r => r.fulfill({ path: '/tmp/ev/nm/node_modules/leaflet/dist/leaflet.js', contentType: 'text/javascript' }));
    await c.route(/leaflet\.min\.css/, r => r.fulfill({ path: '/tmp/ev/nm/node_modules/leaflet/dist/leaflet.css', contentType: 'text/css' }));
    await c.route(/^https?:\/\/(?!localhost)/, r => /leaflet/.test(r.request().url()) ? r.fallback() : r.abort());
  }
  const p = await c.newPage(); p.setDefaultTimeout(8000);
  const W = ms => p.waitForTimeout(ms);
  // Bild aufnehmen; optional Tipp-Punkt (Locator) merken, der danach angetippt wird
  async function shot(name, o = {}) {
    const id = String(++n).padStart(2, '0') + '-' + name; const m = {};
    if (o.tap) { await o.tap.scrollIntoViewIfNeeded().catch(()=>{}); const bb0 = await o.tap.boundingBox(); if (bb0 && (bb0.y < 90 || bb0.y + bb0.height > 600)) { await p.evaluate(d => window.scrollBy(0, d), bb0.y - 300); } await W(600); }
    if (o.full) { await p.screenshot({ path: `${OUT}/${id}-full.png`, fullPage: true }); m.full = 1; }
    if (o.tap) { const bb = await o.tap.boundingBox(); if (bb) m.tap = [bb.x + bb.width / 2, bb.y + bb.height / 2]; }
    await p.screenshot({ path: `${OUT}/${id}.png` });
    meta[id] = m; console.log('Bild', id, JSON.stringify(m));
    if (o.tap) { await o.tap.click(); await W(o.wait || 2500); }
  }
  async function step(label, fn) { try { await fn(); } catch (e) { console.log('FEHLER', label, String(e.message).split('\n')[0]); } }
  async function closeSheets() {
    for (let i = 0; i < 3; i++) {
      const f = p.locator('button:visible, a:visible', { hasText: /^(Fertig|Zurück|Schließen|✕)$/ }).first();
      if (await f.count()) { await f.click({ timeout: 3000 }).catch(() => {}); await W(700); } else break;
    }
    await p.keyboard.press('Escape'); await W(300);
  }
  const btn = (scope, text) => p.locator(`${scope} button:visible`, { hasText: text }).first();

  await p.goto(BASE); await W(4000);
  await step('start', async () => {
    await shot('start');
    await p.evaluate(() => window.scrollTo(0, 520)); await W(800);
    await shot('staedte', { tap: p.locator('#v-cities').getByText('Bozen', { exact: true }).first(), wait: 5000 });
  });
  await step('home', async () => {
    await p.evaluate(() => window.scrollTo(0, 0)); await W(1500);
    await shot('stadt', { full: true });
  });
  await step('ueber', async () => {
    const t = p.locator('#v-home details.about').first(); await t.scrollIntoViewIfNeeded(); await p.evaluate(() => window.scrollBy(0, 150)); await W(600);
    await shot('ueber');
  });
  await step('viertel', async () => {
    const t = btn('#v-home', 'Waltherplatz, Dom'); await t.scrollIntoViewIfNeeded(); await p.evaluate(() => window.scrollBy(0, 250)); await W(1200);
    await shot('stadtteile', { tap: t, wait: 3000 });
    await shot('viertel-blatt'); await closeSheets();
  });
  await step('entdecken', async () => {
    await p.evaluate(() => window.scrollTo(0, 0)); await W(300);
    await p.click('nav.tabs [data-v=list]'); await W(4000);
    await shot('entdecken', { tap: p.locator('#v-list button:visible', { hasText: '⚙' }).first(), wait: 1500 });
    await shot('filter'); await closeSheets();
  });
  await step('ort', async () => {
    await shot('entdecken2', { tap: p.locator('#v-list').getByText('Dom Maria Himmelfahrt', { exact: true }).locator('visible=true').first(), wait: 4000 });
    await shot('ort', { tap: p.locator('button:visible', { hasText: 'Führung anhören' }).first(), wait: 2500 });
    await shot('ort-player');
    await step('stop', async () => { await p.locator('#pStop').click(); });
    await closeSheets();
  });
  await step('tour', async () => {
    await p.click('nav.tabs [data-v=tour]'); await W(2000);
    const back = p.locator('#btnSettings:visible'); if (await back.count()) { await back.click(); await W(1000); }
    await shot('tour-planen', { tap: p.locator('#btnPlan'), wait: 6000 });
    await p.evaluate(() => window.scrollTo(0, 0)); await W(2500);
    await shot('tour-ergebnis', { full: true });
    await shot('tour-starten', { tap: p.locator('#btnGo'), wait: 4000 });
    await shot('stopp', { full: true });
  });
  await step('teilen', async () => {
    await p.click('nav.tabs [data-v=tour]'); await W(2000);
    const s = p.locator('#btnShare'); await s.scrollIntoViewIfNeeded(); await W(500);
    await shot('tour-teilen-knopf', { tap: s, wait: 2000 });
    await shot('tour-teilen'); await closeSheets();
  });
  await step('pause', async () => {
    await p.click('nav.tabs [data-v=home]'); await W(1500);
    const t = btn('#v-home', 'Pause machen'); await t.scrollIntoViewIfNeeded(); await W(500);
    await shot('pause-knopf', { tap: t, wait: 12000 });
    await shot('pause', { tap: p.locator('#pauseSheet button:visible', { hasText: 'Nur Führer-Tipps' }).first(), wait: 5000 });
    await p.evaluate(() => { const s = document.querySelector('#pauseSheet'); if (s) s.scrollTop = 520; }); await W(1500);
    await shot('pause-fuehrer'); await closeSheets();
  });
  await step('umgebung', async () => {
    await p.click('nav.tabs [data-v=region]'); await W(5000);
    await shot('umgebung', { full: true });
    await shot('umgebung-liste', { tap: btn('#v-region', 'Meran'), wait: 3000 });
    await shot('ausflug'); await closeSheets();
  });
  fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify(meta, null, 1));
  await b.close();
})();
