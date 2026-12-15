/* ---------- iOS 26: Leiste unten rutscht beim Scrollen nach oben ----------
   Bekannter WebKit-Fehler (bugs.webkit.org/show_bug.cgi?id=297779, developer.apple.com/forums/thread/800125):
   Fest verankerte Elemente mit bottom:0 sitzen nach dem Scrollen oder nach dem Schließen der Tastatur zu hoch.
   Abhilfe: Lage der Tab-Leiste mit dem sichtbaren Bereich (visualViewport) vergleichen und sie bei Abweichung zurückschieben.
   In Browsern ohne den Fehler ist die Abweichung 0, dann passiert nichts. */
(function(){
  const vv = window.visualViewport, nav = document.querySelector("nav.tabs"); if (!vv || !nav) return;
  const typing = () => { const a = document.activeElement; return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && a.type !== "checkbox" && a.type !== "range"; };
  let raf = 0, shift = 0;
  const fix = () => { raf = 0;
    let d = 0;
    if (!typing()){ const want = vv.offsetTop + vv.height, have = nav.getBoundingClientRect().bottom - shift; d = Math.round(want - have); if (Math.abs(d) <= 2) d = 0; }
    if (d === shift) return; shift = d;
    const t = d ? `translateY(${d}px)` : "";
    nav.style.transform = t; const pl = document.querySelector(".player"); if (pl) pl.style.transform = t;
  };
  const q = () => { if (!raf) raf = requestAnimationFrame(fix); };
  vv.addEventListener("resize", q); vv.addEventListener("scroll", q);
  addEventListener("scroll", q, {passive:true}); addEventListener("resize", q);
  document.addEventListener("focusout", () => { setTimeout(q, 100); setTimeout(q, 500); });
  document.addEventListener("visibilitychange", q);
})();
