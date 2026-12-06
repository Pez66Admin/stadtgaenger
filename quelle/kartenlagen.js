/* ---------- 20. Karte: Pause und ÖPNV direkt ein- und ausblenden ----------
   Über der großen Karte stehen zwei Schalter „☕ Pause“ und „🚇 ÖPNV“. Ein Tipp blendet die Ebene ein oder aus,
   „⚙“ daneben öffnet den Filter. Pause zeigt kuratierte Tipps und Lokale aus OpenStreetMap im Kartenausschnitt
   (gratis, ohne Google-Abfragen; Bewertungen gibt es weiter im Blatt „Pause machen“). */
{ const st = document.createElement("style"); st.textContent = `
.mlrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center;margin-top:12px}
.mltg{display:inline-flex;align-items:stretch;border:1px solid var(--line);border-radius:999px;background:var(--surface);overflow:hidden}
.mltg button{border:0;background:none;color:var(--ink);font:inherit;font-size:.92rem;padding:8px 12px;display:flex;align-items:center;gap:6px;cursor:pointer}
.mltg button.sw::after{content:"";width:30px;height:18px;border-radius:999px;background:var(--line);box-shadow:inset -12px 0 0 2px var(--line),inset 0 0 0 2px var(--line);background:#fff;transition:.15s}
.mltg button.sw[aria-pressed="true"]::after{box-shadow:inset 12px 0 0 2px var(--teal),inset 0 0 0 2px var(--teal)}
.mltg.on{border-color:var(--teal)}
.mltg button.fi{border-left:1px solid var(--line);padding:8px 11px;color:var(--teal);font-weight:600}
.mltg .bdg{background:var(--teal);color:var(--teal-ink);border-radius:999px;padding:0 7px;font-size:.75rem;font-weight:700;line-height:1.5}
.mlpop{font:13px/1.4 Inter,system-ui,sans-serif;min-width:170px}
.mlpop b{display:block;font-size:14px;margin-bottom:2px}
.mlpop small{display:block;color:#5A6E6A}
.mlpop .links{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}
.mlpop .links a,.mlpop .links button{font:600 12px Inter,system-ui,sans-serif;border:1px solid #D3DDD7;border-radius:999px;padding:4px 10px;background:#fff;color:#0E6B66;text-decoration:none;cursor:pointer}
.mlpop .links .pri{background:#0E6B66;color:#fff;border-color:#0E6B66}
#mlPzSheet .pzg{margin-top:6px}
#mapAll .oectl{display:none}
.mltg button.fi{font-size:1.05rem;padding:6px 12px}`; document.head.appendChild(st); }

const MLP = {on: store.get("mapPause", false), mk: null, tm: null, seq: 0, msg: ""};

function mlRow(){
  const gm = $("#gmOpen"); if (!gm) return; let row = $("#mlRow");
  if (!row){
    row = document.createElement("div"); row.className = "mlrow"; row.id = "mlRow";
    row.innerHTML = `<span class="mltg" id="mlPz"><button class="sw" type="button" data-ml="pz">☕ Pause</button><button class="fi" type="button" data-mlf="pz" aria-label="Pause-Filter">⚙</button></span>
      <span class="mltg" id="mlOe"><button class="sw" type="button" data-ml="oe">🚇 ÖPNV</button><button class="fi" type="button" data-mlf="oe" aria-label="ÖPNV-Filter">⚙</button></span>
      <span class="note" id="mlNote" style="margin:0"></span>`;
    gm.closest(".row").before(row);
    row.onclick = e => { const t = e.target.closest("[data-ml],[data-mlf]"); if (!t) return;
      if (t.dataset.ml === "oe"){ OE.on = !OE.on; if (OE.on && !oeOnTypes().length) OE_KEYS.forEach(k => OE.types[k] = 1); oeSave(); oeApply(); }
      else if (t.dataset.ml === "pz"){ MLP.on = !MLP.on; store.set("mapPause", MLP.on); mlPause(true); }
      else if (t.dataset.mlf === "oe") oeSheetOpen();
      else mlPzSheet();
      mlRow(); };
  }
  $("#mapPause") && ($("#mapPause").hidden = true); $("#oeRow") && ($("#oeRow").hidden = true);
  row.querySelector('[data-ml="pz"]').setAttribute("aria-pressed", MLP.on); $("#mlPz").classList.toggle("on", MLP.on);
  row.querySelector('[data-ml="oe"]').setAttribute("aria-pressed", OE.on); $("#mlOe").classList.toggle("on", OE.on);
  $("#mlNote").textContent = [MLP.on ? MLP.msg : "", OE.on ? OE.msg : ""].filter(Boolean).join(" · ");
}
// ÖPNV: der alte Knopf in der Zeile wird durch den Schalter ersetzt
oeRowBtn = function(){ mlRow(); };

/* ---- Pause-Ebene ---- */
async function mlPause(fit){
  const m = mapAll; if (!m?.map || !window.LEAF || !S.city) return;
  m.pzL ??= LEAF.layerGroup().addTo(m.map);
  if (!m.pzHook){ m.pzHook = true; m.map.on("moveend", () => { clearTimeout(MLP.tm); MLP.tm = setTimeout(() => { if (MLP.on) mlPause(); }, 500); }); }
  if (!MLP.on){ m.pzL.clearLayers(); MLP.msg = ""; mlRow(); return; }
  const seq = ++MLP.seq, z = m.map.getZoom(), c0 = m.map.getCenter(), c = {lat:c0.lat, lon:c0.lng};
  const pass = x => x.kinds.some(k => PAUSE.cats.has(k)) && guidePass(x);
  let items = curatedFood().map(tagGuides).filter(pass);
  mlDraw(m, items);
  if (z < 15){ MLP.msg = items.length ? "Näher heranzoomen für alle Lokale" : "Näher heranzoomen, um Lokale zu sehen"; mlRow(); return; }
  const b = m.map.getBounds(), R = Math.min(1200, Math.max(300, Math.round(c0.distanceTo(b.getNorthEast()))));
  MLP.msg = "Suche Lokale …"; mlRow();
  try {
    const osm = await pauseFetch({lat:+c.lat.toFixed(3), lon:+c.lon.toFixed(3)}, Math.ceil(R/100)*100);
    if (seq !== MLP.seq) return;
    items = foodMerge(curatedFood(), osm, null).filter(pass);
    mlDraw(m, items); const n = items.filter(x => b.contains([x.lat, x.lon])).length;
    MLP.msg = `${n} ${n===1?"Lokal":"Lokale"} im Ausschnitt`;
  } catch(e){ if (seq !== MLP.seq) return; MLP.msg = "Lokale gerade nicht erreichbar"; }
  mlRow();
}
function mlDraw(m, items){
  m.pzL.clearLayers();
  items.slice(0, 250).forEach(x => { const k = x.kinds.find(k => PAUSE.cats.has(k)) || x.kinds[0], big = isRec(x), s = big ? 26 : 20;
    const mk = LEAF.marker([x.lat, x.lon], {zIndexOffset: big ? 400 : 0, icon: LEAF.divIcon({className:"", iconSize:[s,s], iconAnchor:[s/2,s/2],
      html:`<span class="pzpin" style="background:${PKN[k].c};width:${s}px;height:${s}px;font-size:${big?14:11}px;${gRing(x)}">${PICON[k]}</span>`})}).addTo(m.pzL);
    const on = x.oh ? openNow(x.oh) : null;
    mk.bindTooltip(esc(x.n), {direction:"right", offset:[10,0], className:"pinlabel"});
    mk.bindPopup(() => `<div class="mlpop"><b>${esc(x.n)}</b><small>${x.kinds.map(k => PKN[k].n).join(" · ")}${x.cu ? " · " + esc(x.cu) : ""}</small>
      ${x.gd?.length || x.mich || x.tip ? `<small>${x.mich ? esc(MICH[x.mich]) : x.gd?.length ? "Empfohlen im Restaurantführer" : "Unser Tipp"}</small>` : ""}
      ${on===true ? '<small style="color:#1B7F4B">jetzt geöffnet</small>' : on===false ? '<small style="color:#B5523B">jetzt geschlossen</small>' : ""}
      <div class="links"><a class="pri" href="${esc(navLink(x,"walk"))}" target="_blank" rel="noopener">Hin zu Fuß</a><a href="${esc(gmSearch(x))}" target="_blank" rel="noopener">Bewertungen</a>${x.pid ? `<button type="button" data-mlpid="${x.pid}">Infos</button>` : ""}</div></div>`, {maxWidth:260});
  });
}
document.addEventListener("click", e => { const b = e.target.closest("[data-mlpid]"); if (b){ mapAll?.map?.closePopup(); openDetail(+b.dataset.mlpid); } });

/* ---- Pause-Filter: Arten wählen, dazu der Weg zur Liste mit Bewertungen ---- */
function mlPzSheet(){
  const sh = tSheet("mlPzSheet", "Pause auf der Karte"), body = sh.querySelector(".tbody");
  const grpOn = g => g.c.length===PAUSE.cats.size && g.c.every(k => PAUSE.cats.has(k));
  const render = () => { body.innerHTML = `<div class="pzg">${PG.map(g => `<button type="button" data-g="${g.k}" aria-pressed="${grpOn(g)}"><span>${g.i}</span>${g.n}</button>`).join("")}</div>
    <div class="gh" style="margin-top:14px">Feiner wählen</div>
    <div class="chips" style="flex-wrap:wrap;overflow:visible;padding:0;margin:6px 0 0">${PK.map(x => `<button class="chip" type="button" data-k="${x.k}" style="--cc:${x.c}" aria-pressed="${PAUSE.cats.has(x.k)}"><i></i>${PICON[x.k]} ${x.n}</button>`).join("")}</div>
    <button class="btn" type="button" data-mllist style="margin-top:14px;width:100%">Liste mit Bewertungen öffnen</button>
    <p class="note" style="margin-top:8px">Die Karte zeigt unsere Tipps, Empfehlungen aus Restaurantführern und Lokale aus OpenStreetMap, gratis. Google-Bewertungen und Öffnungszeiten stehen in der Liste.</p>`; };
  if (!body.dataset.ml){ body.dataset.ml = 1;
    body.addEventListener("click", e => { const g = e.target.closest("[data-g]"), k = e.target.closest("[data-k]");
      if (e.target.closest("[data-mllist]")){ sh.hidden = true; openPause({mode:"near"}); return; }
      if (g) PAUSE.cats = new Set(PG.find(x => x.k===g.dataset.g).c);
      else if (k){ const v = k.dataset.k; PAUSE.cats.has(v) ? PAUSE.cats.delete(v) : PAUSE.cats.add(v); }
      else return;
      e.stopPropagation(); store.set("pauseCats", [...PAUSE.cats]);
      if (!MLP.on){ MLP.on = true; store.set("mapPause", true); }
      render(); mlPause(); }); }
  render(); tOpen("mlPzSheet");
  if (!MLP.on){ MLP.on = true; store.set("mapPause", true); mlPause(); }
}
document.addEventListener("keydown", e => { if (e.key==="Escape" && $("#mlPzSheet")) $("#mlPzSheet").hidden = true; });

/* ---- Einhängen ---- */
if (window.LEAF){
  const baseRMA = renderMapAll; renderMapAll = function(){ const r = baseRMA.apply(this, arguments); mlRow(); if (MLP.on) setTimeout(mlPause, 0); return r; };
  const baseSC = setCity; setCity = function(){ MLP.seq++; mapAll?.pzL?.clearLayers(); return baseSC.apply(this, arguments); };
}
