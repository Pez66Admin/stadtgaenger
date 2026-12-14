/* ---------- Rosenheim: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. Datei heißt ro_reise.js, damit sie nach ro.js geladen wird. */
{
const Q = {
  wd: ["wetterdienst.de – Klima Station Rosenheim (2019–2024)", "https://www.wetterdienst.de/Deutschlandwetter/Rosenheim_Oberbayern/Klima/"],
  ko: ["klima.org – Klima Rosenheim", "https://klima.org/deutschland/klima-rosenheim/"],
  bahn: ["bahn.de – Verbindung München–Rosenheim", "https://www.bahn.de/reisen/view/verbindung/muenchen/rosenheim.shtml"],
  kombo: ["Kombo – Zugfahrplan München–Rosenheim", "https://www.kombo.co/de/zug-fahrplan-Munchen-Rosenheim"],
  dbS: ["Deutsche Bahn – Korridorsanierung Rosenheim–Salzburg", "https://www.deutschebahn.com/de/presse/presse-regional/pr-muenchen-de/aktuell/presseinformationen/Korridorsanierung-Rosenheim-Salzburg-Fahrgaeste-bleiben-dank-eines-umfassenden-Verkehrskonzepts-mobil-14067012"],
  adacS: ["ADAC Südbayern – Sperrung Rosenheim–Salzburg 2027", "https://www.adac.de/der-adac/regionalclubs/suedbayern/news/sperrung-zugstrecke-rosenheim-salzburg/"],
  lad: ["Stadt München – Ladenschluss- und Feiertagsgesetz (gilt in ganz Bayern)", "https://stadt.muenchen.de/infos/ladenschluss-feiertagsesetz.html"],
  ihk: ["IHK München – Ladenschluss", "https://www.ihk-muenchen.de/de/Service/Recht-und-Steuern/Gewerberecht/ladenschluss/"],
  ft: ["absentify – Feiertage Bayern 2027", "https://absentify.com/de/feiertage/deutschland/bayern/2027"],
  wp: ["Wikipedia: Rosenheim", "https://de.wikipedia.org/wiki/Rosenheim"],
  fly: ["Stadt Rosenheim: Altstadtrundgang (Faltblatt 2025)", "https://rosenheim.jetzt/_Resources/Persistent/a/f/5/c/af5cea7a368048e7ef7d4020fdea74011229ec6e/RosenheimTourismus_Flyer_Rundgang_Altstadt_DL_PRINT.pdf"],
  lok: ["Museen in Bayern: Lokschuppen, Ausstellung RÖMER", "https://museen-in-bayern.de/en/exhibitions/exhibition/lokschuppen-rosenheim/exhibition/15905"],
  bt: ["Bayern Tourismus: Citycheck Rosenheim", "https://bavaria.travel/stories/citycheck-rosenheim"]
};

RO.trip = {
  chk: "2026-12",
  clim: {
    st: "Rosenheim, Mittel aus zwei Quellen (uneinig, siehe Quellen)",
    hi: [3.7, 6.9, 10.2, 14.5, 17.9, 23.3, 25.1, 23.4, 20.3, 15.6, 8.1, 4.5],
    lo: [-3.8, -2.2, -0.6, 2.8, 7.1, 11.2, 12.8, 12.6, 9.2, 4.7, 0.6, -3.2],
    rd: [16, 14, 13, 13, 16, 14, 16, 16, 13, 13, 15, 16],
    sun: [93, 84, 124, 150, 186, 210, 248, 217, 210, 124, 60, 62],
    best: [5, 6, 9],
    src: [Q.wd, Q.ko]
  },
  bestX: "Für Stadtbummel und Ausflüge an Inn, Chiemsee und in die Berge passen Mai, Juni und September am besten. Ende August bis Mitte September ist Herbstfest, dann ist die Stadt voll. Im Advent gibt es den Christkindlmarkt am Max-Josefs-Platz. Die Klimawerte der beiden Quellen weichen voneinander ab, darum sind es nur grobe Werte.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  book: [
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Die Lokale mit Abzeichen in „Pause machen“ sind abends oft voll, am Wochenende besonders. Reservier ein paar Tage vorher.",
      when: "einige Tage vorher", lead: 7},
    {k: "herbst", i: "fork", n: "Tisch im Herbstfest-Zelt", tip: true, m: [8, 9],
      x: "Das Herbstfest beginnt am letzten Samstag im August und dauert 16 Tage. Wer abends oder am Wochenende mit mehreren Leuten ins Bierzelt will, reserviert besser direkt beim Festwirt.",
      when: "einige Wochen vorher", lead: 30},
    {k: "lok", i: "museum", n: "Ausstellung im Lokschuppen", tip: true,
      x: "Bis 1. August 2027 läuft RÖMER, Gesichter eines Weltreiches. An Wochenenden und in den Ferien ist es voll, Tickets lieber vorher online kaufen.",
      when: "ein paar Tage vorher", lead: 3}
  ],

  sec: [
    {k: "anreise", i: "train", t: "Anreise mit dem Zug", items: [
      {h: "Von München", x: "Rosenheim ist von München in 35 bis 50 Minuten erreichbar, mit rund 45 bis 56 direkten Zügen am Tag (Regionalzüge der BRB, dazu Railjet, EuroCity und ICE). Der Bahnhof liegt am Rand der Altstadt.", src: [Q.bahn, Q.kombo]},
      {h: "Von Salzburg: Sperre 2027", x: "Vom 7. Februar bis 9. Juli 2027 ist die Strecke Rosenheim–Salzburg voll gesperrt. Im Nahverkehr fahren Ersatzbusse, Fernzüge werden umgeleitet. Plane 20 bis 60 Minuten mehr ein.", src: [Q.dbS, Q.adacS]}
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten und Feiertage", items: [
      {h: "Läden", x: "Geschäfte dürfen in Bayern Montag bis Samstag 6–20 Uhr öffnen. Sonntags und an Feiertagen ist zu, nur Bäckereien, Blumenläden und Tankstellen dürfen eingeschränkt verkaufen.", src: [Q.lad, Q.ihk]},
      {h: "Feiertage", x: "1.1., 6.1., Karfreitag, Ostermontag, 1.5., Christi Himmelfahrt, Pfingstmontag, Fronleichnam, 15.8., 3.10., 1.11., 25. und 26.12.", src: [Q.lad, Q.ft]}
    ]}
  ],
  pack: ["Bequeme Schuhe fürs Kopfsteinpflaster in der Altstadt", "Regenschirm, Regen gibt es übers ganze Jahr", "Für Ausflüge in die Berge: feste Schuhe und eine warme Schicht"],

  cal: [
    {from: "2027-02-07", to: "2027-07-09", n: "Bahnstrecke Rosenheim–Salzburg gesperrt", x: "Ersatzbusse Richtung Salzburg, mehr Zeit einplanen.", src: [Q.dbS, Q.adacS]}
  ],
  hol: [["01-01","Neujahr"],["01-06","Heilige Drei Könige"],["05-01","Tag der Arbeit"],["08-15","Mariä Himmelfahrt"],["10-03","Tag der Deutschen Einheit"],["11-01","Allerheiligen"],["12-25","1. Weihnachtstag"],["12-26","2. Weihnachtstag"]],
  holMove: ["karfr", "osterm", "himmelf", "pfingstm", "fronl"]
};
}
