// Bildschirmaufnahmen für das Erklärvideo (iPhone-Größe). BASE=URL der App, sonst localhost.
const { chromium, devices } = require('playwright');
const fs = require('fs');
const OUT = process.env.OUT || 'shots'; fs.mkdirSync(OUT, { recursive: true });
const BASE = process.env.BASE || 'http://localhost:8765/';
const LOCAL = !process.env.BASE;
const meta = {}; let n = 0;
(async () => {
  const b = await chromium.launch({ args: ['--lang=de-DE'], env: { ...process.env, LANG: 'de_DE.UTF-8', LANGUAGE: 'de' } });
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
  async function step(label, fn) { try { await fn(); } catch (e) { console.log('FEHLER', label, String(e.message).split('\n')[0]); await p.screenshot({ path: OUT + '/fehler-' + label + '.png' }).catch(() => {}); } }
  async function closeSheets() {
    for (let i = 0; i < 3; i++) {
      const f = p.locator('button:visible, a:visible', { hasText: /^(Fertig|Zurück|Schließen|✕|✕ Karte verkleinern|× Karte verkleinern)$/ }).first();
      if (await f.count()) { await f.click({ timeout: 3000 }).catch(() => {}); await W(700); } else break;
    }
    await p.keyboard.press('Escape'); await W(300);
  }
  const btn = (scope, text) => p.locator(`${scope} button:visible`, { hasText: text }).first();

  const scrollTo = async (y) => { await p.evaluate(y => window.scrollTo(0, y), y); await W(900); };
  // Persönliche Startseite von Marion (nur Ansicht, nichts wird abgeschickt)
  await p.route(/wa\.me/, r => r.abort());
  await p.goto(BASE + '?f=marion-mrah8'); await W(4000);
  await step('marion', async () => {
    await shot('m-start');
    const box = p.locator('#fwish'); await box.scrollIntoViewIfNeeded(); await p.evaluate(() => window.scrollBy(0, 160)); await W(800);
    await shot('m-wunsch-leer');
    await p.fill('#fwCity', 'Lissabon'); await W(400); await p.fill('#fwWhen', 'im Frühling'); await W(600);
    await p.evaluate(() => document.activeElement && document.activeElement.blur()); await W(400);
    const go = p.locator('#fwGo'); const bb = await go.boundingBox();
    await shot('m-wunsch');
    meta[Object.keys(meta).pop()].tap = [bb.x + bb.width / 2, bb.y + bb.height / 2];
    await p.fill('#fwCity', ''); await p.fill('#fwWhen', '');
    await scrollTo(0); await p.evaluate(() => window.scrollBy(0, 700)); await W(800);
    await shot('m-staedte');
  });
  fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify(meta, null, 1));
  await b.close();
})();
