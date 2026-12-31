/* ---------- Tour gehen: erst der Weg, dann die Seite des Stopps ----------
   Pez, 2026-12-31: „Tour starten“ sprang sofort auf die Seite des ersten Ziels, obwohl man noch gar nicht dort ist.
   Jetzt bleibt der Tab „Tour“ offen und zeigt oben eine Karte „Auf dem Weg zu Stopp 1“ mit Entfernung und Navi.
   Die Stopp-Seite öffnet sich erst mit „Ich bin da“ (oder direkt, wenn der Standort bzw. der Startpunkt schon dort liegt).
   Gilt seit Pez' Antwort vom selben Tag auch für „Nächster Stopp“ und „Weiter mit Stopp …“.
   S.tour.ziel = id des Ziels, S.tour.go = "weg" (unterwegs dorthin) oder "da" (angekommen). Beides wird mit der Tour gespeichert. */
{ const st = document.createElement("style"); st.textContent = `
#wegCard{border:2px solid var(--teal);margin:0 0 12px}
#wegCard h2{font-size:1.25rem;margin:2px 0 4px}
#wegCard .wegd{margin:0;color:var(--muted)}
#wegCard.da{background:color-mix(in srgb,var(--teal) 10%,var(--surface))}`; document.body.appendChild(st); }

const TOUR_DA_KM = 0.05;
const tourGesehen = x => !!S.done[S.city.id+":"+x.p.id];
const tourGoSave = (go, i) => { S.tour.go = go; S.tour.ziel = S.tour.stops[i].p.id; store.set("tour-"+S.city.id, serializeTour()); };
// Index des aktuellen Ziels: das gemerkte, solange es nicht besucht ist, sonst der erste offene Stopp (-1: alles besucht)
function tourZiel(){ const T = S.tour; if (!T) return -1; const i = T.stops.findIndex(x => x.p.id===T.ziel && !tourGesehen(x)); return i>=0 ? i : T.stops.findIndex(x => !tourGesehen(x)); }
// "weg" oder "da" gilt nur für das gemerkte, noch offene Ziel
const tourStand = () => { const T = S.tour, i = tourZiel(); return i>=0 && T.stops[i].p.id===T.ziel ? T.go||"" : ""; };
const tourUnterwegs = () => tourStand()==="weg";
// Eigener Standort, aber nur, wenn er zur Stadt passt (sonst zählt der geplante vorige Punkt)
function tourMe(i){ const me = window.livePos?.(); return me && dist(me, S.tour.stops[i].p) < 30 ? me : null; }
function tourSchonDa(i){ const x = S.tour.stops[i], me = tourMe(i); return me ? dist(me, x.p) < TOUR_DA_KM : x.leg.km < 0.03; }

function tourAngekommen(i = tourZiel()){
  if (i<0) return; const p = S.tour.stops[i].p;
  if (window.liveArrived) liveArrived[S.city.id+":"+p.id] = 1; const t = $("#toast"); if (t) t.hidden = true;
  tourGoSave("da", i); renderTour(); renderHome(); openDetail(p.id, true);
}
// Weg zu Stopp i zeigen (oder ihn gleich öffnen, wenn man schon dort ist)
function tourLos(i = tourZiel()){
  if (!S.tour?.stops.length || i<0) return;
  // Standort sicher laufen lassen und den Ankunftshinweis für dieses Ziel wieder scharf stellen
  window.liveStart?.(); if (window.liveArrived) delete liveArrived[S.city.id+":"+S.tour.stops[i].p.id];
  if (tourSchonDa(i)){ tourAngekommen(i); return; }
  tourGoSave("weg", i); closeDetail(); show("tour", "tour"); renderTour(); scrollTop0();
}
// „Weiter mit Stopp …“: angekommen → Seite öffnen, sonst Weg zeigen
function tourWeiter(){ const i = tourZiel(); if (i<0){ show("tour", "tour"); return; } if (tourStand()==="da") openDetail(S.tour.stops[i].p.id, true); else tourLos(i); }
// „Nächster Stopp“ auf der Seite von Stopp idx: nächster offener danach, sonst der erste offene. false: alles besucht
function tourNaechster(idx){
  const T = S.tour; let i = T.stops.findIndex((x,k) => k>idx && !tourGesehen(x)); if (i<0) i = T.stops.findIndex(x => !tourGesehen(x));
  if (i<0) return false;
  if (T.stops[i].p.id===T.ziel && T.go==="da") openDetail(T.ziel, true); else tourLos(i);
  return true;
}
function wegCardFill(){
  const c = $("#wegCard"); if (!c || !tourUnterwegs()) return;
  const T = S.tour, i = tourZiel(), x = T.stops[i], me = tourMe(i), da = !!me && dist(me, x.p) < TOUR_DA_KM, lg = me ? leg(me, x.p) : x.leg;
  c.classList.toggle("da", da);
  c.querySelector(".label").textContent = da ? "Du bist da" : `Auf dem Weg zu Stopp ${i+1}`;
  c.querySelector(".wegd").textContent = da ? "Öffne jetzt Infos und Führung." :
    `${lg.mode==="walk" ? "Zu Fuß" : lg.label+", ca."} ${lg.min} Min. · ${fmtKm(lg.km)} ${me ? "von deinem Standort" : "ab "+(i ? T.stops[i-1].p.n : T.start.label||"Start")}`;
  $("#wegNavi").href = navLink(x.p, lg);
  $("#wegNavi").classList.toggle("primary", !da); $("#wegDa").classList.toggle("primary", da);
  $("#wegDa").textContent = da ? `Stopp ${i+1} öffnen` : "Ich bin da";
}
HOOKS.liveMoved = wegCardFill;   // web-extra.js ruft das bei jeder neuen Position auf
HOOKS.tourZiel = tourZiel;       // Ziel für Leiste auf der Karte und Ankunftshinweis

{ const baseRT = renderTour;
  renderTour = function(){
    const r = baseRT.apply(this, arguments), T = S.tour, go = $("#btnGo"), i = tourZiel();
    if (!go || !T || i<0) return r;
    go.onclick = tourWeiter;
    if (tourUnterwegs()){
      go.hidden = true;
      $("#tourOut").insertAdjacentHTML("afterbegin", `<div class="panel" id="wegCard"><span class="label"></span><h2>${esc(T.stops[i].p.n)}</h2><p class="wegd"></p>
        <div class="links"><a class="btn" id="wegNavi" target="_blank" rel="noopener">Navi starten</a><button class="btn" id="wegDa" type="button">Ich bin da</button></div></div>`);
      $("#wegDa").onclick = () => tourAngekommen(); wegCardFill();
    } else if (tourStand()==="da") go.textContent = `Stopp ${i+1} öffnen`;
    return r;
  };
  // Unterwegs zeigt die Tour-Karte den Ausschnitt vom Standort (sonst vom vorigen Punkt) bis zum Ziel
  const baseDM = drawMap;
  drawMap = function(m, opts){
    const r = baseDM.apply(this, arguments);
    if (opts.tour && opts.tour===S.tour && m.map && !m.follow && tourUnterwegs()){
      const i = tourZiel(), a = tourMe(i) || (i ? S.tour.stops[i-1].p : S.tour.start), b = S.tour.stops[i].p;
      m.map.fitBounds([[a.lat,a.lon],[b.lat,b.lon]], {padding:[45,45], maxZoom:17});
    }
    return r;
  };
}
