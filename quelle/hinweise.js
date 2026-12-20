/* ---------- Einblendungen (Toast) im Stil des Players (2026-12-20) ----------
   Gleiche Funktionen toast() und toastUndo() aus stadtgaenger.html, nur neues Aussehen:
   dunkelgrüne Karte mit Symbol links (✓ erledigt, ! Problem, i Hinweis), weiches Einblenden von unten,
   Knöpfe wie „Rückgängig“ als goldene Pille rechts. Liegt bei offenem Player über dem Player. */
{ const st = document.createElement("style"); st.textContent = `
#toast.toast{display:flex;align-items:center;gap:12px;box-sizing:border-box;width:max-content;max-width:min(92vw,520px);
  padding:12px 16px 12px 12px;border-radius:18px!important;color:#F4F7F5;font:500 .92rem/1.35 var(--f-body);text-align:left;
  background:linear-gradient(160deg,#1f5a52,#12302c 75%);
  box-shadow:0 12px 32px rgba(0,0,0,.28),0 0 0 1px rgba(255,255,255,.07) inset}
@supports (backdrop-filter:blur(1px)){#toast.toast{background:linear-gradient(160deg,rgba(31,90,82,.92),rgba(18,48,44,.94));backdrop-filter:blur(16px) saturate(1.3);-webkit-backdrop-filter:blur(16px) saturate(1.3)}}
#toast.toast[hidden]{display:none}
#toast.toast:not([hidden]){animation:tIn .32s cubic-bezier(.2,.9,.3,1.2)}
@keyframes tIn{from{opacity:0;transform:translate(-50%,14px) scale(.97)}to{opacity:1;transform:translate(-50%,0) scale(1)}}
@media (prefers-reduced-motion:reduce){#toast.toast:not([hidden]){animation:none}}
#toast.toast::before{content:"i";flex:none;width:28px;height:28px;border-radius:50%;display:flex;align-items:center;justify-content:center;
  font:800 .85rem/1 Georgia,serif;font-style:italic;background:rgba(255,255,255,.14);color:#fff}
#toast.toast[data-k="ok"]::before{content:"✓";font:800 .9rem/1 var(--f-body);font-style:normal;background:#2E9D64}
#toast.toast[data-k="warn"]::before{content:"!";font:900 .95rem/1 var(--f-body);font-style:normal;background:#E9A81C;color:#1b1405}
#toast.toast[data-k="load"]::before{content:"";border:2.5px solid rgba(255,255,255,.25);border-top-color:#fff;background:none;width:22px;height:22px;margin:0 3px;animation:tSpin .8s linear infinite}
@keyframes tSpin{to{transform:rotate(360deg)}}
#toast.toast button{flex:none;margin:0 0 0 4px!important;padding:7px 14px!important;border-radius:999px!important;border:0!important;
  background:#E9A81C!important;color:#1b1405!important;font:700 .85rem var(--f-body)!important;cursor:pointer;min-height:34px}
body:has(#player:not([hidden])) #toast.toast{bottom:calc(var(--tabh) + 196px + env(safe-area-inset-bottom,0px))}
`; document.body.appendChild(st); }  // ans Ende: die Haupt-CSS steht im <body>

// Art des Hinweises aus dem Text ableiten (Symbol links)
function toastKind(msg){
  const m = String(msg || "");
  if (/^Lade |lädt|wird geladen|Suche /i.test(m)) return "load";
  if (/nicht|fehl|Fehler|kein(e|en)? |leider|abgelehnt|zu viele|erreichbar|Prüfe/i.test(m)) return "warn";
  if (/gespeichert|übernommen|hinzugefügt|abgehakt|kopiert|entfernt|aktualisiert|geladen|gesendet|erledigt|^✓/i.test(m)) return "ok";
  return "info";
}
{ const baseT = toast, baseU = toastUndo;
  toast = function(msg, ...rest){ const r = baseT.call(this, msg, ...rest); const t = $("#toast"); if (t) t.dataset.k = toastKind(msg); return r; };
  toastUndo = function(msg, ...rest){ const r = baseU.call(this, msg, ...rest); const t = $("#toast"); if (t) t.dataset.k = toastKind(msg); return r; }; }
