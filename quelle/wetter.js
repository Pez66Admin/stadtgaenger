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
  const WMO = c => c === 0 ? ["☀️","klar"] : c <= 2 ? ["🌤️","heiter"] : c === 3 ? ["☁️","bewölkt"] : c <= 48 ? ["🌫️","Nebel"] :
    c <= 57 ? ["🌦️","Niesel"] : c <= 67 ? ["🌧️","Regen"] : c <= 77 ? ["🌨️","Schnee"] : c <= 82 ? ["🌦️","Schauer"] :
    c <= 86 ? ["🌨️","Schneeschauer"] : ["⛈️","Gewitter"];
  const ico = (c, day) => day === 0 && c <= 2 ? (c === 0 ? "🌙" : "☁️") : WMO(c)[0];
  const DAYN = ["So","Mo","Di","Mi","Do","Fr","Sa"];
  function fillHome(){
    const box = document.getElementById("wxHome"); if (!box || !S.city) return;
    const D = load(S.city);
    if (!D || !D.daily || !D.current){ box.hidden = !(WX[key(S.city)] || {}).pending; return; }
    box.hidden = false;
    const c = D.current, d = D.daily, H = D.hourly;
    const nowH = +c.time.slice(11, 13);
    // nächste Stunden in 3er-Schritten
    const slots = [1, 3, 5, 7, 9, 11].map(o => nowH + o).filter(h => H.temperature_2m[h] != null)
      .map(h => `<span><small>${h % 24} Uhr</small>${ico(H.weather_code[h], h % 24 >= 7 && h % 24 < 18 ? 1 : 0)}<b>${Math.round(H.temperature_2m[h])}°</b></span>`).join("");
    const day = i => { const dt = new Date(d.time[i] + "T12:00:00"); const p = d.precipitation_probability_max[i];
      return `<div class="wxday"><small>${i === 1 ? "Morgen" : DAYN[dt.getDay()]}</small><span class="wi">${WMO(d.weather_code[i])[0]}</span>
        <span><b>${Math.round(d.temperature_2m_max[i])}°</b> <em>${Math.round(d.temperature_2m_min[i])}°</em></span><i>${p >= 30 ? `💧${p}%` : "&nbsp;"}</i></div>`; };
    const p0 = d.precipitation_probability_max[0];
    box.innerHTML = `<div class="wxnow"><span class="wbig">${ico(c.weather_code, c.is_day)}</span>
        <div><b>${Math.round(c.temperature_2m)}°</b><small>${WMO(c.weather_code)[1]}${Math.abs(c.apparent_temperature - c.temperature_2m) >= 2 ? `, gefühlt ${Math.round(c.apparent_temperature)}°` : ""}</small>
        <small>Heute ${Math.round(d.temperature_2m_min[0])}° bis ${Math.round(d.temperature_2m_max[0])}°${p0 >= 30 ? ` · 💧${p0}%` : ""}</small></div></div>
      <div class="wxdays">${day(1)}${day(2)}</div>
      <div class="wxslots">${slots}</div>
      <p class="wxsrc">Wetter in ${esc(S.city.name)} · Open-Meteo</p>`;
  }
  const css = document.createElement("style");
  css.textContent = `#wxHome{background:var(--surface);border:1px solid var(--line);border-radius:16px;padding:10px 12px 6px;margin:0 0 14px;display:grid;grid-template-columns:1fr auto;gap:6px 10px;align-items:center}
#wxHome:empty{min-height:120px}
#wxHome .wxnow{display:flex;align-items:center;gap:10px;min-width:0}
#wxHome .wbig{font-size:2.3rem;line-height:1}
#wxHome .wxnow b{display:block;font-family:var(--f-display);font-size:1.7rem;line-height:1.05;font-variant-numeric:tabular-nums}
#wxHome .wxnow small{display:block;font-size:.74rem;color:var(--muted)}
#wxHome .wxnow>div{min-width:0}
@media (max-width:370px){#wxHome .wbig{font-size:1.8rem}#wxHome .wxday{min-width:48px}}
#wxHome .wxdays{display:flex;gap:4px}
#wxHome .wxday{display:flex;flex-direction:column;align-items:center;min-width:54px;padding:4px 2px;border-radius:10px;background:var(--surface2);font-variant-numeric:tabular-nums;line-height:1.2}
#wxHome .wxday small{font-size:.68rem;color:var(--muted)}
#wxHome .wxday .wi{font-size:1.3rem;line-height:1.25}
#wxHome .wxday b{font-size:.82rem} #wxHome .wxday em{font-style:normal;font-size:.74rem;color:var(--muted)}
#wxHome .wxday i{font-style:normal;font-size:.62rem;color:var(--muted)}
#wxHome .wxslots{grid-column:1/3;display:flex;justify-content:space-between;border-top:1px solid var(--line);padding-top:6px}
#wxHome .wxslots span{display:flex;flex-direction:column;align-items:center;font-size:1.05rem;line-height:1.2;flex:1}
#wxHome .wxslots small{font-size:.64rem;color:var(--muted)} #wxHome .wxslots b{font-size:.78rem;font-variant-numeric:tabular-nums}
#wxHome .wxsrc{grid-column:1/3;margin:0;font-size:.6rem;color:var(--muted);text-align:right}`;
  document.head.appendChild(css);
  { const baseRH = renderHome;
    renderHome = function(){ baseRH.apply(this, arguments); const body = document.getElementById("homeBody"); if (!body || !S.city) return;
      const box = document.createElement("div"); box.id = "wxHome"; box.hidden = true;
      const q = body.querySelector(".quick"); q ? body.insertBefore(box, q) : body.prepend(box);
      fillHome(); }; }
})();
