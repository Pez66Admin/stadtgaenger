/* ---------- Entdecken: Umschalter Liste | Karte (Audit B5) ----------
   Ersetzt „Karte groß“ und „Ausblenden“. Liste (Standard): keine Karte, die Orte stehen direkt unter der Suche.
   Karte: die Karte füllt den freien Bildschirm bis zur unteren Leiste, die Liste folgt darunter.
   Intern bleibt S.listMap der Schalter, den renderListMap() und show("map") (ohnekarte.js) schon kennen;
   gemerkt wird die Wahl unter „lmView“, damit alle zunächst mit der Liste starten.
   „⤢ Groß“ unten rechts auf der Karte öffnet sie im Vollbild, „✕ Karte verkleinern“ führt zurück (web-extra.js, Abschnitt 13).
   Dazu: Die Schalterzeile (kartenlagen.js, #dsRow) bleibt einzeilig und lässt sich seitlich wischen;
   „an“ ist farbig gefüllt statt mit Schiebeschalter. */
{ const st = document.createElement("style"); st.textContent = `
#lmSeg button{padding:6px 14px;font-size:.88rem}
#lmToggle,#lmBig{display:none!important}
/* Vollbild-Knopf auf der Entdecken-Karte (Pez, 2026-12-25): sonst blendet web-extra.js ihn auf kleinen Karten aus */
#mapList:not(.mfull) > .fsbtn{display:flex!important;left:auto;right:10px;top:auto;bottom:28px;height:42px;padding:0 14px;border:0;border-radius:999px;
  background:var(--surface);color:var(--ink);box-shadow:0 4px 14px rgba(0,0,0,.16)}
#mapList:not(.mfull):has(.livebar:not([hidden])) > .fsbtn{bottom:84px}
/* Im Vollbild den Standort-Hinweis nicht verdecken */
.mapbox.mfull:has(.livebar:not([hidden])) > .fsbtn{bottom:calc(84px + env(safe-area-inset-bottom,0px))}
/* Schalter Sehenswert, Essen, ÖPNV und Geheimtipps in einer wischbaren Zeile statt bis zu drei Zeilen */
#dsRow{flex-wrap:nowrap;overflow-x:auto;scrollbar-width:none;-webkit-overflow-scrolling:touch;margin-left:-16px;margin-right:-16px;padding:2px 16px;
  -webkit-mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent);mask-image:linear-gradient(90deg,#000 calc(100% - 28px),transparent)}
#dsRow::-webkit-scrollbar{display:none}
#dsRow > *{flex:none}
#dsRow .mltg button.sw::after{display:none}
#dsRow .mltg button.sw{padding:7px 10px}
#dsRow .mltg.on{background:var(--teal);border-color:var(--teal)}
#dsRow .mltg.on button{color:var(--teal-ink)}
#dsRow .mltg.on button.fi{border-left-color:color-mix(in srgb,var(--teal-ink) 35%,transparent)}
#dsRow::after{content:"";flex:none;width:12px}`; document.head.appendChild(st); }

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
