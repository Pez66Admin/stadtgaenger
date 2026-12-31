/* ---------- Tour starten: erst der Weg zum ersten Stopp ----------
   Pez, 2026-12-31: „Tour starten“ sprang sofort auf die Seite des ersten Ziels, obwohl man noch gar nicht dort ist.
   Jetzt bleibt der Tab „Tour“ offen und zeigt oben eine Karte „Auf dem Weg zu Stopp 1“ mit Entfernung und Navi.
   Die Stopp-Seite öffnet sich erst mit „Ich bin da“ (oder direkt, wenn der Standort bzw. der Startpunkt schon dort liegt).
   S.tour.go: leer = nicht gestartet, "weg" = unterwegs zu Stopp 1, "da" = angekommen. Wird mit der Tour gespeichert. */
{ const st = document.createElement("style"); st.textContent = `
#wegCard{border:2px solid var(--teal);margin:0 0 12px}
#wegCard h2{font-size:1.25rem;margin:2px 0 4px}
#wegCard .wegd{margin:0;color:var(--muted)}
#wegCard.da{background:color-mix(in srgb,var(--teal) 10%,var(--surface))}`; document.body.appendChild(st); }

const TOUR_DA_KM = 0.05;
const tourGoSave = v => { S.tour.go = v; store.set("tour-"+S.city.id, serializeTour()); };
const tourVisited = T => T.stops.some(x => S.done[S.city.id+":"+x.p.id]);
const tourUnterwegs = () => { const T = S.tour; return !!(T && T.stops.length && T.go==="weg" && !tourVisited(T)); };
// Eigener Standort, aber nur, wenn er zur Stadt passt (sonst zählt der geplante Startpunkt)
function tourMe(){ const me = window.livePos?.(); return me && S.tour && dist(me, S.tour.stops[0].p) < 30 ? me : null; }
function tourSchonDa(){ const T = S.tour, me = tourMe(); return me ? dist(me, T.stops[0].p) < TOUR_DA_KM : T.stops[0].leg.km < 0.03; }

function tourAngekommen(){ if (window.liveArrived) liveArrived[S.city.id+":"+S.tour.stops[0].p.id] = 1; const t = $("#toast"); if (t) t.hidden = true;
  tourGoSave("da"); renderTour(); renderHome(); openDetail(S.tour.stops[0].p.id, true); }
function tourLos(){
  if (!S.tour?.stops.length) return;
  // Standort sicher laufen lassen und Ankunftshinweise für diese Tour wieder scharf stellen
  window.liveStart?.(); if (window.liveArrived) S.tour.stops.forEach(x => delete liveArrived[S.city.id+":"+x.p.id]);
  if (tourSchonDa()){ tourAngekommen(); return; }
  tourGoSave("weg"); closeDetail();
  if (S.view!=="tour" || S.tourPage!=="tour") show("tour", "tour");
  renderTour(); scrollTop0();
}
function wegCardFill(){
  const c = $("#wegCard"); if (!c || !tourUnterwegs()) return;
  const T = S.tour, x = T.stops[0], me = tourMe(), da = !!me && dist(me, x.p) < TOUR_DA_KM, lg = me ? leg(me, x.p) : x.leg;
  c.classList.toggle("da", da);
  c.querySelector(".label").textContent = da ? "Du bist da" : "Auf dem Weg zu Stopp 1";
  c.querySelector(".wegd").textContent = da ? "Öffne jetzt Infos und Führung." :
    `${lg.mode==="walk" ? "Zu Fuß" : lg.label+", ca."} ${lg.min} Min. · ${fmtKm(lg.km)} ${me ? "von deinem Standort" : "ab "+(T.start.label||"Start")}`;
  $("#wegNavi").href = navLink(x.p, lg);
  $("#wegNavi").classList.toggle("primary", !da); $("#wegDa").classList.toggle("primary", da);
  $("#wegDa").textContent = da ? "Stopp 1 öffnen" : "Ich bin da";
}
HOOKS.liveMoved = wegCardFill;   // web-extra.js ruft das bei jeder neuen Position auf

{ const baseRT = renderTour;
  renderTour = function(){
    const r = baseRT.apply(this, arguments), T = S.tour, go = $("#btnGo");
    if (!go || !T || tourVisited(T)) return r;
    if (tourUnterwegs()){
      go.hidden = true;
      $("#tourOut").insertAdjacentHTML("afterbegin", `<div class="panel" id="wegCard"><span class="label"></span><h2>${esc(T.stops[0].p.n)}</h2><p class="wegd"></p>
        <div class="links"><a class="btn" id="wegNavi" target="_blank" rel="noopener">Navi starten</a><button class="btn" id="wegDa" type="button">Ich bin da</button></div></div>`);
      $("#wegDa").onclick = tourAngekommen; wegCardFill();
    } else if (T.go==="da"){ go.textContent = "Stopp 1 öffnen"; }
    else go.onclick = tourLos;
    return r;
  };
  // Unterwegs zu Stopp 1 zeigt die Tour-Karte den Ausschnitt vom Standort (sonst Start) bis dorthin
  const baseDM = drawMap;
  drawMap = function(m, opts){
    const r = baseDM.apply(this, arguments);
    if (opts.tour && opts.tour===S.tour && m.map && !m.follow && tourUnterwegs()){
      const a = tourMe() || S.tour.start, b = S.tour.stops[0].p;
      m.map.fitBounds([[a.lat,a.lon],[b.lat,b.lon]], {padding:[45,45], maxZoom:17});
    }
    return r;
  };
}
