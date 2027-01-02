/* ---------- Treffer über der Bildschirmtastatur (2027-01-02) ----------
   Auswahlblätter (.fsheet) hängen am unteren Rand und sind nur so hoch wie ihr Inhalt. Beim Tippen schrumpft die
   Trefferliste, das Blatt rutscht nach unten, und Suchfeld samt Treffern verschwinden hinter der Tastatur.
   Darum auf Touch-Geräten, sobald in einem Blatt getippt wird: Das Blatt füllt genau den sichtbaren Bereich
   (visualViewport, also ohne Tastatur), Titel und Suchfeld bleiben oben stehen, die Treffer scrollen darunter.
   Das Blatt bleibt so, bis es geschlossen wird, damit beim Schließen der Tastatur nichts unter dem Finger verspringt.
   Entdecken: Das Suchfeld rückt beim Antippen nach oben, und kurze Trefferlisten lassen es nicht wieder abrutschen. */
{ const st = document.createElement("style"); st.textContent = `
.fsheet.kb{top:var(--vvt,0px);height:var(--vvh,100%);bottom:auto}
.fsheet.kb .dim{position:fixed}
/* Schatten nach unten: hinter der durchscheinenden Tastatur bleibt die Blattfarbe. Platz unten: schwebende Leiste über der iOS-Tastatur */
.fsheet.kb .pan{height:calc(100% - 8px);max-height:none;padding-top:0;padding-bottom:84px;box-shadow:0 30vh 0 0 var(--surface),0 60vh 0 0 var(--surface)}
.fsheet.kb .grab{display:none}
.fsheet.kb .top{position:sticky;top:0;z-index:2;background:var(--surface);margin:0;height:52px}
.fsheet.kb :is(.pfsearch,.szs){position:sticky;top:52px;z-index:3}
.fsheet.kb .pfsearch{margin-top:0}
.fsheet.kb .szs{background:var(--surface);margin:0;padding:2px 0 8px}
#tsPf.kb .tbody > .note{display:none}
/* Start/Ende der Tour: feste Vorschläge weg, sobald etwas im Suchfeld steht */
.fsheet.kb .tbody:has(.szs input:not(:placeholder-shown)) .szfix{display:none}
body.qkb #list{min-height:100vh}`; document.body.appendChild(st); }   // ans Ende: die Haupt-CSS steht im <body>

if (matchMedia("(pointer:coarse)").matches){
  const vv = window.visualViewport, root = document.documentElement;
  const types = a => a && (a.tagName === "TEXTAREA" || (a.tagName === "INPUT" && /^(search|text|tel|url|email|password)$/.test(a.type)));
  const fit = () => { if (!vv || vv.scale > 1.01) return;
    root.style.setProperty("--vvt", Math.max(0, vv.offsetTop) + "px"); root.style.setProperty("--vvh", vv.height + "px"); };
  // Feld unter den festen Titel bzw. über die Tastatur holen, falls es verdeckt ist
  const reveal = a => { const pan = a.closest(".pan"); if (!pan || a.closest(".szs,.pfsearch")) return;
    const r = a.getBoundingClientRect(), p = pan.getBoundingClientRect(), lo = p.top + 76, hi = p.bottom - 84;
    if (r.top < lo) pan.scrollTop -= lo - r.top; else if (r.bottom > hi) pan.scrollTop += Math.min(r.bottom - hi, r.top - lo); };
  const upd = () => { fit(); const a = document.activeElement; if (types(a) && a.closest(".fsheet.kb")) reveal(a); };
  vv?.addEventListener("resize", upd); vv?.addEventListener("scroll", fit);
  // Blatt geschlossen: beim nächsten Öffnen wieder normal
  const mo = new MutationObserver(ms => ms.forEach(m => { if (m.target.hidden){ m.target.classList.remove("kb"); } }));
  document.addEventListener("focusin", e => { const a = e.target; if (!types(a)) return;
    const fs = a.closest(".fsheet");
    if (fs){ fit(); if (!fs.classList.contains("kb")){ fs.classList.add("kb"); mo.observe(fs, {attributes:true, attributeFilter:["hidden"]}); if (a.matches(".pfsearch")) a.closest(".pan").scrollTop = 0; } reveal(a); return; }
    if (a.id === "q"){ document.body.classList.add("qkb"); qTop(); setTimeout(qTop, 350); } });
  // Beim Tippen steht der erste Treffer direkt unter dem Suchfeld
  document.addEventListener("input", e => { const a = e.target;
    if (a.matches?.(".fsheet.kb .pfsearch, .fsheet.kb .szs input")) a.closest(".pan").scrollTop = 0;
    else if (a.id === "q") qTop(); });
  // „Suchen“ auf der Tastatur schließt sie, damit alle Treffer Platz haben
  document.addEventListener("keydown", e => { if (e.key === "Enter" && e.target.matches?.('#q, .fsheet input[type="search"]')) e.target.blur(); });
  function qTop(){ const q = $("#q"); if (document.activeElement !== q || S.listMap) return;
    const bar = document.querySelector("header"), y = bar ? Math.max(0, bar.getBoundingClientRect().bottom) : 0;
    document.body.scrollTop += q.getBoundingClientRect().top - y - 8; }
  $("#q").addEventListener("blur", () => setTimeout(() => { if (document.activeElement !== $("#q") && !$("#q").value) document.body.classList.remove("qkb"); }, 300));
}
