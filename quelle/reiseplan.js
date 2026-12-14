/* ---------- Reise planen: eigene Seite je fertiger Stadt (city.trip) ----------
   Knopf auf der Stadtseite direkt vor „Über <Stadt>“. Die Seite zeigt Reisezeit (Klima-Linien),
   was man vorab buchen muss (abhakbare Checkliste mit Frist), Anreise, Tickets, Feiertage, Geld, Sicherheit.
   Mit Reisedatum (nur auf dem Gerät gespeichert) passt sich die Seite an: Klima des Monats, Feiertage,
   Termine und konkrete Buchungsfristen. Jede Angabe hat Quellen und Prüfdatum. */
(() => {
  const MON = ["Jan","Feb","Mär","Apr","Mai","Jun","Jul","Aug","Sep","Okt","Nov","Dez"];
  const MONL = ["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"];
  const IC = {
    suit: '<rect x="3.5" y="7.5" width="17" height="12" rx="2.5"/><path d="M9 7.5V5.5a1.5 1.5 0 011.5-1.5h3A1.5 1.5 0 0115 5.5v2M3.5 12.5h17M8 7.5v12M16 7.5v12"/>',
    museum: '<path d="M3 9.5L12 4l9 5.5M5 10v8M9.5 10v8M14.5 10v8M19 10v8M3 20h18"/>',
    car: '<path d="M4 16.5V12l2-5h12l2 5v4.5M4 12h16"/><circle cx="7.5" cy="16.5" r="1.8"/><circle cx="16.5" cy="16.5" r="1.8"/>',
    fork: '<path d="M7 3v8M5 3v5a2 2 0 004 0V3M7 11v10M16 21V3c-2 1.5-3 4-3 7h3"/>',
    bed: '<path d="M3 18V6M3 14h18v4M21 14v-2a3 3 0 00-3-3h-7v5"/><circle cx="7" cy="11" r="1.8"/>',
    train: '<rect x="5.5" y="3.5" width="13" height="14" rx="3"/><path d="M5.5 11h13M9 21l1.5-3.5M15 21l-1.5-3.5"/><circle cx="9" cy="14.2" r=".9"/><circle cx="15" cy="14.2" r=".9"/>',
    ticket: '<path d="M3.5 8a2 2 0 002-2h13a2 2 0 002 2v2a2 2 0 000 4v2a2 2 0 00-2 2h-13a2 2 0 00-2-2v-2a2 2 0 000-4z"/><path d="M14 7v10" stroke-dasharray="1.6 1.8"/>',
    cal: '<rect x="3.5" y="5" width="17" height="15" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
    coin: '<circle cx="12" cy="12" r="8.5"/><path d="M15 8.8a3.8 3.8 0 100 6.4M7.5 11h6M7.5 13.5h6"/>',
    shield: '<path d="M12 3l7.5 3v5.5c0 4.5-3.2 8-7.5 9.5-4.3-1.5-7.5-5-7.5-9.5V6z"/><path d="M8.8 12l2.2 2.2 4.2-4.4"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5.3 5.3l1.8 1.8M16.9 16.9l1.8 1.8M5.3 18.7l1.8-1.8M16.9 7.1l1.8-1.8"/>',
    chk: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
    house: '<path d="M4 11l8-6.5 8 6.5M6 9.5V20h12V9.5M10 20v-5h4v5"/>'
  };
  const ico = (k, s = 22) => `<svg class="rpi" viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${IC[k] || IC.suit}</svg>`;

  const css = document.createElement("style");
  css.textContent = `
.rpbtn{display:flex;align-items:center;gap:12px;width:100%;text-align:left;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:14px 0 4px;font:inherit;cursor:pointer}
.rpbtn .rpi{color:var(--teal);flex:none}
.rpbtn b{display:block;font-size:1rem}.rpbtn small{display:block;color:var(--muted);font-size:.8rem;margin-top:1px}
.rpbtn .ch{margin-left:auto;color:var(--muted);font-size:1.2rem}
#tripSheet .wrap{padding-bottom:40px}
.rph{display:flex;align-items:center;gap:10px;margin:4px 0 2px}.rph .rpi{color:var(--teal)}.rph h2{margin:0}
.rpsub{color:var(--muted);font-size:.82rem;margin:0 0 12px}
.rpbox{background:var(--surface);border:1px solid var(--line);border-radius:14px;padding:12px 14px;margin:10px 0}
.rpbox h3{display:flex;align-items:center;gap:8px;margin:0 0 8px;font-size:1.02rem}.rpbox h3 .rpi{color:var(--teal)}
.rpdates{display:flex;gap:8px;align-items:end;flex-wrap:wrap}.rpdates label{flex:1;min-width:130px;font-size:.8rem;color:var(--muted)}
.rpdates input{display:block;width:100%;box-sizing:border-box;margin-top:3px;padding:8px;border:1px solid var(--line);border-radius:10px;background:var(--bg);color:var(--ink);font:inherit}
.rpfor{border-color:var(--teal)}.rpfor ul{margin:6px 0 0;padding-left:18px}.rpfor li{margin:4px 0;line-height:1.4}
.rpchart{width:100%;height:auto;display:block;margin-top:4px}
.rpchart text{font:10px Inter,system-ui,sans-serif;fill:var(--muted)}
.rplegend{display:flex;gap:14px;flex-wrap:wrap;font-size:.75rem;color:var(--muted);margin-top:4px}.rplegend i{display:inline-block;width:14px;height:0;border-top:2px solid;vertical-align:middle;margin-right:4px}
.rpbook{display:grid;grid-template-columns:28px 1fr;gap:4px 10px;padding:12px 0;border-top:1px solid var(--line)}.rpbook:first-of-type{border-top:0;padding-top:2px}
.rpck{width:26px;height:26px;border-radius:8px;border:1.6px solid var(--line);background:none;color:var(--teal-ink);padding:0;display:flex;align-items:center;justify-content:center;cursor:pointer}
.rpck.on{background:var(--teal);border-color:var(--teal)}.rpck svg{opacity:0}.rpck.on svg{opacity:1}
.rpbook.done b{text-decoration:line-through;color:var(--muted)}
.rpbook b{font-size:.98rem}.rpbook .meta{display:flex;gap:6px;flex-wrap:wrap;margin:3px 0 5px}
.rpchip{font-size:.72rem;border:1px solid var(--line);border-radius:999px;padding:1px 8px;color:var(--muted);white-space:nowrap}
.rpchip.due{border-color:var(--saffron);color:var(--ink);background:color-mix(in srgb,var(--saffron) 16%,transparent)}
.rpchip.tip{border-style:dashed}
.rpbook p,.rpit p{margin:0 0 6px;line-height:1.5;font-size:.93rem}
.rpwarn{border-left:3px solid var(--saffron);padding:4px 8px;margin:6px 0;font-size:.82rem;color:var(--ink);background:color-mix(in srgb,var(--saffron) 9%,transparent);border-radius:0 8px 8px 0}
.rpalso{font-size:.84rem;color:var(--muted)}
.rpsrc{font-size:.75rem;color:var(--muted);margin-top:2px}.rpsrc summary{cursor:pointer;color:var(--teal);list-style:none}.rpsrc summary::-webkit-details-marker{display:none}
.rpsrc ul{margin:4px 0 0;padding-left:16px}.rpsrc a{color:var(--teal)}
details.rpsec{border:1px solid var(--line);border-radius:14px;background:var(--surface);margin:10px 0;overflow:hidden}
details.rpsec summary{list-style:none;display:flex;align-items:center;gap:10px;padding:12px 14px;cursor:pointer}details.rpsec summary::-webkit-details-marker{display:none}
details.rpsec summary .rpi{color:var(--teal)}details.rpsec summary b{flex:1}details.rpsec summary small{color:var(--muted)}
.rpit{padding:10px 14px;border-top:1px solid var(--line)}.rpit h4{margin:0 0 4px;font-size:.95rem}
.rpstay{padding:12px 0;border-top:1px solid var(--line)}.rpstay:first-of-type{border-top:0;padding-top:2px}
.rpstay .top{display:flex;align-items:center;gap:8px;flex-wrap:wrap}.rpstay .sw{width:12px;height:12px;border-radius:4px;flex:none}
.rpstay b{font-size:.98rem}.rpstay .fit{font-size:.84rem;color:var(--muted);margin:2px 0 6px}
.rppc{list-style:none;margin:0 0 4px;padding:0}.rppc li{position:relative;padding-left:20px;margin:3px 0;font-size:.9rem;line-height:1.4}
.rppc li:before{position:absolute;left:2px;top:0;font-weight:700}.rppc li.p:before{content:"+";color:var(--ok)}.rppc li.c:before{content:"–";color:var(--warn)}.rppc li.t:before{content:"›";color:var(--teal)}
.rpest{font-size:.68rem;border:1px dashed var(--line);border-radius:999px;padding:0 6px;color:var(--muted);margin-left:4px;white-space:nowrap}
.rplink{background:none;border:0;padding:0;color:var(--teal);font:inherit;font-size:.84rem;font-weight:600;cursor:pointer}
.rpfoot{font-size:.75rem;color:var(--muted);margin-top:14px;line-height:1.45}`;
  document.head.appendChild(css);

  const T = () => S.city && S.city.trip;
  const fmtD = d => d.toLocaleDateString("de-DE", {day: "numeric", month: "numeric", year: "numeric"});
  const fmtS = d => d.toLocaleDateString("de-DE", {day: "numeric", month: "numeric"});
  const chkTxt = c => { const p = (c || "").split("-"); return p.length === 2 ? MONL[+p[1] - 1] + " " + p[0] : ""; };
  const iso = d => d.toISOString().slice(0, 10);
  const day0 = s => { const d = new Date(s + "T12:00:00"); return isNaN(d) ? null : d; };
  const addD = (d, n) => new Date(d.getTime() + n * 864e5);
  const srcList = (src, chk) => !src || !src.length ? "" :
    `<details class="rpsrc"><summary>Quellen (${src.length}) · geprüft ${esc(chkTxt(chk))}</summary><ul>${src.map(([n, u]) => `<li><a href="${esc(u)}" target="_blank" rel="noopener">${esc(n)}</a></li>`).join("")}</ul></details>`;

  // Ostersonntag (gregorianisch)
  function easter(y){ const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1; return new Date(y, mo - 1, da, 12); }
  function holidays(t, a, b){
    const out = [];
    for (let y = a.getFullYear(); y <= b.getFullYear(); y++){
      (t.hol || []).forEach(([md, n]) => out.push([day0(y + "-" + md), n]));
      const e = easter(y);
      if ((t.holMove || []).includes("osterm")) out.push([addD(e, 1), "Ostermontag"]);
      if ((t.holMove || []).includes("pfingstm")) out.push([addD(e, 50), "Pfingstmontag (Südtirol)"]);
    }
    return out.filter(([d]) => d >= a && d <= b).sort((x, y) => x[0] - y[0]);
  }

  // Klima als Linien: Höchst- und Tiefstwerte, Regentage als feine Balken, Reisemonate hervorgehoben
  function chart(c, months){
    const W = 340, H = 150, L = 26, R = 8, TOP = 12, B = 30, n = 12, x = i => L + (W - L - R) * (i + .5) / n;
    const lo = Math.floor(Math.min(...c.lo) / 5) * 5, hi = Math.ceil(Math.max(...c.hi) / 5) * 5, y = v => TOP + (H - TOP - B) * (1 - (v - lo) / (hi - lo));
    const path = a => a.map((v, i) => (i ? "L" : "M") + x(i).toFixed(1) + "," + y(v).toFixed(1)).join("");
    const bw = (W - L - R) / n;
    let g = "";
    (c.best || []).forEach(m => g += `<rect x="${(L + bw * (m - 1)).toFixed(1)}" y="${TOP - 6}" width="${bw.toFixed(1)}" height="${H - TOP - B + 6}" fill="var(--teal)" opacity=".08" rx="4"/>`);
    (months || []).forEach(m => g += `<rect x="${(L + bw * (m - 1) + 1).toFixed(1)}" y="${TOP - 6}" width="${(bw - 2).toFixed(1)}" height="${H - TOP - B + 6}" fill="none" stroke="var(--saffron)" stroke-width="1.5" rx="4"/>`);
    for (let v = lo; v <= hi; v += 10) g += `<line x1="${L}" x2="${W - R}" y1="${y(v)}" y2="${y(v)}" stroke="var(--line)" stroke-width="1"/><text x="${L - 4}" y="${y(v) + 3}" text-anchor="end">${v}°</text>`;
    c.rd.forEach((r, i) => g += `<line x1="${x(i)}" x2="${x(i)}" y1="${H - B + 14}" y2="${H - B + 14 - r * 1.1}" stroke="var(--muted)" stroke-width="3" stroke-linecap="round" opacity=".55"/>`);
    g += `<path d="${path(c.hi)}" fill="none" stroke="var(--warn)" stroke-width="2" stroke-linejoin="round"/><path d="${path(c.lo)}" fill="none" stroke="var(--teal)" stroke-width="2" stroke-linejoin="round"/>`;
    c.hi.forEach((v, i) => g += `<circle cx="${x(i)}" cy="${y(v)}" r="2.2" fill="var(--surface)" stroke="var(--warn)" stroke-width="1.5"/>`);
    MON.forEach((m, i) => g += `<text x="${x(i)}" y="${H - 2}" text-anchor="middle">${m}</text>`);
    return `<svg class="rpchart" viewBox="0 0 ${W} ${H}" role="img" aria-label="Klima ${esc(c.st)}">${g}</svg>
      <div class="rplegend"><span><i style="border-color:var(--warn)"></i>Tageshöchstwert</span><span><i style="border-color:var(--teal)"></i>Tiefstwert</span><span><i style="border-color:var(--muted);border-top-width:3px;width:8px"></i>Regentage</span>${months && months.length ? `<span><i style="border-color:var(--saffron)"></i>deine Reise</span>` : ""}</div>`;
  }

  const kDates = () => "trip-" + S.city.id, kDone = () => "tripdone-" + S.city.id;

  function render(){
    const sh = $("#tripSheet"), t = T(); if (!sh || !t) return;
    const D = store.get(kDates(), {}) || {}, a = D.a ? day0(D.a) : null, b = D.b ? day0(D.b) : (a || null);
    const done = store.get(kDone(), {}) || {};
    const months = []; if (a && b && b >= a){ for (let d = new Date(a.getFullYear(), a.getMonth(), 1, 12); d <= b; d.setMonth(d.getMonth() + 1)) if (!months.includes(d.getMonth() + 1)) months.push(d.getMonth() + 1); }
    const fits = it => !it.m || !months.length || it.m.some(m => months.includes(m));
    const books = t.book.filter(fits);
    // Für deine Reise
    let forYou = "";
    if (a && b && b >= a){
      const c = t.clim, li = [];
      months.forEach(m => li.push(`<b>${MONL[m - 1]}:</b> tagsüber um ${Math.round(c.hi[m - 1])} °C, nachts ${Math.round(c.lo[m - 1])} °C, an etwa ${c.rd[m - 1]} Tagen Regen.`));
      holidays(t, a, b).forEach(([d, n]) => li.push(`<b>${fmtS(d)} Feiertag:</b> ${esc(n)}. Kleinere Läden zu.`));
      for (let d = new Date(a); d <= b; d = addD(d, 1)) if (d.getDay() === 1 && !(d.getMonth() === 6 || d.getMonth() === 7)){ li.push(`<b>Montag ${fmtS(d)}:</b> Ötzi-Museum geschlossen.`); break; }
      (t.cal || []).forEach(e => { const f = day0(e.from), u = day0(e.to); if (f <= b && u >= a) li.push(`<b>${esc(e.n)}</b> (${fmtS(f)}–${fmtS(u)}${e.est ? ", voraussichtlich" : ""}): ${esc(e.x)}`); });
      const due = books.filter(x => !done[x.k] && x.lead).map(x => [x, addD(a, -x.lead)]).sort((p, q) => p[1] - q[1]);
      if (due.length) li.push(`<b>Zu erledigen:</b> ${due.map(([x, d]) => `${esc(x.n)} ${x.open ? "ab" : "bis"} ${fmtS(d)}`).join(" · ")}`);
      forYou = `<div class="rpbox rpfor"><h3>${ico("cal", 20)}Für deine Reise ${fmtS(a)}${+b !== +a ? "–" + fmtS(b) : ""}</h3><ul>${li.map(x => `<li>${x}</li>`).join("")}</ul></div>`;
    }
    const bookHTML = books.map(x => {
      const dl = a && x.lead ? addD(a, -x.lead) : null;
      return `<div class="rpbook${done[x.k] ? " done" : ""}"><button class="rpck${done[x.k] ? " on" : ""}" type="button" data-rpck="${x.k}" aria-label="Erledigt">${ico("chk", 16)}</button>
      <div><b>${esc(x.n)}</b><div class="meta"><span class="rpchip${dl ? " due" : ""}">${dl ? (x.open ? "ab " : "bis ") + fmtD(dl) : esc(x.when)}</span>${x.far ? `<span class="rpchip">${esc(x.far)}</span>` : ""}${x.tip ? `<span class="rpchip tip">Tipp, ohne Quelle</span>` : ""}</div>
      <p>${esc(x.x)}</p>${x.also ? `<p class="rpalso">${esc(x.also)}</p>` : ""}${x.warn ? `<div class="rpwarn">Quellen uneinig: ${esc(x.warn)}</div>` : ""}
      ${x.url ? `<a class="btn small primary" href="${esc(x.url)}" target="_blank" rel="noopener" style="margin:2px 0 4px">${esc(x.ul || "Buchen")} ↗</a>` : ""}${srcList(x.src, t.chk)}</div></div>`; }).join("");
    const est = x => x.startsWith("~") ? esc(x.slice(1)) + `<span class="rpest">Einschätzung</span>` : esc(x);
    const aC = k => ((S.city.areas || []).find(a => a.k === k) || {}).c || "var(--teal)";
    const stayHTML = (t.stay || []).map(x => `<div class="rpstay"><div class="top"><span class="sw" style="background:${x.area ? aC(x.area) : "var(--muted)"}"></span><b>${esc(x.n)}</b>${x.far ? `<span class="rpchip">${esc(x.far)}</span>` : ""}</div>
      <div class="fit">Passt für: ${esc(x.fit)}</div>
      <ul class="rppc">${x.pro.map(y => `<li class="p">${est(y)}</li>`).join("")}${x.con.map(y => `<li class="c">${est(y)}</li>`).join("")}${x.plus ? `<li class="t">${est(x.plus)}</li>` : ""}</ul>
      ${x.area && typeof arOpen === "function" ? `<button class="rplink" type="button" data-rparea="${x.area}">Viertel ansehen ›</button>` : ""}${x.poi ? `<button class="rplink" type="button" data-rppoi="${x.poi}">Seilbahn und Ritten ansehen ›</button>` : ""}
      ${srcList(x.src, t.chk)}</div>`).join("");
    const secHTML = t.sec.map(s => `<details class="rpsec"><summary>${ico(s.i)}<b>${esc(s.t)}</b><small>${s.items.length}</small></summary>
      ${s.items.map(it => `<div class="rpit"><h4>${esc(it.h)}</h4><p>${esc(it.x)}</p>${it.warn ? `<div class="rpwarn">Quellen uneinig: ${esc(it.warn)}</div>` : ""}${srcList(it.src, t.chk)}</div>`).join("")}</details>`).join("");
    sh.innerHTML = `<div class="bar wrap"><button class="btn small" id="rpClose">Zurück</button></div><div class="wrap">
      <div class="rph">${ico("suit", 26)}<h2>Reise planen</h2></div>
      <p class="rpsub">${esc(S.city.name)} · Stand ${esc(chkTxt(t.chk))} · jede Angabe mit Quellen</p>
      <div class="rpbox"><h3>${ico("cal", 20)}Wann reist du?</h3>
        <div class="rpdates"><label>Anreise<input type="date" id="rpA" value="${esc(D.a || "")}"></label><label>Abreise<input type="date" id="rpB" value="${esc(D.b || "")}"></label>
        ${D.a ? `<button class="btn small" type="button" id="rpClear">Löschen</button>` : ""}</div>
        <p class="note" style="margin:6px 0 0">Dann zeigt die Seite Wetter, Feiertage, Termine und Fristen für genau diese Tage. Bleibt nur auf deinem Handy.</p></div>
      ${forYou}
      <div class="rpbox"><h3>${ico("sun", 20)}Beste Reisezeit</h3>${chart(t.clim, months)}
        <p style="margin:8px 0 4px;line-height:1.5;font-size:.93rem">${esc(t.bestX)}</p>
        <p class="rpalso" style="margin:0 0 4px">Grün hinterlegt: unsere Empfehlung (${esc(t.bestNote)}). Klimawerte: ${esc(t.clim.st)}.</p>${srcList(t.clim.src, t.chk)}</div>
      ${stayHTML ? `<div class="rpbox"><h3>${ico("house", 20)}Wo übernachten?</h3>${stayHTML}<p class="rpalso" style="margin:8px 0 0">${esc(t.stayNote || "")} <span class="rpest">Einschätzung</span></p></div>` : ""}
      <div class="rpbox"><h3>${ico("ticket", 20)}Vorab buchen</h3>${bookHTML || `<p class="note">Für deinen Reisezeitraum musst du nichts vorab buchen.</p>`}</div>
      ${secHTML}
      <p class="rpfoot">Preise und Regeln ändern sich. Alles wurde im ${esc(chkTxt(t.chk))} gegen mindestens zwei Quellen geprüft. Vor der Buchung bitte die verlinkte offizielle Seite ansehen.</p></div>`;
    $("#rpClose").onclick = close;
    const save = () => { const v = {a: $("#rpA").value || "", b: $("#rpB").value || ""}; if (v.a && (!v.b || v.b < v.a)) v.b = v.a; store.set(kDates(), v.a ? v : {}); const y = sh.scrollTop; render(); sh.scrollTop = y; };
    $("#rpA").onchange = save; $("#rpB").onchange = save;
    $("#rpClear")?.addEventListener("click", () => { store.set(kDates(), {}); render(); });
    sh.querySelectorAll("[data-rparea]").forEach(bt => bt.onclick = () => arOpen(bt.dataset.rparea));
    sh.querySelectorAll("[data-rppoi]").forEach(bt => bt.onclick = () => openDetail(+bt.dataset.rppoi));
    sh.querySelectorAll("[data-rpck]").forEach(bt => bt.onclick = () => { const d = store.get(kDone(), {}) || {}; d[bt.dataset.rpck] = !d[bt.dataset.rpck]; store.set(kDone(), d); const y = sh.scrollTop; render(); sh.scrollTop = y; });
  }

  function open(){
    let sh = $("#tripSheet");
    if (!sh){ sh = document.createElement("div"); sh.className = "sheet citysheet"; sh.id = "tripSheet"; sh.hidden = true; document.body.appendChild(sh); }
    render(); const was = !sh.hidden; sh.hidden = false; sh.scrollTop = 0; navPush(was);
  }
  function hide(){ const sh = $("#tripSheet"); if (sh) sh.hidden = true; }
  function close(){ const cur = history.state; if (NAV.ready && cur && cur.sheet === "r") history.back(); else { hide(); navPush(true); } }
  window.HOOKS = window.HOOKS || {}; HOOKS.openTrip = open;

  // Browserverlauf: eigenes Blatt "r"
  { const base = navState; navState = function(){ const st = base.apply(this, arguments); const sh = $("#tripSheet"); if (sh && !sh.hidden) st.sheet = "r"; return st; }; }
  window.addEventListener("popstate", e => { const st = e.state; if (!st || !st.v) return; if (st.sheet === "r"){ if (!$("#tripSheet") || $("#tripSheet").hidden) open(); } else hide(); });
  { const base = show; show = function(){ hide(); return base.apply(this, arguments); }; }

  // Knopf auf der Stadtseite, direkt vor „Über <Stadt>“
  { const base = renderHome; renderHome = function(){ base.apply(this, arguments); const body = $("#homeBody"); if (!body || !T()) return;
      const html = `<button class="rpbtn" type="button" id="hTrip">${ico("suit", 26)}<span><b>Reise planen</b><small>Reisezeit, vorab buchen, Anreise, Tickets, Feiertage</small></span><span class="ch">›</span></button>`;
      const anchor = body.querySelector(".aboutsec");
      if (anchor) anchor.insertAdjacentHTML("beforebegin", html); else body.insertAdjacentHTML("beforeend", html);
      $("#hTrip").onclick = open; }; }
})();
