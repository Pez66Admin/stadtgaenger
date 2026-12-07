/* ---------- 22. Ohne Tab „Karte“: alles auf der Karte unter Entdecken ----------
   Der Tab Karte entfällt (Pez, 2026-12-07). Was nur dort ging, kann jetzt die Entdecken-Karte:
   Startpunkt auf der Karte wählen und die Herzen ♥ für Lieblingsorte. Aufrufe von show("map")
   (Startseite „Alle Orte auf der Karte“, Tour planen „Auf der Karte wählen“) führen zu Entdecken. */
{ const st = document.createElement("style");
  st.textContent = `nav.tabs .in{grid-template-columns:repeat(3,1fr)}
nav.tabs .in.five{grid-template-columns:repeat(4,1fr)}
#mapList.picking{outline:3px solid var(--saffron);outline-offset:2px}`;
  document.head.appendChild(st);
  $('nav.tabs button[data-v="map"]')?.remove();

  const baseShow = show;
  show = function(v, ...rest){
    if (v === "map"){
      v = "list";
      if (!S.listMap){ S.listMap = true; store.set("listMap", true); }
      const pick = S.pickMode;
      const r = baseShow.call(this, v, ...rest);
      S.pickMode = pick;
      setTimeout(() => { renderListMap(); $("#mapList")?.scrollIntoView({block:"center"}); }, 60);
      return r;
    }
    return baseShow.call(this, v, ...rest);
  };

  const lmFavs = () => {
    if (!mapList?.map || !window.LEAF || !S.city) return;
    mapList.favL ??= LEAF.layerGroup().addTo(mapList.map); mapList.favL.clearLayers();
    cityFavs().forEach(f => LEAF.marker([f.lat, f.lon], {zIndexOffset:900, icon:LEAF.divIcon({className:"", iconSize:[22,22], iconAnchor:[-4,26], html:'<span class="favpin">♥</span>'})})
      .addTo(mapList.favL).bindTooltip(esc(f.n), {className:"pinlabel"}).on("click", () => { if (f.t==="p") openDetail(f.id); else window.open(navLink(f,"walk"), "_blank"); }));
  };
  // Herz gesetzt oder entfernt: Herzen auf der Entdecken-Karte sofort anpassen
  document.addEventListener("click", e => { if (e.target.closest("[data-fav]")) setTimeout(lmFavs, 0); }, true);

  const baseRLM = renderListMap;
  renderListMap = function(){
    const r = baseRLM.apply(this, arguments);
    const box = $("#mapList"); box?.classList.toggle("picking", !!S.pickMode);
    if (S.pickMode && $("#lmNote")) $("#lmNote").textContent = "Tippe auf die Karte, um den Start zu setzen";
    if (!mapList || !$("#v-list").classList.contains("on")) return r;
    mapList.onBg = (x, y) => { if (!S.pickMode) return; $("#mapList")?.classList.remove("picking"); setStartFromXY(x, y); };
    lmFavs();
    return r;
  };
}
