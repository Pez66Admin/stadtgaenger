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
  try { const p = await getPosition(); setCustomStart(p.lat, p.lon, "Mein Standort"); } catch(e){}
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
async function wikiInfo(p){
  const key = "wiki-"+S.city.id+"-"+p.id; if (WIKI[key]) return WIKI[key];
  const cached = store.get(key, undefined); if (cached !== undefined){ WIKI[key] = Promise.resolve(cached); return WIKI[key]; }
  WIKI[key] = (async () => {
    let page = null;
    try {
      if (p.wp){ const [lang, ...t] = p.wp.split(":"); page = await wikiPage(lang, t.join(":")); }
      if (!page){
        // Suche auf Englisch (Google-Name) und Deutsch, Treffer muss in der Nähe liegen
        for (const [lang, q] of [["en", p.q||p.n], ["de", p.n]]){
          const d = await getJSON(`https://${lang}.wikipedia.org/w/api.php?`+geo({action:"query", format:"json", origin:"*", generator:"search", gsrsearch:q+" "+S.city.name, gsrlimit:6, prop:"coordinates", colimit:"max"}));
          const pages = Object.values(d.query?.pages||{}).sort((a,b)=>a.index-b.index);
          const hit = pages.find(x => x.coordinates && dist(p, {lat:x.coordinates[0].lat, lon:x.coordinates[0].lon}) < 1.2);
          if (hit){ page = await wikiPage(lang, hit.title); break; }
        }
      }
      if (page && page.lang!=="de" && page.de){ const de = await wikiPage("de", page.de); if (de){ de.img = de.img || page.img; page = de; } }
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
    const cr = document.createElement("a"); cr.href = info.url; cr.target="_blank"; cr.rel="noopener"; cr.className="credit"; cr.textContent = "Foto: Wikipedia"; ban.appendChild(cr); }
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
      items.push({n:nm, q:t.name, c:cat, lat, lon, m:min, score, typ, wp: t.wikipedia || (t["wikipedia:de"]?"de:"+t["wikipedia:de"]:""), sc:(cat==="aussicht")?1:0});
    }
    if (!items.length) throw new Error("Für diesen Ort habe ich in OpenStreetMap keine Sehenswürdigkeiten gefunden.");
    items.sort((a,b)=> b.score-a.score || dist({lat:center[0],lon:center[1]},a)-dist({lat:center[0],lon:center[1]},b));
    items = items.slice(0, 45);
    const pois = items.map((x,i) => ({id:i+1, n:x.n, q:x.q, c:x.c, lat:x.lat, lon:x.lon, m:x.m, r: x.score>=6?3 : x.score>=3?2 : 1, g: (x.score>=2 && x.score<5 && !x.wp && x.c!=="kolonial")?1:0, sc:x.sc, wp:x.wp, s: x.typ+". "+TYPE_PENDING, t:"", open: x.c==="essen"?"":""}));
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
  const hint = document.querySelector("#locBox > p"); if (hint) hint.textContent = "Dein Browser hat den Standort nicht freigegeben. Erlaube ihn in den iPhone-Einstellungen unter Datenschutz → Ortungsdienste → Safari-Websites. Oder füge Koordinaten ein:";
})();
