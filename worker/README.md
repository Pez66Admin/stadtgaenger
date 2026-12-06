# Stadtgänger-Server

Kleiner Cloudflare Worker (kostenlos), damit geheime Schlüssel nicht auf der Website stehen.

- `/places`: Google-Bewertungen in der Nähe. 1 Tag Zwischenspeicher, höchstens 900 Abfragen im Monat (Gratis-Kontingent 1.000).
- `/events`: Live-Veranstaltungen per Websuche (OpenAI). 12 Std. Zwischenspeicher, höchstens 150 Suchen im Monat.
- `/seen/<gruppe>`: gemeinsame Gesehen-Liste für Freunde mit gleicher `group` im Freundes-JSON.
- `/tips/<gruppe>`: eigene Restaurant-Empfehlungen der Freundesgruppe (höchstens 500 je Gruppe, nur Speicher, keine Kosten).
- `/health`: Zähler des laufenden Monats.

Bereitstellen: GitHub → Actions → „Server bereitstellen“ → Run workflow. Braucht die Secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, dazu `GOOGLE_MAPS_KEY` und `OPENAI_API_KEY`. Die Action schreibt die Adresse nach `api.json`, die App liest sie dort.
Grenzen ändern: `worker/wrangler.toml` (`LIMIT_PLACES`, `LIMIT_EVENTS`).
