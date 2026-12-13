/* ---------- Erklärvideo (knapp 2 Minuten) auf der Startseite ----------
   Kleines Info-Symbol oben rechts im Startbild öffnet ein Fenster mit dem Video (video/erklaervideo.mp4).
   Das Video wird erst beim Öffnen geladen (preload none), kostet also nichts, solange niemand es ansieht. */
(() => {
  const css = document.createElement("style");
  css.textContent = `
.helpbtn{position:absolute;top:calc(14px + env(safe-area-inset-top));right:14px;z-index:5;width:40px;height:40px;border-radius:50%;border:1.5px solid rgba(255,255,255,.75);background:rgba(0,0,0,.28);color:#fff;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer;backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px)}
.helpbtn svg{width:22px;height:22px}
.vidbox{position:fixed;inset:0;z-index:3000;background:rgba(4,10,20,.9);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(12px + env(safe-area-inset-top)) 12px calc(12px + env(safe-area-inset-bottom))}
.vidbox video{max-width:100%;max-height:calc(100% - 64px);aspect-ratio:9/16;border-radius:18px;background:#000;box-shadow:0 10px 40px rgba(0,0,0,.5)}
.vidbox .vtop{width:100%;max-width:520px;display:flex;justify-content:space-between;align-items:center;color:#fff;font:600 15px Inter,system-ui,sans-serif;margin-bottom:10px}
.vidbox .vtop button{background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:999px;padding:8px 16px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}`;
  document.head.appendChild(css);
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg>';
  function open(){
    const box = document.createElement("div"); box.className = "vidbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", "Erklärvideo");
    box.innerHTML = '<div class="vtop"><span>So funktioniert Stadtgänger</span><button type="button">Schließen</button></div>' +
      '<video src="video/erklaervideo.mp4" poster="video/erklaervideo.jpg" controls playsinline autoplay preload="none"></video>';
    const close = () => { const v = box.querySelector("video"); try { v.pause(); } catch(e){} box.remove(); document.removeEventListener("keydown", esc); };
    const esc = e => { if (e.key === "Escape") close(); };
    box.querySelector("button").onclick = close;
    box.addEventListener("click", e => { if (e.target === box) close(); });
    document.addEventListener("keydown", esc);
    document.body.appendChild(box);
    // Laufende Vorlesestimme anhalten, damit sich nichts überlagert
    try { speechSynthesis.cancel(); } catch(e){}
    document.querySelectorAll("audio").forEach(a => { try { a.pause(); } catch(e){} });
  }
  function add(){
    const h = document.querySelector("#v-cities .homehero"); if (!h || h.querySelector(".helpbtn")) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "helpbtn";
    b.setAttribute("aria-label", "Erklärvideo ansehen"); b.title = "So funktioniert die App (2 Min.)"; b.innerHTML = ICON;
    b.onclick = open; h.appendChild(b);
  }
  add(); document.addEventListener("DOMContentLoaded", add); setTimeout(add, 1500);
  window.openHelpVideo = open;
})();
