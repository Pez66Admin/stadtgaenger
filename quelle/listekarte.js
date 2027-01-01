/* ---------- Entdecken: Umschalter Liste | Karte (Audit B5) ----------
   Ersetzt „Karte groß“ und „Ausblenden“. Liste (Standard): keine Karte, die Orte stehen direkt unter der Suche.
   Karte: die Karte füllt den freien Bildschirm bis zur unteren Leiste, die Liste folgt darunter.
   Intern bleibt S.listMap der Schalter, den renderListMap() und show("map") (ohnekarte.js) schon kennen;
   gemerkt wird die Wahl unter „lmView“, damit alle zunächst mit der Liste starten.
   „⤢ Groß“ unten rechts auf der Karte öffnet sie im Vollbild, „✕ Karte verkleinern“ führt zurück (web-extra.js, Abschnitt 13).
   Dazu: Die Schalter (kartenlagen.js, #dsRow) stehen als festes Raster mit zwei Spalten (Bereich | Zusatzfilter), alle immer sichtbar,
   kein seitliches Wischen (Pez, 2027-01-01); „an“ ist farbig gefüllt statt mit Schiebeschalter. */
{ const st = document.createElement("style"); st.textContent = `
#lmSeg button{padding:6px 14px;font-size:.88rem}
#lmToggle,#lmBig{display:none!important}
/* Vollbild-Knopf auf der Entdecken-Karte (Pez, 2026-12-25): sonst blendet web-extra.js ihn auf kleinen Karten aus */
#mapList:not(.mfull) > .fsbtn{display:flex!important;left:auto;right:10px;top:auto;bottom:28px;height:42px;padding:0 14px;border:0;border-radius:999px;
  background:var(--surface);color:var(--ink);box-shadow:0 4px 14px rgba(0,0,0,.16)}
#mapList:not(.mfull):has(.livebar:not([hidden])) > .fsbtn{bottom:84px}
/* Im Vollbild den Standort-Hinweis nicht verdecken */
.mapbox.mfull:has(.livebar:not([hidden])) > .fsbtn{bottom:calc(84px + env(safe-area-inset-bottom,0px))}
/* Links die Bereiche, rechts daneben ihr Zusatzfilter (Geheimtipps, Empfehlungen); ab 700 px alles nebeneinander */
#dsRow{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
#dsRow > *{min-width:0;width:100%;box-sizing:border-box}
#dsRow:not(.solo) > .mltg{grid-column:1}
#dsRow .mltg button.sw::after{display:none}
#dsRow .mltg button.sw{flex:1;min-width:0;padding:10px 0 10px 10px;white-space:nowrap}
#dsRow .mltg button.fi{flex:none;padding:6px 9px}
#dsRow .gembtn{justify-content:flex-start;padding:10px;white-space:nowrap}
#dsRow .gembtn svg{flex:none}
#dsRow .mltg.on{background:var(--teal);border-color:var(--teal)}
#dsRow .mltg.on button{color:var(--teal-ink)}
#dsRow .mltg.on button.fi{border-left-color:color-mix(in srgb,var(--teal-ink) 35%,transparent)}
@media (min-width:700px){#dsRow{display:flex;flex-wrap:wrap}#dsRow > *{width:auto}#dsRow .mltg button.sw{padding-right:10px}}
@media (max-width:359px){#dsRow{gap:6px}#dsRow .mltg button.sw,#dsRow .gembtn{font-size:.78rem;gap:4px;padding-left:7px;padding-right:0}#dsRow .mltg button.fi{padding:6px 5px}}`; document.head.appendChild(st); }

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
