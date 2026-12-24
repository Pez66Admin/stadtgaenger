/* ---------- Start und Ziel der Tour (Audit B10) ----------
   Statt zwei Klapplisten mit allen Orten: je eine Zeile „Start“ und „Ende der Tour“, die ein Blatt öffnet.
   Im Blatt oben die häufigen Wahlen (Mein Standort, Stadtmitte bzw. Offen/Zurück), dann Suche (Name, Adresse,
   Link oder Koordinaten), Karte, zuletzt verwendet, Lieblingsorte und die Orte der Stadt (filtert beim Tippen).
   Die alten <select> bleiben unsichtbar als Datenhalter: readStart(), fillEndSel() und S.ret arbeiten unverändert.
   Die Koordinaten-Hilfe (#locBox) erscheint wie bisher nur, wenn der Standort nicht freigegeben wurde. */
{ const st = document.createElement("style"); st.textContent = `
.szs{margin:6px 0 2px;display:flex;gap:6px}
.szs input{flex:1;min-width:0;padding:9px 11px;border-radius:10px;border:1px solid var(--line);font:inherit;background:var(--surface);color:var(--ink)}
.szrow{display:flex;align-items:center;gap:10px;width:100%;text-align:left;padding:10px 4px;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit}
.szrow .i{width:26px;text-align:center;flex:none;font-size:1.05rem}
.szrow .t{flex:1;min-width:0}
.szrow .t small{display:block;color:var(--muted);font-size:.8rem;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.szrow[aria-current="true"]{font-weight:600}
.szrow[aria-current="true"]::after{content:"✓";color:var(--teal);font-weight:700}
.szh{margin:16px 0 2px;font-weight:600;font-size:.82rem;color:var(--muted);text-transform:uppercase;letter-spacing:.03em}
.szmsg{font-size:.86rem;color:var(--muted);margin:6px 0}`; document.head.appendChild(st); }

const szRecentKey = () => "szRecent-" + S.city.id;
const szRecent = () => store.get(szRecentKey(), []);
function szRemember(x){ if (!x || x.lat == null || !x.label) return;
  const L = szRecent().filter(r => !(Math.abs(r.lat-x.lat) < 1e-5 && Math.abs(r.lon-x.lon) < 1e-5) && r.label !== x.label);
  L.unshift({lat:x.lat, lon:x.lon, label:x.label}); store.set(szRecentKey(), L.slice(0, 4)); }

// Suche: Koordinaten, Link oder Name/Adresse rund um die Stadt → [{n,a,lat,lon}]
async function szFind(q){
  const c = parseCoords(q); if (c) return [{n:"Eingefügte Koordinaten", a:`${c.lat.toFixed(5)}, ${c.lon.toFixed(5)}`, lat:c.lat, lon:c.lon}];
  if (/^https?:\/\//i.test(q)){ const r = window.apiGet ? await apiGet("/resolve?u=" + encodeURIComponent(q)).catch(() => null) : null;
    return r && r.lat != null ? [{n:r.n || "Ort aus dem Link", a:"", lat:r.lat, lon:r.lon}] : []; }
  const ctr = {lat:S.city.center[0], lon:S.city.center[1]}; let items = [];
  try { const r = window.apiGet ? await apiGet(`/find?q=${encodeURIComponent(q)}&lat=${ctr.lat.toFixed(4)}&lon=${ctr.lon.toFixed(4)}`) : null; if (r && r.items) items = r.items; } catch(e){}
  if (!items.length){ try { const d = 0.25, r = await fetch("https://nominatim.openstreetmap.org/search?" + new URLSearchParams({format:"jsonv2", q, limit:"6", "accept-language":"de", viewbox:`${ctr.lon-d},${ctr.lat+d},${ctr.lon+d},${ctr.lat-d}`, bounded:"1"})).then(x=>x.json());
    items = r.map(x => ({n:x.name || x.display_name.split(",")[0], a:x.display_name, lat:+x.lat, lon:+x.lon})); } catch(e){} }
  return items.filter(x => x.lat != null && dist(ctr, x) < 40);
}

const szRow = (key, icon, title, sub, cur) => `<button type="button" class="szrow" data-k="${esc(key)}"${cur ? ' aria-current="true"' : ""}><span class="i">${icon}</span><span class="t">${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ""}</span></button>`;
const szNear = pt => { const nb = nearestPoi(pt); return nb && nb.d < 1.5 ? "nahe " + nb.p.n : ""; };

function szSheet(kind){
  const id = kind === "start" ? "tsStart" : "tsEnd", fs = tSheet(id, kind === "start" ? "Wo startest du?" : "Wo soll die Tour enden?");
  const body = fs.querySelector(".tbody");
  body.innerHTML = `<div class="szfix"></div>
    <div class="szs"><input type="search" enterkeyhint="search" placeholder="Hotel, Adresse, Ort oder Koordinaten" aria-label="Ort suchen"><button class="btn small primary" type="button">Suchen</button></div>
    <div class="szres"></div><div class="szlist"></div>`;
  const inp = body.querySelector("input"), res = body.querySelector(".szres"), list = body.querySelector(".szlist");
  const acts = {};   // key → Aktion
  const fix = () => {
    const R = S.ret, cs = S.start || {};
    let h = "";
    if (kind === "start"){
      acts.here = () => { fs.hidden = true; $("#btnLoc").click(); };
      acts.center = () => { $("#startSel").value = "c"; readStart(); szChosen(); };
      acts.map = () => { fs.hidden = true; $("#btnPickMap").click(); };
      h += szRow("here", "📍", "Mein Standort", cs.custom && /^Mein Standort/.test(cs.label) ? cs.label.replace(/^Mein Standort ?/, "").replace(/^\(|\)$/g, "") || "aktuell" : "per GPS", cs.custom && /^Mein Standort/.test(cs.label));
      if (cs.custom && !/^Mein Standort/.test(cs.label)) h += szRow("keep", "📌", cs.label, "aktueller Start", true), acts.keep = () => {};
      h += szRow("center", "🏙️", "Stadtmitte", S.city.name, !cs.custom && !cs.id);
      h += szRow("map", "🗺️", "Auf der Karte wählen", "Tippe danach auf die Karte");
    } else {
      const cust = tmpEnd();
      acts.open = () => { S.ret = false; }; acts.back = () => { S.ret = true; };
      acts.here = () => { $("#endHere").click(); };
      h += szRow("open", "🏁", "Offen", "Endet beim letzten Ort", !R);
      h += szRow("back", "↩️", "Zurück zum Start", S.start?.label || "", R === true);
      if (cust){ acts.cust = () => { S.ret = cust; }; h += szRow("cust", "📌", cust.label, "eigenes Ziel für heute", R && R.lat === cust.lat && R.lon === cust.lon); }
      h += szRow("here", "📍", "Mein Standort jetzt", "Wo du gerade bist");
    }
    const rec = szRecent().filter(r => !(kind === "start" ? cs.lat === r.lat && cs.lon === r.lon : R && R.lat === r.lat && R.lon === r.lon));
    if (rec.length){ h += `<div class="szh">Zuletzt verwendet</div>`; rec.forEach((r,i) => { acts["r"+i] = () => szPick(kind, r.lat, r.lon, r.label); h += szRow("r"+i, "🕘", r.label, szNear(r)); }); }
    const fv = typeof cityFavs === "function" ? cityFavs() : [];
    if (fv.length){ h += `<div class="szh">♥ Lieblingsorte</div>`; fv.forEach(v => { acts["v"+v.k] = () => v.t === "p" ? szPoi(kind, v.id) : szPick(kind, v.lat, v.lon, v.n); h += szRow("v"+v.k, "♥", v.n, ""); }); }
    body.querySelector(".szfix").innerHTML = h;
  };
  const pois = () => {
    const q = inp.value.trim().toLowerCase(), R = S.ret;
    let ps = S.city.pois.filter(p => !p.evt && (!q || p.n.toLowerCase().includes(q) || (p.q||"").toLowerCase().includes(q))).sort((a,b) => a.n.localeCompare(b.n));
    let h = ps.length ? `<div class="szh">Sehenswürdigkeiten${q ? "" : ` (${ps.length})`}</div>` : "";
    ps.forEach(p => { acts["p"+p.id] = () => szPoi(kind, p.id); h += szRow("p"+p.id, `<span style="color:var(--c-${p.c})">●</span>`, p.n, "", kind === "start" ? S.start?.id === p.id : R && R.id === p.id && !R.fav); });
    if (kind === "end"){ const fd = (S.city.food||[]).map((f,i) => ({f,i})).filter(x => !x.f.area && (!q || x.f.n.toLowerCase().includes(q)));
      if (fd.length){ h += `<div class="szh">Essen & Trinken</div>`; fd.forEach(x => { acts["f"+x.i] = () => { S.ret = endFromSel("f"+x.i); }; h += szRow("f"+x.i, "🍴", x.f.n, "", R && R.n === x.f.n); }); } }
    if (q && !ps.length) h += `<p class="szmsg">Kein Ort der Stadt passt. Tippe auf „Suchen“, um Hotels und Adressen zu finden.</p>`;
    list.innerHTML = h;
  };
  const search = async () => {
    const q = inp.value.trim(); if (!q) return; res.innerHTML = `<p class="szmsg">Suche …</p>`;
    const items = await szFind(q);
    if (!items.length){ res.innerHTML = `<p class="szmsg">Nichts gefunden. Versuch es mit einem anderen Namen oder der Straße.</p>`; return; }
    res.innerHTML = `<div class="szh">Suchergebnisse</div>` + items.map((x,i) => { acts["s"+i] = () => szPick(kind, x.lat, x.lon, x.n); return szRow("s"+i, "🔎", x.n, x.a || ""); }).join("");
  };
  inp.oninput = () => { res.innerHTML = ""; pois(); };
  inp.onkeydown = e => { if (e.key === "Enter"){ e.preventDefault(); search(); } };
  body.querySelector(".szs button").onclick = search;
  body.onclick = e => { const b = e.target.closest(".szrow"); if (!b) return; const a = acts[b.dataset.k]; if (!a) return;
    a(); if (!fs.hidden){ fs.hidden = true; } if (kind === "end") fillEndSel(); szRender(); };
  fix(); pois(); return fs;
}
// Bewusst gewählter Start: das automatische GPS vor dem Planen (web-extra.js) soll ihn nicht mehr überschreiben
function szChosen(){ try { locTried = true; } catch(e){} const lb = $("#locBox"); if (lb) lb.hidden = true; }
function szPoi(kind, id){
  if (kind === "start"){ $("#startSel").value = String(id); if ($("#startSel").value !== String(id)) return; readStart(); szChosen(); }
  else S.ret = endFromSel("p" + id);
}
function szPick(kind, lat, lon, label){
  if (kind === "start"){ setCustomStart(lat, lon, label); szChosen(); toast("Start: " + S.start.label); }
  else setTmpEnd({lat, lon}, label);
  szRemember({lat, lon, label});
}
function szOpen(kind){ szSheet(kind); tOpen(kind === "start" ? "tsStart" : "tsEnd");
  setTimeout(() => document.querySelector(`#${kind === "start" ? "tsStart" : "tsEnd"} .szs input`)?.blur(), 0); }

function szRender(){
  const sb = $("#szStartBtn"), eb = $("#szEndBtn"); if (!sb || !S.city) return;
  const s = S.start, R = S.ret;
  const sl = !s || (!s.custom && !s.id) ? `Stadtmitte` : s.id ? `Bei: ${s.label}` : s.label;
  sb.querySelector(".tx").innerHTML = `<b>${esc(sl)}</b>` + (!s || (!s.custom && !s.id) ? `<br>Tipp: „Mein Standort“ startet dort, wo du bist` : "");
  const el = !R ? "Offen" : R === true ? "Zurück zum Start" : (R.id && !R.fav ? "Bei: " : "") + (R.label || R.n || "Eigenes Ziel");
  eb.querySelector(".tx").innerHTML = `<b>${esc(el)}</b>` + (!R ? `<br>endet beim letzten Ort` : "");
}

function szLayout(){
  const sf = tField("#startSel"), ef = tField("#endSel"); if (!sf || !ef || $("#szStartBtn")) return;
  const sb = document.createElement("button"); sb.type = "button"; sb.className = "tsum"; sb.id = "szStartBtn";
  sb.innerHTML = `<span class="tx"></span><span class="go">Ändern</span>`;
  $("#startSel").hidden = true; $("#btnLoc").closest(".row").hidden = true; $("#startSel").after(sb);
  const eb = document.createElement("button"); eb.type = "button"; eb.className = "tsum"; eb.id = "szEndBtn";
  eb.innerHTML = `<span class="tx"></span><span class="go">Ändern</span>`;
  $("#endSel").hidden = true; $("#endSel").after(eb);
  // Die alte Suchbox fürs Ziel bleibt nur als Daten- und Funktionsquelle (#endHere)
  $("#endBox").style.display = "none";
  sb.onclick = () => szOpen("start"); eb.onclick = () => szOpen("end");
  // Hinweis in der Koordinaten-Hilfe passt nicht mehr zur Klappliste
  document.querySelectorAll("#locBox li").forEach(li => { if (/unter Start/.test(li.textContent)) li.innerHTML = "Oder bei „Start“ einen Ort der Stadt oder dein Hotel wählen."; });
  szRender();
}
document.addEventListener("keydown", e => { if (e.key === "Escape") document.querySelectorAll("#tsStart,#tsEnd").forEach(x => x.hidden = true); });

// Zusammenfassung aktuell halten, wenn Start oder Ziel anderswo gesetzt werden (GPS, Karte, geteilte Tour)
{ const bS = fillStartSel; fillStartSel = function(){ bS.apply(this, arguments); szRender(); }; }
{ const bE = fillEndSel; fillEndSel = function(){ bE.apply(this, arguments); szRender(); }; }
{ const bT = setTmpEnd; setTmpEnd = function(c, name){ bT.apply(this, arguments); if (name && !/^Hier \(/.test(name)) szRemember({lat:c.lat, lon:c.lon, label:name}); szRender(); }; }
szLayout();
