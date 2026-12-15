// Stadtgänger-Server (Cloudflare Worker)
// /health                         Lebenszeichen und Monatszähler (öffentlich)
// /hit?w=<Link-Name>              App meldet sich 1× pro Tag und Gerät (Nutzung pro Link)
// /stats  POST {key}              Tageswerte, letzte bezahlte Abfragen und Nutzung, nur mit Code
// /places?lat&lon&r&g=food|cafe|bar   Google-Bewertungen in der Nähe (Schlüssel bleibt geheim, 1 Tag Zwischenspeicher, Monatsgrenze)
// /events?city&from&days          Live-Veranstaltungen per Websuche (OpenAI), 12 Std. Zwischenspeicher, Monatsgrenze
// /seen/<gruppe>  GET/POST        Gemeinsame Gesehen-Liste für Freunde ("stadt:id" gemeinsam, "stadt:id@name" nur für eine Person)
// /tips/<gruppe>  GET/POST        Eigene Restaurant-Empfehlungen der Freundesgruppe (nur KV, keine Kosten)
const GTYPES = {food:["restaurant","fast_food_restaurant","food_court"], cafe:["cafe","coffee_shop","bakery","ice_cream_shop","dessert_shop"], bar:["bar","wine_bar","pub","night_club","cocktail_bar","lounge_bar","bar_and_grill","sports_bar","brewpub","beer_garden","irish_pub"]};
const TEXTQ = {food:"restaurant", cafe:"cafe", bar:"bar"};
const MASK = ["id","displayName","location","rating","userRatingCount","priceLevel","googleMapsUri","primaryType","types","regularOpeningHours.weekdayDescriptions","currentOpeningHours.openNow","businessStatus","websiteUri"].map(f=>"places."+f).join(",");

function cors(req, env){
  const o = req.headers.get("Origin") || "", ok = (env.ALLOWED||"").split(",").map(s=>s.trim()).includes(o);
  return {"Access-Control-Allow-Origin": ok ? o : "https://pez66admin.github.io", "Access-Control-Allow-Methods":"GET,POST,OPTIONS", "Access-Control-Allow-Headers":"Content-Type, X-Group-Key", "Vary":"Origin"};
}
const json = (data, req, env, status=200, extra={}) => new Response(JSON.stringify(data), {status, headers:{"Content-Type":"application/json; charset=utf-8", ...cors(req, env), ...extra}});
const month = () => new Date().toISOString().slice(0,7);
const who = url => (url.searchParams.get("w")||"").replace(/[^\p{L}\p{N} '’.-]/gu,"").trim().slice(0,24) || "allgemein";
// Bezahlte Abfragen: ein Eintrag pro Monat (log:YYYY-MM) mit Monatssumme, Tageswerten und den letzten 80 Abfragen
// (Zeit, Art, Link-Name, bei Events die Stadt). Ersetzt den alten Zähler cnt:YYYY-MM:<art>, also keine zusätzlichen
// Schreibvorgänge. Keine IP-Adressen, keine Standorte. Arten: pl = Google-Sterne, fd = Hotelsuche, ev = Event-Suche.
const GROUP = {pl:"places", fd:"places", ev:"events"};
async function loadLog(env, m){
  const log = await env.KV.get("log:"+m, "json");
  if (log) return log;
  // Monat ohne neuen Eintrag: alten Zähler übernehmen (gilt nur für den Monat der Umstellung)
  const pl = +(await env.KV.get(`cnt:${m}:places`) || 0), ev = +(await env.KV.get(`cnt:${m}:events`) || 0);
  return {tot:{places:pl, events:ev}, old:{places:pl, events:ev}, d:{}, last:[]};
}
async function count(env, kind, limit, meta={}){
  const m = month(), log = await loadLog(env, m), g = GROUP[kind];
  if ((log.tot[g]||0) >= limit) return false;
  const day = new Date().toISOString().slice(8,10), t = Date.now();
  log.tot[g] = (log.tot[g]||0) + 1;
  const dd = log.d[day] = log.d[day] || {}; dd[kind] = (dd[kind]||0) + 1;
  // Die drei Google-Abfragen einer Suche zu einer Zeile zusammenfassen
  const l = log.last[0];
  if (l && l.k === kind && l.w === (meta.w||"") && l.c === (meta.c||"") && t - l.t < 90000) l.n = (l.n||1) + 1;
  else { log.last.unshift({t, k:kind, w:meta.w||"", c:meta.c||"", n:1}); log.last.length = Math.min(log.last.length, 80); }
  await env.KV.put("log:"+m, JSON.stringify(log), {expirationTtl: 60*60*24*100}); return true;
}
// Nutzung: die App meldet sich höchstens 1× pro Tag und Gerät mit dem Namen ihres Links (Pez, Marion …, sonst „allgemein“).
// Ein Eintrag pro Monat (use:YYYY-MM). Höchstens 300 Meldungen am Tag, damit niemand die 1.000 Gratis-Schreibvorgänge aufbraucht.
async function hit(url, env){
  const m = month(), key = "use:"+m, u = await env.KV.get(key, "json") || {d:{}, last:[]};
  const day = new Date().toISOString().slice(8,10), dd = u.d[day] = u.d[day] || {}, w = who(url);
  const sum = Object.values(dd).reduce((a,b) => a+b, 0);
  if (sum >= 300) return {ok:true, full:true};
  dd[w] = (dd[w]||0) + 1;
  u.last.unshift({t:Date.now(), w}); u.last.length = Math.min(u.last.length, 80);
  await env.KV.put(key, JSON.stringify(u), {expirationTtl: 60*60*24*100}); return {ok:true};
}
// Tagesübersicht nur mit Code (SHA-256 davon steht als STATS_HASH in wrangler.toml, der Code selbst nirgends im Repo)
async function stats(req, env){
  if (req.method !== "POST" || !env.STATS_HASH) return {error:"denied"};
  let k = ""; try { k = String((await req.json()).key || ""); } catch(e){}
  const h = [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(k)))].map(b => b.toString(16).padStart(2,"0")).join("");
  if (h !== env.STATS_HASH) return {error:"denied"};
  const now = new Date(), prev = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth()-1, 1)).toISOString().slice(0,7), out = {};
  for (const m of [month(), prev]) out[m] = {cost: await env.KV.get("log:"+m, "json"), use: await env.KV.get("use:"+m, "json")};
  return {months: out, limits:{places:+env.LIMIT_PLACES, events:+env.LIMIT_EVENTS}};
}
async function cached(env, key, ttl, fn){
  const hit = await env.KV.get(key, "json"); if (hit) return {...hit, cached:true};
  const val = await fn(); if (val && !val.error) await env.KV.put(key, JSON.stringify(val), {expirationTtl: ttl}); return val;
}

async function places(url, env){
  const lat = +url.searchParams.get("lat"), lon = +url.searchParams.get("lon"), g = url.searchParams.get("g");
  const r = Math.min(3000, Math.max(100, +url.searchParams.get("r") || 500));
  if (!isFinite(lat) || !isFinite(lon) || !GTYPES[g]) return {error:"bad request"};
  if (!env.GOOGLE_MAPS_KEY) return {error:"no key"};
  // Google liefert pro Abfrage höchstens 20 Orte. Darum für jede Gruppe (Essen, Café, Bar) drei Abfragen:
  // beliebteste, nächste und Textsuche. Mittelpunkt auf ein Raster von ca. 550 m gerundet und 1 Tag gespeichert,
  // damit beim Gehen dieselben Daten wiederverwendet werden. Gilt für jede Stadt.
  const multi = true, step = 0.005;
  const cLat = Math.round(lat/step)*step, cLon = Math.round(lon/step)*step;
  const rr = Math.min(3000, Math.max(800, r) + 400);
  const key = `pl3:${g}:${cLat.toFixed(3)},${cLon.toFixed(3)}:${Math.round(rr/100)*100}`;
  return cached(env, key, 60*60*24, async () => {
    const H = {"Content-Type":"application/json", "X-Goog-Api-Key":env.GOOGLE_MAPS_KEY, "X-Goog-FieldMask":MASK};
    const circle = {circle:{center:{latitude:cLat, longitude:cLon}, radius:rr}}, d = rr/111000;
    const calls = [["searchNearby", {includedTypes:GTYPES[g], maxResultCount:20, rankPreference:"POPULARITY", languageCode:"de", locationRestriction:circle}]];
    if (multi) calls.push(["searchNearby", {includedTypes:GTYPES[g], maxResultCount:20, rankPreference:"DISTANCE", languageCode:"de", locationRestriction:circle}],
      ["searchText", {textQuery:TEXTQ[g], pageSize:20, languageCode:"de", locationRestriction:{rectangle:{low:{latitude:cLat-d, longitude:cLon-d}, high:{latitude:cLat+d, longitude:cLon+d}}}}]);
    const all = [], seen = new Set(); let err = null;
    for (const [ep, body] of calls){
      if (!(await count(env, "pl", +env.LIMIT_PLACES || 900, {w:who(url)}))) { err = err || {error:"limit"}; break; }
      const res = await fetch(`https://places.googleapis.com/v1/places:${ep}`, {method:"POST", headers:H, body: JSON.stringify(body)});
      if (!res.ok){ err = {error:"google "+res.status, detail:(await res.text()).slice(0,300)}; continue; }
      for (const p of (await res.json()).places || []) if (!seen.has(p.id)){ seen.add(p.id); all.push(p); }
    }
    if (!all.length && err) return err;
    const items = all.filter(p => !p.businessStatus || p.businessStatus==="OPERATIONAL").map(p => ({
      gid:p.id, n:p.displayName?.text||"", lat:p.location?.latitude, lon:p.location?.longitude, r:p.rating||null, rn:p.userRatingCount||0,
      priceLevel:p.priceLevel||null, url:p.googleMapsUri||"", web:p.websiteUri||"", primaryType:p.primaryType||"", types:p.types||[],
      on: p.currentOpeningHours?.openNow ?? null, week: p.regularOpeningHours?.weekdayDescriptions || []}));
    return {at:Date.now(), items};
  });
}

// /find?q&lat&lon  Ort per Name oder Adresse suchen (z. B. Hotel als Tour-Ziel), 7 Tage Zwischenspeicher, zählt zur Places-Grenze
async function find(url, env){
  const q = (url.searchParams.get("q")||"").trim().slice(0,120), lat = +url.searchParams.get("lat"), lon = +url.searchParams.get("lon");
  if (q.length < 2 || !isFinite(lat) || !isFinite(lon)) return {error:"bad request"};
  if (!env.GOOGLE_MAPS_KEY) return {error:"no key"};
  const key = `fd:${q.toLowerCase()}:${lat.toFixed(1)},${lon.toFixed(1)}`;
  return cached(env, key, 60*60*24*7, async () => {
    if (!(await count(env, "fd", +env.LIMIT_PLACES || 900, {w:who(url)}))) return {error:"limit"};
    const res = await fetch("https://places.googleapis.com/v1/places:searchText", {method:"POST",
      headers:{"Content-Type":"application/json", "X-Goog-Api-Key":env.GOOGLE_MAPS_KEY, "X-Goog-FieldMask":"places.displayName,places.location,places.formattedAddress"},
      body: JSON.stringify({textQuery:q, pageSize:6, languageCode:"de", locationBias:{circle:{center:{latitude:lat, longitude:lon}, radius:20000}}})});
    if (!res.ok) return {error:"google "+res.status};
    const j = await res.json();
    return {items:(j.places||[]).map(p => ({n:p.displayName?.text||"", a:p.formattedAddress||"", lat:p.location?.latitude, lon:p.location?.longitude}))};
  });
}
// /resolve?u=  Kurzlink aus Google Maps (maps.app.goo.gl) auflösen, damit die App die Koordinaten lesen kann
async function resolveLink(url){
  let u = url.searchParams.get("u")||""; 
  for (let i = 0; i < 4; i++){
    let h; try { h = new URL(u).hostname; } catch(e){ return {error:"bad url"}; }
    if (!/(^|\.)(goo\.gl|google\.[a-z.]+|g\.co)$/.test(h)) return {error:"host"};
    if (/@-?\d|[?&](q|query|ll|center|destination)=-?\d|!3d-?\d/.test(u)) break;
    const r = await fetch(u, {redirect:"manual", headers:{"User-Agent":"Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X)"}});
    const loc = r.headers.get("location"); if (!loc) break; u = new URL(loc, u).toString();
  }
  const m = u.match(/!3d(-?\d+\.\d+)!4d(-?\d+\.\d+)/) || u.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/) || u.match(/[?&](?:q|query|ll|center|destination)=(-?\d+\.\d+)(?:,|%2C)\s*(-?\d+\.\d+)/i);
  const name = (u.match(/\/place\/([^/@]+)/)||[])[1];
  return m ? {lat:+m[1], lon:+m[2], n: name ? decodeURIComponent(name.replace(/\+/g," ")) : ""} : {error:"no coords", url:u.slice(0,300)};
}

// Robust: Zitatmarken entfernen, erstes vollständiges JSON-Objekt suchen, sonst einzelne Einträge retten
function parseEvents(text){
  const t = String(text||"").replace(/【[^】]*】/g, "").replace(/\(\[[^\]]*\]\([^)]*\)\)/g, "").replace(/```(?:json)?/g, "");
  const start = t.indexOf("{");
  if (start >= 0){ let depth = 0, inStr = false, esc = false;
    for (let i = start; i < t.length; i++){ const c = t[i];
      if (inStr){ if (esc) esc = false; else if (c === "\\") esc = true; else if (c === '"') inStr = false; continue; }
      if (c === '"') inStr = true; else if (c === "{") depth++; else if (c === "}" && --depth === 0){ try { return JSON.parse(t.slice(start, i+1)).events || []; } catch(e){ break; } } } }
  const out = []; for (const m of t.matchAll(/\{[^{}]*"title"[^{}]*\}/g)){ try { out.push(JSON.parse(m[0])); } catch(e){} }
  return out.length ? out : (/"events"\s*:\s*\[\s*\]/.test(t) ? [] : null);
}
async function events(url, env){
  const city = (url.searchParams.get("city")||"").slice(0,80).trim(), from = url.searchParams.get("from")||"", days = Math.min(3, Math.max(1, +url.searchParams.get("days")||1));
  const alt = (url.searchParams.get("alt")||"").slice(0,120).split(",").map(s=>s.trim()).filter(Boolean).slice(0,4);
  if (!city || !/^\d{4}-\d{2}-\d{2}$/.test(from)) return {error:"bad request"};
  if (!env.OPENAI_API_KEY) return {error:"no key"};
  // Standard gpt-6-luna mit Websuche (gpt-4.1 wird am 14.01.2027 abgeschaltet). Andere Modelle nur zum Testen per ?model=
  const mq = url.searchParams.get("model"), model = ["gpt-6-luna","gpt-6.1-terra","gpt-6.2-sol","gpt-4.1"].includes(mq) ? mq : (env.EVENTS_MODEL || "gpt-6-luna");
  const tool = url.searchParams.get("tool") || (model==="gpt-4.1" ? "web_search_preview" : "web_search");
  if (!["web_search","web_search_preview"].includes(tool)) return {error:"bad request"};
  const key = `ev5:${model}:${tool}:${city.toLowerCase()}:${from}:${days}`;
  const hit = await env.KV.get(key, "json"); if (hit) return {...hit, cached:true};
  // Läuft dieselbe Suche gerade schon (z. B. Freundin öffnet dieselbe Stadt), auf deren Ergebnis warten statt doppelt zu bezahlen
  const pend = "pend:"+key;
  if (await env.KV.get(pend)){
    for (let i = 0; i < 30; i++){ await new Promise(r => setTimeout(r, 5000));
      const h = await env.KV.get(key, "json"); if (h) return {...h, cached:true};
      if (!(await env.KV.get(pend))) break; }
    const h = await env.KV.get(key, "json"); if (h) return {...h, cached:true};
    return {error:"busy"};
  }
  if (!(await count(env, "ev", +env.LIMIT_EVENTS || 100, {w:who(url), c:city}))) return {error:"limit"};
  await env.KV.put(pend, "1", {expirationTtl: 180});
  try { return await eventsSearch(env, key, model, tool, city, alt, from, days, url); }
  finally { await env.KV.delete(pend).catch(()=>{}); }
}
async function eventsSearch(env, key, model, tool, city, alt, from, days, url){
  const d0 = new Date(from+"T12:00:00Z"), dates = [...Array(days)].map((_,i)=>{ const d=new Date(d0); d.setUTCDate(d.getUTCDate()+i); return d.toISOString().slice(0,10); });
  const names = [city, ...alt].join(" / ");
  const prompt = `You are a local events scout for tourists. Search the web thoroughly (several searches, English and local language) for things a visitor can attend in ${names} on ${dates.join(", ")}.
Include: festivals, concerts, live music, exhibitions running on those dates, markets and night markets (also weekly ones that take place on those weekdays), cultural shows, temple or religious celebrations, food events, sports events open to spectators, mall or hotel events with public access.
Choose what a curious German couple on a city trip would enjoy. Leave out niche hobby or club meetings (card games, trainings, workshops for members), political or official ceremonies, conferences, school events and permanent attractions without a special event.
Use sources like official tourism sites, Facebook event pages, Eventbrite, local news, venue websites and "what's on" lists. Check that the year and date really match; exhibitions or festivals that span the dates count.
Answer ONLY with plain JSON, no citations, no markdown: {"events":[{"date":"YYYY-MM-DD","time":"HH:MM-HH:MM or empty","title":"German title","place":"venue, street","desc":"one German sentence for tourists","url":"best source link","lat":number or null,"lon":number or null}]}.
List each event once per date it takes place, at most 12 entries in total, most interesting first. If you truly find nothing, return {"events":[]}.`;
  const res = await fetch("https://api.openai.com/v1/responses", {method:"POST", headers:{"Authorization":"Bearer "+env.OPENAI_API_KEY, "Content-Type":"application/json"},
    body: JSON.stringify({model, input: prompt,
      tools:[{type:tool, search_context_size:"high", user_location:{type:"approximate", city: city.split(",")[0], ...(/^[A-Z]{2}$/.test(url.searchParams.get("cc")||"") ? {country:url.searchParams.get("cc")} : {})}}]})});
  if (!res.ok) return {error:"openai "+res.status, detail:(await res.text()).slice(0,300)};
  const j = await res.json();
  const text = j.output_text || (j.output||[]).flatMap(o => o.content||[]).filter(c => c.type==="output_text").map(c => c.text).join("\n");
  const list0 = parseEvents(text); if (!list0) return {error:"parse", detail:text.slice(0,300)}; let list = list0;
  const NICHE = /magic: the gathering|pok[eé]mon tcg|yu-gi-oh|board ?game|workshop|webinar|seminar|conference|konferenz|training|brisk walk|meeting|agm|briefing|tournament registration/i;
  list = list.filter(e => e && e.title && dates.includes(e.date) && !NICHE.test(e.title + " " + (e.place||""))).slice(0, 12).map(e => ({date:e.date, time:String(e.time||"").slice(0,20), title:String(e.title).slice(0,120),
    place:String(e.place||"").slice(0,120), desc:String(e.desc||"").slice(0,300), url:/^https?:\/\//.test(e.url||"") ? e.url : "", lat:typeof e.lat==="number"?e.lat:null, lon:typeof e.lon==="number"?e.lon:null}));
  const val = {at:Date.now(), events:list};
  // Leere Ergebnisse nur 2 Stunden merken, damit später neu gesucht wird
  await env.KV.put(key, JSON.stringify(val), {expirationTtl: list.length ? 60*60*12 : 60*60*2});
  return val;
}

// Die Suche dauert mit gpt-6-luna 30 bis 120 Sekunden. Damit Handy und Netz die Verbindung nicht wegen Stille abbrechen,
// schickt der Server alle 10 Sekunden ein Leerzeichen und am Ende das JSON (Leerzeichen davor stören JSON nicht).
function eventsStream(url, env, req, ctx){
  const {readable, writable} = new TransformStream(), w = writable.getWriter(), enc = new TextEncoder();
  const job = (async () => {
    const tick = setInterval(() => w.write(enc.encode(" ")).catch(()=>{}), 10000);
    let r; try { r = await events(url, env); } catch(e){ r = {error:"server", detail:String(e).slice(0,200)}; }
    clearInterval(tick); try { await w.write(enc.encode(JSON.stringify(r))); await w.close(); } catch(e){}
  })();
  ctx.waitUntil(job);
  return new Response(readable, {status:200, headers:{"Content-Type":"application/json; charset=utf-8", "Cache-Control":"no-store", ...cors(req, env)}});
}

// Schreibschutz je Gruppe (Audit B16, 2026-12-15): Steht die Gruppe in GROUP_KEYS (wrangler.toml, Gruppe → SHA-256 des Codes),
// braucht jedes Schreiben den Code im Kopf X-Group-Key. Gruppen ohne Eintrag bleiben wie bisher offen. Lesen bleibt offen.
const sha = async s => [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(s)))].map(b => b.toString(16).padStart(2,"0")).join("");
async function groupOk(req, g, env){
  let keys = {}; try { keys = JSON.parse(env.GROUP_KEYS || "{}"); } catch(e){}
  if (!keys[g]) return true;
  const k = (req.headers.get("X-Group-Key") || "").trim().toLowerCase();
  return !!k && (await sha(k)) === keys[g];
}

async function seen(req, url, env){
  const g = decodeURIComponent(url.pathname.split("/")[2]||"");
  if (!/^[a-z0-9-]{6,40}$/.test(g)) return {error:"bad group"};
  const key = "seen:"+g, cur = await env.KV.get(key, "json") || {};
  if (req.method !== "POST") return {items:cur};
  if (!(await groupOk(req, g, env))) return {error:"key"};
  let body; try { body = await req.json(); } catch(e){ return {error:"bad json"}; }
  const inc = body?.items || {}; let n = 0;
  for (const [k, v] of Object.entries(inc)){ if (n++ > 500 || !/^[a-z0-9-]{1,20}:\d{1,4}(@[a-z0-9-]{1,20})?$/.test(k) || typeof v?.t!=="number") continue;
    if (!cur[k] || cur[k].t < v.t) cur[k] = {v: v.v ? 1 : 0, t: v.t}; }
  await env.KV.put(key, JSON.stringify(cur)); return {items:cur};
}

// Eigene Empfehlungen: {id: {c, n, lat, lon, src, l, note, by, k, t, del}}; neuere Zeitstempel gewinnen, gelöschte bleiben als Markierung
const TSRC = ["sf","mich","gr","fal","gm","fs","fd","own"], TKIND = ["street","lokal","fein","cafe","sweet","eis","snack","bar"];
const str = (v, n) => typeof v === "string" ? v.slice(0, n) : "";
async function tips(req, url, env){
  const g = decodeURIComponent(url.pathname.split("/")[2]||"");
  if (!/^[a-z0-9-]{6,40}$/.test(g)) return {error:"bad group"};
  const key = "tips:"+g, cur = await env.KV.get(key, "json") || {};
  if (req.method !== "POST") return {items:cur};
  if (!(await groupOk(req, g, env))) return {error:"key"};
  let body; try { body = await req.json(); } catch(e){ return {error:"bad json"}; }
  const inc = body?.items || {}; let n = 0, changed = false;
  for (const [id, v] of Object.entries(inc)){
    if (n++ > 200 || !/^[a-z0-9-]{4,40}$/.test(id) || typeof v?.t !== "number" || (cur[id] && cur[id].t >= v.t)) continue;
    if (!cur[id] && Object.keys(cur).length >= 500) continue;
    cur[id] = v.del ? {del:1, t:v.t, c:str(v.c,40)} : {c:str(v.c,40), n:str(v.n,80), lat:+v.lat||null, lon:+v.lon||null, src:TSRC.includes(v.src)?v.src:"own",
      l:str(v.l,40), note:str(v.note,200), by:str(v.by,30), k:(Array.isArray(v.k)?v.k:[]).filter(x=>TKIND.includes(x)).slice(0,4), t:v.t};
    changed = true;
  }
  if (changed) await env.KV.put(key, JSON.stringify(cur));
  return {items:cur};
}

export default {
  async fetch(req, env, ctx){
    if (req.method === "OPTIONS") return new Response(null, {headers:cors(req, env)});
    const url = new URL(req.url), p = url.pathname;
    try {
      if (p === "/health"){ const log = await loadLog(env, month());
        return json({ok:true, places:!!env.GOOGLE_MAPS_KEY, events:!!env.OPENAI_API_KEY, month:month(),
        used:{places:log.tot.places||0, events:log.tot.events||0}, limits:{places:+env.LIMIT_PLACES, events:+env.LIMIT_EVENTS}}, req, env); }
      if (p === "/hit") { const r = await hit(url, env); return json(r, req, env); }
      if (p === "/stats") { const r = await stats(req, env); return json(r, req, env, r.error ? 403 : 200, {"Cache-Control":"no-store"}); }
      if (p === "/find") { const r = await find(url, env); return json(r, req, env, r.error ? (r.error==="limit"?429:400) : 200); }
      if (p === "/resolve") { const r = await resolveLink(url); return json(r, req, env, r.error ? 400 : 200); }
      if (p === "/places") { const r = await places(url, env); return json(r, req, env, r.error ? (r.error==="limit"?429:400) : 200); }
      if (p === "/events") return eventsStream(url, env, req, ctx);
      if (p.startsWith("/tips/")) { const r = await tips(req, url, env); return json(r, req, env, r.error==="key" ? 403 : r.error ? 400 : 200); }
      if (p.startsWith("/seen/")) { const r = await seen(req, url, env); return json(r, req, env, r.error==="key" ? 403 : r.error ? 400 : 200); }
      return json({error:"not found"}, req, env, 404);
    } catch(e){ return json({error:"server", detail:String(e).slice(0,200)}, req, env, 500); }
  }
};
