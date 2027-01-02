/* ---------- 21. Tour planen: „Muss dabei sein“ (Pflicht-Orte) ----------
   Eine oder mehrere Sehenswürdigkeiten fest in die Tour nehmen. Sie werden zuerst eingeplant,
   auch wenn ihre Art oder ihr Viertel abgewählt ist; der Rest der Tour füllt sich drumherum.
   Auswahl: Zeile „Muss dabei sein“ in Tour planen (Blatt mit Suche und Sternen) oder Stern-Knopf auf der Ortsseite.
   Gespeichert je Stadt auf dem Gerät (Store "pflicht-<stadt>"). planCore ruft pflichtPois() auf. */
{ const st = document.createElement("style"); st.textContent = `
.pfstar{display:inline-flex;white-space:nowrap;align-items:center;gap:5px;border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:5px 11px;font:inherit;font-size:.85rem;font-weight:600}
.pfstar.on{background:#F6C344;border-color:#E0A800;color:#3A2A00}
.pfsearch{width:100%;border:1px solid var(--line);background:var(--bg);border-radius:12px;padding:10px 12px;font:inherit;font-size:.95rem;color:var(--ink);margin-top:6px}
.pflist{margin-top:8px}
.pfrow{display:flex;align-items:center;gap:10px;padding:8px 2px;border-bottom:1px solid var(--line)}
.pfrow .ic{flex:none;width:30px;height:30px;border-radius:9px;display:grid;place-items:center;background:color-mix(in srgb,var(--cc) 16%,transparent);color:var(--cc)}
.pfrow .nm{flex:1;min-width:0}
.pfrow .nm b{display:block;font-weight:600;font-size:.92rem;line-height:1.3}
.pfrow .nm small{color:var(--muted);font-size:.75rem}
.pfrow .tg{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--surface);font-size:1.25rem;line-height:1;color:var(--muted)}
.pfrow .tg[aria-pressed="true"]{background:#F6C344;border-color:#E0A800;color:#3A2A00}
.pfgh{font-size:.72rem;letter-spacing:.06em;text-transform:uppercase;color:var(--muted);margin:14px 0 2px;font-weight:700}
.tsum .pfs{color:#C98F00;margin-right:4px}
.stop .pfmark{color:#C98F00;margin-left:4px}`; document.head.appendChild(st); }

S.pflicht = new Set();
const pfKey = () => "pflicht-" + (S.city?.id || "");
function pfLoad(){ S.pflicht = new Set(S.city ? store.get(pfKey(), []) : []); }
function pfSave(){ store.set(pfKey(), [...S.pflicht]); }
function pflichtSet(){ return S.pflicht; }
function pfToggle(id){ S.pflicht.has(id) ? S.pflicht.delete(id) : S.pflicht.add(id); pfSave(); pfRender(); }
// Für planCore: Pflicht-Orte, die noch offen sind (nicht Start, nicht Ziel, nicht schon gesehen)
function pflichtPois(start, ret){
  return [...S.pflicht].map(poiById).filter(p => p && !p.evt && p.id !== start?.id && !(ret && ret.id === p.id) && !S.done[S.city.id+":"+p.id]);
}

function pfRender(){
  if (!S.city) return;
  // Zeile in Tour planen, direkt unter „Was kommt in die Tour?“
  const what = $("#tsWhatBtn")?.closest(".field"); if (!what) return;
  let f = $("#pfField");
  if (!f){ f = document.createElement("div"); f.className = "field"; f.id = "pfField";
    f.innerHTML = `<span>Muss dabei sein</span><button class="tsum" type="button" id="tsPfBtn"><span class="tx"></span><span class="go">Auswählen</span></button>`;
    const sh = tSheet("tsPf", "Muss dabei sein"), body = sh.querySelector(".tbody");
    body.innerHTML = `<p class="note" style="margin:4px 0 0">Diese Orte kommen auf jeden Fall in die Tour, auch wenn ihre Art oder ihr Viertel nicht gewählt ist. Die übrigen Stopps plant die App drumherum.</p>
      <input class="pfsearch" id="pfQ" type="search" enterkeyhint="search" placeholder="Ort suchen …" autocomplete="off"><div class="pflist" id="pfList"></div>`;
    body.addEventListener("click", e => { const b = e.target.closest("[data-pf]"); if (!b) return; e.stopPropagation();
      if (b.dataset.pf === "*"){ S.pflicht.clear(); pfSave(); pfRender(); } else pfToggle(+b.dataset.pf); });
    body.querySelector("#pfQ").addEventListener("input", pfList);
    f.querySelector("#tsPfBtn").onclick = () => { $("#pfQ").value = ""; pfList(); tOpen("tsPf"); };
    document.addEventListener("keydown", e => { if (e.key==="Escape") sh.hidden = true; }); }
  if (what.nextElementSibling !== f) what.after(f);
  const ps = [...S.pflicht].map(poiById).filter(Boolean);
  $("#tsPfBtn .tx").innerHTML = ps.length
    ? `<span class="pfs">★</span><b>${esc(ps.map(p => p.n).join(", "))}</b><br>${ps.length} ${ps.length===1 ? "Pflicht-Ort" : "Pflicht-Orte"}, der Rest wird drumherum geplant`
    : `<b>Keine Pflicht-Orte</b><br>Orte festlegen, die sicher in die Tour kommen`;
  if (!$("#tsPf")?.hidden) pfList();
  // Knopf auf der Ortsseite aktualisieren
  const db = $("#pfDetail"); if (db){ const on = S.pflicht.has(+db.dataset.id); db.classList.toggle("on", on); db.innerHTML = on ? "★ Muss dabei" : "☆ Muss dabei"; }
}
function pfList(){
  const box = $("#pfList"); if (!box) return;
  const q = ($("#pfQ")?.value || "").trim().toLowerCase();
  const all = S.city.pois.filter(p => !p.evt && (!q || p.n.toLowerCase().includes(q)));
  const row = p => { const on = S.pflicht.has(p.id); return `<div class="pfrow" style="--cc:var(--c-${p.c})"><span class="ic">${icon(p.c, 18)}</span>
    <span class="nm"><b>${esc(p.n)}</b><small>${esc(catName(p.c))}${p.r===3 ? " · Höhepunkt" : p.g ? " · Geheimtipp" : ""}</small></span>
    <button class="tg" type="button" data-pf="${p.id}" aria-pressed="${on}" aria-label="${on ? "Nicht mehr Pflicht" : "Muss in die Tour"}">${on ? "★" : "☆"}</button></div>`; };
  const sel = all.filter(p => S.pflicht.has(p.id)), rest = all.filter(p => !S.pflicht.has(p.id)).sort((a,b) => b.r - a.r || a.n.localeCompare(b.n));
  box.innerHTML = (sel.length ? `<div class="pfgh">Muss dabei sein (${sel.length}) <button type="button" class="linkbtn" data-pf="*" style="margin-left:6px;text-transform:none;letter-spacing:0">alle entfernen</button></div>` + sel.map(row).join("") : "") +
    (rest.length ? `<div class="pfgh">${q ? "Treffer" : "Alle Orte, Höhepunkte zuerst"}</div>` + rest.map(row).join("") : (sel.length ? "" : `<p class="note">Kein Ort gefunden.</p>`));
}

/* Stern-Knopf auf der Ortsseite */
{ const baseOD = openDetail;
  openDetail = function(id, inTour){ const r = baseOD(id, inTour); const p = poiById(id); const bar = $("#sheet .bar");
    if (p && !p.evt && bar && !bar.querySelector("#pfDetail")){ const b = document.createElement("button"); b.type = "button"; b.id = "pfDetail"; b.className = "pfstar"; b.dataset.id = id; b.style.marginRight = "6px";
      b.onclick = () => { pfToggle(id); toast(S.pflicht.has(id) ? `${p.n} kommt sicher in deine nächste Tour` : `${p.n} ist kein Pflicht-Ort mehr`); };
      const sp = bar.querySelector(".sp"); sp ? sp.after(b) : bar.appendChild(b); pfRender(); }
    return r; };
}
/* Stern bei Pflicht-Orten in der fertigen Tour */
{ const baseRT = renderTour;
  renderTour = function(){ const r = baseRT(); document.querySelectorAll("#tourOut .stop button.card[data-open]").forEach(c => {
      if (S.pflicht.has(+c.dataset.open) && !c.querySelector(".pfmark")){ const s = document.createElement("span"); s.className = "pfmark"; s.title = "Pflicht-Ort"; s.textContent = "★"; c.querySelector("b")?.append(s); } });
    return r; };
}
/* Stadtwechsel: Pflicht-Orte der neuen Stadt laden */
{ const baseSC = setCity; setCity = function(city, keepHash){ S.pflicht = new Set(city?.id ? store.get("pflicht-"+city.id, []) : []); const r = baseSC(city, keepHash); pfRender(); return r; }; }
{ const baseRTC = renderTourCats; renderTourCats = function(){ baseRTC(); pfRender(); }; }
pfLoad(); pfRender();
