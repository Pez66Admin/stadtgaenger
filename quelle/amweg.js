/* ---------- Tour planen: alles am Weg mitnehmen ----------
   Pez, 2027-01-02: Eine Tour darf nicht an Sehenswürdigkeiten vorbeiführen, ohne sie einzubauen. Gilt für alle Städte.
   planCore sucht wie bisher die Hauptorte aus. amWeg() ergänzt danach auf jeder Fußstrecke alle Orte, die höchstens
   einen kleinen Umweg kosten, als „kurzen Halt“ (rund 5 Min., im Vorbeigehen). Wird die Tour dadurch zu lang, fällt ein Hauptort
   samt seinem Weg weg, nie ein Ort am verbleibenden Weg. Bleibt Zeit, werden kurze Halte zu vollen Besuchen.
   Gewählte Filter (Arten, Viertel, Auswahl, Besuchtes auslassen) gelten weiter, Öffnungszeiten nur für volle Besuche: im Vorbeigehen geht immer.
   Stopps tragen dann x.kurz = true; stopMin(x) ist die geplante Zeit vor Ort. */
const KURZ_MIN = 5;
const stopMin = x => x.kurz ? Math.min(KURZ_MIN, visitMin(x.p)) : visitMin(x.p);
// Erlaubter Umweg in km Luftlinie: 30 % der Strecke, mindestens 150 m, höchstens 300 m (hin und zurück zusammen)
const amWegMax = d => Math.min(.3, Math.max(.15, d * .3));
// Kommt q als kurzer Halt in Frage? Termine (evt) nur, wenn sie ausgewählt sind. Kleinere Abendorte und Morgen-Lokale lohnen außerhalb ihrer Zeit auch im Vorbeigehen nicht.
// Automatisch erstellte Städte enthalten viele unbedeutende Kleinigkeiten, dort zählen nur Orte ab zwei Punkten.
const amWegOk = (q, t0, end) => !q.evt && !(q.open==="abends" && (q.c==="essen" || q.r < 3) && end < 18*60) && !(q.open==="morgens" && q.c==="essen" && q.r < 3 && t0 > 11*60) && (S.city.prep || q.r >= 2);

/* o: {start, ret, t0, B, order, voll: Orte für volle Besuche, rand: Orte für kurze Halte, val, fix: Set fester ids,
       ohSkip: Set von ids ohne Prüfung der Öffnungszeiten, sort: Reihenfolge darf geändert werden} → {order, kurz: Set} */
function amWeg(o){
  const E = endOf(o.start, o.ret), OHON = typeof ohOpenAt==="function";
  let voll;
  const D = new Map(), km = (a, b) => { let m = D.get(a); if (!m) D.set(a, m = new Map()); let d = m.get(b); if (d === undefined) m.set(b, d = dist(a, b)); return d; };
  const W = new Map(), weg = (a, b) => { let m = W.get(a); if (!m) W.set(a, m = new Map()); let l = m.get(b); if (!l) m.set(b, l = leg(a, b)); return l; };
  const min = (p, K) => K.has(p.id) ? Math.min(KURZ_MIN, visitMin(p)) : visitMin(p);
  const time = s => { let t = 0, a = o.start; for (const p of s.order){ t += weg(a, p).min + min(p, s.K); a = p; } return E && s.order.length ? t + weg(a, E).min : t; };
  // Was ein voller Besuch mehr wert ist als ein kurzer Halt: bei Highlights viel, sonst die Hälfte
  const mehr = p => p.r === 3 ? .8 : .5;
  const ohne = (s, p) => s.order.filter(q => q !== p && !s.K.has(q.id));      // Hauptorte ohne p
  // Alle Orte am Weg einfügen, immer den mit dem kleinsten Umweg zuerst
  const fill = (order, K = new Set()) => { const s = {order: [...order], K: new Set(K)}, drin = new Set(order);
    for (;;){ const pts = [o.start, ...s.order]; if (E && s.order.length) pts.push(E); let best = null;
      for (let i = 1; i < pts.length; i++){ const a = pts[i-1], b = pts[i], d = km(a, b); if (weg(a, b).mode !== "walk") continue;
        for (const q of o.rand){ if (drin.has(q)) continue; const x = km(a, q) + km(q, b) - d; if (x < amWegMax(d) && (!best || x < best.x)) best = {x, q, i}; } }
      // Offenes Ende: was direkt neben dem letzten Stopp liegt, kommt noch dazu
      if (!E && s.order.length){ const a = pts[pts.length-1]; for (const q of o.rand){ const x = drin.has(q) ? 1 : km(a, q); if (x < amWegMax(0) && (!best || x < best.x)) best = {x, q, i: pts.length}; } }
      if (!best) return s;
      s.order.splice(best.i - 1, 0, best.q); drin.add(best.q); s.K.add(best.q.id); } };
  // Volle Besuche, die bei der Ankunft zu haben
  const zu = s => { if (!OHON) return null; let t = o.t0, a = o.start;
    for (const p of s.order){ t += weg(a, p).min; if (!s.K.has(p.id) && !o.ohSkip.has(p.id) && ohOpenAt(p, t) === false) return p; t += min(p, s.K); a = p; } return null; };
  const auf = s => { for (let p; (p = zu(s)); ){ voll.delete(p); s = fill(ohne(s, p)); } return s; };
  // Zu lang: den Hauptort streichen, der pro gesparter Minute am wenigsten fehlt
  const kuerzen = s => { for (let t; (t = time(s)) > o.B; ){ let best = null; const H = ohne(s);
      if (H.length > 1) for (const p of H){ if (o.fix.has(p.id)) continue; const n = fill(ohne(s, p)), g = t - time(n); if (g <= 0) continue;
        const w = o.val(p) * (n.K.has(p.id) ? mehr(p) : 1) / g; if (!best || w < best.w) best = {w, n}; }
      // Nur noch ein Hauptort und immer noch zu lang: einen anderen nehmen, bei dem alles am Weg in die Zeit passt
      else if (!o.fix.has(H[0]?.id)) for (const p of voll){ const n = fill([p]); if (time(n) > o.B || zu(n)) continue; const w = -o.val(p); if (!best || w < best.w) best = {w, n}; }
      if (!best) break; s = best.n; } return s; };
  // Noch Zeit: kurze Halte zu vollen Besuchen machen oder weitere Orte samt ihrem Weg aufnehmen
  const fahrten = s => s.order.filter((p, i) => weg(i ? s.order[i-1] : o.start, p).mode !== "walk").length;
  const wachsen = s => { for (;;){ const t = time(s), f = fahrten(s); let best = null;
      const nimm = (n, v) => { const g = time(n) - t; if (t + g > o.B || fahrten(n) > f || zu(n)) return; const w = v / Math.max(g, 5); if (!best || w > best.w) best = {w, n}; };
      for (const p of voll){ const i = s.order.indexOf(p);
        if (i >= 0){ if (s.K.has(p.id)){ const K = new Set(s.K); K.delete(p.id); nimm({order: s.order, K}, o.val(p) * mehr(p)); } continue; }
        if (!o.sort) continue;
        let pos = 0, kl = Infinity; for (let k = 0; k <= s.order.length; k++){ const a = k ? s.order[k-1] : o.start, b = s.order[k] || E, x = km(a, p) + (b ? km(p, b) - km(a, b) : 0); if (x < kl){ kl = x; pos = k; } }
        nimm(fill([...s.order.slice(0, pos), p, ...s.order.slice(pos)], s.K), o.val(p)); }
      if (!best) return s; s = best.n; } };
  const ordnen = s => { if (!o.sort) return s;
    for (let n = 0, neu = true; neu && n < 20; n++){ neu = false;
      for (let i = 0; i < s.order.length - 1; i++) for (let j = i + 1; j < s.order.length; j++){
        const c = {order: [...s.order.slice(0, i), ...s.order.slice(i, j + 1).reverse(), ...s.order.slice(j + 1)], K: s.K};
        if (time(c) < time(s) - .5 && !zu(c)){ s = c; neu = true; } } }
    return s; };
  const bauen = seed => { voll = new Set(o.voll);
    // Eine neue Reihenfolge ergibt neue Wege: am Ende noch einmal prüfen und bei Bedarf kürzen
    const s = ordnen(wachsen(kuerzen(auf(ordnen(fill(seed)))))); return kuerzen(auf(fill(s.order, s.K))); };
  // Mehrere Anfänge probieren (die bisherige Auswahl und die zwei nächsten Highlights) und die gehaltvollste Tour nehmen
  const wert = s => s.order.reduce((v, p) => v + o.val(p) * (s.K.has(p.id) ? 1 - mehr(p) : 1), 0) - Math.max(0, time(s) - o.B);
  const fest = o.order.filter(p => o.fix.has(p.id)), seeds = [o.order];
  if (o.sort && !fest.length) o.voll.filter(p => p.r === 3 && weg(o.start, p).mode === "walk").sort((a, b) => km(o.start, a) - km(o.start, b)).slice(0, 2).forEach(p => seeds.push([p]));
  else if (o.sort) seeds.push(fest);
  let s = null, w = -Infinity; for (const x of seeds){ const c = bauen(x), v = wert(c); if (v > w + .01){ w = v; s = c; } }
  return {order: s.order, kurz: new Set([...s.K].filter(id => visitMin(poiById(id)) > KURZ_MIN))};
}
