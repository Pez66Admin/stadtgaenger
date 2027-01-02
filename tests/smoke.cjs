// Smoketest: Startet die App im Handy-Format und spielt für jede fertige Stadt die Hauptaufgaben durch
// (Stadt öffnen, Entdecken, Ort öffnen, Tour planen, Tour starten). Schlägt fehl bei JavaScript-Fehlern
// oder wenn ein Schritt nicht klappt. Aufruf aus dem Repo-Ordner: node tests/smoke.cjs
// Externe Anfragen werden blockiert (Server, Wikipedia, Karten), damit der Test nicht vom Netz abhängt.
// Nur Leaflet wird geladen: vom CDN oder, wenn LEAFLET_DIR gesetzt ist, aus diesem Ordner (…/leaflet/dist).
const http = require("http"), fs = require("fs"), path = require("path");
const { chromium, devices } = require("playwright");

const ROOT = path.resolve(__dirname, "..");
const LEAFLET_DIR = process.env.LEAFLET_DIR || "";
const TYPES = { ".html": "text/html; charset=utf-8", ".json": "application/json", ".js": "text/javascript", ".css": "text/css",
  ".png": "image/png", ".svg": "image/svg+xml", ".webmanifest": "application/manifest+json", ".mp3": "audio/mpeg", ".mp4": "video/mp4" };

function serve(){
  const srv = http.createServer((req, res) => {
    let p = decodeURIComponent(new URL(req.url, "http://x").pathname);
    if (p.endsWith("/")) p += "index.html";
    const f = path.join(ROOT, p);
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()){ res.writeHead(404); return res.end(); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(f)] || "application/octet-stream" });
    fs.createReadStream(f).pipe(res);
  });
  return new Promise(r => srv.listen(0, "127.0.0.1", () => r(srv)));
}

const fails = [];
const check = (ok, msg) => { if (!ok) fails.push(msg); console.log((ok ? "  ok   " : "  FEHLER ") + msg); };

(async () => {
  const srv = await serve(); const base = `http://127.0.0.1:${srv.address().port}/`;
  const browser = await chromium.launch();
  const ctx = await browser.newContext({ ...devices["iPhone 13"], locale: "de-DE", serviceWorkers: "block" });
  await ctx.route("**/*", r => {
    const u = r.request().url();
    if (u.startsWith(base) || u.startsWith("data:") || u.startsWith("blob:")) return r.continue();
    if (u.includes("/ajax/libs/leaflet/")){
      if (!LEAFLET_DIR) return r.continue();
      const f = u.split("/").pop().split("?")[0].replace(".min.", ".");
      return r.fulfill({ path: path.join(LEAFLET_DIR, f.startsWith("leaflet") ? f : "images/" + f) });
    }
    return r.abort();
  });
  // Event-Suche (kostet Geld): Antwort des Servers nachstellen und Anfragen zählen
  let evCalls = 0, evMode = "ok";
  await ctx.route("**/events?*", async r => { evCalls++; await new Promise(f => setTimeout(f, 2500));
    if (evMode === "net") return r.abort();
    const from = new URL(r.request().url()).searchParams.get("from");
    await r.fulfill({ json: evMode === "ok" ? { events: [{ date: from, time: "19:00-21:00", title: "Testkonzert im Park", place: "Stadtpark", desc: "Ein Test.", url: "https://example.com", lat: null, lon: null }] } : { error: evMode }, headers: { "Access-Control-Allow-Origin": "*" } }); });
  const page = await ctx.newPage(); page.setDefaultTimeout(8000);
  const errors = [];
  page.on("pageerror", e => errors.push(e.message));

  await page.goto(base); await page.waitForSelector(".ctile");
  const n = await page.locator(".ctile").count();
  check(n >= 7, `Startseite zeigt ${n} fertige Städte`);
  const names = await page.locator(".ctile b").allInnerTexts();

  for (let i = 0; i < n && !process.env.SMOKE_ONLY; i++){   // SMOKE_ONLY=1: nur Startpunkt und Event-Suche
    const name = names[i];
    console.log(`\n${name}`);
    try {
      await page.goto(base); await page.waitForSelector(".ctile");
      await page.locator(".ctile").nth(i).click();
      await page.waitForSelector("#v-home.on");
      check((await page.locator("#hName").innerText()).trim() === name, "Stadt geöffnet");
      check(/^Zuletzt aktualisiert: \d+\. \S+ \d{4}$/.test((await page.locator("#hStand").innerText()).trim()), "Datum „Zuletzt aktualisiert“ sichtbar");

      await page.locator('nav.tabs button[data-v="list"]').click();
      await page.waitForSelector("#v-list.on #list button.item");
      const items = await page.locator("#list button.item").count();
      check(items >= 10, `Entdecken: ${items} Orte`);
      // Alle Filter ohne seitliches Schieben sichtbar, auch auf dem schmalsten iPhone
      const vp = page.viewportSize();
      for (const width of [320, vp.width]){
        await page.setViewportSize({ width, height: vp.height });
        check(await page.evaluate(() => { const row = document.querySelector("#dsRow");
          return row.scrollWidth <= row.clientWidth && [...row.querySelectorAll("button:not([hidden])")].every(b => { const r = b.getBoundingClientRect(); return r.width > 0 && r.left >= 0 && r.right <= innerWidth && b.scrollWidth <= b.clientWidth + 1; }); }), `Entdecken: alle Filter sichtbar bei ${width} px`);
      }

      // Zusatzfilter neben ihrem Bereich: schalten den Bereich bei Bedarf mit ein und lassen sich wieder ausschalten
      const pressed = sel => page.locator(sel).getAttribute("aria-pressed");
      if (await page.locator("#fGem").isVisible()){
        await page.locator('[data-ds="s"]').click(); await page.locator("#fGem").click();
        const g = await page.locator("#list button.item").count();
        check(await pressed('[data-ds="s"]') === "true" && await pressed("#fGem") === "true" && g > 0 && g < items, `Nur Geheimtipps: ${g} von ${items}`);
        await page.locator("#fGem").click();
        check(await pressed("#fGem") === "false" && await page.locator("#list button.item").count() >= items, "Geheimtipps wieder aus");
      }
      if (await page.locator("#dsRec").isVisible()){
        await page.locator("#dsRec").click();
        await page.waitForFunction(() => listFoodVisible().length > 0);
        check(await pressed('[data-ds="f"]') === "true" && await pressed("#dsRec") === "true" && await page.evaluate(() => { const l = listFoodVisible(); return GF.only && l.length > 0 && l.every(isRec); }), "Nur Empfehlungen beim Essen");
        await page.locator("#dsRec").click();
        check(await pressed("#dsRec") === "false" && await pressed('[data-ds="f"]') === "true", "Empfehlungen wieder aus, Essen bleibt an");
        await page.locator('[data-ds="f"]').click();
      }

      await page.locator('#lmSeg button[data-v="map"]').click();
      await page.locator("#mapList > .fsbtn").click();
      await page.waitForSelector("#mapList.mfull");
      await page.locator("#mapList > .fsbtn").click();
      await page.waitForSelector("#mapList:not(.mfull)");
      check(true, "Karte groß und wieder klein");
      await page.locator('#lmSeg button[data-v="list"]').click();

      await page.locator("#list button.item").first().click();
      await page.waitForSelector("#sheet:not([hidden]) h2");
      check((await page.locator("#sheet h2").first().innerText()).length > 2, "Ort geöffnet");
      await page.locator("#dClose").click();
      await page.waitForSelector("#sheet", { state: "hidden" });

      await page.locator('nav.tabs button[data-v="tour"]').click();
      await page.locator("#btnPlan").click();
      await page.waitForSelector("#btnGo");
      const stops = await page.locator("li.stop").count();
      check(stops >= 2, `Tour geplant: ${stops} Stopps`);
      // Alles am Weg ist eingebaut (amweg.js): kein passender Ort liegt an einer Fußstrecke, ohne Stopp zu sein
      const aw = await page.evaluate(() => { const T = S.tour, pts = [T.start, ...T.stops.map(x => x.p)], drin = new Set(pts.map(p => p.id)), E = endOf(T.start, T.ret); if (E) pts.push(E); const fehlt = new Set();
        for (let i = 1; i < pts.length; i++) if (leg(pts[i-1], pts[i]).mode === "walk") S.city.pois.forEach(q => { const d = dist(pts[i-1], pts[i]);
          if (!drin.has(q.id) && amWegOk(q, T.t0, T.t0 + S.budget) && dist(pts[i-1], q) + dist(q, pts[i]) - d < amWegMax(d)) fehlt.add(q.n); });
        return {fehlt: [...fehlt], kurz: T.stops.filter(x => x.kurz).length}; });
      check(!aw.fehlt.length, aw.fehlt.length ? `Am Weg, aber nicht in der Tour: ${aw.fehlt.join(", ")}` : `Nichts am Weg ausgelassen (${aw.kurz} kurze Halte)`);
      // Stadtseite: Der Pfeil auf der Karte „Deine geplante Tour“ erbt die helle Schrift der Karte und hat keinen Rahmen
      await page.locator('nav.tabs button[data-v="home"]').click();
      check(await page.locator("#hResume .arrow").evaluate(a => { const c = getComputedStyle(a); return c.color === getComputedStyle(a.parentElement).color && c.borderTopWidth === "0px"; }), "Pfeil auf der Tour-Karte hell und ohne Strich");
      await page.locator('nav.tabs button[data-v="tour"]').click();
      await page.locator("#btnGo").click();
      // Erst der Weg zum ersten Stopp, die Stopp-Seite öffnet sich mit „Ich bin da“ (tourstart.js).
      // Liegt der Startpunkt schon am ersten Stopp, geht sie gleich auf.
      if (await page.evaluate(() => S.tour.stops[0].leg.km >= 0.03)){
        await page.waitForSelector("#wegCard");
        check(await page.locator("#sheet").isHidden(), "Tour gestartet, Weg zum ersten Stopp sichtbar");
        await page.locator("#wegDa").click();
      }
      await page.waitForSelector("#sheet:not([hidden]) #dNext");
      check(true, "Erster Stopp offen");
      // „Nächster Stopp“ zeigt genauso erst den Weg (außer der nächste liegt direkt daneben oder die Tour ist zu Ende)
      if (await page.evaluate(() => S.tour.stops.length > 1 && S.tour.stops[1].leg.km >= 0.03)){
        await page.locator("#dNext").click();
        await page.waitForSelector("#wegCard:has-text('Auf dem Weg zu Stopp 2')");
        check(await page.locator("#sheet").isHidden(), "Nächster Stopp zeigt erst den Weg");
        await page.locator("#wegDa").click(); await page.waitForSelector("#sheet:not([hidden]) #dNext");
      }
      await page.locator("#dClose").click();
    } catch (e) {
      check(false, `${name}: ${e.message.split("\n")[0]}`);
    }
    // Tour für die nächste Stadt zurücksetzen
    await page.evaluate(() => { try { localStorage.clear(); } catch (e) {} });
  }

  console.log("\nStartpunkt per GPS (Rosenheim)");
  try {
    const title = () => page.locator("li.stop .card b").first().innerText();
    const openRo = async () => { await page.goto(base); await page.locator(".ctile", { hasText: "Rosenheim" }).click(); await page.waitForSelector("#v-home.on"); await page.locator('nav.tabs button[data-v="tour"]').click(); };
    const plan = async () => { if (await page.locator("#btnSettings").isVisible()){ await page.waitForSelector("#mapTour .leaflet-marker-icon", { state: "attached" }); await page.locator("#btnSettings").click(); } await page.locator("#btnPlan").click(); await page.waitForSelector("#btnPlan", { state: "hidden" }); await page.waitForSelector("li.stop .card b"); return title(); };
    await page.evaluate(() => localStorage.clear());
    // GPS in der Seite nachstellen: die Nachbildung von Chromium antwortet zeitweise gar nicht
    const gps = (latitude, longitude, accuracy) => page.evaluate(c => { sessionStorage.setItem("testGps", JSON.stringify(c)); }, { latitude, longitude, accuracy });
    await page.addInitScript(() => {
      const get = ok => { const c = sessionStorage.getItem("testGps"); if (c) setTimeout(() => ok({ coords: JSON.parse(c), timestamp: Date.now() }), 50); };
      Object.defineProperty(navigator, "geolocation", { value: { getCurrentPosition: get, watchPosition: ok => { get(ok); return 1; }, clearWatch(){} } });
    });
    await gps(47.8500, 12.1105, 15);   // rund 1 km vom nächsten Ort entfernt
    await openRo();
    let l = await plan(); check(l === "Mein Standort", `Weit weg von allen Orten kein „nahe …“: ${l}`);
    await gps(47.8557, 12.1274, 15);
    await page.evaluate(() => { const n = Date.now; Date.now = () => n() + 10 * 60000; });
    l = await plan(); check(l === "Mein Standort (nahe Max-Josefs-Platz)", `Zehn Minuten später wird der Standort neu geholt: ${l}`);
    await gps(47.8557, 12.1274, 2000);
    await openRo();   // gespeicherte Tour ist geladen
    l = await plan(); check(l === "Mein Standort (ungefähr, auf 2.0 km genau)".replace(".", ","), `Ungenauer Standort wird gesagt, auch nach gespeicherter Tour: ${l}`);
  } catch (e) { check(false, `Startpunkt: ${e.message.split("\n")[0]}`); }
  await page.evaluate(() => { localStorage.clear(); sessionStorage.removeItem("testGps"); });

  console.log("\nSuche mit Bildschirmtastatur");
  try {
    await page.goto(base); await page.locator(".ctile").first().click(); await page.waitForSelector("#v-home.on");
    await page.locator('nav.tabs button[data-v="tour"]').click();
    // Tastatur nachstellen: der sichtbare Bereich (visualViewport) wird 330 px niedriger
    const visible = await page.evaluate(() => { const h = innerHeight - 330; Object.defineProperty(visualViewport, "height", { configurable: true, get: () => h }); return h; });
    for (const [open, sheet, field, hit] of [["#tsPfBtn", "#tsPf", "#pfQ", "#pfList .pfrow"], ["#szStartBtn", "#tsStart", "#tsStart .szs input", "#tsStart .szlist .szrow"]]){
      await page.locator(open).tap(); await page.waitForTimeout(450); await page.locator(field).tap();
      await page.evaluate(() => visualViewport.dispatchEvent(new Event("resize")));
      const word = await page.evaluate(() => S.city.pois[0].n.slice(0, 5));
      await page.keyboard.type(word); await page.waitForTimeout(100);
      const f = await page.locator(field).boundingBox(), t = await page.locator(hit).first().boundingBox();
      check(f.y >= 0 && f.y < 120 && t.y >= f.y + f.height && t.y + t.height <= visible, `${sheet}: Suchfeld und erster Treffer über der Tastatur (${Math.round(t.y + t.height)} von ${visible} px)`);
      await page.locator(`${sheet} .done`).tap(); await page.waitForSelector(sheet, { state: "hidden" });
      check(!await page.locator(sheet).evaluate(e => e.classList.contains("kb")), `${sheet}: nach dem Schließen wieder normal`);
    }
  } catch(e){ check(false, "Suche mit Tastatur: " + e.message.split("\n")[0]); }

  console.log("\nEvent-Suche");
  try {
    check(evCalls === 0, `Städte öffnen startet keine Event-Suche (${evCalls} Anfragen)`);
    await page.goto(base); await page.locator(".ctile").first().click(); await page.waitForSelector("#v-home.on");
    check(await page.locator("#evSec .evhint").isVisible(), "Zugeklappt: Hinweis auf die Event-Suche");
    await page.locator("#evSec > summary").click();
    evMode = "limit"; await page.locator("[data-livesearch]").click();
    await page.waitForSelector("#evLive .evbar"); check(true, "Laufanzeige erscheint");
    await page.waitForSelector("#evLive:has-text('Monatslimit')"); check(true, "Monatslimit wird gemeldet");
    evMode = "ok"; await page.locator("[data-livesearch]").click();
    await page.locator('nav.tabs button[data-v="list"]').click();
    await page.waitForSelector("#toast:not([hidden]):has-text('Suche fertig')"); check(true, "Fertig-Meldung in anderem Tab");
    await page.goto(base); await page.waitForSelector("#v-cities.on .ctile"); check(true, "Neustart öffnet die Startseite mit allen Städten");
    await page.locator(".ctile").first().click();
    await page.waitForSelector("#evSec");
    if ((await page.locator("#evSec").getAttribute("open")) === null) await page.locator("#evSec > summary").click();
    await page.waitForSelector("#evLive.done"); check(await page.locator(".ev:has-text('Testkonzert')").count() === 1, "Ergebnis bleibt nach Neustart erhalten");
    const p2 = await ctx.newPage(); await p2.goto(base + "#tour-gt-i1-r600-2-3k");
    await p2.waitForSelector("#v-tour.on", { timeout: 8000 }); check(await p2.evaluate(() => S.city.id === "gt" && S.tour.stops.length === 2 && !S.tour.stops[0].kurz && S.tour.stops[1].kurz), "Geteilter Tour-Link öffnet direkt die Tour"); await p2.close();
    check(await page.locator("#evSec .evhint").count() === 0, "Nach der Suche kein Hinweis mehr");
    check(evCalls === 2, `Nur Knopfdrücke lösen Anfragen aus (${evCalls} von 2)`);
  } catch (e) { check(false, `Event-Suche: ${e.message.split("\n")[0]}`); }

  check(errors.length === 0, `JavaScript-Fehler: ${errors.length}` + (errors.length ? "\n    " + [...new Set(errors)].slice(0, 5).join("\n    ") : ""));
  await browser.close(); srv.close();
  console.log(fails.length ? `\n${fails.length} Fehler` : "\nAlles in Ordnung");
  process.exit(fails.length ? 1 : 0);
})();
