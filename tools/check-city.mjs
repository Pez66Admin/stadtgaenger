// Prüft die Orte einer Stadt: Gibt es die angehefteten Wikipedia-Artikel, wie weit liegen deren Koordinaten
// von unseren entfernt, welches Bild zeigen sie? Dazu eine Gegenprobe der Koordinaten über OpenStreetMap (Nominatim).
// Aufruf: node tools/check-city.mjs quelle/check-<stadt>.json  (Ausgabe nur im Log, nichts wird geändert)
import fs from "node:fs";
const pois = JSON.parse(fs.readFileSync(process.argv[2], "utf8"));
const UA = {"User-Agent": "Stadtgaenger-Check/1.0 (private travel app; github.com/Pez66Admin/stadtgaenger)"};
const sleep = ms => new Promise(r => setTimeout(r, ms));
const dist = (a, b) => { const R = 6371, t = Math.PI/180, dLa = (b.lat-a.lat)*t, dLo = (b.lon-a.lon)*t;
  const x = Math.sin(dLa/2)**2 + Math.cos(a.lat*t)*Math.cos(b.lat*t)*Math.sin(dLo/2)**2; return 2*R*Math.asin(Math.sqrt(x)); };
const out = [];
for (const p of pois) {
  const row = {id: p.id, n: p.n, wp: [], osm: null};
  for (const c of (p.wp || [])) {
    const [lang, ...rest] = c.split(":"); const title = rest.join(":");
    const u = `https://${lang}.wikipedia.org/w/api.php?action=query&format=json&redirects=1&prop=coordinates|pageimages&piprop=name|thumbnail&pithumbsize=200&titles=${encodeURIComponent(title)}`;
    try { let j; for (let k = 0; k < 4; k++){ const r = await fetch(u, {headers: UA}); const t = await r.text(); try { j = JSON.parse(t); break; } catch(e){ await sleep(5000*(k+1)); } }
      if (!j) throw new Error("Wikipedia antwortet nicht"); const pg = Object.values(j.query.pages)[0];
      if (pg.missing !== undefined) row.wp.push({c, missing: true});
      else row.wp.push({c, title: pg.title, img: pg.pageimage || null, km: pg.coordinates ? +dist(p, pg.coordinates[0]).toFixed(2) : null, at: pg.coordinates ? [pg.coordinates[0].lat, pg.coordinates[0].lon] : null});
    } catch (e) { row.wp.push({c, err: String(e)}); }
    await sleep(1500);
  }
  if (p.q) try { const u = `https://nominatim.openstreetmap.org/search?format=json&limit=3&q=${encodeURIComponent(p.q)}`;
    const j = await (await fetch(u, {headers: UA})).json();
    row.osm = j.map(x => ({name: x.display_name.slice(0, 70), type: x.type, km: +dist(p, {lat: +x.lat, lon: +x.lon}).toFixed(3), at: [+x.lat, +x.lon]}));
  } catch (e) { row.osm = {err: String(e)}; }
  await sleep(1100);
  out.push(row); console.log(JSON.stringify(row));
}
console.log("FERTIG", out.length);
