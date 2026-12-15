/* ---------- Entdecken: Umschalter Liste | Karte (Audit B5) ----------
   Ersetzt „Karte groß“ und „Ausblenden“. Liste (Standard): keine Karte, die Orte stehen direkt unter der Suche.
   Karte: die Karte füllt den freien Bildschirm bis zur unteren Leiste, die Liste folgt darunter.
   Intern bleibt S.listMap der Schalter, den renderListMap() und show("map") (ohnekarte.js) schon kennen;
   gemerkt wird die Wahl unter „lmView“, damit alle zunächst mit der Liste starten. */
{ const st = document.createElement("style"); st.textContent = `
#lmSeg button{padding:6px 14px;font-size:.88rem}
#lmToggle,#lmBig{display:none!important}`; document.head.appendChild(st); }

S.listMap = store.get("lmView", "list") === "map";
function lmSet(v){ S.listMap = v === "map"; store.set("lmView", v); store.set("listMap", S.listMap); renderListMap();
  if (S.listMap) setTimeout(() => $("#mapList")?.scrollIntoView({block:"nearest", behavior:"smooth"}), 80); }
function lmLayout(){
  const t = $("#lmToggle"); if (!t || $("#lmSeg")) return;
  const seg = document.createElement("div"); seg.className = "seg"; seg.id = "lmSeg"; seg.setAttribute("role", "group"); seg.setAttribute("aria-label", "Ansicht");
  seg.innerHTML = `<button type="button" data-v="list">☰ Liste</button><button type="button" data-v="map">🗺️ Karte</button>`;
  ($("#lmBig")?.parentElement || t).insertAdjacentElement("beforebegin", seg);
  seg.onclick = e => { const b = e.target.closest("button"); if (b) lmSet(b.dataset.v); };
}
// Kartenhöhe: im Kartenmodus der freie Platz bis zur unteren Leiste (mindestens 300 px)
function lmSize(){
  const box = $("#mapList"); if (!box) return;
  if (!S.listMap){ box.style.height = ""; return; }
  const nav = document.querySelector("nav.tabs"), navH = nav ? nav.getBoundingClientRect().height : 64;
  const top = box.getBoundingClientRect().top + (document.body.scrollTop || 0) + (window.scrollY || 0);
  box.style.height = Math.max(300, Math.round(window.innerHeight - navH - top - 16)) + "px";
}
{ const base = renderListMap; renderListMap = function(){
    lmLayout();
    const box = $("#mapList"); if (box){ box.hidden = !S.listMap; lmSize(); }
    const r = base.apply(this, arguments);
    $("#lmSeg")?.querySelectorAll("button").forEach(b => b.setAttribute("aria-pressed", String((b.dataset.v === "map") === !!S.listMap)));
    if (S.listMap) setTimeout(() => { try { mapList?.map?.invalidateSize(); } catch(e){} }, 50);
    return r; }; }
addEventListener("resize", () => { if (S.listMap && S.view === "list"){ lmSize(); try { mapList?.map?.invalidateSize(); } catch(e){} } });
lmLayout();
