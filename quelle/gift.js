/* ---------- 17. Geschenk-Öffnung: einmalige Intro-Seite für einen Freund ----------
   Aktiv, wenn friends/<code>.json ein Feld "gift" hat. Paket mit Schleife: Bandende aufziehen, Schleife geht auf,
   Deckel fliegt weg, Grußkarte steigt aus dem Paket, dann wird die App freigelegt.
   Nur einmal pro Gerät (Store "gift-<code>"). Zurücksetzen: ?geschenk=neu. Vorschau ohne Speichern: ?geschenk=<freundcode>.
   gift-Felder (alle optional): ab "JJJJ-MM-TT" (vorher normale App), an, von, gruss, anrede, text, gruss2, knopf. */
window.GIFT = window.GIFT || {active:false, after:[]};
(function(){
  var G = window.GIFT, u, g = "", code = null, preview = null;
  try { u = new URL(location.href); g = (u.searchParams.get("geschenk") || "").toLowerCase(); code = store.get("friend", null); } catch(e){ return; }
  if (g){
    u.searchParams.delete("geschenk"); try { history.replaceState(history.state, "", u.pathname + u.search + u.hash); } catch(e){}
    if (g === "neu"){ if (code){ store.set("gift-" + code, null); store.set("gifthas-" + code, null); } }
    else if (/^[a-z0-9-]{4,40}$/.test(g)) preview = g;
  }
  var who = preview || code;
  if (!who || !/^https?:/.test(location.protocol) || window.claude) return;
  if (!preview && (store.get("gift-" + who, null) || store.get("gifthas-" + who, true) === false)) return;
  G.active = true; G.preview = !!preview; G.code = who;
  G.deep = /^#(tour|start|tw)-/.test(location.hash); // geteilter Tour-Link: dessen Ziel behalten
  giftCover();
  var done = false, tm = setTimeout(function(){ if (!done){ done = true; giftAbort(); } }, 6000);
  fetch("friends/" + who + ".json", {cache:"no-cache"}).then(function(r){ return r.ok ? r.json() : null; }).then(function(d){
    if (done) return; done = true; clearTimeout(tm);
    var gf = d && d.gift;
    if (!preview) store.set("gifthas-" + who, !!gf);
    if (!gf || (!preview && gf.ab && new Date() < new Date(gf.ab + "T00:00:00"))) return giftAbort();
    if (preview) giftPreviewFriend(d);
    giftShow(d, gf === true ? {} : gf);
  }).catch(function(){ if (!done){ done = true; clearTimeout(tm); giftAbort(); } });
})();

// Vorschau: hinter dem Paket die Startseite dieses Freundes zeigen (nur bis zum Neuladen, nichts wird gespeichert)
function giftPreviewFriend(d){
  window.GIFT.pf = d;
  var base = applyFriend; applyFriend = function(){ if (window.GIFT.pf) S.friend = window.GIFT.pf; return base.apply(this, arguments); };
  try { document.getElementById("fwish")?.remove(); S.friend = d; applyFriend(); } catch(e){}
}

function giftCSS(){ return `
html.gift-on,html.gift-on body{overflow:hidden!important;overscroll-behavior:none}
#gift{position:fixed;inset:0;z-index:2147483000;overflow:hidden;touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent;color:#F4F1FF;font-family:Inter,system-ui,-apple-system,sans-serif;text-align:center}
#gift .g-bg{position:absolute;inset:0;background:radial-gradient(120% 70% at 50% 38%,#2C2554 0%,#17152B 55%,#0A0A13 100%)}
#gift .g-sky{position:absolute;left:0;right:0;bottom:0;height:60%;background-size:cover;background-position:50% 75%;opacity:.42;-webkit-mask-image:linear-gradient(transparent,#000 45%);mask-image:linear-gradient(transparent,#000 45%)}
#gift .g-head{position:absolute;left:16px;right:16px;top:calc(env(safe-area-inset-top,0px) + 6.5vh);transition:opacity .7s,transform .7s}
#gift .g-head.off{opacity:0;transform:translateY(-14px)}
#gift .g-kick{font-size:12px;font-weight:600;letter-spacing:.24em;text-transform:uppercase;color:#4FE3D0}
#gift h1{margin:12px 0 0;font-size:clamp(30px,8.8vw,46px);line-height:1.08;font-weight:800;letter-spacing:-.01em;color:#F4F1FF}
#gift h1 span{background:linear-gradient(90deg,#4FE3D0,#8E8BFF 55%,#FF7AB6);-webkit-background-clip:text;background-clip:text;color:transparent;-webkit-text-fill-color:transparent}
#gift svg.g-svg{position:absolute;inset:0;width:100%;height:100%;display:block;overflow:visible}
#gift .g-hint{position:absolute;left:20px;right:20px;font-size:15px;line-height:1.35;color:#E9E4FF;opacity:0;transition:opacity .5s}
#gift .g-hint.on{opacity:.95}
#gift .g-hint b{color:#FF9CCB}
#gift .g-help{position:absolute;left:50%;bottom:calc(env(safe-area-inset-bottom,0px) + 18px);transform:translateX(-50%);border:1px solid rgba(255,255,255,.22);background:rgba(255,255,255,.06);color:#D8D3F5;font:500 13px Inter,system-ui,sans-serif;padding:9px 16px;border-radius:999px;white-space:nowrap}
#gift .g-card{position:absolute;left:50%;top:50%;width:min(86vw,380px);opacity:0;pointer-events:none;will-change:transform,opacity;transform:translate(-50%,-50%)}
#gift .g-card.on{pointer-events:auto}
#gift .g-card .in{position:relative;padding:24px 22px 20px;border-radius:22px;text-align:left;background:linear-gradient(180deg,rgba(44,37,82,.94),rgba(22,20,40,.96));box-shadow:0 0 0 1px rgba(142,139,255,.5),0 0 44px rgba(255,122,182,.28),0 24px 60px rgba(0,0,0,.55)}
#gift .g-card .in::before{content:"";position:absolute;left:22px;right:22px;top:0;height:2px;border-radius:2px;background:linear-gradient(90deg,#4FE3D0,#8E8BFF 55%,#FF7AB6)}
#gift .g-ck{font-size:12px;font-weight:600;letter-spacing:.2em;text-transform:uppercase;color:#4FE3D0}
#gift .g-card h2{margin:8px 0 12px;font-size:23px;line-height:1.2;font-weight:800;color:#fff}
#gift .g-card p{margin:0 0 10px;font-size:15.5px;line-height:1.5;color:#DDD8F6}
#gift .g-card p.g-sig{margin-top:14px;color:#BDB8E0}
#gift .g-card p.g-sig b{display:block;margin-top:2px;font-size:19px;color:#FF9CCB}
#gift .g-btn{display:block;width:100%;margin-top:16px;border:0;border-radius:14px;padding:14px;font:700 16px Inter,system-ui,sans-serif;color:#14141F;background:linear-gradient(90deg,#4FE3D0,#8E8BFF 55%,#FF7AB6);box-shadow:0 6px 24px rgba(255,122,182,.35);cursor:pointer}
#gift .g-btn2{display:block;width:100%;margin-top:10px;border:1px solid rgba(142,139,255,.55);border-radius:14px;padding:12px;font:600 15px Inter,system-ui,sans-serif;color:#F4F1FF;background:rgba(255,255,255,.06);cursor:pointer}
#gift .g-vid{position:absolute;inset:0;z-index:20;background:rgba(6,6,14,.96);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(10px + env(safe-area-inset-top)) 10px calc(10px + env(safe-area-inset-bottom))}
#gift .g-vid video{max-width:100%;max-height:calc(100% - 60px);aspect-ratio:9/16;border-radius:18px;background:#000}
#gift .g-vtop{width:100%;max-width:520px;margin-bottom:10px}
#gift .g-vtop button{background:rgba(255,255,255,.14);color:#fff;border:0;border-radius:999px;padding:8px 16px;font:600 14px Inter,system-ui,sans-serif;cursor:pointer}
#gift .g-hap{position:absolute;left:-300px;top:0;width:1px;height:1px;overflow:hidden;opacity:0}
#gift-fx{position:fixed;left:0;top:0;width:100%;height:100%;z-index:2147483001;pointer-events:none}
`; }

function giftCover(){
  if (document.getElementById("gift")) return;
  var st = document.createElement("style"); st.id = "gift-css"; st.textContent = giftCSS(); document.head.appendChild(st);
  var r = document.createElement("div"); r.id = "gift"; r.setAttribute("role", "dialog"); r.setAttribute("aria-label", "Geschenk");
  r.innerHTML = '<div class="g-bg"></div>'; document.body.appendChild(r);
  document.documentElement.classList.add("gift-on");
}
function giftEnd(){
  var G = window.GIFT; G.active = false; document.documentElement.classList.remove("gift-on");
  var a = G.after || []; G.after = []; a.forEach(function(f){ try { f(); } catch(e){} });
}
function giftAbort(){
  var r = document.getElementById("gift");
  if (r){ r.style.transition = "opacity .25s"; r.style.opacity = "0"; setTimeout(function(){ r.remove(); }, 280); }
  giftEnd();
}

function giftShow(F, gf){
  giftCover();
  var root = document.getElementById("gift"), G = window.GIFT, NS = "http://www.w3.org/2000/svg";
  var e2 = function(s){ return String(s == null ? "" : s).replace(/[&<>"']/g, function(c){ return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]; }); };
  var to = gf.an || F.name || "", from = gf.von || F.owner || "";
  var text = gf.text || "in diesem Paket steckt dein eigener City Guide: Touren, die genau in deine Zeit passen, Geschichten zum Anhören und die schönsten Plätze für eine Pause.\n\nAuf all die Städte, die wir noch gemeinsam entdecken!";
  root.innerHTML = '<div class="g-bg"></div>' +
    (F.photo ? '<div class="g-sky" style="background-image:url(&quot;' + e2(F.photo) + '&quot;)"></div>' : '') +
    '<div class="g-head"><div class="g-kick">' + (from ? 'Ein Geschenk von ' + e2(from) : 'Ein Geschenk für dich') + '</div>' +
      '<h1>' + e2(gf.gruss || "Frohe Weihnachten") + ',<br><span>' + e2(to) + '</span></h1></div>' +
    '<svg class="g-svg" aria-hidden="true"></svg>' +
    '<div class="g-hint">Zieh am <b>Ende der Schleife</b>, um dein Geschenk zu öffnen</div>' +
    '<button class="g-help" type="button" hidden>Klappt nicht? Hier tippen</button>' +
    '<div class="g-card"><div class="in"><div class="g-ck">✦ Für ' + e2(to) + '</div>' +
      '<h2>' + e2(gf.titel || "Dein eigener City Guide") + '</h2>' +
      (gf.anrede ? '<p>' + e2(gf.anrede) + '</p>' : '') +
      text.split(/\n\s*\n/).map(function(p){ return '<p>' + e2(p.trim()).replace(/\n/g, "<br>") + '</p>'; }).join("") +
      (from ? '<p class="g-sig">' + e2(gf.gruss2 || "Alles Liebe") + '<b>' + e2(from) + '</b></p>' : '') +
      '<button class="g-btn" type="button">' + e2(gf.knopf || "Los geht’s ✨") + '</button></div></div>' +
    '<label class="g-hap" aria-hidden="true"><input type="checkbox" switch tabindex="-1"></label>';
  var svg = root.querySelector("svg"), hint = root.querySelector(".g-hint"), help = root.querySelector(".g-help"),
      card = root.querySelector(".g-card"), head = root.querySelector(".g-head"), hap = root.querySelector(".g-hap");

  /* --- Effekte: Schnee + Konfetti auf eigenem Canvas über allem --- */
  var cv = document.createElement("canvas"); cv.id = "gift-fx"; document.body.appendChild(cv);
  var cx2 = cv.getContext("2d"), DPR = Math.min(window.devicePixelRatio || 1, 2), snow = [], conf = [], snowA = 1;
  function fxSize(){ cv.width = Math.round(innerWidth * DPR); cv.height = Math.round(innerHeight * DPR); }
  fxSize();
  for (var s = 0; s < 70; s++) snow.push({x:Math.random()*innerWidth, y:Math.random()*innerHeight, r:.6 + Math.random()*1.9, v:14 + Math.random()*34, ph:Math.random()*6.3, a:.3 + Math.random()*.55});
  var COLS = ["#4FE3D0", "#8E8BFF", "#FF7AB6", "#FFD27A", "#FFFFFF"];
  function burst(x, y, n, spread, up){
    for (var i = 0; i < n; i++){ var a = -Math.PI/2 + (Math.random() - .5) * spread, v = up * (.45 + Math.random()*.75);
      conf.push({x:x, y:y, vx:Math.cos(a)*v, vy:Math.sin(a)*v, r:Math.random()*6.3, vr:(Math.random() - .5)*14, f:Math.random()*6.3, vf:4 + Math.random()*8,
        w:5 + Math.random()*5, h:3 + Math.random()*4, c:COLS[i % COLS.length], st:Math.random() < .25}); }
  }

  /* --- Haptik (Android: vibrate, iPhone ab iOS 18: Schalter-Trick) und Glockenklang --- */
  function haptic(ms){ try { if (navigator.vibrate){ navigator.vibrate(ms || 10); return; } hap.click(); } catch(e){} }
  var AC = null;
  function audioInit(){ try { if (!AC){ var C = window.AudioContext || window.webkitAudioContext; if (C) AC = new C(); } if (AC && AC.state === "suspended") AC.resume(); } catch(e){} }
  function chime(){ if (!AC) return; try {
    var t0 = AC.currentTime + .02, m = AC.createGain(); m.gain.value = .32; m.connect(AC.destination);
    [1318.5, 1568, 1975.5, 2637, 3136].forEach(function(f, i){ [1, 2.01].forEach(function(h, j){
      var o = AC.createOscillator(), gn = AC.createGain(), t = t0 + i*.085; o.type = j ? "triangle" : "sine"; o.frequency.value = f*h;
      gn.gain.setValueAtTime(0, t); gn.gain.linearRampToValueAtTime(j ? .05 : .2, t + .006); gn.gain.exponentialRampToValueAtTime(.0001, t + 1.6 - j*.8);
      o.connect(gn); gn.connect(m); o.start(t); o.stop(t + 1.7); }); });
  } catch(e){} }

  /* --- Szene (SVG in Bildschirm-Pixeln) --- */
  var W, H, L = {}, E = [{x:0,y:0},{x:0,y:0}], R = [], P = {}, state = "idle", drag = null, spring = null, tShow = performance.now(), lastAct = performance.now();
  var tailOp = 1, loopK = 1, tries = 0;
  function el(tag, at, par){ var e = document.createElementNS(NS, tag); for (var k in at) e.setAttribute(k, at[k]); (par || svg).appendChild(e); return e; }
  function grad(id, stops, at){ var g = el(at && at.r ? "radialGradient" : "linearGradient", Object.assign({id:id}, at || {}), P.defs);
    stops.forEach(function(s){ el("stop", {offset:s[0], "stop-color":s[1], "stop-opacity":s[2] == null ? 1 : s[2]}, g); }); }
  function flake(x, y, s, par){ var g = el("g", {transform:"translate(" + x + "," + y + ")", stroke:"#4FE3D0", "stroke-width":1.1, "stroke-linecap":"round", opacity:.55, fill:"none"}, par);
    for (var a = 0; a < 3; a++){ var gg = el("g", {transform:"rotate(" + a*60 + ")"}, g); el("path", {d:"M0," + -s + "V" + s + "M-" + s*.3 + "," + -s*.72 + "L0," + -s*.45 + "L" + s*.3 + "," + -s*.72 + "M-" + s*.3 + "," + s*.72 + "L0," + s*.45 + "L" + s*.3 + "," + s*.72}, gg); } }

  function layout(){
    W = innerWidth; H = innerHeight; svg.setAttribute("viewBox", "0 0 " + W + " " + H);
    var bw = Math.min(W*.62, H*.36, 320), bh = bw*.74, lh = bw*.2, lw = bw*1.08, rw = bw*.15, cx = W/2, bb = H*.8, bt = bb - bh, lt = bt - lh;
    L = {bw:bw, bh:bh, lh:lh, lw:lw, rw:rw, cx:cx, bt:bt, lt:lt, bb:bb, K:{x:cx, y:lt + lh*.12}};
    R = [{x:cx - bw*.24, y:bt + bh*.38}, {x:cx + bw*.3, y:bt + bh*.5}];
    L.rl = R.map(function(r){ return Math.hypot(r.x - L.K.x, r.y - L.K.y); });
    L.thr = Math.max(105, bw*.55);
    E = R.map(function(r){ return {x:r.x, y:r.y}; });
    hint.style.top = (bb + 20) + "px";
    build();
  }
  function build(){
    svg.innerHTML = ""; P = {}; P.defs = el("defs", {});
    var bw = L.bw, bh = L.bh, lh = L.lh, lw = L.lw, rw = L.rw, cx = L.cx, bt = L.bt, lt = L.lt, bl = cx - bw/2;
    grad("gN", [[0,"#4FE3D0"],[.55,"#8E8BFF"],[1,"#FF7AB6"]]);
    grad("gB", [[0,"#2D2853"],[1,"#181630"]], {x1:0, y1:0, x2:0, y2:1});
    grad("gL", [[0,"#3A3366"],[1,"#26214A"]], {x1:0, y1:0, x2:0, y2:1});
    grad("gR", [[0,"#D94B92"],[.5,"#FF9CCB"],[1,"#D94B92"]]);
    grad("gRH", [[0,"#D94B92"],[.5,"#FF9CCB"],[1,"#D94B92"]], {x1:0, y1:0, x2:0, y2:1});
    grad("gT", [[0,"#FF8EC4"],[1,"#C9468C"]], {x1:0, y1:0, x2:0, y2:1});
    grad("gG", [[0,"#FFF8E1"],[.35,"#FFD27A",.75],[1,"#FF7AB6",0]], {r:.5, cx:.5, cy:.5});
    // Licht aus dem Paket (erst beim Öffnen sichtbar)
    P.glow = el("g", {opacity:0});
    P.rays = el("g", {}, P.glow);
    for (var i = 0; i < 12; i++) el("path", {d:"M0,0 L" + (-bw*.07) + "," + (-bw*1.5) + " L" + (bw*.07) + "," + (-bw*1.5) + "Z", fill:"#FFE6A8", opacity:.08, transform:"rotate(" + (i*30) + ")"}, P.rays);
    el("ellipse", {cx:0, cy:0, rx:bw*.85, ry:bw*.7, fill:"url(#gG)"}, P.glow);
    // Paket
    P.body = el("g", {});
    el("rect", {x:bl, y:bt, width:bw, height:bh, rx:9, fill:"none", stroke:"url(#gN)", "stroke-width":8, opacity:.22}, P.body);
    el("rect", {x:bl, y:bt, width:bw, height:bh, rx:9, fill:"url(#gB)", stroke:"url(#gN)", "stroke-width":1.8}, P.body);
    el("rect", {x:bl + 6, y:bt + 6, width:bw - 12, height:bh - 12, rx:5, fill:"none", stroke:"#fff", "stroke-opacity":.07}, P.body);
    [[.17,.22],[.83,.2],[.16,.8],[.84,.8]].forEach(function(f){ flake(bl + bw*f[0], bt + bh*f[1], bw*.045, P.body); });
    [[.3,.14],[.7,.86],[.09,.5],[.92,.36],[.62,.13],[.37,.88]].forEach(function(f){ el("circle", {cx:bl + bw*f[0], cy:bt + bh*f[1], r:1.4, fill:"#8E8BFF", opacity:.7}, P.body); });
    el("rect", {x:bl, y:bt, width:bw, height:5, fill:"#000", opacity:.3}, P.body);
    var hy = bt + bh*.5 - rw/2;
    P.hL = el("rect", {x:bl, y:hy, width:bw/2, height:rw, fill:"url(#gRH)", stroke:"#FFC2DD", "stroke-opacity":.5, "stroke-width":1}, P.body);
    P.hR = el("rect", {x:cx, y:hy, width:bw/2, height:rw, fill:"url(#gRH)", stroke:"#FFC2DD", "stroke-opacity":.5, "stroke-width":1}, P.body);
    P.vB = el("rect", {x:cx - rw/2, y:bt, width:rw, height:bh, fill:"url(#gR)", stroke:"#FFC2DD", "stroke-opacity":.5, "stroke-width":1}, P.body);
    // Anhänger "Für …"
    var tw = bw*.44, th = bw*.17, tx = bl + bw*.05, ty = bt + bh*.72;
    P.tag = el("g", {}); P.tagXY = {x:tx, y:ty};
    el("path", {d:"M0,0 L" + th*.36 + "," + (-th/2) + " H" + tw + " V" + th/2 + " H" + th*.36 + "Z", fill:"#1B1830", stroke:"#FFD27A", "stroke-width":1.3, "stroke-linejoin":"round"}, P.tag);
    el("circle", {cx:th*.33, cy:0, r:2.6, fill:"none", stroke:"#FFD27A", "stroke-width":1.1}, P.tag);
    var tt = el("text", {x:(th*.55 + tw)/2, y:th*.13, "text-anchor":"middle", fill:"#FFD27A", "font-family":"Inter,system-ui,sans-serif", "font-weight":700,
      "font-size":Math.min(th*.4, (tw - th*.6) / Math.max(6, ("Für " + to).length*.56))}, P.tag);
    tt.textContent = "Für " + to;
    // Deckel
    P.lid = el("g", {});
    el("rect", {x:cx - lw/2, y:lt, width:lw, height:lh, rx:7, fill:"none", stroke:"url(#gN)", "stroke-width":8, opacity:.22}, P.lid);
    el("rect", {x:cx - lw/2, y:lt, width:lw, height:lh, rx:7, fill:"url(#gL)", stroke:"url(#gN)", "stroke-width":1.8}, P.lid);
    P.vL = el("rect", {x:cx - rw/2, y:lt, width:rw, height:lh, fill:"url(#gR)", stroke:"#FFC2DD", "stroke-opacity":.5, "stroke-width":1}, P.lid);
    // Bandenden
    P.tails = el("g", {});
    P.tg = [0,1].map(function(){ return el("path", {fill:"none", stroke:"#FF7AB6", "stroke-width":7, opacity:.22, "stroke-linejoin":"round"}, P.tails); });
    P.tp = [0,1].map(function(){ return el("path", {fill:"url(#gT)", stroke:"#FFC2DD", "stroke-opacity":.6, "stroke-width":1, "stroke-linejoin":"round"}, P.tails); });
    // Schleife
    P.bow = el("g", {});
    var a = bw*.34, b = bw*.23;
    P.loops = [-1, 1].map(function(sg){
      var g = el("g", {}, P.bow), d = "M0,0 C" + sg*a*.28 + "," + (-b*1.5) + " " + sg*a*1.12 + "," + (-b*1.28) + " " + sg*a + "," + (-b*.28) + " C" + sg*a*.92 + "," + b*.32 + " " + sg*a*.34 + "," + b*.26 + " 0,0Z";
      el("path", {d:d, fill:"none", stroke:"#FF7AB6", "stroke-width":7, opacity:.25}, g);
      el("path", {d:d, fill:"url(#gT)", stroke:"#FFC2DD", "stroke-opacity":.7, "stroke-width":1.2}, g);
      el("path", {d:"M" + sg*a*.14 + "," + (-b*.12) + " C" + sg*a*.42 + "," + (-b*.82) + " " + sg*a*.78 + "," + (-b*.8) + " " + sg*a*.84 + "," + (-b*.32), fill:"none", stroke:"#fff", "stroke-opacity":.4, "stroke-width":1.2, "stroke-linecap":"round"}, g);
      return g; });
    P.knot = el("rect", {x:-bw*.07, y:-bw*.06, width:bw*.14, height:bw*.12, rx:bw*.03, fill:"url(#gR)", stroke:"#FFC2DD", "stroke-opacity":.8, "stroke-width":1.2}, P.bow);
    // Zieh-Hinweis am rechten Bandende
    P.hint = el("g", {opacity:0, "pointer-events":"none"});
    var ring = el("circle", {cx:0, cy:0, r:16, fill:"none", stroke:"#FFD27A", "stroke-width":2}, P.hint);
    el("animate", {attributeName:"r", values:"12;30", dur:"1.6s", repeatCount:"indefinite"}, ring);
    el("animate", {attributeName:"opacity", values:".9;0", dur:"1.6s", repeatCount:"indefinite"}, ring);
    el("circle", {cx:0, cy:0, r:5, fill:"#FFD27A"}, P.hint);
    var fg = el("g", {}, P.hint), dx = R[1].x - L.K.x, dy = R[1].y - L.K.y, dl = Math.hypot(dx, dy) || 1, mx = dx/dl*70, my = dy/dl*70;
    el("animateTransform", {attributeName:"transform", type:"translate", values:"0,0;0,0;" + mx + "," + my + ";" + mx + "," + my, keyTimes:"0;.2;.75;1", dur:"2.2s", repeatCount:"indefinite"}, fg);
    var ft = el("text", {x:-4, y:30, "font-size":30, "text-anchor":"middle"}, fg); ft.textContent = "👆";
    P.hint.setAttribute("transform", "translate(" + R[1].x + "," + R[1].y + ")");
  }

  // Bandende als Streifen von Knoten K zu Ende e, mit Schwalbenschwanz
  function tailPath(i){
    var K = L.K, e = E[i], d = Math.hypot(e.x - K.x, e.y - K.y) || 1, s = Math.max(0, Math.min(1, d / L.rl[i] - 1));
    var dr = {x:e.x + (i ? 1 : -1)*L.bw*.04, y:K.y + (e.y - K.y)*.2}, mid = {x:(K.x + e.x)/2, y:(K.y + e.y)/2};
    var C = {x:dr.x + (mid.x - dr.x)*s, y:dr.y + (mid.y - dr.y)*s};
    var n = 14, lp = [], rp = [], w0 = L.rw*.55, w1 = L.rw*.72, tx = 0, ty = 0;
    for (var k = 0; k <= n; k++){
      var t = k/n, it = 1 - t, x = it*it*K.x + 2*it*t*C.x + t*t*e.x, y = it*it*K.y + 2*it*t*C.y + t*t*e.y;
      tx = 2*it*(C.x - K.x) + 2*t*(e.x - C.x); ty = 2*it*(C.y - K.y) + 2*t*(e.y - C.y);
      var tl = Math.hypot(tx, ty) || 1, nx = -ty/tl, ny = tx/tl, w = (w0 + (w1 - w0)*t)/2;
      lp.push([x + nx*w, y + ny*w]); rp.push([x - nx*w, y - ny*w]); tx /= tl; ty /= tl;
    }
    var notch = [e.x - tx*w1*.55, e.y - ty*w1*.55], pts = lp.concat([notch], rp.reverse());
    return "M" + pts.map(function(p){ return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join("L") + "Z";
  }
  function prog(i){ return Math.min(1, Math.hypot(E[i].x - R[i].x, E[i].y - R[i].y) / L.thr); }
  function draw(){
    for (var i = 0; i < 2; i++){ var d = tailPath(i); P.tp[i].setAttribute("d", d); P.tg[i].setAttribute("d", d); }
    P.tails.setAttribute("opacity", tailOp);
    var p0 = prog(0), p1 = prog(1);
    var kx = L.K.x + ((E[1].x - R[1].x)*p1 + (E[0].x - R[0].x)*p0)*.03, ky = L.K.y + ((E[1].y - R[1].y)*p1 + (E[0].y - R[0].y)*p0)*.03;
    P.bow.setAttribute("transform", "translate(" + kx.toFixed(1) + "," + ky.toFixed(1) + ")");
    P.loops[0].setAttribute("transform", "scale(" + Math.max(.001, (1 - .5*p0 - .2*p1)*loopK).toFixed(3) + ")");
    P.loops[1].setAttribute("transform", "scale(" + Math.max(.001, (1 - .5*p1 - .2*p0)*loopK).toFixed(3) + ")");
  }

  function pt(ev){ return {x:ev.clientX, y:ev.clientY}; }
  function distTail(i, p){ var best = 1e9; for (var k = 0; k <= 10; k++){ var t = k/10, x = L.K.x + (E[i].x - L.K.x)*t, y = L.K.y + (E[i].y - L.K.y)*t, dd = Math.hypot(p.x - x, p.y - y) - t*10; if (dd < best) best = dd; } return best; }
  function showHint(on){ hint.classList.toggle("on", on); P.hint && P.hint.setAttribute("opacity", on ? 1 : 0); }

  root.addEventListener("touchmove", function(ev){ ev.preventDefault(); }, {passive:false});
  root.addEventListener("pointerdown", function(ev){
    if (ev.target.closest && ev.target.closest("button")) return;
    audioInit(); lastAct = performance.now();
    if (state !== "idle") return;
    var p = pt(ev), bi = 0, bd = 1e9;
    for (var i = 0; i < 2; i++){ var d = distTail(i, p); if (d < bd){ bd = d; bi = i; } }
    if (bd > Math.max(44, L.bw*.2)){
      if (Math.hypot(p.x - L.K.x, p.y - L.K.y) < L.bw*.5 || (p.y > L.lt && p.y < L.bb && Math.abs(p.x - L.cx) < L.bw*.55)){ hint.innerHTML = "Fass ein <b>Ende der Schleife</b> an und zieh es weg"; showHint(true); haptic(8); }
      return;
    }
    ev.preventDefault();
    state = "drag"; spring = null; drag = {i:bi, id:ev.pointerId, ox:E[bi].x - p.x, oy:E[bi].y - p.y, step:0};
    try { root.setPointerCapture(ev.pointerId); } catch(e){}
    showHint(false); haptic(8);
  });
  root.addEventListener("pointermove", function(ev){
    if (state !== "drag" || !drag || ev.pointerId !== drag.id) return;
    var p = pt(ev); E[drag.i] = {x:p.x + drag.ox, y:p.y + drag.oy}; lastAct = performance.now();
    var pr = prog(drag.i), st = Math.floor(pr*5);
    if (st > drag.step){ drag.step = st; haptic(6); }
    if (pr >= 1) untie(drag.i);
  });
  function release(ev){
    if (state !== "drag" || !drag || (ev && ev.pointerId !== drag.id)) return;
    var i = drag.i, pr = prog(i); drag = null; state = "idle"; tries++;
    spring = {i:i, from:{x:E[i].x, y:E[i].y}, t0:performance.now()};
    if (pr > .25){ hint.innerHTML = "Fast! Noch ein Stück <b>weiter ziehen</b>"; showHint(true); }
  }
  root.addEventListener("pointerup", release); root.addEventListener("pointercancel", release);
  help.addEventListener("click", function(){ audioInit(); if (state === "idle") untie(1); });

  function ease(t){ return t < .5 ? 2*t*t : 1 - Math.pow(-2*t + 2, 2)/2; }
  function tween(ms, fn, delay){ return new Promise(function(res){ setTimeout(function(){ var t0 = performance.now();
    (function f(){ var t = Math.min(1, (performance.now() - t0)/ms); fn(t); if (t < 1) requestAnimationFrame(f); else res(); })(); }, delay || 0); }); }

  function untie(i){
    if (state === "open") return;
    state = "open"; drag = null; spring = null; showHint(false); help.hidden = true; haptic(18);
    var j = 1 - i, e0 = {x:E[i].x, y:E[i].y}, dx = E[i].x - L.K.x, dy = E[i].y - L.K.y, dl = Math.hypot(dx, dy) || 1, f0 = {x:E[j].x, y:E[j].y};
    var lb = loopK;
    tween(420, function(t){ var q = t*t; E[i] = {x:e0.x + dx/dl*W*.9*q, y:e0.y + dy/dl*W*.9*q}; E[j] = {x:f0.x + (j ? 1 : -1)*20*t, y:f0.y + H*.35*q}; tailOp = 1 - t; });
    tween(300, function(t){ loopK = lb*(1 - t); P.knot.setAttribute("opacity", 1 - t); });
    tween(520, function(t){ var q = ease(t);
      P.hL.setAttribute("transform", "translate(" + (-L.bw*.55*q) + ",0)"); P.hL.setAttribute("opacity", 1 - t);
      P.hR.setAttribute("transform", "translate(" + (L.bw*.55*q) + ",0)"); P.hR.setAttribute("opacity", 1 - t);
      P.vB.setAttribute("transform", "translate(0," + (L.bh*.35*q) + ")"); P.vB.setAttribute("opacity", 1 - t);
      P.vL.setAttribute("opacity", 1 - t);
      P.tag.setAttribute("opacity", 1 - t); P.tagDrop = H*.25*t*t; }, 160);
    var lcx = L.cx, lcy = L.lt + L.lh/2;
    tween(380, function(t){ var q = Math.sin(t*Math.PI*.5); P.lid.setAttribute("transform", "translate(0," + (-L.lh*.7*q) + ") rotate(" + (Math.sin(t*Math.PI*3)*4*(1 - t)) + " " + lcx + " " + lcy + ")"); }, 620)
      .then(function(){ haptic(20); chime(); burst(L.cx, L.bt, 150, 1.6, Math.max(700, H*1.05));
        tween(650, function(t){ var q = t*t; P.lid.setAttribute("transform", "translate(" + (L.bw*.9*q) + "," + (-L.lh*.7 - H*.55*Math.pow(t, 1.4)) + ") rotate(" + (28*t) + " " + lcx + " " + lcy + ")"); P.lid.setAttribute("opacity", 1 - q); });
        tween(700, function(t){ var q = ease(t); P.glow.setAttribute("opacity", q); P.glowS = .4 + .6*q; });
        head.classList.add("off");
        tween(900, function(t){ var q = ease(t); P.body.setAttribute("transform", "translate(0," + (24*q) + ")"); P.body.setAttribute("opacity", 1 - .55*q); }, 300);
        setTimeout(showCard, 380);
      });
  }
  function showCard(){
    var dy = L.bt - H/2;
    card.style.transition = "none"; card.style.opacity = "0"; card.style.transform = "translate(-50%,calc(-50% + " + dy + "px)) scale(.14)";
    void card.offsetWidth;
    card.style.transition = "transform 1s cubic-bezier(.18,.9,.24,1.12), opacity .45s ease-out";
    card.style.opacity = "1"; card.style.transform = "translate(-50%,-50%) scale(1)"; card.classList.add("on");
    setTimeout(function(){ haptic(10); }, 700);
  }
  // Nach der Nachricht: Auswahl Werbevideo ansehen / weiter zur App (Pez, 2026-12-14),
  // nur wenn es für diesen Freund ein eigenes Werbevideo gibt (window.PROMO_VIDEOS aus erklaervideo.js).
  var promo = (window.PROMO_VIDEOS || {})[G.code], choiceShown = false;
  function showChoices(){
    var inn = card.querySelector(".in");
    inn.innerHTML = '<div class="g-ck">✦ Bevor es losgeht</div><h2>Magst du dir zuerst ein Video ansehen?</h2>' +
      '<p>Ein kurzer Film zeigt dir, was dein City Guide alles kann.</p>' +
      '<button class="g-btn" type="button" data-v="promo">▶ Werbevideo ansehen</button>' +
      '<button class="g-btn2 g-go" type="button">Weiter zur App ✨</button>';
    inn.querySelectorAll("[data-v]").forEach(function(b){ b.addEventListener("click", function(){ haptic(10); playVid(promo); }); });
    inn.querySelector(".g-go").addEventListener("click", reveal);
  }
  function playVid(src){
    var box = document.createElement("div"); box.className = "g-vid";
    box.innerHTML = '<div class="g-vtop"><button type="button">‹ Zurück</button></div>' +
      '<video src="' + src + '.mp4" poster="' + src + '.jpg" controls playsinline autoplay preload="auto"></video>';
    var v = box.querySelector("video"), close = function(){ try { v.pause(); } catch(e){} box.remove(); cv.style.visibility = ""; };
    cv.style.visibility = "hidden"; // kein Schnee über dem Video
    box.querySelector("button").addEventListener("click", close); v.addEventListener("ended", close);
    root.appendChild(box);
  }
  card.querySelector(".g-btn").addEventListener("click", function(){
    if (state === "gone") return;
    if (promo && !choiceShown){ choiceShown = true; haptic(10); showChoices(); return; }
    reveal();
  });
  function reveal(){
    if (state === "gone") return; state = "gone"; haptic(14); audioInit();
    var b = card.getBoundingClientRect(), ox = b.left + b.width/2, oy = b.top + b.height/2, maxR = Math.hypot(Math.max(ox, W - ox), Math.max(oy, H - oy)) + 4;
    burst(ox, oy, 90, 2.4, Math.max(600, H*.8));
    card.style.transition = "transform .35s ease-in, opacity .35s ease-in"; card.style.transform = "translate(-50%,-50%) scale(.92)"; card.style.opacity = "0";
    if (!G.preview && G.code) store.set("gift-" + G.code, Date.now());
    // Nach dem Geschenk immer mit der Städteübersicht starten, auch wenn auf dem Gerät zuletzt eine Stadt offen war (Pez, 2026-12-24)
    if (!G.deep){ try { S.chosen = false; show("cities"); } catch(e){} }
    var useMask = window.CSS && CSS.supports && (CSS.supports("-webkit-mask-image", "radial-gradient(#000,#fff)") || CSS.supports("mask-image", "radial-gradient(#000,#fff)"));
    tween(900, function(t){ var q = ease(t), r = maxR*q;
      snowA = 1 - t;
      if (useMask){ var m = "radial-gradient(circle at " + ox + "px " + oy + "px, transparent " + r.toFixed(1) + "px, #000 " + (r + 1.5).toFixed(1) + "px)"; root.style.webkitMaskImage = m; root.style.maskImage = m; }
      else root.style.opacity = 1 - t;
    }, 120).then(function(){ root.remove(); giftEnd(); });
  }

  // Hauptschleife: Schnee, Konfetti, Wackeln im Ruhezustand, Federn zurück
  var last = performance.now();
  function loop(now){
    var dt = Math.min(.05, (now - last)/1000); last = now;
    var alive = !!root.isConnected;
    if (alive && P.tp){
      if (state === "idle"){
        if (spring){ var t = (now - spring.t0)/1000, k = Math.exp(-6*t)*Math.cos(11*t), s = spring.i;
          E[s] = {x:R[s].x + (spring.from.x - R[s].x)*k, y:R[s].y + (spring.from.y - R[s].y)*k}; if (t > 1.2) spring = null; }
        else { for (var i = 0; i < 2; i++) E[i] = {x:R[i].x + Math.sin(now/700 + i*2)*1.6, y:R[i].y + Math.cos(now/900 + i)*1.2}; }
        var idle = now - lastAct;
        if (idle > 1800 && !hint.classList.contains("on")){ hint.innerHTML = "Zieh am <b>Ende der Schleife</b>, um dein Geschenk zu öffnen"; showHint(true); }
        if (now - tShow > 15000 && tries < 99 && help.hidden) help.hidden = false;
      }
      draw();
      var sw = Math.sin(now/650)*3;
      P.tag.setAttribute("transform", "translate(" + P.tagXY.x + "," + (P.tagXY.y + (P.tagDrop || 0)) + ") rotate(" + (-7 + sw) + ")");
      P.rays.setAttribute("transform", "rotate(" + (now/90 % 360).toFixed(1) + ")");
      P.glow.setAttribute("transform", "translate(" + L.cx + "," + L.bt + ") scale(" + (P.glowS || .4) + ")");
    }
    cx2.setTransform(DPR, 0, 0, DPR, 0, 0); cx2.clearRect(0, 0, innerWidth, innerHeight);
    if (snowA > 0){ cx2.fillStyle = "#fff";
      for (var n = 0; n < snow.length; n++){ var f = snow[n]; f.y += f.v*dt; f.x += Math.sin(now/1000 + f.ph)*.25; if (f.y > innerHeight + 4){ f.y = -4; f.x = Math.random()*innerWidth; }
        cx2.globalAlpha = f.a*snowA; cx2.beginPath(); cx2.arc(f.x, f.y, f.r, 0, 6.283); cx2.fill(); } }
    for (var c = conf.length - 1; c >= 0; c--){ var q = conf[c];
      q.vy += 1100*dt; q.vx *= Math.pow(.25, dt); q.vy *= Math.pow(.4, dt); q.x += q.vx*dt; q.y += q.vy*dt; q.r += q.vr*dt; q.f += q.vf*dt;
      if (q.y > innerHeight + 30){ conf.splice(c, 1); continue; }
      cx2.globalAlpha = 1; cx2.save(); cx2.translate(q.x, q.y); cx2.rotate(q.r); cx2.scale(1, Math.cos(q.f)); cx2.fillStyle = q.c;
      if (q.st){ cx2.beginPath(); cx2.arc(0, 0, q.h*.7, 0, 6.283); cx2.fill(); } else cx2.fillRect(-q.w/2, -q.h/2, q.w, q.h);
      cx2.restore(); }
    cx2.globalAlpha = 1;
    if (alive || conf.length) requestAnimationFrame(loop); else cv.remove();
  }
  addEventListener("resize", function(){ fxSize(); if (state === "idle" && root.isConnected) layout(); });
  layout(); draw(); requestAnimationFrame(loop);
}
