/* ---------- 19. Empfehlungen aus Restaurantführern (Slow Food, Michelin, Gambero Rosso …) ----------
   Daten: pro Stadt von Claude vorab kuratiert, nur Name, Auszeichnung, Jahrgang, Link und ein eigener Satz.
   Nichts wird live aus den Führern geladen.
   Stadtdaten: city.guides = [{n:"Name", al:["Zweitname"], a:"Adresse", lat, lon, kinds:["lokal"], s:"eigener Satz", g:[{s:"sf", l:"Chiocciola", y:"2026", u:"https://…"}]}]
   Ohne lat/lon wird nur per Name an Lokale aus OpenStreetMap/Google gehängt. Für Städte ohne Vorbereitung: GUIDES["<stadtname>"] = [...].
   Michelin-Listen (city.michelin) werden automatisch in dieses Schema übernommen. */
const GSRC = {
  sf:   {n:"Slow Food",      i:"🐌", c:"#C4561A", d:"Ehrliche, regionale Küche"},
  mich: {n:"Michelin",       i:"M",  c:"#C8102E", d:"Guide Michelin"},
  gr:   {n:"Gambero Rosso",  i:"🦐", c:"#9A7410", d:"Italienischer Restaurant- und Weinführer"},
  fal:  {n:"Falstaff",       i:"F",  c:"#8C1D40", d:"Restaurant- und Weinführer"},
  gm:   {n:"Gault&Millau",   i:"GM", c:"#5E5A20", d:"Hauben und Punkte"},
  fs:   {n:"Feinschmecker",  i:"FS", c:"#1F4E79", d:"Gehobene Küche"},
  fd:   {n:"Le Fooding",     i:"LF", c:"#C2185B", d:"Moderne Bistros und Weinbars"}
};
const GORDER = Object.keys(GSRC);
const GUIDES = {};   // Städte ohne eigene Vorbereitung, Schlüssel = normN(Stadtname)
const MICHL = {star:"Stern", bib:"Bib Gourmand", sel:"Empfehlung"};
const GF = {only: store.get("guideOnly", false), off: new Set(store.get("guideOff", []))};

function cityGuides(){ const c = S.city; if (!c) return [];
  return c.guides || GUIDES[normN(c.name)] || (c.alias||[]).map(a => GUIDES[normN(a)]).find(Boolean) || []; }
const gSearch = (n, src) => `https://www.google.com/search?q=${encodeURIComponent(n + " " + (S.city.gq || S.city.name) + " " + src)}`;
// Gleicher strenger Namensvergleich wie bei Michelin
const gCore = s => mCore((s||"").replace(/\b(wirtshaus|gasthaus|gasthof|osteria|trattoria|ristorante|pizzeria|enoteca|bar|bistro)\b/gi, " "));
function gNameEq(a, b){ a = gCore(a); b = gCore(b); if (a.length < 3 || b.length < 3) return false; if (a===b) return true;
  const [sh, lo] = a.length < b.length ? [a,b] : [b,a]; return sh.length >= 9 && lo.startsWith(sh); }
// Treffer über Namen oder Zweitnamen (al), z. B. „Vögele“ und „Wirtshaus Vögele“
const gHit = (e, n) => [e.n, ...(e.al||[])].some(m => m === n || gNameEq(m, n));
function guidesOf(x){
  const out = [], M = S.city?.michelin;
  if (x.mich && M) out.push({s:"mich", l:MICHL[x.mich], y:M.year||"", u:M.url || gSearch(x.n, "Guide Michelin")});
  for (const e of cityGuides()) if (gHit(e, x.n)) for (const g of e.g) if (!out.some(o => o.s===g.s)) out.push(g);
  return out.sort((a,b) => GORDER.indexOf(a.s) - GORDER.indexOf(b.s));
}
function tagGuides(x){ if (!x.mich) x.mich = michelinOf(x.n); x.gd = guidesOf(x); if (x.gd.length && !x.s) x.s = cityGuides().find(e => gHit(e, x.n))?.s; return x; }
// Führer-Lokale mit Koordinaten erscheinen auch, wenn OpenStreetMap und Google sie nicht kennen
function guideItems(){ return cityGuides().filter(e => e.lat && e.lon).map(e => ({id:"q"+e.n, n:e.n, lat:e.lat, lon:e.lon, kinds:e.kinds||["lokal"], s:e.s, cur:true, oh:""})); }
const isRec = x => !!(x.tip || x.gd?.length);
// Filter „Nur Führer-Tipps“: Tipps und Lokale aus den Führern, abgewählte Führer zählen nicht
function guidePass(x){ if (!GF.only) return true;
  if (x.tip && !GF.off.has("tip")) return true;
  return (x.gd||[]).some(g => !GF.off.has(g.s)); }
// Welche Führer kommen in dieser Stadt vor (für Kacheln)
function guideSrcs(){ const s = new Set(); if (S.city?.michelin) s.add("mich"); cityGuides().forEach(e => e.g.forEach(g => s.add(g.s))); return GORDER.filter(k => s.has(k)); }
function hasRecs(){ return guideSrcs().length > 0 || (S.city?.food||[]).length > 0; }
function setGuideOnly(v){ GF.only = !!v; store.set("guideOnly", GF.only); }
function toggleGuideSrc(k){ GF.off.has(k) ? GF.off.delete(k) : GF.off.add(k); store.set("guideOff", [...GF.off]); }

// Abzeichen in Listen
function gBadges(x){
  const gd = x.gd || [];
  return (gd.length > 1 ? `<span class="gbdg gcnt">${gd.length} Führer</span>` : "") +
    gd.map(g => { const S0 = GSRC[g.s]; return `<span class="gbdg" style="--gc:${S0.c}">${g.s==="mich"&&g.l==="Stern"?"★ ":/^[A-Z]/.test(S0.i)?"":S0.i+" "}${esc(S0.n)}${g.l?" · "+esc(g.l):""}</span>`; }).join("") +
    (x.tip ? '<span class="gemtag">Tipp</span>' : "");
}
// Quellen in der Detailansicht
function gSources(x){
  const gd = x.gd || []; if (!gd.length) return "";
  return `<div class="gsrc">${gd.length > 1 ? `<b>Von ${gd.length} Führern empfohlen</b>` : ""}${gd.map(g => { const S0 = GSRC[g.s];
    return `<div class="gsrow"><span class="gico" style="--gc:${S0.c}">${S0.i}</span><span><span>${esc(S0.n)}${g.y?" "+esc(g.y):""}${g.l?" · "+esc(g.l):""}</span><small>${esc(S0.d)}</small>${g.by?`<small>eingetragen von ${esc(g.by)}${g.note?`: <span class="gnote">${esc(g.note)}</span>`:""}</small>`:""}</span>${g.own?`<a href="#" data-rec="${esc(x.id)}">Ändern</a>`:""}${g.u?`<a href="${esc(g.u)}" target="_blank" rel="noopener">Quelle ›</a>`:""}</div>`; }).join("")}
    <small class="pzoh">Auszeichnungen ändern sich, bitte vorher prüfen.</small></div>`;
}
const gRing = x => x.gd?.length ? `box-shadow:0 0 0 3px ${GSRC[x.gd[0].s].c}` : x.tip ? "box-shadow:0 0 0 3px #F6D77A" : "";
// Umschalter „Alle Lokale | Nur Führer-Tipps“
const gSeg = id => hasRecs() ? `<div><div class="seg gseg" id="${id}"><button type="button" data-go="0" aria-pressed="${!GF.only}">Alle Lokale</button><button type="button" data-go="1" aria-pressed="${GF.only}">Nur Führer-Tipps</button></div></div>` : "";

{ const st = document.createElement("style"); st.textContent = `
.pztags{display:flex;flex-wrap:wrap;gap:4px;margin:3px 0 2px}
.gbdg{display:inline-block;font-size:.7rem;font-weight:600;color:#fff;background:var(--gc);border-radius:6px;padding:1px 6px;white-space:nowrap}
.gbdg.gcnt{background:var(--teal);color:var(--teal-ink)}
.pztags .gemtag{margin-left:0}
.gsrc{margin:8px 0 4px;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--surface2)}
.gsrc>b{display:block;font-size:.85rem;margin-bottom:4px}
.gsrow{display:flex;gap:8px;align-items:flex-start;padding:5px 0;font-size:.85rem;border-top:1px solid var(--line)}
.gsrc>b+.gsrow,.gsrc>.gsrow:first-child{border-top:0}
.gsrow>span:nth-child(2){flex:1}.gsrow small{display:block;color:var(--muted);font-size:.75rem}
.gsrow a{color:var(--teal);font-weight:600;white-space:nowrap;text-decoration:none}
.gico{flex:none;min-width:24px;height:22px;border-radius:6px;background:var(--gc);color:#fff;font-size:.7rem;font-weight:700;display:grid;place-items:center;padding:0 4px}
.gseg{margin:8px 0}
.gswitch{display:flex;justify-content:space-between;align-items:center;gap:10px;background:var(--surface2);border-radius:12px;padding:10px 12px;font-size:.9rem;margin-top:12px}
.gswitch input{width:44px;height:26px;accent-color:var(--teal)}`; document.head.appendChild(st); }
