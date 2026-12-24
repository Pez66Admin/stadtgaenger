/* Stadtgänger Service Worker (Audit B2/B4, 2026-12-15)
   - App-Seite: zuerst Netz (höchstens 2,5 s), sonst gespeicherte Fassung. So kommen neue Versionen sofort an,
     bei schlechtem oder keinem Netz startet die App trotzdem.
   - Leaflet und Schriften: gespeicherte Fassung sofort, im Hintergrund auffrischen.
   - Kartenkacheln (OpenStreetMap): nur was schon angesehen wurde (gespeicherte sofort, im Hintergrund frisch), höchstens 2.000. Kein Vorab-Download,
     das verbieten die Nutzungsregeln von OpenStreetMap.
   - Audio: nur aus dem Speicher, wenn die Stadt mit „Für offline speichern“ geladen wurde; Range-Anfragen werden bedient.
   - Server (workers.dev) und version.json: nie zwischengespeichert.
   - Stadtdaten c/<id>.js?v=<Prüfsumme> (Audit B4): gespeicherte Fassung sofort, ändert sich nie; ältere Versionen derselben Stadt werden gelöscht. */
const SWV = "2";
const SHELL = "sg-shell", LIB = "sg-lib", TILES = "sg-tiles", AUDIO = "sg-audio", IMG = "sg-img";
const TILE_MAX = 2000, IMG_MAX = 400;

self.addEventListener("install", e => {
  e.waitUntil(caches.open(SHELL).then(c => c.addAll(["./", "manifest.webmanifest", "icon-192.png", "icon-512.png", "icon-180.png"]).catch(() => {})).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => { e.waitUntil(self.clients.claim()); });

async function trim(name, max){
  const c = await caches.open(name), keys = await c.keys();
  for (let i = 0; i < keys.length - max; i++) await c.delete(keys[i]);
}
function timeout(ms){ return new Promise((_, rej) => setTimeout(() => rej(new Error("timeout")), ms)); }

async function pageFirst(req){
  const c = await caches.open(SHELL);
  try {
    const res = await Promise.race([fetch(req), timeout(2500)]);
    if (res && res.ok) c.put("./", res.clone());
    return res;
  } catch (e) {
    const hit = await c.match("./");
    return hit || fetch(req);
  }
}
async function netFirst(req, name){
  const c = await caches.open(name);
  try { const res = await fetch(req); if (res && res.ok) c.put(req, res.clone()); return res; }
  catch (e) { const hit = await c.match(req, {ignoreSearch: true}); if (hit) return hit; throw e; }
}
async function staleWhile(req, name, max){
  const c = await caches.open(name), hit = await c.match(req);
  const net = fetch(req).then(res => { if (res && (res.ok || res.type === "opaque")){ c.put(req, res.clone()); if (max) trim(name, max); } return res; }).catch(() => null);
  return hit || (await net) || Response.error();
}
async function cityFile(req){
  const c = await caches.open(SHELL), hit = await c.match(req);
  if (hit) return hit;
  try {
    const res = await fetch(req);
    if (res && res.ok){ const path = new URL(req.url).pathname;
      for (const k of await c.keys()) if (new URL(k.url).pathname === path) await c.delete(k);
      await c.put(req, res.clone()); }
    return res;
  } catch (e) { const old = await c.match(req, {ignoreSearch: true}); if (old) return old; throw e; }
}
async function audio(req){
  const c = await caches.open(AUDIO), hit = await c.match(req.url);
  if (!hit) return fetch(req);
  const range = req.headers.get("range");
  if (!range) return hit;
  const buf = await hit.arrayBuffer(), size = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(range) || [];
  let start = m[1] ? +m[1] : 0, end = m[2] ? +m[2] : size - 1;
  if (!m[1] && m[2]){ start = Math.max(0, size - +m[2]); end = size - 1; }
  end = Math.min(end, size - 1);
  return new Response(buf.slice(start, end + 1), {status: 206, headers: {
    "Content-Type": "audio/mpeg", "Content-Range": `bytes ${start}-${end}/${size}`, "Content-Length": String(end - start + 1), "Accept-Ranges": "bytes"}});
}

self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const u = new URL(req.url), same = u.origin === self.location.origin;
  if (/workers\.dev$/.test(u.hostname)) return;
  if (same){
    if (/\/version\.json$/.test(u.pathname)) return;
    if (req.mode === "navigate") return e.respondWith(pageFirst(req));
    if (/\/audio\/.+\.mp3$/.test(u.pathname)) return e.respondWith(audio(req));
    if (/\.(mp4)$/.test(u.pathname)) return;
    if (/\/c\/[a-z0-9]+\.js$/.test(u.pathname) && u.search) return e.respondWith(cityFile(req));
    return e.respondWith(netFirst(req, SHELL));
  }
  if (u.hostname === "cdnjs.cloudflare.com" || u.hostname === "fonts.googleapis.com" || u.hostname === "fonts.gstatic.com")
    return e.respondWith(staleWhile(req, LIB));
  if (u.hostname === "tile.openstreetmap.org") return e.respondWith(staleWhile(req, TILES, TILE_MAX));
  if (u.hostname === "upload.wikimedia.org") return e.respondWith(staleWhile(req, IMG, IMG_MAX));
});
