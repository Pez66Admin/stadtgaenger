/* ---------- Innsbruck: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. */
{
const Q = {
  wikiEn: ["Wikipedia (en) – Innsbruck, Klimatabelle 1991–2020", "https://en.wikipedia.org/wiki/Innsbruck"],
  wikiDe: ["Wikipedia (de) – Innsbruck, Klima", "https://de.wikipedia.org/wiki/Innsbruck"],
  card: ["Innsbruck Tourismus – Innsbruck Card, Leistungen und Preise", "https://www.innsbruck.info/sehenswuerdigkeiten/innsbruck-card/attraktionen-und-preise.html"],
  cardO: ["ÖBB – Innsbruck Card", "https://www.oebb.at/de/tickets-kundenkarten/freizeit-urlaub/oebb-plus/tirol/innsbruck-card-neu"],
  wel: ["Innsbruck Tourismus – Welcome Card", "https://www.innsbruck.info/destination/unterkuenfte/welcome-card.html"],
  welE: ["Innsbruck Tourismus – Welcome Card (en)", "https://www.innsbruck.info/en/destinations/accommodation/welcome-card.html"],
  swa: ["Swarovski Kristallwelten – FAQ", "https://www.kristallwelten.swarovski.com/en/faq"],
  swaT: ["Innsbruck Tourismus – Swarovski Kristallwelten", "https://www.innsbruck.info/sehenswuerdigkeiten/i/swarovski-kristallwelten-wattens.html"],
  v4P: ["pixidia – Vierschanzentournee Innsbruck 2027", "https://pixidia.com/de/vierschanzentournee-innsbruck-2027/"],
  v4O: ["Vierschanzentournee – Tickets", "https://www.vierschanzentournee.com/news/tickets-for-the-anniversary-and-premiere-four-hills-tour"],
  v4Z: ["ZDFheute – Frauen-Vierschanzentournee 2026/27", "https://www.zdfheute.de/sport/wintersport/skispringen-vierschanzentournee-frauen-saison-2026-2027-100.html"],
  ambT: ["Innsbruck Tourismus – Schloss Ambras", "https://www.innsbruck.info/sehenswuerdigkeiten/i/schloss-ambras-innsbruck.html"],
  ambA: ["tirol.at – Schloss Ambras", "https://www.tirol.at/aktivitaeten/ausflugsziele/pois/schloss-ambras"],
  rail1: ["everyrail – München–Innsbruck mit dem Zug", "https://everyrail.com/trains/munich-to-innsbruck/"],
  rail2: ["Deutsche Bahn – Fahrplan 2027 (Bayern)", "https://www.deutschebahn.com/de/presse/presse-regional/pr-muenchen-de/aktuell/presseinformationen/Fahrplan-2027-stabile-Preise-neue-Sprinter-mehr-europaeische-Verbindungen-14065312"],
  adacVig: ["ADAC – Vignette und Maut Österreich", "https://www.adac.de/reise-freizeit/maut-vignette/oesterreich/"],
  gvVig: ["oesterreich.gv.at – Vignette", "https://www.oesterreich.gv.at/de/themen/mobilitaet/kfz/10/Vignette-und-Maut/Vignette-fuer-Fahrzeuge-bis-3%2C5-t"],
  park: ["Stadt Innsbruck – Parken", "https://www.innsbruck.gv.at/en/mobil/auto-fahrzeuge/parken"],
  parkO: ["ÖAMTC – Neue Parkregelung Innsbruck (Nov. 2026)", "https://www.oeamtc.at/news/tirol/innsbruck-neue-parkregelung-in-kraft-90243667"],
  gepO: ["ÖBB – Gepäckaufbewahrung am Bahnhof", "https://www.oebb.at/de/reiseplanung-services/am-bahnhof/gepaeckaufbewahrung"],
  gepB: ["ÖBB – Innsbruck Hauptbahnhof", "https://bahnhof.oebb.at/en/tirol/innsbruck-hauptbahnhof"],
  ftA: ["advantageaustria – Feiertage in Österreich", "https://www.advantageaustria.org/de/zentral/business-guide/reisen-nach-oesterreich/gut-zu-wissen/feiertage-und-ferientermine/feiertage-und-ferientermine.de.html"],
  ftB: ["absentify – Feiertage Österreich 2027", "https://absentify.com/public-holidays/austria/2027"],
  wko: ["WKO – Öffnungszeiten im Handel", "https://www.wko.at/handel/oeffnungszeiten-handel-und-abweichende-regelungen"],
  bmw: ["Wirtschaftsministerium – Öffnungszeiten", "https://www.bmwet.gv.at/Themen/Unternehmen/Gewerbe/Oeffnungszeiten.html"],
  wko8: ["WKO Kärnten – Öffnungszeiten 8. Dezember 2026", "https://www.wko.at/ktn/handel/oeffnungszeiten-8.-dezember-2026"],
  we8: ["weekend.at – Geschäfte am 8. Dezember", "https://www.weekend.at/chronik/8-dezember-feiertag-geschafte-offen"],
  tipT: ["Stiftung Warentest – Trinkgeld im Ausland", "https://www.test.de/Urlaub-So-viel-Trinkgeld-ist-im-Ausland-ueblich-5493141-0/"],
  tipTT: ["Tiroler Tageszeitung – So viel Trinkgeld ist angemessen", "https://www.tt.com/artikel/30854917/gut-zu-wissen-so-viel-trinkgeld-ist-in-anderen-laendern-angemessen"],
  numbeo: ["Numbeo – Lebenshaltungskosten Innsbruck", "https://www.numbeo.com/cost-of-living/in/Innsbruck"],
  living: ["livingcost.org – Innsbruck", "https://livingcost.org/cost/austria/innsbruck"],
  roam1: ["Europäisches Parlament – Roam like at home", "https://www.europarl.europa.eu/topics/en/article/20211015STO15005/roam-like-at-home-no-roaming-charges-for-travel-in-eu"],
  roam2: ["Bundeskanzleramt AT – Roaming bis 2032", "https://www.bundeskanzleramt.gv.at/themen/europa-aktuell/2021/roamlikeathome-roaming-regelung-wird-bis-2032-verlaengert-und-verbessert.html"],
  plugA: ["netzwelt – Reiseadapter Österreich", "https://www.netzwelt.de/reiseadapter/oesterreich.html"],
  plugB: ["netzwelt – Technik im Urlaub: Österreich", "https://www.netzwelt.de/technik-im-urlaub/oesterreich.html"],
  water: ["Innsbruck Tourismus – Wasser", "https://www.innsbruck.info/destination/reisetipps/wasser.html"],
  waterB: ["Innsbruck Tourismus – Vom Gipfel ins Glas", "https://www.innsbruck.info/blog/de/essen-trinken/vom-gipfel-ins-glas-der-weg-des-innsbrucker-wassers/"],
  barr: ["Innsbruck Tourismus – Barrierefreie Stadtrunde", "https://www.innsbruck.info/sehenswuerdigkeiten/m/barrierefreie-stadtrunde.html"],
  barrH: ["Innsbruck Tourismus – Barrierefreiheit Hofburg", "https://www.innsbruck.info/en/top-topics/accessible-innsbruck/accessible-sights-and-attractions/detail/infrastruktur/accessibility-at-the-imperial-palace-innsbruck.html"],
  aa: ["Auswärtiges Amt – Österreich", "https://www.auswaertiges-amt.de/de/ReiseUndSicherheit/oesterreichsicherheit/210962"],
  gvAus: ["oesterreich.gv.at – Personalausweis als Reisedokument", "https://www.oesterreich.gv.at/de/themen/persoenliche_dokumente_und_bestaetigungen/personalausweis/Seite.030700"],
  not: ["oesterreich.gv.at – Notrufnummern", "https://www.oesterreich.gv.at/de/themen/notfaelle_unfaelle_und_kriminalitaet/notrufnummern"],
  notG: ["gesundheit.gv.at – Notrufnummern", "https://www.gesundheit.gv.at/service/notruf/notrufnummern.html"],
  vt: ["voyagetips – Wo in Innsbruck übernachten", "https://www.voyagetips.com/de/innsbruck-unterkunft/"],
  ej: ["easyJet – Where to stay in Innsbruck", "https://www.easyjet.com/en/traveller/where-to-stay/innsbruck/"]
};

IB.trip = {
  chk: "2026-12",
  clim: {
    st: "Innsbruck, Mittel 1991–2020",
    hi: [3.9, 7.2, 11.7, 16.5, 20.2, 24.0, 24.7, 24.3, 20.6, 15.5, 9.3, 4.1],
    lo: [-4.5, -3.6, 0.4, 4.2, 8.2, 12.0, 13.1, 13.0, 9.6, 5.2, 0.5, -3.4],
    rd: [8, 7, 9, 9, 12, 13, 14, 13, 10, 9, 8, 9],
    sun: [100, 123, 165, 183, 206, 198, 231, 212, 183, 163, 101, 83],
    best: [5, 6, 9, 10],
    src: [Q.wikiEn, Q.wikiDe]
  },
  bestX: "Zum Laufen in der Stadt und für Ausflüge auf die Nordkette passen Mai, Juni, September und Oktober: angenehm warm und oft klare Sicht. Juli und August sind die wärmsten, aber auch die regenreichsten Monate, mit Gewittern am Nachmittag. Im Advent locken die Christkindlmärkte, im Januar und Februar ist es kalt, dafür liegt oben auf den Bergen Schnee.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  book: [
    {k: "swa", i: "museum", n: "Swarovski Kristallwelten", far: "in Wattens, ca. 20 km",
      x: "Vorab buchen musst du nicht. Mit dem Online-Ticket gehst du aber an der Kassenschlange vorbei und zahlst etwas weniger. In Schulferien und am Wochenende kann es trotzdem warten heißen.",
      when: "ein paar Tage vorher", lead: 3,
      url: "https://kristallwelten.swarovski.com/en/tickets", ul: "Tickets online",
      also: "Täglich 9–19 Uhr, letzter Einlass 18 Uhr. Der Shuttlebus ist in der Welcome Card nicht enthalten, in der Innsbruck Card schon.",
      src: [Q.swa, Q.swaT, Q.wel, Q.cardO]},
    {k: "v4", i: "ticket", n: "Vierschanzentournee am Bergisel", m: [12, 1],
      x: "Skispringen am Bergisel: 2. Januar 2027 erstmals die Frauen, 3. Januar die Männer. Tickets nur im offiziellen Online-Shop, im Stadion gibt es nur Stehplätze. Wiederverkaufsseiten sind nicht offiziell und oft teurer.",
      when: "möglichst früh", lead: 30,
      url: "https://www.vierschanzentournee.com", ul: "Zum Ticketshop",
      warn: "Preise nennt nur pixidia (14,45–109 €), die Termine beruhen auf dem FIS-Kalender.",
      src: [Q.v4P, Q.v4O, Q.v4Z]},
    {k: "card", i: "ticket", n: "Innsbruck Card (wenn keine Welcome Card)",
      x: "24 Stunden 69 €, 48 Stunden 79 €, 72 Stunden 89 €, Kinder ab 6 die Hälfte. Enthalten: Busse und Straßenbahnen in Innsbruck, der Hop-on-Hop-off-Bus Sightseer und einmal Nordkettenbahn hinauf und hinunter. Lohnt sich vor allem an Tagen mit Nordkette und mehreren Museen.",
      when: "vor Ort oder online", tip: false,
      url: "https://www.innsbruck.info/sehenswuerdigkeiten/innsbruck-card/innsbruck-card-kaufen.html", ul: "Innsbruck Card kaufen",
      warn: "Die ÖBB nennen für die 48-Stunden-Karte ab 1.5.2027 einen höheren Preis (91 €).",
      src: [Q.card, Q.cardO]},
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Die Lokale mit Michelin-, Gault&Millau- oder Falstaff-Abzeichen in „Pause machen“ sind abends oft voll. Reservier ein paar Tage vorher.",
      when: "einige Tage vorher", lead: 7},
    {k: "bett", i: "bed", n: "Unterkunft zur Advents- und Neujahrszeit", tip: true, m: [11, 12, 1],
      x: "Christkindlmärkte, Silvester und die Vierschanzentournee füllen die Stadt. Früh buchen, und am besten eine Unterkunft wählen, die die Welcome Card ausgibt.",
      when: "möglichst früh", lead: 60}
  ],

  stay: [
    {k: "alt", n: "Altstadt", area: "alt", fit: "Erster Besuch, kurzer Aufenthalt, Kultur",
      pro: ["Goldenes Dachl, Hofburg und Hofkirche zu Fuß", "Fußgängerzone mit Geschäften und Restaurants, im Winter mitten im Christkindlmarkt"],
      con: ["Zimmer oft klein, manche Häuser ohne Aufzug", "Fußgängerzone: das letzte Stück mit Gepäck zu Fuß", "Teurer: Hotels laut voyagetips ab etwa 130 € pro Nacht"],
      src: [Q.vt, Q.ej]},
    {k: "inn", n: "Mariahilf, St. Nikolaus und Hötting", area: "inn", fit: "Ruhiger wohnen, trotzdem zentral",
      pro: ["Ruhiger und wohnlicher, nur über den Inn zur Altstadt", "Nahe an der Hungerburgbahn zur Nordkette, Blick auf Altstadt und Berge"],
      con: ["Weiter oben in Hötting steile Straßen und wenige Hotels"],
      src: [Q.vt, Q.ej]},
    {k: "wilten", n: "Wilten und rund um den Hauptbahnhof", area: "wilten", fit: "Anreise mit Zug, kleineres Budget",
      pro: ["Günstigere Hotels und Pensionen nahe am Hauptbahnhof", "Lebendiges Viertel mit eigenen Läden und Lokalen"],
      con: ["Zur Altstadt 15 bis 20 Minuten zu Fuß oder mit der Straßenbahn", "Zimmer an den Gleisen und an den Viaduktbögen können laut sein, dort ist am Wochenende lange Nachtleben"],
      src: [Q.vt, Q.ej]},
    {k: "igls", n: "Igls", far: "am Mittelgebirge, ca. 20 Min. mit dem Bus", fit: "Ruhe, Wellness, Wandern am Patscherkofel",
      pro: ["Ruhig, Wellnesshotels und Blick über die Stadt", "Patscherkofel vor der Tür"],
      con: ["Rund 20 Minuten mit dem Bus ins Zentrum", "Für Ausflüge in die Täler hilft ein Auto"],
      src: [Q.ej, Q.vt]}
  ],
  stayNote: "Unsere Empfehlung beim ersten Besuch: Altstadt oder Mariahilf, mit Zug und kleinerem Budget Wilten, für Ruhe und Natur Igls.",

  sec: [
    {k: "anreise", i: "train", t: "Anreise, Parken, Gepäck", items: [
      {h: "Mit dem Zug", x: "Von München fährt der Railjet etwa alle zwei Stunden direkt nach Innsbruck. Seit dem Fahrplanwechsel am 13. Dezember 2026 dauert die Fahrt rund 1 Stunde 45 Minuten. Dazu kommen einzelne ICE-Verbindungen. Sparpreise der ÖBB gibt es bis zu sechs Monate vorher.", src: [Q.rail1, Q.rail2]},
      {h: "Mit dem Auto", x: "Auf Österreichs Autobahnen brauchst du eine Vignette: 10 Tage kosten 12,80 € (2026), ab 2027 gibt es sie nur noch digital, an das Kennzeichen gebunden.", src: [Q.adacVig, Q.gvVig]},
      {h: "Parken", x: "Die Innenstadt ist Kurzparkzone (90 oder 180 Minuten) und kostet Montag bis Freitag 8–21 Uhr, Samstag 8–18 Uhr. In Parkstraßen mit grünem „P“ darfst du ohne Zeitlimit parken. Bezahlt wird mit Münzen am Automaten oder per Handy-Parken. In den neuen grünen Zonen kosten 30 Minuten 1,10 €, der ganze Tag 9 € (seit 2.11.2026). Am entspanntesten: Parkhaus oder Park & Ride an einem ÖBB-Bahnhof, dort ist das Parken im Zugticket enthalten.", src: [Q.park, Q.parkO]},
      {h: "Gepäck abgeben", x: "Am Innsbrucker Hauptbahnhof gibt es Schließfächer der ÖBB. Die Preise siehst du bei der Buchung am Fach. Der Bahnhof hat Aufzüge und Rolltreppen.", src: [Q.gepO, Q.gepB]}
    ]},
    {k: "vorort", i: "ticket", t: "Tickets und Gästekarten", items: [
      {h: "Welcome Card (gratis)", x: "Ab zwei Nächten in einer Partnerunterkunft bekommst du sie kostenlos. Damit fährst du gratis mit allen Bussen und Straßenbahnen in Innsbruck und mit den Regionalzügen in der Region Innsbruck. Nicht dabei sind der Sightseer-Bus, die Hungerburgbahn und der Shuttle zu den Swarovski Kristallwelten. Ab drei Nächten gibt es die Welcome Card Plus mit Fahrten bei teilnehmenden Bergbahnen.", src: [Q.wel, Q.welE]},
      {h: "Innsbruck Card", x: "Zum Kaufen, 24/48/72 Stunden für 69/79/89 €. Mit Nahverkehr, Sightseer und einer Berg- und Talfahrt mit der Nordkettenbahn. Lohnt sich an vollen Sightseeing-Tagen.", src: [Q.card, Q.cardO]},
      {h: "Welche Karte wann?", x: "~Wohnst du zwei Nächte oder länger, reicht oft die Welcome Card. Für den Tag mit Nordkette, Hofburg und Ambras rechnet sich zusätzlich die Innsbruck Card für 24 Stunden."}
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten und Feiertage", items: [
      {h: "Läden", x: "Geschäfte dürfen Montag bis Freitag 6–21 Uhr und Samstag 6–18 Uhr öffnen. Sonntags und an Feiertagen ist grundsätzlich zu, Ausnahmen gibt es etwa an Bahnhöfen.", src: [Q.wko, Q.bmw]},
      {h: "Feiertage", x: "1.1., 6.1., Ostermontag, 1.5., Christi Himmelfahrt, Pfingstmontag, Fronleichnam, 15.8., 26.10., 1.11., 8.12., 25. und 26.12. Am 8. Dezember dürfen Geschäfte trotzdem von 10 bis 18 Uhr öffnen, viele tun das.", src: [Q.ftA, Q.ftB, Q.wko8, Q.we8]},
      {h: "Schloss Ambras", x: "Täglich 10–17 Uhr, im November aber ganz geschlossen.", src: [Q.ambT, Q.ambA]}
    ]},
    {k: "essen", i: "fork", t: "Essen gehen und Trinkgeld", items: [
      {h: "Trinkgeld", x: "Im Restaurant ist ein Trinkgeld von etwa 10 % üblich. Beim Bezahlen sagst du gleich den aufgerundeten Betrag.", warn: "Stiftung Warentest nennt 10–15 %, die Tiroler Tageszeitung als Faustregel für Europa etwa 10 %.", src: [Q.tipT, Q.tipTT]}
    ]},
    {k: "geld", i: "coin", t: "Geld und Tagesbudget", items: [
      {h: "Was kostet ein Tag?", x: "Grobe Richtwerte: Cappuccino 3,50–4,50 €, Mittagsmenü oder einfaches Essen um 15 €, Abendessen für zwei im mittleren Restaurant 60–75 €, Bier 0,5 l 4,50–5 €, Einzelfahrt mit Bus oder Tram um 3 €.", warn: "Durchschnittswerte aus Nutzerangaben (Numbeo, livingcost), keine amtlichen Preise. livingcost nennt Dollar, umgerechnet.", src: [Q.numbeo, Q.living]}
    ]},
    {k: "technik", i: "plug", t: "Handy, Strom, Wasser", items: [
      {h: "Handy und Internet", x: "In der EU telefonierst und surfst du zu deinen Heimatpreisen, mindestens bis 2032.", src: [Q.roam1, Q.roam2]},
      {h: "Steckdosen", x: "Gleiche Steckdosen und 230 Volt wie in Deutschland, du brauchst keinen Adapter.", src: [Q.plugA, Q.plugB]},
      {h: "Leitungswasser", x: "Innsbrucks Leitungswasser ist Quellwasser aus den Bergen und bestens trinkbar, auch an den öffentlichen Trinkbrunnen. Ist ein Brunnen nicht trinkbar, steht ein Schild dran.", src: [Q.water, Q.waterB]}
    ]},
    {k: "barriere", i: "access", t: "Barrierefreiheit", items: [
      {h: "Barrierefreie Stadtrunde", x: "Innsbruck Tourismus beschreibt eine rollstuhltaugliche Runde von 1,6 km (etwa 30 Minuten) ab der Hofburg. Die Museen an der Strecke sind barrierefrei. Die zentralsten Behindertenparkplätze liegen am Rennweg bei der Hofburg.", src: [Q.barr, Q.barrH]}
    ]},
    {k: "sicher", i: "shield", t: "Einreise und Notfall", items: [
      {h: "Ausweis", x: "Für Deutsche reicht der Personalausweis.", src: [Q.aa, Q.gvAus]},
      {h: "Notrufnummern", x: "112 Euro-Notruf, 144 Rettung, 133 Polizei, 122 Feuerwehr, 140 Bergrettung, 141 Ärztenotdienst.", src: [Q.not, Q.notG]}
    ]}
  ],
  pack: ["Personalausweis und Krankenversicherungskarte", "Bequeme Schuhe, für die Nordkette mit gutem Profil", "Trinkflasche (Leitungswasser ist Quellwasser)", "Warme Schicht für oben am Berg, dort ist es deutlich kühler"],

  closed: [{m: [11], n: "Schloss Ambras", x: "Im November geschlossen."}],
  cal: [
    {from: "2027-01-02", to: "2027-01-03", n: "Vierschanzentournee am Bergisel", x: "2.1. Frauen, 3.1. Männer. Stadt und Hotels sind voll.", src: [Q.v4P, Q.v4Z]}
  ],
  hol: [["01-01","Neujahr"],["01-06","Heilige Drei Könige"],["05-01","Staatsfeiertag"],["08-15","Mariä Himmelfahrt"],["10-26","Nationalfeiertag"],["11-01","Allerheiligen"],["12-08","Mariä Empfängnis (Läden 10–18 Uhr offen)"],["12-25","Christtag"],["12-26","Stephanitag"]],
  holMove: ["osterm", "himmelf", "pfingstm", "fronl"]
};
}
