/* ---------- 23. Eigener Tab für den aktuellen Tour-Stopp ----------
   Pez, 2026-12-12: Während einer Tour bleibt der Tab „Tour“ bei Karte und Stationsliste.
   Die Seite des gerade geöffneten Stopps bekommt einen eigenen Tab in der Tab-Leiste
   (Buchstabe des Stopps + Name des Orts). So kann man zwischen Tour und Stopp hin und her springen.
   Der Tab bleibt, bis die Tour endet, die Stadt wechselt oder der Ort nicht mehr in der Tour ist.
   Beim Zurückkehren steht die Stopp-Seite wieder an derselben Stelle. */
{ const st = document.createElement("style");
  st.textContent = `nav.tabs .in.stoptab{grid-template-columns:repeat(4,1fr)}
nav.tabs .in.five.stoptab{grid-template-columns:repeat(5,1fr)}
nav.tabs button[data-v="stop"]{min-width:0;padding:0 4px}
nav.tabs button[data-v="stop"] .stn{display:block;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
nav.tabs button[data-v="stop"] svg text{font:700 10.5px Inter,system-ui,sans-serif;fill:currentColor;stroke:none}
nav.tabs button[data-v="stop"].on .stn{font-weight:600}`;
  document.head.appendChild(st);

  const tourBtn = $('nav.tabs button[data-v="tour"]');
  const b = document.createElement("button"); b.dataset.v = "stop"; b.type = "button"; b.hidden = true;
  tourBtn ? tourBtn.after(b) : $("nav.tabs .in").appendChild(b);
  S.stopTab = null;   // {city, id, scroll}

  const stopIdx = id => (S.tour?.stops || []).findIndex(x => x.p.id === id);
  function stopTabValid(){
    const t = S.stopTab;
    if (t && (!S.chosen || t.city !== S.city?.id || stopIdx(t.id) < 0)) S.stopTab = null;
    return !!S.stopTab;
  }
  function stopTabSync(){
    const has = stopTabValid(), nav = $("nav.tabs .in");
    b.hidden = !has; nav.classList.toggle("stoptab", has);
    if (has){
      const i = stopIdx(S.stopTab.id), p = S.tour.stops[i].p;
      b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 21.5s-6.5-6.2-6.5-11.3a6.5 6.5 0 0113 0c0 5.1-6.5 11.3-6.5 11.3z"/><text x="12" y="13.6" text-anchor="middle">${L(i)}</text></svg><span class="stn">${esc(p.n)}</span>`;
      b.setAttribute("aria-label", `Stopp ${L(i)}: ${p.n}`);
    }
    const onStop = has && !$("#sheet").hidden && S.detail?.inTour && S.detail.id === S.stopTab.id;
    const v = S.view === "cities" && !S.chosen ? "home" : S.view;
    document.querySelectorAll("nav.tabs button").forEach(x => x.classList.toggle("on", onStop ? x === b : x.dataset.v === v));
  }
  window.stopTabSync = stopTabSync;

  b.onclick = () => {
    if (!stopTabValid()){ stopTabSync(); return; }
    const { id, scroll } = S.stopTab;
    if (!$("#sheet").hidden && S.detail?.inTour && S.detail.id === id){ $("#sheet").scrollTo({top:0, behavior:"smooth"}); return; }
    if (S.view !== "tour") show("tour", "tour");
    openDetail(id, true);
    if (scroll) requestAnimationFrame(() => { $("#sheet").scrollTop = scroll; });
  };

  // Stopp-Seite merken, sobald ein Tour-Stopp geöffnet wird
  const baseOD = openDetail;
  openDetail = function(id, inTour){
    const r = baseOD.apply(this, arguments);
    const i = inTour ? stopIdx(id) : -1;
    if (i >= 0){
      if (!S.stopTab || S.stopTab.id !== id) S.stopTab = {city:S.city.id, id, scroll:0};
      // Die Stopp-Angabe passt neben „Muss dabei“, Herz und Pause nicht mehr in die obere Zeile: darum über den Ortsnamen
      const lab = $("#sheet .bar .label"), hero = $("#sheet .hero");
      if (lab && hero){ lab.style.cssText = "display:block;margin:0 0 4px"; hero.prepend(lab); }
    }
    stopTabSync(); return r;
  };
  // Beim Verlassen (Tab „Tour“, Zurück) die Scroll-Position der Stopp-Seite merken
  const baseCD = closeDetail;
  closeDetail = function(){
    const sh = $("#sheet");
    if (!sh.hidden && S.stopTab && S.detail?.inTour && S.detail.id === S.stopTab.id) S.stopTab.scroll = sh.scrollTop;
    const r = baseCD.apply(this, arguments); stopTabSync(); return r;
  };
  const baseRT = renderTour;
  renderTour = function(){ const r = baseRT.apply(this, arguments); stopTabSync(); return r; };
  const baseShow = show;
  show = function(){ const r = baseShow.apply(this, arguments); stopTabSync(); return r; };
}
