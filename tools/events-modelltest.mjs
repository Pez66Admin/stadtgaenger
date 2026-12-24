// Vergleicht Modelle für die Event-Suche („Heute in …“): gleicher Auftrag wie worker/src/index.js, misst Treffer, Zeit, Token und Websuchen.
// Aufruf: OPENAI_API_KEY=… node tools/events-modelltest.mjs   (MODELS / CITIES per Umgebung überschreibbar)
// Kostenbremse: bricht ab, sobald die geschätzten Kosten 1,50 $ übersteigen.
const KEY = process.env.OPENAI_API_KEY; if (!KEY) { console.log("Kein OPENAI_API_KEY"); process.exit(1); }
const DAY = process.env.DAY || new Date().toISOString().slice(0,10);
const MODELS = (process.env.MODELS || "gpt-4.1:web_search_preview,gpt-6-luna:web_search,gpt-6.2-sol:web_search").split(",").map(s => s.split(":"));
const CITIES = [["Malakka","MY",["Melaka","Malacca"]],["Salzburg","AT",[]],["München","DE",["Munich"]]];
// Preise $ je 1 Mio. Tokens (Eingabe, Ausgabe) und je Websuche
const PRICE = {"gpt-4.1":[2,8], "gpt-6-luna":[0.10,0.50], "gpt-6.1-terra":[1,5], "gpt-6.2-sol":[2,10]};
const SEARCH = {web_search_preview:0.025, web_search:0.010};
let total = 0; const rows = [];
function prompt(names, dates){ return `You are a local events scout for tourists. Search the web thoroughly (several searches, English and local language) for things a visitor can attend in ${names} on ${dates.join(", ")}.
Include: festivals, concerts, live music, exhibitions running on those dates, markets and night markets (also weekly ones that take place on those weekdays), cultural shows, temple or religious celebrations, food events, sports events open to spectators, mall or hotel events with public access.
Choose what a curious German couple on a city trip would enjoy. Leave out niche hobby or club meetings (card games, trainings, workshops for members), political or official ceremonies, conferences, school events and permanent attractions without a special event.
Use sources like official tourism sites, Facebook event pages, Eventbrite, local news, venue websites and "what's on" lists. Check that the year and date really match; exhibitions or festivals that span the dates count.
Answer ONLY with plain JSON, no citations, no markdown: {"events":[{"date":"YYYY-MM-DD","time":"HH:MM-HH:MM or empty","title":"German title","place":"venue, street","desc":"one German sentence for tourists","url":"best source link","lat":number or null,"lon":number or null}]}.
List each event once per date it takes place, at most 12 entries in total, most interesting first. If you truly find nothing, return {"events":[]}.`; }
function parse(t){ t = String(t||"").replace(/【[^】]*】/g,"").replace(/```(?:json)?/g,""); const a = t.indexOf("{"), b = t.lastIndexOf("}");
  try { return JSON.parse(t.slice(a, b+1)).events || []; } catch(e){ return null; } }
async function urlOk(u){ if (!/^https?:\/\//.test(u||"")) return "keine";
  try { const r = await fetch(u, {redirect:"follow", signal:AbortSignal.timeout(10000), headers:{"User-Agent":"Mozilla/5.0"}}); return r.status; } catch(e){ return "Fehler"; } }
for (const [model, tool] of MODELS) for (const [city, cc, alt] of CITIES){
  if (total > 1.5) { console.log("Kostenbremse erreicht, Abbruch"); break; }
  const t0 = Date.now();
  const body = {model, input: prompt([city, ...alt].join(" / "), [DAY]), tools:[{type:tool, search_context_size:"high", user_location:{type:"approximate", city, country:cc}}]};
  const r = await fetch("https://api.openai.com/v1/responses", {method:"POST", headers:{"Authorization":"Bearer "+KEY, "Content-Type":"application/json"}, body:JSON.stringify(body)});
  const sec = (Date.now()-t0)/1000;
  if (!r.ok){ console.log(`\n### ${model} · ${city}: HTTP ${r.status} ${(await r.text()).slice(0,400)}`); continue; }
  const j = await r.json(), u = j.usage || {};
  const text = j.output_text || (j.output||[]).flatMap(o => o.content||[]).filter(c => c.type==="output_text").map(c => c.text).join("\n");
  const calls = (j.output||[]).filter(o => o.type==="web_search_call");
  const searches = calls.filter(c => !c.action || c.action.type==="search").length || calls.length;
  const p = PRICE[model] || [0,0];
  const cost = (u.input_tokens||0)/1e6*p[0] + (u.output_tokens||0)/1e6*p[1] + searches*SEARCH[tool];
  total += cost;
  const ev = parse(text) || [];
  const ok = ev.filter(e => e.date === DAY);
  console.log(`\n### ${model} (${tool}) · ${city} · ${sec.toFixed(0)} s · Eingabe ${u.input_tokens} Tok, Ausgabe ${u.output_tokens} Tok (davon Denken ${u.output_tokens_details?.reasoning_tokens||0}), Websuchen ${searches} (Aufrufe ${calls.length}) · ca. ${(cost*100).toFixed(1)} US-Cent`);
  if (!parse(text)) console.log("  JSON nicht lesbar:", text.slice(0,300));
  for (const e of ev){ const st = await urlOk(e.url); console.log(`  - [${e.date}${e.date===DAY?"":" FALSCHES DATUM"}] ${e.time||""} ${e.title} | ${e.place} | ${e.desc} | ${e.url} (${st})`); }
  rows.push({model, city, sec:Math.round(sec), n:ev.length, ok:ok.length, searches, cents:+(cost*100).toFixed(1)});
}
console.log("\n## Übersicht"); console.table(rows);
console.log(`Gesamt ca. ${total.toFixed(2)} $`);
