/* ---------- 26. Offline nutzen (Audit B2/B4, 2026-12-15) ----------
   Registriert den Service Worker (sw.js) und zeigt auf der Seite einer fertigen Stadt den Abschnitt „Offline nutzen“:
   Ein Knopf lädt alle Führungen der Stadt in den Speicher des Geräts (Cache „sg-audio“). Die App selbst, Leaflet,
   Schriften und schon angesehene Kartenbereiche speichert der Service Worker beim normalen Benutzen.
   Kartenkacheln werden nicht vorab geladen: Die Nutzungsregeln von OpenStreetMap verbieten Massen-Downloads. */
(function(){
  const able = "serviceWorker" in navigator && "caches" in window && /^https?:/.test(location.protocol) && !window.claude;
  if (!able) return;
  window.addEventListener("load", () => { navigator.serviceWorker.register("sw.js").catch(() => {}); });

  const st = document.createElement("style");
  st.textContent = `.offsec .offrow{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.offsec .offok{color:var(--ok);font-weight:600}`;
  document.head.appendChild(st);

  const OFF = {busy:false, done:0, total:0};
  const keysOf = c => { const m = AU.man || {}; return Object.keys(m).filter(k => c.id === "gt" ? (/^\d/.test(k) || k.startsWith("gt-")) : k.startsWith(c.id + "-")); };
  const urlOf = k => new URL("audio/" + k + ".mp3?h=" + AU.man[k].h, location.href).href;
  const mb = ks => Math.max(1, Math.round(ks.reduce((s, k) => s + (AU.man[k].kb || 0), 0) / 1024));
  async function have(ks){ const c = await caches.open("sg-audio"), got = new Set((await c.keys()).map(r => r.url)); return ks.filter(k => got.has(urlOf(k))).length; }

  async function draw(){
    const box = $("#offBox"); if (!box || !S.city?.prep) return;
    const ks = keysOf(S.city);
    if (!ks.length){ box.innerHTML = `<p class="note" style="margin:0">Die Liste der Führungen wird noch geladen …</p>`; return; }
    if (OFF.busy){ box.innerHTML = `<div class="offrow"><button class="btn" type="button" disabled>⬇ Speichere … ${OFF.done} von ${OFF.total}</button></div>`; return; }
    const n = await have(ks);
    box.innerHTML = n >= ks.length
      ? `<div class="offrow"><span class="offok">✓ Alle ${ks.length} Führungen offline gespeichert</span><button class="btn small ghost" type="button" id="offDel">Entfernen</button></div>`
      : `<div class="offrow"><button class="btn primary" type="button" id="offGo">⬇ ${n ? `Restliche ${ks.length - n} Führungen speichern` : `Führungen speichern (ca. ${mb(ks)} MB)`}</button>${n ? `<span class="note" style="margin:0">${n} von ${ks.length} gespeichert</span>` : ""}</div>`;
    $("#offGo")?.addEventListener("click", () => save(ks));
    $("#offDel")?.addEventListener("click", () => drop(ks));
  }
  async function save(ks){
    if (OFF.busy) return; OFF.busy = true;
    try { await navigator.storage?.persist?.(); } catch(e){}
    const c = await caches.open("sg-audio"), got = new Set((await c.keys()).map(r => r.url));
    const todo = ks.map(urlOf).filter(u => !got.has(u)); OFF.total = todo.length; OFF.done = 0; let fail = 0;
    draw();
    const worker = async () => { while (todo.length){ const u = todo.shift();
      try { const r = await fetch(u); if (r.ok){ await c.put(u, r); } else fail++; } catch(e){ fail++; }
      OFF.done++; if (OFF.done % 5 === 0) draw(); } };
    await Promise.all([worker(), worker(), worker(), worker()]);
    OFF.busy = false; await draw();
    toast(fail ? `${fail} Führungen konnten nicht geladen werden. Tipp später noch einmal auf Speichern.` : "Führungen gespeichert: Sie spielen jetzt auch ohne Netz.");
  }
  async function drop(ks){
    const c = await caches.open("sg-audio"); for (const k of ks) await c.delete(urlOf(k));
    draw(); toast("Gespeicherte Führungen dieser Stadt entfernt.");
  }

  const base = renderHome;
  renderHome = function(){ base.apply(this, arguments); const body = $("#homeBody"); if (!body || !S.city?.prep) return;
    body.insertAdjacentHTML("beforeend", `<div class="homesec offsec"><h2>Offline nutzen</h2>
      <p class="note" style="margin-top:0">Speichere die Führungen dieser Stadt auf dem Gerät, dann laufen sie auch ohne Netz, etwa im Ausland oder in Kirchen. Die App selbst und Kartenausschnitte, die du schon angesehen hast, sind automatisch offline verfügbar.</p>
      <div id="offBox"></div></div>`);
    draw(); };
  // Liste der Führungen kommt erst nach dem Start: dann den Abschnitt einmal neu zeichnen
  let tries = 0; const t = setInterval(() => { if (AU.man || ++tries > 20){ clearInterval(t); draw(); } }, 500);
})();
