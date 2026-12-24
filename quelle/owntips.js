/* ---------- 20. Eigene Empfehlungen: Lokale selbst mit Quelle eintragen ----------
   Gespeichert auf dem Gerät (Store "ownTips") und, mit Freundes-Link, für die ganze Gruppe auf dem Server (/tips/<gruppe>).
   Die Einträge erscheinen wie Führer-Tipps: mit Abzeichen, im Filter „Nur Führer-Tipps“ und mit Herkunft in der Detailansicht. */
GSRC.own = {n:"Tipp", i:"✎", c:"#0E8A7E", d:"Von euch eingetragen"};
GORDER.push("own");
const OWN = {items: store.get("ownTips", {}), busy:false, pending: store.get("ownTipsPending", {})};
const OSRC = [["sf","Slow Food"],["gr","Gambero Rosso"],["mich","Michelin"],["fal","Falstaff"],["gm","Gault&Millau"],["fs","Feinschmecker"],["fd","Le Fooding"],["own","Freunde oder eigene Erfahrung"]];
const cityKey = () => S.city?.id || normN(S.city?.name || "");
const ownList = () => Object.entries(OWN.items).filter(([id, t]) => !t.del && t.c === cityKey()).map(([id, t]) => ({...t, id}));
const ownBy = () => S.friend?.name || "Ich";
function ownSave(id, v){ OWN.items[id] = {...v, t: Date.now()}; OWN.pending[id] = 1; store.set("ownTips", OWN.items); store.set("ownTipsPending", OWN.pending); ownSync(true); ownRefresh(); }
async function ownSync(push){
  const g = seenGroup(); if (!g || !(await apiUrl()) || OWN.busy) return; OWN.busy = true;
  try {
    const items = {}; if (push) for (const id of Object.keys(OWN.pending)) if (OWN.items[id]) items[id] = OWN.items[id];
    const j = await apiGet(`/tips/${encodeURIComponent(g)}`, push && Object.keys(items).length ? groupPost(items) : undefined);
    if (j?.error === "key"){ if (groupKeyAsk()) setTimeout(() => ownSync(true), 50); return; }
    if (j && j.items){ let changed = false;
      if (push){ OWN.pending = {}; store.set("ownTipsPending", OWN.pending); }
      for (const [id, v] of Object.entries(j.items)) if (!OWN.items[id] || OWN.items[id].t < v.t){ OWN.items[id] = v; changed = true; }
      store.set("ownTips", OWN.items); if (changed) ownRefresh(); }
  } catch(e){} finally { OWN.busy = false; }
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) ownSync(Object.keys(OWN.pending).length > 0); });
setTimeout(() => ownSync(Object.keys(OWN.pending).length > 0), 3000);
{ const baseAF = applyFriend; applyFriend = function(){ baseAF(); ownSync(Object.keys(OWN.pending).length > 0); }; }

// In die Führer-Logik einhängen: Treffer per Name, Lokale mit Lage erscheinen auch ohne OSM/Google
{ const baseGO = guidesOf, baseGI = guideItems, baseGS = guideSrcs, baseHR = hasRecs;
  guidesOf = function(x){ const out = baseGO(x);
    for (const t of ownList()) if (x.id === "o"+t.id || gHit(t, x.n)){
      const e = {s:t.src, l: t.src==="own" ? "von "+(t.by||"euch") : (t.l || "Empfehlung"), y:"", u:"", by:t.by, note:t.note, own:t.id};
      const i = out.findIndex(o => o.s === e.s); if (i < 0) out.push(e); else if (!out[i].by) out[i] = {...out[i], by:t.by, note:t.note, own:t.id}; }
    return out.sort((a,b) => GORDER.indexOf(a.s) - GORDER.indexOf(b.s)); };
  guideItems = () => [...baseGI(), ...ownList().filter(t => t.lat && t.lon && !cityGuides().some(e => gHit(e, t.n)) && !curatedNames().some(n => gHit(t, n))).map(t => ({id:"o"+t.id, n:t.n, lat:t.lat, lon:t.lon, kinds:t.k?.length ? t.k : ["lokal"], s:t.note, cur:true, oh:""}))];
  guideSrcs = () => { const s = new Set(baseGS()); ownList().forEach(t => s.add(t.src)); return GORDER.filter(k => s.has(k)); };
  hasRecs = () => baseHR() || ownList().length > 0;
}
const curatedNames = () => [...(S.city?.food||[]).map(f => f.n), ...(S.city?.prep ? S.city.pois.filter(p => p.c==="essen").map(p => p.n) : [])];
// Nach dem Speichern: Listen neu markieren, neue Lokale ergänzen
function ownRefresh(){
  const add = arr => { arr.forEach(tagGuides); for (const it of guideItems()) if (!arr.some(x => x.id === it.id || gNameEq(x.n, it.n))) arr.push(tagGuides({...it})); };
  if (PAUSE.items?.length){ add(PAUSE.items); pauseRender(); }
  if (LF.items?.length){ add(LF.items); listFoodRender(); renderListMap(); }
  if (typeof fSheetRender === "function") fSheetRender();
}

// Formular
function ownForm(x){
  let fs = $("#ownSheet");
  if (!fs){ fs = document.createElement("div"); fs.id = "ownSheet"; fs.className = "fsheet"; fs.setAttribute("role","dialog"); fs.setAttribute("aria-modal","true"); document.body.appendChild(fs); }
  const cur = x ? ownList().find(t => x.id === "o"+t.id || gHit(t, x.n)) : null;
  const F = {n: x?.n || "", lat: x?.lat, lon: x?.lon, k: x?.kinds || ["lokal"], src: cur?.src || "sf", l: cur?.l || "", note: cur?.note || "", id: cur?.id || ("t" + Date.now().toString(36) + Math.random().toString(36).slice(2,6))};
  const kindSel = PK.map(p => `<option value="${p.k}" ${F.k[0]===p.k?"selected":""}>${PICON[p.k]} ${esc(p.n)}</option>`).join("");
  fs.innerHTML = `<div class="dim"></div><div class="pan"><div class="grab"></div>
    <div class="top"><h3>${cur ? "Empfehlung ändern" : "Lokal empfehlen"}</h3><button class="done" type="button" id="ownX">Abbrechen</button></div>
    ${x ? `<p style="margin:4px 0 10px"><b>${esc(F.n)}</b></p>` : `<label class="ofl">Lokal suchen<input id="ownQ" type="search" placeholder="Name oder Adresse" autocomplete="off"></label><div id="ownRes"></div><p class="note" id="ownPicked" style="margin:6px 0 0"></p>`}
    <label class="ofl">Woher kommt die Empfehlung?<select id="ownSrc">${OSRC.map(([k,n]) => `<option value="${k}" ${F.src===k?"selected":""}>${esc(n)}</option>`).join("")}</select></label>
    <label class="ofl" id="ownLbox">Auszeichnung (freiwillig)<input id="ownL" maxlength="40" placeholder="z. B. Chiocciola, Bib Gourmand, 2 Gamberi" value="${esc(F.l)}"></label>
    ${x ? "" : `<label class="ofl">Art<select id="ownK">${kindSel}</select></label>`}
    <label class="ofl">Notiz (freiwillig)<textarea id="ownN" maxlength="200" rows="2" placeholder="Was ist dort gut?">${esc(F.note)}</textarea></label>
    <p class="note" style="margin:8px 0">${seenGroup() ? `Deine Freunde aus deiner Gruppe sehen die Empfehlung auch, mit deinem Namen (${esc(ownBy())}).` : "Die Empfehlung wird nur auf diesem Gerät gespeichert."}</p>
    <div class="row" style="gap:8px;flex-wrap:wrap"><button class="btn primary" type="button" id="ownOk">Speichern</button>${cur ? `<button class="btn" type="button" id="ownDel">Empfehlung entfernen</button>` : ""}</div></div>`;
  fs.hidden = false;
  const close = () => { fs.hidden = true; };
  const syncL = () => { $("#ownLbox").hidden = $("#ownSrc").value === "own"; }; syncL();
  $("#ownSrc").onchange = syncL;
  fs.querySelector(".dim").onclick = close; $("#ownX").onclick = close;
  if (!x){
    const run = async () => { const q = $("#ownQ").value.trim(), box = $("#ownRes"); if (q.length < 2) return; box.innerHTML = '<p class="note"><span class="spin"></span> Suche …</p>';
      const ctr = PAUSE.ctr?.c || {lat:S.city.center[0], lon:S.city.center[1]}; let items = [];
      try { const r = await apiGet(`/find?q=${encodeURIComponent(q)}&lat=${ctr.lat.toFixed(4)}&lon=${ctr.lon.toFixed(4)}`); if (r && r.items) items = r.items; } catch(e){}
      items = items.filter(i => i.lat != null && dist(ctr, i) < 40);
      box.innerHTML = items.length ? items.map((i,n) => `<button type="button" class="endpick" data-i="${n}" style="display:block;width:100%;text-align:left;padding:8px 10px;margin:4px 0;border:1px solid var(--line);border-radius:10px;background:var(--surface);color:var(--ink);font:inherit"><b>${esc(i.n)}</b><br><small class="note">${esc(i.a||"")}</small></button>`).join("") : '<p class="note">Nichts gefunden. Versuch es mit einem anderen Namen oder der Straße.</p>';
      box.querySelectorAll("[data-i]").forEach(b => b.onclick = () => { const i = items[+b.dataset.i]; F.n = i.n; F.lat = i.lat; F.lon = i.lon; box.innerHTML = ""; $("#ownPicked").innerHTML = `Ausgewählt: <b>${esc(i.n)}</b>`; }); };
    $("#ownQ").addEventListener("keydown", e => { if (e.key === "Enter"){ e.preventDefault(); run(); } });
    $("#ownQ").addEventListener("search", run);
    setTimeout(() => $("#ownQ")?.focus(), 50);
  }
  $("#ownOk").onclick = () => {
    if (!F.n){ toast("Bitte zuerst ein Lokal auswählen"); return; }
    const src = $("#ownSrc").value;
    ownSave(F.id, {c:cityKey(), n:F.n, lat:F.lat ? +(+F.lat).toFixed(5) : null, lon:F.lon ? +(+F.lon).toFixed(5) : null, src, l: src==="own" ? "" : $("#ownL").value.trim(),
      note:$("#ownN").value.trim(), by:ownBy(), k: x ? (x.kinds||["lokal"]).slice(0,4) : [$("#ownK").value]});
    close(); toast("Empfehlung gespeichert"); };
  if (cur) $("#ownDel").onclick = () => { ownSave(cur.id, {c:cityKey(), del:1}); close(); toast("Empfehlung entfernt"); };
}

{ const st = document.createElement("style"); st.textContent = `
.ofl{display:block;font-size:.85rem;color:var(--muted);margin:10px 0 0}
.ofl input,.ofl select,.ofl textarea{display:block;width:100%;box-sizing:border-box;margin-top:4px;font:inherit;color:var(--ink);background:var(--surface2);border:1px solid var(--line);border-radius:10px;padding:9px 10px}
.gsrow .gnote{color:var(--ink);font-style:italic}
.ownadd{margin:6px 0 10px}`; document.head.appendChild(st); }

// Knöpfe: „Empfehlen“ im aufgeklappten Lokal, „Lokal empfehlen“ in Pause machen
document.addEventListener("click", e => {
  const b = e.target.closest("[data-rec],#ownAdd"); if (!b) return; e.preventDefault(); e.stopPropagation();
  if (b.id === "ownAdd") return ownForm(null);
  const x = (PAUSE.items||[]).find(y => y.id === b.dataset.rec) || (LF.items||[]).find(y => y.id === b.dataset.rec); if (x) ownForm(x);
}, true);
