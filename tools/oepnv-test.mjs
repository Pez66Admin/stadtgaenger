// Prüft die ÖPNV-Abfragen aus quelle/oepnv.js gegen die echten Overpass-Server (nur Log-Ausgabe).
// Aufruf: node tools/oepnv-test.mjs
import fs from "node:fs"; import vm from "node:vm";
const code = fs.readFileSync(new URL("../quelle/oepnv.js", import.meta.url), "utf8");
const UA = {"User-Agent": "Stadtgaenger-Check/1.0 (private travel app; github.com/Pez66Admin/stadtgaenger)", "Content-Type": "application/x-www-form-urlencoded"};
const EP = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"];
async function overpass(q, ms = 12000){ let last;
  for (const ep of EP){ const ctl = new AbortController(), tm = setTimeout(() => ctl.abort(), ms), t0 = Date.now();
    try { const r = await fetch(ep, {method:"POST", headers:UA, body:"data="+encodeURIComponent(q), signal:ctl.signal}); clearTimeout(tm);
      const txt = await r.text(); if (!r.ok) throw new Error("HTTP "+r.status+" "+txt.slice(0,200).replace(/\s+/g," "));
      console.log(`  ${ep.split("/")[2]}: ${(txt.length/1024).toFixed(0)} KB in ${((Date.now()-t0)/1000).toFixed(1)} s`); return JSON.parse(txt); }
    catch(e){ clearTimeout(tm); last = e; console.log("  Fehler", ep.split("/")[2], e.message); } }
  throw last; }
const R = 6371;
const dist = (a,b) => { const t=Math.PI/180, dLa=(b.lat-a.lat)*t, dLo=(b.lon-a.lon)*t; const h=Math.sin(dLa/2)**2+Math.cos(a.lat*t)*Math.cos(b.lat*t)*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(h)); };
const ctx = {console, overpass, dist, R, Date, JSON, Math, Object, Set, Promise, setTimeout, clearTimeout,
  store:{get:(k,d)=>d, set(){}}, esc:s=>String(s), $:()=>null, toast(){}, localStorage:{setItem(){}, removeItem(){}},
  document:{createElement:()=>({}), head:{appendChild(){}}, addEventListener(){}}, window:{}, S:{city:{}}};
vm.createContext(ctx);
vm.runInContext(code + "\n;globalThis.T = {OE, oeLoadCell, oeRoutesAt, oeAllStops, oeAllLines, OE_CELL};", ctx);
const T = ctx.T; T.OE.on = true;
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TESTS = [
  {city:"München", region:"Bayern, Deutschland", at:[48.1374, 11.5755], stop:{n:"Marienplatz", lat:48.1374, lon:11.5755, t:["metro","train"]}},
  {city:"Venedig", region:"Venetien, Italien", at:[45.4375, 12.3358], stop:{n:"Rialto", lat:45.4380, lon:12.3364, t:["ferry"]}},
  {city:"George Town", region:"Penang, Malaysia", at:[5.4164, 100.3327], stop:null},
];
for (const t of TESTS){
  ctx.S.city = {name:t.city, region:t.region}; T.OE.cells = {}; T.OE.err = false;
  const la = Math.floor(t.at[0]/T.OE_CELL)*T.OE_CELL, lo = Math.floor(t.at[1]/T.OE_CELL)*T.OE_CELL;
  console.log(`\n== ${t.city} (Kachel ${la.toFixed(2)},${lo.toFixed(2)})`);
  await T.oeLoadCell(la, lo);
  if (T.OE.err) console.log("  FEHLER beim Laden");
  const st = T.oeAllStops(), ln = T.oeAllLines(), by = {};
  st.forEach(s => s.t.forEach(k => by[k] = (by[k]||0)+1));
  console.log("  Stationen:", st.length, JSON.stringify(by));
  console.log("  Beispiele:", st.filter(s => !s.t.includes("bus")).slice(0, 8).map(s => s.n+"["+s.t.join("+")+"]").join(", "));
  console.log("  Linien:", ln.length, ln.map(l => `${l.k}:${l.ref}${l.col?"("+l.col+")":""}/${l.g.length}`).join(" "));
  console.log("  Gespeicherte Größe:", (JSON.stringify(T.OE.cells).length/1024).toFixed(0), "KB");
  if (t.stop){ await sleep(2000); try { ctx.overpassMs = 25000; const L = await T.oeRoutesAt(t.stop); console.log(`  Linien an ${t.stop.n}:`, L.map(l => `${l.k}:${l.ref} ${l.from}↔${l.to}`).join(" | ")); } catch(e){ console.log("  FEHLER Linien an Station", e.message); } }
  await sleep(3000);
}
console.log("FERTIG");
