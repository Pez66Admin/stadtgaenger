/* ---------- Android: „Desktopwebsite“ auf dem Handy (2026-12-25) ----------
   Ist im Browser „Desktopwebsite“ an, rechnet Android jede Seite 980 px breit (developer.chrome.com/blog/desktop-mode)
   und beachtet den viewport-Eintrag nicht: Alles wird winzig. Dann läuft die App hier in einem Rahmen mit der echten
   Handybreite, der auf Bildschirmbreite vergrößert wird. So stimmen Größen, vw/vh, Karten und Tippen wie im normalen Handyformat.
   Dieses Skript steht im <head> (build.py). iPhone, iPad und Mac: Abbruch in der ersten Prüfung, es ändert sich nichts. */
(function(){
  var ua = navigator.userAgent, root = document.documentElement;
  if (/iPhone|iPad|iPod|Macintosh/.test(ua) || !/Android|Linux/.test(ua)) return;
  // SG_AND: Android-Handy, auch wenn sich der Browser im Desktopmodus als Linux-Computer ausgibt
  if (window.top !== window && window.name === "sgdesk"){ window.SG_AND = window.SG_DESK = true; return; }
  window.SG_AND = /Android/.test(ua);
  if (window.top !== window) return;
  function dev(){ return Math.min(screen.width || 9999, window.outerWidth || 9999); }   // echte Breite des Handys
  var w = dev();
  if (!(navigator.maxTouchPoints > 0) || !matchMedia("(pointer:coarse)").matches || w < 200 || w >= 600 || root.clientWidth < w * 1.4) return;
  var url = location.href;
  // Rest der äußeren Seite wird zu unsichtbarem Text (plaintext) und nicht ausgeführt, die App läuft im Rahmen
  document.write('<body><plaintext style="display:none">');
  var body = document.body, fr = document.createElement("iframe");
  root.style.cssText = "height:100%;overflow:hidden;overscroll-behavior:none"; body.style.cssText = "margin:0;height:100%;overflow:hidden;background:#F2F5F1";
  fr.name = "sgdesk"; fr.title = "Stadtgänger"; fr.allow = "geolocation; autoplay; fullscreen; web-share; clipboard-write; screen-wake-lock";
  fr.style.cssText = "position:fixed;left:0;top:0;border:0;transform-origin:0 0";
  function fit(){ var d = dev(), k = root.clientWidth / d; if (!(k > 0)) return;
    fr.style.width = d + "px"; fr.style.height = Math.ceil(root.clientHeight / k) + "px"; fr.style.transform = "scale(" + k + ")"; }
  fit(); addEventListener("resize", fit);
  fr.src = url; body.insertBefore(fr, body.firstChild);
  // Einmalige Angaben (Geschenk, geteilte Tour) gehören dem Rahmen, sonst kämen sie beim Neuladen noch einmal
  try { var u = new URL(url); u.searchParams.delete("geschenk"); u.searchParams.delete("k"); u.hash = ""; history.replaceState(null, "", u.toString()); } catch(e){}
})();
