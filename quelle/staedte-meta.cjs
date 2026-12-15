// Audit B4: Liest aus den Stadtdateien, was die App schon vor dem Nachladen einer Stadt braucht
// (Name, Mittelpunkt, Suchnamen, Zahl der Orte, Kachel auf der Städteseite, Skyline). Aufruf durch build.py:
//   node staedte-meta.cjs bz:cities/bz-1-orte.js,cities/bz-2-info.js ib:…
// Die Dateien laufen in einer Hülle, in der jeder unbekannte Name ein harmloser Platzhalter ist;
// gebraucht werden nur die Stadt selbst sowie PREPARED.push und SKY.<id>. Ausgabe: JSON auf stdout.
const fs = require("fs"), vm = require("vm");
const P = new Proxy(function(){}, {
  get: (t, k) => k === Symbol.toPrimitive ? () => "" : k === Symbol.iterator ? function*(){} : P,
  apply: () => P, construct: () => P, set: () => true, has: () => true });
const out = {};
for (const arg of process.argv.slice(2)){
  const [id, list] = arg.split(":"), code = list.split(",").map(f => fs.readFileSync(f, "utf8")).join("\n");
  const own = {PREPARED: [], SKY: {}};
  const G = new Proxy(own, {
    has: (t, k) => k in t || !(k in globalThis),
    get: (t, k) => k in t ? t[k] : k === Symbol.unscopables ? undefined : P,
    set: (t, k, v) => { t[k] = v; return true; } });
  vm.runInNewContext("with (__G) {\n" + code + "\n}", {__G: G}, {filename: id + ".js"});
  const e = own.PREPARED.find(x => { try { return x.c().id === id; } catch(err){ return false; } });
  if (!e) throw new Error(`Stadt ${id}: kein PREPARED.push mit id "${id}" gefunden`);
  const c = e.c();
  if (!Array.isArray(c.pois) || !c.pois.length || !Array.isArray(c.center)) throw new Error(`Stadt ${id}: pois oder center fehlen`);
  out[id] = {
    meta: {id: c.id, name: c.name, gq: c.gq, region: c.region, alias: c.alias || [], center: c.center, n: c.pois.length},
    tile: {wp: e.wp, img: e.img, tag: e.tag, info: e.info()},
    sky: own.SKY[id] || null };
}
process.stdout.write(JSON.stringify(out));
