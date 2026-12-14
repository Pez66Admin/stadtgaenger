/* ---------- München: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. Für Inlandsreisen ohne Einreise, Roaming und Stecker. */
{
const Q = {
  wikiEn: ["Wikipedia (en) – Munich, Klimatabelle 1991–2020", "https://en.wikipedia.org/wiki/Munich"],
  wikiDe: ["Wikipedia (de) – München, Klima", "https://de.wikipedia.org/wiki/M%C3%BCnchen"],
  wiesn: ["muenchen.de – Oktoberfest 2027", "https://www.muenchen.de/veranstaltungen/oktoberfest.html"],
  wiesnP: ["muenchen.de – Wiesn-Programm und Termine", "https://www.muenchen.de/veranstaltungen/oktoberfest/programm-termine.html"],
  mvv27: ["MVV – Neue Fahrpreise zum 1.1.2027", "https://www.mvv-muenchen.de/mvv-im-ueberblick/die-gesellschaft/presse/pressemeldung/neue-fahrpreise-im-mvv-zum-01012027/"],
  mvvMu: ["muenchen.de – MVV-Fahrpreise", "https://www.muenchen.de/verkehr/aktuell/mvv-tickets-aktuelle-preise-fuer-fahrkarten-muenchen"],
  uz: ["Stadt München – Umweltzone", "https://stadt.muenchen.de/infos/umweltzone-muenchen"],
  uzM: ["muenchen.de – Umweltzone und Diesel-Fahrverbot", "https://www.muenchen.de/verkehr/autos/umweltzone-und-diesel-fahrverbot-muenchen-alle-infos"],
  pr: ["muenchen.de – Park + Ride", "https://www.muenchen.de/verkehr/autos/parken/parkride-muenchen-parkplaetze-und-preise"],
  prG: ["P+R Park & Ride GmbH – Preise 2026 (PDF)", "https://www.parkundride.de/images/Preise%20%20Tickets/PR%20Flyer%202026.pdf"],
  gepB: ["DB – Schließfächer München Hbf", "https://www.bahnhof.de/muenchen-hbf/schliessfaecher"],
  gepM: ["MVV – Gepäckaufbewahrung", "https://www.mvv-muenchen.de/service-hilfe/gepaeckaufbewahrung/"],
  lad: ["Stadt München – Ladenschluss- und Feiertagsgesetz", "https://stadt.muenchen.de/infos/ladenschluss-feiertagsesetz.html"],
  ihk: ["IHK München – Ladenschluss", "https://www.ihk-muenchen.de/de/Service/Recht-und-Steuern/Gewerberecht/ladenschluss/"],
  ft: ["muenchen.de – Feiertage in Bayern 2026 und 2027", "https://www.muenchen.de/aktuell/feiertage-bayern-2026-und-2027"],
  mus1: ["muenchen.de – Günstige und kostenlose Museen", "https://muenchen.de/sehenswuerdigkeiten/museen/guenstige-und-kostenlose-museen-muenchen"],
  mus2: ["Pinakotheken – Besuch", "https://www.pinakothek.de/en/visit"],
  numbeo: ["Numbeo – Lebenshaltungskosten München (Jan. 2026)", "https://www.numbeo.com/cost-of-living/in/Munich"],
  expat: ["Expatistan – Preise München", "https://expatistan.com/price/daily-menu/munich/EUR"],
  swm: ["Stadtwerke München – Fragen zum Wasser", "https://www.swm.de/wasser/faqs"],
  swmM: ["muenchen.de – Münchner Trinkwasser", "https://www.muenchen.de/leben/strom-erdgas-fernwaerme-wasser/wasser-fuer-muenchen"],
  rg: ["Rough Guides – Where to stay in Munich", "https://www.roughguides.com/articles/where-to-stay-in-munich/"],
  lp: ["Lonely Planet – Best neighborhoods in Munich", "https://www.lonelyplanet.com/articles/best-neighborhoods-in-munich"]
};

MU.trip = {
  chk: "2026-12",
  clim: {
    st: "München-Stadt, Mittel 1991–2020",
    hi: [4.0, 5.6, 10.1, 15.2, 19.4, 22.9, 24.9, 24.7, 19.6, 14.5, 8.2, 4.8],
    lo: [-1.8, -1.4, 1.7, 5.3, 9.3, 12.9, 14.7, 14.5, 10.4, 6.5, 2.1, -0.8],
    rd: [15, 14, 16, 14, 16, 17, 16, 15, 14, 14, 15, 17],
    sun: [75, 95, 145, 186, 213, 224, 241, 232, 170, 123, 74, 66],
    best: [5, 6, 7, 9],
    src: [Q.wikiEn, Q.wikiDe]
  },
  bestX: "Von Mai bis September ist Biergarten-Zeit, der Englische Garten ist dann am schönsten. Juli und August sind am wärmsten, Regen gibt es übers Jahr verteilt fast gleich oft, oft als kurze Schauer. Ende September bis Anfang Oktober ist Wiesn: dann sind Hotels sehr teuer. Im Advent locken die Christkindlmärkte.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  book: [
    {k: "wiesn", i: "fork", n: "Oktoberfest-Tisch", m: [9, 10],
      x: "Die Wiesn 2027 läuft vom 18. September bis 3. Oktober. Tische reservierst du direkt bei den Festzelten. Nötig ist das nicht, es gibt Bereiche ohne Reservierung. Abends, am Wochenende und an Feiertagen werden die Zelte aber zeitweise wegen Überfüllung geschlossen.",
      when: "direkt beim Festzelt", lead: 90,
      url: "https://www.muenchen.de/veranstaltungen/oktoberfest.html", ul: "Infos zur Wiesn",
      src: [Q.wiesn, Q.wiesnP]},
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Die Lokale mit Michelin- oder Slow-Food-Abzeichen in „Pause machen“ sind abends oft voll. Reservier ein paar Tage vorher.",
      when: "einige Tage vorher", lead: 7},
    {k: "bett", i: "bed", n: "Unterkunft zur Wiesn und zu Messen", tip: true, m: [9, 10],
      x: "Zur Wiesn steigen die Hotelpreise stark. Wer nicht zur Wiesn will, reist besser davor oder danach. Sonst sehr früh buchen.",
      when: "möglichst früh", lead: 120}
  ],

  stay: [
    {k: "alt", n: "Altstadt und Lehel", area: "alt", fit: "Erster Besuch, kurzer Aufenthalt",
      pro: ["Marienplatz, Residenz, Viktualienmarkt und Geschäfte zu Fuß", "Viele zentrale Hotels"],
      con: ["Einer der belebtesten und touristischsten Teile der Stadt", "~Meist die teuersten Zimmer"],
      src: [Q.lp, Q.rg]},
    {k: "max", n: "Maxvorstadt", area: "max", fit: "Museen, Cafés, längerer Aufenthalt",
      pro: ["Pinakotheken, Lenbachhaus und Königsplatz vor der Tür", "Universitätsviertel mit Cafés und Läden"],
      con: ["~Abends ruhiger als die Altstadt"],
      src: [Q.lp, Q.rg]},
    {k: "glo", n: "Glockenbach und Gärtnerplatz", area: "glo", fit: "Ausgehen, Brunch, Szene",
      pro: ["Cafés, Brunch und Cocktailbars, zu Fuß zur Altstadt", "Lebendige Szene, auch LGBTQ+"],
      con: ["Bars und Clubs: nachts kann es laut werden"],
      src: [Q.lp, Q.rg]},
    {k: "hai", n: "Haidhausen", area: "hai", fit: "Ruhig wohnen, Familien",
      pro: ["Ruhiges Wohnviertel mit Parks und Wochenmarkt", "Gut angebunden ins Zentrum"],
      con: ["Weniger Nachtleben"],
      src: [Q.rg, Q.lp]},
    {k: "hbf", n: "Rund um den Hauptbahnhof", fit: "Anreise mit Zug, Wiesn",
      pro: ["Ideal für Zugreisen", "Nah an der Theresienwiese"],
      con: ["Lonely Planet nennt die Gegend Richtung Westend rauer", "~Wenig Flair, viel Verkehr"],
      src: [Q.rg, Q.lp]}
  ],
  stayNote: "Unsere Empfehlung beim ersten Besuch: Altstadt oder Maxvorstadt, zum Ausgehen Glockenbach, ruhig Haidhausen.",

  sec: [
    {k: "anreise", i: "car", t: "Anreise mit Auto, Parken, Gepäck", items: [
      {h: "Umweltzone", x: "Innerhalb des Mittleren Rings und auf dem Ring selbst brauchst du die grüne Plakette. Diesel mit Euro 4 oder schlechter dürfen dort bis auf Weiteres nicht fahren. Bußgeld: 100 € plus Gebühren.", src: [Q.uz, Q.uzM]},
      {h: "Parken", x: "Am entspanntesten: Park + Ride an einem S- oder U-Bahnhof am Stadtrand, dann mit der Bahn ins Zentrum. Preise und Standorte stehen bei der P+R GmbH.", src: [Q.pr, Q.prG]},
      {h: "Gepäck abgeben", x: "Am Hauptbahnhof gibt es Schließfächer und Gepäckaufbewahrung. Wo genau, steht aktuell auf der Bahnhofsseite der DB.", src: [Q.gepB, Q.gepM]}
    ]},
    {k: "vorort", i: "ticket", t: "Tickets", items: [
      {h: "Einzelfahrt und Tageskarte", x: "Einzelfahrt Zone M 4,20 €, bleibt 2027 gleich. Single-Tageskarte Zone M ab 1.1.2027 10,80 €. Gruppen-Tageskarte (bis 5 Personen, Zonen M bis 5) 33,90 €. Kurzstrecke 2,10 €.", src: [Q.mvv27, Q.mvvMu]},
      {h: "Deutschlandticket", x: "Hast du ein Deutschlandticket, fährst du damit in allen Bussen, Trams, U- und S-Bahnen im MVV.", src: [Q.mvvMu, Q.mvv27]}
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten, Feiertage, Museen", items: [
      {h: "Läden", x: "Geschäfte dürfen Montag bis Samstag 6–20 Uhr öffnen. Sonntags und an Feiertagen ist zu, nur Bäckereien, Blumenläden und Tankstellen dürfen eingeschränkt verkaufen. Einzelne Läden dürfen bis zu viermal im Jahr bis Mitternacht öffnen.", src: [Q.lad, Q.ihk]},
      {h: "Feiertage", x: "1.1., 6.1., Karfreitag, Ostermontag, 1.5., Christi Himmelfahrt, Pfingstmontag, Fronleichnam, 15.8. (Mariä Himmelfahrt), 3.10., 1.11., 25. und 26.12.", src: [Q.lad, Q.ft]},
      {h: "Museen für 1 € am Sonntag", x: "Sonntags kostet der Eintritt in viele staatliche Museen nur 1 €, etwa Alte Pinakothek, Pinakothek der Moderne, Museum Brandhorst, Glyptothek und Bayerisches Nationalmuseum. Sonderausstellungen oft ausgenommen. Die Neue Pinakothek ist wegen Sanierung zu.", src: [Q.mus1, Q.mus2]}
    ]},
    {k: "geld", i: "coin", t: "Geld und Tagesbudget", items: [
      {h: "Was kostet ein Tag?", x: "Grobe Richtwerte: Cappuccino 4–4,50 €, einfaches Mittagessen 18–19 €, Abendessen für zwei im mittleren Restaurant um 80 €, Bier um 5 €.", warn: "Durchschnittswerte aus Nutzerangaben (Numbeo Jan. 2026, Expatistan), keine amtlichen Preise.", src: [Q.numbeo, Q.expat]}
    ]},
    {k: "technik", i: "plug", t: "Wasser", items: [
      {h: "Leitungswasser", x: "Münchner Leitungswasser ist quellfrisch und kommt meist ganz ohne Aufbereitung aus der Leitung. Trinkflasche mitnehmen lohnt sich.", src: [Q.swm, Q.swmM]}
    ]}
  ],
  pack: ["Bequeme Schuhe, die Wege zwischen den Vierteln sind lang", "Regenschirm, Schauer kommen übers ganze Jahr", "Trinkflasche (Leitungswasser ist Quellwasser)"],

  cal: [
    {from: "2027-09-18", to: "2027-10-03", n: "Oktoberfest", x: "Hotels teuer und voll, Zelte abends oft geschlossen.", src: [Q.wiesn, Q.wiesnP]}
  ],
  hol: [["01-01","Neujahr"],["01-06","Heilige Drei Könige"],["05-01","Tag der Arbeit"],["08-15","Mariä Himmelfahrt"],["10-03","Tag der Deutschen Einheit"],["11-01","Allerheiligen"],["12-25","1. Weihnachtstag"],["12-26","2. Weihnachtstag"]],
  holMove: ["karfr", "osterm", "himmelf", "pfingstm", "fronl"]
};
}
