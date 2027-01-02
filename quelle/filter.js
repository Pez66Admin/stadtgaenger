/* ---------- 18. Entdecken: ein Filter-Knopf mit Auswahlblatt (Sehenswürdigkeiten und Essen & Trinken gleich dargestellt) ----------
   Oben nur „Filter“ und „Geheimtipps“, darunter eine Zeile mit farbigen Punkten, was gerade an ist.
   Das Blatt zeigt beide Gruppen als gleiche Kachel-Raster mit „Alle“ und die Bewertungsgrenze.
   Die alten Chip-Zeilen (#chips, #fchips) bleiben unsichtbar im Code, damit die übrige Logik unverändert läuft. */
{ const st = document.createElement("style"); st.textContent = `
#chips,#fchips{display:none!important}
.fbar{display:flex;gap:8px;align-items:center;margin-top:12px;flex-wrap:wrap}
.fbar .btn{gap:8px}
.fbar .fbtn{border-color:var(--teal);color:var(--teal)}
.fbar .fbtn .bdg{background:var(--teal);color:var(--teal-ink);border-radius:999px;padding:0 7px;font-size:.75rem;font-weight:700;line-height:1.5}
.fbar .gembtn[aria-pressed="true"]{background:var(--saffron);border-color:var(--saffron);color:#1b1300}
.fsum{font-size:.82rem;color:var(--muted);margin:8px 0 10px;line-height:1.6}
.fsum div{display:flex;align-items:center;gap:6px;flex-wrap:wrap}
.fsum .dots{display:inline-flex;gap:3px}
.fsum .dots i{width:8px;height:8px;border-radius:50%;background:var(--cc)}
.fsum .none{color:var(--warn)}
.fsheet{position:fixed;inset:0;z-index:50;display:flex;flex-direction:column;justify-content:flex-end}
.fsheet .dim{position:absolute;inset:0;background:rgba(0,0,0,.5)}
.fsheet.op .dim{animation:fsFade .2s}.fsheet.op .pan{animation:fsUp .22s ease-out}
.fsheet .pan{position:relative;background:var(--surface);border-top:1px solid var(--line);border-radius:22px 22px 0 0;max-height:88vh;overflow-y:auto;-webkit-overflow-scrolling:touch;
  padding:8px max(16px,env(safe-area-inset-right,0px)) calc(18px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px));max-width:760px;width:100%;margin:0 auto;box-sizing:border-box}
.fsheet .grab{width:40px;height:5px;border-radius:3px;background:var(--line);margin:0 auto 6px}
.fsheet .top{display:flex;justify-content:space-between;align-items:center;margin:2px 0 4px}
.fsheet .top h3{font-size:1.1rem}
.fsheet .done{border:0;background:none;color:var(--teal);font-weight:600;font-size:.95rem;padding:6px 0 6px 12px}
.fsheet .gh{display:flex;justify-content:space-between;align-items:center;margin:14px 0 8px;font-weight:600;font-size:.95rem}
.fsheet .gh span{font-weight:400;font-size:.82rem;color:var(--muted)}
.fsheet .gh button{border:0;background:none;color:var(--teal);font-size:.82rem;font-weight:600;padding:4px 0 4px 6px}
.fgrid{display:grid;grid-template-columns:repeat(4,1fr);gap:7px}
.ftile{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:flex-start;gap:3px;min-height:66px;border:1px solid var(--line);border-radius:12px;background:transparent;color:var(--ink);padding:9px 3px 7px;font-size:.74rem;line-height:1.2;text-align:center;opacity:.45}
.ftile .e{font-size:1.25rem;line-height:22px;height:22px}
.ftile svg{color:var(--cc)}
.ftile[aria-pressed="true"]{opacity:1;border-color:var(--cc);background:color-mix(in srgb,var(--cc) 14%,var(--surface))}
.ftile[aria-pressed="true"]::after{content:"";position:absolute;top:6px;right:6px;width:6px;height:6px;border-radius:50%;background:var(--cc)}
.fsheet .foot{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;margin-top:16px}
@keyframes fsUp{from{transform:translateY(40px);opacity:.4}}
@keyframes fsFade{from{opacity:0}}
@media (prefers-reduced-motion: reduce){.fsheet.op .pan,.fsheet.op .dim{animation:none}}`; document.head.appendChild(st); }

const FSHORT = {tempel:"Religiöse Orte", kolonial:"Geschichte", museum:"Museen", streetart:"Kunst", essen:"Märkte", viertel:"Viertel", spaziergang:"Spazier­gänge", aussicht:"Aussicht",
  street:"Streetfood", lokal:"Restaurant", fein:"Fein essen", cafe:"Café", sweet:"Süßes", eis:"Eis", snack:"Snack", bar:"Wein & Bar"};
const fSightKeys = () => { const p = new Set((S.city?.pois||[]).map(x=>x.c)); return Object.keys(CATS).filter(k => p.has(k)); };
let fShows = () => ({sights: S.lmode==="sights" || S.lmode==="both", food: S.lmode==="food" || S.lmode==="both"});

function fApplySights(){ store.set("cats",[...S.cats]); renderChips(); renderList(); renderMapAll(); }
function fApplyFood(){ store.set("listFood", [...LF.cats]); renderChips(); listFoodRender(); renderListMap(); listFoodLoad(); }

function fbarRender(){
  const chips = $("#chips"); if (!chips || !S.city) return;
  let bar = $("#fbar");
  if (!bar){ bar = document.createElement("div"); bar.id = "fbar";
    bar.innerHTML = `<div class="fbar"><button class="btn fbtn" type="button" id="fOpen"></button><button class="btn gembtn" type="button" id="fGem"></button></div><div class="fsum" id="fSum"></div>`;
    bar.querySelector("#fOpen").onclick = fSheetOpen;
    bar.querySelector("#fGem").onclick = () => { S.gemOnly = !S.gemOnly; renderChips(); renderList(); renderMapAll(); };
    bar.querySelector("#fSum").onclick = fSheetOpen; }
  chips.before(bar);
  const sh = fShows(), sk = fSightKeys(), sOn = sk.filter(k => S.cats.has(k)), fOn = PK.filter(x => LF.cats.has(x.k));
  const n = (sh.sights ? sOn.length : 0) + (sh.food ? fOn.length : 0);
  bar.querySelector("#fOpen").innerHTML = `<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 6h16 M7 12h10 M10 18h4"/></svg>Filter <span class="bdg">${n}</span>`;
  const gem = bar.querySelector("#fGem"), hasGem = sh.sights && S.city.pois.some(p=>p.g);
  gem.hidden = !hasGem; gem.setAttribute("aria-pressed", !!S.gemOnly);
  gem.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.5 6.7 19.4l1.2-6L3.4 9.3l6-.7z"/></svg>${S.gemOnly ? "Nur Geheimtipps" : "Geheimtipps"}`;
  const line = (cols, all, allTxt, label) => `<div>${cols.length ? `<span class="dots">${cols.map(c=>`<i style="--cc:${c}"></i>`).join("")}</span>` : ""}<span${cols.length?"":' class="none"'}>${cols.length===all ? allTxt : `${cols.length} von ${all} ${label}`}</span></div>`;
  bar.querySelector("#fSum").innerHTML =
    (sh.sights ? line(sOn.map(k=>`var(--c-${k})`), sk.length, "Alle Sehenswürdigkeiten", "Sehenswürdigkeiten") : "") +
    (sh.food ? line(fOn.map(x=>x.c), PK.length, "Alles Essen & Trinken", "Arten Essen & Trinken") : "");
}

function fSheetOpen(){
  let fs = $("#fSheet");
  if (!fs){ fs = document.createElement("div"); fs.id = "fSheet"; fs.className = "fsheet"; fs.setAttribute("role","dialog"); fs.setAttribute("aria-modal","true"); fs.setAttribute("aria-label","Filter");
    document.body.appendChild(fs);
    fs.onclick = e => {
      if (e.target.classList.contains("dim") || e.target.closest(".done")) return fSheetClose();
      const t = e.target.closest("[data-fs],[data-ff],[data-all],[data-gs]"); if (!t) return;
      if (t.dataset.gs){ toggleGuideSrc(t.dataset.gs); fApplyFood(); fSheetRender(); return; }
      if (t.dataset.fs){ const k = t.dataset.fs; S.cats.has(k) ? S.cats.delete(k) : S.cats.add(k); fApplySights(); }
      else if (t.dataset.ff){ const k = t.dataset.ff; LF.cats.has(k) ? LF.cats.delete(k) : LF.cats.add(k); fApplyFood(); }
      else if (t.dataset.all==="s"){ const sk = fSightKeys(), all = sk.every(k => S.cats.has(k)); sk.forEach(k => all ? S.cats.delete(k) : S.cats.add(k)); fApplySights(); }
      else if (t.dataset.all==="f"){ const all = PK.every(x => LF.cats.has(x.k)); LF.cats = new Set(all ? [] : PK.map(x=>x.k)); fApplyFood(); }
      fSheetRender(); };
    fs.onchange = e => { if (e.target.id==="fsMin"){ setMin(e.target.value); listFoodRender(); renderListMap(); }
      if (e.target.id==="fsOpen"){ setOpenOnly(e.target.checked); listFoodRender(); renderListMap(); }
      if (e.target.id==="fsGuide"){ setGuideOnly(e.target.checked); fApplyFood(); fSheetRender(); } };
    document.addEventListener("keydown", e => { if (e.key==="Escape" && $("#fSheet") && !$("#fSheet").hidden) fSheetClose(); }); }
  fs.hidden = false; fs.classList.add("op"); fSheetRender(); setTimeout(() => fs.classList.remove("op"), 400);
}
function fSheetClose(){ const fs = $("#fSheet"); if (fs) fs.hidden = true; }
function fSheetRender(){
  const fs = $("#fSheet"); if (!fs || fs.hidden) return;
  const sh = fShows(), sk = fSightKeys(), sOn = sk.filter(k => S.cats.has(k)).length, fOn = PK.filter(x => LF.cats.has(x.k)).length;
  const tile = (attr, k, col, ico, full, on) => `<button class="ftile" type="button" ${attr}="${k}" style="--cc:${col}" aria-pressed="${on}" aria-label="${esc(full)}" title="${esc(full)}">${ico}<span>${esc(FSHORT[k] || full)}</span></button>`;
  const head = (ic, t, on, all, w) => `<div class="gh">${ic} ${t} <span>${on} von ${all} · <button type="button" data-all="${w}">${on===all ? "Keine" : "Alle"}</button></span></div>`;
  const pan = fs.querySelector(".pan"), y = pan ? pan.scrollTop : 0;
  fs.innerHTML = `<div class="dim"></div><div class="pan"><div class="grab"></div>
    <div class="top"><h3>Was willst du sehen?</h3><button class="done" type="button">Fertig</button></div>
    ${sh.sights ? head("🏛️", "Sehenswürdigkeiten", sOn, sk.length, "s") + `<div class="fgrid">${sk.map(k => tile("data-fs", k, `var(--c-${k})`, icon(k, 22), catName(k), S.cats.has(k))).join("")}</div>` : ""}
    ${sh.food ? head("🍜", "Essen & Trinken", fOn, PK.length, "f") + `<div class="fgrid">${PK.map(x => tile("data-ff", x.k, x.c, `<span class="e">${PICON[x.k]}</span>`, x.n, LF.cats.has(x.k))).join("")}</div>` : ""}
    ${sh.food && hasRecs() ? `<label class="gswitch"><span>Nur Lokale aus Restaurantführern und Tipps</span><input type="checkbox" id="fsGuide" ${GF.only?"checked":""}></label>
      ${GF.only ? `<div class="gh">Empfohlen von</div><div class="fgrid">${[...guideSrcs(), ...((S.city.food||[]).length?["tip"]:[])].map(k => { const G = GSRC[k] || {n:"Tipps", i:"✎", c:"#D99A12"};
        return `<button class="ftile" type="button" data-gs="${k}" style="--cc:${G.c}" aria-pressed="${!GF.off.has(k)}"><span class="e">${G.i}</span><span>${esc(G.n)}</span></button>`; }).join("")}</div>` : ""}` : ""}
    ${sh.food ? `<label class="gswitch"><span>Nur jetzt geöffnete Lokale</span><input type="checkbox" id="fsOpen" ${PAUSE.open?"checked":""}></label>` : ""}
    ${sh.food && LF.hasG ? `<div class="foot">${minSel("fsMin")}</div>` : ""}</div>`;
  fs.querySelector(".pan").scrollTop = y;
}

{ const baseRC = renderChips, baseLM = lmApply;
  renderChips = function(){ baseRC(); fbarRender(); };
  lmApply = function(){ baseLM(); fbarRender(); fSheetRender(); };
  if ($("#chips")?.children.length) fbarRender();
}
