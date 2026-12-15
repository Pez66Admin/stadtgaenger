/* ---------- Malakka (Melaka): Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Gemeinsame Malaysia-Infos in 0-my-reise.js.
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. */
{
const Q = Object.assign({}, MYQ, {
  wikiEn: ["Wikipedia (en) – Malacca City, Klimatabelle (1991–2020)", "https://en.wikipedia.org/wiki/Malacca_City"],
  wikiDe: ["Wikipedia (de) – Malakka (Stadt), Klima", "https://de.wikipedia.org/wiki/Malakka_(Stadt)"],
  lbh: ["Letsbookhotel – Melaka Guide", "https://www.letsbookhotel.com/en/malaysia/melaka/guide.aspx"],
  lm: ["lastminute.com – Where to stay in Melaka", "https://us.lastminute.com/hotels/my_malaysia/melaka-d1336258721"],
  busP: ["Penang Travel Tips – Bus fahren in Malakka", "https://www.penang-traveltips.com/malaysia/malacca/taking-the-bus.htm"],
  busR: ["Rome2rio – Melaka Sentral nach Jonker Walk", "https://www.rome2rio.com/s/Sentral-Melaka-Terminal/Jonker-Walk"]
});

MK.trip = {
  chk: "2026-12",
  clim: {
    st: "Malakka, Mittel 1991–2020",
    hi: [31.8, 32.9, 33.2, 33.0, 32.6, 32.1, 31.6, 31.6, 31.8, 32.1, 31.7, 31.3],
    lo: [23.7, 23.9, 24.3, 24.5, 24.6, 24.4, 23.9, 23.9, 23.9, 24.0, 23.9, 23.8],
    rd: [8, 7, 10, 12, 11, 9, 12, 12, 11, 12, 16, 13],
    sun: [166, 185, 183, 179, 171, 164, 163, 166, 174, 171, 157, 152],
    best: [1, 2, 6],
    src: [Q.wikiEn, Q.wikiDe]
  },
  bestX: "Das ganze Jahr heiß und feucht, um 32 Grad am Tag. Am wenigsten Regentage haben Januar, Februar und Juni, am meisten November. Zum Laufen durch die Altstadt sind Vormittag und später Nachmittag am angenehmsten. Am Wochenende kommen viele Besucher aus Kuala Lumpur und Singapur, unter der Woche ist es ruhiger.",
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
    {k: "bett", i: "bed", n: "Unterkunft fürs Wochenende", tip: true,
      x: "Freitag und Samstag sind die Hotels rund um die Jonker Street am vollsten. Fürs Wochenende früh buchen oder unter der Woche kommen.",
      when: "möglichst früh", lead: 30}
  ],

  stay: [
    {k: "jonker", n: "Jonker Street und Chinatown", area: "jonker", fit: "Erster Besuch, Essen, Abendstimmung",
      pro: ["Sehenswürdigkeiten, Essen und Abendstimmung zu Fuß", "Boutique-Hotels in alten Häusern"],
      con: ["Freitag und Samstag nachts laut vom Nachtmarkt", "Alte Häuser: oft kleine Zimmer und Treppen, kaum Parkplätze"],
      src: [Q.lbh, Q.lm]},
    {k: "heeren", n: "Heeren Street und Seitengassen", area: "jonker", fit: "Altstadt, aber ruhiger",
      pro: ["Ruhigere Seitengassen hinter der Jonker Street, trotzdem mitten im Welterbe"],
      con: ["Wohnviertel-Charakter, etwas weiter vom Trubel"],
      src: [Q.lbh, Q.lm]},
    {k: "dutch", n: "Rund um den Holländischen Platz", area: "hollaendisch", fit: "Kurzer Aufenthalt, Hauptsehenswürdigkeiten",
      pro: ["Stadthuys, Christ Church und Fluss vor der Tür, abends zu Fuß zur Jonker Street"],
      con: ["Tagsüber viele Reisegruppen", "Hotels eher praktisch als charmant"],
      src: [Q.lbh, Q.lm]},
    {k: "raya", n: "Melaka Raya", fit: "Mit Auto, moderne Hotels",
      pro: ["Moderne Hotels, leichter parken, Einkaufszentren"],
      con: ["Wenig Flair", "In die Altstadt mit Taxi, Grab oder längerem Fußweg"],
      src: [Q.lbh, Q.lm]}
  ],
  stayNote: "Unsere Empfehlung: in der Altstadt, aber ein paar Gassen weg von der Jonker Street, dann ist es am Wochenende nachts ruhiger.",

  sec: [
    {k: "vorort", i: "ticket", t: "Bus und Grab", items: [
      {h: "Vom Busbahnhof in die Altstadt", x: "Fernbusse kommen in Melaka Sentral an. In die Altstadt fahren die Stadtbusse M100 und M101, eine kurze Fahrt kostet um 1,50 Ringgit. Die Busse fahren unregelmäßig, aktuelle Zeiten zeigt die App LUGO. Bar zahlen geht, aber die Fahrer haben oft kein Wechselgeld.", src: [Q.busP, Q.busR]},
      {h: "Grab", x: "Grab ist oft bequemer als der Bus und gut als Plan B, wenn es eilt.", src: [Q.busP, Q.busR]}
    ]},
    {k: "tage", i: "cal", t: "Feiertage 2027", items: [
      {h: "Feiertage in Malakka", x: "Neujahr, Chinesisches Neujahr 6. und 7.2., Unabhängigkeitserklärungstag 20.2., Fastenbrechen (Hari Raya Aidilfitri) 10. bis 12.3., Tag der Welterbe-Stadt 15.4., Tag der Arbeit, Hari Raya Haji 17.5., Wesak 20.5., Geburtstag des Gouverneurs 24.8., Nationalfeiertag 31.8., Malaysia-Tag 16.9., Deepavali Ende Oktober, Weihnachten. Islamische Feiertage richten sich nach dem Mond und können sich um einen Tag verschieben.", warn: "Deepavali: Office Holidays nennt den 29.10., AirAsia den 28.10.", src: [Q.hoM, Q.hoAA]}
    ]},
    ...MY_SEC,
    {k: "sprache", i: "talk", t: "Sprache", items: [
      {h: "Welche Sprache?", x: "~In Malakka hörst du Malaiisch, chinesische Dialekte, Tamil und viel Englisch. Mit Englisch kommst du überall durch, ein paar Worte Malaiisch freuen die Leute."}
    ], phrases: MY_PHRASES, lang: "ms-MY"}
  ],
  pack: ["Reisepass (mind. 6 Monate gültig)", "Reiseadapter Typ G (britisch)", "Mückenschutz für den Tag", "Leichte lange Kleidung für Tempel und Moscheen", "Schuhe zum Reinschlüpfen", "Sonnenhut, die Altstadt hat wenig Schatten"],

  hol: [["2027-01-01","Neujahr"],["2027-02-06","Chinesisches Neujahr"],["2027-02-07","Chinesisches Neujahr (2. Tag)"],["2027-02-20","Unabhängigkeitserklärungstag (Malakka)"],["2027-03-10","Hari Raya Aidilfitri (Fastenbrechen)"],["2027-03-11","Hari Raya Aidilfitri (2. Tag)"],["2027-03-12","Hari Raya Aidilfitri (3. Tag, Malakka)"],["2027-04-15","Tag der Welterbe-Stadt Malakka"],["2027-05-01","Tag der Arbeit"],["2027-05-17","Hari Raya Haji"],["2027-05-20","Wesak"],["2027-06-06","Awal Muharram"],["2027-06-07","Geburtstag des Königs"],["2027-08-15","Maulidur Rasul"],["2027-08-24","Geburtstag des Gouverneurs"],["2027-08-31","Nationalfeiertag"],["2027-09-16","Malaysia-Tag"],["2027-10-29","Deepavali (laut AirAsia 28.10.)"],["2027-12-25","Weihnachten"]]
};
}
