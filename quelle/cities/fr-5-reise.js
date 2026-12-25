/* ---------- Freiburg: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. Inlandsreise, darum ohne Roaming und Stecker. */
{
const VF = "https://visit.freiburg.de/en/";
const Q = {
  wikiEn: ["Wikipedia (en) – Freiburg, Klimatabelle 1991–2020", "https://en.wikipedia.org/wiki/Freiburg_im_Breisgau"],
  wdienst: ["wetterdienst.de – Klima Freiburg", "https://www.wetterdienst.de/Deutschlandwetter/Freiburg_im_Breisgau/Klima/"],
  rvf: ["RVF – Tarifanpassung zum 1.1.2027", "https://www.rvf.de/aktuelles/tarifanpassung"],
  wel: ["RVF – WelcomeKarte", "https://www.rvf.de/en/fahrkarten-tarife/einzel-tageskarten/3-day-welcomekarte"],
  mus: ["Museen Freiburg – Besuch planen", "https://museen.freiburg.de/your-visit"],
  sil: ["Schauinslandbahn – Betriebszeiten", "https://www.schauinslandbahn.de/de/informationen/betriebszeiten"],
  silA: ["alpinaloewen.de – Schauinsland", "https://alpinaloewen.de/en/things-to-do/schauinsland-freiburg/"],
  uz: ["vignetdirect – Umweltzone Freiburg", "https://www.vignetdirect.com/de/umweltzonen/umweltzone-freiburg"],
  uzL: ["Bekanntmachung: neuer Luftreinhalteplan Freiburg (2025)", "https://www.simonswald.de/fileadmin/Dateien/Dateien/Verwaltung/Oeffentliche_Bekanntmachungen/2025-04-22_Bekanntmachung_Luftreinhalteplan__Freiburg_Inkrafttreten.pdf"],
  pr: ["Stadt Freiburg – Park and Ride", "https://www.freiburg.de/pb/2072928.html"],
  gepB: ["DB – Schließfächer Freiburg Hbf", "https://www.bahnhof.de/freiburg-breisgau-hbf/schliessfaecher"],
  gepS: ["Stasher – Gepäckaufbewahrung Freiburg", "https://stasher.com/de/gepackaufbewahrung/germany/freiburg-im-breisgau"],
  ihkK: ["IHK Konstanz – Ladenschluss", "https://www.ihk.de/konstanz/recht-und-steuern/handel-wettbewerb/ladenschlusszeiten/ladenschlussgesetz15882-1672062"],
  ihkS: ["IHK Stuttgart – Ladenschluss", "https://www.ihk.de/stuttgart/fuer-unternehmen/recht-und-steuern/gewerberecht/ladenschluss1-676906"],
  ft: ["kalenderpedia – Feiertage Baden-Württemberg 2027", "https://www.kalenderpedia.de/feiertage/feiertage-baden-wuerttemberg-2027.html"],
  ftS: ["schnelle-online – Kalender 2027 Baden-Württemberg", "https://www.schnelle-online.info/BW-Baden-Wuerttemberg/Kalender-2027.html"],
  numbeo: ["Numbeo – Lebenshaltungskosten Freiburg (Dez. 2026)", "https://www.numbeo.com/cost-of-living/in/Freiburg-im-Breisgau"],
  living: ["livingcost.org – Freiburg", "https://livingcost.org/cost/germany/freiburg-im-breisgau"],
  tb1: ["Freiburg Tourismus – Trinkwasserbrunnen Rathausplatz", VF + "trinkwasserbrunnen-rathausplatz"],
  tb2: ["Freiburg Tourismus – Trinkwasserbrunnen Oberlinden", VF + "trinkwasserbrunnen-oberlinden"],
  acc: ["Freiburg Tourismus – Barrierefrei unterwegs", VF + "info/service/accessibility"],
  st1: ["My Germany Vacation – Where to stay in Freiburg", "https://mygermanyvacation.com/where-to-stay-in-freiburg-im-breisgau/"],
  st2: ["wheretostayin.city – Freiburg", "https://www.wheretostayin.city/where-to-stay-in-freiburg"],
  ep: ["park-hirsch.de – Europa-Park Öffnungszeiten", "https://www.park-hirsch.de/europa-park/oeffnungszeiten/"],
  epO: ["Europa-Park – Pre-Opening und Saison", "https://www.europapark.de/en/theme-park/europa-park-pre-opening"],
  wf: ["Freiburger Weinfest", "https://weinfest.freiburg.de/"],
  bl: ["breisgau.live – Große Events 2027", "https://breisgau.live/breisgaunews/freiburg-diese-grossen-konzert-und-messe-events-steigen-2027"],
  fas: ["Freiburg Tourismus – Fasnetmendig-Umzug", VF + "grosser-fasnetmendigumzug"],
  muen: ["Freiburg Tourismus – Freiburger Münster", VF + "freiburg-muenster-cathedral"],
  muenH: ["Freiburger Münster", "https://www.freiburgermuenster.info/"],
  ihkR: ["IHK Karlsruhe – Rastatter Tunnel und neuer Fahrplan", "https://www.ihk.de/karlsruhe/fachthemen/verkehr/verkehr-aktuelles/inbetriebnahme-rastatter-tunnel-7259230"],
  db27: ["Deutsche Bahn – Update Fahrplan 2027", "https://www.deutschebahn.com/de/presse/presse-regional/pr-stuttgart-de/aktuell/presseinformationen/Update-Fahrplan-2027--14109164"]
};

FR.trip = {
  chk: "2026-12",
  clim: {
    st: "Freiburg, Mittel 1991–2020",
    hi: [5.6, 8.1, 12.3, 16.7, 20.7, 24.8, 26.4, 26.1, 21.6, 16.5, 9.8, 6.5],
    lo: [0.2, 1.1, 2.9, 5.7, 10.0, 13.7, 15.2, 14.9, 11.2, 8.1, 3.9, 1.3],
    rd: [15, 14, 14, 14, 16, 14, 14, 14, 12, 15, 15, 17],
    sun: [65, 92, 147, 181, 207, 233, 251, 234, 177, 115, 67, 56],
    best: [5, 6, 9, 10],
    src: [Q.wikiEn, Q.wdienst]
  },
  bestX: "Im Mai und Juni ist es warm und grün, im September und Oktober reifen die Trauben und die Straußwirtschaften sind offen. Juli und August können in der Stadt sehr heiß werden, dann hilft ein Ausflug auf den Schauinsland, dort ist es deutlich kühler. Ab Mitte November lockt der Weihnachtsmarkt. Im Schwarzwald liegt im Winter oft Schnee, während in der Stadt keiner fällt.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  book: [
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Die Sterne-Restaurants und kleinen Lokale mit Abzeichen in „Pause machen“ sind am Wochenende oft Wochen vorher voll. Reservier früh, Weinstuben ein paar Tage vorher.",
      when: "Sterne-Lokale einige Wochen vorher", lead: 28},
    {k: "epark", i: "ticket", n: "Europa-Park (wenn du hinwillst)", far: 1,
      x: "Tickets sind an ein Datum gebunden und an vollen Tagen ausverkauft, kauf sie vorher online. 2027 ist der Park vom 10. Januar bis 6. März zu, die Sommersaison läuft vom 20. März bis 24. September.",
      when: "sobald dein Tag feststeht", lead: 21,
      url: "https://www.europapark.de/", ul: "Tickets und Kalender",
      src: [Q.ep, Q.epO]},
    {k: "bett", i: "bed", n: "Unterkunft zu Weinfest, ZMF und Advent", tip: true, m: [7, 11, 12],
      x: "Anfang Juli zum Weinfest, zum Zelt-Musik-Festival und an den Adventswochenenden ist die Stadt voll. Dann früh buchen oder in Orten an der Bahn schlafen, etwa in Kirchzarten oder Breisach.",
      when: "möglichst früh", lead: 90}
  ],

  stay: [
    {k: "alt", n: "Altstadt", area: "muenster", fit: "Erster Besuch, kurzer Aufenthalt",
      pro: ["Münster, Gassen und Lokale direkt vor der Tür", "Fast alles zu Fuß"],
      con: ["Am Wochenende kann es nachts laut sein", "Wenige Parkplätze"],
      src: [Q.st1, Q.st2]},
    {k: "hbf", n: "Rund um den Hauptbahnhof", fit: "Anreise mit Zug, Ausflüge in die Umgebung",
      pro: ["Züge und Straßenbahnen vor der Tür", "Trotzdem nur ein kurzer Fußweg in die Altstadt"],
      con: ["Eher nüchterne Gegend mit Büros"],
      src: [Q.st1, Q.st2]},
    {k: "wiehre", n: "Wiehre", area: "wiehre", fit: "Ruhig und schön wohnen",
      pro: ["Ruhiges Viertel mit prächtigen Häusern aus dem 19. Jahrhundert", "Nah an Dreisam und Altstadt"],
      con: ["Weniger Restaurants als in der Altstadt", "Eher teuer"],
      src: [Q.st1, Q.st2]},
    {k: "stuehl", n: "Stühlinger", area: "stuehlinger", fit: "Junges Viertel, kleineres Budget",
      pro: ["Hinter dem Bahnhof, gut angebunden", "Echtes Alltagsleben mit Kneipen und Cafés"],
      con: ["Keine mittelalterlichen Gassen"],
      src: [Q.st1, Q.st2]},
    {k: "vauban", n: "Vauban", area: "aussen", far: 1, fit: "Familien, Interesse an grüner Stadt",
      pro: ["Ruhig und fast autofrei", "Mit der Straßenbahn direkt in die Stadt"],
      con: ["Ein Stück außerhalb"],
      src: [Q.st1, Q.st2]}
  ],
  stayNote: "Unsere Empfehlung beim ersten Besuch: Altstadt oder Bahnhofsnähe, für Ruhe die Wiehre.",

  sec: [
    {k: "anreise", i: "train", t: "Anreise, Parken, Gepäck", items: [
      {h: "Mit dem Zug", x: "Freiburg liegt an der Strecke Karlsruhe–Basel und hat ICE-Halte. Seit dem Fahrplanwechsel am 13. Dezember 2026 fahren die Fernzüge durch den neuen Rastatter Tunnel, und in Offenburg halten wieder stündlich ICE. Auf der Rheintalbahn wird aber weiter gebaut. Prüf deine Verbindung kurz vor der Fahrt, besonders von Mitte Mai bis Anfang Juli 2027.", src: [Q.ihkR, Q.db27]},
      {h: "Umweltplakette", x: "Die Umweltzone ist seit Mai 2025 aufgehoben. Du brauchst in Freiburg keine grüne Plakette mehr.", warn: "Manche älteren Seiten nennen die Umweltzone noch.", src: [Q.uz, Q.uzL]},
      {h: "Parken", x: "~Am entspanntesten parkst du auf einem Park-and-Ride-Platz am Stadtrand, etwa Paduaallee, Bissierstraße oder Munzinger Straße, und fährst mit der Straßenbahn hinein. In der Altstadt gibt es Parkhäuser, die Gassen selbst sind Fußgängerzone.", src: [Q.pr]},
      {h: "Gepäck abgeben", x: "Schließfächer gibt es im Hauptbahnhof an Gleis 1, in zwei Größen. Das große Fach fasst etwa einen großen Koffer.", src: [Q.gepB, Q.gepS]}
    ]},
    {k: "vorort", i: "ticket", t: "Tickets und Gästekarten", items: [
      {h: "Einzelfahrt und Tageskarte", x: "Ab 1. Januar 2027 kostet eine Einzelfahrt in der Stadt 3,20 € am Automaten und 2,70 € in der App, die Kurzstrecke 2,00 €. Die Tageskarte für die Stadt (Solo+) kostet 7,50 €. Das Deutschlandticket gilt in allen Bussen, Straßenbahnen und Regionalzügen.", warn: "Preise vom Verkehrsverbund selbst, ohne zweite Quelle.", src: [Q.rvf]},
      {h: "WelcomeKarte", x: "Drei Tage Bus und Bahn in der ganzen Region, dazu eine Berg- und Talfahrt mit der Schauinslandbahn und freier Eintritt in die städtischen Museen. Erwachsene zahlen 27 €, Kinder unter 15 Jahren 16 €.", src: [Q.wel, Q.mus]},
      {h: "Lohnt sich die Karte?", x: "~Ja, sobald du auf den Schauinsland willst: Allein die Seilbahn kostet hin und zurück 15 €. Schläfst du in einem Ferienort im Schwarzwald, frag den Gastgeber nach der KONUS-Karte, damit sind Bus und Regionalzug kostenlos."}
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten, Feiertage, Museen", items: [
      {h: "Läden", x: "Montag bis Samstag dürfen Geschäfte öffnen, wie sie wollen, die meisten schließen am frühen Abend. Sonntags und an Feiertagen ist zu. Am 24. Dezember ist um 14 Uhr Schluss.", src: [Q.ihkK, Q.ihkS]},
      {h: "Museen", x: "Die städtischen Museen sind Dienstag bis Sonntag von 10 bis 17 Uhr offen, an einem Abend pro Woche bis 19 Uhr. Montags ist zu. Unter 27 Jahren ist der Eintritt frei, auch mit der WelcomeKarte.", src: [Q.mus, Q.wel]},
      {h: "Schauinslandbahn", x: "Sie fährt täglich von 9 bis 17 Uhr, in den Sommerferien bis 18 Uhr. Vom 15. Februar bis 19. März 2027 ist sie wegen Revision geschlossen.", warn: "Die Revision steht nur beim Betreiber, bei Wind kann die Bahn auch sonst stehen.", src: [Q.sil, Q.silA]},
      {h: "Feiertage", x: "1.1., 6.1., Karfreitag, Ostermontag, 1.5., Christi Himmelfahrt, Pfingstmontag, Fronleichnam, 3.10., 1.11., 25. und 26.12.", src: [Q.ft, Q.ftS]}
    ]},
    {k: "geld", i: "coin", t: "Geld und Tagesbudget", items: [
      {h: "Was kostet ein Tag?", x: "Grobe Richtwerte: Cappuccino um 3,60 €, einfaches Essen um 15 €, Abendessen für zwei im mittleren Restaurant um 70 €, Bier um 4,75 €.", warn: "Durchschnittswerte aus Nutzerangaben (Numbeo Dez. 2026, livingcost in Dollar umgerechnet), keine amtlichen Preise.", src: [Q.numbeo, Q.living]}
    ]},
    {k: "technik", i: "plug", t: "Wasser", items: [
      {h: "Leitungswasser", x: "In der Altstadt stehen öffentliche Trinkbrunnen, etwa am Rathausplatz und in Oberlinden. Füll dort deine Flasche auf. Das Wasser aus den Bächle ist kein Trinkwasser.", src: [Q.tb1, Q.tb2]}
    ]},
    {k: "barriere", i: "access", t: "Barrierefreiheit", items: [
      {h: "Stufenlos durch die Stadt", x: "Freiburg Tourismus beschreibt einen 2,5 Kilometer langen, weitgehend stufenlosen Weg vom Hauptbahnhof über Rathausplatz und Münsterplatz zum Platz der Alten Synagoge. Straßenbahnen und Schauinslandbahn sind barrierefrei. Das Pflaster ist stellenweise holprig.", src: [Q.acc, ["Freiburg Tourismus – Barrierefreie Sehenswürdigkeiten", VF + "accessible-sights"]]}
    ]},
    {k: "sicher", i: "shield", t: "Ausflüge ins Ausland", items: [
      {h: "Ausweis nicht vergessen", x: "~Nach Colmar, Straßburg oder Basel nimmst du Personalausweis und Krankenversicherungskarte mit. In der Schweiz zahlst du mit Franken oder Karte, auf Schweizer Autobahnen brauchst du eine Vignette. Dort gelten auch die EU-Handytarife nicht automatisch, schalte Datenroaming im Zweifel aus."}
    ]}
  ],
  pack: ["Bequeme Schuhe, das Pflaster aus Rheinkieseln ist holprig", "Trinkflasche, Trinkbrunnen gibt es in der Altstadt", "Warme Schicht und Regenjacke für den Schwarzwald", "Personalausweis für Elsass und Schweiz"],

  closed: [{wd: [1], n: "Städtische Museen", x: "Montags geschlossen."}],
  cal: [
    {from: "2027-02-08", to: "2027-02-08", n: "Fasnetmendig", x: "Großer Narrenumzug durch die Altstadt ab 14 Uhr. Straßenbahnen fahren dann nur eingeschränkt durch die Innenstadt.", src: [Q.fas, Q.bl]},
    {from: "2027-07-01", to: "2027-07-06", n: "Weinfest auf dem Münsterplatz", x: "Jeden Abend voll und fröhlich, Hotels früh buchen.", src: [Q.wf, Q.bl]},
    {from: "2027-11-18", to: "2027-12-23", n: "Weihnachtsmarkt", x: "Am schönsten unter der Woche am Nachmittag.", src: [Q.bl]}
  ],
  hol: [["01-01","Neujahr"],["01-06","Heilige Drei Könige"],["05-01","Tag der Arbeit"],["10-03","Tag der Deutschen Einheit"],["11-01","Allerheiligen"],["12-25","1. Weihnachtstag"],["12-26","2. Weihnachtstag"]],
  holMove: ["karfr", "osterm", "himmelf", "pfingstm", "fronl"]
};
}
