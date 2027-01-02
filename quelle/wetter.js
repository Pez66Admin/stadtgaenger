/* ---------- Wetter-Hinweise für die Tour (Open-Meteo, kostenlos, ohne Schlüssel) ----------
   Holt die stündliche Vorhersage für heute am Stadtzentrum und gibt nur dann Hinweise,
   wenn es während der Tour wirklich heiß, kalt, nass, stürmisch oder glatt wird.
   Ohne Vorhersage (z. B. kein Netz) gilt nur noch ein Klima-Ersatz: Hitzehinweis in den Tropen. */
(() => {
  const WX = {};          // key -> {at, data} | {at, err} | {at, pending:true}
  const TTL = 30 * 60e3;  // 30 Minuten zwischenspeichern
  const key = c => c.id + ":" + c.center[0].toFixed(2) + "," + c.center[1].toFixed(2);

  function load(city){
    const k = key(city), e = WX[k];
    if (e && Date.now() - e.at < (e.err ? 5 * 60e3 : TTL)) return e.data || null;
    WX[k] = {at: Date.now(), pending: true, data: e && e.data};
    const u = "https://api.open-meteo.com/v1/forecast?latitude=" + city.center[0] + "&longitude=" + city.center[1] +
      "&hourly=temperature_2m,apparent_temperature,precipitation_probability,precipitation,weather_code,wind_gusts_10m" +
      "&current=temperature_2m,apparent_temperature,weather_code,is_day" +
      "&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_probability_max" +
      "&timezone=auto&forecast_days=3";
    fetch(u).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(d => {
      WX[k] = {at: Date.now(), data: d};
      if (!S.city || key(S.city) !== k) return;
      if (S.tour && typeof renderTour === "function") renderTour();
      fillHome();
    }).catch(() => { WX[k] = {at: Date.now(), err: true, data: e && e.data}; fillHome(); });
    return e && e.data || null;
  }

  const hr = m => Math.floor(m / 60);
  const clock = h => (h % 24) + " Uhr";
  // zusammenhängende Stunden als "zwischen 13 und 16 Uhr" bzw. "gegen 14 Uhr"
  function span(hs){
    const a = hs[0], b = hs[hs.length - 1];
    return a === b ? "Gegen " + clock(a) : "Zwischen " + (a % 24) + " und " + clock(b + 1);
  }
  const tropical = c => Math.abs(c.center[0]) < 23.5;

  HOOKS.cityTz = () => S.city && WX[key(S.city)]?.data?.timezone || null;

  HOOKS.tourWeather = (T) => {
    const city = S.city, name = city.name;
    const out = {warn: [], line: ""};
    const outdoorHot = T.stops.some(x => x.arr >= 12*60 && x.arr <= 15*60 && ["viertel","spaziergang","streetart","aussicht"].includes(x.p.c));
    const D = load(city), H = D && D.hourly;
    if (!H){
      if (tropical(city) && outdoorHot) out.warn.push(`Zwischen 12 und 15 Uhr ist es in ${name} meist sehr heiß. Trink genug und plane eine Pause in einem Café oder Museum ein.`);
      return out;
    }
    // Stunden der Tour (heute, Ortszeit der Stadt; bis zu 48 Stunden Vorhersage)
    const h0 = hr(T.t0), h1 = Math.min(hr(T.t0 + T.total), 47), hs = [];
    for (let h = h0; h <= h1; h++) if (H.temperature_2m[h] != null) hs.push(h);
    if (!hs.length) return out;
    const t = hs.map(h => H.temperature_2m[h]), f = hs.map(h => H.apparent_temperature[h]);
    const lo = Math.round(Math.min(...t)), hi = Math.round(Math.max(...t));
    const fmin = Math.round(Math.min(...f)), fmax = Math.round(Math.max(...f));
    out.line = `Wetter heute während der Tour: ${lo === hi ? lo : lo + " bis " + hi} °C${fmin < lo - 2 || fmax > hi + 2 ? ", gefühlt " + (fmin === fmax ? fmin : fmin + " bis " + fmax) + " °C" : ""}.`;

    const hot = hs.filter(h => H.apparent_temperature[h] >= 30 || H.temperature_2m[h] >= 28);
    if (hot.length) out.warn.push(`${span(hot)} wird es in ${name} heiß (bis ${fmax} °C gefühlt). Trink genug, such Schatten und plane eine Pause in einem Café oder Museum ein.`);

    if (fmin <= 0) out.warn.push(`Heute ist es kalt (gefühlt bis ${fmin} °C). Zieh dich warm an und wärm dich zwischendurch in einem Café, einer Kirche oder einem Museum auf.`);
    else if (fmin <= 5) out.warn.push(`Heute ist es kühl (gefühlt ${fmin} °C). Eine warme Jacke lohnt sich.`);

    const code = h => H.weather_code[h];
    const storm = hs.filter(h => code(h) >= 95);
    const snow = hs.filter(h => (code(h) >= 71 && code(h) <= 77) || code(h) === 85 || code(h) === 86);
    const ice = hs.filter(h => code(h) === 56 || code(h) === 57 || code(h) === 66 || code(h) === 67);
    const rain = hs.filter(h => (H.precipitation_probability[h] ?? 0) >= 50 && (H.precipitation[h] ?? 0) >= 0.3 && !snow.includes(h));
    if (storm.length) out.warn.push(`${span(storm)} sind Gewitter möglich. Such dir dann ein Dach und meide Aussichtspunkte und offene Plätze.`);
    if (ice.length) out.warn.push(`${span(ice)} droht gefrierender Regen. Vorsicht, Wege und Treppen können sehr glatt sein.`);
    if (snow.length) out.warn.push(`${span(snow)} kann es schneien. Gute Schuhe helfen, Wege können glatt sein.`);
    if (rain.length && !storm.length){
      const all = rain.length >= hs.length * 0.7;
      out.warn.push(all ? `Heute regnet es wohl die meiste Zeit. Nimm einen Schirm mit, Museen, Kirchen und Cafés sind gute Ziele.`
                        : `${span(rain)} ist Regen wahrscheinlich. Nimm einen Schirm mit oder plan dann ein Museum, eine Kirche oder ein Café ein.`);
    }
    const gust = hs.filter(h => (H.wind_gusts_10m[h] ?? 0) >= 60);
    if (gust.length) out.warn.push(`${span(gust)} gibt es starke Windböen (bis ${Math.round(Math.max(...gust.map(h => H.wind_gusts_10m[h])))} km/h). Vorsicht unter Bäumen und auf Aussichtspunkten.`);
    return out;
  };
  /* ---------- Kleiner Wetterblock auf der Stadtseite: jetzt, heute, morgen, übermorgen ---------- */
  // Wetterart aus dem WMO-Code: [Symbol, Text]
  const WMO = c => c === 0 ? ["sun","klar"] : c <= 2 ? ["part","heiter"] : c === 3 ? ["cloud","bewölkt"] : c <= 48 ? ["fog","Nebel"] :
    c <= 57 ? ["drizzle","Niesel"] : c <= 67 ? ["rain","Regen"] : c <= 77 ? ["snow","Schnee"] : c <= 82 ? ["shower","Schauer"] :
    c <= 86 ? ["snow","Schneeschauer"] : ["storm","Gewitter"];
  // Eigene Linien-Symbole (passen zum Skyline-Stil und sind auf jedem Handy gleich gut lesbar)
  const CL = (y = 0) => `<path class="cl" transform="translate(0 ${y})" d="M7 16.5h9.6a3.6 3.6 0 0 0 .5-7.17A5.2 5.2 0 0 0 7.2 8.4 4.05 4.05 0 0 0 7 16.5z"/>`;
  const SUN = (x, y, r) => `<g class="su" transform="translate(${x} ${y})"><circle r="${r}"/>${[0,45,90,135,180,225,270,315].map(a => { const q = a * Math.PI / 180, r1 = r + 2, r2 = r + 3.8;
    return `<line x1="${(Math.cos(q)*r1).toFixed(2)}" y1="${(Math.sin(q)*r1).toFixed(2)}" x2="${(Math.cos(q)*r2).toFixed(2)}" y2="${(Math.sin(q)*r2).toFixed(2)}"/>`; }).join("")}</g>`;
  const MOON = (x, y, k) => `<path class="mo" transform="translate(${x} ${y}) scale(${k})" d="M4 -6.5a7 7 0 1 0 2.5 10.4A5.6 5.6 0 0 1 4 -6.5z"/>`;
  const drops = (cls, pts) => pts.map(([x, y]) => cls === "sn" ? `<g class="sn" transform="translate(${x} ${y})"><line x1="-1.6" y1="0" x2="1.6" y2="0"/><line x1="-.8" y1="-1.4" x2=".8" y2="1.4"/><line x1=".8" y1="-1.4" x2="-.8" y2="1.4"/></g>`
    : cls === "dz" ? `<circle class="dz" cx="${x}" cy="${y}" r=".9"/>` : `<line class="rn" x1="${x}" y1="${y - 1.6}" x2="${x - 1.1}" y2="${y + 1.6}"/>`).join("");
  function svg(code, night){
    const k = WMO(code)[0]; let g;
    if (k === "sun") g = night ? MOON(12, 12, 1.15) : SUN(12, 12, 4.2);
    else if (k === "part") g = (night ? MOON(9, 8, .8) : SUN(9, 8.5, 3.2)) + CL(3);
    else if (k === "cloud") g = CL(1.5);
    else if (k === "fog") g = CL(-2) + `<g class="fg"><line x1="4" y1="18" x2="20" y2="18"/><line x1="6" y1="21" x2="18" y2="21"/></g>`;
    else if (k === "drizzle") g = CL(-1.5) + drops("dz", [[8.5,19],[12.5,20.5],[16.5,19]]);
    else if (k === "rain") g = CL(-1.5) + drops("rn", [[8.5,19.5],[12.5,20.5],[16.5,19.5]]);
    else if (k === "shower") g = (night ? MOON(8, 6, .65) : SUN(8, 6.5, 2.6)) + CL(.5) + drops("rn", [[10,20.5],[14.5,20.5]]);
    else if (k === "snow") g = CL(-1.5) + drops("sn", [[8.5,19.5],[12.5,21],[16.5,19.5]]);
    else g = CL(-1.5) + `<path class="th" d="M12.8 15.5 10.4 19.4h3l-2 3.6"/>`;
    return `<svg class="wsv" viewBox="0 0 24 24" aria-hidden="true">${g}</svg>`;
  }
  const isNight = h => { h %= 24; return h < 7 || h >= 17; };
  const deg = v => { const n = Math.round(v); return (n < 0 ? "−" + (-n) : n) + "°"; };
  const DAYN = ["So","Mo","Di","Mi","Do","Fr","Sa"];
  function fillHome(){
    const box = document.getElementById("wxHome"); if (!box || !S.city) return;
    const D = load(S.city);
    if (!D || !D.daily || !D.current){ box.hidden = !(WX[key(S.city)] || {}).pending; return; }
    box.hidden = false;
    const c = D.current, d = D.daily, H = D.hourly;
    const nowH = +c.time.slice(11, 13);
    // nächste Stunden in 2er-Schritten
    const slots = [1, 3, 5, 7, 9, 11].map(o => nowH + o).filter(h => H.temperature_2m[h] != null)
      .map(h => `<span><small>${h % 24} Uhr</small>${svg(H.weather_code[h], isNight(h))}<b>${deg(H.temperature_2m[h])}</b></span>`).join("");
    const day = i => { const dt = new Date(d.time[i] + "T12:00:00"); const p = d.precipitation_probability_max[i];
      return `<div class="wxday"><small>${i === 1 ? "Morgen" : DAYN[dt.getDay()]}</small>${svg(d.weather_code[i], false)}
        <span><b>${deg(d.temperature_2m_max[i])}</b> <em>${deg(d.temperature_2m_min[i])}</em></span><i>${p >= 30 ? `<u></u>${p}&nbsp;%` : "&nbsp;"}</i></div>`; };
    const p0 = d.precipitation_probability_max[0];
    box.innerHTML = `<div class="wxnow">${svg(c.weather_code, c.is_day === 0).replace('class="wsv"','class="wsv big"')}
        <div><b>${deg(c.temperature_2m)}</b><small>${WMO(c.weather_code)[1]}${Math.abs(c.apparent_temperature - c.temperature_2m) >= 2 ? `, gefühlt ${deg(c.apparent_temperature)}` : ""}</small>
        <small>Heute ${deg(d.temperature_2m_min[0])} bis ${deg(d.temperature_2m_max[0])}${p0 >= 30 ? ` · <span class="nw"><u></u>${p0}&nbsp;%</span>` : ""}</small></div></div>
      <div class="wxdays">${day(1)}${day(2)}</div>
      <div class="wxslots">${slots}</div>
      <p class="wxsrc">Wetter in ${esc(S.city.name)} · Open-Meteo</p>`;
  }
  const css = document.createElement("style");
  css.textContent = `#wxHome{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:10px 12px 5px;margin:0 0 14px;display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center;font-variant-numeric:tabular-nums;
  --wx-sun:#E9A21B;--wx-moon:#8E7CC3;--wx-cl:#7F93A0;--wx-clf:#EEF2F4;--wx-rain:#2F7FD0;--wx-snow:#5AAFE0;--wx-th:#E9A21B}
@media (prefers-color-scheme:dark){:root:not([data-theme="light"]) #wxHome{--wx-sun:#F5BD3C;--wx-moon:#C9BBF2;--wx-cl:#A9BAC4;--wx-clf:#2A3836;--wx-rain:#6FB2F2;--wx-snow:#9AD3F5;--wx-th:#F5BD3C}}
:root[data-theme="dark"] #wxHome{--wx-sun:#F5BD3C;--wx-moon:#C9BBF2;--wx-cl:#A9BAC4;--wx-clf:#2A3836;--wx-rain:#6FB2F2;--wx-snow:#9AD3F5;--wx-th:#F5BD3C}
#wxHome:empty{min-height:150px}
#wxHome .wsv{width:28px;height:28px;display:block;overflow:visible;fill:none;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
#wxHome .wsv.big{width:52px;height:52px;flex:none;stroke-width:1.5}
#wxHome .wsv .cl{stroke:var(--wx-cl);fill:var(--wx-clf)} #wxHome .wsv .su{stroke:var(--wx-sun)} #wxHome .wsv .su circle{fill:color-mix(in srgb,var(--wx-sun) 30%,transparent)}
#wxHome .wsv .mo{stroke:var(--wx-moon);fill:color-mix(in srgb,var(--wx-moon) 25%,transparent)} #wxHome .wsv .rn{stroke:var(--wx-rain);stroke-width:2}
#wxHome .wsv .dz{fill:var(--wx-rain);stroke:none} #wxHome .wsv .sn{stroke:var(--wx-snow);stroke-width:1.3} #wxHome .wsv .fg{stroke:var(--wx-cl);stroke-width:1.8}
#wxHome .wsv .th{stroke:var(--wx-th);stroke-width:2}
#wxHome u{display:inline-block;width:.5em;height:.68em;margin-right:2px;background:var(--wx-rain);border-radius:50% 50% 50% 50%/60% 60% 40% 40%;clip-path:polygon(50% 0,100% 55%,100% 100%,0 100%,0 55%);vertical-align:-1px}
#wxHome .wxnow{display:flex;align-items:center;gap:10px;min-width:0}
#wxHome .wxnow>div{min-width:0} #wxHome .nw{white-space:nowrap}
#wxHome .wxnow b{display:block;font-family:var(--f-display);font-size:2rem;line-height:1.05}
#wxHome .wxnow small{display:block;font-size:.86rem;line-height:1.3;color:var(--muted)}
#wxHome .wxdays{display:flex;gap:5px}
#wxHome .wxday{display:flex;flex-direction:column;align-items:center;min-width:60px;padding:5px 3px 3px;border-radius:12px;background:var(--surface2);line-height:1.2}
#wxHome .wxday small{font-size:.78rem;font-weight:600;color:var(--muted)}
#wxHome .wxday .wsv{width:30px;height:30px;margin:2px 0}
#wxHome .wxday b{font-size:.95rem} #wxHome .wxday em{font-style:normal;font-size:.85rem;color:var(--muted)}
#wxHome .wxday i{font-style:normal;font-size:.72rem;color:var(--muted)}
#wxHome .wxslots{grid-column:1/3;display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:6px}
#wxHome .wxslots span{display:flex;flex-direction:column;align-items:center;gap:1px;line-height:1.15;flex:1}
#wxHome .wxslots small{font-size:.74rem;color:var(--muted)} #wxHome .wxslots b{font-size:.95rem}
#wxHome .wxsrc{grid-column:1/3;margin:-2px 0 0;font-size:.6rem;color:var(--muted);text-align:right}
@media (max-width:370px){#wxHome{padding:9px 9px 5px;gap:6px 8px}#wxHome .wsv.big{width:42px;height:42px}#wxHome .wxnow{gap:7px}#wxHome .wxnow b{font-size:1.7rem}#wxHome .wxnow small{font-size:.8rem}#wxHome .wxday{min-width:54px}}`;
  document.head.appendChild(css);
  { const baseRH = renderHome;
    renderHome = function(){ baseRH.apply(this, arguments); const body = document.getElementById("homeBody"); if (!body || !S.city) return;
      const box = document.createElement("div"); box.id = "wxHome"; box.hidden = true;
      const q = body.querySelector(".quick"); q ? body.insertBefore(box, q) : body.prepend(box);
      fillHome(); }; }
})();
