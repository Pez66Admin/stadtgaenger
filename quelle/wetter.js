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
      "&timezone=auto&forecast_days=2";
    fetch(u).then(r => r.ok ? r.json() : Promise.reject(r.status)).then(d => {
      WX[k] = {at: Date.now(), data: d.hourly};
      if (S.tour && S.city && key(S.city) === k && typeof renderTour === "function") renderTour();
    }).catch(() => { WX[k] = {at: Date.now(), err: true, data: e && e.data}; });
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
    const H = load(city);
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
})();
