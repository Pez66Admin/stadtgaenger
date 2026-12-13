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

  const scrollTo = async (sel, y) => { await p.evaluate(([s, y]) => { const e = s ? document.querySelector(s) : null; if (e) e.scrollTop = y; else window.scrollTo(0, y); }, [sel, y]); await W(900); };
  const into = async (loc, dy = 0) => { await loc.scrollIntoViewIfNeeded(); if (dy) await p.evaluate(d => window.scrollBy(0, d), dy); await W(700); };
  const sheetBtn = t => p.locator('button:visible', { hasText: t }).first();

  await p.goto(BASE); await W(4000);
  await step('start', async () => {
    await shot('start');
    await scrollTo(null, 520);
    await shot('staedte');
    await into(p.locator('#v-cities button:visible, #v-cities input:visible').filter({ hasText: /Stadt suchen/ }).first(), 120).catch(() => {});
    await shot('andere-stadt');
    await scrollTo(null, 520);
    await shot('staedte-tap', { tap: p.locator('#v-cities').getByText('Bozen', { exact: true }).first(), wait: 5000 });
  });
  await step('stadt', async () => {
    await scrollTo(null, 0); await W(1000);
    await shot('stadt', { full: true });
    const ev = p.locator('#evSec > summary'); await into(ev, 80);
    await shot('heute', { tap: ev, wait: 2500 });
    await shot('heute-offen');
    await ev.click(); await W(500);
    await into(p.getByText('Geheimtipp des Tages', { exact: false }).first(), 60);
    await shot('geheimtipp');
  });
  await step('ueber', async () => {
    const a = p.locator('#v-home details.about > summary').first(); await into(a, 140);
    await shot('ueber', { tap: a, wait: 1500 });
    await shot('ueber-offen'); await a.click(); await W(400);
  });
  await step('viertel', async () => {
    const t = btn('#v-home', 'Waltherplatz, Dom'); await into(t, 250);
    await shot('stadtteile', { tap: t, wait: 3000 });
    await shot('viertel-blatt');
    await p.locator('button:visible', { hasText: /Tour nur/ }).first().scrollIntoViewIfNeeded().catch(e => console.log('tournur', e.message.split('\n')[0])); await W(1200);
    await shot('viertel-unten'); await closeSheets();
  });
  await step('entdecken', async () => {
    await scrollTo(null, 0);
    await p.click('nav.tabs [data-v=list]'); await W(4000);
    await shot('entdecken', { tap: p.locator('#v-list button.fi').first(), wait: 1500 });
    await shot('filter'); await closeSheets();
    await shot('entdecken-oepnv', { tap: p.locator('#v-list button.sw[aria-label="ÖPNV zeigen"]'), wait: 6000 });
    await shot('oepnv-an');
    await p.locator('#v-list button.sw[aria-label="ÖPNV zeigen"], #v-list button.sw[aria-label*="ÖPNV"]').first().click().catch(() => {}); await W(800);
    await shot('karte-gross-knopf', { tap: p.locator('#lmBig'), wait: 3000 });
    await shot('karte-gross'); await p.locator('button:visible', { hasText: 'Karte verkleinern' }).first().click().catch(() => {}); await W(1000); await closeSheets();
    const sb = p.locator('#v-list button.seenbtn').nth(1); await into(sb, 0);
    await shot('gesehen', { tap: sb, wait: 1500 });
    await shot('gesehen-an');
  });
  await step('ort', async () => {
    const it = p.locator('#v-list').getByText('Dom Maria Himmelfahrt', { exact: true }).locator('visible=true').first();
    await shot('liste-ort', { tap: it, wait: 4000 });
    await shot('ort', { tap: p.locator('#sheet button.favbtn'), wait: 1200 });
    await shot('ort-herz');
    const fl = p.locator('#dSpeakLong'); await into(fl, 0);
    await shot('ort-hoeren', { tap: fl, wait: 2500 });
    await shot('ort-player');
    await p.locator('#pStop').click().catch(() => {});
    await p.evaluate(() => { const s = document.querySelector('#sheet'); if (s) s.scrollTop = 1250; }); await W(1000);
    await shot('ort-fuehrung');
    await closeSheets();
  });
  await step('tour', async () => {
    await p.click('nav.tabs [data-v=tour]'); await W(2000);
    const back = p.locator('#btnSettings:visible'); if (await back.count()) { await back.click(); await W(1000); }
    await scrollTo(null, 0);
    await shot('tour-planen');
    for (const [id, n] of [['#tsWoBtn', 'tour-wo'], ['#tsWhatBtn', 'tour-was'], ['#tsPfBtn', 'tour-pflicht'], ['#tsWayBtn', 'tour-weg']]) {
      await shot(n + '-knopf', { tap: p.locator(id), wait: 1500 });
      await shot(n); await closeSheets();
    }
    await shot('tour-vorschlagen', { tap: p.locator('#btnPlan'), wait: 6000 });
    await scrollTo(null, 0); await W(2000);
    await shot('tour-ergebnis', { full: true });
    const r = p.locator('#btnReplan'); await into(r, 0);
    await shot('tour-knoepfe');
    await scrollTo(null, 0);
    await shot('tour-starten', { tap: p.locator('#btnGo'), wait: 4000 });
    await shot('stopp', { full: true });
  });
  await step('teilen', async () => {
    await p.click('nav.tabs [data-v=tour]'); await W(2000);
    const s = p.locator('#btnShare'); await into(s, 0);
    await shot('tour-teilen-knopf', { tap: s, wait: 2000 });
    await shot('tour-teilen'); await closeSheets();
  });
  await step('pause', async () => {
    await p.click('nav.tabs [data-v=home]'); await W(1500);
    const t = btn('#v-home', 'Pause machen'); await into(t, 0);
    await shot('pause-knopf', { tap: t, wait: 12000 });
    await shot('pause', { tap: p.locator('#pauseSheet button:visible', { hasText: 'Nur Führer-Tipps' }).first(), wait: 5000 });
    await p.locator('#pauseSheet summary:visible', { hasText: 'Feiner wählen' }).first().click().catch(e => console.log('feiner', e.message.split('\n')[0])); await W(1200);
    await shot('pause-feiner');
    await p.locator('#pauseSheet summary:visible', { hasText: 'Feiner wählen' }).first().click().catch(() => {}); await W(600);
    await p.evaluate(() => { const s = document.querySelector('#pauseSheet'); if (s) s.scrollTop = 520; }); await W(1500);
    await shot('pause-fuehrer'); await closeSheets();
  });
  await step('lieblinge', async () => {
    const h = p.getByText('Deine Lieblingsorte', { exact: false }).first(); await into(h, -40);
    await shot('lieblingsorte');
  });
  await step('umgebung', async () => {
    await p.click('nav.tabs [data-v=region]'); await W(5000);
    await scrollTo(null, 0);
    await shot('umgebung', { full: true });
    await shot('umgebung-filter-knopf', { tap: p.locator('#v-region button:visible', { hasText: '⚙' }).first(), wait: 1500 });
    await shot('umgebung-filter'); await closeSheets();
    await shot('umgebung-liste', { tap: btn('#v-region', 'Meran'), wait: 3000 });
    await shot('ausflug');
    await p.getByText(/Bus & Bahn · ca/).first().scrollIntoViewIfNeeded().catch(e => console.log('anfahrt', e.message.split('\n')[0])); await p.mouse.wheel(0, 250); await W(1200);
    await shot('ausflug-anfahrt'); await closeSheets();
  });
  fs.writeFileSync(`${OUT}/meta.json`, JSON.stringify(meta, null, 1));
  await b.close();
})();
