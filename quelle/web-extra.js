/* ========== Website-Version: GPS, echte Karte, Wikipedia-Fotos, neue Städte ohne Konto ========== */
window.HOOKS = {};
const SITE_URL = location.origin + location.pathname;
const UA_NOTE = "Stadtgänger (private Reise-App)";
const geo = (o) => Object.entries(o).map(([k,v]) => k+"="+encodeURIComponent(v)).join("&");
async function getJSON(url, opt){ const r = await fetch(url, opt); if (!r.ok) throw new Error("HTTP "+r.status); return r.json(); }

/* ---- 1. GPS automatisch ---- */
let locTried = false;
function getPosition(timeout=8000){
  return new Promise((res, rej) => {
    if (!navigator.geolocation) return rej(new Error("nogeo"));
    navigator.geolocation.getCurrentPosition(p => res({lat:p.coords.latitude, lon:p.coords.longitude}), rej, {enableHighAccuracy:true, timeout, maximumAge:60000});
  });
}
async function ensureLocation(){
  if (S.start?.custom || locTried) return;
  locTried = true;
  try { const p = await getPosition(); S.here = p;
    // Nur als Start setzen, wenn du in der gewählten Stadt bist; sonst merkt sich die App den Standort für die Städteübersicht
    if (S.chosen && dist(p,{lat:S.city.center[0],lon:S.city.center[1]}) < 40) setCustomStart(p.lat, p.lon, "Mein Standort");
    if (S.view==="cities") renderCities(); } catch(e){}
}
// Vor dem Planen einmal den Standort holen (fragt beim ersten Mal nach Erlaubnis)
document.addEventListener("click", async e => {
  const t = e.target.closest("#btnPlan, [data-min]");
  if (!t || locTried || S.start?.custom) return;
  e.stopImmediatePropagation(); e.preventDefault();
  t.disabled = true; const old = t.innerHTML; if (t.id==="btnPlan") t.textContent = "Suche Standort …";
  await ensureLocation(); t.disabled = false; t.innerHTML = old; t.click();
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
  m.map.invalidateSize(); m.layer.clearLayers();
  const ll = p => [p.lat, p.lon]; const pts = [];
  const inTour = new Set((tour?.stops||[]).map(x=>x.p.id));
  pois.forEach(p => { if (inTour.has(p.id)) return;
    const mk = LEAF.marker(ll(p), {icon: pinIcon(`var(--c-${p.c})`, "", false), opacity: tour ? .55 : 1}).addTo(m.layer);
    mk.bindTooltip(esc(p.n), {direction:"right", offset:[8,0], permanent: !tour && p.r===3, className:"pinlabel"});
    mk.on("click", () => m.onTap?.(p.id)); });
  if (tour){
    const seq = [tour.start, ...tour.stops.map(x=>x.p)]; if (tour.ret) seq.push(tour.start);
    for (let i=1;i<seq.length;i++){ const lg = leg(seq[i-1], seq[i]);
      LEAF.polyline([ll(seq[i-1]), ll(seq[i])], {color: lg.mode==="ride" ? getComputedStyle(document.documentElement).getPropertyValue("--warn") : getComputedStyle(document.documentElement).getPropertyValue("--teal"), weight:5, opacity:.85, dashArray: lg.mode==="ride" ? "10 8" : null}).addTo(m.layer); }
    tour.stops.forEach((x,i) => { const done = S.done[S.city.id+":"+x.p.id];
      const mk = LEAF.marker(ll(x.p), {icon: pinIcon(done ? "var(--muted)" : `var(--c-${x.p.c})`, L_(i), true), zIndexOffset:500}).addTo(m.layer);
      mk.bindTooltip(esc(x.p.n), {direction:"right", offset:[14,0], permanent:true, className:"pinlabel"});
      mk.on("click", () => m.onTap?.(x.p.id)); pts.push(ll(x.p)); });
    pts.push(ll(tour.start));
  }
  if (S.start){ LEAF.marker(ll(S.start), {icon: pinIcon("var(--ink)", "A", true), zIndexOffset:600}).addTo(m.layer).bindTooltip(esc(S.start.label||"Start"), {direction:"right", offset:[14,0]}); }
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
  p:T.stops.map(x=>[x.p.n, +x.p.lat.toFixed(5), +x.p.lon.toFixed(5), x.p.c, x.p.m, x.p.q||"", x.p.wp||"", x.p.s||""]),
  s:[+T.start.lat.toFixed(5), +T.start.lon.toFixed(5), T.start.label||"Start"], ret:T.ret?1:0, t0:T.t0}));
HOOKS.loadHash = async (h) => {
  if (!h.startsWith("tw-")) return false;
  try {
    const x = JSON.parse(b64d(h.slice(3)));
    const pois = x.p.map((a,i)=>({id:i+1, n:a[0], lat:a[1], lon:a[2], c:a[3], m:a[4], q:a[5], wp:a[6], s:a[7], r:2}));
    const city = {id:"s-"+b64e(x.c.n).slice(0,12), name:x.c.n, region:x.c.r, center:x.c.ce, transport:x.c.tr, intro:"Geteilte Tour.", pois};
    setCity(city, true);
    const start = {lat:x.s[0], lon:x.s[1], label:x.s[2], custom:true}; S.start = start;
    rebuildFromOrder(start, pois.map(p=>p.id), !!x.ret, x.t0); $("#startTime").value = fmtClock(x.t0); fillStartSel(); renderTour(); show("tour"); toast("Geteilte Tour geladen");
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
  const android = /Android/.test(ua);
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
      setCustomStart(p.coords.latitude, p.coords.longitude, "Mein Standort"); toast("Standort übernommen"); },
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
    LIVE.maps.forEach(liveDraw); liveArrive();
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
function nextStop(){ const T=S.tour; if(!T) return null; const i = T.stops.findIndex(x=>!S.done[S.city.id+":"+x.p.id]); return i<0 ? null : {i, p:T.stops[i].p}; }
function liveBar(m){
  if (!m.bar) return; const n = nextStop();
  if (!LIVE.pos){
    if (!LIVE.status){ m.bar.hidden = true; return; }
    m.bar.hidden = false;
    m.bar.innerHTML = LIVE.status==="denied"
      ? `<span><b>Standort nicht freigegeben</b><br><small>Ohne Freigabe kann ich deine Position nicht zeigen.</small></span><button class="btn small" type="button">Hilfe</button>`
      : LIVE.status==="nofix" ? `<span><b>Kein GPS-Signal</b><br><small>Ich versuche es weiter …</small></span><button class="btn small" type="button">Neu</button>`
      : `<span><b>Suche deinen Standort …</b></span>`;
    const b = m.bar.querySelector("button");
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
  if (dist(LIVE.pos, n.p) < 0.04 && !LIVE.arrived[k]){ LIVE.arrived[k]=1; try{ navigator.vibrate?.(200); }catch(e){}
    if ($("#sheet").hidden){ toastUndo(`Du bist bei ${L_(n.i)}: ${n.p.n}`, () => openDetail(n.p.id, true)); const b=$("#toast button"); if (b) b.textContent="Öffnen"; } }
}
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
async function overpass(q){
  let last;
  for (const ep of OVERPASS){
    const ctl = new AbortController(), tm = setTimeout(()=>ctl.abort(), 12000);
    try { const r = await fetch(ep, {method:"POST", body:"data="+encodeURIComponent(q), headers:{"Content-Type":"application/x-www-form-urlencoded"}, signal:ctl.signal});
      clearTimeout(tm); if (!r.ok) throw new Error("HTTP "+r.status); return await r.json(); }
    catch(e){ clearTimeout(tm); last = e; }
  }
  throw last || new Error("overpass");
}
async function pauseFetch(c, R){
  const key = `${c.lat.toFixed(3)},${c.lon.toFixed(3)},${R}`;
  if (PAUSE.cache[key]) return PAUSE.cache[key];
  const st = store.get("pc-"+key, null); if (st && Date.now()-st.at < 7*864e5){ PAUSE.cache[key] = st.items; return st.items; }
  const a = `around:${R},${c.lat},${c.lon}`;
  const q = `[out:json][timeout:20];(nwr(${a})[amenity~"^(restaurant|cafe|fast_food|food_court|ice_cream|bar|pub|biergarten)$"][name];nwr(${a})[shop~"^(bakery|pastry|confectionery|chocolate|ice_cream|wine|coffee|tea)$"][name];nwr(${a})[amenity=marketplace][name];);out center tags 400;`;
  const j = await overpass(q);
  const items = j.elements.map(e => { const t = e.tags||{}, p = e.center || e; const kinds = pauseKinds(t); if (!kinds.length) return null;
    return {id:"o"+e.id, n:t["name:de"]||t["name:en"]||t.name, n2: t["name:en"] && t.name!==t["name:en"] ? t.name : "", lat:+p.lat, lon:+p.lon, kinds,
      cu:(t.cuisine||"").replace(/_/g," ").replace(/;/g,", "), oh:t.opening_hours||"", web:t.website||t["contact:website"]||"", veg:t["diet:vegetarian"]==="yes"||t["diet:vegetarian"]==="only"}; }).filter(Boolean);
  PAUSE.cache[key] = items; store.set("pc-"+key, {at:Date.now(), items}); return items;
}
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
function curatedFood(){
  const own = (S.city.food||[]).map(f => ({...f, id:"t"+f.n, tip:true}));
  const pois = S.city.prep ? S.city.pois.filter(p=>p.c==="essen").map(p => ({id:"p"+p.id, pid:p.id, n:p.n, lat:p.lat, lon:p.lon, kinds:p.fk||["street"], s:p.s, oh:"", tip:true})) : [];
  return [...pois, ...own];
}
function pauseRender(){
  const sh = $("#pauseSheet"); if (sh.hidden) return;
  const ctr = PAUSE.ctr, nx = PAUSE.mode==="way" ? PAUSE.next : null;
  const ref = PAUSE.ctr.c; const walk = km => Math.max(1, Math.round(km*DETOUR/WALK_KMH*60));
  let list = PAUSE.items.filter(x => x.kinds.some(k => PAUSE.cats.has(k)));
  list.forEach(x => { x.d = dist(ref, x); x.on = x.oh ? openNow(x.oh) : null; x.way = nx ? segDist(x, ref, nx.p) : null; });
  if (nx) list = list.filter(x => x.way < 0.15 && dist(x, nx.p) < dist(ref, nx.p) + 0.15);
  else list = list.filter(x => x.d*1000 <= PAUSE.r || (x.tip && x.d*1000 <= PAUSE.r*2));
  if (PAUSE.open) list = list.filter(x => x.on !== false);
  list.sort((a,b) => (b.tip?1:0)-(a.tip?1:0) || (b.on===true)-(a.on===true) || a.d-b.d);
  const tipsShown = list.filter(x=>x.tip).length; list = [...list.filter(x=>x.tip), ...list.filter(x=>!x.tip).slice(0, 60)];
  $("#pzCount").textContent = PAUSE.loading ? "Suche …" : list.length ? `${list.length} ${list.length===1?"Ort":"Orte"} ${nx ? "auf dem Weg zu "+nx.p.n : ctr.label}` : "";
  const box = $("#pzList");
  box.innerHTML = PAUSE.err && !PAUSE.items.length ? `<div class="empty">Die Kartendaten sind gerade nicht erreichbar. ${tipsShown?"":"Bitte gleich nochmal versuchen."}</div>`
    : list.length ? list.map(x => `<div class="pz" data-pz="${esc(x.id)}">
      <i style="background:${PKN[x.kinds.find(k=>PAUSE.cats.has(k))||x.kinds[0]].c}"></i>
      <div class="pzb"><b>${esc(x.n)}</b>${x.tip?' <span class="gemtag">Tipp</span>':""}
        <small>${x.kinds.map(k=>PKN[k].n).join(" · ")}${x.cu?" · "+esc(x.cu):""}${x.veg?" · vegetarisch":""}</small>
        ${x.s?`<small class="pzs">${esc(x.s)}</small>`:""}
        <small>${fmtKm(x.d*DETOUR)} · ca. ${walk(x.d)} Min. zu Fuß${x.on===true?' · <span class="ok">jetzt geöffnet</span>':x.on===false?' · <span class="no">jetzt geschlossen</span>':x.oh?"":" · Öffnungszeiten unbekannt"}</small>
        ${x.oh?`<small class="pzoh">${esc(x.oh)}</small>`:""}</div>
      <div class="pzl"><a class="btn small primary" href="${esc(navLink(x,"walk"))}" target="_blank" rel="noopener">Hin</a>${x.pid?`<button class="btn small" data-pid="${x.pid}" type="button">Infos</button>`:""}</div></div>`).join("")
    : PAUSE.loading ? "" : `<div class="empty">Nichts gefunden. Mehr Arten wählen oder den Umkreis vergrößern.</div>`;
  box.querySelectorAll("[data-pid]").forEach(b => b.onclick = () => { $("#pauseSheet").hidden = true; openDetail(+b.dataset.pid); });
  box.querySelectorAll(".pz").forEach(el => el.querySelector("b").onclick = () => { const x = list.find(y=>y.id===el.dataset.pz); if (x && PAUSE.map){ PAUSE.map.map.setView([x.lat,x.lon], 18); PAUSE.mk[x.id]?.openTooltip(); $("#pzMap").scrollIntoView({behavior:"smooth", block:"center"}); } });
  // Karte
  requestAnimationFrame(() => {
    if (!PAUSE.map) PAUSE.map = makeMap($("#pzMap"));
    const m = PAUSE.map; m.map.invalidateSize(); m.layer.clearLayers(); PAUSE.mk = {};
    const pts = [[ref.lat, ref.lon]];
    if (!ctr.me) LEAF.circleMarker([ref.lat, ref.lon], {radius:7, color:"#1E2A30", weight:2, fillColor:"#fff", fillOpacity:1}).addTo(m.layer).bindTooltip(esc(ctr.label.replace(/^bei /,"")));
    if (nx){ LEAF.polyline([[ref.lat,ref.lon],[nx.p.lat,nx.p.lon]], {color:"#0E6B66", weight:4, opacity:.6, dashArray:"6 8"}).addTo(m.layer); pts.push([nx.p.lat,nx.p.lon]); }
    else LEAF.circle([ref.lat, ref.lon], {radius:PAUSE.r, color:"#0E6B66", weight:1, fillOpacity:.04}).addTo(m.layer);
    list.forEach(x => { const col = PKN[x.kinds.find(k=>PAUSE.cats.has(k))||x.kinds[0]].c;
      const mk = LEAF.marker([x.lat,x.lon], {icon: LEAF.divIcon({className:"", iconSize:[x.tip?20:14,x.tip?20:14], iconAnchor:[x.tip?10:7,x.tip?10:7], html:`<span class="pin" style="background:${col};width:100%;height:100%;${x.tip?"box-shadow:0 0 0 3px #F6D77A":""}"></span>`})}).addTo(m.layer);
      mk.bindTooltip(esc(x.n), {direction:"right", offset:[8,0], className:"pinlabel"}); mk.on("click", () => { const el = document.querySelector(`[data-pz="${CSS.escape(x.id)}"]`); el?.scrollIntoView({behavior:"smooth", block:"center"}); el?.classList.add("hl"); setTimeout(()=>el?.classList.remove("hl"), 1500); });
      PAUSE.mk[x.id] = mk; pts.push([x.lat,x.lon]); });
    m.map.fitBounds(pts, {padding:[24,24], maxZoom:17});
  });
}
async function pauseLoad(){
  const ctr = PAUSE.ctr = pauseCenter(); PAUSE.next = (typeof nextStop==="function" && nextStop()) || null;
  if (PAUSE.mode==="way" && !PAUSE.next) PAUSE.mode = "near";
  const nx = PAUSE.mode==="way" ? PAUSE.next : null;
  let c = ctr.c, R = PAUSE.r;
  if (nx){ c = {lat:(ctr.c.lat+nx.p.lat)/2, lon:(ctr.c.lon+nx.p.lon)/2}; R = Math.min(3000, Math.round(dist(ctr.c, nx.p)*500 + 200)); }
  PAUSE.items = curatedFood(); PAUSE.loading = true; PAUSE.err = false; pauseRender();
  try { const osm = await pauseFetch(c, Math.max(R, 400));
    // OSM-Treffer mit gleichem Namen wie ein Tipp: Tipp bekommt die OSM-Position und Öffnungszeiten
    const tips = PAUSE.items, norm = s => (s||"").toLowerCase().replace(/[^a-z0-9]+/g,"");
    const rest = osm.filter(o => { const t = tips.find(t => dist(t,o) < 0.4 && (norm(o.n).includes(norm(t.n).slice(0,10)) || norm(t.n).includes(norm(o.n).slice(0,10))));
      if (t){ if (!t.pid){ t.lat=o.lat; t.lon=o.lon; } t.oh = t.oh || o.oh; return false; } return true; });
    PAUSE.items = [...tips, ...rest];
  } catch(e){ PAUSE.err = true; }
  PAUSE.loading = false; pauseRender();
}
function openPause(opts={}){
  if (!S.chosen) return;
  let sh = $("#pauseSheet");
  if (!sh){ sh = document.createElement("div"); sh.className = "sheet citysheet"; sh.id = "pauseSheet"; sh.hidden = true; document.body.appendChild(sh); }
  if (opts.only){ PAUSE.cats = new Set(opts.only); }
  if (opts.mode) PAUSE.mode = opts.mode;
  const hasNext = !!(typeof nextStop==="function" && nextStop());
  sh.innerHTML = `<div class="bar wrap"><button class="btn small" id="pzClose">Zurück</button><span class="sp"></span><span class="label">Pause machen</span></div><div class="wrap">
    <h2>Essen, Trinken, Pause</h2>
    <div class="seg" id="pzMode" style="margin:4px 0 10px"><button data-m="near" aria-pressed="${PAUSE.mode==="near"}">In der Nähe</button>${hasNext?`<button data-m="way" aria-pressed="${PAUSE.mode==="way"}">Auf dem Weg zum nächsten Stopp</button>`:""}</div>
    <div class="chips" id="pzCats" style="flex-wrap:wrap;overflow:visible;padding:0;margin:0">${PK.map(x=>`<button class="chip" type="button" data-k="${x.k}" style="--cc:${x.c}" aria-pressed="${PAUSE.cats.has(x.k)}"><i></i>${x.n}</button>`).join("")}</div>
    <div class="row" style="gap:8px;margin:10px 0;flex-wrap:wrap"><button class="btn small ghost" id="pzAll" type="button">Alle</button>
      <span id="pzRbox" class="seg" ${PAUSE.mode==="way"?"hidden":""}>${[300,500,1000].map(r=>`<button data-r="${r}" aria-pressed="${PAUSE.r===r}">${r<1000?r+" m":"1 km"}</button>`).join("")}</span>
      <label class="row" style="gap:6px;font-size:.88rem"><input type="checkbox" id="pzOpen" ${PAUSE.open?"checked":""}> <span>Nur jetzt geöffnet</span></label></div>
    <p class="note" id="pzCount" style="margin:0 0 8px"></p>
    <div class="mapbox" id="pzMap" style="height:min(36vh,280px)"></div>
    <div id="pzList" style="margin-top:12px"></div>
    <p class="note">Daten: OpenStreetMap-Mitwirkende. Öffnungszeiten sind nicht immer aktuell. „Tipp“ markiert von uns ausgewählte Orte.</p></div>`;
  sh.hidden = false; sh.scrollTop = 0; PAUSE.map = null; document.body.classList.add("sheet-open");
  if (typeof navPush==="function") navPush(false);
  $("#pzClose").onclick = () => (typeof navBack==="function" ? navBack() : (sh.hidden = true));
  $("#pzCats").onclick = e => { const b = e.target.closest("[data-k]"); if (!b) return; const k = b.dataset.k;
    PAUSE.cats.has(k) ? PAUSE.cats.delete(k) : PAUSE.cats.add(k); b.setAttribute("aria-pressed", PAUSE.cats.has(k)); store.set("pauseCats", [...PAUSE.cats]); pauseRender(); };
  $("#pzAll").onclick = () => { PAUSE.cats = new Set(PK.map(x=>x.k)); store.set("pauseCats", [...PAUSE.cats]); $("#pzCats").querySelectorAll("[data-k]").forEach(b=>b.setAttribute("aria-pressed", true)); pauseRender(); };
  $("#pzRbox").onclick = e => { const b = e.target.closest("[data-r]"); if (!b) return; PAUSE.r = +b.dataset.r; store.set("pauseR", PAUSE.r);
    $("#pzRbox").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", x===b)); pauseLoad(); };
  $("#pzMode").onclick = e => { const b = e.target.closest("[data-m]"); if (!b) return; PAUSE.mode = b.dataset.m;
    $("#pzMode").querySelectorAll("button").forEach(x=>x.setAttribute("aria-pressed", x===b)); $("#pzRbox").hidden = PAUSE.mode==="way"; pauseLoad(); };
  $("#pzOpen").onchange = e => { PAUSE.open = e.target.checked; store.set("pauseOpen", PAUSE.open); pauseRender(); };
  pauseLoad();
}
window.HOOKS.openPause = openPause;
// Einstiege: Knopf neben „Zurück“ in der Stopp-Ansicht, auf der Tour-Seite, auf der Karte und auf der Stadt-Startseite
document.addEventListener("click", e => { const b = e.target.closest("[data-pause]"); if (!b) return; e.preventDefault();
  const only = b.dataset.pause ? b.dataset.pause.split(",") : null; openPause(only ? {only, mode:"near"} : {}); });
$("#mapPause") && ($("#mapPause").hidden = false);
