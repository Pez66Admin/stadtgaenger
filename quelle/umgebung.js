/* ---------- 22. Umgebung: eigener Tab mit Ausflügen rund um die Stadt (bis ca. 1,5 Std. Anfahrt) ----------
   Daten je fertiger Stadt in city.around = {max:90, trips:[…]}.
   Ausflug: {k, n, c:["alm",…], lat, lon, km, pt:{min, how:[["🚆","…"],…]} | null, car:{min, park}, d:1|2|3 (2–3 Std./Halbtag/Tag),
             rain?:1, m?:[offene Monate 1–12], sn?:"Saison-Hinweis", x:"Kurzinfo", l?:"Führung", vor?:["…"], q?:"Ziel für Google Maps",
             w?:[{s:"gr", l:"Tre Bicchieri", wn:"Wein", y:"2026", u:"…"}] (nur Weingüter), visit?:"Besuch/Verkostung", src:[["Name","URL"],…]}
   Anfahrt-Zeiten hat Claude bei der Stadtvorbereitung festgelegt (ca.-Werte ab Altstadt). Die Knöpfe öffnen Google Maps mit der aktuellen Verbindung.
   Texte werden vorab eingesprochen (Schlüssel <stadt>-rg-<k>-s und -l). Kosten im Betrieb: keine. */
{ const st = document.createElement("style"); st.textContent = `
#v-region h2.rgh{font-size:1.35rem;margin:14px 0 0}
.rgask{border:1px solid var(--teal);border-radius:16px;background:color-mix(in srgb,var(--teal) 10%,var(--surface));padding:14px;margin:12px 0 0}
.rgask b{display:block;font-size:1.02rem;margin-bottom:4px}
.rgask .two{display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-top:10px}
.rgask .two button{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:14px;padding:14px 8px;font:inherit;font-weight:600;display:flex;flex-direction:column;align-items:center;gap:4px}
.rgask .two button span{font-size:1.6rem}
.rgmode{display:flex;align-items:center;gap:8px;margin:12px 0 0;flex-wrap:wrap}
.rgmode .lb{font-size:.85rem;color:var(--muted)}
.rgmap{position:relative;height:330px;border-radius:14px;overflow:hidden;border:1px solid var(--line);margin:10px 0 0;isolation:isolate;z-index:0;background:var(--surface2)}
.rgmap .leaflet-container{position:absolute;inset:0}
.rgpin{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;border:2px solid #fff;color:#fff;font:700 10.5px/1 Inter,system-ui,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.35);box-sizing:border-box;background:var(--rc)}
.rgpin.w{border-radius:8px}
.rgcity{display:inline-block;background:var(--teal);color:var(--teal-ink);border-radius:999px;padding:3px 9px;font:700 11.5px Inter,system-ui,sans-serif;border:2px solid #fff;white-space:nowrap;box-shadow:0 1px 4px rgba(0,0,0,.3);transform:translate(-50%,-50%);position:absolute}
.rgbar{display:flex;gap:8px;align-items:center;margin:12px 0 0}
.rgbar .sum{flex:1;min-width:0;font-size:.85rem;color:var(--muted);line-height:1.35}
.rgbar .sum b{color:var(--ink)}
.rglist{margin-top:6px}
.rglist .sub{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:16px 0 2px}
.rgrow{display:flex;gap:11px;align-items:flex-start;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;padding:11px 0;cursor:pointer}
.rgrow .ic{width:42px;height:42px;border-radius:12px;display:grid;place-items:center;font-size:1.25rem;flex:none;background:color-mix(in srgb,var(--rc) 18%,transparent)}
.rgrow .tx{flex:1;min-width:0}
.rgrow .tx b{display:block;font-size:.98rem;line-height:1.3}
.rgrow .mt{display:flex;flex-wrap:wrap;gap:4px 10px;font-size:.8rem;color:var(--muted);margin-top:3px}
.rgrow .mt .on{color:var(--ink);font-weight:600}
.rgrow .mt .cl{color:var(--warn)}
.rgrow .bd{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}
.rgrow .pl{width:32px;height:32px;border-radius:50%;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;flex:none;background:var(--surface);color:var(--ink);font-size:.72rem;margin-top:5px}
.rgnone{padding:16px 0;color:var(--muted);font-size:.9rem}
.wbdg{display:inline-flex;align-items:center;gap:4px;font-size:.72rem;font-weight:600;padding:2px 7px;border-radius:6px;border:1px solid color-mix(in srgb,var(--gc) 60%,transparent);color:var(--gc);background:color-mix(in srgb,var(--gc) 10%,transparent);white-space:nowrap}
@media (prefers-color-scheme: dark){ .wbdg{color:color-mix(in srgb,var(--gc) 55%,#fff)} }
.rgchips{display:flex;flex-wrap:wrap;gap:6px}
.rgchips button{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:7px 12px;font:inherit;font-size:.86rem}
.rgchips button[aria-pressed="true"]{background:var(--teal);border-color:var(--teal);color:var(--teal-ink);font-weight:600}
#rgSheet .ah{display:flex;align-items:center;gap:10px;margin:2px 0 6px}
#rgSheet .ah .ic{font-size:1.5rem}
#rgSheet .ah h3{flex:1;font-size:1.25rem;margin:0;line-height:1.2}
#rgSheet .tags{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:0 0 10px}
#rgSheet .tags span{font-size:.75rem;padding:3px 8px;border-radius:6px;background:var(--surface2);color:var(--muted)}
#rgSheet .prose p{margin:10px 0 0;line-height:1.55}
#rgSheet .lbl{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:18px 0 6px}
#rgSheet .way{border:1px solid var(--line);border-radius:14px;background:var(--bg);padding:10px 12px;margin:8px 0 0}
#rgSheet .way.on{border-color:var(--teal)}
#rgSheet .way .wh{display:flex;justify-content:space-between;align-items:baseline;gap:8px}
#rgSheet .way .wh b{font-size:.95rem}
#rgSheet .way .wh span{font-size:.78rem;color:var(--muted);text-align:right}
#rgSheet .step{display:flex;gap:8px;font-size:.88rem;margin:6px 0 0;line-height:1.4}
#rgSheet .step i{font-style:normal;width:22px;text-align:center;flex:none}
#rgSheet .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
#rgSheet .season{border-radius:12px;padding:9px 11px;font-size:.88rem;line-height:1.45;margin:10px 0 0;background:color-mix(in srgb,var(--saffron) 14%,var(--surface));border:1px solid color-mix(in srgb,var(--saffron) 45%,transparent)}
#rgSheet .season.cl{background:color-mix(in srgb,var(--warn) 12%,var(--surface));border-color:color-mix(in srgb,var(--warn) 45%,transparent)}
#rgSheet ul.vor{margin:4px 0 0;padding-left:20px}#rgSheet ul.vor li{margin:3px 0;line-height:1.45}
#rgSheet .wl{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--line);font-size:.88rem;line-height:1.4}
#rgSheet .wl:last-child{border-bottom:0}
#rgSheet .wl a{color:var(--teal);font-size:.8rem;white-space:nowrap}
#rgSheet .src a{color:var(--teal)}
#rgSheet .src{font-size:.8rem;color:var(--muted);line-height:1.6}`; document.head.appendChild(st); }

const RGCATS = {
  alm:    {n:"Wandern & Almen",        i:"⛰️", c:"#2E8B57"},
  bahn:   {n:"Bergbahnen & Aussicht",  i:"🚡", c:"#0E7C86"},
  see:    {n:"Seen",                   i:"🏞️", c:"#2F7FB0"},
  burg:   {n:"Burgen & Schlösser",     i:"🏰", c:"#6B5BA8"},
  wein:   {n:"Weingüter & Weinstraße", i:"🍷", c:"#A3324F"},
  dorf:   {n:"Dörfer & Städtchen",     i:"🏘️", c:"#C27C0E"},
  therme: {n:"Thermen & Wellness",     i:"♨️", c:"#C0563A"},
  natur:  {n:"Naturwunder",            i:"🌋", c:"#7A6A2F"},
  feste:  {n:"Märkte & Feste",         i:"🎄", c:"#B23A3A"},
  kloster:{n:"Klöster & Kirchen",      i:"⛪", c:"#8A6D3B"},
  bier:   {n:"Brauereien & Bräustüberl", i:"🍺", c:"#C98A0B"},
  strand: {n:"Strände",                i:"🏖️", c:"#1E9AA8"},
  insel:  {n:"Inseln",                 i:"⛴️", c:"#3E6FC4"},
  rum:    {n:"Rum",                    i:"🥃", c:"#A65A1E"}
};
// Andere Orte, andere Verkehrsmittel: city.around.pt = {i:"⛴️", n:"Taxi & Fähre", mit:"mit Taxi & Fähre", gm:"driving", btn:"Weg in Google Maps", foot:"…"} ersetzt „Bus & Bahn“,
// around.from ersetzt „der Altstadt“, around.catN = {alm:"…"} die Namen einzelner Arten (catI die Symbole), around.kmL = 1 heißt: km sind Luftlinie. Ein Ausflug ohne car ist nicht mit dem Auto erreichbar (Inseln).
const rgPT = () => Object.assign({i:"🚌", n:"Bus & Bahn", mit:"mit Bus & Bahn", gm:"transit", btn:"Verbindung in Google Maps", foot:"Die Verbindung öffnet Google Maps mit dem aktuellen Fahrplan."}, RG()?.pt || {});
const rgFrom = () => RG()?.from || "der Altstadt";
const rgCI = k => RG()?.catI?.[k] || RGCATS[k].i;
const rgCN = k => RG()?.catN?.[k] || RGCATS[k].n;
const rgKm = t => t.km + " km" + (RG()?.kmL ? " Luftlinie" : "");
// Weinführer für Weingüter (Abzeichen wie bei den Restaurant-Führern)
const WSRC = {
  gr:  {n:"Gambero Rosso", c:"#9A7410", d:"Vini d’Italia, „Tre Bicchieri“ = höchste Auszeichnung für einen Wein"},
  fal: {n:"Falstaff",      c:"#8C1D40", d:"Falstaff Weinguide Italien, Punkte für Weine (bis 100)"},
  vin: {n:"Vinum",         c:"#2F5F8A", d:"Vinum Weinguide, Punkte für Weine (bis 100)"},
  hen: {n:"Henris",        c:"#3F7A3A", d:"Henris, Weinführer nur für Südtirol, Punkte (bis 100) und Jahrespreise"},
  dw:  {n:"Doctor Wine",   c:"#6A4C93", d:"Guida Essenziale ai Vini d’Italia (Daniele Cernilli)"},
  bib: {n:"Bibenda",       c:"#7A5A2A", d:"Guida Bibenda, „I 10 migliori vini d’Italia“"},
  ebs: {n:"European Beer Star", c:"#B07A0A", d:"Internationaler Bierwettbewerb (Private Brauereien Bayern), Gold, Silber oder Bronze je Bierstil"}
};
// Beschriftung der „Weingut“-Gruppe je Stadt (z. B. Brauereien in Bayern): city.around.wl überschreibt einzelne Texte
const rgWL = () => Object.assign({n:"Weingüter", sub:"🍷 Weingüter mit Verkostung", rated:"🍷 Nur Weingüter mit Bewertung", sum:"nur bewertete Weingüter", lbl:"Bewertungen der Weinführer"}, RG()?.wl || {});
const WORDER = Object.keys(WSRC);
const RGD = {1:"2–3 Std.", 2:"Halbtag", 3:"Ganzer Tag"};
const RGF = {cats: new Set(store.get("rgCats", Object.keys(RGCATS))), max: store.get("rgMax", 90), d: store.get("rgD", 0), open: store.get("rgOpen", false), rain: store.get("rgRain", false), rated: store.get("rgRated", false)};
const MON = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
const RG = () => S.city?.around || null;
const rgTrips = () => RG()?.trips || [];
const rgByK = k => rgTrips().find(t => t.k===k);
const rgMode = () => store.get("rgMode", null) || "pt";  // "pt" (Bus & Bahn, Standard) oder "car" (eigenes Auto); Umschalten im ⚙-Filter
const rgKey = (t, suf) => S.city.id + "-rg-" + t.k + suf;
const rgCat = t => ({...(RGCATS[t.c[0]] || RGCATS.dorf), i:rgCI(RGCATS[t.c[0]] ? t.c[0] : "dorf")});
const rgMin = (t, m) => m==="car" ? t.car?.min : t.pt?.min;
const rgNow = () => new Date().getMonth()+1;
const rgOpenNow = t => !t.m || t.m.includes(rgNow());
const fmtMin = m => m==null ? "–" : m < 60 ? m + " Min." : Math.floor(m/60) + ":" + String(m%60).padStart(2,"0") + " Std.";
const rgIsWine = t => !!t.w || !!t.visit;
function rgPass(t, m){
  if (!t.c.some(c => RGF.cats.has(c))) return false;
  const mn = rgMin(t, m); if (mn==null || mn > RGF.max) return false;
  if (RGF.d && t.d !== RGF.d) return false;
  if (RGF.open && !rgOpenNow(t)) return false;
  if (RGF.rain && !t.rain) return false;
  if (RGF.rated && rgIsWine(t) && !(t.w||[]).length) return false;
  return true; }
function wBadges(t, short){
  let w = (t.w||[]).slice().sort((a,b) => WORDER.indexOf(a.s) - WORDER.indexOf(b.s));
  if (short && rgWL().one) w = w.filter((g, i) => w.findIndex(x => x.s===g.s) === i);  // Liste: je Wettbewerb nur die erste (beste) Auszeichnung, wenn die Stadt wl.one setzt
  return w.map(g => { const s = WSRC[g.s]; return `<span class="wbdg" style="--gc:${s.c}">${g.s==="gr"&&/Tre Bicchieri/.test(g.l)?"🍷🍷🍷 ":""}${esc(s.n)}${g.l && !(short && g.s==="gr") ? " · "+esc(g.l) : ""}</span>`; }).join("");
}
function playTrip(k, long){ const t = rgByK(k); if (!t) return;
  const txt = long ? t.l : t.x, key = rgKey(t, long ? "-l" : "-s"), title = t.n + (long ? " · Führung" : "");
  if (!txt) return;
  if (audioOk(key, txt)) playAudio([{key, title, text:txt}], title); else speak([{title, text:(long ? "" : t.n + ". ") + txt}], title); }

/* ---- Tab-Leiste: fünfter Knopf „Umgebung“, nur bei Städten mit Umgebung ---- */
(function(){
  const nav = $("nav.tabs .in"); if (!nav || $('nav.tabs button[data-v="region"]')) return;
  const b = document.createElement("button"); b.dataset.v = "region";
  b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"><path d="M2.5 19l6-10 4 6 2.5-3.5 6.5 7.5z"/><circle cx="17" cy="6" r="2"/></svg>Umgebung`;
  b.onclick = () => { S.pickMode = false; if (!S.chosen){ show("cities"); toast("Bitte zuerst eine Stadt wählen"); return; } show("region"); };
  nav.appendChild(b);
  const sec = document.createElement("section"); sec.className = "view"; sec.id = "v-region";
  sec.innerHTML = `<div class="wrap" id="rgBody"></div>`; $("main").appendChild(sec);
})();
function rgTabSync(){ const has = !!(S.chosen && rgTrips().length), b = $('nav.tabs button[data-v="region"]'); if (!b) return;
  b.hidden = !has; $("nav.tabs .in").classList.toggle("five", has); }

/* ---- Seite „Umgebung“ ---- */
let rgMapObj = null;
function renderRegion(){
  const body = $("#rgBody"); if (!body) return; const R = RG();
  if (!R){ body.innerHTML = `<h2 class="rgh">Umgebung</h2><p class="note">Für ${esc(S.city?.name||"diese Stadt")} ist die Umgebung noch nicht vorbereitet.</p>`; return; }
  const m = rgMode(), T = rgTrips(), n = T.filter(t => !rgIsWine(t)).length, nw = T.filter(rgIsWine).length;
  body.innerHTML = `<h2 class="rgh">Rund um ${esc(S.city.name)}</h2>
    <p class="note" style="margin:6px 0 0">${n} Ausflüge${nw ? ` und ${nw} ${rgWL().n}` : ""} bis ca. ${fmtMin(R.max||90)} Anfahrt. Die Zahl auf der Karte ist die Fahrzeit in Minuten ab ${esc(rgFrom())}.</p>
    <div class="bigrow" style="display:flex;justify-content:flex-end;margin:10px 0 -4px"><button type="button" class="btn small" id="rgBig">⤢ Karte groß</button></div>
    <div class="rgmap mapbox" id="rgMap"></div>
    <div class="rgbar"><button class="btn fbtn" type="button" id="rgFilt"><svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16 M7 12h10 M10 18h4"/></svg>Filter</button><span class="sum" id="rgSum"></span></div>
    <div class="rglist" id="rgList"></div>
    <p class="note" style="margin-top:14px">Fahrzeiten sind ca.-Werte ab ${esc(rgFrom())}. ${m==="car" ? "Die Route öffnet Google Maps mit der aktuellen Verkehrslage." : rgPT().foot + " " + (R.ptNote ?? "Mit dem Südtirol Guest Pass (gibt es bei vielen Unterkünften) fährst du mit Bus und Bahn gratis.")}</p>`;
  body.querySelectorAll("[data-rgm]").forEach(b => b.onclick = () => { store.set("rgMode", b.dataset.rgm); renderRegion(); });
  body.querySelector("#rgSeg")?.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; store.set("rgMode", b.dataset.v); renderRegion(); });
  body.querySelector("#rgBig").onclick = () => body.querySelector("#rgMap > .fsbtn")?.click();
  body.querySelector("#rgFilt").onclick = rgFilterOpen;
  body.querySelector("#rgSum").onclick = rgFilterOpen;
  rgListRender(); rgMapDraw();
}
function rgListRender(){
  const m = rgMode() || "pt", list = $("#rgList"); if (!list) return;
  const T = rgTrips().filter(t => rgPass(t, m)).sort((a,b) => rgMin(a,m) - rgMin(b,m));
  const trips = T.filter(t => !rgIsWine(t) && rgOpenNow(t)), wines = T.filter(rgIsWine), shut = T.filter(t => !rgIsWine(t) && !rgOpenNow(t));
  const row = t => { const c = rgCat(t), o = rgOpenNow(t), pm = t.pt?.min, cm = t.car?.min;
    return `<button class="rgrow" type="button" data-rg="${t.k}" style="--rc:${c.c}"><span class="ic">${c.i}</span><span class="tx"><b>${esc(t.n)}</b>
      <span class="mt"><span class="${m==="pt"?"on":""}">${rgPT().i} ${pm!=null ? fmtMin(pm) : "kaum"}</span><span class="${m==="car"?"on":""}">🚗 ${t.car ? fmtMin(cm) : "kein Weg"}</span><span>⏱ ${RGD[t.d]}</span>${o ? "" : `<span class="cl">jetzt geschlossen</span>`}</span>
      ${t.w?.length ? `<span class="bd">${wBadges(t, true)}</span>` : ""}</span>${t.x ? `<span class="pl" role="button" data-rgplay="${t.k}" aria-label="${esc(t.n)} anhören">▶</span>` : ""}</button>`; };
  list.innerHTML = (trips.length ? trips.map(row).join("") : "") +
    (wines.length ? `<div class="sub">${rgWL().sub}</div>` + wines.map(row).join("") : "") +
    (shut.length ? `<div class="sub">Gerade keine Saison (${MON[rgNow()-1]})</div>` + shut.map(row).join("") : "") +
    (!T.length ? `<div class="rgnone">Mit diesem Filter passt kein Ausflug. Tipp auf „Filter“ und erweitere die Auswahl.</div>` : "");
  list.querySelectorAll("[data-rgplay]").forEach(b => b.onclick = e => { e.stopPropagation(); playTrip(b.dataset.rgplay); });
  list.querySelectorAll("[data-rg]").forEach(b => b.onclick = () => rgOpen(b.dataset.rg));
  // Zusammenfassung
  const cs = Object.keys(RGCATS).filter(k => rgTrips().some(t => t.c.includes(k))), on = cs.filter(k => RGF.cats.has(k));
  const parts = [on.length===cs.length ? "Alle Arten" : on.length ? on.map(rgCI).join(" ") : "keine Art",
    (m==="car" ? "🚗 " : rgPT().i + " ") + "bis " + fmtMin(RGF.max), RGF.d ? RGD[RGF.d] : "", RGF.open ? "jetzt offen" : "", RGF.rain ? "bei Regen" : "", RGF.rated ? rgWL().sum : ""].filter(Boolean);
  const sum = $("#rgSum"); if (sum) sum.innerHTML = `<b>${T.length} passen</b> · ${esc(parts.join(" · "))}`;
  rgMapDraw();
}
function rgMapDraw(){
  const el = $("#rgMap"); if (!el) return;
  if (rgMapObj){ try{ rgMapObj.remove(); }catch(e){} rgMapObj = null; }
  const map = typeof arMakeMap==="function" ? arMakeMap(el, {drag:true}) : null; if (!map){ el.hidden = true; return; } rgMapObj = map;
  const m = rgMode() || "pt", T = rgTrips().filter(t => rgPass(t, m)), cc = S.city.center;
  [10,20,30].forEach(r => LEAF.circle(cc, {radius:r*1000, color:"#47B3AA", weight:1, opacity:.55, dashArray:"3 5", fill:false, interactive:false}).addTo(map));
  LEAF.marker(cc, {interactive:false, icon:LEAF.divIcon({className:"", iconSize:[0,0], html:`<span class="rgcity">${esc(S.city.name)}</span>`})}).addTo(map);
  T.forEach(t => { const c = rgCat(t), mn = rgMin(t, m);
    LEAF.marker([t.lat, t.lon], {icon:LEAF.divIcon({className:"", iconSize:[26,26], iconAnchor:[13,13], html:`<span class="rgpin${rgIsWine(t)?" w":""}" style="--rc:${c.c}">${mn ?? "–"}</span>`})})
      .bindTooltip(t.n, {direction:"top", offset:[0,-12], className:"pinlabel"}).on("click", () => rgOpen(t.k)).addTo(map); });
  setTimeout(() => { if (rgMapObj !== map || !el.isConnected) return; map.invalidateSize();
    const near = T.filter(t => t.km <= 40), pts = [cc, ...(near.length ? near : T).map(t => [t.lat, t.lon])]; map.fitBounds(LEAF.latLngBounds(pts.length > 1 ? pts : [cc, [cc[0]+.25, cc[1]+.25], [cc[0]-.25, cc[1]-.25]]), {padding:[22,22], maxZoom:12}); }, 30);
}

/* ---- Filter-Blatt ---- */
function rgFilterOpen(){
  const sh = tSheet("rgFS", "Ausflüge filtern"), body = sh.querySelector(".tbody");
  if (!sh.dataset.bound){ sh.dataset.bound = 1;
    body.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation();
      if (b.dataset.rc){ const k = b.dataset.rc; RGF.cats.has(k) ? RGF.cats.delete(k) : RGF.cats.add(k); }
      if (b.dataset.rcall){ const cs = Object.keys(RGCATS); RGF.cats = b.dataset.rcall==="1" ? new Set(cs) : new Set(); }
      if (b.dataset.rmax) RGF.max = +b.dataset.rmax;
      if (b.dataset.rd != null) RGF.d = +b.dataset.rd;
      if (b.dataset.rt){ RGF[b.dataset.rt] = !RGF[b.dataset.rt]; }
      if (b.dataset.rm){ store.set("rgMode", b.dataset.rm); }
      store.set("rgCats", [...RGF.cats]); store.set("rgMax", RGF.max); store.set("rgD", RGF.d); store.set("rgOpen", RGF.open); store.set("rgRain", RGF.rain); store.set("rgRated", RGF.rated);
      rgFilterFill(); if (b.dataset.rm) renderRegion(); else rgListRender(); });
    sh.addEventListener("click", e => { if (e.target.classList.contains("dim") || e.target.closest(".done")) sh.hidden = true; }); }
  rgFilterFill(); tOpen("rgFS");
}
function rgFilterFill(){
  const body = $("#rgFS .tbody"); if (!body) return; const m = rgMode() || "pt";
  const cs = Object.keys(RGCATS).filter(k => rgTrips().some(t => t.c.includes(k)));
  const ch = (attr, v, on, label) => `<button type="button" data-${attr}="${v}" aria-pressed="${on}">${label}</button>`;
  body.innerHTML = `<div class="gh">Was? <span><button type="button" data-rcall="1">Alle</button> <button type="button" data-rcall="0">Keine</button></span></div>
    <div class="fgrid">${cs.map(k => { const c = RGCATS[k], n = rgTrips().filter(t => t.c.includes(k)).length;
      return `<button class="ftile" type="button" data-rc="${k}" style="--cc:${c.c}" aria-pressed="${RGF.cats.has(k)}"><span class="e">${rgCI(k)}</span>${esc(rgCN(k))}<small>${n}</small></button>`; }).join("")}</div>
    <div class="gh">Unterwegs mit</div><div class="rgchips">${ch("rm","pt",m==="pt",rgPT().i + " " + rgPT().n)}${ch("rm","car",m==="car","🚗 Eigenes Auto")}</div>
    <div class="gh">Höchstens so weit <span>${m==="car" ? "mit dem Auto" : rgPT().mit}</span></div><div class="rgchips">${[30,60,90].map(v => ch("rmax", v, RGF.max===v, v===90 ? "1,5 Std." : v===60 ? "1 Std." : "30 Min.")).join("")}</div>
    <div class="gh">Wie lange?</div><div class="rgchips">${ch("rd",0,!RGF.d,"Egal")}${[1,2,3].map(v => ch("rd", v, RGF.d===v, RGD[v])).join("")}</div>
    <div class="gh">Außerdem</div><div class="rgchips">${ch("rt","open",RGF.open,"✓ Jetzt offen (" + MON[rgNow()-1] + ")")}${ch("rt","rain",RGF.rain,"🌧 Auch bei Regen")}${rgTrips().some(rgIsWine) ? ch("rt","rated",RGF.rated,rgWL().rated) : ""}</div>
    <p class="note" style="margin:12px 0 0">${rgTrips().filter(t => rgPass(t, m)).length} von ${rgTrips().length} passen.</p>`;
}

/* ---- Ausflug-Blatt ---- */
function rgGm(t, mode){ const d = t.q ? encodeURIComponent(t.q) : t.lat + "," + t.lon;
  return `https://www.google.com/maps/dir/?api=1&destination=${d}&travelmode=${mode==="car" ? "driving" : rgPT().gm}`; }
function rgOpen(k){
  const t = rgByK(k); if (!t) return; const c = rgCat(t), m = rgMode() || "pt";
  let fs = $("#rgSheet");
  if (!fs){ fs = document.createElement("div"); fs.id = "rgSheet"; fs.className = "fsheet"; fs.setAttribute("role","dialog"); fs.setAttribute("aria-modal","true"); document.body.appendChild(fs);
    fs.addEventListener("click", e => { if (e.target.classList.contains("dim") || e.target.closest(".done")) return rgClose();
      const b = e.target.closest("[data-rgplay]"); if (b) playTrip(b.dataset.rgplay, b.dataset.long==="1");
      const lg = e.target.closest("[data-rglong]"); if (lg){ const box = fs.querySelector(".longtx"); box.hidden = !box.hidden; lg.textContent = box.hidden ? "Führung lesen" : "Führung ausblenden"; } });
    document.addEventListener("keydown", e => { if (e.key==="Escape" && !$("#rgSheet").hidden) rgClose(); }); }
  const ps = s => s.split(/\n\n+/).map(y => `<p>${esc(y)}</p>`).join("");
  const lmin = t.l ? Math.max(1, Math.round(t.l.length/14/60)) : 0, o = rgOpenNow(t);
  const way = mode => { const on = mode===m;
    if (mode==="pt") return `<div class="way${on?" on":""}"><div class="wh"><b>${rgPT().i} ${rgPT().n} · ${t.pt ? "ca. " + fmtMin(t.pt.min) : "kaum möglich"}</b>${t.pt?.note ? `<span>${esc(t.pt.note)}</span>` : ""}</div>
      ${(t.pt?.how||[]).map(([i, s]) => `<div class="step"><i>${i}</i><span>${esc(s)}</span></div>`).join("")}
      ${t.pt ? `<div class="acts"><a class="btn small${on?" primary":""}" target="_blank" rel="noopener" href="${t.pt.u ? esc(t.pt.u[1]) : rgGm(t,"pt")}">${esc(t.pt.u ? t.pt.u[0] : rgPT().btn)}</a></div>` : `<div class="step"><i>ℹ️</i><span>${esc(t.ptno || "Mit Bus und Bahn nur umständlich erreichbar. Besser mit dem Auto.")}</span></div>`}</div>`;
    if (!t.car) return `<div class="way${on?" on":""}"><div class="wh"><b>🚗 Auto · nicht möglich</b></div><div class="step"><i>ℹ️</i><span>Dorthin führt keine Straße. Du brauchst ein Boot oder eine Fähre.</span></div></div>`;
    return `<div class="way${on?" on":""}"><div class="wh"><b>🚗 Auto · ca. ${fmtMin(t.car.min)}</b><span>${esc(rgKm(t))}</span></div>
      ${t.car.park ? `<div class="step"><i>🅿️</i><span>${esc(t.car.park)}</span></div>` : ""}
      <div class="acts"><a class="btn small${on?" primary":""}" target="_blank" rel="noopener" href="${rgGm(t,"car")}">Route in Google Maps</a></div></div>`; };
  fs.setAttribute("aria-label", t.n);
  fs.innerHTML = `<div class="dim"></div><div class="pan"><div class="grab"></div>
    <div class="ah"><span class="ic">${c.i}</span><h3>${esc(t.n)}</h3><button class="done" type="button">Fertig</button></div>
    <div class="tags">${t.x ? `<button class="btn small primary" type="button" data-rgplay="${t.k}">▶ Kurzinfo</button>` : ""}${t.l ? `<button class="btn small" type="button" data-rgplay="${t.k}" data-long="1">▶ Führung · ${lmin} Min.</button>` : ""}
      ${t.c.map(k => `<span>${esc(rgCN(k))}</span>`).join("")}<span>${esc(rgKm(t))}</span><span>⏱ ${RGD[t.d]}</span>${t.rain ? "<span>🌧 auch bei Regen</span>" : ""}</div>
    ${t.w?.length ? `<div class="bd" style="display:flex;flex-wrap:wrap;gap:5px;margin:0 0 6px">${wBadges(t)}</div>` : ""}
    ${t.sn || !o ? `<div class="season${o ? "" : " cl"}">${o ? "🗓 " : "⛔ Jetzt (" + MON[rgNow()-1] + ") geschlossen. "}${esc(t.sn || "")}</div>` : ""}
    <div class="prose">${ps(t.x)}</div>
    ${t.visit ? `<div class="lbl">Besuch</div><div class="prose" style="font-size:.92rem">${ps(t.visit)}</div>` : ""}
    ${t.w?.length ? `<div class="lbl">${esc(rgWL().lbl)}</div>` + t.w.slice().sort((a,b) => WORDER.indexOf(a.s) - WORDER.indexOf(b.s)).map(g => { const s = WSRC[g.s];
        return `<div class="wl"><span class="wbdg" style="--gc:${s.c}">${esc(s.n)}</span><span style="flex:1">${esc(g.l)}${g.wn ? ` für ${esc(g.wn)}` : ""}<br><small class="note" style="margin:0">${esc(s.d)}, Ausgabe ${esc(g.y)}</small></span>${g.u ? `<a href="${esc(g.u)}" target="_blank" rel="noopener">Quelle</a>` : ""}</div>`; }).join("") : ""}
    <div class="lbl">Anfahrt</div>${m==="car" ? way("car") + way("pt") : way("pt") + way("car")}
    ${t.vor?.length ? `<div class="lbl">Vor Ort</div><ul class="vor">${t.vor.map(v => `<li>${esc(v)}</li>`).join("")}</ul>` : ""}
    ${t.l ? `<div class="lbl">Führung</div><button class="btn small" type="button" data-rglong="1">Führung lesen</button><div class="prose longtx" hidden>${ps(t.l)}</div>` : ""}
    ${t.src?.length ? `<div class="lbl">Quellen</div><div class="src">${t.src.map(([n, u]) => `<a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a>`).join(" · ")}</div>` : ""}
  </div>`;
  fs.hidden = false; fs.classList.add("op"); setTimeout(() => fs.classList.remove("op"), 400);
}
function rgClose(){ const fs = $("#rgSheet"); if (fs) fs.hidden = true; }

/* ---- Einbindung: Seitenwechsel, Stadtwechsel ---- */
{ const baseShow = show; show = function(v, page){ rgClose(); const r = baseShow(v, page); if (v==="region" && S.view==="region") requestAnimationFrame(renderRegion); rgTabSync(); return r; }; }
{ const baseSC = setCity; setCity = function(city, keepHash){ rgClose(); const r = baseSC(city, keepHash); rgTabSync(); if (S.view==="region") requestAnimationFrame(renderRegion); return r; }; }
setTimeout(rgTabSync, 0);

/* ---------- 22b. Umgebung: Essen & Trinken ----------
   Standard: nur Lokale aus Führern und kuratierte Tipps (city.around.food, vorab recherchiert, keine Abfragen).
   Google-Lokale nur auf Knopfdruck rund um einen Ausflug oder ein Lokal (1 Abfrage über den Server, zählt zur Monatsgrenze von 900).
   Eintrag: {k, n, kind:"huette|hof|gast|fein", a:"Ort", lat, lon, near:"<Ausflug k>", add?:[ptMin, carMin], s:"eigener Satz",
             g:[{s:"mich|sf|rh|gr|fal", l, y, u}], tip?:1, nl?:1 (nicht offiziell gelistet), m?:[Monate], sn?} */
if (typeof GSRC !== "undefined" && !GSRC.gk){ GSRC.gk = {n:"GenussKüche Bayern", i:"🦁", c:"#1C6FB5", d:"Qualitätssiegel „Ausgezeichnete GenussKüche“ des Freistaats Bayern und des DEHOGA für regionale bayerische Küche"}; if (!GORDER.includes("gk")) GORDER.push("gk"); }
if (typeof GSRC !== "undefined" && !GSRC.fod){ GSRC.fod = {n:"Fodor's", i:"FC", c:"#1D5C8A", d:"Fodor’s Choice, Empfehlung der Redaktion des US-Reiseführers"}; if (!GORDER.includes("fod")) GORDER.push("fod"); }
if (typeof GSRC !== "undefined" && !GSRC.rh){ GSRC.rh = {n:"Roter Hahn", i:"🐓", c:"#B3261E", d:"Bäuerlicher Feinschmecker, Führer der besten Hofschänke und Buschenschänke (Südtiroler Bauernbund)"}; if (!GORDER.includes("rh")) GORDER.push("rh"); }
{ const st = document.createElement("style"); st.textContent = `
#v-region .mlrow{margin-top:12px}
.rgfd .ic{background:color-mix(in srgb,#D99A12 18%,transparent)}
.rgfd .pl{display:none}
.rgfpin{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;border:2px solid #fff;background:#D99A12;font-size:11px;box-shadow:0 1px 4px rgba(0,0,0,.35);box-sizing:border-box}
.rgnl{display:inline-block;font-size:.7rem;color:var(--muted);border:1px dashed var(--line);border-radius:6px;padding:1px 6px}
.rgg{margin-top:8px}
.rgg .row1{display:flex;gap:8px;align-items:baseline;justify-content:space-between;padding:7px 0;border-bottom:1px solid var(--line);font-size:.9rem}
.rgg .row1 a{color:var(--teal);font-size:.8rem;white-space:nowrap}
.rgg .row1 small{color:var(--muted)}
.rgnear{display:flex;gap:10px;align-items:center;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;padding:8px 0;cursor:pointer}
.rgnear b{display:block;font-size:.93rem}.rgnear small{display:block;color:var(--muted);font-size:.78rem}`; document.head.appendChild(st); }

const RGFK = {huette:{n:"Hütten & Almen", i:"🛖"}, hof:{n:"Buschenschank & Hofschank", i:"🍇"}, gast:{n:"Gasthaus & regionale Küche", i:"🍲"}, fein:{n:"Gourmet", i:"⭐"}, bier:{n:"Bräustüberl & Biergarten", i:"🍺"}, cafe:{n:"Cafés & Kuchen", i:"☕"}, strand:{n:"Strandbars & Lokale am Wasser", i:"🏝️"}};
const RGFS = {mich:"Michelin", sf:"Slow Food", rh:"Roter Hahn", gr:"Gambero Rosso", fal:"Falstaff", fs:"Feinschmecker", gk:"GenussKüche Bayern", fod:"Fodor's Choice", tip:"Unsere Tipps"};
const RGL = {s: store.get("rgShowS", true), f: store.get("rgShowF", true)};
const RGFF = {kinds: new Set(store.get("rgFK", Object.keys(RGFK))), src: new Set(store.get("rgFS", Object.keys(RGFS)))};
// Neue Arten/Quellen (z. B. Brauereien, GenussKüche) für alle einschalten, auch wenn schon ein Filter gespeichert ist
{ const add = (set, all, kk, old) => { const known = store.get(kk, old); all.filter(k => !known.includes(k)).forEach(k => set.add(k)); store.set(kk, all); };
  add(RGFF.kinds, Object.keys(RGFK), "rgFKknown", ["huette","hof","gast","fein"]);
  add(RGFF.src, Object.keys(RGFS), "rgFSknown", ["mich","sf","rh","gr","fal","tip"]);
  add(RGF.cats, Object.keys(RGCATS), "rgCatsKnown", ["alm","bahn","see","burg","wein","dorf","therme","natur","feste"]); }
const rgFood = () => RG()?.food || [];
const rgFoodByK = k => rgFood().find(f => f.k===k);
function fdMin(f, m){ const t = rgByK(f.near), a = f.add || [0,0]; if (!t) return null; const b = rgMin(t, m); return b==null ? null : b + (m==="car" ? a[1] : a[0]); }
const fdGd = f => (f.g||[]).slice().sort((a,b) => GORDER.indexOf(a.s) - GORDER.indexOf(b.s));
const fdOpen = f => !f.m || f.m.includes(rgNow());
function fdPass(f, m){
  if (!RGFF.kinds.has(f.kind)) return false;
  const srcs = (f.g||[]).map(g => g.s); if (f.tip || f.nl) srcs.push("tip");
  if (!srcs.some(s => RGFF.src.has(s))) return false;
  const mn = fdMin(f, m); if (mn==null || mn > RGF.max) return false;
  if (RGF.open && !fdOpen(f)) return false;
  return true; }
const kmBetween = (a, b) => typeof dist==="function" ? dist(a, b) : 0;

/* ---- Schalter oben: Sehenswert & Aktivitäten | Essen & Trinken ---- */
function rgToggles(){
  const nS = Object.keys(RGCATS).filter(k => RGF.cats.has(k) && rgTrips().some(t => t.c.includes(k))).length, nF = RGFF.kinds.size;
  return `<div class="mlrow" id="rgTg"><span class="mltg${RGL.s?" on":""}"><button class="sw" type="button" data-rgl="s" aria-pressed="${RGL.s}">🏔 Sehenswert & Aktivitäten</button><button class="fi" type="button" data-rglf="s" aria-label="Filter Sehenswert">⚙</button></span>
    <span class="mltg${RGL.f?" on":""}"><button class="sw" type="button" data-rgl="f" aria-pressed="${RGL.f}">🍽 Essen & Trinken</button><button class="fi" type="button" data-rglf="f" aria-label="Filter Essen">⚙</button></span></div>`;
}
function rgTogglesBind(){
  const row = $("#rgTg"); if (!row) return;
  row.onclick = e => { const t = e.target.closest("[data-rgl],[data-rglf]"); if (!t) return;
    if (t.dataset.rgl){ RGL[t.dataset.rgl] = !RGL[t.dataset.rgl]; store.set("rgShowS", RGL.s); store.set("rgShowF", RGL.f); row.outerHTML = rgToggles(); rgTogglesBind(); rgListRender(); }
    else if (t.dataset.rglf === "s") rgFilterOpen(); else rgFoodFilterOpen(); };
}
// Seite: Schalter statt der alten Filterzeile
{ const baseRR = renderRegion;
  renderRegion = function(){ baseRR(); const bar = $("#rgFilt")?.closest(".rgbar"); if (!bar) return;
    $("#rgFilt").hidden = true; bar.insertAdjacentHTML("beforebegin", rgToggles()); rgTogglesBind(); };
}
// Liste und Karte um Lokale ergänzen
{ const baseLR = rgListRender;
  rgListRender = function(){ baseLR(); const list = $("#rgList"); if (!list) return; const m = rgMode() || "pt";
    if (!RGL.s){ list.innerHTML = ""; }
    if (RGL.f && rgFood().length){
      const F = rgFood().filter(f => fdPass(f, m)).sort((a,b) => fdMin(a,m) - fdMin(b,m));
      const row = f => { const t = rgByK(f.near), gd = fdGd(f), o = fdOpen(f);
        return `<button class="rgrow rgfd" type="button" data-rgf="${f.k}"><span class="ic">${RGFK[f.kind].i}</span><span class="tx"><b>${esc(f.n)}</b>
          <span class="mt"><span>${esc(f.a)}</span><span class="${m==="pt"?"on":""}">${m==="pt" ? rgPT().i + " " + fmtMin(fdMin(f,"pt")) : "🚗 " + fmtMin(fdMin(f,"car"))}</span>${t ? `<span>bei ${esc(t.n)}</span>` : ""}${o ? "" : `<span class="cl">jetzt zu</span>`}</span>
          <span class="bd">${gBadges({gd, tip:f.tip})}${f.nl ? '<span class="rgnl">nicht offiziell gelistet</span>' : ""}</span></span></button>`; };
      const h = `<div class="sub">🍽 Essen & Trinken aus Führern${F.length ? ` (${F.length})` : ""}</div>` + (F.length ? F.map(row).join("") : `<div class="rgnone">Mit diesem Filter passt kein Lokal. Tipp auf ⚙ bei „Essen & Trinken“.</div>`) +
        `<p class="note" style="margin:8px 0 0">Nur Lokale aus Restaurantführern und unsere Tipps. Weitere Lokale aus Google findest du bei jedem Ausflug unter „Einkehren in der Nähe“.</p>`;
      list.insertAdjacentHTML(RGL.s ? "beforeend" : "afterbegin", h);
      list.querySelectorAll("[data-rgf]").forEach(b => b.onclick = () => rgFoodOpen(b.dataset.rgf));
    }
    if (!RGL.s && !RGL.f) list.innerHTML = `<div class="rgnone">Beide Schalter sind aus. Schalte oben „Sehenswert & Aktivitäten“ oder „Essen & Trinken“ ein.</div>`;
    const sum = $("#rgSum"); if (sum && !RGL.s) sum.innerHTML = RGL.f ? `<b>${rgFood().filter(f => fdPass(f, m)).length} Lokale</b> · ${m==="car" ? "🚗" : rgPT().i} bis ${fmtMin(RGF.max)}` : "";
  };
}
{ const baseMD = rgMapDraw; rgMapDraw = function(){ baseMD(); rgMapFood(); }; }
function rgMapFood(){
  const map = rgMapObj; if (!map || !window.LEAF) return; const m = rgMode() || "pt";
  if (!RGL.s) map.eachLayer(l => { if (l instanceof LEAF.Marker && l.options.icon?.options?.html?.includes("rgpin")) map.removeLayer(l); });
  if (!RGL.f) return;
  rgFood().filter(f => fdPass(f, m)).forEach(f => LEAF.marker([f.lat, f.lon], {zIndexOffset:-100, icon:LEAF.divIcon({className:"", iconSize:[20,20], iconAnchor:[10,10], html:`<span class="rgfpin">${RGFK[f.kind].i}</span>`})})
    .bindTooltip(f.n, {direction:"top", offset:[0,-10], className:"pinlabel"}).on("click", () => rgFoodOpen(f.k)).addTo(map));
}

/* ---- Filter-Blatt Essen & Trinken ---- */
function rgFoodFilterOpen(){
  const sh = tSheet("rgFF", "Essen & Trinken filtern"), body = sh.querySelector(".tbody");
  if (!sh.dataset.bound){ sh.dataset.bound = 1;
    body.addEventListener("click", e => { const b = e.target.closest("button"); if (!b) return; e.stopPropagation();
      if (b.dataset.fk){ const k = b.dataset.fk; RGFF.kinds.has(k) ? RGFF.kinds.delete(k) : RGFF.kinds.add(k); }
      if (b.dataset.fs){ const k = b.dataset.fs; RGFF.src.has(k) ? RGFF.src.delete(k) : RGFF.src.add(k); }
      if (b.dataset.fall){ RGFF.kinds = b.dataset.fall==="1" ? new Set(Object.keys(RGFK)) : new Set(); }
      if (b.dataset.rmax) RGF.max = +b.dataset.rmax;
      if (b.dataset.rm) store.set("rgMode", b.dataset.rm);
      store.set("rgFK", [...RGFF.kinds]); store.set("rgFS", [...RGFF.src]); store.set("rgMax", RGF.max);
      rgFoodFilterFill(); if (b.dataset.rm) renderRegion(); else rgListRender(); });
    sh.addEventListener("click", e => { if (e.target.classList.contains("dim") || e.target.closest(".done")) sh.hidden = true; }); }
  rgFoodFilterFill(); tOpen("rgFF");
}
function rgFoodFilterFill(){
  const body = $("#rgFF .tbody"); if (!body) return; const m = rgMode() || "pt", F = rgFood();
  const ch = (attr, v, on, label) => `<button type="button" data-${attr}="${v}" aria-pressed="${on}">${label}</button>`;
  const srcs = Object.keys(RGFS).filter(s => F.some(f => (f.g||[]).some(g => g.s===s) || (s==="tip" && (f.tip || f.nl))));
  body.innerHTML = `<div class="gh">Was? <span><button type="button" data-fall="1">Alle</button> <button type="button" data-fall="0">Keine</button></span></div>
    <div class="fgrid">${Object.keys(RGFK).filter(k => F.some(f => f.kind===k)).map(k => `<button class="ftile" type="button" data-fk="${k}" style="--cc:#D99A12" aria-pressed="${RGFF.kinds.has(k)}"><span class="e">${RGFK[k].i}</span>${esc(RGFK[k].n)}<small>${F.filter(f => f.kind===k).length}</small></button>`).join("")}</div>
    <div class="gh">Aus welchen Führern?</div><div class="rgchips">${srcs.map(s => ch("fs", s, RGFF.src.has(s), (s==="tip" ? "💡 " : "") + esc(RGFS[s]))).join("")}</div>
    <div class="gh">Unterwegs mit</div><div class="rgchips">${ch("rm","pt",m==="pt",rgPT().i + " " + rgPT().n)}${ch("rm","car",m==="car","🚗 Eigenes Auto")}</div>
    <div class="gh">Höchstens so weit</div><div class="rgchips">${[30,60,90].map(v => ch("rmax", v, RGF.max===v, v===90 ? "1,5 Std." : v===60 ? "1 Std." : "30 Min.")).join("")}</div>
    <p class="note" style="margin:12px 0 0">${F.filter(f => fdPass(f, m)).length} von ${F.length} Lokalen passen. Weitere Lokale aus Google gibt es auf Knopfdruck bei jedem Ausflug.</p>`;
}

/* ---- Google-Lokale nur bei Bedarf ---- */
async function rgGoogle(lat, lon, box){
  if (!box) return; box.innerHTML = `<p class="note" style="margin:6px 0 0">Suche Lokale in der Nähe …</p>`;
  let items = null; try { items = await gNearby({lat, lon}, 1500, ["food"]); } catch(e){}
  if (!items || !items.length){ box.innerHTML = `<p class="note" style="margin:6px 0 0">${items ? "Keine weiteren Lokale gefunden." : "Die Suche hat gerade nicht geklappt. Versuche es später noch einmal."}</p>`; return; }
  const cur = rgFood().map(f => normN(f.n));
  const L = items.filter(x => x.r && !cur.some(c => c.length > 4 && normN(x.n).includes(c))).sort((a,b) => (b.r - a.r) || ((b.rn||0) - (a.rn||0))).slice(0, 8);
  box.innerHTML = `<div class="rgg">${L.map(x => `<div class="row1"><span><b>${esc(x.n)}</b><br><small>★ ${String(x.r).replace(".",",")}${x.rn ? ` (${x.rn})` : ""} · ${Math.round(kmBetween({lat,lon},{lat:x.lat,lon:x.lon})*10)/10} km${openTxt(foodMark({g:x}))}</small></span><a href="${esc(x.url || ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(x.n)))}" target="_blank" rel="noopener">Google Maps ›</a></div>`).join("")}</div>
    <p class="note" style="margin:6px 0 0">Aus Google, nicht aus Führern. Nach Bewertung sortiert.</p>`;
}
function rgNearHTML(lat, lon, skip){
  const N = rgFood().filter(f => f.k!==skip).map(f => ({f, d:kmBetween({lat,lon},{lat:f.lat, lon:f.lon})})).filter(x => x.d <= 6).sort((a,b) => a.d - b.d).slice(0, 5);
  return `<div class="lbl">Einkehren in der Nähe</div>` +
    (N.length ? N.map(({f, d}) => `<button class="rgnear" type="button" data-rgf="${f.k}"><span>${RGFK[f.kind].i}</span><span style="flex:1"><b>${esc(f.n)}</b><small>${esc(RGFK[f.kind].n)} · ${String(Math.round(d*10)/10).replace(".",",")} km</small></span><span class="bd">${gBadges({gd:fdGd(f), tip:f.tip})}</span></button>`).join("") : `<p class="note" style="margin:0">Kein Lokal aus den Führern in der Nähe.</p>`) +
    `<div class="acts"><button class="btn small" type="button" data-rgg="${lat},${lon}">🔎 Weitere Lokale hier suchen (Google)</button></div><div class="rgggbox"></div>`;
}
// Ausflug-Blatt: Einkehren in der Nähe
{ const baseOpen = rgOpen;
  rgOpen = function(k){ baseOpen(k); const t = rgByK(k), fs = $("#rgSheet"); if (!t || !fs) return;
    const anchor = [...fs.querySelectorAll(".lbl")].find(x => /Vor Ort|Führung|Quellen/.test(x.textContent));
    const h = rgNearHTML(t.lat, t.lon); if (anchor) anchor.insertAdjacentHTML("beforebegin", h); else fs.querySelector(".pan").insertAdjacentHTML("beforeend", h);
    rgNearBind(fs); };
}
function rgNearBind(fs){
  fs.querySelectorAll("[data-rgf]").forEach(b => b.onclick = e => { e.stopPropagation(); rgFoodOpen(b.dataset.rgf); });
  fs.querySelectorAll("[data-rgg]").forEach(b => b.onclick = e => { e.stopPropagation(); const [la, lo] = b.dataset.rgg.split(",").map(Number); b.disabled = true; rgGoogle(la, lo, fs.querySelector(".rgggbox")); });
}
/* ---- Lokal-Blatt ---- */
function rgFoodOpen(k){
  const f = rgFoodByK(k); if (!f) return; const m = rgMode() || "pt", t = rgByK(f.near), gd = fdGd(f);
  let fs = $("#rgSheet");
  if (!fs){ rgOpen(rgTrips()[0].k); fs = $("#rgSheet"); }
  const q = encodeURIComponent(f.n + ", " + f.a), gm = mode => `https://www.google.com/maps/dir/?api=1&destination=${q}&travelmode=${mode==="car" ? "driving" : rgPT().gm}`, isl = !!t && !t.car, two = !isl && rgPT().gm==="transit";
  fs.setAttribute("aria-label", f.n);
  fs.innerHTML = `<div class="dim"></div><div class="pan"><div class="grab"></div>
    <div class="ah"><span class="ic">${RGFK[f.kind].i}</span><h3>${esc(f.n)}</h3><button class="done" type="button">Fertig</button></div>
    <div class="tags"><span>${esc(RGFK[f.kind].n)}</span><span>${esc(f.a)}</span>${t ? `<span>bei ${esc(t.n)}</span>` : ""}</div>
    <div class="bd" style="display:flex;flex-wrap:wrap;gap:5px;margin:0 0 6px">${gBadges({gd, tip:f.tip})}${f.nl ? '<span class="rgnl">nicht offiziell gelistet</span>' : ""}</div>
    ${f.sn || !fdOpen(f) ? `<div class="season${fdOpen(f) ? "" : " cl"}">${fdOpen(f) ? "🗓 " : "⛔ Jetzt (" + MON[rgNow()-1] + ") meist geschlossen. "}${esc(f.sn || "")}</div>` : ""}
    <div class="prose"><p>${esc(f.s)}</p></div>
    ${gd.length ? gSources({gd}) : ""}${f.nl ? `<p class="note">Dieses Lokal steht in keinem Restaurantführer. Wir haben es über regionale Quellen gefunden.</p>` : ""}
    <div class="lbl">Hinkommen</div>
    <div class="way on"><div class="wh"><b>${m==="car" ? "🚗 Auto" : rgPT().i + " " + rgPT().n} · ca. ${fmtMin(fdMin(f, m))}</b><span>${t ? "Fahrzeit wie " + esc(t.n) + (f.add && (f.add[0]||f.add[1]) ? " plus ein Stück" : "") : ""}</span></div>
      <div class="acts"><a class="btn small primary" target="_blank" rel="noopener" href="${isl && t.pt?.u ? esc(t.pt.u[1]) : gm(m)}">${isl && t.pt?.u ? esc(t.pt.u[0]) : m==="car" ? "Route in Google Maps" : esc(rgPT().btn)}</a>${two ? `<a class="btn small" target="_blank" rel="noopener" href="${gm(m==="car" ? "pt" : "car")}">${m==="car" ? "Mit " + rgPT().n : "Mit dem Auto"}</a>` : ""}${t ? `<button class="btn small" type="button" data-rgtrip="${t.k}">${esc(t.n)} ansehen</button>` : ""}</div></div>
    <p class="note">${esc(RG()?.foodNote || "Öffnungszeiten und Ruhetage bitte vorher prüfen, viele Lokale auf dem Land machen im Winter Pause. Reservieren lohnt sich.")}</p>
    ${rgNearHTML(f.lat, f.lon, f.k).replace("Einkehren in der Nähe", "Weitere in der Nähe")}
  </div>`;
  fs.hidden = false; fs.classList.add("op"); setTimeout(() => fs.classList.remove("op"), 400);
  fs.querySelector("[data-rgtrip]")?.addEventListener("click", e => { e.stopPropagation(); rgOpen(e.currentTarget.dataset.rgtrip); });
  rgNearBind(fs);
}
