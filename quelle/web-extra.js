/* ========== Website-Version: GPS, echte Karte, Wikipedia-Fotos, neue Städte ohne Konto ========== */
window.HOOKS = {};
const SITE_URL = location.origin + location.pathname;
const UA_NOTE = "Stadtgänger (private Reise-App)";
const geo = (o) => Object.entries(o).map(([k,v]) => k+"="+encodeURIComponent(v)).join("&");
async function getJSON(url, opt){ const r = await fetch(url, opt); if (!r.ok) throw new Error("HTTP "+r.status); return r.json(); }

// Namensschild nur kurz zeigen (Antippen), damit die Karte frei bleibt
let peekT = null, peekMk = null;
function peekTip(mk){ if (peekMk && peekMk !== mk) try { peekMk.closeTooltip(); } catch(e){}
  peekMk = mk; try { mk.openTooltip(); } catch(e){} clearTimeout(peekT); peekT = setTimeout(() => { try { mk.closeTooltip(); } catch(e){} }, 4000); }
// Erster Tipp auf einen Punkt zeigt den Namen (4 Sekunden). Tipp auf das Schild oder zweiter Tipp auf den Punkt öffnet die Infoseite.
// Ohne Hover-Schild, weil iOS sonst den ersten Tipp als „Darüberfahren“ verschluckt.
let pinTip = null, pinTipId = null, pinTipT = null;
function closePinTip(){ clearTimeout(pinTipT); if (pinTip){ try { pinTip.remove(); } catch(e){} } pinTip = null; pinTipId = null; }
function tapPin(m, mk, p, off){
  if (pinTipId === p.id && pinTip){ closePinTip(); m.onTap?.(p.id); return; }
  closePinTip(); pinTipId = p.id;
  pinTip = LEAF.tooltip({direction:"right", offset:[off,0], className:"pinlabel pintap", interactive:true, permanent:true})
    .setLatLng(mk.getLatLng()).setContent(esc(p.n) + " ›").addTo(m.map);
  const el = pinTip.getElement(); if (el){ el.style.cursor = "pointer"; el.style.pointerEvents = "auto";
    LEAF.DomEvent.on(el, "click", ev => { LEAF.DomEvent.stop(ev); closePinTip(); m.onTap?.(p.id); }); }
  pinTipT = setTimeout(closePinTip, 4000);
}
/* ---- 1. GPS automatisch ---- */
let locTried = false;
function getPosition(timeout=8000, maximumAge=60000){
  return new Promise((res, rej) => {
    if (!navigator.geolocation) return rej(new Error("nogeo"));
    navigator.geolocation.getCurrentPosition(p => res({lat:p.coords.latitude, lon:p.coords.longitude, at:Date.now(), acc:p.coords.accuracy}), rej, {enableHighAccuracy:true, timeout, maximumAge});
  });
}
async function ensureLocation(){
  if (S.start?.custom || locTried) return;
  locTried = true;
  try { const p = await getPosition(); S.here = p;
    // Nur als Start setzen, wenn du in der gewählten Stadt bist; sonst merkt sich die App den Standort für die Städteübersicht
    if (S.chosen && dist(p,{lat:S.city.center[0],lon:S.city.center[1]}) < 40) setCustomStart(p.lat, p.lon, "Mein Standort", p);
    if (S.view==="cities") renderCities(); } catch(e){}
}
// Neue Stadt: Standort vor dem Planen wieder prüfen (sonst startet eine Tour nach einer gespeicherten Tour in der Stadtmitte)
{ const base = setCity; setCity = function(){ locTried = false; return base.apply(this, arguments); }; }
// Der GPS-Start stammt vom Öffnen der App. Ist er älter als 2 Minuten, vor dem Planen neu holen.
const startStale = () => !!S.start?.gps && Date.now() - S.start.gps.at > 120000;
async function refreshStart(){
  try { const p = await getPosition(8000, 0);
    if (dist(p,{lat:S.city.center[0],lon:S.city.center[1]}) < 40) setCustomStart(p.lat, p.lon, "Mein Standort", p);
    else { S.here = p; S.start = null; fillStartSel(); toast(`Du bist nicht mehr in ${S.city.name}, Start ist die Stadtmitte`); }
  } catch(e){ const d = new Date(S.start.gps.at); toast(`Standort nicht aktualisiert, Start ist dein Standort von ${fmtClock(d.getHours()*60+d.getMinutes())}`); }
}
// Vor dem Planen den Standort holen (fragt beim ersten Mal nach Erlaubnis)
let locPass = false;
document.addEventListener("click", async e => {
  const t = e.target.closest("#btnPlan, #btnReplan, [data-min]");
  if (!t || locPass) return;
  const stale = startStale();
  if (!stale && (t.id==="btnReplan" || locTried || S.start?.custom)) return;
  e.stopImmediatePropagation(); e.preventDefault();
  t.disabled = true; const old = t.innerHTML; if (t.id) t.textContent = "Suche Standort …";
  await (stale ? refreshStart() : ensureLocation()); t.disabled = false; t.innerHTML = old;
  locPass = true; try { t.click(); } finally { locPass = false; }
}, true);
// Wenn die Erlaubnis schon da ist: Standort still holen
try { navigator.permissions?.query({name:"geolocation"}).then(st => { if (st.state==="granted") ensureLocation(); }); } catch(e){}

/* ---- 2. Echte Karte mit Leaflet + OpenStreetMap ---- */
const cssv = n => getComputedStyle(document.documentElement).getPropertyValue(n).trim();
if (window.LEAF) {
makeMap = function(el){
  el.innerHTML = ""; el.style.touchAction = "auto";
  const div = document.createElement("div"); div.style.cssText = "position:absolute;inset:0"; el.appendChild(div);
  const map = LEAF.map(div, {zoomControl:true, tap:true});
  LEAF.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
  map.attributionControl.setPrefix('<a href="https://leafletjs.com" target="_blank" rel="noopener">Leaflet</a>');
  const m = {el, map, layer: LEAF.layerGroup().addTo(map), onTap:null, onBg:null};
  map.on("click", e => { if (!m.onBg) return; const c=S.city.center, k=Math.cos(c[0]*Math.PI/180);
    m.onBg((e.latlng.lng-c[1])*k*1e4, -(e.latlng.lat-c[0])*1e4); });
  return m;
};
const pinIcon = (color, text, big) => LEAF.divIcon({className:"", iconSize:[big?30:16,big?30:16], iconAnchor:[big?15:8,big?15:8],
  html:`<span class="pin${big?" big":""}" style="background:${color}">${text||""}</span>`});
drawMap = function(m, {pois, tour, highlight}){
  m.map.invalidateSize(); m.layer.clearLayers(); m.mk = {};
  const ll = p => [p.lat, p.lon]; const pts = [];
  const inTour = new Set((tour?.stops||[]).map(x=>x.p.id));
  pois.forEach(p => { if (inTour.has(p.id)) return;
    const mk = LEAF.marker(ll(p), {title: p.n, icon: pinIcon(`var(--c-${p.c})`, "", false), opacity: tour ? .55 : 1}).addTo(m.layer);
    m.mk[p.id] = mk; mk.on("click", () => tapPin(m, mk, p, 8)); });
  if (tour){
    const seq = [tour.start, ...tour.stops.map(x=>x.p)]; const E = endOf(tour.start, tour.ret); if (E) seq.push(E);
    for (let i=1;i<seq.length;i++){ const lg = leg(seq[i-1], seq[i]);
      LEAF.polyline([ll(seq[i-1]), ll(seq[i])], {color: lg.mode==="ride" ? getComputedStyle(document.documentElement).getPropertyValue("--warn") : getComputedStyle(document.documentElement).getPropertyValue("--teal"), weight:5, opacity:.85, dashArray: lg.mode==="ride" ? "10 8" : null}).addTo(m.layer); }
    tour.stops.forEach((x,i) => { const done = S.done[S.city.id+":"+x.p.id];
      const mk = LEAF.marker(ll(x.p), {title: x.p.n, icon: pinIcon(done ? "var(--muted)" : `var(--c-${x.p.c})`, L_(i), true), zIndexOffset:500}).addTo(m.layer);
      m.mk[x.p.id] = mk; mk.on("click", () => tapPin(m, mk, x.p, 14)); pts.push(ll(x.p)); });
    pts.push(ll(tour.start));
  }
  if (S.start){ LEAF.marker(ll(S.start), {title: S.start.label||"Start", icon: pinIcon("var(--ink)", "A", true), zIndexOffset:600}).addTo(m.layer).bindTooltip(esc(S.start.label||"Start"), {direction:"right", offset:[14,0]}); }
  if (highlight) LEAF.circleMarker(ll(highlight), {radius:20, color:cssv("--saffron")||"#e8a33d", weight:3, fill:false}).addTo(m.layer);
  if (!tour){ const ref = S.start || {lat:S.city.center[0], lon:S.city.center[1]}; const near = pois.filter(p=>dist(ref,p)<2.5);
    (near.length>=5 ? near : pois).forEach(p=>pts.push(ll(p))); if (S.start) pts.push(ll(S.start)); }
  if (pts.length) m.map.fitBounds(pts, {padding:[30,30], maxZoom:17}); else m.map.setView(S.city.center, 15);
};
}
const L_ = i => String.fromCharCode(66 + i);

/* ---- 3. Fotos und Texte aus Wikipedia ---- */
const WIKI = {};
async function wikiPage(lang, title){
  const d = await getJSON(`https://${lang}.wikipedia.org/w/api.php?`+geo({action:"query", format:"json", origin:"*", redirects:1, titles:title,
    prop:"pageimages|extracts|langlinks|info", inprop:"url", piprop:"thumbnail", pithumbsize:640, explaintext:1, exchars:2600, lllang:"de"}));
  const pg = Object.values(d.query?.pages||{})[0]; if (!pg || pg.missing!==undefined) return null;
  return {lang, title:pg.title, url:pg.fullurl, img:pg.thumbnail?.source||null, text:pg.extract||"", de:pg.langlinks?.[0]?.["*"]||null};
}
// Wörter, an denen man erkennt, dass ein Artikel wirklich zu diesem Ort gehört
const STOP = new Set(["the","and","der","die","das","und","von","mit","street","strasse","straße","road","jalan","lebuh","lorong","temple","tempel","mosque","moschee","church","kirche","museum","house","haus","park","market","markt","city","town","stadt","alte","alter","old","new"]);
const tokens = t => (t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").split(/[^a-z0-9]+/).filter(w => w.length>=4 && !STOP.has(w));
function fitsPlace(p, title){
  const city = new Set(tokens(S.city.name+" "+(S.city.region||""))); const want = new Set([...tokens(p.n), ...tokens(p.q)].filter(w=>!city.has(w)));
  const got = tokens(title).filter(w=>!city.has(w));
  if (!got.length) return false;                       // nur Stadt- oder Regionsname: nie nehmen
  return got.some(w => want.has(w) || [...want].some(x => x.length>=5 && (x.startsWith(w.slice(0,5)) || w.startsWith(x.slice(0,5)))));
}
async function wikidataInfo(qid){
  const d = await getJSON("https://www.wikidata.org/w/api.php?"+geo({action:"wbgetentities", format:"json", origin:"*", ids:qid, props:"claims|sitelinks"}));
  const e = d.entities?.[qid]; if (!e) return null;
  const img = e.claims?.P18?.[0]?.mainsnak?.datavalue?.value;
  const sl = e.sitelinks||{}; const wp = sl.dewiki ? "de:"+sl.dewiki.title : sl.enwiki ? "en:"+sl.enwiki.title : "";
  return {img: img ? "https://commons.wikimedia.org/wiki/Special:FilePath/"+encodeURIComponent(img)+"?width=640" : null, wp};
}
async function wikiInfo(p){
  const key = "wiki2-"+S.city.id+"-"+p.id; if (WIKI[key]) return WIKI[key];
  const cached = store.get(key, undefined); if (cached !== undefined){ WIKI[key] = Promise.resolve(cached); return WIKI[key]; }
  WIKI[key] = (async () => {
    let page = null, wdImg = null;
    try {
      // 1. Fest hinterlegte Artikel (George Town) oder Wikidata/Wikipedia-Verknüpfung aus OpenStreetMap
      const pins = [].concat(p.wp || []);
      if (p.wd){ try { const w = await wikidataInfo(p.wd); if (w){ wdImg = w.img; if (w.wp) pins.unshift(w.wp); } } catch(e){} }
      for (const pin of pins){ const [lang, ...t] = pin.split(":"); page = await wikiPage(lang, t.join(":")); if (page) break; }
      // 2. Suche: Treffer muss sehr nah liegen (unter 300 m) UND zum Namen passen
      if (!page){
        for (const [lang, q] of [["de", p.n], ["en", p.q||p.n]]){
          const d = await getJSON(`https://${lang}.wikipedia.org/w/api.php?`+geo({action:"query", format:"json", origin:"*", generator:"search", gsrsearch:q+" "+S.city.name, gsrlimit:8, prop:"coordinates", colimit:"max"}));
          const pages = Object.values(d.query?.pages||{}).sort((a,b)=>a.index-b.index);
          const hit = pages.find(x => x.coordinates && dist(p, {lat:x.coordinates[0].lat, lon:x.coordinates[0].lon}) < 0.3 && fitsPlace(p, x.title));
          if (hit){ page = await wikiPage(lang, hit.title); break; }
        }
      }
      // 3. Umkreissuche um die Koordinaten (150 m), wieder nur mit passendem Namen
      if (!page){
        const d = await getJSON("https://en.wikipedia.org/w/api.php?"+geo({action:"query", format:"json", origin:"*", list:"geosearch", gscoord:p.lat+"|"+p.lon, gsradius:150, gslimit:10}));
        const hit = (d.query?.geosearch||[]).find(x => fitsPlace(p, x.title));
        if (hit) page = await wikiPage("en", hit.title);
      }
      if (page && page.lang!=="de" && page.de){ const de = await wikiPage("de", page.de); if (de){ de.img = de.img || page.img; page = de; } }
      if (wdImg){ page = page || {lang:"", title:"", url:"https://www.wikidata.org/wiki/"+p.wd, text:""}; page.img = wdImg; }
    } catch(e){ return null; }
    store.set(key, page); return page;
  })();
  return WIKI[key];
}
const paras = t => t.split(/\n+/).filter(x=>x.trim() && !/^=+/.test(x.trim())).map(x=>`<p>${esc(x)}</p>`).join("");
HOOKS.detailOpened = async (p) => {
  const info = await wikiInfo(p); if (!info) return;
  const ban = document.querySelector("#sheet .banner");
  if (ban && info.img){ ban.style.backgroundImage = `linear-gradient(180deg,transparent 40%,rgba(0,0,0,.45)), url("${info.img.replace(/"/g,"%22")}")`; ban.style.backgroundSize="cover"; ban.style.backgroundPosition="center"; ban.style.height="200px"; ban.querySelector(".big").hidden = true;
    const cr = document.createElement("a"); cr.href = info.url; cr.target="_blank"; cr.rel="noopener"; cr.className="credit"; cr.textContent = "Foto: Wikimedia"; ban.appendChild(cr); }
  const box = document.querySelector("#dLong");
  if (box && !p.l && !store.get(longKey(p), null) && info.text){
    const de = info.lang === "de";
    box.innerHTML = `<p class="note" style="margin-top:0">Aus Wikipedia${de?"":" (nur auf Englisch verfügbar)"} · <a href="${esc(info.url)}" target="_blank" rel="noopener" style="color:var(--teal)">Artikel öffnen</a></p>` + paras(info.text);
    if (de && !document.querySelector("#dSpeakLong")){ const b=document.createElement("button"); b.className="btn"; b.id="dSpeakLong"; b.textContent="Führung anhören"; b.onclick=()=>speak(info.text.replace(/\n+/g," "), p.n+" · Wikipedia"); document.querySelector("#sheet .speak").insertBefore(b, document.querySelector("#sheet .speak label")); }
  }
  if (p.s.endsWith(TYPE_PENDING) && info.text){ const first = info.text.split(/(?<=[.!?])\s+/).slice(0,2).join(" "); if (first){ p.s = first; const pr=document.querySelector("#sheet .prose p"); if(pr) pr.textContent=first; store.set("city-"+S.city.name, S.city); } }
};
// Fotos als kleine Vorschau in der Liste, erst wenn sichtbar
const io = "IntersectionObserver" in window ? new IntersectionObserver(ents => ents.forEach(async en => {
  if (!en.isIntersecting) return; io.unobserve(en.target);
  const p = poiById(+en.target.dataset.pid); if (!p) return; const info = await wikiInfo(p);
  if (info?.img){ const dot = en.target.querySelector(".dot"); if (dot){ dot.style.background = `center/cover url("${info.img.replace(/"/g,"%22")}")`; dot.innerHTML = ""; } }
}), {rootMargin:"200px"}) : null;
HOOKS.listRendered = (box) => { if (!io) return; const ps = visiblePois();
  box.querySelectorAll(".itemrow").forEach(row => { const name = row.querySelector(".item b")?.firstChild?.textContent; const p = ps.find(x=>x.n===name); if (p){ row.dataset.pid = p.id; io.observe(row); } }); };

/* ---- 4. Neue Städte aus OpenStreetMap + Wikipedia ---- */
const TYPE_PENDING = "Tippe für Infos und Foto aus Wikipedia.";
function osmCategory(t){
  if (t.amenity==="place_of_worship") return ["tempel", t.religion==="muslim"?"Moschee":t.religion==="christian"?"Kirche":t.religion==="buddhist"?"Buddhistischer Tempel":t.religion==="hindu"?"Hindu-Tempel":"Gotteshaus", 20];
  if (t.tourism==="museum" || t.tourism==="gallery") return ["museum", t.tourism==="gallery"?"Galerie":"Museum", 60];
  if (t.tourism==="viewpoint") return ["aussicht","Aussichtspunkt",15];
  if (t.leisure==="park" || t.leisure==="garden") return ["aussicht", t.leisure==="garden"?"Garten":"Park", 30];
  if (t.amenity==="marketplace") return ["essen","Markt",30];
  if (t.tourism==="artwork") return ["streetart","Kunstwerk",10];
  if (t.tourism==="zoo" || t.tourism==="theme_park") return ["aussicht", t.tourism==="zoo"?"Zoo":"Freizeitpark", 120];
  if (t.historic){ const h={castle:"Burg oder Schloss",fort:"Festung",palace:"Palast",manor:"Herrenhaus",city_gate:"Stadttor",monument:"Denkmal",memorial:"Gedenkstätte",ruins:"Ruine",archaeological_site:"Ausgrabung",tower:"Turm",church:"Historische Kirche",building:"Historisches Gebäude"}[t.historic]||"Historischer Ort";
    return ["kolonial", h, ["castle","palace","fort"].includes(t.historic)?60:20]; }
  return ["viertel","Sehenswürdigkeit",25];
}
HOOKS.genCity = async (name, here) => {
  const out = here ? $("#cLocMsg") : $("#cOut"); const goBtn=$("#cGo"); if (goBtn) goBtn.disabled = true;
  const say = t => { if (out) out.textContent = t; };
  try {
    say("Suche die Stadt …");
    let place;
    if (here){
      const r = await getJSON("https://nominatim.openstreetmap.org/reverse?"+geo({format:"jsonv2", lat:here.lat, lon:here.lon, zoom:10, "accept-language":"de"}));
      const a = r.address||{}; name = a.city || a.town || a.village || a.municipality || a.county || r.name;
      if (!name) throw new Error("Keine Stadt an diesem Ort gefunden.");
    }
    const res = await getJSON("https://nominatim.openstreetmap.org/search?"+geo({format:"jsonv2", q:name, limit:1, "accept-language":"de", addressdetails:1}));
    place = res[0]; if (!place) throw new Error(`„${name}“ habe ich nicht gefunden. Prüfe die Schreibweise.`);
    const center = [+place.lat, +place.lon];
    const bb = (place.boundingbox||[]).map(Number); const span = bb.length ? dist({lat:bb[0],lon:bb[2]},{lat:bb[1],lon:bb[3]}) : 4;
    const R = Math.round(Math.max(1500, Math.min(4000, span*400)));
    say("Suche Sehenswürdigkeiten in OpenStreetMap …");
    const c = `(around:${R},${center[0]},${center[1]})`;
    const q = `[out:json][timeout:25];(
      nwr${c}["tourism"~"^(attraction|museum|viewpoint|gallery|zoo|theme_park)$"]["name"];
      nwr${c}["historic"~"^(monument|memorial|castle|fort|city_gate|ruins|archaeological_site|building|manor|palace|church|tower)$"]["name"];
      nwr${c}["amenity"="place_of_worship"]["name"]["wikidata"];
      nwr${c}["leisure"~"^(park|garden)$"]["name"]["wikidata"];
      nwr${c}["amenity"="marketplace"]["name"];
      nwr${c}["tourism"="artwork"]["name"]["wikidata"];
    );out center tags 400;`;
    const d = await getJSON("https://overpass-api.de/api/interpreter", {method:"POST", body:"data="+encodeURIComponent(q), headers:{"Content-Type":"application/x-www-form-urlencoded"}});
    const seen = new Set(); let items = [];
    for (const e of d.elements||[]){
      const t = e.tags||{}; const nm = t["name:de"] || t.name; if (!nm || seen.has(nm.toLowerCase())) continue;
      const lat = e.lat ?? e.center?.lat, lon = e.lon ?? e.center?.lon; if (lat==null) continue;
      seen.add(nm.toLowerCase());
      const [cat, typ, min] = osmCategory(t);
      let score = (t.wikipedia?3:0) + (t.wikidata?2:0) + (["attraction","museum"].includes(t.tourism)?2:0) + (t.historic?1:0) + (t.heritage?1:0);
      items.push({n:nm, q:t.name, c:cat, lat, lon, m:min, score, typ, wd: t.wikidata||"", wp: t.wikipedia || (t["wikipedia:de"]?"de:"+t["wikipedia:de"]:""), sc:(cat==="aussicht")?1:0});
    }
    if (!items.length) throw new Error("Für diesen Ort habe ich in OpenStreetMap keine Sehenswürdigkeiten gefunden.");
    items.sort((a,b)=> b.score-a.score || dist({lat:center[0],lon:center[1]},a)-dist({lat:center[0],lon:center[1]},b));
    items = items.slice(0, 45);
    const pois = items.map((x,i) => ({id:i+1, n:x.n, q:x.q, c:x.c, lat:x.lat, lon:x.lon, m:x.m, r: x.score>=6?3 : x.score>=3?2 : 1, g: (x.score>=2 && x.score<5 && !x.wp && x.c!=="kolonial")?1:0, sc:x.sc, wp:x.wp, wd:x.wd, s: x.typ+". "+TYPE_PENDING, t:"", open: x.c==="essen"?"":""}));
    const cityName = (place.address?.city || place.address?.town || place.name || name);
    const country = place.address?.country || ""; const state = place.address?.state || "";
    let intro = "";
    try { const w = await wikiPage("de", cityName); if (w?.text) intro = w.text.split(/(?<=[.!?])\s+/).slice(0,2).join(" "); } catch(e){}
    const city = {id:"w-"+cityName.toLowerCase().replace(/[^a-z0-9]+/g,"-"), name:cityName, region:[state,country].filter(Boolean).join(", "), center, intro: (intro? intro+" " : "") + "Orte aus OpenStreetMap, Texte und Fotos aus Wikipedia.", pois, transport:null};
    say(""); adoptCity(city, here);
  } catch(e){ say(e.message && !/HTTP|fetch/i.test(e.message) ? e.message : "Die Suche hat gerade nicht geklappt. Bitte gleich nochmal versuchen."); }
  finally { if (goBtn) goBtn.disabled = false; }
};

/* ---- 5. Touren teilen ohne Konto: alles steckt im Link ---- */
const b64e = s => btoa(unescape(encodeURIComponent(s))).replace(/\+/g,"-").replace(/\//g,"_").replace(/=+$/,"");
const b64d = s => decodeURIComponent(escape(atob(s.replace(/-/g,"+").replace(/_/g,"/"))));
HOOKS.shareHash = (T) => "tw-" + b64e(JSON.stringify({c:{n:S.city.name, r:S.city.region, ce:S.city.center, tr:S.city.transport||null},
  p:T.stops.map(x=>[x.p.n, +x.p.lat.toFixed(5), +x.p.lon.toFixed(5), x.p.c, x.p.m, x.p.q||"", x.p.wp||"", x.p.s||"", ...(x.kurz?[1]:[])]),
  s:[+T.start.lat.toFixed(5), +T.start.lon.toFixed(5), T.start.label||"Start"], ret: T.ret && typeof T.ret==="object" ? {lat:+T.ret.lat.toFixed(5), lon:+T.ret.lon.toFixed(5), label:T.ret.label||"Ziel"} : (T.ret?1:0), t0:T.t0}));
HOOKS.loadHash = async (h) => {
  if (!h.startsWith("tw-")) return false;
  try {
    const x = JSON.parse(b64d(h.slice(3)));
    const pois = x.p.map((a,i)=>({id:i+1, n:a[0], lat:a[1], lon:a[2], c:a[3], m:a[4], q:a[5], wp:a[6], s:a[7], r:2}));
    const city = {id:"s-"+b64e(x.c.n).slice(0,12), name:x.c.n, region:x.c.r, center:x.c.ce, transport:x.c.tr, intro:"Geteilte Tour.", pois};
    setCity(city, true);
    const start = {lat:x.s[0], lon:x.s[1], label:x.s[2], custom:true}; S.start = start;
    rebuildFromOrder(start, pois.map(p=>p.id), x.ret && typeof x.ret==="object" ? x.ret : !!x.ret, x.t0, pois.filter((p,i)=>x.p[i][8]).map(p=>p.id)); $("#startTime").value = fmtClock(x.t0); fillStartSel(); renderTour(); show("tour"); toast("Geteilte Tour geladen");
  } catch(e){ toast("Dieser Tour-Link ist beschädigt."); }
  return true;
};

/* ---- 6. Texte, die nur im Claude-Artifact galten ---- */
(() => {
  const n = [...document.querySelectorAll("#v-map .note")].pop();
  if (n) n.textContent = "Tipp auf einen Punkt für Infos. Unter Tour kannst du auf der Karte deinen Startpunkt wählen.";
})();

/* ---- 7. Standort-Hilfe passend zu Browser und Gerät ---- */
function browserInfo(){
  const ua = navigator.userAgent; const ios = /iPhone|iPad|iPod/.test(ua) || (navigator.platform==="MacIntel" && navigator.maxTouchPoints>1);
  const android = !!window.SG_AND;
  let b = "Safari";
  if (/CriOS/.test(ua)) b="Chrome"; else if (/FxiOS/.test(ua)) b="Firefox"; else if (/EdgiOS|EdgA|Edg\//.test(ua)) b="Edge";
  else if (/SamsungBrowser/.test(ua)) b="Samsung Internet"; else if (/OPR|OPiOS|Opera/.test(ua)) b="Opera";
  else if (/DuckDuckGo/.test(ua)) b="DuckDuckGo"; else if (/Firefox/.test(ua)) b="Firefox"; else if (/Chrome/.test(ua)) b="Chrome";
  else if (ios && !/Safari/.test(ua)) b="";
  return {ios, android, b};
}
function locHelpHTML(code){
  const {ios, android, b} = browserInfo();
  const why = code===1 ? "Der Standort ist für diese Seite nicht erlaubt." : code===3 || code===2 ? "Dein Standort konnte gerade nicht ermittelt werden. Prüfe, ob die Ortungsdienste an sind, und versuch es nochmal." : "Der Standort ist nicht verfügbar.";
  let steps = [];
  if (ios){
    const app = b || "deinen Browser";
    steps.push(`iPhone-<b>Einstellungen → Datenschutz &amp; Sicherheit → Ortungsdienste</b>: oben einschalten.`);
    if (b==="Safari") steps.push(`Dort weiter unten <b>Safari-Websites</b> → <b>„Beim Verwenden der App“</b>.`, `In Safari links in der Adressleiste auf <b>aA</b> (bzw. das Symbol) → <b>Website-Einstellungen → Standort → Erlauben</b>.`);
    else steps.push(`iPhone-<b>Einstellungen → Apps → ${esc(app)} → Standort → „Beim Verwenden der App“</b> und <b>Genauer Standort</b> an. (Ältere iOS-Versionen: Einstellungen → ${esc(app)}.)`,
      b==="Chrome" ? `In Chrome links neben der Adresse aufs Symbol tippen und <b>Standort</b> erlauben, falls es dort steht. Dann die Seite neu laden.` : `Danach die Seite in ${esc(app)} neu laden und die Frage nach dem Standort mit <b>Erlauben</b> beantworten.`);
  } else if (android){
    steps.push(`Android-<b>Einstellungen → Standort</b>: einschalten.`,
      `In ${esc(b||"deinem Browser")} links neben der Adresse aufs <b>Schloss- bzw. Einstellungssymbol</b> tippen → <b>Berechtigungen → Standort → Zulassen</b>.`,
      `Falls es dort nicht geht: <b>Einstellungen → Apps → ${esc(b||"Browser")} → Berechtigungen → Standort → Nur während der Nutzung</b>.`);
  } else {
    steps.push(`Links in der Adressleiste aufs <b>Schloss- bzw. Einstellungssymbol</b> klicken und <b>Standort</b> erlauben.`,
      `Am Mac zusätzlich: <b>Systemeinstellungen → Datenschutz &amp; Sicherheit → Ortungsdienste</b> → ${esc(b||"Browser")} einschalten.`);
  }
  return `<span>${why}${b?` So erlaubst du ihn${ios?" auf dem iPhone":android?" auf Android":""} in <b>${esc(b)}</b>:`:" So erlaubst du ihn:"}</span>
    <ol style="margin:6px 0 8px;padding-left:20px;font-size:.88rem">${steps.map(x=>`<li style="margin:3px 0">${x}</li>`).join("")}</ol>
    <button class="btn small primary" id="locRetry" type="button">Erneut versuchen</button>
    <span style="display:block;margin-top:10px">Oder füge deine Koordinaten ein:</span>`;
}
function webLocate(){
  const btn = $("#btnLoc"), box = $("#locBox"), hint = document.querySelector("#locBox > p");
  const reset = () => { btn.disabled=false; btn.textContent="Aktueller Standort"; const r=$("#locRetry"); if(r){ r.disabled=false; r.textContent="Erneut versuchen"; } };
  const fail = (code) => { reset(); if (hint) hint.innerHTML = locHelpHTML(code); const tt=document.querySelector("#locBox > b"); if (tt) tt.textContent = "Standort freigeben"; box.hidden=false; $("#locMsg").textContent="";
    const r=$("#locRetry"); if (r) r.onclick = webLocate; };
  if (!navigator.geolocation) return fail(0);
  btn.disabled=true; btn.textContent="Suche Standort …"; const r=$("#locRetry"); if(r){ r.disabled=true; r.textContent="Suche Standort …"; }
  navigator.geolocation.getCurrentPosition(p => { reset(); box.hidden=true; locTried=true;
      setCustomStart(p.coords.latitude, p.coords.longitude, "Mein Standort", {at:Date.now(), acc:p.coords.accuracy}); toast("Standort übernommen"); },
    e => fail(e?.code||0), {enableHighAccuracy:true, timeout:12000, maximumAge:60000});
}
$("#btnLoc").onclick = webLocate;
(() => {
})();

/* ---- 8. Live-Standort auf der Karte: blauer Punkt, Mitlaufen, Richtung, nächster Stopp ---- */
if (window.LEAF) {
const LIVE = { pos:null, acc:0, head:null, watch:null, maps:new Set(), arrived:{} };
const baseMake = makeMap, baseDraw = drawMap;
function liveStart(){
  if (!navigator.geolocation){ LIVE.status="denied"; return; }
  if (LIVE.watch!=null) return; LIVE.status = LIVE.pos ? "ok" : "search"; LIVE.maps.forEach(liveBar);
  LIVE.watch = navigator.geolocation.watchPosition(p => {
    LIVE.status = "ok"; LIVE.pos = {lat:p.coords.latitude, lon:p.coords.longitude}; LIVE.acc = p.coords.accuracy||0;
    if (p.coords.heading!=null && !isNaN(p.coords.heading) && (p.coords.speed||0) > 0.6) LIVE.head = p.coords.heading;
    LIVE.maps.forEach(liveDraw); HOOKS.liveMoved?.(); liveArrive();
  }, e => { LIVE.status = e.code===1 ? "denied" : "nofix"; LIVE.maps.forEach(liveBar); if (e.code===1){ LIVE.watch=null; LIVE.maps.forEach(m=>{ m.follow=false; m.liveBtn&&m.liveBtn.classList.remove("on"); }); if (LIVE.asked) toast("Standort ist nicht freigegeben. Unter Tour → Aktueller Standort steht, wie es geht."); } },
  {enableHighAccuracy:true, maximumAge:3000, timeout:20000});
}
function compassStart(){
  if (LIVE.compass) return; LIVE.compass = true;
  const on = e => { const h = e.webkitCompassHeading ?? (e.absolute && e.alpha!=null ? 360-e.alpha : null); if (h!=null){ LIVE.head = h; LIVE.maps.forEach(liveDraw); } };
  const add = () => { addEventListener("deviceorientationabsolute", on); addEventListener("deviceorientation", on); };
  try { if (window.DeviceOrientationEvent?.requestPermission) DeviceOrientationEvent.requestPermission().then(s=>{ if(s==="granted") add(); }).catch(()=>{}); else add(); } catch(e){}
}
const meIcon = h => LEAF.divIcon({className:"", iconSize:[44,44], iconAnchor:[22,22],
  html:`<div class="me">${h!=null?`<div class="cone" style="transform:rotate(${Math.round(h)}deg)"></div>`:""}<div class="dot"></div></div>`});
function liveDraw(m){
  if (!document.body.contains(m.map.getContainer())){ LIVE.maps.delete(m); return; }
  if (!LIVE.pos) return;
  const ll=[LIVE.pos.lat, LIVE.pos.lon];
  if (!m.meM){ m.meC = LEAF.circle(ll,{radius:LIVE.acc, color:"#1a73e8", weight:1, fillColor:"#1a73e8", fillOpacity:.12, interactive:false}).addTo(m.map);
    m.meM = LEAF.marker(ll,{icon:meIcon(LIVE.head), zIndexOffset:1000, interactive:false}).addTo(m.map); }
  else { m.meC.setLatLng(ll).setRadius(LIVE.acc); m.meM.setLatLng(ll); m.meM.setIcon(meIcon(LIVE.head)); }
  if (m.follow) m.map.setView(ll, Math.max(m.map.getZoom(), 17), {animate:true});
  liveBar(m);
}
window.livePos = () => LIVE.pos;
function nextStop(){ const T=S.tour; if(!T) return null; const i = HOOKS.tourZiel(); return i<0 ? null : {i, p:T.stops[i].p}; }
function liveBar(m){
  if (!m.bar) return; const n = nextStop();
  if (!LIVE.pos){
    // Kompakt und wegklickbar (Audit, 2026-12-15): Die Leiste verdeckte sonst einen Großteil der kleineren Entdecken-Karte.
    if (!LIVE.status || LIVE.barOff === LIVE.status){ m.bar.hidden = true; return; }
    m.bar.hidden = false;
    m.bar.innerHTML = (LIVE.status==="denied"
      ? `<span>📍 <b>Standort nicht freigegeben</b></span><button class="btn small" type="button">Hilfe</button>`
      : LIVE.status==="nofix" ? `<span>📍 <b>Kein GPS-Signal</b> <small>· ich suche weiter</small></span><button class="btn small" type="button">Neu</button>`
      : `<span>📍 <b>Suche deinen Standort …</b></span>`) + `<button class="lbx" type="button" aria-label="Hinweis schließen">✕</button>`;
    m.bar.querySelector(".lbx").onclick = () => { LIVE.barOff = LIVE.status; LIVE.maps.forEach(x => x.bar && (x.bar.hidden = true)); };
    const b = m.bar.querySelector("button.btn");
    if (b) b.onclick = () => { if (LIVE.status==="denied"){ show("tour","plan"); setTimeout(()=>{ $("#btnLoc")?.click(); $("#locBox")?.scrollIntoView({block:"center"}); }, 100); } else { if (LIVE.watch!=null) navigator.geolocation.clearWatch(LIVE.watch); LIVE.watch=null; liveStart(); } };
    return; }
  if (!n){ m.bar.hidden = true; return; }
  const km = dist(LIVE.pos, n.p)*DETOUR, min = Math.max(1, Math.round(km/WALK_KMH*60)), here = dist(LIVE.pos, n.p) < 0.05;
  m.bar.hidden = false;
  m.bar.innerHTML = here ? `<b>Du bist da: ${L_(n.i)} ${esc(n.p.n)}</b><button class="btn small primary" type="button">Infos</button>`
    : `<span><b>${L_(n.i)}</b> ${esc(n.p.n)}<br><small>${fmtKm(km)} · ca. ${min} Min. zu Fuß</small></span><button class="btn small" type="button">Infos</button>`;
  m.bar.querySelector("button").onclick = () => openDetail(n.p.id, true);
}
function liveArrive(){
  const n = nextStop(); if (!n || !LIVE.pos) return; const k = S.city.id+":"+n.p.id;
  if (dist(LIVE.pos, n.p) < 0.05 && !LIVE.arrived[k]){ LIVE.arrived[k]=1; try{ navigator.vibrate?.(200); }catch(e){}
    // Hinweis auch bei offener Ortsseite (Pez, 2026-12-31: nur einblenden, kein Ton). Er bleibt 30 Sek. stehen, damit man ihn beim Gehen nicht verpasst.
    const offen = !$("#sheet").hidden && S.detail?.id===n.p.id;
    toastUndo(`Du bist da: Stopp ${n.i+1}, ${n.p.n}`, () => { if (offen) return; if (tourUnterwegs()) tourAngekommen(); else openDetail(n.p.id, true); });
    const t=$("#toast"), b=$("#toast button"); if (b) b.textContent = offen ? "OK" : "Öffnen";
    clearTimeout(toast._t); toast._t = setTimeout(() => { t.hidden=true; t.style.borderRadius=""; }, 30000); }
}
window.liveStart = liveStart; window.liveArrived = LIVE.arrived;
makeMap = function(el){
  const m = baseMake(el); LIVE.maps.add(m);
  const Ctl = LEAF.Control.extend({onAdd(){ const b = LEAF.DomUtil.create("button","livebtn"); b.type="button"; b.title="Mein Standort"; b.setAttribute("aria-label","Mein Standort");
    b.innerHTML = `<svg viewBox="0 0 24 24" width="22" height="22"><path d="M12 2l7 19-7-4-7 4z" fill="currentColor"/></svg>`;
    LEAF.DomEvent.disableClickPropagation(b);
    b.onclick = () => { LIVE.asked = true; liveStart(); compassStart(); m.follow = !m.follow; b.classList.toggle("on", m.follow); if (m.follow && LIVE.pos) m.map.setView([LIVE.pos.lat,LIVE.pos.lon], Math.max(m.map.getZoom(),17)); else if (m.follow) toast("Suche deinen Standort …"); };
    m.liveBtn = b; return b; }});
  new Ctl({position:"topright"}).addTo(m.map);
  m.map.on("dragstart", () => { m.follow=false; m.liveBtn?.classList.remove("on"); });
  const bar = document.createElement("div"); bar.className="livebar"; bar.hidden=true; el.appendChild(bar); m.bar = bar;
  // Standort gleich mit der Karte starten (fragt beim ersten Mal nach Erlaubnis)
  setTimeout(liveStart, 300);
  return m;
};
drawMap = function(m, opts){
  m.tour = opts.tour || null;
  const keep = m.follow && LIVE.pos ? [m.map.getCenter(), m.map.getZoom()] : null;
  baseDraw(m, opts);
  if (keep) m.map.setView(keep[0], keep[1], {animate:false});
  if (LIVE.pos) liveDraw(m); else liveBar(m);
};
}


/* ---- 9. Pause: Essen, Trinken, Kaffee, Süßes in der Nähe oder auf dem Weg ---- */
// Daten live aus OpenStreetMap (Overpass), dazu kuratierte Tipps fertiger Städte (city.food). Kein eigener Server nötig.
const PK = [
  {k:"street", n:"Streetfood", c:"#D9715A"}, {k:"lokal", n:"Restaurant & lokal", c:"#B5523B"}, {k:"fein", n:"Fein essen", c:"#7A3B69"},
  {k:"cafe", n:"Café & Kaffee", c:"#8A5A3C"}, {k:"sweet", n:"Kuchen & Süßes", c:"#E58FB0"}, {k:"eis", n:"Eis", c:"#5BB3C9"},
  {k:"snack", n:"Snack", c:"#E3B23C"}, {k:"bar", n:"Wein & Bar", c:"#6B4FA0"}];
const PKN = Object.fromEntries(PK.map(x=>[x.k,x]));
const PAUSE = {cats: new Set(store.get("pauseCats", PK.map(x=>x.k))), r: store.get("pauseR", 500), mode:"near", open: store.get("pauseOpen", false), cache:{}, map:null, items:[]};
const LOCAL = /malay|chinese|indian|nyonya|peranakan|hokkien|cantonese|teochew|hainan|mamak|nasi|seafood|noodle|dim_sum|asian|thai|regional|local|curry|satay|laksa|kopitiam|hakka|south_indian|north_indian|banana_leaf/i;
function pauseKinds(t){
  const a = t.amenity, sh = t.shop, cu = (t.cuisine||"") + " " + (t.name||""), k = new Set();
  if (a==="ice_cream" || sh==="ice_cream" || /ice_cream|gelato|eis|cendol|chendul|ais kacang|ice kacang/i.test(cu)) k.add("eis");
  if (a==="cafe" || sh==="coffee" || sh==="tea" || /coffee|kopi|kaffee/i.test(cu)) k.add("cafe");
  if (["bakery","pastry","confectionery","chocolate"].includes(sh) || /cake|dessert|kuih|tart|pastry|bakery|waffle|crepe|kuchen/i.test(cu)) k.add("sweet");
  if (sh==="bakery") k.add("snack");
  if (a==="fast_food"){ (LOCAL.test(cu) || /hawker|stall|warung|gerai/i.test(cu) || !t.brand) ? k.add("street") : null; k.add("snack"); }
  if (a==="food_court" || a==="marketplace" || /hawker|food court|food centre|food center|night market|pasar malam/i.test(cu)) k.add("street");
  if (a==="restaurant"){ if (t.stars || t["michelin"] || t.fine_dining==="yes" || /fine.?dining/i.test(cu)) k.add("fein"); else k.add("lokal"); }
  if (["bar","pub","biergarten","nightclub"].includes(a) || sh==="wine" || /wine|wein|vino|cocktail|taproom|brew/i.test(cu)) k.add("bar");
  return [...k];
}
// Öffnungszeiten aus OSM grob auswerten: true (offen), false (zu), null (unbekannt)
function openNow(oh, d=new Date()){
  if (!oh) return null; oh = oh.trim(); if (/^24\/7$/.test(oh)) return true;
  const DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"], today = DAYS[d.getDay()], prev = DAYS[(d.getDay()+6)%7], now = d.getHours()*60+d.getMinutes();
  const inDays = (spec, day) => { if (!spec) return true; return spec.split(",").some(part => { const [a,b] = part.trim().split("-");
    if (!b) return a===day; const ia = DAYS.indexOf(a), ib = DAYS.indexOf(b), id = DAYS.indexOf(day); if (ia<0||ib<0) return false;
    return ia<=ib ? (id>=ia && id<=ib) : (id>=ia || id<=ib); }); };
  let res = null, understood = false;
  for (const rule of oh.split(";")){
    const m = rule.trim().match(/^((?:(?:Mo|Tu|We|Th|Fr|Sa|Su)(?:-(?:Mo|Tu|We|Th|Fr|Sa|Su))?,?)+)?\s*(off|closed|(?:\d{1,2}:\d{2}-\d{1,2}:\d{2}\+?,?\s*)+)$/);
    if (!m) continue; understood = true;
    if (/off|closed/.test(m[2])){ if (inDays(m[1], today)) res = false; continue; }
    for (const span of m[2].split(",")){ const t = span.trim().match(/(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})/); if (!t) continue;
      const a = +t[1]*60 + +t[2]; let b = +t[3]*60 + +t[4]; if (b <= a) b += 1440;
      if (inDays(m[1], today)){ if (now>=a && now<b) return true; if (res===null) res = false; }
      if (b > 1440 && inDays(m[1], prev) && now < b-1440) return true; }
  }
  return understood ? (res===null ? false : res) : null;
}
const OVERPASS = ["https://overpass-api.de/api/interpreter", "https://overpass.private.coffee/api/interpreter", "https://maps.mail.ru/osm/tools/overpass/api/interpreter"];
async function overpass(q, ms=12000){
  let last;
  for (const ep of OVERPASS){
    const ctl = new AbortController(), tm = setTimeout(()=>ctl.abort(), ms);
    try { const r = await fetch(ep, {method:"POST", body:"data="+encodeURIComponent(q), headers:{"Content-Type":"application/x-www-form-urlencoded"}, signal:ctl.signal});
      clearTimeout(tm); if (!r.ok) throw new Error("HTTP "+r.status); return await r.json(); }
    catch(e){ clearTimeout(tm); last = e; }
  }
  throw last || new Error("overpass");
}
async function pauseFetch(c, R){
  const key = `${c.lat.toFixed(3)},${c.lon.toFixed(3)},${R}`;
  if (PAUSE.cache[key]) return PAUSE.cache[key];
  const st = store.get("pc2-"+key, null); if (st && Date.now()-st.at < 864e5){ PAUSE.cache[key] = st.items; return st.items; }
  const a = `around:${R},${c.lat},${c.lon}`;
  const q = `[out:json][timeout:20];(nwr(${a})[amenity~"^(restaurant|cafe|fast_food|food_court|ice_cream|bar|pub|biergarten)$"][name];nwr(${a})[shop~"^(bakery|pastry|confectionery|chocolate|ice_cream|wine|coffee|tea)$"][name];nwr(${a})[amenity=marketplace][name];);out center tags 1200;`;   // 400 reichten in dichten Innenstädten (München) nicht, dann fehlten zufällig Lokale
  const j = await overpass(q);
  const items = j.elements.map(e => { const t = e.tags||{}, p = e.center || e; const kinds = pauseKinds(t); if (!kinds.length) return null;
    return {id:"o"+e.id, n:t["name:de"]||t["name:en"]||t.name, n2: t["name:en"] && t.name!==t["name:en"] ? t.name : "", lat:+p.lat, lon:+p.lon, kinds,
      cu:(t.cuisine||"").replace(/_/g," ").replace(/;/g,", "), oh:t.opening_hours||"", web:t.website||t["contact:website"]||"", veg:t["diet:vegetarian"]==="yes"||t["diet:vegetarian"]==="only"}; }).filter(Boolean);
  PAUSE.cache[key] = items; pcTrim(); store.set("pc2-"+key, {at:Date.now(), items}); return items;
}
// Gespeicherte Umkreise begrenzen (höchstens 4, höchstens 1 Tag alt), damit der Speicher des Handys nicht vollläuft
function pcTrim(){ try {
  const old = Object.keys(localStorage).filter(k => k.startsWith("rg-pc-")), own = Object.keys(localStorage).filter(k => k.startsWith("rg-pc2-"))
    .map(k => ({k, at: store.get(k.slice(3), null)?.at || 0})).sort((a,b) => b.at - a.at);
  [...old, ...own.filter((x,i) => i >= 3 || Date.now() - x.at > 864e5).map(x => x.k)].forEach(k => localStorage.removeItem(k)); } catch(e){} }
function pauseCenter(){
  const lp = window.livePos?.() || S.here, cc = {lat:S.city.center[0], lon:S.city.center[1]};
  if (lp && dist(lp, cc) < 15) return {c:lp, label:"bei dir", me:true};
  if (S.detail && !$("#sheet").hidden){ const p = poiById(S.detail.id); if (p) return {c:p, label:"bei "+p.n}; }
  const n = typeof nextStop==="function" && nextStop(); if (n) return {c:n.p, label:"bei "+n.p.n};
  if (S.start) return {c:S.start, label:"bei "+(S.start.label||"deinem Start")};
  return {c:cc, label:"in der Stadtmitte"};
}
// Abstand eines Punkts zur Strecke a-b in km
function segDist(p, a, b){ const k = Math.cos(a.lat*Math.PI/180)*111.32, ax=a.lon*k, ay=a.lat*110.57, bx=b.lon*k, by=b.lat*110.57, px=p.lon*k, py=p.lat*110.57;
  const dx=bx-ax, dy=by-ay, L2=dx*dx+dy*dy; let t = L2 ? ((px-ax)*dx+(py-ay)*dy)/L2 : 0; t=Math.max(0,Math.min(1,t)); return Math.hypot(px-(ax+t*dx), py-(ay+t*dy)); }
// Schnellwahl: Gruppen für unterwegs
const PG = [{k:"hunger", n:"Hunger", i:"🍜", c:["street","lokal","fein","snack"]}, {k:"kaffee", n:"Kaffee & Kuchen", i:"☕", c:["cafe","sweet"]},
  {k:"suess", n:"Süßes & Eis", i:"🍨", c:["sweet","eis"]}, {k:"drinks", n:"Drinks & Wein", i:"🍷", c:["bar"]}, {k:"alles", n:"Alles", i:"✨", c:PK.map(x=>x.k)}];
const PICON = {street:"🍜", lokal:"🍛", fein:"🍽️", cafe:"☕", sweet:"🍰", eis:"🍨", snack:"🥟", bar:"🍷"};
const MICH = {star:"Michelin-Stern", bib:"Bib Gourmand", sel:"Michelin-Empfehlung"};
Object.assign(PAUSE, {min: store.get("pauseMin", store.get("pauseGood", true) ? 4 : 0), price: store.get("pausePrice", 0), sort: "near", gcache:{}, sel:null});
const normN = s => (s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"").replace(/[^a-z0-9]+/g,"");
const sameName = (a, b) => { a = normN(a); b = normN(b); if (a.length < 4 || b.length < 4) return a===b; return a.includes(b.slice(0,12)) || b.includes(a.slice(0,12)); };

// ---- Google-Bewertungen (nur mit Schlüssel in key.json, sonst OpenStreetMap allein) ----
const GOO = {key:undefined, lib:null, fail:false};
async function gKey(){
  if (GOO.key !== undefined) return GOO.key;
  try { const r = await fetch("key.json", {cache:"no-cache"}); GOO.key = r.ok ? ((await r.json()).google || null) : null; } catch(e){ GOO.key = null; }
  return GOO.key;
}
async function gLib(){
  if (GOO.lib) return GOO.lib; if (GOO.fail) return null;
  const k = await gKey(); if (!k) return null;
  try {
    if (!window.google?.maps?.importLibrary) await new Promise((ok, no) => { window.__gmReady = ok; window.gm_authFailure = () => { GOO.fail = true; no(new Error("auth")); };
      const s = document.createElement("script"); s.async = true; s.onerror = no;
      s.src = `https://maps.googleapis.com/maps/api/js?key=${encodeURIComponent(k)}&v=weekly&loading=async&language=de&callback=__gmReady`; document.head.appendChild(s); });
    GOO.lib = await google.maps.importLibrary("places"); return GOO.lib;
  } catch(e){ GOO.fail = true; console.warn("Google Places nicht verfügbar", e); return null; }
}
const GTYPES = {food:["restaurant","fast_food_restaurant","food_court"], cafe:["cafe","coffee_shop","bakery","ice_cream_shop","dessert_shop"], bar:["bar","wine_bar","pub","night_club"]};
const groupOf = k => ["cafe","sweet","eis"].includes(k) ? "cafe" : k==="bar" ? "bar" : "food";
const GPRICE = {FREE:0, INEXPENSIVE:1, MODERATE:2, EXPENSIVE:3, VERY_EXPENSIVE:4, PRICE_LEVEL_INEXPENSIVE:1, PRICE_LEVEL_MODERATE:2, PRICE_LEVEL_EXPENSIVE:3, PRICE_LEVEL_VERY_EXPENSIVE:4};
function gKinds(pl){
  const t = pl.primaryType || (pl.types||[])[0] || "", ty = pl.types||[], pr = GPRICE[pl.priceLevel] ?? null, k = new Set();
  if (/ice_cream/.test(t)) k.add("eis");
  if (/cafe|coffee|tea_house/.test(t)) k.add("cafe");
  if (/bakery|dessert|cake|confection|chocolate|donut/.test(t)) { k.add("sweet"); if (/bakery/.test(t)) k.add("snack"); }
  if (/bar|pub|wine|brewery|cocktail|lounge/.test(t)) k.add("bar");
  else if (ty.some(x => /cocktail_bar|^pub$|wine_bar|lounge_bar|brewpub|beer_garden/.test(x)) || (ty.includes("bar") && /\b(bar|pub)\b/i.test(pl.n||pl.displayName||""))) k.add("bar");
  if (/fast_food|food_court|sandwich|snack/.test(t)) { k.add("street"); k.add("snack"); }
  if (!k.size && (/restaurant|meal|food/.test(t) || ty.includes("restaurant"))) k.add(pr>=3 ? "fein" : "lokal");
  return [...k];
}
async function gNearby(c, R, groups){
  const lib = await gLib(); if (!lib) return null;
  const out = [];
  for (const g of groups){
    const key = `${g}|${c.lat.toFixed(3)},${c.lon.toFixed(3)},${R}`;
    if (!PAUSE.gcache[key]){
      try {
        const {places} = await lib.Place.searchNearby({fields:["id","displayName","location","rating","userRatingCount","priceLevel","googleMapsURI","primaryType","types","regularOpeningHours","utcOffsetMinutes","businessStatus","websiteURI"],
          locationRestriction:{center:{lat:c.lat, lng:c.lon}, radius:Math.min(R, 3000)}, includedTypes:GTYPES[g], maxResultCount:20,
          rankPreference: lib.SearchNearbyRankPreference?.POPULARITY, language:"de"});
        PAUSE.gcache[key] = await Promise.all(places.filter(p => !p.businessStatus || p.businessStatus==="OPERATIONAL").map(async p => {
          let on = null; try { on = p.regularOpeningHours ? await p.isOpen() : null; } catch(e){}
          return {gid:p.id, n:p.displayName, lat:p.location.lat(), lon:p.location.lng(), r:p.rating||null, rn:p.userRatingCount||0,
            pr: GPRICE[p.priceLevel] ?? null, url:p.googleMapsURI||"", web:p.websiteURI||"", on: on===undefined ? null : on,
            ohTxt: p.regularOpeningHours?.weekdayDescriptions?.[(new Date().getDay()+6)%7] || "", kinds:gKinds(p)}; }));
      } catch(e){ console.warn("searchNearby", g, e); PAUSE.gcache[key] = []; if (/auth|denied|key/i.test(String(e))) GOO.fail = true; }
    }
    out.push(...PAUSE.gcache[key]);
  }
  return out;
}
// Michelin: strenger Namensvergleich, damit „Sambal“ nicht jedes Lokal mit Sambal im Namen markiert
const mCore = s => normN((s||"").replace(/\b(restaurant|restoran|cafe|café|kedai kopi|kitchen|eatery|penang|george ?town|the)\b/gi, " "));
function michelinOf(n){ const M = S.city.michelin; if (!M || !n) return null; const a = mCore(n); if (a.length < 3) return null;
  for (const lv of ["star","bib","sel"]) if ((M[lv]||[]).some(m => { const b = mCore(m); if (a===b) return true; const [sh, lo] = a.length < b.length ? [a,b] : [b,a]; return sh.length >= 9 && lo.startsWith(sh); })) return lv;
  return null; }
const gmSearch = x => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(x.n + ", " + (S.city.gq || S.city.name))}`;

function curatedFood(){
  const own = (S.city.food||[]).map(f => ({...f, id:"t"+f.n, tip:true}));
  const pois = S.city.prep ? S.city.pois.filter(p=>p.c==="essen").map(p => ({id:"p"+p.id, pid:p.id, n:p.n, lat:p.lat, lon:p.lon, kinds:p.fk||["street"], s:p.s, oh:"", tip:true})) : [];
  return [...pois, ...own, ...guideItems()];
}
const stars = x => x.g?.r ? `<span class="pzr">★ ${x.g.r.toFixed(1).replace(".",",")}</span> <span class="pzrn">(${x.g.rn.toLocaleString("de-DE")})</span>` : "";
const euro = n => n ? "€".repeat(n) : "";
// Nur Orte mit bekannt schwacher Bewertung ausblenden. Ohne Google-Treffer (kleine Bars, Garküchen) bleiben sie sichtbar.
// Mindest-Sterne frei wählbar (PAUSE.min, 0 = alle). Kuratierte Tipps, Michelin und Orte mit unter 5 Bewertungen bleiben immer.
function goodEnough(x){
  if (!PAUSE.min || isRec(x) || !x.g || !x.g.r) return true;
  return x.g.r >= PAUSE.min - 1e-9 || x.g.rn < 5;
}
const MINS = [0, 3.5, 4, 4.2, 4.5];
const minSel = id => `<label class="row" style="gap:6px;font-size:.88rem"><span>Bewertung</span><select id="${id}" style="width:auto;padding:4px 8px;font-size:.88rem">${MINS.map(v=>`<option value="${v}" ${PAUSE.min===v?"selected":""}>${v?"ab ★ "+v.toFixed(1).replace(".",","):"alle zeigen"}</option>`).join("")}</select></label>`;
function setMin(v){ PAUSE.min = +v; store.set("pauseMin", PAUSE.min); }
function pauseRender(){
  const sh = $("#pauseSheet"); if (!sh || sh.hidden) return;
  const ctr = PAUSE.ctr, nx = PAUSE.mode==="way" ? PAUSE.next : null, hasG = PAUSE.hasG;
  const ref = ctr.c; const walk = km => Math.max(1, Math.round(km*DETOUR/WALK_KMH*60));
  $("#pzGoodBox").hidden = !hasG; $("#pzPrice").hidden = !hasG; $("#pzSortBox").hidden = !hasG;
  let list = PAUSE.items.filter(x => x.kinds.some(k => PAUSE.cats.has(k)));
  list.forEach(x => { x.d = dist(ref, x); x.on = x.g && x.g.on !== null ? x.g.on : x.oh ? openNow(x.oh) : null;
    x.um = nx ? Math.max(0, dist(ref, x) + dist(x, nx.p) - dist(ref, nx.p)) : null; x.way = nx ? segDist(x, ref, nx.p) : null; });
  if (nx) list = list.filter(x => x.way < 0.15 && dist(x, nx.p) < dist(ref, nx.p) + 0.15);
  else list = list.filter(x => x.d*1000 <= PAUSE.r || (isRec(x) && x.d*1000 <= PAUSE.r*2));
  if (PAUSE.open) list = list.filter(x => x.on !== false);
  const nAll = list.length; list = list.filter(guidePass); const gHid = nAll - list.length;
  let hidden = 0;
  if (hasG && PAUSE.min){ const n0 = list.length; list = list.filter(goodEnough); hidden = n0 - list.length; }
  if (hasG && PAUSE.price){ list = list.filter(x => { const p = x.g?.pr; return p==null || (PAUSE.price===3 ? p>=3 : p===PAUSE.price); }); }
  const score = x => (x.g?.r || 0) * Math.log10(10 + (x.g?.rn||0)) + (x.mich==="star"?6:x.mich?3:0) + (x.gd?.length||0)*2 + (x.tip?2:0);
  list.sort(PAUSE.sort==="best" ? (a,b) => score(b)-score(a) : nx ? (a,b) => a.um-b.um : (a,b) => a.d-b.d);
  list = list.slice(0, 150);   // 60 deckten in dichten Innenstädten nur rund 200 m ab
  $("#pzCount").innerHTML = PAUSE.loading ? '<span class="spin"></span> Suche …' : list.length ? `${list.length} ${list.length===1?"Ort":"Orte"} ${nx ? "auf dem Weg zu "+nx.p.n+", sortiert nach Umweg" : ctr.label+", sortiert nach "+(PAUSE.sort==="best"?"Bewertung":"Entfernung")}${hidden?` · ${hidden} schwächer bewertete ausgeblendet`:""}${GF.only?` · nur Führer-Tipps`:""}` : "";
  const box = $("#pzList"), T = S.tour && S.tour.stops.length;
  const kindOf = x => x.kinds.find(k=>PAUSE.cats.has(k)) || x.kinds[0];
  box.innerHTML = PAUSE.err && !PAUSE.items.length ? `<div class="empty">Die Kartendaten sind gerade nicht erreichbar. Bitte gleich nochmal versuchen.</div>`
    : list.length ? list.map(x => { const open = PAUSE.sel===x.id; return `<div class="pz${open?" open":""}" data-pz="${esc(x.id)}">
      <span class="pzi" style="background:${PKN[kindOf(x)].c}">${PICON[kindOf(x)]}</span>
      <div class="pzb"><b>${esc(x.n)}${favBtn(x)}</b>${isRec(x)?`<span class="pztags">${gBadges(x)}</span>`:""}
        <small>${stars(x)}${x.g?.pr?` · ${euro(x.g.pr)}`:""}${x.g?" · ":""}${x.kinds.map(k=>PKN[k].n).join(" · ")}${x.cu?" · "+esc(x.cu):""}${x.veg?" · vegetarisch":""}</small>
        <small>${nx ? (x.um < 0.03 ? "kein Umweg" : `Umweg ca. ${walk(x.um)} Min.`) : `${fmtKm(x.d*DETOUR)} · ca. ${walk(x.d)} Min. zu Fuß`}${x.on===true?' · <span class="ok">jetzt geöffnet</span>':x.on===false?' · <span class="no">jetzt geschlossen</span>':(x.oh||x.g?.ohTxt)?"":" · Öffnungszeiten unbekannt"}</small>
        ${open ? `${x.s?`<small class="pzs">${esc(x.s)}</small>`:""}${x.g?.ohTxt?`<small class="pzoh">Heute: ${esc(x.g.ohTxt.replace(/^[^:]+:\s*/,""))}</small>`:x.oh?`<small class="pzoh">${esc(x.oh)}</small>`:""}
          ${x.tip && x.chk?`<small class="pzoh">Tipp geprüft ${esc(x.chk)}${x.area?", ganzes Viertel":!x.pid && !x.osm && !x.g?", Lage ungefähr":""}</small>`:""}${gSources(x)}
          <div class="links" style="margin-top:6px"><a class="btn small primary" data-go="${esc(x.id)}" href="${esc(navLink(x,"walk"))}" target="_blank" rel="noopener">Hin zu Fuß</a>
          <a class="btn small" href="${esc(x.g?.url || gmSearch(x))}" target="_blank" rel="noopener">${x.g?"In Google Maps":"Bewertungen ansehen"}</a>
          ${(x.web||x.g?.web)?`<a class="btn small" href="${esc(x.web||x.g.web)}" target="_blank" rel="noopener">Website</a>`:""}${x.pid?`<button class="btn small" data-pid="${x.pid}" type="button">Infos</button>`:""}<button class="btn small" data-rec="${esc(x.id)}" type="button">✎ ${x.gd?.some(g=>g.own)?"Empfehlung ändern":"Empfehlen"}</button>
          ${T?`<button class="btn small" data-cont="${esc(x.id)}" type="button">Danach: Tour ab hier fortsetzen</button>`:""}</div>`
        : `<small class="pzmore">Tippen für Details und Weg</small>`}</div></div>`; }).join("")
    : PAUSE.loading ? `<div class="empty searching"><span class="spin"></span> Suche Lokale in der Nähe …</div>` : `<div class="empty">Nichts gefunden. ${gHid?"„Alle Lokale“ wählen, ":""}${hidden?"Bewertung auf „alle zeigen“ stellen, ":""}mehr Arten wählen oder den Umkreis vergrößern.</div>`;
  box.querySelectorAll("[data-pid]").forEach(b => b.onclick = e => { e.stopPropagation(); $("#pauseSheet").hidden = true; openDetail(+b.dataset.pid); });
  box.querySelectorAll("[data-go]").forEach(a => a.onclick = e => { e.stopPropagation(); const x = list.find(y=>y.id===a.dataset.go); if (x){ store.set("pauseAt", {city:S.city.id, n:x.n, lat:x.lat, lon:x.lon, at:Date.now()}); if (S.tour && typeof renderTour==="function") renderTour(); } });
  box.querySelectorAll("[data-cont]").forEach(b => b.onclick = e => { e.stopPropagation(); const x = list.find(y=>y.id===b.dataset.cont); if (!x) return;
    store.set("pauseAt", null); $("#pauseSheet").hidden = true; document.body.classList.remove("sheet-open"); replanFrom({lat:x.lat, lon:x.lon, n:x.n}); });
  box.querySelectorAll(".pz").forEach(el => el.onclick = e => { if (e.target.closest("a,button")) return; const id = el.dataset.pz;
    PAUSE.sel = PAUSE.sel===id ? null : id; pauseRender(); const x = list.find(y=>y.id===id);
    if (x && PAUSE.sel && PAUSE.map){ PAUSE.map.map.setView([x.lat,x.lon], 17); PAUSE.mk[x.id]?.openTooltip(); } });
  // Karte
  requestAnimationFrame(() => {
    if (!PAUSE.map) PAUSE.map = makeMap($("#pzMap"));
    const m = PAUSE.map; m.map.invalidateSize(); m.layer.clearLayers(); PAUSE.mk = {};
    const pts = [[ref.lat, ref.lon]];
    if (!ctr.me) LEAF.circleMarker([ref.lat, ref.lon], {radius:7, color:"#1E2A30", weight:2, fillColor:"#fff", fillOpacity:1}).addTo(m.layer).bindTooltip(esc(ctr.label.replace(/^bei /,"")));
    if (nx){ LEAF.polyline([[ref.lat,ref.lon],[nx.p.lat,nx.p.lon]], {color:"#0E6B66", weight:4, opacity:.6, dashArray:"6 8"}).addTo(m.layer); pts.push([nx.p.lat,nx.p.lon]); }
    else LEAF.circle([ref.lat, ref.lon], {radius:PAUSE.r, color:"#0E6B66", weight:1, fillOpacity:.04}).addTo(m.layer);
    list.forEach(x => { const k = kindOf(x), big = isRec(x) || PAUSE.sel===x.id, s = big ? 28 : 22;
      const ring = gRing(x);
      const mk = LEAF.marker([x.lat,x.lon], {zIndexOffset: big?500:0, icon: LEAF.divIcon({className:"", iconSize:[s,s], iconAnchor:[s/2,s/2], html:`<span class="pzpin" style="background:${PKN[k].c};width:${s}px;height:${s}px;font-size:${big?15:12}px;${ring}">${PICON[k]}</span>`})}).addTo(m.layer);
      mk.bindTooltip(esc(x.n) + (x.g?.r ? " · ★ "+x.g.r.toFixed(1).replace(".",",") : ""), {direction:"right", offset:[10,0], className:"pinlabel"});
      mk.on("click", () => { const big = m.el?.classList?.contains("mfull"); if (big) m.el.querySelector(":scope > .fsbtn")?.click(); PAUSE.sel = x.id; pauseRender(); setTimeout(() => document.querySelector(`[data-pz="${CSS.escape(x.id)}"]`)?.scrollIntoView({behavior:"smooth", block:"center"}), big ? 200 : 60); });
      PAUSE.mk[x.id] = mk; pts.push([x.lat,x.lon]); });
    if (!PAUSE.keepView) m.map.fitBounds(pts, {padding:[24,24], maxZoom:17}); PAUSE.keepView = false;
  });
}
function foodMerge(tips, osm, goo){
  // OSM-Treffer mit gleichem Namen wie ein Tipp: Tipp bekommt die OSM-Position und Öffnungszeiten
  let rest = osm.filter(o => { const t = tips.find(t => dist(t,o) < 0.4 && sameName(t.n, o.n));
    if (t){ if (!t.pid){ t.lat=o.lat; t.lon=o.lon; } t.osm = true; t.oh = t.oh || o.oh; t.web = t.web || o.web; t.cu = t.cu || o.cu; return false; } return true; });
  rest = rest.map(o => ({...o}));
  const all = [...tips, ...rest];
  // Google-Treffer an vorhandene Orte hängen, sonst neu aufnehmen
  if (goo) for (const g of goo){
    const x = all.find(x => !x.g && dist(x, g) < (x.tip || x.cur ? 0.4 : 0.12) && sameName(x.n, g.n));
    if (x){ x.g = g; if ((x.tip || x.cur) && !x.pid && !x.osm){ x.lat = g.lat; x.lon = g.lon; x.osm = true; } if (!x.tip) x.kinds = [...new Set([...x.kinds, ...g.kinds])]; }
    else if (g.kinds.length && !all.some(y => y.g?.gid === g.gid)) all.push({id:"g"+g.gid, n:g.n, lat:g.lat, lon:g.lon, kinds:g.kinds, g, oh:"", cu:""});
  }
  all.forEach(tagGuides);
  return all;
}
async function pauseLoad(){
  const ctr = PAUSE.ctr = pauseCenter(); PAUSE.next = (typeof nextStop==="function" && nextStop()) || null;
  if (PAUSE.mode==="way" && !PAUSE.next) PAUSE.mode = "near";
  const nx = PAUSE.mode==="way" ? PAUSE.next : null;
  let c = ctr.c, R = PAUSE.r;
  if (nx){ c = {lat:(ctr.c.lat+nx.p.lat)/2, lon:(ctr.c.lon+nx.p.lon)/2}; R = Math.min(3000, Math.round(dist(ctr.c, nx.p)*500 + 200)); }
  PAUSE.items = curatedFood(); PAUSE.items.forEach(tagGuides); PAUSE.loading = true; PAUSE.err = false; PAUSE.sel = null; pauseRender();
  const groups = [...new Set([...PAUSE.cats].map(groupOf))]; const bz = busyStart(groups);
  const [osmR, gR] = await Promise.allSettled([pauseFetch(c, Math.max(R, 400)), gNearby(c, Math.max(R, 400), groups)]);
  const osm = osmR.status==="fulfilled" ? osmR.value : []; const goo = gR.status==="fulfilled" ? gR.value : null;
  PAUSE.hasG = !!goo; if (osmR.status!=="fulfilled" && !goo) PAUSE.err = true;
  const all = foodMerge(PAUSE.items, osm, goo);
  PAUSE.items = all; PAUSE.loading = false; pauseRender();
  busyEnd(bz, PAUSE.err && !all.length ? "err" : ($("#pzList")?.querySelectorAll(".pz").length || 0));
}
function openPause(opts={}){
  if (!S.chosen) return;
  let sh = $("#pauseSheet");
  if (!sh){ sh = document.createElement("div"); sh.className = "sheet citysheet"; sh.id = "pauseSheet"; sh.hidden = true; document.body.appendChild(sh); }
  if (opts.only){ PAUSE.cats = new Set(opts.only); }
  if (opts.mode) PAUSE.mode = opts.mode;
  const hasNext = !!(typeof nextStop==="function" && nextStop());
  const grpOn = g => g.c.length===PAUSE.cats.size && g.c.every(k=>PAUSE.cats.has(k));
  sh.innerHTML = `<div class="bar wrap"><button class="btn small" id="pzClose">Zurück</button><span class="sp"></span><span class="label">Pause machen</span></div><div class="wrap">
    <h2>Worauf habt ihr Lust?</h2>
    <div class="pzg" id="pzGroups">${PG.map(g=>`<button type="button" data-g="${g.k}" aria-pressed="${grpOn(g)}"><span>${g.i}</span>${g.n}</button>`).join("")}</div>
    ${gSeg("pzGuide")}
    <div class="seg" id="pzMode" style="margin:10px 0 8px"><button data-m="near" aria-pressed="${PAUSE.mode==="near"}">In der Nähe</button>${hasNext?`<button data-m="way" aria-pressed="${PAUSE.mode==="way"}">Auf dem Weg zum nächsten Stopp</button>`:""}</div>
    <div class="row" style="gap:8px;margin:6px 0;flex-wrap:wrap">
      <span id="pzRbox" class="seg" ${PAUSE.mode==="way"?"hidden":""}>${[300,500,1000].map(r=>`<button data-r="${r}" aria-pressed="${PAUSE.r===r}">${r<1000?r+" m":"1 km"}</button>`).join("")}</span>
      <label class="row" style="gap:6px;font-size:.88rem"><input type="checkbox" id="pzOpen" ${PAUSE.open?"checked":""}> <span>Nur jetzt geöffnet</span></label>
      <span id="pzGoodBox" hidden>${minSel("pzGood")}</span></div>
    <details class="pzfine"><summary>Feiner wählen</summary>
      <div class="chips" id="pzCats" style="flex-wrap:wrap;overflow:visible;padding:0;margin:8px 0 0">${PK.map(x=>`<button class="chip" type="button" data-k="${x.k}" style="--cc:${x.c}" aria-pressed="${PAUSE.cats.has(x.k)}"><i></i>${PICON[x.k]} ${x.n}</button>`).join("")}</div>
      <div class="row" style="gap:8px;margin-top:8px;flex-wrap:wrap"><span class="seg" id="pzPrice" hidden>${[[0,"Jeder Preis"],[1,"€"],[2,"€€"],[3,"€€€+"]].map(([v,n])=>`<button data-p="${v}" aria-pressed="${PAUSE.price===v}">${n}</button>`).join("")}</span>
      <span class="seg" id="pzSortBox" hidden><button data-s="near" aria-pressed="${PAUSE.sort==="near"}">Nächste zuerst</button><button data-s="best" aria-pressed="${PAUSE.sort==="best"}">Beste zuerst</button></span></div></details>
    <p class="note" id="pzCount" style="margin:8px 0"></p>
    <div class="mapbox" id="pzMap" style="height:min(36vh,280px)"></div>
    <div id="pzList" style="margin-top:12px"></div>
    <button class="btn small ownadd" type="button" id="ownAdd">＋ Lokal empfehlen, z. B. aus einem Restaurantführer</button>
    <p class="note" id="pzSrc">Daten: OpenStreetMap-Mitwirkende${""}. Öffnungszeiten sind nicht immer aktuell. „Tipp“ markiert von uns ausgewählte Orte, farbige Abzeichen Empfehlungen aus Restaurantführern wie Michelin oder Slow Food.</p></div>`;
  sh.hidden = false; sh.scrollTop = 0; PAUSE.map = null; document.body.classList.add("sheet-open");
  if (typeof navPush==="function") navPush(false);
  const syncChips = () => { $("#pzCats").querySelectorAll("[data-k]").forEach(b=>b.setAttribute("aria-pressed", PAUSE.cats.has(b.dataset.k)));
    $("#pzGroups").querySelectorAll("[data-g]").forEach(b=>b.setAttribute("aria-pressed", grpOn(PG.find(g=>g.k===b.dataset.g)))); store.set("pauseCats", [...PAUSE.cats]); };
  const needG = () => PAUSE.hasG && [...new Set([...PAUSE.cats].map(groupOf))].some(g => !Object.keys(PAUSE.gcache).some(k => k.startsWith(g+"|")));
  $("#pzClose").onclick = () => (typeof navBack==="function" ? navBack() : (sh.hidden = true));
  $("#pzGroups").onclick = e => { const b = e.target.closest("[data-g]"); if (!b) return; PAUSE.cats = new Set(PG.find(g=>g.k===b.dataset.g).c); syncChips(); needG() ? pauseLoad() : pauseRender(); };
  $("#pzCats").onclick = e => { const b = e.target.closest("[data-k]"); if (!b) return; const k = b.dataset.k;
    PAUSE.cats.has(k) ? PAUSE.cats.delete(k) : PAUSE.cats.add(k); syncChips(); needG() ? pauseLoad() : pauseRender(); };
  $("#pzRbox").onclick = e => { const b = e.target.closest("[data-r]"); if (!b) return; PAUSE.r = +b.dataset.r; store.set("pauseR", PAUSE.r);
    $("#pzRbox").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", x===b)); pauseLoad(); };
  $("#pzMode").onclick = e => { const b = e.target.closest("[data-m]"); if (!b) return; PAUSE.mode = b.dataset.m;
    $("#pzMode").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", x===b)); $("#pzRbox").hidden = PAUSE.mode==="way"; pauseLoad(); };
  $("#pzPrice").onclick = e => { const b = e.target.closest("[data-p]"); if (!b) return; PAUSE.price = +b.dataset.p; store.set("pausePrice", PAUSE.price);
    $("#pzPrice").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", x===b)); pauseRender(); };
  $("#pzSortBox").onclick = e => { const b = e.target.closest("[data-s]"); if (!b) return; PAUSE.sort = b.dataset.s;
    $("#pzSortBox").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", x===b)); pauseRender(); };
  $("#pzGuide") && ($("#pzGuide").onclick = e => { const b = e.target.closest("[data-go]"); if (!b) return; setGuideOnly(b.dataset.go==="1");
    $("#pzGuide").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", x===b)); pauseRender(); });
  $("#pzOpen").onchange = e => { PAUSE.open = e.target.checked; store.set("pauseOpen", PAUSE.open); pauseRender(); };
  $("#pzGood").onchange = e => { setMin(e.target.value); pauseRender(); };
  pauseLoad().then(() => { if (PAUSE.hasG) $("#pzSrc").textContent = "Orte: OpenStreetMap-Mitwirkende und Google. Bewertungen, Preise und Öffnungszeiten: Google. „Tipp“ markiert von uns ausgewählte Orte, farbige Abzeichen Empfehlungen aus Restaurantführern wie Michelin oder Slow Food."; });
}
window.HOOKS.openPause = openPause;
// Nach einer Pause: auf der Tour-Seite anbieten, ab dem Lokal weiterzumachen
window.HOOKS.pauseBanner = () => { const p = store.get("pauseAt", null);
  if (!p || p.city !== S.city?.id || Date.now()-p.at > 4*3600e3 || !S.tour?.stops.length) return "";
  return `<div class="pzban"><span>☕ Pause bei <b>${esc(p.n)}</b></span><button class="btn small primary" type="button" id="pzCont">Tour ab dort fortsetzen</button><button class="btn small ghost" type="button" id="pzNo">Ausblenden</button></div>`; };
document.addEventListener("click", e => { const b = e.target.closest("#pzCont,#pzNo"); if (!b) return; const p = store.get("pauseAt", null); store.set("pauseAt", null);
  if (b.id==="pzCont" && p) replanFrom({lat:p.lat, lon:p.lon, n:p.n}); else b.closest(".pzban")?.remove(); });

// Einstiege: Knopf neben „Zurück“ in der Stopp-Ansicht, auf der Tour-Seite, auf der Karte und auf der Stadt-Startseite
document.addEventListener("click", e => { const b = e.target.closest("[data-pause]"); if (!b) return; e.preventDefault();
  const only = b.dataset.pause ? b.dataset.pause.split(",") : null; openPause(only ? {only, mode:"near"} : {}); });
$("#mapPause") && ($("#mapPause").hidden = false);


/* ---- 10. Essen & Trinken auf „Entdecken“: eigene Filter, Liste und Symbole auf der Karte ---- */
const LF = {cats: new Set(PK.map(x => x.k)), items:[], key:"", loading:false};  // beim Öffnen alle Arten an
// Mittelpunkt: von Hand gewählt („Hier suchen“), sonst dein Standort in der Stadt, sonst Startpunkt oder Stadtmitte.
// „Hier suchen“ gilt 30 Min. und endet, sobald du mehr als 250 m weitergegangen bist.
function foodCenter(){
  const lp = window.livePos?.() || S.here, cc = {lat:S.city.center[0], lon:S.city.center[1]};
  if (LF.at && (LF.at.city !== S.city.id || Date.now() - LF.at.t > 1800e3 || (LF.at.me && lp && dist(lp, LF.at.me) > 0.25))) LF.at = null;
  return LF.at || (lp && dist(lp, cc) < 15 ? lp : (S.start || cc));
}
async function listFoodLoad(){
  if (!LF.cats.size || !S.city) { LF.items = []; return; }
  const c = {...foodCenter()}, R = 800;
  const groups = [...new Set([...LF.cats].map(groupOf))].sort();
  const key = `${S.city.id}|${groups}`;
  // Erst neu laden, wenn du dich mehr als 250 m bewegt hast (spart Abfragen), nach einem Fehler frühestens nach 30 Sek.
  if (key === LF.key && LF.ref && dist(c, LF.ref) < 0.25 && !(LF.err && !LF.loading && Date.now() - LF.t > 30000)) return;
  const seq = LF.seq = (LF.seq||0) + 1, neu = LF.city !== S.city.id; LF.city = S.city.id;
  LF.key = key; LF.loading = true; LF.t = Date.now(); LF.ref = c; listFoodRender(); const bz = busyStart(groups);
  const tips = curatedFood(); tips.forEach(tagGuides);
  const [o, g] = await Promise.allSettled([pauseFetch(c, R), gNearby(c, R, groups)]);
  if (seq !== LF.seq) return;   // inzwischen läuft eine neuere Suche (weitergegangen, andere Stadt)
  const goo = g.status==="fulfilled" ? g.value : null; LF.hasG = !!goo;
  LF.items = foodMerge(tips, o.status==="fulfilled" ? o.value : [], goo).filter(x => dist(c, x) <= 1.2);
  LF.err = o.status!=="fulfilled" && !goo; LF.loading = false;
  busyEnd(bz, LF.err && !LF.items.length ? "err" : listFoodVisible(Infinity).length); listFoodRender();
  // Ausschnitt nur anpassen, wenn du die Karte nicht selbst verschoben hast
  listFoodDraw(neu || !(LF.at || LF.moved));
}
// Lokale auf die Entdecken-Karte zeichnen: alle im geladenen Umkreis. Wo sie sich überdecken würden, bleibt das nächste
// (Empfehlungen immer); beim Hineinzoomen erscheinen die übrigen. fit: Ausschnitt auf die nächsten 60 legen.
function listFoodDraw(fit){
  const m = mapList; if (!S.listMap || !m?.map || !window.LEAF || !$("#v-list").classList.contains("on")) return;
  if (!m.foodHook){ m.foodHook = true; m.map.on("zoomend", () => listFoodDraw()); m.map.on("dragstart", () => LF.moved = true); }
  m.food ??= LEAF.layerGroup().addTo(m.map);
  const all = listFoodVisible(Infinity);
  if (fit && all.length){ const c = foodCenter(), b = LEAF.latLngBounds([[c.lat,c.lon], ...all.slice(0, 60).map(x => [x.lat,x.lon])]), old = m.map.getBounds();
    if (S.lmode==="food") m.map.fitBounds(b, {padding:[20,20], maxZoom:17, animate:false});
    else if (!old.contains(b)) m.map.fitBounds(old.extend(b), {padding:[20,20], maxZoom:17, animate:false}); }
  m.food.clearLayers(); if (!all.length) return;
  const px = [], l = [...all.filter(isRec), ...all.filter(x => !isRec(x))].filter(x => { const p = m.map.project([x.lat,x.lon]);
    if (!isRec(x) && px.some(q => Math.abs(q.x-p.x) < 16 && Math.abs(q.y-p.y) < 16)) return false; px.push(p); return true; });
  const n = visiblePois().length; $("#lmNote").textContent = S.lmode==="food" ? `${all.length} Lokale im Umkreis` : `${n} ${n===1?"Ort":"Orte"} und ${all.length} Lokale im Umkreis`;
  l.forEach(x => { const k = x.kinds.find(k=>LF.cats.has(k)) || x.kinds[0], ring = gRing(x);
    LEAF.marker([x.lat,x.lon], {icon: LEAF.divIcon({className:"", iconSize:[24,24], iconAnchor:[12,12], html:`<span class="pzpin" style="background:${PKN[k].c};width:24px;height:24px;font-size:13px;${ring}">${PICON[k]}</span>`})})
      .addTo(m.food).bindPopup(`<b>${esc(x.n)}</b>${x.g?.r?"<br>★ "+x.g.r.toFixed(1).replace(".",","):""}<br><a href="${esc(navLink(x,"walk"))}" target="_blank" rel="noopener">Hin zu Fuß</a> · <a href="${esc(x.g?.url || gmSearch(x))}" target="_blank" rel="noopener">${x.g?"Google Maps":"Bewertungen"}</a>`); });
}
function listFoodVisible(max=60){
  if (!LF.cats.size) return [];
  const q = (S.q||"").trim().toLowerCase(), ref = foodCenter();   // Entfernungen immer ab deinem jetzigen Standort
  LF.drawn = {lat:ref.lat, lon:ref.lon};
  let l = LF.items.filter(x => x.kinds.some(k => LF.cats.has(k)) && (!q || (x.n+" "+(x.cu||"")).toLowerCase().includes(q)));
  if (LF.hasG && PAUSE.min) l = l.filter(goodEnough);
  l = l.filter(guidePass);
  l.forEach(x => { x.d = dist(ref, x); x.on = x.g && x.g.on !== null ? x.g.on : x.oh ? openNow(x.oh) : null; });
  return l.sort((a,b) => a.d-b.d).slice(0, max);
}
function listFoodChips(){
  let box = $("#fchips");
  if (!box){ box = document.createElement("div"); box.id = "fchips"; box.className = "fchips"; $("#chips").insertAdjacentElement("afterend", box); }
  box.innerHTML = `<span class="label">Essen & Trinken</span><div class="chips" style="flex-wrap:wrap;overflow:visible;padding:0;margin:4px 0 0">${PK.map(x=>`<button class="chip" type="button" data-fk="${x.k}" style="--cc:${x.c}" aria-pressed="${LF.cats.has(x.k)}"><i></i>${PICON[x.k]} ${x.n}</button>`).join("")}</div>`;
  box.onclick = e => { const b = e.target.closest("[data-fk]"); if (!b) return; const k = b.dataset.fk;
    LF.cats.has(k) ? LF.cats.delete(k) : LF.cats.add(k); store.set("listFood", [...LF.cats]); b.setAttribute("aria-pressed", LF.cats.has(k));
    listFoodRender(); renderListMap(); listFoodLoad(); };
}
function listFoodRender(){
  let box = $("#flist"); if (!box){ box = document.createElement("div"); box.id = "flist"; $("#list").insertAdjacentElement("beforebegin", box); }
  if (!LF.cats.size){ box.innerHTML = ""; return; }
  const l = listFoodVisible(), walk = km => Math.max(1, Math.round(km*DETOUR/WALK_KMH*60));
  const kindOf = x => x.kinds.find(k=>LF.cats.has(k)) || x.kinds[0];
  box.innerHTML = `<h3 class="fhead">Essen & Trinken in der Nähe <span class="note">${LF.loading?'<span class="spin"></span> Suche …':l.length+" Orte"}</span></h3>` + (LF.hasG ? `<div style="margin:0 0 8px">${minSel("lfMin")}</div>` : "") +
    (LF.err && !l.length ? `<div class="empty">Die Kartendaten sind gerade nicht erreichbar.</div>` : !l.length && !LF.loading ? `<div class="empty">Nichts gefunden.</div>` : !l.length ? `<div class="empty searching"><span class="spin"></span> Suche Lokale in der Nähe …</div>` : "") +
    l.map(x => `<div class="pz">
      <span class="pzi" style="background:${PKN[kindOf(x)].c}">${PICON[kindOf(x)]}</span>
      <div class="pzb"><b>${esc(x.n)}${favBtn(x)}</b>${isRec(x)?`<span class="pztags">${gBadges(x)}</span>`:""}
        <small>${stars(x)}${x.g?.pr?` · ${euro(x.g.pr)}`:""}${x.g?" · ":""}${x.kinds.map(k=>PKN[k].n).join(" · ")}${x.cu?" · "+esc(x.cu):""}</small>
        <small>${fmtKm(x.d*DETOUR)} · ca. ${walk(x.d)} Min.${x.on===true?' · <span class="ok">jetzt geöffnet</span>':x.on===false?' · <span class="no">jetzt geschlossen</span>':""}</small></div>
      <div class="pzl"><a class="btn small primary" href="${esc(navLink(x,"walk"))}" target="_blank" rel="noopener">Hin</a><a class="btn small" href="${esc(x.g?.url || gmSearch(x))}" target="_blank" rel="noopener">${x.g?"Google":"Bewertungen"}</a></div></div>`).join("") +
    (l.length ? `<p class="note">Ohne Google-Bewertung, mit unter 5 Bewertungen, Tipps und Lokale aus Restaurantführern werden immer gezeigt. Mehr Auswahl und Filter unter <button class="linkbtn" type="button" data-pause="${[...LF.cats].join(",")}">☕ Pause machen</button>.</p>` : "");
  const ms = $("#lfMin"); if (ms) ms.onchange = e => { setMin(e.target.value); listFoodRender(); renderListMap(); };
}
{ const baseRL = renderList, baseRLM = renderListMap, baseRC = renderChips;
  renderChips = function(){ baseRC(); listFoodChips(); };
  renderList = function(){ baseRL(); listFoodRender(); listFoodLoad(); };
  renderListMap = function(){ baseRLM(); if (S.lmode==="none" && $("#lmNote")) $("#lmNote").textContent = (() => { try { return OE.on; } catch(e){ return false; } })() ? "Nur ÖPNV auf der Karte" : "Alles ausgeblendet"; if (S.lmode==="food" && $("#lmNote")) $("#lmNote").textContent = LF.loading ? "Suche Lokale …" : "0 Lokale"; if (!S.listMap || !mapList || !$("#v-list").classList.contains("on")) return;
    LF.moved = false; listFoodDraw(true);
  };
  if ($("#chips")?.children.length) listFoodChips();
}

/* ---- 11. Entdecken-Umschalter: Sehenswürdigkeiten | Essen & Trinken | Beides ---- */
S.lmode = store.get("lmode", "sights");
{ const baseVP = visiblePois;
  visiblePois = function(){ return (S.lmode==="food" || S.lmode==="none") && $("#v-list")?.classList.contains("on") ? [] : baseVP(); };
  const baseLV = listFoodVisible;
  listFoodVisible = function(max){ return S.lmode==="sights" || S.lmode==="none" ? [] : baseLV(max); };
  const baseLFL = listFoodLoad;
  listFoodLoad = function(){ return S.lmode==="sights" || S.lmode==="none" ? Promise.resolve() : baseLFL(); };
  const baseLFR = listFoodRender;
  listFoodRender = function(){ baseLFR(); lmApply(); };
}
function lmApply(){
  const m = S.lmode, food = m==="food" || m==="both", sights = m==="sights" || m==="both";
  let seg = $("#lmode");
  if (!seg){ seg = document.createElement("div"); seg.id = "lmode"; seg.className = "seg lmode";
    seg.innerHTML = `<button data-lm="sights">🏛️ Sehenswürdigkeiten</button><button data-lm="food">🍜 Essen & Trinken</button><button data-lm="both">Beides</button>`;
    $("#chips").insertAdjacentElement("beforebegin", seg);
    seg.onclick = e => { const b = e.target.closest("[data-lm]"); if (!b) return; S.lmode = b.dataset.lm; store.set("lmode", S.lmode);
      if (S.lmode!=="sights" && !LF.cats.size){ LF.cats = new Set(["street","lokal","cafe"]); store.set("listFood", [...LF.cats]); listFoodChips(); }
      renderList(); }; }
  seg.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", b.dataset.lm===m));
  $("#chips").hidden = !sights; $("#fchips") && ($("#fchips").hidden = !food); $("#flist") && ($("#flist").hidden = !food);
  $("#list").hidden = !sights; $("#seenCount")?.closest(".row") && ($("#seenCount").closest(".row").hidden = !sights);
  $("#fchips .label") && ($("#fchips .label").hidden = m==="food");
  $("#q").placeholder = m==="food" ? "Suchen: Lokal, Gericht, Kaffee, Bar" : m==="both" ? "Suchen: Orte, Lokale, Gerichte" : (S.city.searchHint ? "Suchen, z. B. "+S.city.searchHint : "Suchen: Ort, Kategorie oder Stichwort");
  if (m==="none" && $("#lmNote")) $("#lmNote").textContent = (() => { try { return OE.on; } catch(e){ return false; } })() ? "Nur ÖPNV auf der Karte" : "Alles ausgeblendet";
  if (m==="food" && $("#lmNote")){ const n = listFoodVisible(Infinity).length; $("#lmNote").textContent = LF.loading && !n ? "Suche Lokale …" : `${n} Lokale`; }
}

/* ---- 12. Eigener Server (Cloudflare Worker): Google-Bewertungen, Live-Events, gemeinsame Gesehen-Liste ---- */
const API = {url:undefined};
async function apiUrl(){
  if (API.url !== undefined) return API.url;
  try { const r = await fetch("api.json", {cache:"no-cache"}); API.url = r.ok ? ((await r.json()).url || null) : null; } catch(e){ API.url = null; }
  return API.url;
}
// Name des Links (Pez, Marion …, sonst „allgemein“) geht mit, damit die Tagesübersicht im Technik-Tab zeigt, wer was nutzt.
// Keine Gerätekennung, keine IP, kein Standort.
function apiWho(){ const c = store.get("friend", null); return S.friend?.name || (c ? "Link " + c.slice(0,8) : "allgemein"); }
async function apiGet(path, opt){ const u = await apiUrl(); if (!u) return null;
  if (!/^\/(seen|tips|stats|health)\b/.test(path)) path += (path.includes("?") ? "&" : "?") + "w=" + encodeURIComponent(apiWho());
  try { const r = await fetch(u + path, opt); const j = await r.json(); return j.error ? {error:j.error} : j; } catch(e){ return {error:"net"}; } }
// Nutzung zählen: höchstens 1× pro Tag und Gerät eine kurze Meldung mit dem Link-Namen (1 Schreibvorgang im Server, gratis)
setTimeout(() => { try {
  if (window.claude || !/^https?:/.test(location.protocol)) return;
  const d = new Date(), day = `${d.getFullYear()}-${d.getMonth()+1}-${d.getDate()}`, w = apiWho(), k = day + "|" + w;
  if (store.get("hitDay", "") === k) return;
  apiGet("/hit").then(r => { if (r && r.ok) store.set("hitDay", k); });
} catch(e){} }, 6000);
// Google-Bewertungen zuerst über den Server, sonst wie bisher (Browser-Schlüssel) oder nur OpenStreetMap
{ const baseNearby = gNearby;
  gNearby = async function(c, R, groups){
    if (await apiUrl()){
      const out = []; let any = false;
      for (const g of groups){
        const key = `api|${g}|${c.lat.toFixed(3)},${c.lon.toFixed(3)},${R}`;
        if (!PAUSE.gcache[key]){ const j = await apiGet(`/places?lat=${c.lat.toFixed(5)}&lon=${c.lon.toFixed(5)}&r=${Math.round(R)}&g=${g}`);
          if (!j || j.error){ PAUSE.gcache[key] = null; continue; }
          const dow = (new Date().getDay()+6)%7;
          PAUSE.gcache[key] = j.items.map(p => ({gid:p.gid, n:p.n, lat:p.lat, lon:p.lon, r:p.r, rn:p.rn, pr: GPRICE[p.priceLevel] ?? null, url:p.url, web:p.web, on:p.on,
            ohTxt: p.week?.[dow] || "", kinds: gKinds({n:p.n, primaryType:p.primaryType, types:p.types, priceLevel:p.priceLevel})})); }
        if (PAUSE.gcache[key]){ any = true; out.push(...PAUSE.gcache[key]); }
      }
      if (any) return out;
    }
    return baseNearby(c, R, groups);
  };
}
// Live-Events für heute bis übermorgen: startet nur per Knopf (Pez, 2026-12-30), denn jede echte Suche kostet etwa 10 Cent.
// Das Öffnen einer Stadt löst keine Anfrage aus. Das Ergebnis bleibt bis Mitternacht auf dem Gerät, der Server speichert es 12 Stunden für alle.
const LIVE_EV = {};   // je Stadt und Tag: {t0, busy, err, at, list}
const liveKey = c => c.id + "|" + isoDay(new Date());
function liveRun(){ const c = S.city, k = liveKey(c);
  if (!LIVE_EV[k]){ const s = store.get("liveEv-" + c.id, null); LIVE_EV[k] = s && s.k === k ? {at:s.at, list:s.list} : {}; }
  return LIVE_EV[k]; }
const liveSecs = r => Math.max(0, Math.floor((Date.now() - r.t0) / 1000));
const liveClock = n => `${Math.floor(n/60)}:${String(n%60).padStart(2,"0")}`;
// Den echten Fortschritt meldet der Server nicht. Der Balken folgt der üblichen Dauer und wird erst mit dem Ergebnis voll.
const livePct = n => Math.round(95 * (1 - Math.exp(-n / 40)));
const liveHint = n => n < 90 ? "Meist nach etwa 1 Minute fertig. Du kannst dich solange in der App umsehen." : "Dauert diesmal etwas länger, die Suche läuft noch.";
function liveBox(){
  const r = liveRun();
  if (r.busy){ const n = liveSecs(r); return `<div class="evlive" id="evLive"><div class="evlh"><span class="spin" aria-hidden="true"></span><b role="status">Suche läuft</b><span class="evlt">${liveClock(n)}</span></div>
    <div class="evbar" aria-hidden="true"><i style="width:${livePct(n)}%"></i></div><small>${liveHint(n)}</small></div>`; }
  const btn = t => `<button class="btn small primary" type="button" data-livesearch>${t}</button>`;
  if (r.err) return `<div class="evlive" id="evLive"><p role="status">${esc(r.err)}</p>${btn("Noch einmal suchen")}</div>`;
  if (r.at){ const day = isoDay(new Date()), n = r.list.length, n0 = r.list.filter(e => e.w.dates[0] === day).length;
    const old = Date.now() - r.at > (n ? 12 : 2) * 3600e3;
    return `<div class="evlive done" id="evLive"><p role="status"><b>✓ Suche abgeschlossen</b> um ${new Date(r.at).toLocaleTimeString("de-DE", {hour:"2-digit", minute:"2-digit"})} Uhr. ${n ? `Gefunden: ${n0} für heute${n > n0 ? `, ${n-n0} für die nächsten Tage` : ""}. Zeiten bitte über „Quelle“ prüfen.` : "Für diese Tage wurde nichts Zusätzliches gefunden."}</p>${old ? btn("Neu suchen") : ""}</div>`; }
  if (API.url === null) return "";
  return `<div class="evlive" id="evLive">${btn("🔎 Aktuelle Events suchen")}<small>Sucht im Netz nach Terminen für heute und die nächsten zwei Tage. Dauert etwa 1 Minute.</small></div>`;
}
window.HOOKS.liveEvBox = () => { const r = liveRun(); S.city.liveEvents = r.list || []; return liveBox(); };
window.HOOKS.liveEvCount = () => { const r = liveRun(); return r.busy ? `Suche läuft … ${liveClock(liveSecs(r))}` : ""; };
// Zugeklappt: solange nicht gesucht wurde, zeigt die Anzahl nur die festen Termine. Darum ein kurzer Hinweis (Pez, 2027-01-01).
window.HOOKS.liveEvHint = () => { const r = liveRun(); return r.busy || r.at || API.url === null ? "" : `<span class="evhint">🔎 Mehr aktuelle Events per Suche finden</span>`; };
function liveTick(){ const r = S.city && liveRun(); if (!r?.busy) return; const n = liveSecs(r), box = $("#evLive");
  const c = document.querySelector("#evSec .evcount"); if (c) c.textContent = window.HOOKS.liveEvCount();
  if (!box?.querySelector(".evbar")) return;
  box.querySelector(".evlt").textContent = liveClock(n); box.querySelector(".evbar i").style.width = livePct(n) + "%"; box.querySelector("small").textContent = liveHint(n); }
async function searchLiveEvents(){
  const city = S.city, r = liveRun(), key = liveKey(city), day = isoDay(new Date()); if (r.busy) return;
  const fixed = (city.events||[]).flatMap(e => [e.n, e.pid ? poiById(e.pid)?.n : ""]).filter(Boolean).map(x => normN(x).slice(0,10));
  r.busy = true; r.err = ""; r.t0 = Date.now();
  const box = $("#evLive"); if (box) box.outerHTML = liveBox(); document.querySelector("#evSec .evhint")?.remove();
  liveTick(); const timer = setInterval(liveTick, 1000);
  let j = null;
  try {
    const cityQ = [city.gq || city.name, city.region].filter(Boolean).join(", ");
    const alt = (city.alias||[]).filter(a => a && a!==city.name).slice(0,3).join(","), cc = / Malaysia$/.test(city.region||"") ? "MY" : (city.cc||"");
    // Notbremse, falls das Handy die Verbindung im Ruhezustand still verliert
    const ac = new AbortController(), stop = setTimeout(() => ac.abort(), 240e3);
    j = await apiGet(`/events?city=${encodeURIComponent(cityQ)}&from=${day}&days=3${alt?"&alt="+encodeURIComponent(alt):""}${cc?"&cc="+cc:""}`, {signal:ac.signal});
    clearTimeout(stop);
    if (j && !j.error){
      const list = (j.events||[]).filter(e => { const t = normN(e.title); return !fixed.some(f => f.length >= 6 && (t.includes(f) || f.includes(t.slice(0,10)))); });
      r.list = list.map(e => ({n:e.title, s:e.desc, place:e.place, t:/^\d{1,2}:\d{2}-\d{1,2}:\d{2}$/.test(e.time) ? e.time : "", lat:e.lat, lon:e.lon, url:e.url, w:{dates:[e.date]}, live:true, ok:false}));
      r.at = Date.now(); store.set("liveEv-" + city.id, {k:key, at:r.at, list:r.list});
    }
  } catch(e){ j = {error:"app"}; }
  clearInterval(timer); r.busy = false;
  if (!j || j.error) r.err = j?.error==="limit" ? "Die Event-Suche hat ihr Monatslimit erreicht. Ab dem nächsten Monat geht sie wieder." : j?.error==="busy" ? "Diese Stadt wird gerade schon auf einem anderen Handy gesucht. Versuch es in einer Minute noch einmal."
    : j?.error==="net" ? "Die Verbindung wurde unterbrochen. Versuch es noch einmal und lass die App dabei geöffnet." : `Die Event-Suche hat gerade nicht geklappt (${j?.error||"keine Antwort"}).`;
  const here = S.city === city && S.view === "home"; if (here) renderHome();
  if (!here || S.evOpen !== city.id) toast(r.err ? `Event-Suche für ${city.name} hat nicht geklappt` : `Events in ${city.name}: Suche fertig, ${r.list.length} gefunden`);
}
document.addEventListener("click", e => { if (e.target.closest?.("[data-livesearch]")) searchLiveEvents(); });
// Gemeinsame Gesehen-Liste: Freunde mit gleicher "group" im Freundes-Link teilen, was schon besucht ist
function seenGroup(){ return S.friend?.group || null; }
// Gruppen-Code (Audit B16, 2026-12-15): Ist eine Gruppe auf dem Server geschützt (GROUP_KEYS), braucht Schreiben den Code.
// Er kommt per Link (?k=…, wird sofort aus der Adresse entfernt) oder wird einmal abgefragt und bleibt auf dem Gerät.
const GK = {asked:false};
try { const u = new URL(location.href), k = (u.searchParams.get("k")||"").trim().toLowerCase();
  if (k){ store.set("gk-url", k); u.searchParams.delete("k"); history.replaceState(history.state, "", u.toString()); } } catch(e){}
function groupKey(){ const g = seenGroup(); return g ? (store.get("gk-"+g, "") || store.get("gk-url", "")) : ""; }
function groupPost(items){ const k = groupKey();
  return {method:"POST", headers:{"Content-Type":"application/json", ...(k ? {"X-Group-Key":k} : {})}, body:JSON.stringify({items})}; }
function groupKeyAsk(){ const g = seenGroup(); if (!g || GK.asked) return false; GK.asked = true;
  const v = (prompt(`Eure gemeinsamen Listen sind geschützt. Bitte gib den Gruppen-Code ein, den du von ${S.friend?.owner || "deinem Gastgeber"} bekommen hast:`) || "").trim().toLowerCase();
  if (!v) return false; store.set("gk-"+g, v); return true; }
// Gesehen-Liste mit „Gemeinsam unterwegs“ (2026-12-15): Jeder Eintrag weiß, für wen er gilt.
// Schlüssel "stadt:id" = gemeinsam (für alle in der Gruppe), "stadt:id@name" = nur für diese Person.
// S.done bleibt, was für MICH gilt (gemeinsam oder von mir); alle anderen Programmteile lesen weiter nur S.done.
// SEEN.raw hält alle Einträge {v, t}, auch die der anderen; beim Abgleich gewinnt der neuere Zeitstempel.
// Abhaken: gemeinsam → "stadt:id", allein → "stadt:id@ich". Haken entfernen löscht beides (gemeinsam und meins).
const meSlug = () => (S.friend?.name || "").toLowerCase().normalize("NFD").replace(/[^a-z0-9-]/g, "").slice(0, 20);
const SEEN = {raw: store.get("seenRaw", null), dirty: store.get("seenDirtyKeys", {}), busy:false};
if (!SEEN.raw){ const t = store.get("doneT", {}), d = store.get("done", {}); SEEN.raw = {};   // Umstieg: bisherige Häkchen gelten als gemeinsam
  for (const k of new Set([...Object.keys(t), ...Object.keys(d)])){ SEEN.raw[k] = {v: d[k] ? 1 : 0, t: t[k] || 1}; SEEN.dirty[k] = 1; }
  store.set("seenRaw", SEEN.raw); store.set("seenDirtyKeys", SEEN.dirty); }
SEEN.snap = JSON.stringify(S.done || {});
const seenTogether = () => !seenGroup() || !meSlug() || store.get("together", true);
function seenEffective(){ const me = meSlug(), out = {};
  for (const [k, e] of Object.entries(SEEN.raw)){ if (!e.v) continue; const i = k.indexOf("@");
    if (i < 0) out[k] = 1; else if (me && k.slice(i+1) === me) out[k.slice(0, i)] = 1; }
  return out; }
function seenByOthers(key){ const me = meSlug(), out = [];
  for (const [k, e] of Object.entries(SEEN.raw)){ const i = k.indexOf("@"); if (i < 0 || !e.v || k.slice(0, i) !== key) continue;
    const w = k.slice(i+1); if (w && w !== me) out.push(w.charAt(0).toUpperCase() + w.slice(1)); }
  return out; }
function seenApply(){ const eff = seenEffective(); if (JSON.stringify(eff) === JSON.stringify(S.done)) return false;
  for (const k of Object.keys(S.done)) delete S.done[k]; Object.assign(S.done, eff);
  SEEN.snap = JSON.stringify(S.done); baseStoreSet("done", S.done); return true; }
async function seenSync(push){
  const g = seenGroup(); if (!g || !(await apiUrl()) || SEEN.busy) return; SEEN.busy = true;
  try {
    const items = {}; if (push) for (const k of Object.keys(SEEN.dirty)) if (SEEN.raw[k]) items[k] = SEEN.raw[k];
    const j = await apiGet(`/seen/${encodeURIComponent(g)}`, push && Object.keys(items).length ? groupPost(items) : undefined);
    if (j?.error === "key"){ if (groupKeyAsk()) setTimeout(() => seenSync(true), 50); return; }
    if (j && j.items){
      // Nur was der Server bestätigt, gilt als übertragen (ein älterer Server verwirft Schlüssel mit @name)
      if (push){ for (const k of Object.keys(items)) if (j.items[k] && j.items[k].t >= items[k].t) delete SEEN.dirty[k]; baseStoreSet("seenDirtyKeys", SEEN.dirty); }
      let got = false;
      for (const [k, v] of Object.entries(j.items)) if (!SEEN.raw[k] || SEEN.raw[k].t < v.t){ SEEN.raw[k] = {v: v.v ? 1 : 0, t: v.t}; got = true; }
      baseStoreSet("seenRaw", SEEN.raw);
      if (seenApply()){ renderList(); if (S.tour) renderTour(); if (S.view==="home") renderHome(); }
      else if (got) renderList();   // „… war hier“ kann sich geändert haben
    }
  } finally { SEEN.busy = false; }
}
const baseStoreSet = store.set.bind(store);
store.set = function(k, v){ baseStoreSet(k, v);
  if (k !== "done") return;
  const old = JSON.parse(SEEN.snap || "{}"), now = Date.now(), me = meSlug(), tog = seenTogether(); let diff = false;
  const put = key => { SEEN.raw[key] = {v: SEEN.raw[key]?.v ?? 0, t: now}; SEEN.dirty[key] = 1; };
  for (const key of new Set([...Object.keys(old), ...Object.keys(v||{})])){ if (!!old[key] === !!v[key]) continue; diff = true;
    if (v[key]){ const rk = tog ? key : key + "@" + me; put(rk); SEEN.raw[rk].v = 1; }
    else { put(key); SEEN.raw[key].v = 0; if (me && SEEN.raw[key + "@" + me]){ put(key + "@" + me); SEEN.raw[key + "@" + me].v = 0; } } }
  SEEN.snap = JSON.stringify(v||{});
  if (diff){ baseStoreSet("seenRaw", SEEN.raw); baseStoreSet("seenDirtyKeys", SEEN.dirty); clearTimeout(SEEN.tm); SEEN.tm = setTimeout(() => seenSync(true), 800); }
};
document.addEventListener("visibilitychange", () => { if (!document.hidden) seenSync(Object.keys(SEEN.dirty).length > 0); });
setTimeout(() => seenSync(true), 2500);
{ const baseAF = applyFriend; applyFriend = function(){ baseAF(); seenApply(); renderList(); seenSync(true); }; }

// Schalter „Gemeinsam unterwegs“ und Hinweis „… war hier“ (nur mit Freundes-Gruppe sichtbar)
{ const st = document.createElement("style");
  st.textContent = `.togw{display:flex;align-items:center;gap:8px;font-size:.88rem;margin:10px 0 0;padding:8px 10px;border:1px solid var(--line);border-radius:12px;background:var(--surface)}
.togw input{width:18px;height:18px;accent-color:var(--teal);margin:0}
.togw small{color:var(--muted);margin-left:auto;text-align:right}
.washere{display:block;font-size:.8rem;font-weight:600;color:var(--teal);margin-top:2px}`;
  document.head.appendChild(st); }
function togHTML(){ const on = seenTogether();
  return `<label class="togw"><input type="checkbox" class="togInp" ${on?"checked":""}> <span>👥 Gemeinsam unterwegs</span><small>${on ? "Häkchen gelten für euch alle" : "Häkchen nur für dich"}</small></label>`; }
function togWire(root){ root.querySelectorAll(".togInp").forEach(i => i.onchange = () => { store.set("together", i.checked);
  document.querySelectorAll(".togw").forEach(w => { w.outerHTML = togHTML(); }); togWire(document);
  toast(i.checked ? "Gemeinsam unterwegs: Häkchen gelten für euch alle" : "Allein unterwegs: Häkchen gelten nur für dich"); }); }
{ const baseLR = HOOKS.listRendered;
  HOOKS.listRendered = box => { baseLR?.(box); if (!seenGroup() || !meSlug()) return;
    const row = $("#seenCount")?.closest(".row"); if (row && !$("#v-list .togw")){ row.insertAdjacentHTML("beforebegin", togHTML()); togWire($("#v-list")); }
    box.querySelectorAll(".itemrow[data-pid]").forEach(r => { const key = S.city.id + ":" + r.dataset.pid; if (S.done[key]) return;
      const w = seenByOthers(key); if (w.length) r.querySelector(".item .tx b")?.insertAdjacentHTML("afterend", `<span class="washere">${esc(w.join(" und "))} war hier</span>`); }); }; }
{ const baseOD = openDetail;
  openDetail = function(){ const r = baseOD.apply(this, arguments); const lab = $("#dDone")?.closest("label");
    if (lab && seenGroup() && meSlug() && S.detail){ const key = S.city.id + ":" + S.detail.id, w = seenByOthers(key);
      lab.insertAdjacentHTML("afterend", togHTML() + (w.length && !S.done[key] ? `<p class="note" style="margin:6px 0 0">${esc(w.join(" und "))} war schon hier. Hak den Ort ab, wenn du ihn auch gesehen hast.</p>` : ""));
      togWire($("#sheet")); }
    return r; }; }

/* ---------- 13. Kleine Karten groß machen (Vollbild-Knopf) ---------- */
{
  const st = document.createElement("style");
  st.textContent = `.fsbtn{position:absolute;left:10px;right:auto;bottom:auto;top:84px;transform:none;width:max-content;max-width:120px;white-space:nowrap;z-index:1001;height:36px;padding:0 12px;gap:6px;font:700 14px Inter,system-ui,sans-serif;border-radius:10px;border:2px solid rgba(0,0,0,.2);background:#fff;color:#333;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}
.mapbox:not(.mfull) > .fsbtn{display:none!important}
.mapbox .fsbtn svg{width:18px!important;height:18px!important;min-width:18px;flex:none;display:block}
.mapbox.mfull{position:fixed!important;inset:0!important;height:auto!important;width:auto!important;z-index:95!important;border-radius:0!important;border:0!important;margin:0!important;visibility:visible!important}
.mapbox.mfull .fsbtn{top:auto;bottom:calc(24px + env(safe-area-inset-bottom,0px));left:50%;right:auto;transform:translateX(-50%);width:max-content;max-width:none;padding:0 18px;height:44px;border-radius:999px;font:600 15px Inter,system-ui,sans-serif;gap:8px;box-shadow:0 4px 14px rgba(0,0,0,.25)}
.mapbox.mfull .leaflet-top{top:env(safe-area-inset-top,0px)}
body.mapfull{overflow:hidden}
.bigrow + #mapAll{margin-top:0}
body.mapfull nav.tabs,body.mapfull .player{display:none!important}`;
  document.head.appendChild(st);
  const ICO_BIG = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/></svg>Groß`;
  const setFull = (box, on) => {
    box.classList.toggle("mfull", on); document.body.classList.toggle("mapfull", !!document.querySelector(".mapbox.mfull"));
    const b = box.querySelector(":scope > .fsbtn"); if (b){ b.innerHTML = on ? "✕ Karte verkleinern" : ICO_BIG; b.setAttribute("aria-label", on ? "Karte verkleinern" : "Karte groß anzeigen"); }
    const lm = [typeof mapList!=="undefined" && mapList, typeof mapTour!=="undefined" && mapTour, typeof mapAll!=="undefined" && mapAll, PAUSE.map].find(m => m && m.map && m.map.getContainer && box.contains(m.map.getContainer()));
    [0, 80, 300, 700].forEach(t => setTimeout(() => { window.dispatchEvent(new Event("resize")); try { lm?.map.invalidateSize({pan:false}); } catch(e){} }, t));
  };
  const addBtns = () => document.querySelectorAll(".mapbox").forEach(box => {
    if (box.querySelector(":scope > .fsbtn")) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "fsbtn"; b.innerHTML = ICO_BIG; b.setAttribute("aria-label", "Karte groß anzeigen");
    ["click","pointerdown","touchstart","mousedown","dblclick"].forEach(ev => b.addEventListener(ev, e => e.stopPropagation()));
    b.addEventListener("click", e => { e.preventDefault(); setFull(box, !box.classList.contains("mfull")); });
    box.appendChild(b);
    // Zusätzlich ein gut sichtbarer Knopf über der Karte (Pause, Tour und Tab Karte)
    if ((box.id === "pzMap" || box.id === "mapTour" || box.id === "mapAll") && !box.previousElementSibling?.classList?.contains("bigrow")){
      const r = document.createElement("div"); r.className = "bigrow"; r.style.cssText = "display:flex;justify-content:flex-end;margin:4px 0 6px";
      r.innerHTML = `<button type="button" class="btn small">⤢ Karte groß</button>`; r.firstChild.onclick = () => setFull(box, true);
      box.insertAdjacentElement("beforebegin", r);
    }
  });
  new MutationObserver(() => addBtns()).observe(document.body, {childList:true, subtree:true});
  addBtns();
  // Beim Wechsel der Ansicht oder Schließen eines Blatts die große Karte wieder klein machen
  const baseShow = show; show = function(...a){ document.querySelectorAll(".mapbox.mfull").forEach(x => setFull(x, false)); return baseShow.apply(this, a); };
}


/* ---------- 14. Lieblingsorte (Herz), pro Gerät gespeichert, per Link teilbar ---------- */
const FAVSRC = {};
const favs = () => store.get("favs", {});
const favKeyP = p => `${S.city.id}|p${p.id}`;
const favKeyF = x => `${S.city.id}|${x.g?.gid ? "g"+x.g.gid : x.id}`;
const isFav = k => !!favs()[k];
function favSet(k, v){ const F = favs(); if (v) F[k] = v; else delete F[k]; store.set("favs", F); }
function favBtn(x){ const k = favKeyF(x); FAVSRC[k] = x; const on = isFav(k);
  return `<button type="button" class="favbtn${on?" on":""}" data-fav="${esc(k)}" aria-label="${on?"Aus Lieblingsorten entfernen":"Als Lieblingsort merken"}">${on?"♥":"♡"}</button>`; }
function favToggle(k){
  if (isFav(k)){ favSet(k, null); toast("Aus deinen Lieblingsorten entfernt"); }
  else if (k.split("|")[1].startsWith("p")){ const p = poiById(+k.split("|")[1].slice(1)); if (!p) return; favSet(k, {c:S.city.id, t:"p", id:p.id, n:p.n, lat:p.lat, lon:p.lon, at:Date.now()}); toast("♥ Als Lieblingsort gemerkt"); }
  else { const x = FAVSRC[k]; if (!x) return; const kind = x.kinds?.[0] || "lokal";
    favSet(k, {c:S.city.id, t:"f", n:x.n, lat:x.lat, lon:x.lon, kind, url:x.g?.url || "", pid:x.pid || null, at:Date.now()}); toast("♥ Als Lieblingsort gemerkt"); }
  document.querySelectorAll(`[data-fav="${CSS.escape(k)}"]`).forEach(b => { const on = isFav(k); b.classList.toggle("on", on); b.textContent = on ? "♥" : "♡"; });
  if (S.view === "home") renderHome();
  if (S.view === "map" && typeof renderMapAll === "function") renderMapAll();
}
document.addEventListener("click", e => { const b = e.target.closest("[data-fav]"); if (!b) return; e.preventDefault(); e.stopPropagation(); favToggle(b.dataset.fav); }, true);
{ const st = document.createElement("style");
  st.textContent = `.favbtn{background:none;border:0;padding:0 4px;margin-left:4px;font-size:1.15rem;line-height:1;color:#C8102E;cursor:pointer;vertical-align:-1px}
.bar .favbtn{font-size:1.5rem;padding:4px 8px}
.favlist .fv{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid var(--line)}
.favlist .fv .fi{width:32px;height:32px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;color:#fff;flex:none}
.favlist .fv .fb{flex:1;min-width:0}.favlist .fv .fb b{display:block}.favlist .fv .fb small{color:var(--muted)}
.favpin{display:flex;align-items:center;justify-content:center;width:22px;height:22px;border-radius:50%;background:#fff;color:#C8102E;font-size:15px;line-height:1;box-shadow:0 1px 4px rgba(0,0,0,.35)}`;
  document.head.appendChild(st); }
// Herz in der Detailseite eines Orts
{ const base = openDetail; openDetail = function(id, inTour){ const r = base.apply(this, arguments); const p = poiById(id), bar = $("#sheet .bar");
    if (p && bar && !bar.querySelector(".favbtn")){ const k = favKeyP(p), on = isFav(k);
      bar.querySelector(".sp")?.insertAdjacentHTML("afterend", `<button type="button" class="favbtn${on?" on":""}" data-fav="${esc(k)}" aria-label="Lieblingsort">${on?"♥":"♡"}</button>`); }
    return r; }; }
// Liste auf der Stadt-Startseite
const cityFavs = () => Object.entries(favs()).filter(([k,v]) => v.c === S.city.id).map(([k,v]) => ({k, ...v})).sort((a,b) => (b.at||0)-(a.at||0));
function favIcon(v){ return v.t==="p" ? {bg:`var(--c-${poiById(v.id)?.c||"kolonial"})`, i:"★"} : {bg:PKN[v.kind]?.c || "#888", i:PICON[v.kind] || "🍽️"}; }
{ const base = renderHome; renderHome = function(){ base.apply(this, arguments); const body = $("#homeBody"); if (!body || !S.city) return;
    const L = cityFavs(), ref = window.livePos?.() || S.start || {lat:S.city.center[0], lon:S.city.center[1]};
    const html = `<div class="homesec favsec"><div class="gsech"><h2 style="margin:0">♥ Deine Lieblingsorte</h2>${L.length?`<button class="btn small" type="button" id="favShare">Teilen</button>`:""}</div>
      ${L.length ? `<div class="favlist">${L.map(v => { const ic = favIcon(v); return `<div class="fv"><span class="fi" style="background:${ic.bg}">${ic.i}</span>
        <div class="fb"><b>${esc(v.n)}</b><small>${v.t==="p"?"Sehenswürdigkeit":esc(PKN[v.kind]?.n||"Lokal")} · ${fmtKm(dist(ref,v)*DETOUR)}</small></div>
        ${v.t==="p" ? `<button class="btn small" type="button" data-open="${v.id}">Ansehen</button>` : `<a class="btn small" href="${esc(v.url || gmSearch(v))}" target="_blank" rel="noopener">Google</a>`}
        <a class="btn small primary" href="${esc(navLink(v,"walk"))}" target="_blank" rel="noopener">Hin</a>
        <button type="button" class="favbtn on" data-fav="${esc(v.k)}" aria-label="Entfernen">♥</button></div>`; }).join("")}</div>
        <p class="note">Lieblingsorte erscheinen mit Herz auf der Karte und lassen sich unter „Tour planen“ als Ziel wählen.</p>`
      : `<p class="note" style="margin-top:6px">Tippe bei einem Ort oder Lokal auf ♡, dann erscheint er hier, auf der Karte und als mögliches Tour-Ziel.</p>`}</div>`;
    const anchor = body.querySelector(".aboutsec") || body.querySelector(".homesec");
    if (anchor) anchor.insertAdjacentHTML("beforebegin", html); else body.insertAdjacentHTML("beforeend", html);
    body.querySelectorAll(".favsec [data-open]").forEach(b => b.onclick = () => openDetail(+b.dataset.open));
    $("#favShare")?.addEventListener("click", favShare);
  }; }
// Herz-Markierungen auf der großen Karte
{ const base = renderMapAll; renderMapAll = function(){ base.apply(this, arguments);
    if (!mapAll?.map || !window.LEAF) return; mapAll.favL ??= LEAF.layerGroup().addTo(mapAll.map); mapAll.favL.clearLayers();
    cityFavs().forEach(v => LEAF.marker([v.lat, v.lon], {zIndexOffset:900, icon:LEAF.divIcon({className:"", iconSize:[22,22], iconAnchor:[-4,26], html:'<span class="favpin">♥</span>'})})
      .addTo(mapAll.favL).bindTooltip(esc(v.n), {className:"pinlabel"}).on("click", () => { if (v.t==="p") openDetail(v.id); else window.open(navLink(v,"walk"), "_blank"); }));
  }; }
// Lieblingsorte als Tour-Ziel
{ const baseF = fillEndSel, baseE = endFromSel;
  fillEndSel = function(){ baseF.apply(this, arguments); const sel = $("#endSel"); if (!sel) return; const L = cityFavs(); if (!L.length) return;
    const g = document.createElement("optgroup"); g.label = "♥ Lieblingsorte"; L.forEach(v => { const o = document.createElement("option"); o.value = "v" + v.k; o.textContent = v.n; g.appendChild(o); });
    sel.insertBefore(g, sel.querySelector("optgroup"));
    const R = S.ret; if (R && typeof R==="object" && R.fav) sel.value = "v" + R.fav; };
  endFromSel = function(v){ if (v && v.startsWith("v")){ const k = v.slice(1), f = favs()[k]; return f ? {lat:f.lat, lon:f.lon, label:f.n, id: f.t==="p" ? f.id : undefined, fav:k} : false; } return baseE.apply(this, arguments); }; }
// Teilen per Link: der Empfänger kann die Orte in seine eigene Liste übernehmen
async function favShare(){
  const L = cityFavs().map(v => { const o = {...v}; delete o.k; delete o.at; return [v.k, o]; });
  const url = APP_URL + "#fav-" + b64e(JSON.stringify({c:S.city.id, n:S.city.name, f:L}));
  const text = `Meine Lieblingsorte in ${S.city.name}`;
  try { if (navigator.share){ await navigator.share({title:text, url}); return; } } catch(e){ if (e.name === "AbortError") return; }
  try { await navigator.clipboard.writeText(url); toast("Link kopiert"); } catch(e){ prompt("Link zum Teilen:", url); }
}
function favImport(){
  const m = location.hash.match(/^#fav-(.+)$/); if (!m) return;
  let d; try { d = JSON.parse(b64d(m[1])); } catch(e){ return; }
  history.replaceState(null, "", location.pathname + location.search + (window.SG_WA || ""));
  const c = prepById(d.c); if (c && S.city?.id !== c.id) setCity(c); S.chosen = true; show("home");
  const F = favs(), neu = d.f.filter(([k]) => !F[k]);
  setTimeout(() => { toastUndo(`${d.f.length} Lieblingsorte in ${d.n} erhalten${neu.length<d.f.length?`, ${d.f.length-neu.length} hast du schon`:""}.`, () => {
      const G = favs(); neu.forEach(([k,v]) => G[k] = {...v, at:Date.now()}); store.set("favs", G); renderHome(); toast(`${neu.length} übernommen`); });
    const b = $("#toast button"); if (b) b.textContent = neu.length ? "Übernehmen" : "OK"; }, 400);
}
setTimeout(favImport, 0);

/* ---------- 15. Standort für die Städteübersicht (Sortierung nach Entfernung) ---------- */
window.GIFT = window.GIFT || {active:false, after:[]};
{ let tried = false;
  const citiesLoc = () => { if (tried || window.livePos?.()) return; if (window.GIFT?.active){ window.GIFT.after.push(citiesLoc); return; } tried = true;
    getPosition(10000).then(p => { S.here = p; if (S.view === "cities") renderCities(); }).catch(() => {}); };
  const baseShow = show; show = function(v){ const r = baseShow.apply(this, arguments); if (S.view === "cities") citiesLoc(); return r; };
  setTimeout(() => { if (S.view === "cities") citiesLoc(); }, 300);
}

{ const t = $("#lmToggle"); if (t && !$("#lmBig")){ const b = document.createElement("button"); b.id = "lmBig"; b.type = "button"; b.className = t.className; b.textContent = "Karte groß";
    const w = document.createElement("span"); w.className = "row"; w.style.gap = "6px"; t.insertAdjacentElement("beforebegin", w); w.append(b, t);
    b.onclick = () => { if (!S.listMap){ S.listMap = true; store.set("listMap", true); renderListMap(); } setTimeout(() => $("#mapList .fsbtn")?.click(), 60); }; } }


/* ---------- 16. Essen & Trinken: um deinen Standort laden und „Hier suchen“ auf der Karte ---------- */
// Alle 8 Sek.: über 250 m weiter = neu laden. Ab 50 m nur Liste und Karte neu ordnen (ohne Abfrage), aber nicht, während etwas offen ist.
setInterval(() => { try {
  if (S.view !== "list" || S.lmode === "sights" || S.lmode === "none" || document.hidden) return;
  if (!LF.loading || Date.now() - LF.t > 60000){ if (LF.loading) LF.key = ""; listFoodLoad(); }
  if (!LF.loading && LF.drawn && dist(foodCenter(), LF.drawn) > 0.05 && !document.querySelector("#mapList .leaflet-popup") && document.activeElement?.id !== "lfMin"){ listFoodRender(); listFoodDraw(); }
} catch(e){} }, 8000);
{ const base = renderListMap; renderListMap = function(){ base.apply(this, arguments);
    const m = mapList; if (!m?.map || m.hereHooked) return; m.hereHooked = true;
    const btn = document.createElement("button"); btn.type = "button"; btn.className = "herebtn"; btn.textContent = "🔍 Lokale hier suchen"; btn.hidden = true;
    btn.style.cssText = "position:absolute;left:50%;transform:translateX(-50%);top:10px;z-index:1001;border:0;border-radius:999px;padding:8px 14px;background:#fff;color:#0E6B66;font:700 14px Inter,system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.25);white-space:nowrap";
    ["click","pointerdown","touchstart","mousedown","dblclick"].forEach(ev => btn.addEventListener(ev, e => e.stopPropagation()));
    m.map.getContainer().parentElement.appendChild(btn);
    m.map.on("moveend", () => { const c = m.map.getCenter(); btn.hidden = S.lmode === "sights" || S.lmode === "none" || !LF.ref || dist({lat:c.lat, lon:c.lng}, LF.ref) < 0.35; });
    btn.onclick = () => { const c = m.map.getCenter(); LF.at = {lat:c.lat, lon:c.lng, city:S.city.id, t:Date.now(), me: window.livePos?.() || null}; btn.hidden = true; listFoodLoad(); };
    // Standort-Knopf: zurück zu den Lokalen rund um dich
    m.liveBtn?.addEventListener("click", () => { if (!LF.at) return; LF.at = null; listFoodLoad(); });
  }; }

/* ---------- 17. Dezente Suchanzeige für Essen & Trinken (kleine Pille über der Tab-Leiste) ---------- */
{ const st = document.createElement("style"); st.textContent = `
.spin{display:inline-block;width:.85em;height:.85em;vertical-align:-.1em;border:1.5px solid currentColor;border-right-color:transparent;border-radius:50%;animation:spin .8s linear infinite;opacity:.8}
@keyframes spin{to{transform:rotate(360deg)}}
.busy{position:fixed;left:50%;bottom:calc(var(--tabh) + 14px + env(safe-area-inset-bottom,0px));z-index:45;transform:translate(-50%,8px);opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;
  display:flex;align-items:center;gap:8px;max-width:86vw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:6px 13px 6px 11px;font-size:.8rem;font-weight:500;box-shadow:0 2px 10px rgba(0,0,0,.12)}
.busy.on{opacity:1;transform:translate(-50%,0)}
.busy .spin{color:var(--teal);opacity:1}
.busy .ic{color:var(--teal);font-weight:700}
.busy.err .ic{color:var(--warn)}
.empty.searching{color:var(--muted)}
.empty.searching .spin{color:var(--teal);margin-right:4px}
@media (prefers-reduced-motion: reduce){.spin{animation-duration:2.4s}}`; document.head.appendChild(st); }
const BUSY = {n:0};
const busyEl = () => { let b = $("#busy"); if (!b){ b = document.createElement("div"); b.id = "busy"; b.className = "busy"; b.setAttribute("role","status"); b.setAttribute("aria-live","polite"); document.body.appendChild(b); } return b; };
function busyWhat(groups){ const n = {food:"Restaurants", cafe:"Cafés", bar:"Bars"}, l = ["food","cafe","bar"].filter(g => groups.includes(g)).map(g => n[g]);
  return !l.length ? "Lokale" : l.length===1 ? l[0] : l.slice(0,-1).join(", ")+" & "+l[l.length-1]; }
// Zeigt die Pille erst nach kurzer Zeit, damit sie bei Antworten aus dem Zwischenspeicher nicht aufblitzt
function busyStart(groups){
  const id = ++BUSY.n; clearTimeout(BUSY.t);
  BUSY.t = setTimeout(() => { if (BUSY.n !== id) return; BUSY.shown = id; const b = busyEl(); b.className = "busy on";
    b.innerHTML = `<span class="spin"></span><span>Suche ${esc(busyWhat(groups))} in der Nähe …</span>`; }, 350);
  return id;
}
function busyEnd(id, res){
  if (BUSY.n !== id) return; clearTimeout(BUSY.t);
  if (BUSY.shown !== id && res !== "err" && res !== 0) return;  // ging schnell und hat Treffer: nichts anzeigen
  const b = busyEl(), err = res === "err";
  b.className = "busy on" + (err ? " err" : "");
  b.innerHTML = err ? `<span class="ic">!</span><span>Kartendaten gerade nicht erreichbar</span>`
    : res ? `<span class="ic">✓</span><span>${res} ${res===1?"Lokal":"Lokale"} gefunden</span>` : `<span class="ic">·</span><span>Keine Lokale in der Nähe gefunden</span>`;
  BUSY.t = setTimeout(() => { if (BUSY.n === id) b.className = "busy" + (err ? " err" : ""); }, err ? 4000 : 2200);
}
