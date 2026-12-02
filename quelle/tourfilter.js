/* ---------- 19. Tour planen: übersichtlich wie Entdecken ----------
   Sichtbar bleiben Zeit, Start, Startzeit und Ende. Darunter zwei kurze Zeilen:
   „Was kommt in die Tour?“ (Filter-Knopf, Blatt mit Kacheln, Auswahl Klassiker/Gemischt/Abseits, Besuchtes auslassen)
   und „Unterwegs“ (Tempo, Fortbewegung, Laufen bis, Navigation in einem zweiten Blatt).
   Die vorhandenen Felder werden nur ins Blatt verschoben, ihre Logik bleibt unverändert. */
{ const st = document.createElement("style"); st.textContent = `
.tsum{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:1px solid var(--line);background:var(--surface);border-radius:14px;padding:10px 12px;color:var(--ink);font:inherit;margin-top:4px}
.tsum .tx{flex:1;min-width:0;font-size:.88rem;line-height:1.45;color:var(--muted)}
.tsum .tx b{color:var(--ink);font-weight:600}
.tsum .go{color:var(--teal);font-weight:600;font-size:.88rem;white-space:nowrap}
.tsum .dots{display:inline-flex;gap:3px;margin-right:6px;vertical-align:1px}
.tsum .dots i{width:8px;height:8px;border-radius:50%;background:var(--cc)}
.tsum.warn .tx b{color:var(--warn)}
.fsheet .ftile small{display:block;font-size:.68rem;color:var(--muted);margin-top:1px}
.fsheet .field{margin-top:14px}
.fsheet .tbody > .field:first-child{margin-top:6px}
#tsSights .fgrid{margin-top:2px}`; document.head.appendChild(st); }

function tSheet(id, title){
  let fs = document.getElementById(id); if (fs) return fs;
  fs = document.createElement("div"); fs.id = id; fs.className = "fsheet"; fs.hidden = true;
  fs.setAttribute("role","dialog"); fs.setAttribute("aria-modal","true"); fs.setAttribute("aria-label", title);
  fs.innerHTML = `<div class="dim"></div><div class="pan"><div class="grab"></div><div class="top"><h3>${esc(title)}</h3><button class="done" type="button">Fertig</button></div><div class="tbody"></div></div>`;
  fs.addEventListener("click", e => { if (e.target.classList.contains("dim") || e.target.closest(".done")) fs.hidden = true; setTimeout(tSumRender, 0); });
  fs.addEventListener("change", () => setTimeout(tSumRender, 0));
  document.body.appendChild(fs); return fs;
}
function tOpen(id){ const fs = document.getElementById(id); if (!fs) return; fs.hidden = false; fs.classList.add("op"); fs.querySelector(".pan").scrollTop = 0; setTimeout(() => fs.classList.remove("op"), 400); }
document.addEventListener("keydown", e => { if (e.key==="Escape") document.querySelectorAll("#tsWhat,#tsWay").forEach(x => x.hidden = true); });

const tField = sel => $(sel)?.closest(".field");
const tPressed = id => $(`#${id} [aria-pressed="true"]`)?.textContent.trim() || "";

function tourLayout(){
  const pl = $("#planner"); if (!pl || $("#tsWhatBtn")) return;
  const end = tField("#endSel"), plan = $("#btnPlan")?.closest(".row");
  // Ende der Tour direkt unter Startzeit
  tField("#startTime")?.after(end);
  // „Was kommt in die Tour?“
  const what = document.createElement("div"); what.className = "field";
  what.innerHTML = `<span>Was kommt in die Tour?</span><button class="tsum" type="button" id="tsWhatBtn"><span class="tx"></span><span class="go">Filter</span></button>`;
  const way = document.createElement("div"); way.className = "field";
  way.innerHTML = `<span>Unterwegs</span><button class="tsum" type="button" id="tsWayBtn"><span class="tx"></span><span class="go">Ändern</span></button>`;
  end.after(what); what.after(way);
  // Blatt 1: Arten (Kacheln), Auswahl der Orte, Besuchtes auslassen
  const s1 = tSheet("tsWhat", "Was kommt in die Tour?"), b1 = s1.querySelector(".tbody");
  const cats = tField("#tourCats"); cats.id = "tsSights";
  $("#tcAll")?.closest(".row") && ($("#tcAll").closest(".row").style.display = "none");
  const note = $("#tcNote"); if (note){ const w = document.createElement("div"); w.style.marginTop = "8px"; w.appendChild(note); cats.appendChild(w); }
  b1.append(cats, tField("#focus"));
  const skip = $("#skipDone")?.closest("label"); if (skip){ skip.style.marginTop = "16px"; b1.append(skip); }
  // Blatt 2: Tempo, Fortbewegung, Laufen bis, Navigation
  const s2 = tSheet("tsWay", "Unterwegs"), b2 = s2.querySelector(".tbody");
  b2.append(tField("#pace"), tField("#transport"), $("#walkMaxField"), tField("#navApp"));
  // veralteter Hinweis (Tour hat eigene Arten)
  [...pl.querySelectorAll(":scope > p.note")].forEach(p => { if (/unter Entdecken/.test(p.textContent)) p.remove(); });
  plan && way.after(plan);
  $("#tsWhatBtn").onclick = () => tOpen("tsWhat");
  $("#tsWayBtn").onclick = () => tOpen("tsWay");
  renderTourCats(); tSumRender();
}

function tSumRender(){
  const wb = $("#tsWhatBtn"), yb = $("#tsWayBtn"); if (!wb || !S.city) return;
  const counts = {}; S.city.pois.forEach(p => counts[p.c] = (counts[p.c]||0) + 1);
  const ks = Object.keys(CATS).filter(k => counts[k]), on = ks.filter(k => S.tourCats.has(k));
  const n = S.city.pois.filter(p => S.tourCats.has(p.c)).length;
  wb.classList.toggle("warn", !on.length);
  wb.querySelector(".tx").innerHTML = !on.length ? `<b>Keine Art gewählt</b>` :
    `<span class="dots">${on.map(k=>`<i style="--cc:var(--c-${k})"></i>`).join("")}</span><b>${on.length===ks.length ? "Alle Arten" : `${on.length} von ${ks.length} Arten`}</b> · ${n} Orte<br>${esc(tPressed("focus"))}${$("#skipDone")?.checked ? " · Besuchtes auslassen" : ""}`;
  const walk = S.transport === "walk";
  yb.querySelector(".tx").innerHTML = `<b>${esc(tPressed("pace"))}</b> · ${walk ? "Nur zu Fuß" : "Zu Fuß + Verkehrsmittel"}${walk ? "" : ` · max. ${esc(tPressed("walkMax"))}`}<br>Navigation: ${esc(tPressed("navApp"))}`;
}

// Arten als Kacheln wie bei Entdecken (mit Anzahl der Orte)
renderTourCats = function(){
  const box = $("#tourCats"); if (!box || !S.city) return;
  const counts = {}; S.city.pois.forEach(p => counts[p.c] = (counts[p.c]||0) + 1);
  const ks = Object.keys(CATS).filter(k => counts[k]), on = ks.filter(k => S.tourCats.has(k)).length;
  const f = box.closest(".field"), lab = f?.querySelector(":scope > span");
  if (lab && f.id === "tsSights" && !f.querySelector(".gh")) lab.outerHTML = `<div class="gh" style="margin-top:4px">🏛️ Arten von Sehenswürdigkeiten <span>${on} von ${ks.length} · <button type="button" data-tall>${on===ks.length ? "Keine" : "Alle"}</button></span></div>`;
  else { const gh = f?.querySelector(".gh"); if (gh) gh.querySelector("span").innerHTML = `${on} von ${ks.length} · <button type="button" data-tall>${on===ks.length ? "Keine" : "Alle"}</button>`; }
  box.className = "fgrid"; box.removeAttribute("style");
  box.innerHTML = ks.map(k => `<button class="ftile" type="button" data-tc="${k}" style="--cc:var(--c-${k})" aria-pressed="${S.tourCats.has(k)}" aria-label="${esc(catName(k))}" title="${esc(catName(k))}">${icon(k, 22)}<span>${esc(FSHORT[k] || catName(k))}</span><small>${counts[k]} ${counts[k]===1?"Ort":"Orte"}</small></button>`).join("");
  box.onclick = e => { const b = e.target.closest("[data-tc]"); if (!b) return; const k = b.dataset.tc;
    S.tourCats.has(k) ? S.tourCats.delete(k) : S.tourCats.add(k); store.set("tourCats",[...S.tourCats]); renderTourCats(); };
  f?.querySelector("[data-tall]")?.addEventListener("click", () => { on===ks.length ? $("#tcNone").click() : $("#tcAll").click(); });
  const n = S.city.pois.filter(p => S.tourCats.has(p.c)).length;
  $("#tcNote").textContent = n ? `${n} von ${S.city.pois.length} Orten kommen in Frage` : "Wähle mindestens eine Art";
  $("#btnPlan").disabled = !n;
  tSumRender();
};
tourLayout();
