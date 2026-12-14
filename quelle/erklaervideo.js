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
.promovid{display:block;margin:26px auto 8px;padding:6px 12px;border:0;background:none;color:var(--muted);font:500 13px Inter,system-ui,sans-serif;text-decoration:underline;text-underline-offset:3px;cursor:pointer;opacity:.85}
.vidbox .vtop button{background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:999px;padding:8px 16px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}`;
  document.head.appendChild(css);
  const ICON = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="9.5"/><path d="M12 11v6"/><circle cx="12" cy="7.6" r=".6" fill="currentColor"/></svg>';
  function open(src = "video/erklaervideo", title = "So funktioniert Stadtgänger"){
    const box = document.createElement("div"); box.className = "vidbox"; box.setAttribute("role", "dialog"); box.setAttribute("aria-label", title);
    box.innerHTML = '<div class="vtop"><span></span><button type="button">Schließen</button></div>' +
      '<video src="' + src + '.mp4" poster="' + src + '.jpg" controls playsinline autoplay preload="none"></video>';
    box.querySelector(".vtop span").textContent = title;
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
    b.onclick = () => open(); h.appendChild(b);
    addPromo();
  }
  // Werbevideo: dezent ganz unten auf der Startseite (Pez, 2026-12-13). Allgemeine App und Pez' Link zeigen das
  // allgemeine Werbevideo; Freunde mit eigenem Werbevideo bekommen ihres, andere Freundes-Links keins.
  const PROMO = {"": "video/werbung", "pez-xtnau": "video/werbung", "marion-mrah8": "video/werbung-marion"};
  // Persönliche Werbevideos auch für die Geschenk-Öffnung (gift.js) bereitstellen
  window.PROMO_VIDEOS = {"marion-mrah8": "video/werbung-marion"};
  function addPromo(){
    const sec = document.querySelector("#v-cities"); if (!sec || sec.querySelector(".promovid")) return;
    let f = ""; try { f = (new URL(location.href).searchParams.get("f") || "").toLowerCase(); } catch(e){}
    if (f === "aus") f = "";
    const src = PROMO[f]; if (!src) return;
    const b = document.createElement("button"); b.type = "button"; b.className = "promovid";
    b.textContent = "▶ Werbevideo ansehen"; b.onclick = () => open(src, "Stadtgänger");
    sec.appendChild(b);
  }
  add(); document.addEventListener("DOMContentLoaded", add); setTimeout(add, 1500);
  window.openHelpVideo = open;
})();
