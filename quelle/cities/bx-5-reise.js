/* ---------- Brüssel: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang und Einträge mit tip:true sind eigene Einschätzung ohne Quelle. */
{
const Q = {
  wikiEn: ["Wikipedia (en) – Brussels, Klimatabelle Uccle 1991–2020", "https://en.wikipedia.org/wiki/Brussels"],
  irm: ["Königliches Meteorologisches Institut – Klimanormale Uccle", "https://www.meteo.be/fr/climat/climat-de-la-belgique/normales-climatiques-a-uccle"],
  bm: BX_BM,
  cardV: ["visit.brussels – Brussels Card, FAQ", "https://www.visit.brussels/en/visitors/what-to-do/brussels-card/faq"],
  cardT: ["brusselstourism.org – Lohnt sich die Brussels Card?", "https://www.brusselstourism.org/brussels-card-museum-pass/"],
  stib: ["travel-to-belgium.com – STIB-Tickets (Nov. 2026)", "https://travel-to-belgium.com/2026-11-06-brussels-public-transport-tickets-stib-metro-tram/"],
  stibO: ["STIB-MIVB", "https://www.stib-mivb.be/"],
  hortaV: ["visit.brussels – Horta-Museum", "https://www.visit.brussels/en/visitors/venue-details.Horta-Museum.241873"],
  hortaB: ["Visitons Bruxelles – Horta-Museum", "https://www.visitonsbruxelles.com/musee-horta"],
  atoT: ["Brussels Tours – Atomium, Tickets und Zeiten", "https://brussels-tours.org/atomium-tickets/"],
  atoP: ["Parkland Voyage – Mini-Europe 2027", "https://parklandvoyage.com/en/articles/europe/mini-europe"],
  kanT: ["tarifs.org – KANAL, Preise und Zeiten", "https://tarifs.org/en/news/kanal-centre-pompidou-opens-brussels-28-november-2026-ticket-prices-hours-exhibitions"],
  kanB: ["The Brussels Times – Eröffnung von KANAL", "https://www.brusselstimes.com/brussels/2421985/brussels-gears-up-for-the-opening-of-kanal-centre-pompidou"],
  serV: ["VRT NWS – Königliche Gewächshäuser 2026", "https://www.vrt.be/vrtnws/fr/2026/03/20/les-serres-royales-de-laeken-ouvrent-leurs-portes-au-public-le-1/"],
  serM: ["Belgisches Königshaus – Serres royales", "https://www.monarchie.be/fr/patrimoine/serres-royales-de-laeken"],
  omm: ["Ommegang", "https://ommegang.be/en"],
  ommB: ["Stadt Brüssel – Ommegang (Ausgabe 2026)", "https://www.brussels.be/ommegang"],
  zugK: ["SNCB International – Köln–Brüssel", "https://www.b-europe.com/DE/Zugverbindungen/Koeln-Bruessel"],
  zugKt: ["Trainline – Köln–Brüssel", "https://www.thetrainline.com/en-us/train-times/koln-hbf-to-brussels"],
  zugF: ["SNCB International – Brüssel–Frankfurt", "https://www.b-europe.com/DE/Zugverbindungen/Bruessel-Frankfurt"],
  zugF2: ["everyrail – Frankfurt–Brüssel", "https://everyrail.com/de/zuege/frankfurt-nach-bruessel/"],
  lezA: ["ADAC – Umweltzonen in Belgien (Okt. 2026)", "https://www.adac.de/der-adac/rechtsberatung/verkehrsvorschriften/ausland/umweltzone-belgien/"],
  lezB: ["The Brussels Times – LEZ-Regeln seit 2026", "https://www.brusselstimes.com/belgium/1896342/euro-5-diesel-and-euro-2-petrol-cars-are-now-banned-in-brussels/"],
  gepV: ["visit.brussels – Gepäckaufbewahrung", "https://www.visit.brussels/en/visitors/plan-your-trip/practical-info/luggage-storage-and-lockers"],
  gepS: ["SNCB – Schließfächer", "https://www.belgiantrain.be/en/station-information/nmbs-stations/luggage-storage"],
  ftA: ["officeholidays – Feiertage Belgien 2027", "https://www.officeholidays.com/countries/belgium/2027"],
  ftB: ["visit.brussels – Feiertage und Öffnungszeiten", "https://www.visit.brussels/de/besucher/praktisches-reiseplanung/praktische-infos/feiertage-und-oeffnungszeiten"],
  tipV: ["visit.brussels – Geld und Trinkgeld", "https://www.visit.brussels/de/besucher/praktisches-reiseplanung/praktische-infos/geld-waehrung-geldwechsel"],
  tipB: ["The Brussels Times – Trinkgeld in Belgien", "https://www.brusselstimes.com/1798390/how-much-are-you-expected-to-tip-in-belgium"],
  wise: ["Wise – Lebenshaltungskosten Brüssel", "https://wise.com/gb/cost-of-living/belgium/brussels"],
  living: ["livingcost.org – Brüssel", "https://livingcost.org/cost/belgium/brussels"],
  roam1: ["Europäisches Parlament – Roam like at home", "https://www.europarl.europa.eu/topics/en/article/20211015STO15005/roam-like-at-home-no-roaming-charges-for-travel-in-eu"],
  roam2: ["Bundeskanzleramt AT – Roaming bis 2032", "https://www.bundeskanzleramt.gv.at/themen/europa-aktuell/2021/roamlikeathome-roaming-regelung-wird-bis-2032-verlaengert-und-verbessert.html"],
  plugA: ["netzwelt – Reiseadapter Belgien", "https://www.netzwelt.de/reiseadapter/belgien.html"],
  plugB: ["Verivox – Steckdosen je nach Land", "https://www.verivox.de/strom/ratgeber/steckdosen-mehrere-stromstecker-je-nach-land-1119021/"],
  water: ["Region Brüssel – Leitungswasser", "https://be.brussels/en/environment-waste/water-quality/tap-water-brussels"],
  waterV: ["VIVAQUA – Wasserqualität", "https://www.vivaqua.be/?p=3688"],
  barV: ["visit.brussels – Unterwegs mit Behinderung", "https://www.visit.brussels/en/visitors/plan-your-trip/practical-info/accessibility-brussels-enriches-your-visit/getting-around"],
  barW: ["Wheelchair Travel – Nahverkehr Brüssel", "https://wheelchairtravel.org/brussels-public-transportation/"],
  ausA: ["ADAC – Einreise Belgien", "https://www.adac.de/reise-freizeit/reiseplanung/reiseziele/belgien/uebersicht/einreise-zoll/"],
  ausE: ["Europäische Union – Reisedokumente", "https://europa.eu/youreurope/citizens/travel/entry-exit/eu-citizen/germany/index_de.htm"],
  notV: ["visit.brussels – Notfall und Sicherheit", "https://www.visit.brussels/en/visitors/plan-your-trip/practical-info/emergency-and-security.html"],
  notR: ["Region Brüssel – Notrufnummern", "https://be.brussels/en/security-prevention/emergency/emergency-numbers"],
  goA: ["Go Ask A Local – Wo in Brüssel übernachten", "https://goaskalocal.com/blog/where-to-stay-in-brussels"],
  vegW: ["Veggie Wayfarer – Wo in Brüssel übernachten", "https://veggiewayfarer.com/where-to-stay-in-brussels/"]
};

BX.trip = {
  chk: "2026-12",
  clim: {
    st: "Brüssel (Uccle), Mittel 1991–2020",
    hi: [6.1, 7.1, 10.9, 15.0, 18.4, 21.2, 23.2, 23.0, 19.5, 14.9, 9.9, 6.6],
    lo: [1.4, 1.5, 3.5, 6.0, 9.2, 12.0, 14.1, 13.9, 11.3, 8.1, 4.6, 2.1],
    rd: [19, 17, 16, 13, 15, 14, 14, 14, 14, 16, 18, 19],
    sun: [59, 73, 126, 171, 198, 199, 203, 192, 155, 113, 66, 49],
    best: [5, 6, 9],
    src: [Q.wikiEn, Q.irm]
  },
  bestX: "Am angenehmsten sind Mai, Juni und September: mild, lange hell und gut zum Laufen. Juli und August sind warm, dann haben manche Restaurants Betriebsferien. Regnen kann es in Brüssel das ganze Jahr, dafür gibt es viele Museen, Passagen und Cafés. Im Dezember lockt der Weihnachtsmarkt Plaisirs d'Hiver, Januar und Februar sind grau, aber ruhig.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  book: [
    {k: "horta", i: "museum", n: "Horta-Museum",
      x: "Das Wohnhaus von Victor Horta ist klein, darum brauchst du ein Zeitfenster, das du vorher online buchst. Eintritt 14 €.",
      when: "ein bis zwei Wochen vorher", lead: 14,
      url: "https://www.hortamuseum.be/en/reservation-en", ul: "Zeitfenster buchen",
      also: "Wochentags erst ab 14 Uhr, am Wochenende ab 11 Uhr, montags zu. Nicht in der Brussels Card enthalten.",
      src: [Q.hortaV, Q.hortaB, Q.cardT]},
    {k: "ato", i: "ticket", n: "Atomium", far: "im Norden, Metro 6 bis Heysel",
      x: "Mit Online-Ticket sparst du dir die Kassenschlange. Eintritt rund 17 €, als Zusatz zur Brussels Card 14 €. Vom 18. Januar bis 5. Februar 2027 ist das Atomium geschlossen.",
      when: "ein paar Tage vorher", lead: 3,
      url: "https://atomium.be/tickets", ul: "Tickets online",
      also: "Mini-Europe nebenan macht Winterpause und öffnet laut Parkland Voyage wieder am 6. März 2027.",
      warn: "Quellen nennen 17 € oder 17,95 €.",
      src: [Q.atoT, Q.cardT]},
    {k: "card", i: "ticket", n: "Brussels Card",
      x: "24 Stunden 41 €, 48 Stunden 53 €, 72 Stunden 59 €. Damit sind die meisten großen Museen frei. Nahverkehr (9 €, 16,95 € oder 21,50 €) und Atomium (14 €) kosten extra. Lohnt sich ab etwa drei Museen am Tag.",
      when: "vor Ort oder online",
      url: "https://shop.brusselscard.be/en", ul: "Brussels Card kaufen",
      warn: "Die Zahl der enthaltenen Museen wird mit 40 bis 49 angegeben.",
      src: [Q.cardV, Q.cardT]},
    {k: "kanal", i: "museum", n: "KANAL – Centre Pompidou",
      x: "Das neue Museum für moderne Kunst hat am 28. November 2026 eröffnet. Eintritt 18 €. In den ersten Monaten ist mit Andrang zu rechnen, also besser online buchen.",
      when: "ein paar Tage vorher", lead: 5,
      url: "https://kanal.brussels/en/adults", ul: "Tickets und Preise",
      also: "Montags und dienstags zu, donnerstags bis 22 Uhr.",
      src: [Q.kanT, Q.kanB]},
    {k: "serres", i: "ticket", n: "Königliche Gewächshäuser Laeken", m: [4, 5],
      x: "Sie öffnen nur im Frühling für etwa drei Wochen, 2026 ab dem 17. April. Der Termin für 2027 stand Ende 2026 noch nicht fest. Tickets gibt es online, und sie sind schnell weg.",
      when: "sobald der Verkauf startet, meist im März", lead: 30,
      url: "https://www.monarchie.be/fr/patrimoine/serres-royales-de-laeken", ul: "Termine beim Königshaus",
      src: [Q.serV, Q.serM]},
    {k: "omme", i: "ticket", n: "Ommegang auf der Grand-Place", m: [6, 7],
      x: "Am 30. Juni und 2. Juli 2027 zieht der historische Festzug durch die Stadt. Für die Vorstellung auf der Grand-Place brauchst du ein Tribünenticket, der Umzug auf der Straße ist kostenlos.",
      when: "einige Wochen vorher", lead: 60,
      url: "https://ommegang.be/en", ul: "Zum Ommegang",
      warn: "Die Termine 2027 nennt bisher nur der Veranstalter.",
      src: [Q.omm, Q.ommB]},
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Die Lokale mit Abzeichen von Michelin, Gault&Millau oder Le Fooding sind abends oft voll. Sterneküche ein paar Wochen vorher buchen, für Bistros reichen meist einige Tage.",
      when: "einige Tage bis Wochen vorher", lead: 14},
    {k: "bett", i: "bed", n: "Unterkunft unter der Woche", tip: true,
      x: "Brüssel ist eine Stadt der Geschäftsreisen. Hotels sind darum unter der Woche oft teurer als am Wochenende und im August. Zur Weihnachtsmarktzeit früh buchen.",
      when: "möglichst früh", lead: 45}
  ],

  stay: [
    {k: "zentrum", n: "Grand-Place & Altstadt", area: "zentrum", fit: "Erster Besuch, kurzer Aufenthalt",
      pro: ["Fast alles Bekannte zu Fuß erreichbar", "Zentralbahnhof um die Ecke"],
      con: ["Sehr touristisch, viele teure Lokale für Durchreisende", "Abends und am Wochenende laut"],
      src: [Q.goA, Q.vegW]},
    {k: "catherine", n: "Sainte-Catherine & Dansaert", area: "catherine", fit: "Gut essen und ausgehen",
      pro: ["Lebendig, viele gute Restaurants und Bars", "Nur wenige Minuten zu Fuß zur Grand-Place"],
      con: ["Rund um die Bars nachts laut", "Im Dezember steht hier der Weihnachtsmarkt"],
      src: [Q.goA, Q.vegW]},
    {k: "sablon", n: "Sablon", area: "royal", fit: "Ruhig und elegant, nahe an den Museen",
      pro: ["Schönes, ruhiges Viertel mit Schokoladenläden und Antiquitäten", "Magritte-Museum und Königspalast zu Fuß"],
      con: ["Teurer als andere Viertel", "Kaum Nachtleben"],
      src: [Q.goA, Q.vegW]},
    {k: "ixelles", n: "Ixelles & Châtelain", area: "ixelles", fit: "Wohnen wie die Brüsseler",
      pro: ["Grüne Straßen mit Jugendstilhäusern", "Viele Cafés, Weinbars und kleine Läden"],
      con: ["35 bis 40 Minuten zu Fuß ins Zentrum, sonst Tram oder Bus"],
      src: [Q.goA, Q.vegW]},
    {k: "gilles", n: "Saint-Gilles", area: "gilles", fit: "Kleineres Budget, junges Viertel",
      pro: ["Günstiger, bunt und voller Bars rund um den Parvis", "Horta-Museum in der Nähe"],
      con: ["Teilweise rau, die Gegend direkt am Bahnhof Midi besser meiden"],
      src: [Q.goA, Q.vegW]},
    {k: "eu", n: "Europaviertel", area: "eu", fit: "Wochenendpreise, ruhige Nächte",
      pro: ["Sicher und gepflegt", "Museen und Jubelpark vor der Tür"],
      con: ["Abends und am Wochenende wie ausgestorben"],
      src: [Q.goA, Q.vegW]}
  ],
  stayNote: "Unsere Empfehlung beim ersten Besuch: Sainte-Catherine oder Sablon. Beide liegen zentral, aber nicht mitten im größten Trubel.",

  sec: [
    {k: "anreise", i: "train", t: "Anreise, Parken, Gepäck", items: [
      {h: "Mit dem Zug aus Köln", x: "Eurostar und ICE fahren von Köln direkt nach Brüssel-Midi, die Fahrt dauert knapp zwei Stunden. Früh gebucht gibt es Tickets ab etwa 19 €.", src: [Q.zugK, Q.zugKt]},
      {h: "Mit dem Zug aus Frankfurt", x: "Direkte ICE brauchen rund drei Stunden, es gibt etwa sieben bis acht am Tag.", src: [Q.zugF, Q.zugF2]},
      {h: "Welcher Bahnhof?", x: "~Fernzüge halten in Brüssel-Midi. Von dort kommst du mit fast jedem Regionalzug in wenigen Minuten zum Zentralbahnhof, der näher an der Grand-Place liegt."},
      {h: "Mit dem Auto: Umweltzone", x: "Ganz Brüssel ist Umweltzone, rund um die Uhr. Seit 2026 brauchen Diesel mindestens Euro 6 und Benziner mindestens Euro 3. Autos mit ausländischem Kennzeichen musst du vorher kostenlos auf lez.brussels anmelden, die deutsche Plakette zählt nicht. Nach dem ersten Verstoß kommt eine Verwarnung, danach kostet es 350 €. Für zu alte Autos gibt es einen Tagespass für 35 €.", warn: "Euro-Normen und Verwarnung bestätigen beide Quellen. Anmeldung, Bußgeldhöhe und Tagespass nennt der ADAC.", src: [Q.lezA, Q.lezB]},
      {h: "Parken", x: "~Im Zentrum ist Parken teuer und eng. Entspannter ist ein Hotel mit Garage oder ein Parkhaus am Stadtrand mit Metro-Anschluss."},
      {h: "Gepäck abgeben", x: "Schließfächer der Bahn gibt es in den Bahnhöfen Central, Midi, Nord und Luxembourg.", src: [Q.gepV, Q.gepS]}
    ]},
    {k: "vorort", i: "ticket", t: "Tickets und Karten", items: [
      {h: "Metro, Tram und Bus", x: "Halt einfach deine Bankkarte oder dein Handy an das Lesegerät. Eine Fahrt kostet 2,40 €, Umsteigen ist 60 Minuten lang frei, und am Tag zahlst du nie mehr als 8,50 €. Bei jedem Einstieg neu anhalten, immer mit derselben Karte.", src: [Q.stib, Q.stibO]},
      {h: "Vom Flughafen", x: "Der Flughafenbus 12 kostet kontaktlos 7,90 €, das zählt nicht zur Tagesgrenze.", src: [Q.stib, Q.stibO]},
      {h: "Brussels Card", x: "41, 53 oder 59 € für 24, 48 oder 72 Stunden. Rechnet sich bei etwa drei Museen am Tag. Nahverkehr und Atomium kosten extra.", src: [Q.cardV, Q.cardT]},
      {h: "Kostenlos", x: "Das Parlamentarium und das Haus der Europäischen Geschichte kosten keinen Eintritt. Am ersten Mittwoch im Monat sind ab 13 Uhr die Königlichen Museen der Schönen Künste und das Magritte-Museum frei.", src: [["be.brussels – Kostenlose Museen", "https://be.brussels/en/leisure-events-sports/leisure-free/free-museums"], Q.bm]},
      {h: "Welche Karte wann?", x: "~Willst du an einem Tag nur ein oder zwei Museen sehen, reichen Einzeltickets und die Bankkarte in der Metro. Bei Regenwetter mit drei Museen am Tag lohnt sich die Brussels Card."}
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten und Feiertage", items: [
      {h: "Museen", x: "Montags haben fast alle Museen zu, darunter die Schönen Künste, Magritte, das Musikinstrumentenmuseum und das Comicmuseum. Offen haben montags das Parlamentarium und das Haus der Europäischen Geschichte, beide ab 13 Uhr.", src: [Q.bm, ["Europäisches Parlament – Parlamentarium", "https://visiting.europarl.europa.eu/en/visitor-offer/brussels/parlamentarium"]]},
      {h: "Läden", x: "~Die meisten Geschäfte öffnen Montag bis Samstag etwa von 10 bis 18 Uhr. Sonntags ist vieles zu, offen haben oft die Galeries Royales und Läden in den Marollen."},
      {h: "Feiertage 2027", x: "1.1., Ostermontag 29.3., 1.5., Christi Himmelfahrt 6.5., Pfingstmontag 17.5., Nationalfeiertag 21.7., 15.8., 1.11., 11.11. und 25.12.", src: [Q.ftA, Q.ftB]}
    ]},
    {k: "essen", i: "fork", t: "Essen gehen und Trinkgeld", items: [
      {h: "Trinkgeld", x: "Die Bedienung ist im Preis enthalten, Trinkgeld ist keine Pflicht. Üblich sind im Restaurant etwa 5 bis 10 %, in Bars rundest du auf.", src: [Q.tipV, Q.tipB]},
      {h: "Küchenzeiten", x: "~Viele Küchen haben nur von 12 bis 14.30 Uhr und ab 18.30 Uhr offen. Dazwischen helfen Frittenbude, Waffel oder Brasserie."}
    ], phrases: [
      ["Guten Tag", "Bonjour", "bohn-schuhr"],
      ["Danke", "Merci", "mär-ssi"],
      ["Bitte (wenn du etwas möchtest)", "S'il vous plaît", "ssil wu plä"],
      ["Ein Bier, bitte", "Une bière, s'il vous plaît", "ün bjähr, ssil wu plä"],
      ["Die Rechnung, bitte", "L'addition, s'il vous plaît", "la-dissjoh, ssil wu plä"],
      ["Sprechen Sie Deutsch oder Englisch?", "Vous parlez allemand ou anglais ?", "wu par-leh all-mah u ang-glä"]
    ], lang: "fr-FR"},
    {k: "geld", i: "coin", t: "Geld und Tagesbudget", items: [
      {h: "Was kostet ein Tag?", x: "Grobe Richtwerte: Cappuccino um 3,80 €, einfaches Essen 18–20 €, Abendessen für zwei im mittleren Restaurant 70–80 €, Bier vom Fass 0,5 l um 5 €, Fahrt mit Metro oder Tram 2,40 €.", warn: "Durchschnittswerte aus Nutzerangaben, keine amtlichen Preise. Die Quellen nennen Pfund und Dollar, umgerechnet.", src: [Q.wise, Q.living]},
      {h: "Bar oder Karte?", x: "~Mit Karte kommst du fast überall durch. Für Flohmarkt, Frittenbude und kleine Kneipen solltest du etwas Bargeld dabeihaben."}
    ]},
    {k: "technik", i: "plug", t: "Handy, Strom, Wasser", items: [
      {h: "Handy und Internet", x: "In der EU telefonierst und surfst du zu deinen Heimatpreisen, mindestens bis 2032.", src: [Q.roam1, Q.roam2]},
      {h: "Steckdosen", x: "Deutsche Stecker passen, die Spannung ist mit 230 Volt gleich. Du brauchst keinen Adapter.", src: [Q.plugA, Q.plugB]},
      {h: "Leitungswasser", x: "Du kannst es bedenkenlos trinken, es wird streng kontrolliert.", src: [Q.water, Q.waterV]}
    ]},
    {k: "barriere", i: "access", t: "Barrierefreiheit", items: [
      {h: "Unterwegs", x: "Etwa die Hälfte der Metro-Stationen hat Aufzüge, zwischen Bahnsteig und Zug bleibt aber oft eine Stufe. Hilfe mit einer Rampe kannst du bei der STIB anmelden. In der Altstadt gibt es viel Kopfsteinpflaster, und zwischen Unter- und Oberstadt geht es steil hinauf.", src: [Q.barV, Q.barW]},
      {h: "Bequem nach oben", x: "~Der kostenlose gläserne Aufzug bringt dich von den Marollen hinauf zur Place Poelaert am Justizpalast."}
    ]},
    {k: "sicher", i: "shield", t: "Einreise und Notfall", items: [
      {h: "Ausweis", x: "Für Deutsche reicht der Personalausweis.", src: [Q.ausA, Q.ausE]},
      {h: "Notrufnummern", x: "112 für Rettung und Feuerwehr, 101 für die Polizei.", src: [Q.notV, Q.notR]},
      {h: "Taschendiebe", x: "~Pass in vollen Metros, rund um die Grand-Place und am Bahnhof Midi gut auf Handy und Tasche auf."}
    ]}
  ],
  pack: ["Personalausweis und Krankenversicherungskarte", "Regenjacke oder Schirm, zu jeder Jahreszeit", "Bequeme Schuhe für Kopfsteinpflaster", "Kontaktlose Bankkarte oder Handy für Metro und Tram"],

  closed: [
    {wd: 1, x: "Fast alle Museen haben zu. Parlamentarium und Haus der Europäischen Geschichte öffnen um 13 Uhr."},
    {m: [1, 2], n: "Stadtmuseum an der Grand-Place", x: "Vom 4. Januar bis 1. März 2027 geschlossen."},
    {m: [1, 2], n: "Atomium", x: "Vom 18. Januar bis 5. Februar 2027 geschlossen."}
  ],
  cal: [],
  hol: [["01-01","Neujahr"],["05-01","Tag der Arbeit"],["07-21","Belgischer Nationalfeiertag"],["08-15","Mariä Himmelfahrt"],["11-01","Allerheiligen"],["11-11","Waffenstillstand 1918"],["12-25","Weihnachten"]],
  holMove: ["osterm", "himmelf", "pfingstm"]
};
}
