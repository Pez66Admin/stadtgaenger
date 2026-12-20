/* ---------- Feinschliff im Stil des neuen Players (2026-12-20) ----------
   Nur Aussehen, alle Funktionen bleiben gleich:
   1. Kästchen werden zu Schiebeschaltern (Schon gesehen, Gemeinsam unterwegs, Gesehene ausblenden, Besuchtes auslassen …);
      Aufklapper („Stimme und Tempo“, „Quellen“) mit drehendem Pfeil statt ▶.
   2. Kopfleiste der Orts- und Infoseiten: runde Symbolknöpfe (Zurück, Stern „Muss dabei“, Herz, Tasse „Pause“),
      die Leiste selbst leicht durchscheinend. Die Texte der Knöpfe bleiben für Screenreader erhalten.
   3. Kartenknöpfe (Zoom, Standort, Quellenzeile) rund und passend zu hell und dunkel.
   4. Tour planen: breiter Knopf „Tour vorschlagen“, der unten mitläuft; Zeit-Regler mit farbiger Spur und großem Griff. */
{ const svg = s => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'>${s}</svg>`)}")`;
  const IC = {
    back: svg(`<path d='M15 5l-7 7 7 7' fill='none' stroke='#000' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'/>`),
    star: svg(`<path d='M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z' fill='none' stroke='#000' stroke-width='1.9' stroke-linejoin='round'/>`),
    starOn: svg(`<path d='M12 3.5l2.6 5.3 5.8.8-4.2 4.1 1 5.8L12 16.8l-5.2 2.7 1-5.8-4.2-4.1 5.8-.8z' stroke='#000' stroke-width='1.9' stroke-linejoin='round'/>`),
    heart: svg(`<path d='M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z' fill='none' stroke='#000' stroke-width='1.9' stroke-linejoin='round'/>`),
    heartOn: svg(`<path d='M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.2a4.3 4.3 0 0 1 7.5 2.6C19.5 15.4 12 20 12 20z' stroke='#000' stroke-width='1.9' stroke-linejoin='round'/>`),
    cup: svg(`<path d='M4.5 9h12v4.5a5 5 0 0 1-5 5h-2a5 5 0 0 1-5-5z M16.5 10.5h1.3a2.4 2.4 0 0 1 0 4.8h-1.6 M8 3.5c0 1.2 1 1.6 1 2.8 M12 3.5c0 1.2 1 1.6 1 2.8' fill='none' stroke='#000' stroke-width='1.9' stroke-linecap='round' stroke-linejoin='round'/>`),
  };
  const icon = (name, size) => `content:"";width:${size}px;height:${size}px;background:currentColor;-webkit-mask:${IC[name]} center/contain no-repeat;mask:${IC[name]} center/contain no-repeat`;
  const st = document.createElement("style"); st.textContent = `
/* 1. Schiebeschalter */
input[type=checkbox]:not([switch]){-webkit-appearance:none;appearance:none;flex:none;width:46px;height:28px;margin:0;border-radius:999px;position:relative;cursor:pointer;
  background:color-mix(in srgb,var(--muted) 38%,transparent);transition:background .2s;vertical-align:middle}
input[type=checkbox]:not([switch])::before{content:"";position:absolute;left:2px;top:2px;width:24px;height:24px;border-radius:50%;background:#fff;
  box-shadow:0 1px 3px rgba(0,0,0,.3);transition:transform .22s cubic-bezier(.3,1.3,.5,1)}
input[type=checkbox]:not([switch]):checked{background:var(--teal)}
input[type=checkbox]:not([switch]):checked::before{transform:translateX(18px)}
input[type=checkbox]:not([switch]):focus-visible{outline:2px solid var(--teal);outline-offset:2px}
input[type=checkbox]:not([switch]):disabled{opacity:.45}
@media (prefers-reduced-motion:reduce){input[type=checkbox]:not([switch])::before{transition:none}}
label:has(> input[type=checkbox]:not([switch])){cursor:pointer;gap:10px!important}
label:has(> input[type=checkbox]:not([switch])) > input{order:3}
label:has(> :is(#dDone,#skipDone,#dAuto,#pzOpen)){display:flex;align-items:center;justify-content:space-between;width:100%;box-sizing:border-box}
label:has(> #dDone){padding:12px 14px;border:1px solid var(--line);border-radius:14px;background:var(--surface);font-weight:600}
.togw{display:grid!important;grid-template-columns:1fr auto;align-items:center;column-gap:12px;row-gap:1px;padding:10px 14px;border-radius:14px}
.togw span{grid-column:1;font-weight:600}
.togw small{grid-column:1;margin:0!important;text-align:left!important;font-size:.78rem}
.togw > input{grid-column:2;grid-row:1 / span 2}
/* Aufklapper mit drehendem Pfeil */
:is(details.note,details.pzfine,details.rpsrc) > summary{list-style:none;display:flex;align-items:center;gap:8px}
:is(details.note,details.pzfine,details.rpsrc) > summary::-webkit-details-marker{display:none}
:is(details.note,details.pzfine,details.rpsrc) > summary::before{content:"";flex:none;width:7px;height:7px;margin:0 2px 2px 1px;border-right:2px solid currentColor;border-bottom:2px solid currentColor;
  transform:rotate(-45deg);transition:transform .2s}
:is(details.note,details.pzfine,details.rpsrc)[open] > summary::before{transform:rotate(45deg);margin-bottom:5px}

/* 2. Kopfleiste der Orts- und Infoseiten */
.sheet .bar{background:color-mix(in srgb,var(--bg) 82%,transparent);-webkit-backdrop-filter:blur(14px) saturate(1.4);backdrop-filter:blur(14px) saturate(1.4);gap:10px}
.sheet .bar > :is(button[id$="Close"],#pfDetail,.favbtn,[data-pause]){flex:none;width:42px;height:42px;min-width:42px;padding:0!important;margin:0!important;border-radius:50%!important;
  font-size:0!important;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--line);background:var(--surface);color:var(--ink);
  box-shadow:0 1px 3px rgba(0,0,0,.06);cursor:pointer;transition:transform .12s,background .15s;-webkit-tap-highlight-color:transparent}
.sheet .bar > :is(button[id$="Close"],#pfDetail,.favbtn,[data-pause]):active{transform:scale(.92)}
.sheet .bar > button[id$="Close"]::before{${icon("back", 22)}}
.sheet .bar > #pfDetail::before{${icon("star", 22)}}
.sheet .bar > #pfDetail.on{background:#F6C344;border-color:#E0A800;color:#3A2A00}
.sheet .bar > #pfDetail.on::before{${icon("starOn", 22)}}
.sheet .bar > .favbtn{color:#C8102E}
.sheet .bar > .favbtn::before{${icon("heart", 22)}}
.sheet .bar > .favbtn.on{background:color-mix(in srgb,#C8102E 12%,var(--surface));border-color:color-mix(in srgb,#C8102E 35%,var(--line))}
.sheet .bar > .favbtn.on::before{${icon("heartOn", 22)}}
.sheet .bar > [data-pause]::before{${icon("cup", 22)}}
.sheet .bar .label{font-size:.82rem;font-weight:600;color:var(--muted)}

/* 3. Kartenknöpfe */
.leaflet-bar,.leaflet-touch .leaflet-bar{border:0!important;border-radius:14px!important;overflow:hidden;box-shadow:0 4px 14px rgba(0,0,0,.16)!important}
.leaflet-bar a,.leaflet-touch .leaflet-bar a{width:42px!important;height:42px!important;line-height:42px!important;font:400 22px/42px var(--f-body)!important;
  background:var(--surface)!important;color:var(--ink)!important;border-bottom:1px solid var(--line)!important}
.leaflet-bar a:last-child{border-bottom:0!important}
.leaflet-bar a.leaflet-disabled{color:var(--muted)!important;opacity:.5}
.livebtn{width:42px!important;height:42px!important;border-radius:50%!important;border:0!important;background:var(--surface)!important;color:var(--ink)!important;
  box-shadow:0 4px 14px rgba(0,0,0,.16)}
.livebtn.on{background:var(--teal)!important;color:var(--teal-ink)!important}
.leaflet-control-attribution{background:color-mix(in srgb,var(--surface) 72%,transparent)!important;color:var(--muted)!important;border-radius:8px 0 0 0;
  -webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);font-size:10px!important;padding:1px 6px!important}
.leaflet-control-attribution a{color:var(--teal)!important}

/* 4. Tour planen */
#planner .row:has(> #btnPlan){position:sticky;bottom:calc(var(--tabh) + 12px + env(safe-area-inset-bottom,0px));z-index:3;margin-top:16px!important}
#btnPlan{width:100%;min-height:54px;border-radius:16px;font-size:1.05rem;font-weight:700;box-shadow:0 8px 22px color-mix(in srgb,var(--teal) 35%,transparent)}
body:has(#player:not([hidden])) #planner .row:has(> #btnPlan){bottom:calc(var(--tabh) + 190px + env(safe-area-inset-bottom,0px))}
#budget{-webkit-appearance:none;appearance:none;height:28px;background:transparent;margin:6px 0 2px;cursor:pointer;--p:30%}
#budget::-webkit-slider-runnable-track{height:8px;border-radius:99px;background:linear-gradient(90deg,var(--teal) 0 var(--p),color-mix(in srgb,var(--muted) 25%,transparent) var(--p))}
#budget::-moz-range-track{height:8px;border-radius:99px;background:linear-gradient(90deg,var(--teal) 0 var(--p),color-mix(in srgb,var(--muted) 25%,transparent) var(--p))}
#budget::-webkit-slider-thumb{-webkit-appearance:none;width:28px;height:28px;margin-top:-10px;border-radius:50%;background:#fff;border:0;box-shadow:0 2px 8px rgba(0,0,0,.28),0 0 0 4px color-mix(in srgb,var(--teal) 30%,transparent)}
#budget::-moz-range-thumb{width:28px;height:28px;border-radius:50%;background:#fff;border:0;box-shadow:0 2px 8px rgba(0,0,0,.28),0 0 0 4px color-mix(in srgb,var(--teal) 30%,transparent)}
#budget:focus-visible{outline:none}#budget:focus-visible::-webkit-slider-thumb{box-shadow:0 0 0 4px var(--teal)}
`; document.body.appendChild(st); }  // ans Ende: die Haupt-CSS steht im <body>

// Farbige Spur des Zeit-Reglers: Anteil als CSS-Variable (auch wenn die App den Wert selbst setzt)
{ const r = $("#budget");
  if (r){ const upd = () => { const min = +r.min || 0, max = +r.max || 100; r.style.setProperty("--p", ((+r.value - min) / (max - min) * 100) + "%"); };
    r.addEventListener("input", upd); r.addEventListener("change", upd); upd();
    setInterval(() => { if (!r.closest(".view")?.classList.contains("on")) return; upd(); }, 700); } }
