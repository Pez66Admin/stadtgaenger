// Sucht Orte in OpenStreetMap per Name im Umkreis unserer Koordinate (Overpass). Ausgabe nur im Log.
// Aufruf: node tools/osm-near.mjs quelle/osm-near.json   (Liste [{id, lat, lon, re:"regex", r:800}])
import fs from "node:fs";
const L = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const UA = {"User-Agent": "Stadtgaenger-Check/1.0 (private travel app; github.com/Pez66Admin/stadtgaenger)", "Content-Type": "application/x-www-form-urlencoded"};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const dist = (a, b) => { const R = 6371, t = Math.PI/180, dLa = (b.lat-a.lat)*t, dLo = (b.lon-a.lon)*t;
  const x = Math.sin(dLa/2)**2 + Math.cos(a.lat*t)*Math.cos(b.lat*t)*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(x)); };
for (const p of L) {
  const q = `[out:json][timeout:25];nwr(around:${p.r||800},${p.lat},${p.lon})[~"^(name|name:en|alt_name|old_name)$"~"${p.re}",i];out center 6;`;
  let hits = [];
  for (let k = 0; k < 3; k++) { try { const r = await fetch("https://overpass-api.de/api/interpreter", {method: "POST", headers: UA, body: "data=" + encodeURIComponent(q)});
      const j = await r.json(); hits = j.elements.map(e => { const c = e.center || e; return {name: e.tags.name, en: e.tags["name:en"], kind: Object.keys(e.tags).find(k => ["amenity","tourism","historic","building","leisure","man_made","highway","place"].includes(k)), v: e.tags.amenity||e.tags.tourism||e.tags.historic||e.tags.building||"", at: [+c.lat.toFixed(6), +c.lon.toFixed(6)], km: +dist(p, c).toFixed(3)}; }); break; }
    catch (e) { await sleep(5000); } }
  console.log(JSON.stringify({id: p.id, hits}));
  await sleep(1500);
}
console.log("FERTIG");
