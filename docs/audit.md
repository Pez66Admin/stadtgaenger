# Stadtgänger – Usability- und Struktur-Audit

Stand: 14.12.2026 · geprüfter Commit: `343fca0` · Erstellt von Claude (Experten-Review, keine Nutzertests)

## 1. Methode und Grenzen

**Vorgehen**
- Die App lief lokal mit Playwright, emuliert als iPhone 13 (390 × 664 px) in Hell- und Dunkelmodus, mit simuliertem Standort in München.
- Jede Hauptaufgabe (Abschnitt 2) wurde Schritt für Schritt durchgeklickt.
- Bewertet wurde nach den 10 Heuristiken von Nielsen ([NN/g](https://www.nngroup.com/articles/ten-usability-heuristics/)).
- Barrierefreiheit wurde mit axe-core nach WCAG 2 A/AA auf 4 Ansichten automatisch geprüft ([axe-core](https://github.com/dequelabs/axe-core)).
- Die Ladezeit wurde bei gedrosseltem Netz gemessen: 1,6 Mbit/s, 150 ms Latenz, 4-fach gedrosselte CPU.
- Durchgesehen wurden `quelle/`, `worker/src/index.js`, `build.py` und die Workflows.

**Grenzen (bitte beim Lesen beachten)**
- **Fehlende Inhalte bei der Messung:** Kartenkacheln, Wikipedia-Fotos, Webfonts und der eigene Server waren in der Testumgebung gesperrt. Karten erscheinen auf den Screenshots grau, Fotos als Platzhalter. Ob die Karte gut lesbar ist und wie Bilder wirken, ist darum **nicht geprüft**.
- **Nicht unabhängig:** Claude hat die App gebaut und bewertet sie jetzt selbst. Echte Nutzertests (Abschnitt 6) sind nicht ersetzt.
- **Server:** Der live laufende Server wurde nicht angefragt. Die Aussagen zum Worker stammen nur aus dem Code.
- **Nur emuliert:** Getestet wurde ein emuliertes iPhone, keine echten Geräte. Vorlesen und Audio wurden nicht abgespielt.

**Schweregrad** nach Nielsen ([NN/g](https://www.nngroup.com/articles/how-to-rate-the-severity-of-usability-problems/)): 1 = kosmetisch, 2 = gering, 3 = groß, 4 = kritisch. **Aufwand:** S = unter 1 Std., M = halber Tag, L = mehr als 1 Tag.

## 2. Hauptaufgaben (abgeleitet, Annahme)

Die Aufgaben wurden aus dem README, der Startseite und den Tabs abgeleitet. Mit dir abgestimmt sind sie nicht.

| # | Aufgabe | Weg heute | Bewertung |
|---|---|---|---|
| A1 | App öffnen und in der zuletzt genutzten Stadt weitermachen | Start → Stadt-Kachel antippen | 1 Tipp zu viel bei jedem Start (B3) |
| A2 | Herausfinden, was sich in der Nähe lohnt | Entdecken-Tab → scrollen | Erster Ort erst unterhalb des ersten Bildschirms (B5) |
| A3 | Infos und Führung zu einem Ort hören | Ort antippen → „Führung anhören“ | Gut: 2 Tipps, klare Aktionen |
| A4 | Tour für die verfügbare Zeit planen | Tour-Tab → Zeit/Start/Ende → „Tour vorschlagen“ | Funktioniert, ignoriert aber Uhrzeit und Öffnungszeiten (B1) |
| A5 | Tour gehen (Stopp für Stopp, Navigation) | „Tour starten“ → Stopp-Ansicht → Navi | Gut: Stepper, Fortschritt, Google-Maps-Übergabe |
| A6 | Unterwegs ohne oder mit schlechtem Netz nutzen | – | Nicht unterstützt (B2) |
| A7 | Essen/Pause finden | Stadt → „Hunger oder Durst?“ / Pause-Knopf | Vorhanden, an 4 Stellen erreichbar |

## 3. Was gut ist

- **Klares Kernmodell:** Die drei Bereiche Stadt, Entdecken und Tour passen zu den Hauptaufgaben.
- **Starke Ortsansicht:** „Kurz gesagt“, dann Vorlesen und Führung, die Führung nach Standort gegliedert („Vor dem Gebäude“, „In den Sälen“), Quellen mit Prüfdatum. Das ist besser als bei vielen kommerziellen Guides.
- **Durchdachte Tour-Ansicht:** Ankunftszeiten, Fortschritt „0/7 besucht“, „Ab hier neu planen“, „Anderer Vorschlag“, Übergabe an Google Maps und ein Fortsetzen-Hinweis auf der Startseite.
- **Dunkelmodus:** In den geprüften Ansichten sauber umgesetzt.
- **Zurück-Taste:** Die Browser-Zurück-Taste schließt die Ortsansicht (geprüft).
- **Datenqualität:** Prüf-Workflows für Koordinaten (`tools/check-city.mjs`) und Quellen pro Ort.

## 4. Befunde

### Nutzung

**B1 – Die Tourplanung beachtet weder Tageszeit noch Öffnungszeiten** · Schwere 3 · Aufwand M–L
Getestet am 14.12. um 20:15 Uhr in München. Vorgeschlagen wurde eine Tour von 20:15 bis 23:09 Uhr mit Frauenkirche (21:01), Asamkirche (22:19) und Eisbachwelle (22:54). Ob Kirchen um diese Zeit offen sind, prüft die App nicht.

Im Code hat nur die Essenssuche Öffnungszeiten (`openNow` in `web-extra.js`). Sehenswürdigkeiten haben Öffnungszeiten nur als Fließtext, zum Beispiel „Tipp: Montags geschlossen“, aber kein auswertbares Feld.

*Vorschlag:*
1. Sofort (S): Ab etwa 18 Uhr einen Hinweis zeigen und Innenräume (Kirchen, Museen) abwerten oder als „vermutlich geschlossen“ kennzeichnen. Außenorte und Aussichtspunkte bevorzugen.
2. Danach (L): Ein Feld `oh` im OSM-Format für Orte mit Eintritt einführen. Das Format liest `openNow()` schon. Der Planer überspringt dann Orte, die zur Ankunftszeit geschlossen sind.

**B2 – Kein Offline-Betrieb, kein Service Worker** · Schwere 3 · Aufwand M
`index.html` enthält keinen Service Worker. Bei schlechtem Netz lädt die App nicht oder nur teilweise. Audio-Führungen (953 MP3-Dateien) werden erst beim Antippen geladen.

Für einen Reiseführer ist das zentral: Unterwegs im Ausland fehlt oft Roaming, in Kirchen und Museen oft der Empfang.

*Vorschlag:* Einen Service Worker einbauen ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Service_Worker_API)).
- Die App-Hülle und Leaflet werden zwischengespeichert.
- Pro Stadt gibt es den Knopf „Für offline speichern“. Er lädt die Audios der Stadt und die Kartenkacheln der Altstadt.
- Das erledigt nebenbei auch B4.

**B3 – Bei jedem Start erscheint die Städteauswahl, die zuletzt genutzte Stadt wird nicht geöffnet** · Schwere 2 · Aufwand S
`boot()` lädt zwar `lastCity`, ruft aber immer `show("cities")` mit `S.chosen = false` auf (`quelle/stadtgaenger.html`, Zeile 1946 ff.). Bis eine Stadt gewählt ist, sind „Entdecken“ und „Tour“ ausgegraut. Ein Tipp darauf zeigt nur „Bitte zuerst eine Stadt wählen“.

*Vorschlag:* Wurde die zuletzt genutzte Stadt in den letzten 3 Tagen geöffnet, startet die App direkt dort. Die Städteauswahl bleibt über einen Knopf in der Kopfzeile erreichbar.

**B4 – Die Ladezeit im Mobilnetz ist hoch** · Schwere 2 · Aufwand M
- Bei 1,6 Mbit/s und gedrosselter CPU dauert es 7,2 s bis DOMContentLoaded.
- Bei jedem Start wird die ganze `index.html` neu geladen: 1,29 MB HTML (`no-cache`).
- Davon sind etwa 550 KB Stadtdaten aller 7 Städte (MU 94 KB, SB 78 KB, IB 69 KB …), gebraucht wird aber nur eine.
- Dazu kommen Leaflet als blockierendes Skript vom CDN und `document.write`. Von `document.write` rät MDN ausdrücklich ab ([MDN](https://developer.mozilla.org/en-US/docs/Web/API/Document/write)).

*Vorschlag:*
- Stadtdaten in eigene Dateien auslagern und erst bei der Stadtwahl laden, zum Beispiel `data/mu.js`.
- Leaflet mit `defer` laden oder selbst hosten.
- Den Rest übernimmt der Service Worker aus B2.

**B5 – „Entdecken“ zeigt auf dem ersten Bildschirm keinen einzigen Ort** · Schwere 2 · Aufwand S
Bei 664 px Höhe beginnt der erste Listeneintrag bei 669 px. Davor liegen 3 Schalter mit je einem Zahnrad, „Geheimtipps“, eine Farblegende, die Suche, ein Zähler, „Karte groß“, „Karte ausblenden“ und die Karte. Siehe `docs/audit/entdecken.jpg`.

*Vorschlag:*
- Die Karte standardmäßig kleiner zeigen (etwa 180 px) oder einen Umschalter Liste/Karte anbieten.
- Filter und Zahnräder in eine Zeile mit Filter-Chips bzw. ein Sheet „Filter“ verlegen.
- Ziel: Auf dem ersten Bildschirm sind mindestens 2 Orte sichtbar.

**B6 – Uneinheitliche Begriffe bei der Navigation** · Schwere 2 · Aufwand S
- Der Knopf „Startseite“ oben rechts führt zur Städteauswahl.
- Der Tab „Stadt“ führt zur Startseite der Stadt.
- Auf der Städteauswahl heißt der Tab trotzdem „Stadt“ und ist markiert.

*Vorschlag:* Den Knopf „Startseite“ in „Stadt wechseln“ umbenennen, mit dem aktuellen Stadtnamen als Kontext.

**B7 – Leere vierte Spalte in der Tab-Leiste** · Schwere 1 · Aufwand S
`nav.tabs .in` ist auf 4 Spalten festgelegt (`repeat(4,1fr)`). `ohnekarte.js` entfernt aber den Tab „Karte“, sodass rechts eine leere Lücke bleibt (alle Screenshots). Für den Technik-Tab gibt es schon eine flexible Lösung (`grid-auto-flow:column`).

*Vorschlag:* Diese Lösung für alle übernehmen.

**B8 – Suchbeispiel aus Penang in allen Städten** · Schwere 1 · Aufwand S
Das Suchfeld zeigt auch in München „Suchen, z. B. Tempel, Laksa, Fort“ (`web-extra.js:793`, `stadtgaenger.html:342`).

*Vorschlag:* Je Stadt ein Feld `searchHint`, sonst neutral: „Ort, Kategorie oder Stichwort“.

**B9 – Doppelte Zählung der Stopps** · Schwere 1 · Aufwand S
Die Karte und die Liste beschriften mit Buchstaben (A = Start, B = Stopp 1). Gleichzeitig steht „Stopp 1“ und in der Ortsansicht „Stopp B · 1 von 7“.

*Vorschlag:* Nur ein System verwenden, zum Beispiel Zahlen 1–7 und Start bzw. Ziel als Symbol.

**B10 – Start und Ende als Klappliste mit 46 Einträgen** · Schwere 2 · Aufwand M
„Start“ und „Ende der Tour“ sind `<select>`-Listen mit „Bei: …“ für alle 46 Orte. Dazu kommen 2 Knöpfe und ein aufklappbarer Hilfetext zum Einfügen von Koordinaten.

*Vorschlag:* Standard ist „Mein Standort“, Alternativen in einem Sheet: Suche, Karte, zuletzt verwendet, Hotel. Die Koordinaten-Hilfe erst anzeigen, wenn der Standort wirklich verweigert wurde.

**B11 – Die Ortsansicht ist oben voll** · Schwere 1 · Aufwand S
Die obere Leiste hat 4 Aktionen (Zurück, „Muss dabei“, ♡, Pause), darunter die Stimmenwahl mit „Probe“ und einen aufklappbaren Bereich zur Gerätestimme.

*Vorschlag:* Die Stimmen-Einstellungen in eine globale Einstellung verlegen. In der Ortsansicht bleiben nur „Vorlesen“ und „Führung anhören“.

**B12 – Texte für Endnutzer verweisen auf Claude bzw. den Entwickler** · Schwere 1 · Aufwand S
Auf der Startseite steht „Wünschst du dir eine Stadt in voller Qualität? Sag Claude Bescheid …“. Fremde Nutzer können damit nichts anfangen.

*Vorschlag:* Für Gäste ausblenden oder durch den bestehenden WhatsApp-Wunsch ersetzen.

### Barrierefreiheit (axe-core, WCAG 2 AA)

**B13 – Zu wenig Kontrast** · Schwere 2 · Aufwand S
- Das „Geheimtipp“-Etikett hat 2,22 : 1 (#d99a12 auf #f2f5f1, 10,9 px Schrift), 15 Treffer.
- Inaktive Tabs auf der Städteauswahl haben 1,75 : 1.
- „Werbevideo ansehen“ hat 3,57 : 1.
- Gefordert sind 4,5 : 1 ([W3C](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)).

*Vorschlag:* Für Text eine dunklere Variante des Safran-Tons verwenden und bei inaktiven Tabs das Grau anheben.

**B14 – Kartenmarker ohne Namen für Screenreader** · Schwere 2 · Aufwand S
47 Leaflet-Marker mit `role="button"` haben keinen zugänglichen Namen.

*Vorschlag:* Beim Erzeugen den Ortsnamen mitgeben (`title`/`alt`) oder `keyboard:false`, weil die Liste dieselben Orte enthält.

**B15 – Bedienelemente in `<summary>` verschachtelt** · Schwere 1 · Aufwand S
Bei „Über München“ liegt in 7 aufklappbaren `<summary>` ein ▶-Knopf.

*Vorschlag:* Den Knopf neben die Überschrift setzen, nicht in sie hinein.

### Sicherheit und Betrieb

**B16 – Fremde können in gemeinsame Listen der Freundesgruppe schreiben** · Schwere 3 · Aufwand M
`/seen/<gruppe>` und `/tips/<gruppe>` nehmen POST-Anfragen ohne Anmeldung an (`worker/src/index.js`, Zeilen 208–240). Die Gruppenkennung steht öffentlich in `friends/*.json`.

Die Prüfung der Herkunft (CORS, `ALLOWED`) wirkt nur im Browser. Andere Programme können frei schreiben ([MDN zu CORS](https://developer.mozilla.org/en-US/docs/Web/HTTP/CORS)). Wer das Repo kennt, kann also Tipps einschleusen, die bei deinen Freunden in der App erscheinen. Gleiches gilt für `/places` und `/events`: Die Monatsgrenzen schützen vor Kosten, Fremde können das Kontingent aber aufbrauchen.

*Vorschlag:*
- Ein geheimes Token pro Gruppe, das nur im persönlichen Link steht (`?f=…&k=…`). Im Worker liegt nur dessen Hash, so wie bei `/stats`.
- Zusätzlich ein einfaches Limit pro Anfrage, zum Beispiel über Cloudflare Rate Limiting.

**B17 – Interne Dateien sind öffentlich mitveröffentlicht** · Schwere 1 · Aufwand S
`vorschau/` (11 MB Entwurfsbilder), `quelle/check-*.json` und die Freundesprofile liegen auf der Website. Das ist laut Kommentar in `entwickler.js` bewusst so. Es kostet aber Speicherplatz und zeigt Interna.

*Vorschlag:* Nur `index.html`, Icons, Manifest, `audio/`, `video/` und `oe/` veröffentlichen. Das geht über einen Pages-Workflow mit einem eigenen Ordner zum Veröffentlichen.

### Aufbau und Wartbarkeit

**B18 – Build über Textersetzung ist fragil** · Schwere 2 (für dich als Entwickler) · Aufwand M
`build.py` hängt etwa 20 Dateien per `replace()` an festen Textstellen ein, zum Beispiel `'/* ---------- Boot ---------- */'`. Ändert sich eine solche Zeile, fehlt die Funktion ohne Fehlermeldung. Nur eine Stelle ist mit `assert` geschützt.

*Vorschlag:* Jede Ersetzung mit `assert` absichern. Mittelfristig die Dateiliste in einer Manifest-Liste führen statt in einer langen Verkettung.

**B19 – Penang liegt anders als alle anderen Städte** · Schwere 1 · Aufwand M
George Town (GT, GT_LONG, GT_SECT …) und Malakka (MK) stehen direkt in `stadtgaenger.html`. Die übrigen Städte liegen in `quelle/cities/*.js`. GT ist außerdem die Rückfallstadt in `boot()`.

*Vorschlag:* Beide nach `cities/` verschieben. Das ist die Voraussetzung, um Stadtdaten getrennt zu laden (B4).

**B20 – Keine automatischen Oberflächentests** · Schwere 2 · Aufwand M
12 Workflows prüfen Daten, Audio und Server, aber keiner prüft, ob die App startet und die Hauptaufgaben funktionieren.

*Vorschlag:* Einen Playwright-Smoketest als Workflow einrichten. Er öffnet jede Stadt, die Liste, einen Ort und plant eine Tour, und er schlägt fehl bei JavaScript-Fehlern. Die Skripte aus diesem Audit sind die Grundlage dafür.

**B21 – Repo-Größe** · Schwere 1 · Aufwand M
`audio/` hat 193 MB in Git. Jede neue Stadt vergrößert die Historie dauerhaft.

*Einschätzung:* Bis etwa 1 GB ist das bei GitHub Pages unproblematisch. Bei weiterem Wachstum sollte das Audio zu Cloudflare R2 oder zu Releases wandern.

## 5. Priorisierung (Nutzen × Aufwand)

**Paket 1 – schnell erledigt (je S, zusammen etwa 1 Tag):** B3, B6, B7, B8, B9, B12, B13, B14, B15, B1 Stufe 1 (Abendhinweis)

**Paket 2 – großer Nutzen (M):** B2 Offline mit B4 Ladezeit (gemeinsam umsetzen), B5 Entdecken-Layout, B16 Server-Absicherung, B20 Smoketest

**Paket 3 – strukturell (M–L):** B1 Stufe 2 (Öffnungszeiten-Daten), B10 Start-/Ziel-Auswahl, B18/B19 Build und Datenstruktur, B11, B17, B21

Empfohlene Reihenfolge: zuerst **B20** (der Smoketest sichert alle weiteren Änderungen ab), dann Paket 1, dann B16, dann B2/B4.

## 6. Echter Nutzertest (empfohlen, ergänzt dieses Audit)

Nach Nielsen deckt schon ein Test mit 5 Personen den Großteil der Probleme auf ([NN/g](https://www.nngroup.com/articles/why-you-only-need-to-test-with-5-users/)).

**Ablauf:**
- 3–5 Personen, je 20 Minuten, mit dem eigenen Handy.
- Lautes Denken, du schaust nur zu und hilfst nicht.

**Aufgaben:**
1. „Du bist gerade in München angekommen und hast 2 Stunden. Plane einen Rundgang.“
2. „Was ist die Geschichte der Frauenkirche? Hör sie dir an.“
3. „Du hast Hunger. Finde etwas in der Nähe.“
4. „Mach morgen dort weiter, wo du aufgehört hast.“

**Notieren:** wo die Person zögert, falsch tippt oder fragt. Dazu die Zeit pro Aufgabe.

## 7. Anhang

**Screenshots (iPhone 13, hell):**
- `docs/audit/stadt.jpg`: Startseite der Stadt
- `docs/audit/entdecken.jpg`: Entdecken, siehe B5 und B7
- `docs/audit/ort.jpg`: Ortsansicht
- `docs/audit/tour.jpg`: Tourvorschlag 20:15–23:09 Uhr, siehe B1

**Messwerte:**
- `index.html` 1.316.517 Bytes, 1.725 DOM-Knoten auf der Startseite.
- Gedrosselte Ladezeit 7,2 s (DOMContentLoaded).
- Barrierefreiheit (axe): keine kritischen Verstöße, 3 schwerwiegende Regeln verletzt (Kontrast, Markernamen, verschachtelte Bedienelemente).

## 8. Umsetzungsstand

| Befund | Stand (15.12.2026) |
|---|---|
| B20 Smoketest | Erledigt: `tests/smoke.cjs` und Workflow „App testen“ (`.github/workflows/smoke.yml`). Der Test spielt in allen fertigen Städten Stadt, Entdecken, Ort, Tour planen und Tour starten durch. Er schlägt fehl bei JavaScript-Fehlern und wenn `index.html` nicht aus `quelle/` gebaut ist. |
| B1 Stufe 1 | Erledigt: Bei Ankunft vor 9 oder ab 18 Uhr zeigt die Tour einen Hinweis und markiert Kirchen und Museen als „vermutlich geschlossen“. Stufe 2 (Öffnungszeiten als Daten) ist offen. |
| B3 | Zurückgenommen am 30.12.2026 auf Wunsch von Pez: Die App startet immer auf der Startseite mit allen Städten. Geteilte Links öffnen weiter direkt ihre Tour. |
| B6 | Erledigt: Der Knopf heißt „Alle Städte“. |
| B7 | Erledigt: Die Tab-Leiste verteilt die Spalten automatisch, ohne Lücke. |
| B8 | Erledigt: Neutrales Suchbeispiel. Eine Stadt kann mit `searchHint` eigene Beispiele setzen (George Town tut das). |
| B9 | Bewusst nicht geändert: Die Buchstaben A, B, C entsprechen der Beschriftung in Google Maps, wenn die Route dorthin übergeben wird. Eine Umstellung auf Zahlen würde dort einen neuen Widerspruch erzeugen. |
| B12 | Erledigt: Neutraler Hinweis. Wer über den persönlichen Link die Reisewunsch-Box hat, sieht keinen Hinweis. |
| B13 | Erledigt: Etikett „Geheimtipp“ in Dunkelgold (5,1 : 1), Videolink ohne Transparenz. Ausgegraute Tabs sind als deaktiviert gekennzeichnet. |
| B14 | Erledigt: Kartenmarker tragen den Ortsnamen. |
| B15 | Erledigt: Der Anhören-Knopf liegt neben dem aufklappbaren Titel, nicht darin. |
| Nachprüfung | axe-core auf Start, Stadt und Entdecken: 0 Verstöße. Smoketest: 7 Städte, 0 JavaScript-Fehler. |
| B5 | Erledigt in drei Schritten (diese Zeile, „B5 (Rest)“ und „B5 (Filterzeile)“). Schritt 1: Die Karte passt sich der Bildschirmhöhe an (150 bis 220 px statt bis 320 px), und Zähler, Knöpfe und Gesehen-Hinweis stehen jeweils in einer Zeile. Gemessen beginnt der erste Ort jetzt bei 491 statt 669 px: auf dem iPhone 13 ist ein Ort ganz zu sehen, auf dem Pixel 7 zwei. Auf dem kleinen iPhone SE noch keiner, dafür bräuchte es den Umschalter Liste/Karte. Neu aufgefallen: Ist der Standort verweigert, verdeckt der Hinweis „Standort nicht freigegeben“ einen Großteil der kleineren Karte (behoben, siehe „Standort-Hinweis“). |
| B16 | Erledigt und aktiv: Der Server verlangt pro Gruppe einen Code (`GROUP_KEYS` in `worker/wrangler.toml`, nur der SHA-256-Wert steht im Repo). Für die Freundesgruppe ist ein Code gesetzt. Die App fragt beim ersten Schreiben einmal danach, oder er kommt per Link `?k=…`. Lesen bleibt offen, Gruppen ohne Eintrag bleiben offen. Live geprüft am 16.12.2026: Schreiben ohne Code und mit falschem Code wird abgelehnt (`{"error":"key"}`). |
| B2 | Erledigt: Service Worker (`sw.js`). Die App startet ohne Netz. Pro fertiger Stadt gibt es „Offline nutzen“ mit dem Knopf „Führungen speichern“ (20 bis 39 MB je Stadt), danach spielen die Führungen ohne Netz. Kartenausschnitte sind offline nur verfügbar, wenn sie schon einmal angesehen wurden, denn die Nutzungsregeln von OpenStreetMap verbieten Vorab-Downloads ([OSMF](https://operations.osmfoundation.org/policies/tiles/)). Getestet in Chromium: speichern, Netz trennen, neu laden, Führung abspielen. Auf einem echten iPhone geprüft am 20.12.2026 (Checkliste `docs/test-iphone.md`, alle 10 Schritte erfolgreich). |
| B4 | Erledigt (zusammen mit „B4 (Stadtdaten)“ unten): Ist das Netz langsam, wartet der Service Worker höchstens 2,5 s und startet dann die gespeicherte Fassung. Bei einem Server mit 7 s Antwortzeit startete die App nach 2,6 s. Bei gutem Netz bleibt die Ladegröße gleich. |
| Neu: Gemeinsam unterwegs | Jedes Häkchen merkt sich, für wen es gilt. Der Schalter „👥 Gemeinsam unterwegs“ (in Entdecken und in der Ortsansicht) legt fest, ob ein neues Häkchen für alle in der Gruppe gilt oder nur für einen selbst. Orte, die nur jemand anderes gesehen hat, zeigen „Marion war hier“ bzw. „Pez war hier“ und bleiben in der eigenen Tour. Wer einen Haken entfernt, entfernt ihn für alle. Bestehende Häkchen gelten als gemeinsam. Getestet mit zwei Browsern gegen einen nachgebauten Server. |
| B11 | Erledigt: In der Ortsansicht stehen nur noch „Vorlesen“ und „Führung anhören“. Tempo, natürliche Stimme mit Probe und Gerätestimme liegen im eingeklappten Bereich „Stimme und Tempo“. Die Einstellungen gelten weiter für alle Orte. Die obere Leiste mit 4 Aktionen bleibt unverändert. |
| Standort-Hinweis | Erledigt: Ist der Standort nicht freigegeben, zeigt die Karte nur noch eine Zeile „📍 Standort nicht freigegeben“ mit „Hilfe“ und ✕. Nach ✕ bleibt der Hinweis weg, bis sich der Standort-Status ändert. |
| Nachtrag: Leiste rutscht hoch | Auf dem iPhone verrutschte die untere Leiste beim Scrollen. Ursache ist ein bekannter Fehler in Safari unter iOS 26 ([WebKit 297779](https://bugs.webkit.org/show_bug.cgi?id=297779)). Ein erster Versuch, die Leiste per Skript nachzuschieben, übersteuerte auf dem iPhone. Jetzt scrollt nicht mehr das Dokument, sondern `body`, wie im [Apple-Forum](https://developer.apple.com/forums/thread/800125) als Abhilfe beschrieben; das Dokument bleibt immer oben. `quelle/iosfix.js` setzt es nach dem Schließen der Tastatur und nach jeder Berührung zurück; `overscroll-behavior` verhindert, dass beim Ziehen am Rand (etwa auf dem Suchfeld) der ganze Bildschirm federt. In Chromium geprüft, auf dem iPhone noch zu prüfen. |
| B1 Stufe 2 (München) | Für 20 Münchner Orte (Museen, Kirchen, Türme, Residenz, Nymphenburg, Lokale) sind Öffnungszeiten hinterlegt (`quelle/oeffnungszeiten.js`), mit Quelle und Stand, auch saisonale Zeiten. Der Tourplaner nimmt Orte, die bei der Ankunft zu haben, nicht mehr auf, und plant sie zu einer passenden Zeit ein, wenn möglich. Orte aus „Muss dabei“ bleiben drin, bekommen dann aber einen Hinweis. Die Ortsansicht zeigt „Jetzt geöffnet bis …“ bzw. „Heute geschlossen“ und die Zeiten als Richtwert mit Quelle. Feiertage sind nicht erfasst. Für Orte ohne Daten gilt weiter der Hinweis aus Stufe 1. Nicht aufgenommen, weil die Quellen sich widersprechen: Asamkirche, Paläontologisches Museum. |
| B1 Stufe 2 (Rosenheim, Salzburg) | Rosenheim: Lokschuppen, Holztechnisches Museum, Inn-Museum (nur April bis Oktober am Wochenende). Ohne Daten wegen widersprüchlicher Quellen: Städtisches Museum, Städtische Galerie, Flötzinger. Salzburg: 9 Orte, darunter Festung (Sommer/Winter), DomQuartier (dienstags zu, im Juli/August offen). Für Tage ohne belastbare Angabe zeigt die Ortsansicht „Für heute keine Angabe“. Nebenfund: Das Salzburg Museum in der Neuen Residenz ist seit Oktober 2023 geschlossen (Wiedereröffnung 2027 angekündigt); Ortstext und Besuchsdauer sind angepasst, die gesprochene Führung erwähnt das Museum noch. Ohne Daten: Dom (widersprüchlich), Hellbrunn (Saisondaten unklar). Bozen, Innsbruck und George Town siehe nächste Zeile. |
| B1 Stufe 2 (Innsbruck, Bozen, George Town) | Innsbruck: 9 Orte, darunter Hofburg (Winterpause 11.1.–7.2.2027), Ambras (November zu), Bergisel (Winter dienstags zu), Tirol Panorama, Zeughaus, Markthalle. Bozen: 7 Orte, darunter Ötzi-Museum (montags zu, außer Juli, August und Dezember), Museion (donnerstags bis 22 Uhr), Runkelstein (Winter bis 17 Uhr), MMM Firmian (nur März bis November, donnerstags zu), Merkantilmuseum (Winter nur vormittags), Rittner Seilbahn. George Town: Khoo Kongsi, Blaue Villa (nur mit Buchung), Peranakan Mansion, Kek Lok Si. Ohne Daten wegen fehlender oder widersprüchlicher Angaben: Nordkette, Hungerburgbahn, Grassmayr, Goldener Adler, Kohlerer Bahn, Seilbahn Jenesien, Fort Cornwallis, The Top (Komtar), Sun-Yat-sen-Museum, Penang State Museum. Kirchen sind meist ohne Zeiten, weil die Angaben fehlen oder der Besuch vor allem draußen stattfindet. |
| B10 | Start und Ende der Tour sind keine Klapplisten mit allen Orten mehr, sondern je eine Zeile mit „Ändern“. Sie öffnet ein Blatt: Mein Standort, Stadtmitte bzw. Offen/Zurück zum Start, Auf der Karte wählen, Suche nach Hotel, Adresse, Link oder Koordinaten, zuletzt verwendet (je Stadt, bis 4), Lieblingsorte und die Orte der Stadt (filtern beim Tippen). Die Koordinaten-Hilfe erscheint nur, wenn der Standort verweigert wurde. Nebenfix: Ein bewusst gewählter Start wird beim ersten Planen nicht mehr vom automatischen GPS überschrieben. Die alten Listen bleiben unsichtbar als Datenhalter, die Planerlogik ist unverändert (`quelle/startziel.js`). |
| B5 (Rest) | Umschalter „☰ Liste | 🗺️ Karte“ statt „Karte groß“ und „Ausblenden“ (`quelle/listekarte.js`). Liste ist Standard: Die Orte stehen direkt unter der Suche. Gemessen beginnt der erste Ort auf dem iPhone 13 bei 326 statt 490 px (rund 3 Orte sichtbar), auf dem iPhone SE bei 401 statt 555 px (ein Ort ganz sichtbar). Karte: Die Karte reicht bis zur unteren Leiste (mindestens 300 px), die Liste folgt darunter. Die Wahl wird gemerkt. Für 2 Orte auf dem iPhone SE müssten noch die Filterschalter kompakter werden. |
| B5 (Filterzeile) | Die Schalter Sehenswert, Essen, ÖPNV und Geheimtipps stehen in einer einzigen Zeile, die sich seitlich wischen lässt (vorher bis zu 3 Zeilen). „An“ ist farbig gefüllt statt mit Schiebeschalter, ⚙ öffnet wie bisher den Filter. Gemessen beginnt der erste Ort auf dem iPhone SE bei 314 px (vorher 401 bzw. ursprünglich 555): 2 Orte ganz sichtbar, Ziel aus B5 erreicht. iPhone 13: 285 px. |
| B18 | `build.py` führt die Zusatzmodule als Liste `MODULES` statt als lange Verkettung. Jede Textersetzung läuft über `rep()` und bricht den Build ab, wenn ihre Stelle fehlt (vorher nur eine von sechs abgesichert). Außerdem bricht der Build ab, wenn eine Moduldatei fehlt oder in `quelle/` eine neue JS-Datei liegt, die nicht in `MODULES` steht. Beide Abbruchfälle geprüft. |
| B4 (Stadtdaten) | Bozen, Innsbruck, München, Rosenheim und Salzburg liegen als eigene Dateien in `c/` und werden erst geladen, wenn sie gebraucht werden; George Town und Malakka bleiben in `index.html`. `index.html` sinkt von 1.490.074 auf 808.871 Byte (gzip 504.959 → 268.299 Byte). Beim Start wartet die App nur auf die zuletzt genutzte Stadt (bei geteilten Links auf alle), nach 2 s lädt sie die übrigen im Hintergrund. Wird eine noch nicht geladene Stadt angetippt, erscheint „Lade … “; scheitert das, eine Meldung, und die bisherige Stadt bleibt. Der Service Worker speichert `c/<stadt>.js?v=<Prüfsumme>` dauerhaft, so funktionieren die Städte offline. `build.py` erzeugt die Dateien und die Angaben für die Stadtübersicht (`staedte-meta.cjs`), der Workflow prüft `c/` gegen den Build. Geprüft: Smoketest, Start mit München als letzter Stadt, geteilter Tour-Link für Innsbruck, Antippen von Salzburg vor dem Laden, Ladefehler, Ortezahlen der Übersicht, Text-Export für die Audiodateien (identisch). Nicht umgesetzt: Leaflet mit `defer` laden; der App-Code greift direkt auf `LEAF` zu und müsste dafür auf das Laden warten. Nach dem ersten Besuch kommt Leaflet ohnehin aus dem Service-Worker-Speicher. |
| B17 | Neuer Ablauf `.github/workflows/pages.yml` („Website veröffentlichen“): Auf die Website kommen nur `index.html`, `sw.js`, `version.json`, Manifest, Icons, `robots.txt`, `api.json`, `key.json` (falls vorhanden), `c/`, `audio/`, `oe/`, `video/` und `friends/` (die App lädt die Freundesprofile beim Start, sie müssen öffentlich bleiben; `robots.txt` sperrt sie für Suchmaschinen). `quelle/`, `docs/`, `tools/`, `tests/`, `worker/` und `vorschau/` bleiben nur im Repo. Eine neue Datei im Hauptverzeichnis, die in keiner der beiden Listen steht, lässt den Ablauf mit Hinweis scheitern. Er läuft bei jedem Push auf `main` und nach den Abläufen, die Audio, ÖPNV-Kacheln, `key.json` oder `api.json` committen. Geprüft: Smoketest und Freundes-Link gegen den zusammengestellten Ordner, keine fehlende Datei. Wirksam erst nach Umstellung in Settings → Pages auf „GitHub Actions“. |
| B19 | George Town und Malakka liegen jetzt wie alle Städte in `quelle/cities/` (`gt-0-daten.js`, `mk-0-daten.js`): Orte, Texte, Quellen, Essen, Stadt-Infos und Termine; `stadtgaenger.html` ist 207 Zeilen kürzer. Sie werden an der alten Stelle vor allen Funktionen eingesetzt, weil GT Start- und Rückfallstadt ist. Geprüft: gebaute Datei mit denselben Zeilen wie vorher (nur Reihenfolge und Kommentare anders), gleiche Zahlen für Orte, Essen, Termine, Stadt-Infos und Viertel, Smoketest. Die alte, nicht eingebundene Kopie `quelle/about.js` ist gelöscht. |
