// Legt ÖPNV-Kacheln für die fertig vorbereiteten Städte als Dateien unter oe/ ab (Haltestellen und Linien aus OpenStreetMap).
// Die App lädt diese Dateien zuerst und fragt Overpass nur für Kacheln ohne Datei. So hängt die Karte nicht von
// überlasteten Overpass-Servern ab (Münchner Zentrum: 1,6 MB Antwort, oft Zeitüberschreitung).
// Aufruf: node tools/oepnv-cache.mjs   (läuft im Workflow „ÖPNV-Kacheln erzeugen“)
import fs from "node:fs"; import vm from "node:vm";
const code = fs.readFileSync(new URL("../quelle/oepnv.js", import.meta.url), "utf8");
const UA = {"User-Agent": "Stadtgaenger-Cache/1.0 (private travel app; github.com/Pez66Admin/stadtgaenger)", "Content-Type": "application/x-www-form-urlencoded"};
const EP = ["https://overpass-api.de/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter", "https://overpass.private.coffee/api/interpreter"];
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function overpass(q, ms = 12000){ let last;
  for (let round = 0; round < 4; round++){
    for (const ep of EP){ const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), 120000), t0 = Date.now();
      try { const r = await fetch(ep, {method:"POST", headers:UA, body:"data="+encodeURIComponent(q), signal:ctl.signal}); clearTimeout(tm);
        const txt = await r.text(); if (!r.ok) throw new Error("HTTP "+r.status);
        const j = JSON.parse(txt); console.log(`  ${ep.split("/")[2]}: ${(txt.length/1024).toFixed(0)} KB in ${((Date.now()-t0)/1000).toFixed(1)} s`); return j; }
      catch(e){ clearTimeout(tm); last = e; console.log("  Fehler", ep.split("/")[2], e.message.slice(0, 80)); } }
    await sleep(20000 * (round + 1)); }
  throw last; }
const R = 6371;
const dist = (a,b) => { const t=Math.PI/180, dLa=(b.lat-a.lat)*t, dLo=(b.lon-a.lon)*t; const h=Math.sin(dLa/2)**2+Math.cos(a.lat*t)*Math.cos(b.lat*t)*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); };
const ctx = {console, overpass, dist, R, Date, JSON, Math, Object, Set, Promise, setTimeout, clearTimeout,
  store:{get:(k,d)=>d, set(){}}, esc:s=>String(s), $:()=>null, toast(){}, localStorage:{setItem(){}, removeItem(){}},
  document:{createElement:()=>({}), head:{appendChild(){}}, addEventListener(){}}, window:{}, S:{city:{}}, fetch:undefined};
vm.createContext(ctx);
vm.runInContext(code + "\n;globalThis.T = {OE, oeLoadCell, oeCellKey, OE_CELL, oeBusPack};", ctx);
const T = ctx.T; T.OE.on = true;
// Kacheln: jede Kachel mit mindestens einem Ort einer fertigen Stadt (Dateien quelle/cities/*.js)
const keys = new Map();
// Alle fertigen Städte liegen in quelle/cities/*.js (George Town und Malakka seit Audit B19 in gt-0-daten.js und mk-0-daten.js)
const files = ["stadtgaenger.html", ...fs.readdirSync(new URL("../quelle/cities/", import.meta.url)).map(f => "cities/" + f)];
for (const f of files){
  const src = fs.readFileSync(new URL("../quelle/" + f, import.meta.url), "utf8");
  // auch Führer-Einträge der Form MI("Name", Sterne, lat, lon, …)
  const pts = [...src.matchAll(/lat"?\s*:\s*(-?[0-9.]+)\s*,\s*"?lon"?\s*:\s*(-?[0-9.]+)/g), ...src.matchAll(/\bMI\(\s*"[^"]*"\s*,\s*[^,]*,\s*(-?[0-9.]+)\s*,\s*(-?[0-9.]+)/g)];
  for (const m of pts){
    if (Math.abs(+m[1]) < 0.5 && Math.abs(+m[2]) < 0.5) continue; // Platzhalter 0,0
    // Kachel des Orts plus alle 8 Nachbarn, damit beim Verschieben der Karte rund um die Stadt nichts live nachlädt
    const la0 = Math.floor(+m[1]/T.OE_CELL), lo0 = Math.floor(+m[2]/T.OE_CELL);
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++){
      const la = (la0+a)*T.OE_CELL, lo = (lo0+b)*T.OE_CELL;
      keys.set(T.oeCellKey(la+1e-6, lo+1e-6, T.OE_CELL), [la, lo]); } } }
console.log("Kacheln:", [...keys.keys()].join(" "));
fs.mkdirSync(new URL("../oe/", import.meta.url), {recursive:true});
const done = [];
for (const [key, [la, lo]] of keys){
  const fn = new URL(`../oe/${key.replace(",", "_")}.json`, import.meta.url);
  if (!process.env.FORCE && fs.existsSync(fn) && Date.now() - JSON.parse(fs.readFileSync(fn, "utf8")).at < 60*864e5){ console.log("==", key, "schon vorhanden"); done.push(key); continue; }
  console.log("==", key); T.OE.cells = {}; T.OE.err = false;
  await T.oeLoadCell(la, lo);
  const c = T.OE.cells[key];
  if (!c || T.OE.err){ console.log("  FEHLER, Kachel bleibt ohne Datei"); continue; }
  const out = {at: Date.now(), stops: c.stops, lines: c.lines};
  fs.writeFileSync(new URL(`../oe/${key.replace(",", "_")}.json`, import.meta.url), JSON.stringify(out));
  console.log(`  ${c.stops.length} Stationen, ${c.lines.length} Linien, ${(JSON.stringify(out).length/1024).toFixed(0)} KB`);
  done.push(key); await sleep(5000);
}
// Buslinien je Kachel (oe/bus/), lädt die App nur bei „Buslinien zeichnen“
fs.mkdirSync(new URL("../oe/bus/", import.meta.url), {recursive:true});
const busDone = [];
for (const [key, [la, lo]] of keys){
  const fn = new URL(`../oe/bus/${key.replace(",", "_")}.json`, import.meta.url);
  if (!process.env.FORCE && fs.existsSync(fn) && Date.now() - JSON.parse(fs.readFileSync(fn, "utf8")).at < 60*864e5){ busDone.push(key); continue; }
  console.log("== Bus", key);
  const bb = `${la.toFixed(3)},${lo.toFixed(3)},${(la+T.OE_CELL).toFixed(3)},${(lo+T.OE_CELL).toFixed(3)}`;
  try { const j = await overpass(`[out:json][timeout:180][bbox:${bb}];rel[route~"^(bus|trolleybus)$"];out geom(${bb});`);
    const out = {at: Date.now(), ...T.oeBusPack((j.elements||[]).filter(e => e.type==="relation"))};
    fs.writeFileSync(fn, JSON.stringify(out));
    console.log(`  ${out.lines.length} Buslinien, ${(JSON.stringify(out).length/1024).toFixed(0)} KB`); busDone.push(key); }
  catch(e){ console.log("  FEHLER, Buskachel bleibt ohne Datei", e.message); }
  await sleep(5000);
}
const old = fs.existsSync(new URL("../oe/index.json", import.meta.url)) ? JSON.parse(fs.readFileSync(new URL("../oe/index.json", import.meta.url), "utf8")).keys : [];
const all = [...new Set([...old.filter(k => fs.existsSync(new URL(`../oe/${k.replace(",", "_")}.json`, import.meta.url))), ...done])].sort();
const oldBus = fs.existsSync(new URL("../oe/index.json", import.meta.url)) ? (JSON.parse(fs.readFileSync(new URL("../oe/index.json", import.meta.url), "utf8")).bus || []) : [];
const bus = [...new Set([...oldBus, ...busDone])].filter(k => fs.existsSync(new URL(`../oe/bus/${k.replace(",", "_")}.json`, import.meta.url))).sort();
fs.writeFileSync(new URL("../oe/index.json", import.meta.url), JSON.stringify({at: new Date().toISOString().slice(0,10), keys: all, bus}));
console.log("FERTIG", done.length, "von", keys.size, "Kacheln");
