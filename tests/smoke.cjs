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
      Object.defineProperty(navigator, "geolocation", { configurable: true, value: { getCurrentPosition: get, watchPosition: ok => { get(ok); return 1; }, clearWatch(){} } });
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

  console.log("\nLokale rund um den Standort (München)");
  try {
    // Dichte Innenstadt nachstellen: alle 40 m ein Café rund um den angefragten Punkt
    let asked = [];
    const grid = (lat, lon, R) => { const out = [], dy = 0.04/111.2, dx = dy/Math.cos(lat*Math.PI/180), la0 = Math.round(lat/dy), lo0 = Math.round(lon/dx), n = Math.ceil(R/40);
      for (let i = -n; i <= n; i++) for (let j = -n; j <= n; j++) if (Math.hypot(i, j)*40 <= R) out.push({ type: "node", id: (la0+i)*100000 + lo0+j, lat: (la0+i)*dy, lon: (lo0+j)*dx, tags: { amenity: "cafe", name: `Café ${la0+i}/${lo0+j}` } });
      return out; };
    await ctx.route(/overpass|maps\.mail\.ru/, r => { const m = decodeURIComponent(r.request().postData() || "").match(/around:(\d+),([\d.]+),([\d.]+)/); if (!m) return r.abort();
      asked.push([+m[2], +m[3]]); return r.fulfill({ json: { elements: grid(+m[2], +m[3], +m[1]) }, headers: { "Access-Control-Allow-Origin": "*" } }); });
    await page.addInitScript(() => { let cb = null; const pos = c => ({ coords: { latitude: c[0], longitude: c[1], accuracy: 15 }, timestamp: Date.now() }), at = () => JSON.parse(sessionStorage.getItem("testWalk") || "null");
      if (!at()) return;
      Object.defineProperty(navigator, "geolocation", { configurable: true, value: { getCurrentPosition: ok => setTimeout(() => ok(pos(at())), 20), watchPosition: ok => { cb = ok; setTimeout(() => ok(pos(at())), 20); return 1; }, clearWatch(){} } });
      window.testWalk = c => { sessionStorage.setItem("testWalk", JSON.stringify(c)); cb(pos(c)); }; });
    await page.evaluate(() => { localStorage.clear(); sessionStorage.setItem("testWalk", "[48.1373,11.5754]"); localStorage.setItem("rg-lmode", '"food"'); localStorage.setItem("rg-lmView", '"map"'); });
    await page.goto(base); await page.locator(".ctile", { hasText: "München" }).click(); await page.waitForSelector("#v-home.on");
    await page.locator('nav.tabs button[data-v="list"]').click(); await page.waitForSelector("#mapList .pzpin");
    // Wie weit reichen die Symbole vom Standort in jede Himmelsrichtung? Und welches Lokal steht zuerst in der Liste?
    const seen = () => page.evaluate(() => { const me = window.livePos(), d = [0,0,0,0]; mapList.food.eachLayer(k => { const q = k.getLatLng(), y = (q.lat-me.lat)*111200, x = (q.lng-me.lon)*74200; d[0] = Math.max(d[0], y); d[1] = Math.max(d[1], x); d[2] = Math.max(d[2], -y); d[3] = Math.max(d[3], -x); });
      return { min: Math.round(Math.min(...d)), first: Math.round(listFoodVisible()[0].d*1000) }; });
    await page.waitForFunction(() => window.livePos() && !LF.loading);
    await page.waitForTimeout(8500); let w = await seen(); check(w.min > 600, `Lokale reichen in jede Richtung mindestens ${w.min} m weit`);
    await page.evaluate(() => testWalk([48.1361, 11.5737])); const n0 = asked.length; await page.waitForTimeout(8500);   // rund 180 m weiter, noch ohne neue Abfrage
    w = await seen(); check(w.first < 45 && w.min > 450 && asked.length === n0, `Nach kurzem Weg: nächstes Lokal ${w.first} m, Lokale bis ${w.min} m in jede Richtung (${asked.length - n0} neue Abfragen)`);
    await page.evaluate(() => testWalk([48.1290, 11.5600])); await page.waitForTimeout(8800);
    w = await seen(); check(w.first < 45 && w.min > 600, `Nach 1 km: Lokale sind um den neuen Standort geladen (${w.min} m)`);
    check(await page.evaluate(() => mapList.map.getBounds().contains([48.1290, 11.5600])), "Karte zeigt den neuen Standort");
    // „Hier suchen“ gilt nur, bis man weitergeht
    await page.evaluate(() => mapList.map.setView([48.1500, 11.5800], 16, { animate: false })); await page.locator(".herebtn").click(); await page.waitForFunction(() => !LF.loading && LF.ref.lat > 48.149);
    check(await page.evaluate(() => Math.abs(mapList.map.getCenter().lat - 48.15) < 0.002), "„Lokale hier suchen“ lässt den Ausschnitt stehen");
    await page.evaluate(() => testWalk([48.1320, 11.5600])); await page.waitForTimeout(8800);
    w = await seen(); check(w.first < 45, `Nach „Hier suchen“ weitergegangen: wieder Lokale am Standort (${w.first} m)`);
    if (process.env.SHOT) await page.screenshot({ path: process.env.SHOT });
  } catch (e) { check(false, `Lokale am Standort: ${e.message.split("\n")[0]}`); }
  await page.evaluate(() => { localStorage.clear(); sessionStorage.removeItem("testGps"); sessionStorage.removeItem("testWalk"); });

  console.log("\nNur jetzt geöffnete Lokale");
  try {
    // Montag, 4.1.2027, 15:00 Uhr in München
    const p3 = await ctx.newPage(); p3.setDefaultTimeout(8000); p3.on("pageerror", e => errors.push(e.message));
    await p3.clock.setFixedTime(new Date("2027-01-04T14:00:00Z"));
    const el = (id, name, oh) => ({ type: "node", id, lat: 48.1395 + id*0.0002, lon: 11.5760, tags: { amenity: "restaurant", name, ...(oh ? { opening_hours: oh } : {}) } });
    await p3.route(/overpass|maps\.mail\.ru/, r => r.fulfill({ headers: { "Access-Control-Allow-Origin": "*" }, json: { elements: [
      el(1, "Testlokal Offen", "Mo-Su 11:00-23:00"), el(2, "Testlokal Ruhetag", "Mo-Su 11:00-23:00; Mo off"), el(3, "Testlokal Pause", "Mo-Fr 11:00-14:00,17:30-22:00; PH off"), el(4, "Testlokal Unbekannt", "") ] } }));
    await p3.goto(base); await p3.locator(".ctile", { hasText: "München" }).click(); await p3.waitForSelector("#v-home.on");
    await p3.evaluate(() => { S.lmode = "food"; }); await p3.locator('nav.tabs button[data-v="list"]').click();
    const row = (box, n) => p3.locator(`${box} .pz`, { hasText: n });
    await row("#flist", "Testlokal Offen").waitFor();
    const shown = async box => [await row(box, "Testlokal Offen").count(), await row(box, "Testlokal Ruhetag").count(), await row(box, "Testlokal Pause").count(), await row(box, "Testlokal Unbekannt").count()].join("");
    check(await shown("#flist") === "1001", "Entdecken: offene und unbekannte Lokale, keine geschlossenen");
    check(/Öffnungszeiten unbekannt/.test(await row("#flist", "Testlokal Unbekannt").innerText()), "Unbekannte Zeiten sind beschriftet");
    await p3.locator("#lfOpen").click();
    check(await shown("#flist") === "1111" && /jetzt geschlossen, öffnet um 17:30/.test(await row("#flist", "Testlokal Pause").innerText()), "Ausgeschaltet: geschlossene Lokale sind markiert");
    check(/^[4-9]\d* Lokale$|^\d\d+ Lokale$/.test(await p3.locator("#lmNote").innerText()), "Anzahl oben stimmt nach dem Umschalten");
    await p3.evaluate(() => openPause()); await row("#pzList", "Testlokal Offen").waitFor();
    check(await shown("#pzList") === "1111" && !await p3.locator("#pzOpen").isChecked(), "Pause machen übernimmt die Einstellung");
    await p3.locator("#pzOpen").click(); check(await shown("#pzList") === "1001", "Pause machen: nur geöffnete");
    // Auswertung der Zeiten: [Angabe, Zeit in München, offen?]
    const bad = await p3.evaluate(list => list.filter(([oh, t, on]) => { const r = osmRules(oh), s = r && spanState(d => ohSpans(r, d) || [], new Date(t)); return (s ? s.on : null) !== on; }).map(x => x.join(" | ")), [
      ["Tu-Su 11:00-23:00", "2027-01-04T15:00", false], ["24/7", "2027-01-04T03:00", true], ["Fr,Sa 18:00-02:00", "2027-01-03T01:00", true], ["Fr,Sa 18:00-02:00", "2027-01-03T03:00", false],
      ["Mo-Fr 11:00-14:00, Sa 12:00-22:00", "2027-01-09T13:00", true], ["Sa,Su,PH 10:00-18:00; Mo-Fr 12:00-18:00", "2027-01-04T11:00", false], ["Apr-Oct: Mo-Su 10:00-22:00", "2027-01-04T12:00", false],
      ["Mo-Su 10:00-22:00+", "2027-01-04T12:00", true], ["sunrise-sunset", "2027-01-04T12:00", null], ["Mo-Fr 10:00-14:00; \"nach Vereinbarung\"", "2027-01-04T20:00", null], ["PH off", "2027-01-04T12:00", null], ["Mo[1] off; Tu-Su 10:00-20:00", "2027-01-04T12:00", null]]);
    check(bad.length === 0, "Öffnungszeiten richtig ausgewertet" + (bad.length ? ": " + bad.join(" / ") : ""));
    // Google: Wochenzeiten gelten, ein alter Status vom Server nicht
    const g = await p3.evaluate(() => { const week = ["Montag: 11:30–14:30 Uhr, 17:30–22:00 Uhr", "Dienstag: Geschlossen", ...["Mittwoch", "Donnerstag", "Freitag", "Samstag", "Sonntag"].map(d => d + ": 24 Stunden geöffnet")];
      const old = foodState({ g: { on: true, at: Date.now() - 5*3600e3, week } }), neu = foodState({ g: { on: true, at: Date.now() - 60e3, week } }); S.city = { ...S.city, id: "gt" }; return [old.on, old.t, neu.on, cityNow().getHours()].join("|"); });
    check(g === "false|öffnet um 17:30|true|22", `Google-Zeiten und Uhrzeit der Stadt (${g})`);
    await p3.close();
  } catch (e) { check(false, `Nur geöffnete Lokale: ${e.message.split("\n")[0]}`); }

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
