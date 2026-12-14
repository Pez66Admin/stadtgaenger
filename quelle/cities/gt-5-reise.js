/* ---------- George Town (Penang): Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Gemeinsame Malaysia-Infos in 0-my-reise.js.
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. */
{
const Q = Object.assign({}, MYQ, {
  wikiEn: ["Wikipedia (en) – George Town, Penang, Klimatabelle (Flughafen 1991–2020)", "https://en.wikipedia.org/wiki/George_Town,_Penang"],
  wikiDe: ["Wikipedia (de) – George Town (Penang), Klima", "https://de.wikipedia.org/wiki/George_Town_(Penang)"],
  aa: MYQ.aa,
  bus: ["Trip.com – Rapid Penang Bus Guide (geprüft Nov. 2026)", "https://my.trip.com/guide/transport/rapid-penang-bus-guide.html"],
  busW: ["Wikipedia – Bus routes in Penang", "https://en.wikipedia.org/wiki/List_of_bus_routes_in_Penang"],
  ptt: ["Penang Travel Tips – George Town oder Batu Ferringhi", "https://www.penang-traveltips.com/malaysia/penang/george-town-batu-ferringhi-where-best-to-stay.htm"],
  aaStay: ["AirAsia – Where to stay in Penang", "https://www.airasia.com/blog/malaysia/penang/where-to-stay-in-penang/"]
});

GT.trip = {
  chk: "2026-12",
  clim: {
    st: "Penang (Flughafen), Mittel 1991–2020",
    hi: [31.9, 32.4, 32.6, 32.3, 32.1, 32.0, 31.6, 31.4, 31.1, 31.0, 31.1, 31.3],
    lo: [24.6, 24.7, 25.0, 25.2, 25.3, 25.2, 24.9, 24.7, 24.4, 24.3, 24.4, 24.5],
    rd: [7, 6, 10, 14, 13, 10, 10, 13, 16, 18, 16, 11],
    sun: [191, 204, 201, 191, 178, 171, 172, 169, 167, 161, 164, 169],
    best: [12, 1, 2],
    src: [Q.wikiEn, Q.wikiDe]
  },
  bestX: "Heiß und feucht ist es das ganze Jahr, um 31 bis 32 Grad am Tag und 24 bis 25 in der Nacht. Am trockensten sind Dezember bis Februar, am meisten regnet es von September bis November, meist als kräftiger Schauer am Nachmittag. Zum Chinesischen Neujahr (2027: 6. und 7. Februar) ist die Stadt besonders festlich und voll.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  book: [
    {k: "mdac", i: "shield", n: "Malaysia Digital Arrival Card",
      x: "Pflicht für die Einreise: online ausfüllen, frühestens drei Tage vor der Ankunft.",
      when: "höchstens 3 Tage vorher", lead: 3, open: true,
      url: "https://imigresen-online.imi.gov.my/mdac/main", ul: "MDAC ausfüllen",
      src: [Q.aa, Q.adac, Q.mdacW]},
    {k: "impf", i: "shield", n: "Reisemedizinische Beratung",
      x: "Das Auswärtige Amt rät zu Hepatitis A und je nach Reise Typhus. Impfschutz braucht Vorlauf, darum früh zum Arzt.",
      when: "einige Wochen vorher (Einschätzung)", lead: 42,
      src: [Q.aa, Q.adac]},
    {k: "bett", i: "bed", n: "Unterkunft zum Chinesischen Neujahr", tip: true, m: [1, 2],
      x: "Rund um das Chinesische Neujahr reisen viele Malaysier nach Penang. Früh buchen.",
      when: "möglichst früh", lead: 60},
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Restaurants mit Michelin-Abzeichen in „Pause machen“ sind abends gefragt. Bei Hawker-Ständen gibt es keine Reservierung, dort einfach früh kommen.",
      when: "einige Tage vorher", lead: 5}
  ],

  stay: [
    {k: "heritage", n: "Altstadt (UNESCO-Welterbe)", area: "kolonial", fit: "Erster Besuch, Essen, Geschichte",
      pro: ["Welterbe-Gassen, Cafés und Garküchen zu Fuß", "Viele günstige und kleine Hotels", "Gute Busverbindungen"],
      con: ["Wenig Grün, kein Strand", "Zu Stoßzeiten viel Verkehr"],
      src: [Q.aaStay, Q.ptt]},
    {k: "gurney", n: "Gurney Drive", fit: "Shopping, Abendessen am Meer",
      pro: ["Malls und Restaurants, zwischen Altstadt und Nordküste"],
      con: ["Zu Stoßzeiten dauert es länger in die Altstadt oder nach Batu Ferringhi"],
      src: [Q.aaStay, Q.ptt]},
    {k: "batu", n: "Batu Ferringhi", far: "ca. 16 km, 30–45 Min.", fit: "Strandurlaub, Erholung",
      pro: ["Hotels direkt am Strand, Nachtmarkt", "Busse 101 und 102 fahren in die Stadt"],
      con: ["Weit zu den Sehenswürdigkeiten", "Weniger Lokale, Busse seltener, oft Taxi oder Grab nötig"],
      src: [Q.aaStay, Q.ptt]}
  ],
  stayNote: "Unsere Empfehlung: Für eine Städtereise wohnst du in der Altstadt, für ein paar Strandtage zusätzlich Batu Ferringhi.",

  sec: [
    {k: "vorort", i: "ticket", t: "Bus, Flughafen, Grab", items: [
      {h: "Gratis-Shuttle CAT", x: "Der kostenlose CAT-Bus fährt eine Runde durch die Altstadt zwischen Weld Quay und Komtar, täglich etwa 6 bis 23:45 Uhr, alle 10 bis 15 Minuten.", src: [Q.bus, Q.busW]},
      {h: "Rapid Penang", x: "Passend bar beim Fahrer zahlen, es gibt kein Wechselgeld. Bus 101 nach Batu Ferringhi alle 10 bis 12 Minuten, Bus 204 zur Talstation der Penang-Hill-Bahn.", src: [Q.bus, Q.busW]},
      {h: "Vom Flughafen", x: "Bus 401E fährt vom Flughafen über Komtar bis Weld Quay, etwa alle 15 bis 20 Minuten, von 5:30 bis gegen 23:30 Uhr.", src: [Q.bus, Q.busW]},
      {h: "Grab", x: "~Die App Grab ist in Malaysia das übliche Taxi: Preis vorher fest, Zahlung per Karte. Vor der Reise installieren."}
    ]},
    {k: "tage", i: "cal", t: "Feiertage 2027", items: [
      {h: "Feiertage in Penang", x: "Neujahr, Thaipusam 22.1., Chinesisches Neujahr 6. und 7.2., Fastenbrechen (Hari Raya Aidilfitri) 10. und 11.3., Tag der Arbeit, Hari Raya Haji 17.5., Wesak 20.5., George-Town-Welterbetag 7.7., Nationalfeiertag 31.8., Malaysia-Tag 16.9., Deepavali Ende Oktober, Weihnachten. Islamische Feiertage richten sich nach dem Mond und können sich um einen Tag verschieben.", warn: "Deepavali: Office Holidays nennt den 29.10., AirAsia den 28.10.", src: [Q.hoP, Q.hoAA]}
    ]},
    ...MY_SEC,
    {k: "sprache", i: "talk", t: "Sprache", items: [
      {h: "Welche Sprache?", x: "~In George Town hörst du Malaiisch, Hokkien, Tamil und viel Englisch. Mit Englisch kommst du überall durch, ein paar Worte Malaiisch freuen die Leute."}
    ], phrases: MY_PHRASES, lang: "ms-MY"}
  ],
  pack: ["Reisepass (mind. 6 Monate gültig)", "Reiseadapter Typ G (britisch)", "Mückenschutz für den Tag", "Leichte lange Kleidung für Tempel und Moscheen", "Schuhe zum Reinschlüpfen", "Dünne Jacke gegen kalte Klimaanlagen"],

  hol: [["2027-01-01","Neujahr"],["2027-01-22","Thaipusam"],["2027-02-06","Chinesisches Neujahr"],["2027-02-07","Chinesisches Neujahr (2. Tag)"],["2027-02-24","Nuzul Al-Quran"],["2027-03-10","Hari Raya Aidilfitri (Fastenbrechen)"],["2027-03-11","Hari Raya Aidilfitri (2. Tag)"],["2027-05-01","Tag der Arbeit"],["2027-05-17","Hari Raya Haji"],["2027-05-20","Wesak"],["2027-06-06","Awal Muharram"],["2027-06-07","Geburtstag des Königs"],["2027-07-07","George-Town-Welterbetag"],["2027-07-10","Geburtstag des Gouverneurs"],["2027-08-15","Maulidur Rasul"],["2027-08-31","Nationalfeiertag"],["2027-09-16","Malaysia-Tag"],["2027-10-29","Deepavali (laut AirAsia 28.10.)"],["2027-12-25","Weihnachten"]]
};
}
