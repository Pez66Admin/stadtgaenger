/* ---------- iOS 26: Leiste unten rutscht beim Scrollen ----------
   Bekannter WebKit-Fehler (bugs.webkit.org/show_bug.cgi?id=297779, developer.apple.com/forums/thread/800125):
   Fest verankerte Elemente mit bottom:0 verrutschen, wenn das Dokument scrollt oder die Tastatur geschlossen wird.
   Abhilfe laut Apple-Forum: Nicht das Dokument scrollt, sondern body (CSS in stadtgaenger.html: html overflow:hidden,
   body overflow-y:auto). Das Dokument selbst bleibt immer oben. Nach dem Schließen der Tastatur schiebt iOS es manchmal
   trotzdem ein Stück; das wird hier zurückgesetzt. */
(function(){
  const typing = () => { const a = document.activeElement; return a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName) && !/^(checkbox|radio|range|button)$/.test(a.type); };
  const reset = () => { if (typing()) return; if (window.scrollY || document.documentElement.scrollTop) window.scrollTo(0, 0); };
  document.addEventListener("focusout", () => { setTimeout(reset, 50); setTimeout(reset, 400); });
  window.visualViewport?.addEventListener("resize", () => setTimeout(reset, 50));
  addEventListener("scroll", reset, {passive:true});
})();
