/* ---------- Audio-Player: neues Aussehen und Tempo 1,1 als Standard (2026-12-20) ----------
   Ordnet die vorhandenen Bedienelemente (#pVoice, #playerText, #pBack, #pPause, #pFwd, #pRate, #pHelp, #pStop) neu an,
   ihre Funktionen aus stadtgaenger.html bleiben unverändert:
   oben Symbol, Titel und Stimme, rechts ✕; darunter ein Fortschrittsbalken (bei Audiodateien mit Zeiten und zum Tippen);
   unten Tempo, 15 s zurück, großer Wiedergabe-Knopf, 15 s vor, Hilfe.
   Der Pause-Knopf behält seinen Text („Pause“/„Weiter“) für Screenreader; sichtbar ist ein Symbol.
   Tempo: Standard ist jetzt 1,1. Wer bisher 1 gespeichert hatte (alter Standard), bekommt einmalig 1,1. */
{ const st = document.createElement("style"); st.textContent = `
.player{--pl-bg:#12302c;--pl-fg:#F4F7F5;--pl-dim:rgba(244,247,245,.62);--pl-acc:#E9A81C;
  display:block!important;padding:12px 14px 12px;border-radius:22px;color:var(--pl-fg);
  background:linear-gradient(160deg,color-mix(in srgb,var(--pl-bg) 92%,#2a6f66) 0%,var(--pl-bg) 70%);
  box-shadow:0 12px 32px rgba(0,0,0,.28),0 0 0 1px rgba(255,255,255,.06) inset}
@supports (backdrop-filter:blur(1px)){.player{background:linear-gradient(160deg,rgba(28,82,75,.9),rgba(18,48,44,.92));backdrop-filter:blur(16px) saturate(1.3);-webkit-backdrop-filter:blur(16px) saturate(1.3)}}
.player[hidden]{display:none!important}
.player .ph{display:flex;align-items:center;gap:12px}
.player .pico{flex:none;width:42px;height:42px;border-radius:12px;display:flex;align-items:flex-end;justify-content:center;gap:3px;padding-bottom:11px;box-sizing:border-box;
  background:linear-gradient(135deg,var(--teal),color-mix(in srgb,var(--teal) 50%,var(--pl-acc)))}
.player .pico i{width:4px;border-radius:2px;background:#fff;height:6px;opacity:.9}
.player.playing .pico i{animation:plEq 1s ease-in-out infinite}
.player.playing .pico i:nth-child(2){animation-delay:-.35s}.player.playing .pico i:nth-child(3){animation-delay:-.7s}
@keyframes plEq{0%,100%{height:6px}50%{height:20px}}
@media (prefers-reduced-motion:reduce){.player.playing .pico i{animation:none;height:14px}}
.player .pinfo{flex:1;min-width:0;display:flex;flex-direction:column-reverse}
.player .pt{font-weight:700;font-size:.95rem;line-height:1.25;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:none}
.player .pv{font-size:.72rem;letter-spacing:.02em;text-transform:none;color:var(--pl-dim);opacity:1;margin:2px 0 0;flex:none;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.player button{border:0;background:transparent;color:var(--pl-fg);border-radius:999px;padding:0;min-width:44px;min-height:44px;font:600 .85rem var(--f-body);
  display:inline-flex;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .12s,background .12s}
.player button:active{transform:scale(.92)}
.player button:focus-visible{outline:2px solid var(--pl-acc);outline-offset:2px}
.player #pStop{flex:none;width:36px;min-width:36px;height:36px;min-height:36px;background:rgba(255,255,255,.1);font-size:.9rem}
.player .pprog{margin:12px 2px 2px}
.player .pbar{position:relative;height:5px;border-radius:3px;background:rgba(255,255,255,.18);cursor:pointer;touch-action:none}
.player .pbar::before{content:"";position:absolute;inset:-12px 0}
.player .pbar b{position:absolute;left:0;top:0;bottom:0;border-radius:3px;background:var(--pl-acc);width:0}
.player .pbar b::after{content:"";position:absolute;right:-6px;top:50%;width:12px;height:12px;margin-top:-6px;border-radius:50%;background:#fff;box-shadow:0 1px 4px rgba(0,0,0,.35)}
.player .pprog.nob .pbar b::after{display:none}
.player .ptime{display:flex;justify-content:space-between;font-size:.7rem;color:var(--pl-dim);margin-top:5px;font-variant-numeric:tabular-nums;min-height:1em}
.player .pctl{display:flex;align-items:center;justify-content:space-between;margin-top:2px}
.player #pRate{min-width:52px;height:32px;min-height:32px;padding:0 10px;background:rgba(255,255,255,.12);font-size:.8rem}
.player #pHelp{width:52px;min-width:52px;color:var(--pl-dim);font-size:.95rem}
.player #pBack,.player #pFwd{width:48px;height:48px}
.player #pBack svg,.player #pFwd svg{width:30px;height:30px}
.player #pPause{width:60px;height:60px;min-width:60px;background:var(--pl-acc);color:#1b1405;font-size:0;box-shadow:0 4px 14px rgba(233,168,28,.35)}
.player #pPause::before{content:"";width:22px;height:22px;background:currentColor;
  -webkit-mask:var(--pl-ic) center/contain no-repeat;mask:var(--pl-ic) center/contain no-repeat;
  --pl-ic:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Crect x='5' y='3' width='5' height='18' rx='1.5'/%3E%3Crect x='14' y='3' width='5' height='18' rx='1.5'/%3E%3C/svg%3E")}
.player #pPause.weiter::before{margin-left:4px;--pl-ic:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'%3E%3Cpath d='M6 3.8v16.4a1.2 1.2 0 0 0 1.8 1l13-8.2a1.2 1.2 0 0 0 0-2L7.8 2.8A1.2 1.2 0 0 0 6 3.8z'/%3E%3C/svg%3E")}
.player [hidden]{display:none!important}
.player .pctl:has(#pBack[hidden]){justify-content:center;gap:28px}
/* Platz unten, damit der Player das Seitenende nicht verdeckt */
body:has(#player:not([hidden])) :is(#sheet,.view.on)::after{content:"";display:block;height:150px}
`; document.body.appendChild(st); }  // ans Ende: die Haupt-CSS steht im <body>, gleich starke Regeln gewinnen sonst dort

{ const pl = $("#player");
  if (pl){
    const el = id => document.getElementById(id);
    const skip = (back) => `<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">`
      + (back ? `<path d="M7 9.5A11 11 0 1 1 5.2 17"/><path d="M6.5 3.5v6.2h6.2"/>` : `<path d="M25 9.5A11 11 0 1 0 26.8 17"/><path d="M25.5 3.5v6.2h-6.2"/>`)
      + `<text x="16" y="20.5" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" stroke="none" font-family="system-ui,sans-serif">15</text></svg>`;
    el("pBack").innerHTML = skip(true); el("pFwd").innerHTML = skip(false);
    el("pStop").innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>`;
    el("pStop").setAttribute("aria-label", "Vorlesen beenden");
    el("pHelp").textContent = "?";

    const ph = document.createElement("div"); ph.className = "ph";
    ph.innerHTML = `<span class="pico" aria-hidden="true"><i></i><i></i><i></i></span><div class="pinfo"></div>`;
    ph.querySelector(".pinfo").append(el("pVoice"), el("playerText"));
    ph.append(el("pStop"));
    const pr = document.createElement("div"); pr.className = "pprog";
    pr.innerHTML = `<div class="pbar" role="slider" aria-label="Position" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0" tabindex="0"><b></b></div><div class="ptime"><span id="pCur"></span><span id="pDur"></span></div>`;
    const ctl = document.createElement("div"); ctl.className = "pctl";
    ctl.append(el("pRate"), el("pBack"), el("pPause"), el("pFwd"), el("pHelp"));
    pl.replaceChildren(ph, pr, ctl);

    // Pause-Knopf: Symbol folgt dem Text, den stadtgaenger.html setzt („Pause“ während der Wiedergabe, „Weiter“ wenn angehalten)
    const pp = el("pPause");
    const sync = () => { const w = pp.textContent.trim() === "Weiter"; pp.classList.toggle("weiter", w); pp.setAttribute("aria-label", w ? "Weiter" : "Pause");
      pl.classList.toggle("playing", !w && !pl.hidden); };
    new MutationObserver(sync).observe(pp, {childList: true, characterData: true, subtree: true});
    new MutationObserver(sync).observe(pl, {attributes: true, attributeFilter: ["hidden"]});
    sync();

    // Fortschritt: Audiodateien mit Zeit und Tippen zum Springen; Gerätestimme nach Abschnitten
    const bar = pr.querySelector(".pbar"), fill = bar.querySelector("b");
    const mmss = s => !isFinite(s) || s < 0 ? "" : Math.floor(s/60) + ":" + String(Math.floor(s%60)).padStart(2, "0");
    let drag = false;
    function tick(){
      if (pl.hidden) return;
      let f = null, cur = "", dur = "";
      if (AU.active && AU.el){ const a = AU.el; if (a.duration > 0){ f = a.currentTime / a.duration; cur = mmss(a.currentTime); dur = "−" + mmss(a.duration - a.currentTime); } else f = 0; }
      else if (SP.queue && SP.queue.length && SP.synth){ f = Math.min(1, (SP.idx || 0) / SP.queue.length); }
      pr.hidden = f == null; pr.classList.toggle("nob", !(AU.active && AU.el && AU.el.duration > 0));
      if (f != null && !drag){ fill.style.width = (f*100).toFixed(2) + "%"; bar.setAttribute("aria-valuenow", Math.round(f*100)); }
      el("pCur").textContent = cur; el("pDur").textContent = dur;
    }
    setInterval(tick, 250);
    const seekTo = x => { const a = AU.el; if (!(AU.active && a && a.duration > 0)) return;
      const r = bar.getBoundingClientRect(), f = Math.min(1, Math.max(0, (x - r.left) / r.width));
      fill.style.width = (f*100) + "%"; return f; };
    bar.addEventListener("pointerdown", e => { if (!(AU.active && AU.el && AU.el.duration > 0)) return; drag = true; bar.setPointerCapture(e.pointerId); seekTo(e.clientX); });
    bar.addEventListener("pointermove", e => { if (drag) seekTo(e.clientX); });
    const end = e => { if (!drag) return; drag = false; const f = seekTo(e.clientX); if (f != null) AU.el.currentTime = f * AU.el.duration; tick(); };
    bar.addEventListener("pointerup", end); bar.addEventListener("pointercancel", () => { drag = false; });
    bar.addEventListener("keydown", e => { if (e.key === "ArrowLeft"){ jump(-15); e.preventDefault(); } if (e.key === "ArrowRight"){ jump(15); e.preventDefault(); } });
  }
}

// Tempo 1,1 als Standard; einmalige Umstellung für alle, die noch den alten Standard 1 gespeichert haben
if (!store.get("rate11", false)){
  if (+store.get("rate", 1.1) === 1){ SP.rate = 1.1; store.set("rate", 1.1); }
  store.set("rate11", true);
}
