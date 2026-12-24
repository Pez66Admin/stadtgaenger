# Stadtgänger-Server

Kleiner Cloudflare Worker (kostenlos), damit geheime Schlüssel nicht auf der Website stehen.

- `/places`: Google-Bewertungen in der Nähe. 1 Tag Zwischenspeicher, höchstens 900 Abfragen im Monat (Gratis-Kontingent 1.000).
- `/events`: Live-Veranstaltungen per Websuche (OpenAI). 12 Std. Zwischenspeicher, höchstens 100 Suchen im Monat.
- `/seen/<gruppe>`: gemeinsame Gesehen-Liste für Freunde mit gleicher `group` im Freundes-JSON.
- `/tips/<gruppe>`: eigene Restaurant-Empfehlungen der Freundesgruppe (höchstens 500 je Gruppe, nur Speicher, keine Kosten).
- `/health`: Zähler des laufenden Monats.
- `/hit?w=<Link-Name>`: die App meldet sich höchstens 1× pro Tag und Gerät (höchstens 300 Meldungen am Tag).
- `/stats` (POST `{key}`): Tageswerte, letzte bezahlte Abfragen und Nutzung pro Link. Nur mit Code; in `wrangler.toml` steht nur dessen SHA-256 (`STATS_HASH`). Neuer Code: `printf %s NEUERCODE | sha256sum`.

Bereitstellen: GitHub → Actions → „Server bereitstellen“ → Run workflow. Braucht die Secrets `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID`, dazu `GOOGLE_MAPS_KEY` und `OPENAI_API_KEY`. Die Action schreibt die Adresse nach `api.json`, die App liest sie dort.
Grenzen ändern: `worker/wrangler.toml` (`LIMIT_PLACES`, `LIMIT_EVENTS`).

## Gruppen-Code für gemeinsame Listen (optional)

Ohne Code kann jeder, der die Gruppenkennung aus `friends/*.json` kennt, in `/seen` und `/tips` schreiben, denn das Repo ist öffentlich. So schaltest du den Schutz für eine Gruppe ein:

1. Denk dir einen Code aus, nur Kleinbuchstaben und Ziffern, zum Beispiel `wanderlust27`.
2. Bilde den Hash: `printf %s wanderlust27 | sha256sum`.
3. Trag ihn in `wrangler.toml` ein: `GROUP_KEYS = '{"pm-zd6ewqy9": "<hash>"}'`.
4. Stell den Server neu bereit: GitHub → Actions → „Server bereitstellen“.
5. Gib den Code deinen Freunden. Die App fragt beim ersten Abhaken oder Tipp einmal danach. Alternativ geht der Link mit `&k=wanderlust27`, zum Beispiel für Android oder den Browser.

Lesen bleibt ohne Code möglich.
