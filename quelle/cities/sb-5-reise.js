/* ---------- Salzburg: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. */
{
const Q = {
  wikiEn: ["Wikipedia (en) – Salzburg, Klimatabelle", "https://en.wikipedia.org/wiki/Salzburg"],
  wikiDe: ["Wikipedia (de) – Salzburg, Klima", "https://de.wikipedia.org/wiki/Salzburg"],
  card: ["Tourismus Salzburg – Salzburg Card Preise", "https://salzburg.info/de/hotels-angebote/salzburg-card/preise"],
  cardO: ["ÖBB – Salzburg Card", "https://www.oebb.at/de/tickets-kundenkarten/freizeit-urlaub/oebb-plus/salzburg/salzburg-card"],
  gmt: ["Tourismus Salzburg – Guest Mobility Ticket", "https://salzburg.info/de/reiseinfos/anreise-verkehr/guest_mobility_ticket"],
  gmtL: ["SalzburgerLand – Öffi-Ticket für alle Gäste", "https://www.salzburgerland.com/de/oeffi-ticket-fuer-alle-gaeste-im-salzburgerland"],
  fsO: ["Salzburger Festspiele – Karteninformation", "https://www.salzburgerfestspiele.at/en/ticketing-information"],
  fsS: ["Salzburg24 – Festspiele 2027", "https://www.salzburg24.at/news/salzburg/tickets-ab-5-euro-das-bieten-die-salzburger-festspiele-2027-art-346573"],
  hbO: ["Schloss Hellbrunn – Öffnungszeiten und Preise", "https://www.hellbrunn.at/en/info/opening-hours-prices-arrival"],
  hbS: ["Salzkammergut – Schloss Hellbrunn Wasserspiele", "https://www.salzkammergut.at/oesterreich-poi/detail/430003951/schloss-hellbrunn-wasserspiele.html?type=2026"],
  dbS: ["Deutsche Bahn – Korridorsanierung Rosenheim–Salzburg", "https://www.deutschebahn.com/de/presse/presse-regional/pr-muenchen-de/aktuell/presseinformationen/Korridorsanierung-Rosenheim-Salzburg-Fahrgaeste-bleiben-dank-eines-umfassenden-Verkehrskonzepts-mobil-14067012"],
  adacS: ["ADAC Südbayern – Sperrung Rosenheim–Salzburg 2027", "https://www.adac.de/der-adac/regionalclubs/suedbayern/news/sperrung-zugstrecke-rosenheim-salzburg/"],
  db27: ["Deutsche Bahn – Fahrplan 2027 (Bayern)", "https://www.deutschebahn.com/de/presse/presse-regional/pr-muenchen-de/aktuell/presseinformationen/Fahrplan-2027-stabile-Preise-neue-Sprinter-mehr-europaeische-Verbindungen-14065312"],
  adacVig: ["ADAC – Vignette und Maut Österreich", "https://www.adac.de/reise-freizeit/maut-vignette/oesterreich/"],
  gvVig: ["oesterreich.gv.at – Vignette", "https://www.oesterreich.gv.at/de/themen/mobilitaet/kfz/10/Vignette-und-Maut/Vignette-fuer-Fahrzeuge-bis-3%2C5-t"],
  park: ["Tourismus Salzburg – Parken", "https://salzburg.info/de/reiseinfos/anreise-verkehr/auto/parken"],
  parkPR: ["Tourismus Salzburg – Park & Ride", "https://www.salzburg.info/de/reiseinfos/anreise-verkehr/auto/park-ride"],
  park27: ["Salzburg24 – Parken und Öffis ab 2027", "https://www.salzburg24.at/news/salzburg/stadt/parken-und-oeffis-werden-teurer-das-aendert-sich-ab-2027-in-der-stadt-salzburg-art-338039"],
  gepO: ["ÖBB – Gepäckaufbewahrung am Bahnhof", "https://www.oebb.at/de/reiseplanung-services/am-bahnhof/gepaeckaufbewahrung"],
  gepB: ["ÖBB – Salzburg Hauptbahnhof", "https://bahnhof.oebb.at/de/salzburg/salzburg-hauptbahnhof"],
  ftA: ["advantageaustria – Feiertage in Österreich", "https://www.advantageaustria.org/de/zentral/business-guide/reisen-nach-oesterreich/gut-zu-wissen/feiertage-und-ferientermine/feiertage-und-ferientermine.de.html"],
  ftB: ["absentify – Feiertage Österreich 2027", "https://absentify.com/public-holidays/austria/2027"],
  wko: ["WKO – Öffnungszeiten im Handel", "https://www.wko.at/handel/oeffnungszeiten-handel-und-abweichende-regelungen"],
  bmw: ["Wirtschaftsministerium – Öffnungszeiten", "https://www.bmwet.gv.at/Themen/Unternehmen/Gewerbe/Oeffnungszeiten.html"],
  wko8: ["WKO Kärnten – Öffnungszeiten 8. Dezember 2026", "https://www.wko.at/ktn/handel/oeffnungszeiten-8.-dezember-2026"],
  we8: ["weekend.at – Geschäfte am 8. Dezember", "https://www.weekend.at/chronik/8-dezember-feiertag-geschafte-offen"],
  tipT: ["Stiftung Warentest – Trinkgeld im Ausland", "https://www.test.de/Urlaub-So-viel-Trinkgeld-ist-im-Ausland-ueblich-5493141-0/"],
  tipTT: ["Tiroler Tageszeitung – So viel Trinkgeld ist angemessen", "https://www.tt.com/artikel/30854917/gut-zu-wissen-so-viel-trinkgeld-ist-in-anderen-laendern-angemessen"],
  numbeo: ["Numbeo – Lebenshaltungskosten Salzburg", "https://www.numbeo.com/cost-of-living/in/Salzburg"],
  living: ["livingcost.org – Salzburg", "https://livingcost.org/cost/austria/salzburg"],
  roam1: ["Europäisches Parlament – Roam like at home", "https://www.europarl.europa.eu/topics/en/article/20211015STO15005/roam-like-at-home-no-roaming-charges-for-travel-in-eu"],
  roam2: ["Bundeskanzleramt AT – Roaming bis 2032", "https://www.bundeskanzleramt.gv.at/themen/europa-aktuell/2021/roamlikeathome-roaming-regelung-wird-bis-2032-verlaengert-und-verbessert.html"],
  plugA: ["netzwelt – Reiseadapter Österreich", "https://www.netzwelt.de/reiseadapter/oesterreich.html"],
  plugB: ["netzwelt – Technik im Urlaub: Österreich", "https://www.netzwelt.de/technik-im-urlaub/oesterreich.html"],
  wat1: ["Tourismus Salzburg – Die Trinkbrunnen", "https://www.salzburg.info/de/magazin/schauplaetze/Die-Trinkbrunnen-in-Salzburg_a_276014"],
  wat2: ["Salzburg24 – Trinkbrunnen wieder in Betrieb", "https://www.salzburg24.at/news/salzburg/stadt/wasser-marsch-trinkbrunnen-in-der-stadt-salzburg-wieder-in-betrieb-art-322339"],
  aa: ["Auswärtiges Amt – Österreich", "https://www.auswaertiges-amt.de/de/ReiseUndSicherheit/oesterreichsicherheit/210962"],
  gvAus: ["oesterreich.gv.at – Personalausweis als Reisedokument", "https://www.oesterreich.gv.at/de/themen/persoenliche_dokumente_und_bestaetigungen/personalausweis/Seite.030700"],
  not: ["oesterreich.gv.at – Notrufnummern", "https://www.oesterreich.gv.at/de/themen/notfaelle_unfaelle_und_kriminalitaet/notrufnummern"],
  notG: ["gesundheit.gv.at – Notrufnummern", "https://www.gesundheit.gv.at/service/notruf/notrufnummern.html"],
  lp: ["Lonely Planet – Best neighborhoods in Salzburg", "https://www.lonelyplanet.com/articles/best-neighborhoods-in-salzburg"],
  tl: ["Travel Lemming – Where to stay in Salzburg", "https://travellemming.com/where-to-stay-in-salzburg/"]
};

SB.trip = {
  chk: "2026-12",
  clim: {
    st: "Salzburg-Flughafen, Temperatur und Sonne 1991–2020, Regentage 1961–1990",
    hi: [3.4, 6.2, 10.2, 15.7, 19.3, 23.2, 24.3, 24.0, 19.9, 14.4, 8.5, 4.0],
    lo: [-3.6, -2.8, 0.7, 4.3, 8.3, 12.5, 13.8, 13.6, 10.1, 5.6, 0.9, -2.5],
    rd: [11, 10, 11, 12, 13, 15, 15, 14, 10, 9, 10, 12],
    sun: [67, 92, 130, 153, 196, 194, 221, 203, 168, 130, 81, 63],
    best: [5, 6, 9, 10],
    src: [Q.wikiEn, Q.wikiDe]
  },
  bestX: "Salzburg ist eine der regenreicheren Städte Österreichs, ein Schirm gehört immer ins Gepäck. Am angenehmsten zum Laufen sind Mai, Juni, September und Oktober. Im Juli und August ist Festspielzeit: dann ist die Stadt voll und Hotels teuer. Im Advent lockt der Christkindlmarkt am Domplatz, Januar bis März sind kalt und ruhig.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  book: [
    {k: "fest", i: "ticket", n: "Salzburger Festspiele (Sommer)", m: [7, 8],
      x: "Festspiele 2027 vom 16. Juli bis 29. August. Karten bestellst du schriftlich (online oder per Post) bis 19. Januar 2027. Danach wird zugeteilt, Bescheid kommt bis Ende März. Der freie Verkauf der Restkarten startet am 24. März 2027. Über 100.000 Karten kosten 5 bis 115 €.",
      when: "Bestellung bis 19.1.2027", by: "2027-01-19",
      url: "https://www.salzburgerfestspiele.at/en/ticketing-information", ul: "Karten bestellen",
      warn: "Die Bestellfrist steht nur auf der offiziellen Festspielseite, Salzburg24 bestätigt Termine und Preise.",
      src: [Q.fsO, Q.fsS]},
    {k: "hell", i: "museum", n: "Wasserspiele Hellbrunn", m: [3, 4, 5, 6, 7, 8, 9, 10, 11],
      x: "Online-Tickets kommen aufs Handy, damit sparst du dir die Schlange an der Kasse. Erwachsene 16,50 €, Kinder 4–18 6,50 € (2026). Die Wasserspiele laufen bei jedem Wetter.",
      when: "ein paar Tage vorher", lead: 3,
      url: "https://www.hellbrunn.at/en/info/opening-hours-prices-arrival", ul: "Tickets und Zeiten",
      also: "Saison 2027 ab 25. März bis Anfang November. Im Winter geschlossen, der Park bleibt offen.",
      src: [Q.hbO, Q.hbS]},
    {k: "card", i: "ticket", n: "Salzburg Card",
      x: "Freier Eintritt in die Sehenswürdigkeiten der Stadt und freie Fahrt mit den Öffis. 24/48/72 Stunden: Januar bis März und November bis Dezember 35/41/44 €, April bis Oktober 38/45/49 €. Kinder 6–15 die Hälfte.",
      when: "vor Ort oder online",
      url: "https://salzburg.info/de/hotels-angebote/salzburg-card/preise", ul: "Salzburg Card",
      src: [Q.card, Q.cardO]},
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Die Lokale mit Michelin-, Gault&Millau- oder Falstaff-Abzeichen in „Pause machen“ sind abends oft voll, in der Festspielzeit besonders. Reservier ein paar Tage vorher.",
      when: "einige Tage vorher", lead: 7},
    {k: "bett", i: "bed", n: "Unterkunft zu Festspielen und Advent", tip: true, m: [7, 8, 11, 12],
      x: "Zur Festspielzeit und im Advent sind die zentralen Hotels früh ausgebucht und teurer. Früh buchen oder mit dem Bus von außerhalb kommen, die Fahrt ist für Übernachtungsgäste gratis.",
      when: "möglichst früh", lead: 90}
  ],

  stay: [
    {k: "alt", n: "Altstadt", area: "alt", fit: "Erster Besuch, Kultur, kurzer Aufenthalt",
      pro: ["Die meisten Sehenswürdigkeiten liegen wenige Schritte auseinander", "Altstadt-Flair mit traditioneller Küche"],
      con: ["Teuerste Gegend der Stadt, Hotels und Restaurants", "Das ganze Jahr voll, abends oft Wartezeiten in Lokalen"],
      src: [Q.lp, Q.tl]},
    {k: "rechts", n: "Rechte Altstadt, Linzergasse und Mirabell", area: "rechts", fit: "Zentral, aber etwas günstiger",
      pro: ["Zentral, aber entspannter als die Altstadt, kurze Wege zu allem", "In der Linzergasse historische Gasthöfe und Pensionen, oft günstiger als links der Salzach"],
      con: ["Weniger berühmte Hotels und weniger historischer Charme"],
      src: [Q.lp, Q.tl]},
    {k: "bhf", n: "Rund um den Hauptbahnhof (Elisabeth-Vorstadt)", fit: "Anreise mit Zug, kleineres Budget",
      pro: ["Beste Lage für Bahn und Bus", "Günstigere Unterkünfte, die Altstadt ist trotzdem zu Fuß erreichbar"],
      con: ["Wenig Charme, kaum historisch", "Weniger Lokale und Nachtleben"],
      src: [Q.tl, Q.lp]},
    {k: "nonntal", n: "Nonntal", area: "festung", fit: "Ruhig wohnen, nah an der Altstadt",
      pro: ["Nah an der Altstadt, aber ruhiger", "Günstiger essen, junges Studentenviertel, Natur und Spazierwege nah"],
      con: ["Wenige Hotels", "Abends weniger Lokale"],
      src: [Q.lp, Q.tl]}
  ],
  stayNote: "Unsere Empfehlung beim ersten Besuch: Altstadt oder rechte Altstadt rund um die Linzergasse, mit Zug und kleinerem Budget rund um den Hauptbahnhof.",

  sec: [
    {k: "anreise", i: "train", t: "Anreise, Parken, Gepäck", items: [
      {h: "Mit dem Zug: Sperre 2027 beachten", x: "Vom 7. Februar bis 9. Juli 2027 ist die Bahnstrecke Rosenheim–Salzburg wegen Sanierung voll gesperrt. Ersatz-EC-Züge fahren von München über Mühldorf nach Salzburg, die Railjets München–Wien fahren dann über Passau, ohne Halt in Salzburg. Im Nahverkehr fahren Busse. Plane deutlich mehr Zeit ein.", warn: "Beginn: Die DB nennt den 7. Februar abends, ihre Fahrplanmeldung den 8. Februar.", src: [Q.dbS, Q.adacS, Q.db27]},
      {h: "Mit dem Auto", x: "Für Österreichs Autobahnen brauchst du eine Vignette: 10 Tage kosten 12,80 € (2026), ab 2027 gibt es sie nur noch digital, an das Kennzeichen gebunden.", src: [Q.adacVig, Q.gvVig]},
      {h: "Parken", x: "Das ganze Zentrum ist Kurzparkzone, höchstens 3 Stunden. Montag bis Freitag 9–19 Uhr kostet es, ab 2027 1,25 € pro halbe Stunde. Samstag 9–16 Uhr gratis, aber mit Parkuhr. Am günstigsten: Park & Ride (Messe, Süd, Designer Outlet, Flughafen) für 15 € inklusive Tageskarte für bis zu fünf Personen, im Juli und August 7,50 €. Das Neutor ist wegen Bauarbeiten gesperrt, Zufahrt zu den Altstadtgaragen nur über die Neutorstraße.", src: [Q.park, Q.parkPR, Q.park27]},
      {h: "Gepäck abgeben", x: "Am Salzburger Hauptbahnhof gibt es Schließfächer der ÖBB, die Preise siehst du bei der Buchung am Fach.", src: [Q.gepO, Q.gepB]}
    ]},
    {k: "vorort", i: "ticket", t: "Tickets und Gästekarten", items: [
      {h: "Guest Mobility Ticket (gratis)", x: "Wer im Bundesland Salzburg übernachtet, bekommt beim Check-in ein Ticket aufs Handy. Es gilt für die ganze Aufenthaltsdauer in allen Bussen, S-Bahnen und Zügen im Bundesland, auch für die Anreise innerhalb des Landes. Dafür zahlst du pro Nacht eine kleine Abgabe (0,50 €, ab 1. Mai 2027 1,10 €).", src: [Q.gmt, Q.gmtL]},
      {h: "Salzburg Card", x: "Zum Kaufen: freier Eintritt in die Sehenswürdigkeiten und Öffis. Lohnt sich an vollen Museumstagen.", src: [Q.card, Q.cardO]},
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten und Feiertage", items: [
      {h: "Läden", x: "Geschäfte dürfen Montag bis Freitag 6–21 Uhr und Samstag 6–18 Uhr öffnen. Sonntags und an Feiertagen ist grundsätzlich zu.", src: [Q.wko, Q.bmw]},
      {h: "Feiertage", x: "1.1., 6.1., Ostermontag, 1.5., Christi Himmelfahrt, Pfingstmontag, Fronleichnam, 15.8., 26.10., 1.11., 8.12., 25. und 26.12. Am 8. Dezember dürfen Geschäfte von 10 bis 18 Uhr öffnen.", src: [Q.ftA, Q.ftB, Q.wko8, Q.we8]}
    ]},
    {k: "essen", i: "fork", t: "Essen gehen und Trinkgeld", items: [
      {h: "Trinkgeld", x: "Im Restaurant ist ein Trinkgeld von etwa 10 % üblich. Beim Bezahlen sagst du gleich den aufgerundeten Betrag.", warn: "Stiftung Warentest nennt 10–15 %, die Tiroler Tageszeitung als Faustregel für Europa etwa 10 %.", src: [Q.tipT, Q.tipTT]}
    ]},
    {k: "geld", i: "coin", t: "Geld und Tagesbudget", items: [
      {h: "Was kostet ein Tag?", x: "Grobe Richtwerte: Cappuccino 4–4,50 €, einfaches Mittagessen um 16 €, Abendessen für zwei im mittleren Restaurant 60–70 €, Bier um 5 €.", warn: "Durchschnittswerte aus Nutzerangaben (Numbeo Dez. 2025, livingcost Juni 2026), keine amtlichen Preise.", src: [Q.numbeo, Q.living]}
    ]},
    {k: "technik", i: "plug", t: "Handy, Strom, Wasser", items: [
      {h: "Handy und Internet", x: "In der EU telefonierst und surfst du zu deinen Heimatpreisen, mindestens bis 2032.", src: [Q.roam1, Q.roam2]},
      {h: "Steckdosen", x: "Gleiche Steckdosen und 230 Volt wie in Deutschland, du brauchst keinen Adapter.", src: [Q.plugA, Q.plugB]},
      {h: "Trinkbrunnen", x: "Rund 30 öffentliche Trinkbrunnen in der Stadt liefern Gebirgswasser vom Untersberg, kostenlos zum Nachfüllen. Im Winter sind sie abgestellt, ab etwa April laufen sie wieder.", src: [Q.wat1, Q.wat2]}
    ]},
    {k: "sicher", i: "shield", t: "Einreise und Notfall", items: [
      {h: "Ausweis", x: "Für Deutsche reicht der Personalausweis.", src: [Q.aa, Q.gvAus]},
      {h: "Notrufnummern", x: "112 Euro-Notruf, 144 Rettung, 133 Polizei, 122 Feuerwehr, 140 Bergrettung, 141 Ärztenotdienst.", src: [Q.not, Q.notG]}
    ]}
  ],
  pack: ["Personalausweis und Krankenversicherungskarte", "Regenschirm oder Regenjacke, Salzburg ist regenreich", "Bequeme Schuhe für Kopfsteinpflaster und den Weg zur Festung", "Trinkflasche für die Trinkbrunnen"],

  closed: [{m: [11, 12, 1, 2], n: "Wasserspiele Hellbrunn", x: "Winterpause, wieder offen ab 25. März 2027. Der Schlosspark ist offen."}],
  cal: [
    {from: "2027-02-07", to: "2027-07-09", n: "Bahnstrecke Rosenheim–Salzburg gesperrt", x: "Mit dem Zug aus München über Mühldorf, mehr Zeit einplanen.", src: [Q.dbS, Q.adacS]},
    {from: "2027-07-16", to: "2027-08-29", n: "Salzburger Festspiele", x: "Stadt voll, Hotels teuer, früh buchen.", src: [Q.fsO, Q.fsS]}
  ],
  hol: [["01-01","Neujahr"],["01-06","Heilige Drei Könige"],["05-01","Staatsfeiertag"],["08-15","Mariä Himmelfahrt"],["10-26","Nationalfeiertag"],["11-01","Allerheiligen"],["12-08","Mariä Empfängnis (Läden 10–18 Uhr offen)"],["12-25","Christtag"],["12-26","Stephanitag"]],
  holMove: ["osterm", "himmelf", "pfingstm", "fronl"]
};
}
