/* ---------- 19. ÖPNV auf der Karte: Stationen und Linien aus OpenStreetMap ----------
   Gratis über Overpass (gleiche Server wie Essen & Trinken). Geladen wird nur, wenn ÖPNV eingeschaltet ist,
   in Kacheln von ca. 5 km, die das Gerät 14 Tage lang merkt. Buslinien werden nur auf Wunsch gezeichnet. */
const OE_T = {
  metro: {n:"U-Bahn / Metro", s:"U-Bahn", e:"🚇", c:"#2B6CB8"},
  train: {n:"S-Bahn / Zug",   s:"Zug",    e:"🚆", c:"#3FA34D"},
  tram:  {n:"Tram",           s:"Tram",   e:"🚋", c:"#D9433C"},
  bus:   {n:"Bus",            s:"Bus",    e:"🚌", c:"#C98A0C"},
  ferry: {n:"Fähre / Vaporetto", s:"Fähre", e:"⛴️", c:"#2896B2"},
  cable: {n:"Seil- & Zahnradbahn", s:"Seilbahn", e:"🚡", c:"#8E6CC9"},
};
const OE_KEYS = Object.keys(OE_T);
// Kleine weiße Symbole für Haltestellen-Schilder
const OE_SYM = {
  bus: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="#fff"><path d="M6 3h12a2 2 0 012 2v11a2 2 0 01-1 1.7V20a1 1 0 01-1 1h-1a1 1 0 01-1-1v-1H8v1a1 1 0 01-1 1H6a1 1 0 01-1-1v-2.3A2 2 0 014 16V5a2 2 0 012-2zm0 3v5h12V6H6zm1.5 7.5a1.5 1.5 0 100 3 1.5 1.5 0 000-3zm9 0a1.5 1.5 0 100 3 1.5 1.5 0 000-3z"/></svg>`,
  tram: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="#fff"><path d="M11 2h2v2h3a2 2 0 012 2v10a2 2 0 01-1.2 1.8L18 21h-2l-1-3H9l-1 3H6l1.2-3.2A2 2 0 016 16V6a2 2 0 012-2h3V2zM8 7v4h8V7H8zm1 6.5a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6zm6 0a1.3 1.3 0 100 2.6 1.3 1.3 0 000-2.6z"/></svg>`,
  ferry: `<svg viewBox="0 0 24 24" width="62%" height="62%" fill="#fff"><path d="M9 3h6v3h3l2 6-8 3-8-3 2-6h3V3zm-7 15c2 0 3-1 5-1s3 1 5 1 3-1 5-1 3 1 5 1v2c-2 0-3-1-5-1s-3 1-5 1-3-1-5-1-3 1-5 1v-2z"/></svg>`};
const OE_ROUTE = {subway:"metro", light_rail:"metro", monorail:"metro", tram:"tram", train:"train", ferry:"ferry", funicular:"cable", aerialway:"cable", bus:"bus", trolleybus:"bus"};
const OE_CELL = 0.05, OE_BCELL = 0.02;
const OE = Object.assign({on:false, types:{metro:1, train:1, tram:1, bus:1, ferry:1, cable:1}, lines:true, busLines:false, tourOnly:false}, store.get("oepnv", {}));
OE.cells = {}; OE.bcells = {}; OE.loading = new Set(); OE.hl = null; OE.err = false; OE.extra = {};
const oeSave = () => store.set("oepnv", {on:OE.on, types:OE.types, lines:OE.lines, busLines:OE.busLines, tourOnly:OE.tourOnly});
const oeOnTypes = () => OE_KEYS.filter(k => OE.types[k]);
const oeDACH = () => /deutschland|germany|österreich|austria|schweiz|switzerland/i.test((S.city?.region||"") + " " + (S.city?.name||""));

{ const st = document.createElement("style"); st.textContent = `
.oebtn .bdg{background:var(--teal);color:var(--teal-ink);border-radius:999px;padding:0 7px;font-size:.75rem;font-weight:700;line-height:1.5}
.oebtn.on{border-color:var(--teal);color:var(--teal)}
.oectl{border:2px solid rgba(0,0,0,.2);background:#fff;color:#333;border-radius:10px;height:36px;padding:0 10px;font:700 13px Inter,system-ui,sans-serif;display:flex;align-items:center;gap:5px;cursor:pointer;white-space:nowrap}
.oectl.on{color:#0E6B66;border-color:#0E6B66}
.oest{display:flex;align-items:center;justify-content:center;width:100%;height:100%;box-sizing:border-box;border-radius:5px;background:#0E1716;border:2px solid #fff;color:#fff;font:800 11px/1 Inter,system-ui,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.4)}
.oest.r{border-radius:50%;font-size:10px}
.oelg{position:absolute;left:8px;right:8px;bottom:20px;z-index:1000;background:color-mix(in srgb,var(--surface) 94%,transparent);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:6px 8px;font-size:12px;box-shadow:0 2px 10px rgba(0,0,0,.2)}
.mapbox:has(.livebar:not([hidden])) .oelg{bottom:82px}
.mapbox.mfull .oelg{bottom:calc(80px + env(safe-area-inset-bottom,0px))}
.mapbox.mfull:has(.livebar:not([hidden])) .oelg{bottom:calc(142px + env(safe-area-inset-bottom,0px))}
.oelg .cs{display:flex;gap:5px;overflow-x:auto;-webkit-overflow-scrolling:touch;scrollbar-width:none;padding-bottom:1px}
.oelg .cs::-webkit-scrollbar{display:none}
.oelg .msg{color:var(--muted);margin-top:4px;line-height:1.3}
.oeln{display:inline-flex;align-items:center;border:0;border-radius:6px;padding:2px 7px;color:#fff;font:700 12px/1.4 Inter,system-ui,sans-serif;white-space:nowrap;flex:none;cursor:pointer}
.oeln.dim{opacity:.35}
.oeln.light{color:#111}
#oeSheet,#oeStop{z-index:120}
#oeSheet .fgrid{grid-template-columns:repeat(3,1fr)}
.oerow{display:flex;justify-content:space-between;align-items:center;gap:12px;padding:11px 0;border-top:1px solid var(--line);font-size:.92rem}
.oerow small{display:block;color:var(--muted);font-size:.78rem;margin-top:2px}
.oetg{flex:none;width:46px;height:28px;border-radius:14px;border:0;background:var(--line);position:relative;cursor:pointer}
.oetg::after{content:"";position:absolute;top:3px;left:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:left .15s}
.oetg[aria-pressed="true"]{background:var(--teal)}.oetg[aria-pressed="true"]::after{left:21px}
.oetg:disabled{opacity:.4}
.oelines{display:flex;flex-direction:column}
.oelines button{display:flex;align-items:center;gap:9px;border:0;border-top:1px solid var(--line);background:none;color:var(--ink);padding:9px 0;text-align:left;font-size:.88rem;cursor:pointer}
.oelines button .oeln{min-width:34px;justify-content:center}
.oestop .acts{display:flex;flex-direction:column;gap:8px;margin-top:12px}
.oestop .acts .btn{justify-content:center;padding:11px 14px;font-size:.95rem}
`; document.head.appendChild(st); }

/* ---- Daten holen ---- */
const oeCellKey = (la, lo, sz) => `${(Math.floor(la/sz)*sz).toFixed(2)},${(Math.floor(lo/sz)*sz).toFixed(2)}`;
function oeCellsFor(b, sz){
  const out = [], s = Math.floor(b.getSouth()/sz), n = Math.floor(b.getNorth()/sz), w = Math.floor(b.getWest()/sz), e = Math.floor(b.getEast()/sz);
  for (let y = s; y <= n; y++) for (let x = w; x <= e; x++) out.push([y*sz, x*sz]);
  return out;
}
function oeType(t){
  const T = new Set();
  if (t.station==="subway" || t.subway==="yes" || t.station==="light_rail" || t.light_rail==="yes" || t.station==="monorail" || t.monorail==="yes") T.add("metro");
  if (t.station==="funicular" || t.funicular==="yes" || t.aerialway==="station") T.add("cable");
  if ((t.railway==="station" || t.railway==="halt") && !T.size && t.station!=="miniature") T.add("train");
  if (t.train==="yes" && t.railway) T.add("train");
  if (t.railway==="tram_stop" || t.tram==="yes") T.add("tram");
  if (t.highway==="bus_stop" || t.bus==="yes" || t.trolleybus==="yes" || t.amenity==="bus_station") T.add("bus");
  if (t.amenity==="ferry_terminal" || t.ferry==="yes") T.add("ferry");
  return T;
}
const oeNameOf = t => t["name:de"] || t.name || t["name:en"] || "";
// Haltestellen mit gleichem Namen in der Nähe zu einer zusammenfassen (Bahnsteige, beide Richtungen …)
function oeMergeStops(items){
  const byName = {}, out = [];
  for (const it of items){
    const key = (it.n || "?").toLowerCase(), near = (it.T.has("metro")||it.T.has("train")||it.T.has("cable")) ? .3 : .15;
    const list = byName[key] ||= [];
    const hit = it.n && list.find(s => dist(s, it) < near);
    if (hit){ it.T.forEach(x => hit.T.add(x)); if (it.rail && !hit.rail){ hit.lat = it.lat; hit.lon = it.lon; hit.rail = 1; } continue; }
    const s = {n:it.n, lat:it.lat, lon:it.lon, T:it.T, rail:it.rail}; list.push(s); out.push(s);
  }
  return out.map(s => ({n:s.n, lat:+s.lat.toFixed(5), lon:+s.lon.toFixed(5), t:[...s.T]}));
}
// Linien: beide Richtungen und Varianten einer Linie zusammenlegen, jede Strecke nur einmal
function oeMergeLines(rels, keepBus){
  const L = {};
  for (const r of rels){
    const t = r.tags||{}, k = OE_ROUTE[t.route]; if (!k || (k==="bus" && !keepBus)) continue;
    if (k==="train" && (/^(long_distance|high_speed|night|car|tourism)$/.test(t.service||"") || !(t.ref || t.name))) continue;
    const ref = (t.ref || t.name || "").trim(), key = k+"|"+ref+"|"+(t.colour||"").toLowerCase();
    const l = L[key] ||= {k, ref, col:t.colour||"", name:t.name||"", from:t.from||"", to:t.to||"", ids:[r.id], ways:{}};
    if (!l.ids.includes(r.id)) l.ids.push(r.id);
    for (const m of r.members||[]){
      if (m.type!=="way" || !m.geometry || l.ways[m.ref]) continue;
      const segs = []; let cur = [];
      for (const g of m.geometry){ if (!g){ if (cur.length > 1) segs.push(cur); cur = []; continue; } cur.push([+g.lat.toFixed(5), +g.lon.toFixed(5)]); }
      if (cur.length > 1) segs.push(cur);
      if (segs.length) l.ways[m.ref] = segs;
    }
  }
  return Object.values(L).filter(l => Object.keys(l.ways).length).map(l => ({k:l.k, ref:l.ref, col:l.col, name:l.name, from:l.from, to:l.to, ids:l.ids, g:Object.values(l.ways).flat()}));
}
// Buslinien kompakt speichern: jeder Straßenabschnitt nur einmal (w), Linien verweisen per Nummer darauf (x)
function oeBusPack(rels){
  const W = {}, L = {};
  for (const r of rels){
    const t = r.tags||{}; if (OE_ROUTE[t.route] !== "bus") continue;
    const ref = (t.ref || t.name || "").trim(), key = ref+"|"+(t.colour||"").toLowerCase();
    const l = L[key] ||= {k:"bus", ref, col:t.colour||"", name:t.name||"", from:t.from||"", to:t.to||"", ids:[], x:[]};
    if (!l.ids.includes(r.id)) l.ids.push(r.id);
    for (const m of r.members||[]){
      if (m.type!=="way" || !m.geometry) continue;
      if (!W[m.ref]){ const segs = []; let cur = [];
        for (const g of m.geometry){ if (!g){ if (cur.length > 1) segs.push(cur); cur = []; continue; } cur.push([+g.lat.toFixed(5), +g.lon.toFixed(5)]); }
        if (cur.length > 1) segs.push(cur); if (!segs.length) continue; W[m.ref] = segs; }
      if (!l.x.includes(m.ref)) l.x.push(m.ref);
    }
  }
  return {w:W, lines:Object.values(L).filter(l => l.x.length)};
}
const oeBusUnpack = d => (d.lines||[]).map(l => ({k:"bus", ref:l.ref, col:l.col, name:l.name, from:l.from, to:l.to, ids:l.ids, g:l.x.flatMap(i => d.w[i] || [])})).filter(l => l.g.length);
let oeIx = null;
function oeStaticIndex(){ const none = {keys:new Set(), bus:new Set()};
  if (typeof fetch !== "function" || !/^https?:/.test(globalThis.location?.protocol || "")) return Promise.resolve(none);
  return oeIx ??= fetch("oe/index.json", {cache:"no-cache"}).then(r => r.ok ? r.json() : {}).then(j => ({keys:new Set(j.keys || []), bus:new Set(j.bus || [])})).catch(() => none); }
// Buslinien einer vorbereiteten Stadt (Datei oe/bus/<Kachel>.json), nur wenn „Buslinien zeichnen“ an ist
async function oeLoadStaticBus(key){
  if (OE.bcells["s"+key] || OE.loading.has("s"+key)) return;
  OE.loading.add("s"+key);
  try { const r = await fetch(`oe/bus/${key.replace(",", "_")}.json`); if (r.ok) OE.bcells["s"+key] = {lines: oeBusUnpack(await r.json())}; } catch(e){}
  finally { OE.loading.delete("s"+key); }
}
async function oeLoadCell(la, lo){
  const key = oeCellKey(la+1e-6, lo+1e-6, OE_CELL);
  if (OE.cells[key] || OE.loading.has(key)) return;
  const st = store.get("oe-"+key, null);
  if (st && Date.now() - st.at < 14*864e5){ OE.cells[key] = st; return; }
  OE.loading.add(key);
  // Fertige Städte: Kachel liegt als Datei auf der Website (Workflow „ÖPNV-Kacheln erzeugen“), dann kein Overpass nötig
  try { const ix = await oeStaticIndex();
    if (ix.keys.has(key)){ const r = await fetch(`oe/${key.replace(",", "_")}.json`); if (r.ok){ const c = await r.json(); if (c?.stops){ OE.cells[key] = c; OE.err = false; OE.loading.delete(key); return; } } } } catch(e){}
  const bb = `${la.toFixed(3)},${lo.toFixed(3)},${(la+OE_CELL).toFixed(3)},${(lo+OE_CELL).toFixed(3)}`;
  const q = `[out:json][timeout:60][bbox:${bb}];
(nwr[railway~"^(station|halt|tram_stop)$"];node[highway=bus_stop];nwr[amenity~"^(ferry_terminal|bus_station)$"];node[public_transport~"^(platform|stop_position)$"][ferry=yes];nwr[aerialway=station];);
out center tags;
(rel[route~"^(subway|light_rail|monorail|tram|ferry|funicular|aerialway)$"];rel[route=train][ref~"^S ?[0-9]"];rel[route=train][service~"^(commuter|urban)$"];)->.r;
.r out body;
way(r.r)(${bb});
out geom(${bb});`;
  // Linien-Wege nur einmal laden und danach den Linien zuordnen. Früher kam jede Strecke pro Linie und Richtung einzeln
  // (Münchner Zentrum: 2,7 MB, oft zu langsam für das Handy). Bei Fehler einmal kurz warten und nochmal versuchen.
  try {
    let j; try { j = await overpass(q, 45000); } catch(e){ await new Promise(r => setTimeout(r, 2500)); j = await overpass(q, 45000); }
    const stops = [], rels = [], wg = {};
    for (const e of j.elements||[]) if (e.type==="way" && e.geometry) wg[e.id] = e.geometry;
    for (const e of j.elements||[]){
      if (e.type==="way" && e.geometry) continue;
      if (e.type==="relation" && e.tags?.route){ (e.members||[]).forEach(m => { if (m.type==="way" && wg[m.ref]) m.geometry = wg[m.ref]; }); rels.push(e); continue; }
      const t = e.tags||{}, p = e.center || e; if (p.lat==null) continue;
      const T = oeType(t); if (!T.size) continue;
      stops.push({n:oeNameOf(t), lat:+p.lat, lon:+p.lon, T, rail: (t.railway==="station"||t.railway==="halt") ? 1 : 0});
    }
    stops.sort((a,b) => b.rail - a.rail);
    const cell = {at:Date.now(), stops:oeMergeStops(stops), lines:oeMergeLines(rels, false)};
    OE.cells[key] = cell; OE.err = false;
    try { oeStoreCell(key, cell); } catch(e){}
  } catch(e){ OE.err = true; }
  finally { OE.loading.delete(key); }
}
// Höchstens 10 Kacheln im Gerät merken (älteste zuerst löschen); ist der Speicher voll, weitere alte löschen
function oeStoreCell(key, cell){
  const idx = store.get("oe-idx", []).filter(k => k !== key), del = k => { try { localStorage.removeItem("rg-oe-"+k); } catch(e){} };
  while (idx.length >= 10) del(idx.shift());
  const data = JSON.stringify(cell);
  for (;;){ try { localStorage.setItem("rg-oe-"+key, data); idx.push(key); break; } catch(e){ if (!idx.length) break; del(idx.shift()); } }
  store.set("oe-idx", idx);
}
async function oeLoadBusCell(la, lo){
  const key = oeCellKey(la+1e-6, lo+1e-6, OE_BCELL);
  if (OE.bcells[key] || OE.loading.has("b"+key)) return;
  OE.loading.add("b"+key);
  const bb = `${la.toFixed(3)},${lo.toFixed(3)},${(la+OE_BCELL).toFixed(3)},${(lo+OE_BCELL).toFixed(3)}`;
  try { const j = await overpass(`[out:json][timeout:30][bbox:${bb}];rel[route~"^(bus|trolleybus)$"];out geom(${bb});`, 35000);
    OE.bcells[key] = {lines: oeMergeLines((j.elements||[]).filter(e => e.type==="relation"), true)}; OE.err = false; }
  catch(e){ OE.err = true; }
  finally { OE.loading.delete("b"+key); }
}

/* ---- Auf die Karte zeichnen ---- */
const oeMaps = new Set();
const oeLineCol = l => /^#?[0-9a-f]{3}([0-9a-f]{3})?$/i.test(l.col) ? (l.col[0]==="#" ? l.col : "#"+l.col) : (/^[a-z]+$/i.test(l.col) ? l.col : OE_T[l.k].c);
const oeLight = c => { const m = /^#([0-9a-f]{6})$/i.exec(c) || (/^#([0-9a-f]{3})$/i.exec(c) ? [0, c.slice(1).split("").map(x=>x+x).join("")] : null);
  if (!m) return /^(white|yellow|lightyellow|gold|khaki)$/i.test(c); const v = parseInt(m[1],16); return (0.299*(v>>16) + 0.587*((v>>8)&255) + 0.114*(v&255)) > 170; };
const oeShort = l => { const r = l.ref || OE_T[l.k].s; return r.length > 10 ? r.slice(0, 9)+"…" : r; };
const oeLineId = l => l.k+"|"+l.ref+"|"+(l.col||"").toLowerCase();
function oeAllLines(){
  const by = {};
  const add = l => { const id = oeLineId(l), x = by[id]; if (!x){ by[id] = {...l, g:[...l.g]}; return; } x.g.push(...l.g); l.ids.forEach(i => { if (!x.ids.includes(i)) x.ids.push(i); }); };
  Object.values(OE.cells).forEach(c => c.lines.forEach(add));
  if (OE.busLines && OE.types.bus) Object.values(OE.bcells).forEach(c => c.lines.forEach(add));
  Object.values(OE.extra).forEach(add);
  return Object.values(by);
}
function oeAllStops(){
  const seen = new Set(), out = [];
  Object.values(OE.cells).forEach(c => c.stops.forEach(s => { const k = s.n+"|"+s.lat.toFixed(3)+","+s.lon.toFixed(3); if (seen.has(k)) return; seen.add(k); out.push(s); }));
  return out;
}
const oeRefSort = (a, b) => OE_KEYS.indexOf(a.k) - OE_KEYS.indexOf(b.k) || a.ref.localeCompare(b.ref, "de", {numeric:true});
function oeTourPts(){ const T = S.tour; if (!T || !T.stops?.length) return null; const pts = [T.start, ...T.stops.map(x=>x.p)]; const E = typeof endOf==="function" && endOf(T.start, T.ret); if (E) pts.push(E); return pts.filter(Boolean); }
function oeIcon(s){
  const pri = ["metro","train","cable","ferry","tram","bus"].find(k => s.t.includes(k) && OE.types[k]) || s.t[0];
  const dach = oeDACH();
  const txt = pri==="metro" ? (dach ? "U" : "M") : pri==="train" ? (dach ? "S" : "Z") : pri==="cable" ? "▲" : "";
  const big = pri==="metro" || pri==="train" || pri==="cable";
  const col = OE_T[pri].c;
  return big ? LEAF.divIcon({className:"", iconSize:[22,18], iconAnchor:[11,9], html:`<span class="oest" style="background:${pri==="metro"?"#0E1716":col}">${txt}</span>`})
             : null;
}
function oeRender(m){
  if (!m?.map || !window.LEAF) return;
  const map = m.map;
  if (!m.oe){
    map.createPane("oeLines").style.zIndex = 380; map.createPane("oeStops").style.zIndex = 590;
    m.oe = {lines: LEAF.layerGroup().addTo(map), stops: LEAF.layerGroup().addTo(map), rL: LEAF.canvas({pane:"oeLines", padding:.3}), rS: LEAF.canvas({pane:"oeStops", padding:.3})};
    let tm = null; map.on("moveend zoomend", () => { clearTimeout(tm); tm = setTimeout(() => { if (OE.on) oeEnsure(m); }, 450); });
    oeAddCtl(m);
  }
  m.oe.lines.clearLayers(); m.oe.stops.clearLayers(); oeCtlUpdate(m);
  const box = map.getContainer().parentElement; let lg = box.querySelector(":scope > .oelg");
  if (!OE.on){ lg?.remove(); return; }
  const z = map.getZoom(), vb = map.getBounds().pad(.25);
  // Linien
  const lines = OE.lines ? oeAllLines().filter(l => OE.types[l.k] && (l.k !== "bus" || z >= 14)) : [];
  const vis = [];
  for (const l of lines){
    const segs = l.g.filter(s => s.some(p => vb.contains(p))); if (!segs.length) continue; vis.push(l);
    const id = oeLineId(l), on = !OE.hl || OE.hl === id, col = oeLineCol(l);
    const w = l.k==="bus" ? 3 : l.k==="tram" ? 3.5 : 5;
    LEAF.polyline(segs, {renderer:m.oe.rL, pane:"oeLines", color:col, weight: OE.hl===id ? w+3 : w, opacity: on ? .9 : .12, dashArray: l.k==="ferry" ? "8 6" : null, interactive:false}).addTo(m.oe.lines);
  }
  // Stationen
  const tp = OE.tourOnly ? oeTourPts() : null;
  let stops = oeAllStops().filter(s => s.t.some(k => OE.types[k]) && vb.contains([s.lat, s.lon]));
  if (tp) stops = stops.filter(s => tp.some(p => dist(p, s) < .6));
  let hidden = 0;
  for (const s of stops){
    const ic = oeIcon(s);
    if (ic){ if (z < 12) continue; LEAF.marker([s.lat, s.lon], {icon:ic, pane:"oeStops", zIndexOffset:-200}).addTo(m.oe.stops).on("click", () => oeStopOpen(s)); continue; }
    const k = ["ferry","tram","bus"].find(x => s.t.includes(x) && OE.types[x]) || "bus";
    if (z < (k==="ferry" ? 14 : 15)){ hidden++; continue; }
    // Bus, Tram, Fähre als runde Schilder mit Symbol, damit man sie nicht mit Sehenswürdigkeiten verwechselt
    const d = z >= 17 ? 24 : z >= 16 ? 21 : 18;
    LEAF.marker([s.lat, s.lon], {pane:"oeStops", zIndexOffset:-300, icon: LEAF.divIcon({className:"", iconSize:[d, d], iconAnchor:[d/2, d/2],
      html:`<span class="oest r" style="background:${OE_T[k].c}">${OE_SYM[k]}</span>`})}).addTo(m.oe.stops).on("click", () => oeStopOpen(s));
  }
  // Keine Legende mehr (nahm Platz weg). Nur wenn eine Linie hervorgehoben ist, eine kleine Leiste zum Zurücksetzen.
  // Status steht als kurze Notiz neben den Schaltern über der Karte, die Quelle in der normalen Leaflet-Zeile.
  if (!m.oe.attr){ map.attributionControl?.addAttribution("ÖPNV: OpenStreetMap"); m.oe.attr = 1; }
  const hlL = OE.hl && vis.find(l => oeLineId(l) === OE.hl);
  const busy = OE.loading.size, nT = oeOnTypes().length;
  OE.msg = !nT ? "Keine Verkehrsmittel gewählt"
    : busy ? "Lade Haltestellen …"
    : OE.err && !stops.length ? "ÖPNV-Daten gerade nicht erreichbar"
    : z < 13 ? "Für Haltestellen näher heranzoomen"
    : !vis.length && !stops.length ? "Hier keine ÖPNV-Daten"
    : hidden ? "Mehr Haltestellen beim Hineinzoomen" : "";
  if (!hlL){ lg?.remove(); }
  else {
    if (!lg){ lg = document.createElement("div"); lg.className = "oelg";
      ["click","pointerdown","touchstart","mousedown","dblclick","wheel"].forEach(ev => lg.addEventListener(ev, e => e.stopPropagation()));
      lg.addEventListener("click", e => { if (!e.target.closest("[data-oex]")) return; OE.hl = null; oeRenderAll(); });
      box.appendChild(lg); }
    const c = oeLineCol(hlL);
    lg.innerHTML = `<div class="msg" style="display:flex;align-items:center;gap:8px"><span class="oeln${oeLight(c)?" light":""}" style="background:${c}">${esc(oeShort(hlL))}</span><span style="flex:1">${esc(hlL.from && hlL.to ? hlL.from+" ↔ "+hlL.to : hlL.name)}</span><button type="button" data-oex="1" class="btn small">✕</button></div>`;
  }
  if (typeof mlRow === "function" && m === mapAll) mlRow();
}
function oeRenderAll(){ oeMaps.forEach(m => { try { if (m.map.getContainer().offsetParent || m.el?.classList.contains("mfull")) oeRender(m); } catch(e){} }); }
// Kacheln nacheinander laden (die öffentlichen Server erlauben nur wenige gleichzeitige Abfragen), die Mitte zuerst
OE.chain = Promise.resolve();
const oeQueue = fn => (OE.chain = OE.chain.then(fn, fn));
async function oeEnsure(m){
  oeRender(m);
  if (!OE.on || !oeOnTypes().length || m.map.getZoom() < 13) return;
  const b = m.map.getBounds().pad(.1), c = m.map.getCenter(), byC = (x, y) => Math.hypot(x[0]-c.lat, x[1]-c.lng) - Math.hypot(y[0]-c.lat, y[1]-c.lng);
  const todo = oeCellsFor(b, OE_CELL).sort(byC).slice(0, 6).map(([la, lo]) => () => oeLoadCell(la, lo));
  if (OE.busLines && OE.types.bus && m.map.getZoom() >= 14){
    // Vorbereitete Städte: Buslinien aus Dateien. Sonst live über Overpass in kleinen Kacheln.
    const ix = await oeStaticIndex(), big = oeCellsFor(b, OE_CELL).map(([la, lo]) => oeCellKey(la+1e-6, lo+1e-6, OE_CELL));
    big.filter(k => ix.bus.has(k)).forEach(k => todo.push(() => oeLoadStaticBus(k)));
    oeCellsFor(b, OE_BCELL).filter(([la, lo]) => !ix.bus.has(oeCellKey(la+1e-6, lo+1e-6, OE_CELL))).sort(byC).slice(0, 6).forEach(([la, lo]) => todo.push(() => oeLoadBusCell(la, lo)));
  }
  for (const t of todo) await oeQueue(async () => { await t(); oeRender(m); });
  oeRender(m);
}

/* ---- Knöpfe: auf jeder Karte und in der Zeile über der großen Karte ---- */
function oeAddCtl(m){
  const C = LEAF.Control.extend({onAdd(){ const b = LEAF.DomUtil.create("button", "oectl"); b.type = "button"; LEAF.DomEvent.disableClickPropagation(b);
    b.onclick = e => { e.preventDefault(); oeSheetOpen(); }; return b; }});
  m.oe.ctl = new C({position:"topright"}).addTo(m.map); oeCtlUpdate(m);
}
function oeCtlUpdate(m){ const b = m.oe?.ctl?.getContainer(); if (!b) return; b.classList.toggle("on", OE.on); b.innerHTML = `🚇 ÖPNV${OE.on ? " ✓" : ""}`; b.setAttribute("aria-label", "Öffentliche Verkehrsmittel"); }
function oeRowBtn(){
  const gm = $("#gmOpen"); if (!gm) return; let b = $("#oeRow");
  if (!b){ b = document.createElement("button"); b.id = "oeRow"; b.type = "button"; b.className = "btn oebtn"; b.onclick = oeSheetOpen; gm.insertAdjacentElement("beforebegin", b); }
  b.classList.toggle("on", OE.on); b.innerHTML = `🚇 ÖPNV${OE.on ? ` <span class="bdg">${oeOnTypes().length}</span>` : ""}`;
}

/* ---- Auswahlblatt ---- */
function oeSheetOpen(){
  let fs = $("#oeSheet");
  if (!fs){ fs = document.createElement("div"); fs.id = "oeSheet"; fs.className = "fsheet"; fs.setAttribute("role","dialog"); fs.setAttribute("aria-modal","true"); fs.setAttribute("aria-label","Verkehrsmittel");
    document.body.appendChild(fs);
    fs.onclick = e => {
      if (e.target.classList.contains("dim") || e.target.closest(".done")) return oeSheetClose();
      const t = e.target.closest("[data-oet],[data-oeo],[data-oeall]"); if (!t) return;
      if (t.dataset.oet){ const k = t.dataset.oet; OE.types[k] = OE.types[k] ? 0 : 1; if (oeOnTypes().length) OE.on = true; }
      else if (t.dataset.oeall){ const all = OE_KEYS.every(k => OE.types[k]); OE_KEYS.forEach(k => OE.types[k] = all ? 0 : 1); if (!all) OE.on = true; }
      else { const o = t.dataset.oeo; OE[o] = !OE[o]; if (o !== "on" && OE[o]) OE.on = true; if (o === "on" && OE.on && !oeOnTypes().length) OE_KEYS.forEach(k => OE.types[k] = 1); }
      oeSave(); oeSheetRender(); oeApply(); };
    document.addEventListener("keydown", e => { if (e.key==="Escape" && $("#oeSheet") && !$("#oeSheet").hidden) oeSheetClose(); }); }
  if (!OE.on){ OE.on = true; if (!oeOnTypes().length) OE_KEYS.forEach(k => OE.types[k] = 1); oeSave(); oeApply(); }
  fs.hidden = false; fs.classList.add("op"); oeSheetRender(); setTimeout(() => fs.classList.remove("op"), 400);
}
function oeSheetClose(){ const fs = $("#oeSheet"); if (fs) fs.hidden = true; }
function oeSheetRender(){
  const fs = $("#oeSheet"); if (!fs || fs.hidden) return;
  const n = oeOnTypes().length, hasTour = !!oeTourPts();
  const tg = (o, on, dis) => `<button type="button" class="oetg" data-oeo="${o}" aria-pressed="${!!on}"${dis?" disabled":""}></button>`;
  fs.innerHTML = `<div class="dim"></div><div class="pan"><div class="grab"></div>
    <div class="top"><h3>Verkehrsmittel zeigen</h3><button class="done" type="button">Fertig</button></div>
    <div class="oerow" style="border-top:0"><span><b>ÖPNV auf der Karte</b><small>Haltestellen und Linien einblenden</small></span>${tg("on", OE.on)}</div>
    <div class="gh">Welche Verkehrsmittel? <span>${n} von ${OE_KEYS.length} · <button type="button" data-oeall="1">${n===OE_KEYS.length ? "Keine" : "Alle"}</button></span></div>
    <div class="fgrid">${OE_KEYS.map(k => `<button class="ftile" type="button" data-oet="${k}" style="--cc:${OE_T[k].c}" aria-pressed="${!!OE.types[k] && OE.on}"><span class="e">${OE_T[k].e}</span><span>${esc(OE_T[k].n)}</span></button>`).join("")}</div>
    <div class="oerow" style="margin-top:12px"><span>Linienverläufe zeichnen<small>Bahn, Tram und Fähren in ihren Linienfarben</small></span>${tg("lines", OE.lines)}</div>
    <div class="oerow"><span>Buslinien zeichnen<small>Sonst nur Haltestellen. Eine Buslinie zeigst du über die Haltestelle.</small></span>${tg("busLines", OE.busLines, !OE.types.bus)}</div>
    <div class="oerow"><span>Nur rund um meine Tour<small>${hasTour ? "Stationen höchstens 600 m von Start, Stopps und Ziel" : "Erst eine Tour planen"}</small></span>${tg("tourOnly", OE.tourOnly && hasTour, !hasTour)}</div>
    <p class="note" style="margin-top:10px">Daten aus OpenStreetMap, gratis und ohne Konto. Sie werden erst geladen, wenn ÖPNV an ist, und dann 14 Tage im Gerät gemerkt. Fahrplan und Echtzeit zeigt Google Maps, wenn du eine Station antippst.</p></div>`;
}
function oeApply(){ oeRowBtn(); oeMaps.forEach(m => { oeCtlUpdate(m); if (m.map.getContainer().offsetParent || m.el?.classList.contains("mfull")) oeEnsure(m); }); }

/* ---- Station antippen ---- */
const OE_RQ = {};
async function oeRoutesAt(s){
  const key = s.lat.toFixed(4)+","+s.lon.toFixed(4); if (OE_RQ[key]) return OE_RQ[key];
  const big = s.t.some(k => k==="metro"||k==="train"||k==="cable"), R = big ? 180 : s.t.includes("ferry") ? 120 : 60, a = `around:${R},${s.lat},${s.lon}`;
  const q = `[out:json][timeout:20];
(node(${a})[public_transport~"^(stop_position|platform)$"];way(${a})[public_transport=platform];node(${a})[highway=bus_stop];node(${a})[railway~"^(tram_stop|station|halt|stop)$"];node(${a})[amenity=ferry_terminal];)->.s;
(rel(bn.s)[route];rel(bw.s)[route];);out tags;`;
  OE_RQ[key] = overpass(q, 25000).then(j => {
    const by = {};
    for (const e of j.elements||[]){ const t = e.tags||{}, k = OE_ROUTE[t.route]; if (!k) continue;
      if (k==="train" && /^(long_distance|high_speed|night|car)$/.test(t.service||"") && !t.ref) continue;
      const ref = (t.ref || t.name || "").trim(), id = k+"|"+ref+"|"+(t.colour||"").toLowerCase();
      const x = by[id] ||= {k, ref, col:t.colour||"", name:t.name||"", from:t.from||"", to:t.to||"", ids:[]}; x.ids.push(e.id);
      if (!x.from && t.from) { x.from = t.from; x.to = t.to||""; } }
    return Object.values(by).sort(oeRefSort);
  }).catch(e => { delete OE_RQ[key]; throw e; });
  return OE_RQ[key];
}
function oeStopOpen(s){
  let fs = $("#oeStop");
  if (!fs){ fs = document.createElement("div"); fs.id = "oeStop"; fs.className = "fsheet oestop"; fs.setAttribute("role","dialog"); fs.setAttribute("aria-modal","true");
    document.body.appendChild(fs);
    fs.onclick = e => { if (e.target.classList.contains("dim") || e.target.closest(".done")) { fs.hidden = true; return; }
      const b = e.target.closest("[data-oer]"); if (b) oeHighlight(JSON.parse(b.dataset.oer)); }; }
  const me = window.livePos?.() || S.here, near = me && dist(me, s) < 15 ? dist(me, s) * (typeof DETOUR==="number" ? DETOUR : 1.25) : null;
  const n = typeof nextStop==="function" && nextStop();
  const st = {lat:s.lat, lon:s.lon};
  const gmDep = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent((s.n||"Haltestelle")+" "+(S.city?.gq||S.city?.name||""))}`;
  const gmTo = n ? `https://www.google.com/maps/dir/?api=1&origin=${s.lat},${s.lon}&destination=${encodeURIComponent(placeQ(n.p))}&travelmode=transit` : "";
  const types = s.t.filter(k => OE_T[k]).map(k => OE_T[k].s).join(" + ");
  const ic = s.t.includes("metro") ? OE_T.metro.e : s.t.includes("train") ? OE_T.train.e : s.t.includes("ferry") ? OE_T.ferry.e : s.t.includes("tram") ? OE_T.tram.e : s.t.includes("cable") ? OE_T.cable.e : OE_T.bus.e;
  fs.innerHTML = `<div class="dim"></div><div class="pan"><div class="grab"></div>
    <div class="top"><h3>${ic} ${esc(s.n || (s.t.includes("ferry") ? "Anlegestelle" : "Haltestelle"))}</h3><button class="done" type="button" aria-label="Schließen">✕</button></div>
    <div class="note" style="margin:0 0 6px">${esc(types)}${near!=null ? ` · ${fmtKm(near)} von dir · ca. ${Math.max(1, Math.round(near*1000/75))} Min. zu Fuß` : ""}</div>
    <div class="oelines" id="oeStopLines"><div class="note"><span class="spin"></span> Suche Linien …</div></div>
    <div class="acts">
      ${n ? `<a class="btn primary" href="${esc(gmTo)}" target="_blank" rel="noopener">Mit ÖPNV zu „${esc(n.p.n)}“ (Google Maps)</a>` : ""}
      <a class="btn${n ? "" : " primary"}" href="${esc(gmDep)}" target="_blank" rel="noopener">Abfahrten in Google Maps</a>
      <a class="btn" href="${esc(navLink({...st, n:s.n ? s.n : undefined, q:s.n ? s.n : undefined}, "walk"))}" target="_blank" rel="noopener">Zu Fuß zur Station</a>
    </div>
    <p class="note" style="margin-top:8px">Linie antippen: Verlauf wird auf der Karte hervorgehoben. Fahrplan und Echtzeit zeigt Google Maps.</p></div>`;
  fs.hidden = false; fs.classList.add("op"); setTimeout(() => fs.classList.remove("op"), 400);
  oeRoutesAt(s).then(L => { const box = $("#oeStopLines"); if (!box || fs.hidden) return;
    const vis = L.filter(l => OE.types[l.k]);
    box.innerHTML = vis.length ? vis.map(l => { const c = oeLineCol(l);
        return `<button type="button" data-oer="${esc(JSON.stringify({k:l.k, ref:l.ref, col:l.col, ids:l.ids.slice(0, 8), from:l.from, to:l.to, name:l.name}))}"><span class="oeln${oeLight(c)?" light":""}" style="background:${c}">${esc(oeShort(l))}</span><span>${esc(l.from && l.to ? l.from+" ↔ "+l.to : l.name || OE_T[l.k].n)}</span></button>`; }).join("")
      : `<div class="note">Keine Linien zu dieser Haltestelle in OpenStreetMap gefunden.</div>`;
  }).catch(() => { const box = $("#oeStopLines"); if (box) box.innerHTML = `<div class="note">Linien gerade nicht erreichbar. Abfahrten findest du in Google Maps.</div>`; });
}
// Eine Linie hervorheben; fehlt ihr Verlauf (z. B. Bus), wird er für den sichtbaren Bereich nachgeladen
async function oeHighlight(l){
  $("#oeStop").hidden = true;
  const id = oeLineId(l); OE.hl = id;
  const m = [...oeMaps].find(x => x.map.getContainer().offsetParent || x.el?.classList.contains("mfull"));
  if (!OE.types[l.k]){ OE.types[l.k] = 1; oeSave(); oeRowBtn(); }
  const has = oeAllLines().some(x => oeLineId(x) === id);
  if (!has && m){
    const b = m.map.getBounds().pad(1.5), bb = [b.getSouth(), b.getWest(), b.getNorth(), b.getEast()].map(v => v.toFixed(3)).join(",");
    OE.loading.add("hl"); oeRender(m);
    try { const j = await overpass(`[out:json][timeout:25];rel(id:${l.ids.join(",")});out geom(${bb});`);
      const got = oeMergeLines((j.elements||[]).filter(e => e.type==="relation"), true).find(x => oeLineId(x) === id) || oeMergeLines((j.elements||[]).filter(e => e.type==="relation"), true)[0];
      if (got){ got.k = l.k; got.ref = l.ref; got.col = l.col; OE.extra[id] = got; } }
    catch(e){ toast("Linienverlauf gerade nicht erreichbar"); }
    finally { OE.loading.delete("hl"); }
  }
  if (!OE.lines){ OE.lines = true; oeSave(); }
  oeRenderAll();
}

/* ---- Einhängen ---- */
if (window.LEAF){
  const baseMM = makeMap; makeMap = function(){ const m = baseMM.apply(this, arguments); oeMaps.add(m); setTimeout(() => oeRender(m), 0); return m; };
  const baseDM = drawMap; drawMap = function(m){ const r = baseDM.apply(this, arguments); if (OE.on) setTimeout(() => oeEnsure(m), 0); return r; };
  const baseRMA = renderMapAll; renderMapAll = function(){ const r = baseRMA.apply(this, arguments); oeRowBtn(); return r; };
  const baseSC = setCity; setCity = function(){ OE.hl = null; OE.extra = {}; return baseSC.apply(this, arguments); };
}
