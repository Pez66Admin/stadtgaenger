/* ---------- 24. Tab „Technik“ (Entwickler-Infos), nur auf Pez' eigenem Link ----------
   Pez, 2026-12-13: eigener Tab mit zwei Dokumenten, damit Pez jederzeit nachlesen kann,
   was im Hintergrund passiert: (1) Kosten und Risiken, (2) verwendete Tools und ihre Funktionen.
   Der Tab erscheint nur, wenn das Freundes-JSON "dev": true hat (friends/pez-xtnau.json).
   Achtung: Repo und Website sind öffentlich. Wer den Link kennt, sieht die Seite, und der Text steht im Code.
   Darum hier keine Zahlungsdaten, Schlüssel, Kontonamen oder Kontostände.
   Oben zeigt die Seite live den Verbrauch des Monats vom eigenen Server (/health, ohnehin öffentlich). */
{ const st = document.createElement("style");
  st.textContent = `body.nocity nav.tabs button[data-v="dev"]{opacity:1}
#v-dev .devhead{padding:18px 0 6px}
#v-dev .devhead h1{font-size:1.5rem}
#v-dev .devhead p{margin:4px 0 0;color:var(--muted);font-size:.88rem}
#v-dev .devlive{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);padding:12px 14px;margin:12px 0}
#v-dev .devlive h2{font-size:1rem;margin:0 0 8px}
#v-dev .meter{margin:8px 0}
#v-dev .meter .lab{display:flex;justify-content:space-between;gap:8px;font-size:.88rem}
#v-dev .meter .bar{height:8px;border-radius:99px;background:var(--surface2);overflow:hidden;margin-top:4px}
#v-dev .meter .bar i{display:block;height:100%;background:var(--ok);border-radius:99px}
#v-dev .meter .bar i.mid{background:var(--saffron)}
#v-dev .meter .bar i.hi{background:var(--warn)}
#v-dev details.doc{background:var(--surface);border:1px solid var(--line);border-radius:var(--r);margin:12px 0;overflow:hidden}
#v-dev details.doc>summary{list-style:none;cursor:pointer;padding:14px;display:flex;gap:12px;align-items:center}
#v-dev details.doc>summary::-webkit-details-marker{display:none}
#v-dev details.doc>summary svg.ic{flex:0 0 34px;width:34px;height:34px;color:var(--teal)}
#v-dev details.doc>summary b{display:block;font-family:var(--f-display);font-size:1.08rem}
#v-dev details.doc>summary small{display:block;color:var(--muted);font-size:.82rem;line-height:1.35}
#v-dev details.doc>summary .chev{margin-left:auto;transition:transform .2s;color:var(--muted)}
#v-dev details.doc[open]>summary .chev{transform:rotate(90deg)}
#v-dev details.doc[open]>summary{border-bottom:1px solid var(--line)}
#v-dev .dbody{padding:4px 14px 16px;font-size:.92rem}
#v-dev .dbody h3{font-size:1.05rem;margin:18px 0 6px}
#v-dev .dbody h4{font-size:.95rem;margin:14px 0 4px;font-family:var(--f-body)}
#v-dev .dbody p{margin:6px 0}
#v-dev .dbody ul,#v-dev .dbody ol{margin:6px 0;padding-left:20px}
#v-dev .dbody li{margin:3px 0}
#v-dev .dbody a{color:var(--teal)}
#v-dev .tbl{overflow-x:auto;margin:8px 0;-webkit-overflow-scrolling:touch}
#v-dev table{border-collapse:collapse;font-size:.82rem;min-width:100%}
#v-dev th,#v-dev td{border-bottom:1px solid var(--line);padding:6px 8px 6px 0;text-align:left;vertical-align:top}
#v-dev th{color:var(--muted);font-weight:600;white-space:nowrap}
#v-dev .pill{display:inline-block;font-size:.72rem;font-weight:600;border-radius:99px;padding:1px 8px;white-space:nowrap}
#v-dev .pill.free{background:color-mix(in srgb,var(--ok) 18%,transparent);color:var(--ok)}
#v-dev .pill.pay{background:color-mix(in srgb,var(--saffron) 22%,transparent);color:var(--warn)}
#v-dev .tool{border-top:1px solid var(--line);padding-top:4px;margin-top:14px}
#v-dev .tool dl{display:grid;grid-template-columns:auto 1fr;gap:3px 10px;margin:6px 0;font-size:.88rem}
#v-dev .tool dt{color:var(--muted);font-weight:600}
#v-dev .tool dd{margin:0}
#v-dev .hint{background:var(--surface2);border-radius:10px;padding:8px 10px;font-size:.84rem;margin:10px 0}
#v-dev .est{color:var(--muted);font-style:italic}
#v-dev .go{display:inline-flex;align-items:center;gap:4px;font-weight:600;color:var(--teal);text-decoration:none;white-space:nowrap}
#v-dev .go::after{content:"↗";font-size:.85em}
#v-dev .golinks{display:grid;gap:10px;margin:0}
#v-dev #devLinks>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:8px}
#v-dev #devLinks>summary::-webkit-details-marker{display:none}
#v-dev #devLinks>summary h2{margin:0}
#v-dev #devLinks>summary .chev{margin-left:auto;color:var(--muted);transition:transform .2s}
#v-dev #devLinks[open]>summary .chev{transform:rotate(90deg)}
#v-dev #devLinks[open]>summary{margin-bottom:10px}
#v-dev .golinks .svc{display:grid;grid-template-columns:92px 1fr;gap:6px 10px;align-items:start}
#v-dev .golinks .svc>b{font-size:.9rem;padding-top:5px}
#v-dev .golinks .chips{display:flex;flex-wrap:wrap;gap:6px}
#v-dev .golinks .chips a{display:inline-flex;align-items:center;gap:4px;border:1px solid var(--line);background:var(--surface2);border-radius:99px;padding:5px 11px;font-size:.84rem;font-weight:600;color:var(--teal);text-decoration:none}
#v-dev .golinks .chips a::after{content:"↗";font-size:.85em}
#v-dev svg.flow{width:100%;height:auto;max-width:520px;display:block;margin:8px auto}
#v-dev svg.flow text{font:500 10.5px Inter,system-ui,sans-serif;fill:currentColor}
#v-dev svg.flow text.t{font-weight:700;font-size:11.5px}`;
  document.head.appendChild(st);

  const SRC = {
    gpPrice: "https://developers.google.com/maps/billing-and-pricing/pricing",
    gpFields: "https://developers.google.com/maps/documentation/places/web-service/nearby-search",
    gTrial: "https://cloud.google.com/signup-faqs?hl=en",
    oaPrice: "https://developers.openai.com/api/docs/pricing",
    oaLuna: "https://developers.openai.com/api/docs/models/gpt-6-luna",
    oaDep: "https://developers.openai.com/api/docs/deprecations",
    cfWorkers: "https://developers.cloudflare.com/workers/about/pricing",
    cfKv: "https://developers.cloudflare.com/kv/platform/limits",
    ghPages: "https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits",
    ghActions: "https://docs.github.com/en/billing/concepts/product-billing/github-actions",
    meteo: "https://open-meteo.com/en/terms",
    nomi: "https://operations.osmfoundation.org/policies/nominatim/",
    tiles: "https://operations.osmfoundation.org/policies/tiles/",
  };
  /* Pez, 2026-12-15: direkte Links in die Konten, um dort etwas zu ändern */
  const REPO = "https://github.com/Pez66Admin/stadtgaenger";
  const GO = {
    ghRepo: REPO,
    ghActions: REPO + "/actions",
    ghSecrets: REPO + "/settings/secrets/actions",
    ghPages: REPO + "/settings/pages",
    ghPulls: REPO + "/pulls",
    ghApps: "https://github.com/settings/installations",
    ghSec: "https://github.com/settings/security",
    cfWorkers: "https://dash.cloudflare.com/?to=/:account/workers-and-pages",
    cfKv: "https://dash.cloudflare.com/?to=/:account/workers/kv/namespaces",
    cfSec: "https://dash.cloudflare.com/profile/authentication",
    srvHealth: "https://stadtgaenger.pez66.workers.dev/health",
    gPlaces: "https://console.cloud.google.com/apis/library/places.googleapis.com",
    gQuota: "https://console.cloud.google.com/google/maps-apis/quotas",
    gKeys: "https://console.cloud.google.com/google/maps-apis/credentials",
    gBill: "https://console.cloud.google.com/billing",
    gSec: "https://myaccount.google.com/signinoptions/twosv",
    oaUsage: "https://platform.openai.com/settings/organization/usage",
    oaBill: "https://platform.openai.com/settings/organization/billing",
    oaLimits: "https://platform.openai.com/settings/organization/limits",
    oaKeys: "https://platform.openai.com/api-keys",
  };
  const go = (k, t) => `<a class="go" href="${GO[k]}" target="_blank" rel="noopener">${t}</a>`;
  const gos = (...p) => p.map(([k, t]) => go(k, t)).join(" · ");
  const LINKS = [
    ["GitHub", [["ghRepo", "Repo"], ["ghActions", "Actions"], ["ghSecrets", "Secrets"], ["ghPages", "Pages"], ["ghPulls", "Pull Requests"], ["ghApps", "Apps"]]],
    ["Cloudflare", [["cfWorkers", "Worker"], ["cfKv", "KV-Speicher"], ["srvHealth", "Server-Status"]]],
    ["Google Cloud", [["gPlaces", "Places API"], ["gQuota", "Kontingente"], ["gKeys", "Schlüssel"], ["gBill", "Abrechnung"]]],
    ["OpenAI", [["oaUsage", "Verbrauch"], ["oaBill", "Guthaben"], ["oaLimits", "Limits"], ["oaKeys", "Schlüssel"]]],
    ["Zwei-Faktor", [["ghSec", "GitHub"], ["gSec", "Google"], ["cfSec", "Cloudflare"]]],
  ];
  /* Pez, 2026-12-30: Kasten auf- und zuklappbar, standardmäßig zu; Zustand bleibt auf dem Gerät */
  const linkBox = `<details class="devlive" id="devLinks"${(() => { try { return localStorage.getItem("sg-devlinks") === "1"; } catch(e){ return false; } })() ? " open" : ""}><summary><h2>Direkt zu deinen Diensten</h2><svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg></summary><div class="golinks">${LINKS.map(([n, l]) => `<div class="svc"><b>${n}</b><div class="chips">${l.map(([k, t]) => `<a href="${GO[k]}" target="_blank" rel="noopener">${t}</a>`).join("")}</div></div>`).join("")}</div><p class="note" style="margin:8px 0 0">Öffnet die Seite des Anbieters. Dort musst du ggf. angemeldet sein; bei Google erst dein Projekt wählen.</p></details>`;
  const a = (k, t) => `<a href="${SRC[k] || k}" target="_blank" rel="noopener">${t}</a>`;
  const tbl = (head, rows) => `<div class="tbl"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
  const FREE = `<span class="pill free">gratis</span>`, PAY = `<span class="pill pay">kann kosten</span>`;
  const STAND = "15.12.2026";
  // Kostenzeilen als Karten, weil 6 Spalten auf dem iPhone nicht lesbar sind
  const costCards = rows => rows.map(([f, d, pr, lim, real, max, chg]) => `<div class="tool"><h4>${f}</h4><dl><dt>Dienst</dt><dd>${d}</dd><dt>Preis</dt><dd>${pr}</dd><dt>Grenze</dt><dd>${lim}</dd><dt>Pro Monat</dt><dd>${real}</dd><dt>Höchstens</dt><dd>${max}</dd>${chg ? `<dt>Ändern</dt><dd>${chg}</dd>` : ""}</dl></div>`).join("");

  /* ---- Dokument 1: Kosten und Risiken ---- */
  const docCost = `
<p><b>Kurz gesagt:</b> Nur zwei Dienste können Geld kosten, <b>Google</b> und <b>OpenAI</b>. Google bleibt durch die Grenze im eigenen Server bei 0 €. Bei OpenAI zahlst du realistisch etwa 1 bis 4 € im Monat für die Live-Events, dazu einmalig etwa 1,50 bis 2 € für die Sprachaufnahmen jeder neuen Stadt. Mehr als das aufgeladene OpenAI-Guthaben kann nicht abgebucht werden, weil das automatische Aufladen aus ist.</p>
<p class="note">Stand ${STAND}. Preise aus den offiziellen Preislisten (Links in der Tabelle). Wo „Einschätzung“ steht, ist es eine Schätzung von Claude, keine geprüfte Zahl.</p>

<h3>Wofür Kosten entstehen</h3>
${costCards([
  ["Google-Sterne, Öffnungszeiten bei „Pause machen“", "Google Places: Nearby Search und Text Search (Stufe Enterprise)", `je Abfrageart 1.000 pro Monat gratis, danach 35 $ je 1.000 (${a("gpPrice", "Preisliste")})`, "900 Abfragen pro Monat, alle Arten zusammen", "0 €", "0 €", gos(["gQuota", "Kontingente"], ["gKeys", "Schlüssel"], ["gBill", "Abrechnung"])],
  ["Hotel oder eigenes Tour-Ziel suchen", "Google Places: Text Search (Stufe Pro)", `5.000 pro Monat gratis, danach 32 $ je 1.000 (${a("gpPrice", "Preisliste")})`, "zählt zu den 900", "0 €", "0 €", gos(["gQuota", "Kontingente"], ["gBill", "Abrechnung"])],
  ["„Heute in …“: Live-Suche nach Veranstaltungen", "OpenAI: Modell gpt-6-luna mit Websuche (seit 14.12.2026)", `Websuche 10 $ je 1.000 Aufrufe, Modell 0,10 $ (Eingabe) und 0,50 $ (Ausgabe) je 1 Mio. Tokens (${a("oaPrice", "Preisliste")}, ${a("oaLuna", "gpt-6-luna")}). Eine Suche macht 6 bis 10 Websuchen.`, "100 Suchen pro Monat", "ca. 1 bis 3 € <span class='est'>(Einschätzung)</span>", "ca. 7 bis 15 $ <span class='est'>(Einschätzung: 7 bis 15 Cent je Suche, im Test 14.12. 7 bis 11 Cent)</span>, nie mehr als das Guthaben", gos(["oaUsage", "Verbrauch"], ["oaBill", "Guthaben"], ["oaLimits", "Limits"])],
  ["Sprachaufnahmen „Shimmer“ für eine neue Stadt", "OpenAI: gpt-realtime-2.1-mini (läuft in GitHub Actions)", `Audio-Ausgabe 20 $ je 1 Mio. Tokens (${a("oaPrice", "Preisliste")}); gemessen ca. 1.200 Tokens je Minute, also gut 2 Cent je Minute`, "keine, nur wenn Claude eine Stadt vorbereitet", "0 € ohne neue Stadt", "ca. 1,50 bis 2 € je Stadt mit Umgebung", gos(["oaUsage", "OpenAI-Verbrauch"], ["ghActions", "GitHub Actions"])],
  ["Stimme für Erklär- und Werbevideo", "OpenAI (einmalig, GitHub Actions)", "wie oben", "keine", "0 €", "wenige Cent je neue Fassung <span class='est'>(Einschätzung)</span>", go("oaUsage", "OpenAI-Verbrauch")],
])}
<p><b>Faustregel:</b> Monatskosten ≈ Anzahl Event-Suchen × 0,10 € plus etwa 1,50 bis 2 € für jede neue Stadt. Seit 30.12.2026 startet die Suche nur noch per Knopf unter „Heute in …“, das Öffnen einer Stadt kostet nichts. Wird dieselbe Stadt innerhalb von 12 Stunden noch einmal gesucht, kommt das gespeicherte Ergebnis vom Server, ebenfalls kostenlos. Google-Ergebnisse speichert er 1 Tag (Lokale) bzw. 7 Tage (Hotelsuche).</p>
<p>Warum Google bei 0 € bleibt: Die App fragt bei Google Sterne, Anzahl der Bewertungen, Preisniveau, Webseite und Öffnungszeiten ab. Diese Felder gehören zur Stufe „Enterprise“ (${a("gpFields", "Google-Feldliste")}). Dafür gibt es je Abfrageart 1.000 Gratis-Abfragen im Monat. Der Server stoppt alle Google-Abfragen zusammen schon bei 900.</p>

<h3>Kostenlose Dienste und ihre Grenzen</h3>
<p>Wird hier eine Grenze überschritten, gibt es Fehlermeldungen oder Wartezeiten, aber keine Rechnung.</p>
${tbl(["Dienst", "Gratis-Grenze laut Anbieter", "Was die App braucht"], [
  [`Cloudflare Worker (dein Server)<br>${go("cfWorkers", "öffnen")}`, `100.000 Aufrufe pro Tag (${a("cfWorkers", "Cloudflare")})`, "wenige Hundert am Tag <span class='est'>(Einschätzung)</span>"],
  [`Cloudflare KV (Speicher im Server)<br>${go("cfKv", "öffnen")}`, `100.000 Lesevorgänge und 1.000 Schreibvorgänge pro Tag, 1 GB (${a("cfKv", "Cloudflare")})`, "Zähler, Zwischenspeicher, Gesehen-Liste, eigene Tipps, Tagesübersicht (höchstens 300 Nutzungsmeldungen am Tag)"],
  [`GitHub Pages (Website)<br>${go("ghPages", "öffnen")}`, `Website bis 1 GB, 100 GB Übertragung pro Monat als weiche Grenze (${a("ghPages", "GitHub")})`, "zurzeit ca. 240 MB, davon ca. 190 MB Sprachaufnahmen"],
  [`GitHub Actions (Automatik)<br>${go("ghActions", "öffnen")}`, `bei öffentlichen Repos auf Standard-Rechnern kostenlos (${a("ghActions", "GitHub")})`, "Sprachaufnahmen, ÖPNV-Kacheln, Orte prüfen, Server einrichten"],
  ["Open-Meteo (Wetter)", `unter 10.000 Abfragen pro Tag, nur nicht-kommerziell (${a("meteo", "Open-Meteo")})`, "1 Abfrage je Stadtaufruf"],
  ["OpenStreetMap: Nominatim (Adresssuche)", `höchstens 1 Anfrage pro Sekunde (${a("nomi", "OSM-Regeln")})`, "nur bei Suche nach einer neuen Stadt"],
  ["OpenStreetMap: Kartenbilder", `${a("tiles", "Nutzungsregeln")} mit Quellenangabe`, "Kartenansicht"],
  ["Wikipedia, Wikidata, Wikimedia Commons", "frei, Bildnachweis nötig", "Fotos und Hintergrundtexte"],
])}
<p class="est">Einschätzung: Mit jeder neuen Stadt samt Umgebung wächst die Website um etwa 30 bis 40 MB. Bis zur Grenze von 1 GB ist also Platz für rund 20 weitere Städte.</p>

<h3>Wichtige Termine</h3>
<ul>
<li><b>28.02.2027: Google-Testzeitraum endet.</b> Google bucht danach nicht automatisch ab. Ohne bewusstes Upgrade werden die Dienste abgeschaltet (${a("gTrial", "Google-FAQ")}). In der App fehlen dann die Google-Sterne und die Hotelsuche. Lokale kommen weiter aus OpenStreetMap, alles andere läuft normal. Nach einem Upgrade bleibt es mit der 900er-Grenze bei 0 €.</li>
<li><b>14.01.2027: OpenAI schaltet gpt-4.1 ab</b> (${a("oaDep", "OpenAI")}). Die Event-Suche nutzt darum seit 14.12.2026 gpt-6-luna und ist nicht betroffen.</li>
</ul>

<h3>Risiken</h3>
${tbl(["Risiko", "Was passieren könnte", "Höchster Schaden", "Wahrscheinlichkeit"], [
  ["Fremde rufen den Server direkt auf (Adresse ist öffentlich)", "Sie verbrauchen die 900 Google- und 100 Event-Abfragen", "Google 0 €; OpenAI bis ca. 15 $, höchstens das Guthaben. Danach fehlen Bewertungen und Events bis Monatsende", "gering"],
  ["OpenAI-Schlüssel wird gestohlen", "Jemand nutzt dein Guthaben für eigene Zwecke", "das aufgeladene Guthaben, nicht mehr", "gering"],
  ["Google-Schlüssel wird gestohlen, im Testzeitraum", "Nutzung von Google-Diensten ohne die 900er-Grenze", "nur das Testguthaben", "gering"],
  ["Google-Schlüssel wird gestohlen, nach einem Upgrade", "wie oben, aber auf echte Rechnung", "ohne Tageslimit bei Google nach oben offen; der Budget-Alarm warnt nur", "gering, mit Schritt 1 unten geschlossen"],
  ["Jemand übernimmt ein Konto (GitHub, Google, OpenAI, Cloudflare)", "Schlüssel auslesen oder Grenzen ändern", "wie die Zeilen darüber", "gering mit Zwei-Faktor-Anmeldung"],
])}
<p>Die Schlüssel liegen nur als geheime Einträge (Secrets) bei GitHub und im Cloudflare-Server, nicht im öffentlichen Code und nicht auf der Website.</p>

<h3>Schutz: empfohlene Schritte</h3>
<ol>
<li><b>Google-Tageslimit setzen:</b> ${go("gQuota", "Google Cloud → Kontingente")} (Google Maps Platform → Kontingente) → Places API (New) wählen. Bei Nearby Search und Text Search „pro Tag“ je etwa 60 eintragen. Dann stoppt Google selbst, auch mit gestohlenem Schlüssel.</li>
<li><b>Google-Schlüssel einschränken:</b> ${go("gKeys", "Google Cloud → Schlüssel")} → Schlüssel antippen → nur „Places API (New)“ erlauben.</li>
<li><b>OpenAI-Guthaben klein halten:</b> höchstens etwa 10 $ aufladen, Auto-Reload aus lassen (${go("oaBill", "Guthaben")}), unter ${go("oaLimits", "Limits")} eine Warn-Mail einstellen.</li>
<li><b>Zwei-Faktor-Anmeldung</b> bei ${go("ghSec", "GitHub")}, ${go("gSec", "Google")}, OpenAI (Profil → Security) und ${go("cfSec", "Cloudflare")}.</li>
</ol>
<p class="note">Ob diese Schritte bei dir schon erledigt sind, steht bewusst nicht hier, weil die Seite öffentlich ist.</p>

<h3>Kosten abstellen</h3>
${tbl(["Was", "So geht's", "Folge in der App", "Rückgängig?"], [
  ["Event-Suche pausieren", "Claude bitten, die Grenze auf 0 zu setzen", "„Heute in …“ zeigt keine Live-Events", "ja, jederzeit"],
  ["Google pausieren", "Claude bitten, die Grenze auf 0 zu setzen", "keine Google-Sterne und keine Hotelsuche; Lokale weiter aus OpenStreetMap", "ja, jederzeit"],
  ["Event-Suche endgültig stoppen", `${go("oaKeys", "OpenAI → API keys")} → Schlüssel widerrufen`, "wie oben; neue Städte bekommen nur noch die iPhone-Stimme", "mit neuem Schlüssel"],
  ["Google endgültig stoppen", `${go("gPlaces", "Google Cloud → Places API (New)")} → Deaktivieren`, "wie „Google pausieren“", "ja, API wieder aktivieren"],
  ["Nach dem 28.02.2027 nichts zahlen", "nichts tun, kein Upgrade", "wie „Google pausieren“", "Upgrade jederzeit möglich"],
])}

<h3>Wo du deine echten Kosten siehst</h3>
<ul>
<li><b>Verbrauch diesen Monat:</b> der Kasten oben auf dieser Seite (kommt live vom Server).</li>
<li><b>OpenAI:</b> ${go("oaUsage", "Verbrauch öffnen")}. Kosten pro Tag, geteilt durch die Event-Suchen ergibt den echten Preis je Suche.</li>
<li><b>Google:</b> ${go("gBill", "Abrechnung öffnen")} → Konto wählen → Berichte.</li>
<li><b>Ausführliche Fassung mit deinen Konto-Einstellungen:</b> <a href="https://claude.ai/artifact/76GGD7JLAx5ZhRudq6QfPj" target="_blank" rel="noopener">Claude-Dokument „Kosten, Zahlungsdaten und Risiken“</a> (öffnet nur mit deinem Claude-Konto).</li>
</ul>`;

  /* ---- Dokument 2: Tools und ihre Funktionen ---- */
  const flow = `<svg class="flow" viewBox="0 0 360 314" role="img" aria-label="Schaubild: Wie die Teile der App zusammenhängen">
<defs><marker id="dvA" viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L8 4L0 8z" fill="var(--muted)"/></marker></defs>
<g fill="none" stroke-width="1.6" rx="10">
<rect x="95" y="8" width="170" height="44" rx="10" stroke="var(--teal)"/>
<rect x="4" y="100" width="112" height="66" rx="10" stroke="var(--ok)"/>
<rect x="124" y="100" width="112" height="66" rx="10" stroke="var(--ok)"/>
<rect x="244" y="100" width="112" height="66" rx="10" stroke="var(--ok)"/>
<rect x="124" y="214" width="112" height="44" rx="10" stroke="var(--saffron)"/>
<rect x="244" y="214" width="112" height="44" rx="10" stroke="var(--saffron)"/>
<rect x="4" y="214" width="112" height="56" rx="10" stroke="var(--ok)"/>
</g>
<g stroke="var(--muted)" stroke-width="1.3" fill="none" marker-end="url(#dvA)">
<path d="M140 52L70 98"/><path d="M180 52L180 98"/><path d="M220 52L290 98"/>
<path d="M170 166L170 212"/><path d="M205 166L282 212"/>
<path d="M60 212L60 168"/><path d="M90 270C140 300 260 300 296 260"/>
</g>
<text class="t" x="180" y="27" text-anchor="middle">Dein iPhone</text>
<text x="180" y="42" text-anchor="middle">Stadtgänger in Chrome</text>
<text class="t" x="60" y="118" text-anchor="middle">GitHub Pages</text>
<text x="60" y="133" text-anchor="middle">Website, Orte, Texte</text>
<text x="60" y="146" text-anchor="middle">Sprachaufnahmen</text>
<text x="60" y="159" text-anchor="middle">ÖPNV-Kacheln</text>
<text class="t" x="180" y="118" text-anchor="middle">Dein Server</text>
<text x="180" y="133" text-anchor="middle">Cloudflare Worker</text>
<text x="180" y="146" text-anchor="middle">hält Schlüssel geheim,</text>
<text x="180" y="159" text-anchor="middle">zählt Grenzen</text>
<text class="t" x="300" y="118" text-anchor="middle">Freie Dienste</text>
<text x="300" y="133" text-anchor="middle">OpenStreetMap</text>
<text x="300" y="146" text-anchor="middle">Wikipedia</text>
<text x="300" y="159" text-anchor="middle">Open-Meteo</text>
<text class="t" x="180" y="233" text-anchor="middle">Google Places</text>
<text x="180" y="248" text-anchor="middle">Sterne, Hotelsuche</text>
<text class="t" x="300" y="233" text-anchor="middle">OpenAI</text>
<text x="300" y="248" text-anchor="middle">Events, Stimme</text>
<text class="t" x="60" y="232" text-anchor="middle">GitHub Actions</text>
<text x="60" y="247" text-anchor="middle">Vorbereitung:</text>
<text x="60" y="260" text-anchor="middle">Stimme, ÖPNV, Prüfung</text>
<g font-size="10"><rect x="60" y="298" width="10" height="10" rx="3" fill="none" stroke="var(--ok)" stroke-width="1.6"/><text x="76" y="307">gratis</text>
<rect x="140" y="298" width="10" height="10" rx="3" fill="none" stroke="var(--saffron)" stroke-width="1.6"/><text x="156" y="307">kann kosten (begrenzt)</text></g>
</svg>`;

  const tool = (name, pill, rows) => `<div class="tool"><h4>${name} ${pill}</h4><dl>${rows.map(([k, v]) => `<dt>${k}</dt><dd>${v}</dd>`).join("")}</dl></div>`;
  const docTools = `
<p><b>Kurz gesagt:</b> Die App ist eine Website. Fast alles, was du siehst, liegt fertig bei GitHub. Nur für Google-Sterne, Live-Events und die gemeinsame Gesehen-Liste fragt die App deinen kleinen Server bei Cloudflare. Der Server hält die geheimen Schlüssel und passt auf die Grenzen auf.</p>
${flow}

<h3>Was passiert, wenn du die App benutzt</h3>
<ol>
<li><b>Öffnen:</b> Chrome lädt die Website von GitHub Pages. Eine kleine Datei (version.json) prüft, ob es eine neue Version gibt, und lädt sie dann sofort.</li>
<li><b>Stadt wählen:</b> Orte, Kurzinfos, Führungen, „Über …“ und Stadtteile stecken schon in der Website. Fotos kommen live von Wikipedia, das Wetter von Open-Meteo.</li>
<li><b>Karte:</b> Das Kartenprogramm Leaflet zeigt Kartenbilder von OpenStreetMap. Haltestellen und Linien kommen aus fertigen ÖPNV-Kacheln auf GitHub, nur bei unvorbereiteten Städten live von OpenStreetMap (Overpass).</li>
<li><b>Pause machen:</b> Lokale kommen aus OpenStreetMap. Für Sterne und Öffnungszeiten fragt die App deinen Server, der Google fragt. Führer-Tipps (Michelin, Slow Food …) sind fest eingebaut.</li>
<li><b>Heute in …:</b> Erst wenn jemand auf „Aktuelle Events suchen“ tippt, lässt der Server OpenAI im Netz nach Veranstaltungen suchen. Er merkt sich das Ergebnis 12 Stunden.</li>
<li><b>Anhören:</b> Die Shimmer-Aufnahmen sind fertige MP3-Dateien auf GitHub. Abspielen kostet nichts. Fehlt eine Aufnahme, liest die iPhone-Stimme vor.</li>
<li><b>Navigieren:</b> Die App öffnet einen Link in Google Maps. Dafür braucht es keinen Schlüssel.</li>
<li><b>Gesehen-Liste und eigene Tipps:</b> werden im Server gespeichert, damit du und deine Freunde dieselbe Liste seht.</li>
</ol>

<h3>Die Tools im Einzelnen</h3>
${tool("GitHub", FREE, [
  ["Grundsätzlich", "Plattform zum Speichern von Code mit vollständigem Verlauf."],
  ["In der App", "Repo „stadtgaenger“ enthält den ganzen Code, alle Städte und Aufnahmen. <b>GitHub Pages</b> macht daraus die Website; der Ablauf „Website veröffentlichen“ stellt dafür nur die Dateien zusammen, die die App braucht (ohne quelle/, docs/, tools/, vorschau/). In den <b>Secrets</b> liegen die Schlüssel für Google, OpenAI und Cloudflare, geschützt und nicht lesbar."],
  ["Warum", "Nur als echte Website gehen GPS, Karte und Fotos, und Freunde brauchen kein Claude-Konto."],
  ["Vorteil", "kostenlos, stabil, jede Änderung lässt sich zurückdrehen (Pull Requests)."],
  ["Nachteil", "Das Repo ist öffentlich: Code und Texte kann jeder sehen. Darum keine Schlüssel und keine echten Personenfotos im Code."],
  ["Kosten", "0 €."],
  ["Öffnen", gos(["ghRepo", "Repo"], ["ghSecrets", "Secrets"], ["ghPages", "Pages-Einstellungen"], ["ghPulls", "Pull Requests"])],
])}
${tool("GitHub Actions (Automatik-Abläufe)", FREE, [
  ["Grundsätzlich", "Kleine Programme, die GitHub auf Knopfdruck oder bei Änderungen ausführt."],
  ["In der App", tbl(["Ablauf", "Was er macht"], [
    ["Audiodateien erzeugen", "spricht Kurzinfos und Führungen mit der OpenAI-Stimme Shimmer ein"],
    ["ÖPNV-Kacheln erzeugen", "lädt Haltestellen und Linien vorbereiteter Städte aus OpenStreetMap; startet automatisch bei neuen Städten"],
    ["Orte prüfen / Orte in OSM suchen", "prüft Koordinaten neuer Orte gegen OpenStreetMap und Wikipedia"],
    ["Server bereitstellen / Server testen", "spielt den Cloudflare-Server mit den Schlüsseln aus den Secrets ein und prüft ihn"],
    ["Video-Aufnahmen, Video-Stimme, Werbevideo-Stimme", "nehmen das Erklär- und Werbevideo auf und vertonen es"],
  ])],
  ["Warum", "Claudes Arbeitsumgebung erreicht OpenStreetMap, Wikipedia und OpenAI nicht direkt. GitHub schon."],
  ["Kosten", "0 € (öffentliches Repo). OpenAI-Kosten der Stimme siehe Kosten-Dokument."],
  ["Öffnen", go("ghActions", "Actions: Abläufe starten und Protokolle")],
])}
${tool("Claude GitHub App", FREE, [
  ["In der App", "gibt Claude Zugriff auf genau dieses Repo, damit Claude Änderungen als Pull Request hochladen kann."],
  ["Kosten", "0 €, läuft über dein Claude-Abo. Die App selbst braucht Claude im Betrieb nicht."],
  ["Öffnen", go("ghApps", "Installierte GitHub-Apps (Zugriff ändern)")],
])}
${tool("Cloudflare Worker mit KV-Speicher (dein Server)", FREE, [
  ["Grundsätzlich", "Kleine Server-Programme, die weltweit nah am Nutzer laufen. KV ist ein einfacher Speicher dazu."],
  ["In der App", "Adresse stadtgaenger.pez66.workers.dev. Aufgaben: Google-Sterne holen (/places), Hotel suchen (/find), Live-Events (/events), Google-Maps-Kurzlinks auflösen (/resolve), gemeinsame Gesehen-Liste (/seen) und eigene Tipps (/tips) speichern, Monatsverbrauch zeigen (/health), Nutzung pro Link zählen (/hit, 1× pro Tag und Gerät) und die Tagesübersicht nur mit Code liefern (/stats). Er zählt jede bezahlte Abfrage und stoppt bei 900 (Google) bzw. 100 (Events) im Monat. Öffnen zwei Handys gleichzeitig dieselbe Stadt, wartet das zweite auf das Ergebnis des ersten und bezahlt nicht noch einmal."],
  ["Warum", "Eine Website kann keine Schlüssel geheim halten. Ohne Server könnte jeder deine Schlüssel kopieren und auf deine Kosten nutzen."],
  ["Vorteil", "kostenlos, schnell, Zwischenspeicher spart Abfragen."],
  ["Nachteil", "ein weiteres Konto; die Adresse ist öffentlich (darum die Grenzen)."],
  ["Kosten", "0 € im Gratis-Tarif."],
  ["Öffnen", gos(["cfWorkers", "Worker"], ["cfKv", "KV-Speicher"], ["srvHealth", "Server-Status"])],
])}
${tool("Google Places API (New)", PAY, [
  ["Grundsätzlich", "Die Daten hinter Google Maps zum Abfragen für Programme."],
  ["In der App", "Google-Sterne, Anzahl der Bewertungen, Preisniveau und Öffnungszeiten bei Lokalen; Suche nach Hotel oder eigenem Tour-Ziel."],
  ["Warum", "OpenStreetMap kennt die Lokale, hat aber keine Bewertungen."],
  ["Vorteil", "die besten Bewertungsdaten."],
  ["Nachteil", "kostenpflichtig über der Gratis-Menge; Testzeitraum endet am 28.02.2027."],
  ["Kosten", "0 € dank 900er-Grenze, Details im Kosten-Dokument."],
  ["Öffnen", gos(["gPlaces", "Places API"], ["gQuota", "Kontingente"], ["gKeys", "Schlüssel"], ["gBill", "Abrechnung"])],
])}
${tool("OpenAI", PAY, [
  ["Grundsätzlich", "Anbieter von KI-Modellen, abgerechnet nach Nutzung, bei dir mit Vorauszahlung."],
  ["In der App", "(1) <b>Live-Events</b> unter „Heute in …“: Auf Knopfdruck sucht gpt-6-luna im Netz nach Veranstaltungen. (2) <b>Stimme Shimmer</b>: gpt-realtime-2.1-mini spricht einmalig je Stadt alle Texte ein. (3) Stimme der Erklärvideos."],
  ["Warum", "Die Stimme klingt viel natürlicher als die iPhone-Stimme, und Events wären sonst nicht aktuell."],
  ["Vorteil", "Qualität."],
  ["Nachteil", "der einzige Dienst, der laufend etwas kostet; Modelle werden ab und zu abgeschaltet und müssen dann umgestellt werden."],
  ["Kosten", "realistisch 1 bis 4 € im Monat plus ca. 1,50 bis 2 € je neue Stadt; gedeckelt durch dein Guthaben."],
  ["Öffnen", gos(["oaUsage", "Verbrauch"], ["oaBill", "Guthaben"], ["oaLimits", "Limits"], ["oaKeys", "Schlüssel"])],
])}
${tool("OpenStreetMap (Karte, Overpass, Nominatim)", FREE, [
  ["Grundsätzlich", "Freie Weltkarte, von Freiwilligen gepflegt, ohne Konto."],
  ["In der App", "Kartenbilder, Lokale für „Pause machen“, Haltestellen und Linien (über den Abfragedienst <b>Overpass</b>), Suche nach neuen Städten und Adressen (über <b>Nominatim</b>)."],
  ["Vorteil", "kostenlos, weltweit, sehr detailliert."],
  ["Nachteil", "Overpass ist oft überlastet. Darum lädt eine GitHub-Automatik die ÖPNV-Daten vorbereiteter Städte vorab als Dateien."],
  ["Kosten", "0 €."],
])}
${tool("Wikipedia, Wikidata, Wikimedia Commons", FREE, [
  ["In der App", "Fotos der Sehenswürdigkeiten und Städte, Hintergrundtexte für unvorbereitete Städte. Der kleine Bildnachweis unter den Städtekacheln ist Pflicht der Bildlizenz."],
  ["Kosten", "0 €."],
])}
${tool("Open-Meteo", FREE, [
  ["In der App", "Wetterblock auf der Stadtseite und Wetter-Hinweise in der Tour (Hitze, Regen, Gewitter …). Ohne Schlüssel und Konto."],
  ["Kosten", "0 € (nicht-kommerzielle Nutzung)."],
])}
${tool("Kleinere Bausteine", FREE, [
  ["Leaflet", "Kartenprogramm in der Website, geladen von cdnjs (Cloudflare)."],
  ["Google Fonts", "Schriftarten der App."],
  ["Google Maps / Apple Karten", "Navigation per Link, ohne Schlüssel."],
  ["iPhone-Stimme", "Ersatz-Vorlesestimme des Browsers, wenn keine Aufnahme da ist."],
])}

<h3>Konten, die du für die App angelegt hast</h3>
${tbl(["Konto", "Wofür", "Kosten"], [
  [go("ghRepo", "GitHub"), "Code, Website, Automatik, Secrets", "0 €"],
  [go("cfWorkers", "Cloudflare"), "dein Server mit Speicher", "0 €"],
  [go("gPlaces", "Google Cloud"), "Google-Sterne und Hotelsuche", "0 € (Grenze 900)"],
  [go("oaUsage", "OpenAI"), "Live-Events und Stimme", "nach Nutzung, gedeckelt durch Guthaben"],
])}
<p class="note">Ohne Konto: OpenStreetMap, Wikipedia, Open-Meteo, Leaflet, Google-Maps-Links.</p>`;

  const icCost = `<svg class="ic" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><circle cx="17" cy="17" r="13"/><path d="M21.5 11.5a6 6 0 100 11"/><path d="M9.5 15.5h9M9.5 19h9"/></svg>`;
  const icTools = `<svg class="ic" viewBox="0 0 34 34" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"><rect x="4" y="5" width="11" height="9" rx="2"/><rect x="19" y="5" width="11" height="9" rx="2"/><rect x="11.5" y="21" width="11" height="9" rx="2"/><path d="M9.5 14v3.5h15V14M17 17.5V21"/></svg>`;
  const chev = `<svg class="chev" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5l7 7-7 7"/></svg>`;

  function renderDev(){
    const box = $("#devBody"); if (!box) return;
    if (!box.dataset.done){
      box.dataset.done = "1";
      box.innerHTML = `<div class="devhead"><h1>Technik</h1><p>Entwickler-Infos: was im Hintergrund passiert und was es kostet. Stand ${STAND}.</p></div>
${linkBox}
<div class="devlive" id="devWa"></div>
<div class="devlive" id="devLive"><h2>Verbrauch diesen Monat</h2><p class="note" style="margin:0">Wird geladen …</p></div>
<div class="devlive" id="devDays"><h2>Tag für Tag</h2><p class="note" style="margin:0">Wird geladen …</p></div>
<details class="doc" id="devCost"><summary>${icCost}<span><b>Kosten und Risiken</b><small>Was Geld kosten kann, Grenzen, Risiken, Schutz</small></span>${chev}</summary><div class="dbody">${docCost}</div></details>
<details class="doc" id="devTools"><summary>${icTools}<span><b>Tools und ihre Funktionen</b><small>Welche Dienste die App nutzt, wofür und warum</small></span>${chev}</summary><div class="dbody">${docTools}</div></details>
<p class="hint">Diese Seite siehst nur du über deinen eigenen Link. Sie ist aber nicht geheim: Der Text steht im öffentlichen Code. Darum stehen hier keine Zahlungsdaten, Schlüssel oder Kontostände.</p>`;
      // Nur ein Dokument offen, beim Öffnen an den Anfang scrollen
      const dl = $("#devLinks"); if (dl) dl.addEventListener("toggle", () => { try { localStorage.setItem("sg-devlinks", dl.open ? "1" : "0"); } catch(e){} });
      box.querySelectorAll("details.doc").forEach(d => d.addEventListener("toggle", () => {
        if (!d.open) return;
        box.querySelectorAll("details.doc").forEach(o => { if (o !== d) o.open = false; });
        requestAnimationFrame(() => d.scrollIntoView({behavior:"smooth", block:"start"}));
      }));
    }
    waLinks(); loadLive(); loadDays();
  }

  /* Pez, 2026-12-25: private Links, mit denen WhatsApp gleich den Chat mit Pez öffnet. Die Nummer wird nur hier im Browser
     in die Links gesetzt (hinter #, geht also an keinen Server) und nirgends gespeichert. */
  function waDigits(t){ let d = t.replace(/\(0\)/g, "").trim(); const plus = d.startsWith("+"); d = d.replace(/\D/g, "");
    if (!plus){ if (d.startsWith("00")) d = d.slice(2); else if (d.startsWith("0")) d = "49" + d.slice(1); }
    return /^[1-9]\d{7,14}$/.test(d) ? d : ""; }
  async function waLinks(){
    const el = $("#devWa"); if (!el || el.dataset.done) return; el.dataset.done = "1";
    el.innerHTML = `<h2>Private WhatsApp-Links</h2><p class="note" style="margin:0 0 8px">Mit diesen Links öffnet das Wunsch-Formular direkt den Chat mit dir. Deine Nummer steht dann im Link, darum nur an die jeweilige Person schicken. Sie wird hier nicht gespeichert und an keinen Server geschickt.</p>
      <input id="waNum" type="tel" inputmode="tel" autocomplete="tel" aria-label="Deine Handynummer" placeholder="Deine Handynummer, z. B. +49 …" style="width:100%;box-sizing:border-box;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--surface2);color:inherit;font:inherit;font-size:16px">
      <p class="note" id="waMsg" style="margin:6px 0 0"></p><div id="waOut"></div>`;
    const list = (await Promise.all((window.SG_FRIENDS || []).map(c => fetch("friends/" + c + ".json").then(r => r.ok ? r.json() : null).then(d => d && d.wish ? {c, n:d.name} : null).catch(() => null)))).filter(Boolean);
    const upd = () => { const v = $("#waNum").value, d = waDigits(v);
      $("#waMsg").textContent = d ? `Nummer im Link: +${d}. Bitte kurz prüfen.` : v.trim() ? "Die Nummer ist noch nicht vollständig." : "";
      $("#waOut").innerHTML = d ? list.map((x, i) => `<div style="display:flex;gap:8px;align-items:center;margin-top:8px"><b style="flex:1">${esc(x.n)}</b><button type="button" class="btn" data-wc="${i}" style="padding:8px 14px">Link kopieren</button></div>`).join("") : ""; };
    $("#waNum").oninput = upd; upd();
    $("#waOut").onclick = async e => { const q = e.target.closest("[data-wc]"); if (!q) return; const x = list[+q.dataset.wc], url = APP_URL + "?f=" + x.c + "#wa-" + waDigits($("#waNum").value);
      try { await navigator.clipboard.writeText(url); toast(`Link für ${x.n} kopiert`); } catch(err){ prompt(`Link für ${x.n}:`, url); } };
  }

  /* Pez, 2026-12-14: tagesweise sehen, wann bezahlte Abfragen liefen und wer die App nutzt.
     Daten vom Server (/stats) nur mit Code, weil dieser Link im öffentlichen Repo steht. Der Code bleibt nur auf diesem Gerät. */
  const KIND = {pl:"Google-Sterne", fd:"Hotelsuche", ev:"Event-Suche"};
  const dayLab = (m, d) => new Date(Date.UTC(+m.slice(0,4), +m.slice(5,7)-1, +d)).toLocaleDateString("de-DE", {weekday:"short", day:"numeric", month:"numeric", timeZone:"UTC"});
  const tm = t => new Date(t).toLocaleString("de-DE", {weekday:"short", day:"numeric", month:"numeric", hour:"2-digit", minute:"2-digit"});
  async function loadDays(){
    const el = $("#devDays"); if (!el) return;
    const key = store.get("statsKey", "");
    const ask = msg => { el.innerHTML = `<h2>Tag für Tag</h2><p class="note" style="margin:0 0 8px">${msg}</p>
      <div style="display:flex;gap:8px"><input id="devKey" type="password" autocomplete="off" placeholder="Code" style="flex:1;min-width:0;padding:8px 10px;border:1px solid var(--line);border-radius:10px;background:var(--surface2);color:inherit;font:inherit">
      <button id="devKeyGo" type="button" class="btn" style="padding:8px 14px">Anzeigen</button></div>`;
      $("#devKeyGo").onclick = () => { const v = $("#devKey").value.trim(); if (!v) return; store.set("statsKey", v); loadDays(); }; };
    if (!key) return ask("Tageswerte und Nutzung zeigt der Server nur mit deinem Code. Einmal eingeben, er bleibt nur auf diesem Gerät gespeichert.");
    const j = await apiGet("/stats", {method:"POST", headers:{"Content-Type":"application/json"}, body:JSON.stringify({key})});
    if (!j || j.error === "net" || j.error === "server"){ el.innerHTML = `<h2>Tag für Tag</h2><p class="note" style="margin:0">Server gerade nicht erreichbar.</p>`; return; }
    if (j.error){ store.set("statsKey", ""); return ask("Der Code passt nicht. Bitte noch einmal eingeben."); }
    const rows = [], lastC = [], lastU = [], old = [];
    for (const [m, v] of Object.entries(j.months || {})){
      const c = v.cost || {}, u = v.use || {}, days = new Set([...Object.keys(c.d || {}), ...Object.keys(u.d || {})]);
      for (const d of days){ const cd = c.d?.[d] || {}, ud = u.d?.[d] || {};
        rows.push({s:m + "-" + d, lab:dayLab(m, d), pl:cd.pl||0, fd:cd.fd||0, ev:cd.ev||0, use:ud}); }
      lastC.push(...(c.last || [])); lastU.push(...(u.last || []));
      if (c.old && (c.old.places || c.old.events)) old.push(`${new Date(m + "-15").toLocaleDateString("de-DE", {month:"long"})}: ${c.old.places} Google, ${c.old.events} Events vor dem 14.12. ohne Tagesangabe`);
    }
    rows.sort((a, b) => b.s.localeCompare(a.s)); lastC.sort((a, b) => b.t - a.t); lastU.sort((a, b) => b.t - a.t);
    const n0 = v => v ? v : `<span style="color:var(--muted)">–</span>`;
    const useTxt = o => Object.entries(o).sort((a, b) => b[1] - a[1]).map(([w, n]) => `${esc(w)} ${n}`).join("<br>") || n0(0);
    el.innerHTML = `<h2>Tag für Tag</h2>
      ${rows.length ? `<div class="tbl"><table><tr><th>Tag</th><th>Google</th><th>Hotel</th><th>Events</th><th>Geöffnet</th></tr>
      ${rows.slice(0, 40).map(r => `<tr><td style="white-space:nowrap">${r.lab}</td><td>${n0(r.pl)}</td><td>${n0(r.fd)}</td><td>${r.ev ? `${r.ev}<br><small class="note" style="white-space:nowrap">${(r.ev*0.07).toLocaleString("de-DE",{minimumFractionDigits:2,maximumFractionDigits:2})}–${eur(r.ev*0.15)}</small>` : n0(0)}</td><td>${useTxt(r.use)}</td></tr>`).join("")}</table></div>`
      : `<p class="note" style="margin:0">Noch keine Daten. Gezählt wird seit dem 14.12.2026.</p>`}
      <p class="note" style="margin:4px 0 0">Google und Hotel kosten bis zur Grenze nichts. „Geöffnet“ zählt je Gerät höchstens einmal am Tag. Tage nach Weltzeit (UTC, bei uns bis 1 Uhr nachts noch der Vortag).${old.length ? " " + old.join(". ") + "." : ""}</p>
      <details style="margin-top:10px"><summary style="cursor:pointer;font-weight:600">Letzte bezahlte Abfragen (${lastC.length})</summary>
        <div class="tbl"><table><tr><th>Wann</th><th>Was</th><th>Wer</th><th>Stadt</th></tr>
        ${lastC.slice(0, 80).map(e => `<tr><td style="white-space:nowrap">${tm(e.t)}</td><td>${KIND[e.k] || esc(e.k)}${e.n > 1 ? ` ×${e.n}` : ""}</td><td>${esc(e.w || "–")}</td><td>${esc(e.c || "")}</td></tr>`).join("") || `<tr><td colspan="4">Noch keine</td></tr>`}</table></div></details>
      <details style="margin-top:6px"><summary style="cursor:pointer;font-weight:600">Letzte Öffnungen der App (${lastU.length})</summary>
        <div class="tbl"><table><tr><th>Wann</th><th>Link</th></tr>
        ${lastU.slice(0, 80).map(e => `<tr><td style="white-space:nowrap">${tm(e.t)}</td><td>${esc(e.w)}</td></tr>`).join("") || `<tr><td colspan="2">Noch keine</td></tr>`}</table></div></details>
      <p class="note" style="margin:8px 0 0">Gespeichert werden nur Zeit, Art, Link-Name und bei Events die Stadt. Keine IP-Adressen, keine Standorte. <a href="#" id="devKeyOff" style="color:var(--teal)">Code auf diesem Gerät vergessen</a></p>`;
    $("#devKeyOff").onclick = e => { e.preventDefault(); store.set("statsKey", ""); loadDays(); };
  }

  async function loadLive(){
    const el = $("#devLive"); if (!el) return;
    const h = await apiGet("/health");
    if (!h || h.error){ el.innerHTML = `<h2>Verbrauch diesen Monat</h2><p class="note" style="margin:0">Server gerade nicht erreichbar. Ohne Server entstehen auch keine Kosten.</p>`; return; }
    const m = (label, used, lim, note) => { const p = lim ? Math.min(100, Math.round(used / lim * 100)) : 0;
      return `<div class="meter"><div class="lab"><span>${label}</span><b>${used} von ${lim}</b></div><div class="bar"><i class="${p >= 90 ? "hi" : p >= 60 ? "mid" : ""}" style="width:${p}%"></i></div><small class="note">${note}</small></div>`; };
    const [y, mo] = String(h.month || "").split("-"), mon = y ? new Date(+y, +mo - 1, 1).toLocaleDateString("de-DE", {month:"long", year:"numeric"}) : "";
    el.innerHTML = `<h2>Verbrauch ${mon || "diesen Monat"}</h2>
      ${m("Google-Abfragen", h.used?.places ?? 0, h.limits?.places ?? 900, "Gratis bis 1.000 je Abfrageart, darum 0 €")}
      ${m("Live-Event-Suchen", h.used?.events ?? 0, h.limits?.events ?? 100, `ca. 7 bis 15 Cent je Suche (Einschätzung), bisher grob ${eur((h.used?.events ?? 0) * 0.07)} bis ${eur((h.used?.events ?? 0) * 0.15)}`)}
      <p class="note" style="margin:6px 0 0">Live von deinem Server. Die Zähler beginnen jeden Monat bei 0. ${h.places ? "" : "Google-Schlüssel fehlt im Server. "}${h.events ? "" : "OpenAI-Schlüssel fehlt im Server."}</p>`;
  }
  const eur = v => v.toLocaleString("de-DE", {style:"currency", currency:"USD", maximumFractionDigits:2});

  // Tab und Seite anlegen (versteckt, bis das Freundes-JSON "dev": true meldet)
  const nav = $("nav.tabs .in");
  const b = document.createElement("button"); b.dataset.v = "dev"; b.type = "button"; b.hidden = true;
  b.innerHTML = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M8 7l-5 5 5 5M16 7l5 5-5 5M13.5 5l-3 14"/></svg>Technik`;
  nav.appendChild(b);
  const sec = document.createElement("section"); sec.className = "view"; sec.id = "v-dev";
  sec.innerHTML = `<div class="wrap" id="devBody"></div>`; $("main").appendChild(sec);

  // Auch ohne gewählte Stadt erreichbar (show() würde sonst zur Städteliste springen)
  function openDev(){
    S.pickMode = false;
    if (S.chosen){ show("dev"); return; }
    S.view = "dev"; document.body.classList.remove("home");
    document.querySelectorAll(".view").forEach(x => x.classList.toggle("on", x.id === "v-dev"));
    document.querySelectorAll("nav.tabs button").forEach(x => x.classList.toggle("on", x === b));
    hidePause(); closeDetail(); $("#citySheet").hidden = true; scrollTop0();
    renderDev(); navPush();
  }
  b.onclick = openDev;
  const baseShow = show;
  show = function(v){ const r = baseShow.apply(this, arguments); if (v === "dev") renderDev(); return r; };

  function devSync(){ const on = !!S.friend?.dev; b.hidden = !on; nav.classList.toggle("dev", on); }
  const baseAF = applyFriend;
  applyFriend = function(){ const r = baseAF.apply(this, arguments); devSync(); return r; };
  devSync();
}
