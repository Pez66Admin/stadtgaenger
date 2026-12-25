/* ---------- Anpassungen nur für Android (2026-12-25) ----------
   Auf iPhone und Computer tut dieses Modul nichts (Abfrage in der ersten Zeile).
   1. Zurück-Taste/-Geste: schließt zuerst, was über der Seite liegt (Video, Stimmen-Tipp, große Karte, Filter- und Auswahlblätter).
      CloseWatcher (Chrome ab 126) ist genau dafür da. Wo es ihn nicht gibt, fängt NAV.guard das Zurück ab und geht wieder vor.
   2. Gerätestimme: pause() beendet auf Android die Ausgabe wie cancel(), „Weiter“ blieb darum stumm.
      Hier merkt sich die App den Abschnitt und liest ihn bei „Weiter“ von vorn.
   3. Apple Karten gibt es auf Android nicht: Auswahl und Hinweise ausblenden, Navigation immer mit Google Maps. */
if (window.SG_AND){   // gesetzt in desktopmodus.js
  // 1. Zurück
  const layers = [[".vidbox", ".vtop button"], [".voicehint", "button"], [".mapbox.mfull", ":scope > .fsbtn"], [".fsheet:not([hidden])", ".done"]];
  const topLayer = () => { for (const [sel, btn] of layers){ const el = document.querySelector(sel); if (el) return {el, close: () => el.querySelector(btn)?.click()}; } return null; };
  let watcher = null, watched = null, skipPop = false;
  const watch = () => {
    const t = topLayer();
    if ((t && t.el) === watched) return;
    watched = t ? t.el : null; watcher?.destroy(); watcher = null;
    if (t && "CloseWatcher" in window) try {
      watcher = new CloseWatcher();
      watcher.onclose = () => { watcher = null; watched = null; t.close(); watch(); };
    } catch(e){ watcher = null; }
  };
  new MutationObserver(watch).observe(document.body, {childList: true, subtree: true, attributes: true, attributeFilter: ["hidden", "class"]});
  // Wird vom popstate-Handler in stadtgaenger.html zuerst gefragt; stopImmediatePropagation hält auch die späteren Handler auf
  NAV.guard = e => {
    if (skipPop){ skipPop = false; e.stopImmediatePropagation(); return true; }
    const t = topLayer(); if (!t) return false;
    e.stopImmediatePropagation(); t.close();
    skipPop = true; setTimeout(() => { skipPop = false; }, 500); history.forward();
    return true;
  };

  // 2. Pause der Gerätestimme
  { const pp = $("#pPause"), base = pp.onclick;
    pp.onclick = function(){
      if (AU.active || !SP.synth) return base.apply(this, arguments);
      if (SP.paused){ SP.paused = false; pp.textContent = "Pause"; nextChunk(); }
      else { SP.stopped = true; SP.paused = true; SP.synth.cancel(); pp.textContent = "Weiter"; }
    }; }

  // 3. Apple Karten
  if (store.get("nav", "google") === "apple") store.set("nav", "google");
  { const f = $("#navApp")?.closest(".field"); if (f) f.hidden = true; }
  document.querySelectorAll("#locBox li").forEach(li => { if (/Apple Karten/.test(li.textContent)) li.hidden = true; });
  { const p = document.querySelector("#cLocBox > .note"); if (p) p.textContent = "Der Browser gibt den Standort hier nicht frei. Füge hier einen Google-Maps-Link oder Koordinaten ein."; }
}
