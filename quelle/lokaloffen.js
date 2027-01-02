/* ---------- Lokale: nur jetzt geöffnete zeigen (Pez, 2027-01-02) ----------
   Gilt gemeinsam für „Entdecken“ (Liste und Karte) und „Pause machen“, Standard an, abschaltbar (Store "openOnly").
   Geschlossene Lokale werden ausgeblendet, unbekannte Zeiten bleiben sichtbar und sind beschriftet.
   Der Status wird aus den Wochenzeiten und der Uhrzeit der Stadt berechnet. Das „openNow“ von Google zählt nur kurz nach der
   Abfrage, weil der Server die Antwort einen Tag lang speichert (spart Abfragen). Kostet keine zusätzlichen Google-Abfragen. */
const CITY_TZ = {gt:"Asia/Kuala_Lumpur", mk:"Asia/Kuala_Lumpur", ro:"Europe/Berlin", mu:"Europe/Berlin", fr:"Europe/Berlin", bz:"Europe/Rome",
  sb:"Europe/Vienna", ib:"Europe/Vienna", bx:"Europe/Brussels", rt:"America/Tortola"};
// Uhrzeit in der Stadt als Date, dessen lokale Felder (Tag, Stunde) die Ortszeit zeigen. Andere Städte: Zeitzone aus dem Wetterdienst, sonst Gerätezeit.
function cityNow(){
  const d = new Date(), tz = CITY_TZ[S.city?.id] || window.HOOKS?.cityTz?.(); if (!tz) return d;
  try { const p = {}; new Intl.DateTimeFormat("en-US", {timeZone:tz, hourCycle:"h23", year:"numeric", month:"numeric", day:"numeric", hour:"numeric", minute:"numeric"}).formatToParts(d).forEach(x => p[x.type] = +x.value);
    return new Date(p.year, p.month-1, p.day, p.hour, p.minute); } catch(e){ return d; }
}
// Google: „Montag: 11:30–14:30 Uhr, 17:30–22:00 Uhr“ → [[690,870],[1050,1320]], [] = geschlossen, null = nicht lesbar
function gSpans(line){
  if (!line) return null; const t = line.replace(/^[^:\d]+:\s*/, "").trim();
  if (/geschlossen|closed/i.test(t)) return []; if (/24 (Stunden|hours)/i.test(t)) return [[0,1440]]; if (/[ap]\.?m\b/i.test(t)) return null;
  const out = []; for (const part of t.split(",")){ const m = part.match(/^\s*(\d{1,2}):(\d{2})\s*(?:Uhr)?\s*(?:[-–—]|bis)\s*(\d{1,2}):(\d{2})\s*(?:Uhr)?\s*$/); if (!m) return null;
    const a = +m[1]*60 + +m[2]; let b = +m[3]*60 + +m[4]; if (b <= a) b += 1440; out.push([a,b]); }
  return out;
}
// OpenStreetMap-Zeiten: auf das Format von ohSpans() bringen. Versteht die App eine Regel nicht, gilt „unbekannt“ statt „geschlossen“.
// Feiertags- und Ferienregeln (PH, SH) bleiben außen vor.
function osmRules(oh){
  const D = "(?:Mo|Tu|We|Th|Fr|Sa|Su)", s = (oh||"").trim(); if (!s) return null; if (/^24\/7$/.test(s)) return s;
  const rules = s.replace(new RegExp(`(\\d:\\d{2}\\+?)\\s*,\\s*(?=(?:${D}|PH|SH)\\b)`, "g"), "$1;").split(/;|\|\|/)
    .map(r => r.trim().replace(/\s*-\s*/g, "-").replace(/\s*,\s*/g, ",").replace(/,(?:PH|SH)\b|\b(?:PH|SH),/g, "").replace(/(\d:\d{2})\+/g, "$1")
      .replace(/^([A-Z][a-z]{2}(?: \d{1,2})?(?:-[A-Z][a-z]{2}(?: \d{1,2})?)?): ?/, "$1 ").replace(new RegExp(`(${D}):? *(?=\\d|off|closed)`, "g"), "$1 "))
    .filter(r => r && !/^(PH|SH)\b/.test(r));
  const M = "(?:Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)", T = "\\d{1,2}:\\d{2}-\\d{1,2}:\\d{2}";
  const ok = new RegExp(`^(?:${M}(?: \\d{1,2})?(?:-${M}(?: \\d{1,2})?)? ?)?(?:${D}(?:[-,]${D})*)? ?(?:off|closed|${T}(?:,${T})*)$`);
  return rules.length && rules.every(r => ok.test(r)) ? rules.join("; ") : null;
}
// Offen jetzt? spans(d) liefert die Zeiten eines Tages. Auch Zeiten von gestern, die nach Mitternacht enden.
function spanState(spans, now){
  const m = now.getHours()*60 + now.getMinutes(), y = new Date(now); y.setDate(y.getDate() - 1);
  const today = spans(now), prev = spans(y); if (today === null) return null;
  const hh = x => fmtClock(x % 1440), all = [...(prev||[]).map(([a,b]) => [a-1440, b-1440]), ...today];
  const cur = all.filter(([a,b]) => m >= a && m < b).sort((a,b) => b[1]-a[1])[0];
  if (cur) return {on:true, t: cur[1]-cur[0] >= 1440 ? "" : "bis " + hh(cur[1])};
  const nx = today.filter(([a]) => a > m).sort((a,b) => a[0]-b[0])[0];
  return {on:false, t: nx ? "öffnet um " + hh(nx[0]) : "heute nicht mehr"};
}
function foodState(x){
  const now = cityNow(), g = x.g; let st = null;
  if (g?.week?.length === 7) st = spanState(d => gSpans(g.week[(d.getDay()+6)%7]), now);
  const fresh = g && typeof g.on === "boolean" && Date.now() - (g.at || 0) < 20*60e3;   // frisch von Google: kennt auch Feiertage
  if (fresh && (!st || st.on !== g.on)) return {on:g.on, t:""};
  if (st) return st;
  const poi = x.pid && ohOf({id:x.pid});   // eigene Orte (Märkte, Hofbräuhaus …) mit geprüften Zeiten
  if (poi && (st = spanState(d => ohSpans(poi.oh, d), now))) return st;
  const r = osmRules(x.oh);
  return (r && spanState(d => ohSpans(r, d) || [], now)) || {on:null, t:""};
}
function foodMark(x){ const s = foodState(x); x.on = s.on; x.onT = s.t; return x; }
const gToday = g => g?.week?.[(cityNow().getDay()+6)%7] || "";
const openTxt = x => x.on === true ? ` · <span class="ok">jetzt geöffnet${x.onT ? ", "+x.onT : ""}</span>` : x.on === false ? ` · <span class="no">jetzt geschlossen${x.onT ? ", "+x.onT : ""}</span>` : " · Öffnungszeiten unbekannt";

function setOpenOnly(v){ PAUSE.open = !!v; store.set("openOnly", PAUSE.open); }
const openSel = id => `<label class="row" style="gap:6px;font-size:.88rem"><input type="checkbox" id="${id}" ${PAUSE.open?"checked":""}> <span>Nur jetzt geöffnet</span></label>`;
const shutNote = n => `${n} ${n===1?"geschlossenes Lokal":"geschlossene Lokale"} ausgeblendet`;
// Kommt die App nach einer Weile zurück, kann sich der Status geändert haben
document.addEventListener("visibilitychange", () => { if (document.hidden || !S.city) return;
  if ($("#v-list")?.classList.contains("on")){ listFoodRender(); listFoodDraw(); } });
