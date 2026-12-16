# Test auf dem iPhone: Offline-Betrieb (Audit B2/B4)

Ziel: prüfen, ob die App auf einem echten iPhone ohne Netz startet und Führungen abspielt. Bisher ist das nur in Chromium getestet.
Dauer: etwa 15 Minuten. Am besten im WLAN beginnen, weil die Führungen einer Stadt 20 bis 39 MB groß sind.

Notiere bei jedem Schritt: ✅ klappt / ❌ klappt nicht (mit kurzer Beschreibung oder Bildschirmfoto).

## Vorbereitung

1. Safari öffnen: https://pez66admin.github.io/stadtgaenger/
2. Zum Home-Bildschirm hinzufügen: Teilen → „Zum Home-Bildschirm“ → „Hinzufügen“
   (Apple-Anleitung: https://support.apple.com/guide/iphone/open-as-web-app-iphea86e5236/ios).
   Ab hier immer über das Symbol auf dem Home-Bildschirm öffnen, nicht über Safari:
   Die Home-Bildschirm-App hat einen eigenen Speicher.

## Ablauf

| # | Schritt | Erwartung | Ergebnis |
|---|---|---|---|
| 1 | App über das Symbol öffnen, „Alle Städte“ → Salzburg wählen | Salzburg öffnet (evtl. kurz „Lade Salzburg …“) | |
| 2 | Auf der Seite „Stadt“ nach unten zu „Offline nutzen“, „Führungen speichern“ tippen und warten | Am Ende Meldung „Führungen gespeichert: Sie spielen jetzt auch ohne Netz.“ und Zeile „Alle … Führungen offline gespeichert“ | |
| 3 | Zusätzlich einmal „Entdecken“ und „Karte“ öffnen und die Karte etwas verschieben | Orte und Kartenausschnitte werden angezeigt | |
| 4 | App ganz schließen (vom unteren Rand hochwischen, App nach oben wegschieben) | – | |
| 5 | Flugmodus an, WLAN aus | – | |
| 6 | App über das Symbol öffnen | App startet, Salzburg ist da | |
| 7 | „Entdecken“ → einen Ort öffnen → „Führung anhören“ | Führung spielt ohne Netz | |
| 8 | „Alle Städte“ → München | München öffnet (die Stadtdaten werden nach dem Start im Hintergrund gespeichert) | |
| 9 | „Tour“ → „Tour planen“ → Tour starten | Tour wird geplant; Karte zeigt nur schon angesehene Ausschnitte | |
| 10 | Flugmodus aus, App neu öffnen | Alles normal, keine Fehlermeldung | |

## Bekannte Grenzen (kein Fehler)

- Kartenausschnitte gibt es offline nur, wenn sie vorher angesehen wurden (Nutzungsregeln von OpenStreetMap).
- Bewertungen, Wetter, Hotelsuche und die gemeinsame Gesehen-Liste brauchen Netz.
- Löscht iOS den Speicher der Web-App (z. B. bei wenig Speicherplatz oder langer Nichtnutzung), müssen die Führungen neu gespeichert werden. (Einschätzung, nicht geprüft)

## Rückmeldung

Schick mir einfach die Tabelle mit ✅/❌ und bei ❌ eine kurze Beschreibung, iPhone-Modell und iOS-Version (Einstellungen → Allgemein → Info).
