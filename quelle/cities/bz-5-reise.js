/* ---------- Bozen: Reise planen (Reisezeit, vorab buchen, Anreise, Tickets, Feiertage, Geld, Sicherheit) ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Widersprechen sich Quellen, steht das dabei (warn). */
{
const Q = {
  iceman: ["Südtiroler Archäologiemuseum (FAQ)", "https://iceman.it/en/faqs"],
  icemanR: ["Südtiroler Archäologiemuseum – Reservierung", "https://www.iceman.it/en/reservations"],
  stl: ["Südtirolerland – Archäologiemuseum", "https://www.suedtirolerland.it/de/highlights/museen-ausstellungen/suedtiroler-archaeologiemuseum/"],
  seisO: ["Seiser Alm Marketing – Zufahrt", "https://www.seiseralm.it/de/info/mobilitaet/zufahrt-seiser-alm.html"],
  seisS: ["suedtirol.com – Anfahrt Seiser Alm", "https://www.suedtirol.com/nuetzliche-informationen/anfahrt-seiser-alm"],
  pragsO: ["Tourismusverein Prags", "https://www.prags.bz/en"],
  pragsS: ["suedtirol.com – Anfahrt Pragser Wildsee", "https://www.suedtirol.com/nuetzliche-informationen/anfahrt-pragser-wildsee"],
  wikiEn: ["Wikipedia (en) – Bolzano, Klimatabelle 1991–2020", "https://en.wikipedia.org/wiki/Bolzano"],
  wikiDe: ["Wikipedia (de) – Bozen, Klima", "https://de.wikipedia.org/wiki/Bozen"],
  seat61: ["Seat61 – München–Italien über den Brenner", "https://www.seat61.com/trains-and-routes/munich-to-venice-by-eurocity-train.htm"],
  stZug: ["suedtirol.com – Mit dem Zug nach Südtirol", "https://www.suedtirol.com/nuetzliche-informationen/anreise/zug"],
  adacVig: ["ADAC – Vignette und Maut Österreich", "https://www.adac.de/reise-freizeit/maut-vignette/oesterreich/"],
  gvVig: ["oesterreich.gv.at – Vignette", "https://www.oesterreich.gv.at/de/themen/mobilitaet/kfz/10/Vignette-und-Maut/Vignette-fuer-Fahrzeuge-bis-3%2C5-t"],
  amsMaut: ["auto motor und sport – Streckenmaut 2026", "https://www.auto-motor-und-sport.de/verkehr/brenner-und-tauern-autobahn-und-co-ab-2026-hoehere-streckenmaut/"],
  evz: ["Europäisches Verbraucherzentrum – ZTL Italien", "https://www.evz.de/de/themen/verkehr/auto/bussgeld-ausland/ztl-italien/"],
  adacZtl: ["ADAC – ZTL in Italien", "https://www.adac.de/verkehr/recht/bussgeld-punkte/ausland/italien-ztl/"],
  wum: ["wandernundmehr.at – ZTL in Bozen", "https://www.wandernundmehr.at/faq/gibt-es-in-bozen-ztl-zonen"],
  guest: ["Südtirol Guest Pass (offiziell)", "https://guestpass.suedtirol.info/de"],
  bzCard: ["Verkehrsamt Bozen – Bolzano Bozen Card", "https://bolzano-bozen.it/en/bolzano-bozen-card/"],
  bzCard2: ["Verkehrsamt Bozen – Card und Card Mobility", "https://www.bolzano-bozen.it/en/blog/bolzano-bozen-card-and-bolzano-bozen-card-mobility.html"],
  mobil: ["südtirolmobil – Mobilcard", "https://www.suedtirolmobil.info/en/tickets/ticket-finder/mobilcard"],
  mobil2: ["Südtirolerland – Mobilcard 2026", "https://www.suedtirolerland.it/de/service/oeffentlicher-nahverkehr/mobilcard-suedtirol/"],
  ftInfo: ["suedtirol.info – Feiertage", "https://www.suedtirol.info/de/de/information/feiertage-kalender"],
  ftCom: ["suedtirol.com – Feiertage", "https://www.suedtirol.com/nuetzliche-informationen/feiertage"],
  ckm1: ["dolomiti.it – Bozner Christkindlmarkt", "https://www.dolomiti.it/de/bozen/veranstaltungen/bozner-christkindlmarkt"],
  ckm2: ["sudtirol.com – Weihnachtsmärkte 2026/27", "https://www.sudtirol.com/de/weihnachtsmaerkte-suedtirol.htm"],
  taxA: ["suedtirol.com – Ortstaxe", "https://www.suedtirol.com/nuetzliche-informationen/ortstaxe"],
  taxB: ["sudtirol.com – Tourist tax", "https://www.sudtirol.com/en/faq/south-tyrol-tourist-tax.htm"],
  aa: ["Auswärtiges Amt – Italien", "https://www.auswaertiges-amt.de/de/ReiseUndSicherheit/italiensicherheit/211322"],
  adacE: ["ADAC – Einreise Italien", "https://www.adac.de/reise-freizeit/reiseplanung/reiseziele/italien/einreise-zoll/"],
  wum2: ["Wikivoyage – Bozen", "https://de.wikivoyage.org/wiki/Bozen"],
  wegde: ["weg.de – Wo in Bozen übernachten", "https://www.weg.de/hotels/bozen-did_12964"],
  expd: ["Expedia – Where to stay in Bolzano", "https://www.expedia.com/cn/Bolzano.dx177917.Where-To-Stay"],
  griesA: ["Südtirolerland – Gries-Quirein", "https://www.suedtirolerland.it/de/suedtirol/bozen-umgebung/bozen/gries-quirein/"],
  griesB: ["Austria-Forum (Wikipedia) – Gries-Quirein", "https://austria-forum.org/af/AustriaWiki/Gries-Quirein"],
  rittA: ["suedtirol.info – Rittner Seilbahn", "https://www.suedtirol.info/de/de/information/mobilitaet/seilbahnen-und-aufstiegsanlagen-suedtirol/rittner-seilbahn"],
  rittB: ["dolomiti.it – Rittner Seilbahn", "https://www.dolomiti.it/de/sehenswuerdigkeiten/rittner-seilbahn"],
  oberb: ["Südtirolerland – Oberbozen", "https://www.suedtirolerland.it/de/suedtirol/bozen-umgebung/ritten/oberbozen/"],
  eu112: ["Your Europe – Notruf 112", "https://europa.eu/youreurope/citizens/travel/safety/emergency/index_de.htm"]
};

BZ.trip = {
  chk: "2026-12",
  // Klima Bozen, Mittel 1991–2020: Höchst-/Tiefstwerte °C, Regentage (≥1 mm), Sonnenstunden pro Monat
  clim: {
    st: "Bozen, Mittel 1991–2020",
    hi: [6.7, 10.1, 15.6, 19.4, 23.7, 27.7, 29.8, 29.3, 24.0, 17.9, 11.2, 6.6],
    lo: [-2.7, -0.7, 3.9, 7.9, 12.1, 15.6, 17.1, 16.9, 12.9, 8.1, 2.5, -2.1],
    rd: [3, 3, 5, 7, 9, 9, 9, 9, 7, 7, 7, 4],
    sun: [102, 122, 149, 159, 177, 201, 233, 214, 180, 152, 102, 96],
    best: [4, 5, 9, 10],          // Monate 1–12, die wir empfehlen
    src: [Q.wikiEn, Q.wikiDe]
  },
  bestX: "Am angenehmsten zum Laufen sind April und Mai sowie September und Oktober: 18 bis 24 Grad, viel Sonne, im Herbst Weinlese und Törggelen. Juli und August sind heiß, um 30 Grad im Talkessel, dafür ist es in den Bergen rundherum angenehm. Im Advent lockt der Christkindlmarkt, Januar und Februar sind kalt, aber sonnig und trocken.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  // Vorab buchen oder reservieren. lead = Tage Vorlauf (für die Checkliste), m = Monate, in denen es gilt (leer = immer)
  book: [
    {k: "oetzi", i: "museum", n: "Ötzi im Archäologiemuseum",
      x: "Zeitfenster online reservieren, sonst stehst du an vollen Tagen lange an. Bezahlt wird an der Kasse, Eintritt 13 €. Reservierung nur auf der Website, nicht änderbar. Wer zu spät kommt, verliert sie, wenn eine Schlange da ist.",
      when: "frühestens 6 Tage vorher", lead: 6, open: true,
      url: "https://www.iceman.it/en/reservations", ul: "Zeitfenster reservieren",
      also: "Montag Ruhetag, außer im Juli, August und an Feiertagen. 25.12. und 1.1. zu.",
      src: [Q.iceman, Q.stl, Q.icemanR]},
    {k: "seis", i: "car", n: "Seiser Alm mit dem Auto",
      x: "Die Straße von Seis nach Compatsch ist zwischen 9 und 17 Uhr für Autos gesperrt. Davor oder danach geht es nur mit gebuchtem Parkplatz: P1 Spitzbühl 15 €, P2 Compatsch 30 € pro Tag. Ohne Buchung: Seiser Alm Bahn ab Seis, Parkplatz an der Talstation kostenlos.",
      when: "wenige Tage vorher", lead: 3, open: true, warn: "Vorlauf: Die offizielle Seite nennt 3 Tage, suedtirol.com 6 Tage. Buchungsseite prüfen.",
      url: "https://www.seiseralm.it/parking", ul: "Parkplatz buchen",
      also: "Gilt nicht, wenn die Seiser Alm Bahn Pause hat (etwa Mitte April bis Mitte Mai und November). Dann ist die Straße meist offen.",
      src: [Q.seisO, Q.seisS]},
    {k: "prags", i: "car", n: "Pragser Wildsee (Sommer)", far: "rund 2 Std. von Bozen",
      x: "Vom 1. Juli bis 15. September ist das Tal zwischen 9 und 16 Uhr gesperrt. Mit dem Auto nur mit Online-Reservierung (2026: 44 € inkl. Parkplatz und 22 € Gutschein). Auch die Busse 442 und 439 musst du dann vorab buchen, Gästekarten gelten nicht.",
      when: "Buchung öffnet Anfang Juni", lead: 30, m: [7, 8, 9],
      url: "https://www.prags.bz/en", ul: "Zur Reservierung",
      also: "Regeln für 2027 erscheinen laut Tourismusverein im Frühjahr 2027.",
      src: [Q.pragsO, Q.pragsS]},
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Die Lokale mit Michelin-, Gambero-Rosso- oder Slow-Food-Abzeichen in „Pause machen“ sind abends oft voll. Reservier ein paar Tage vorher.",
      when: "einige Tage vorher", lead: 7},
    {k: "toerggelen", i: "fork", n: "Törggelen auf dem Hof", tip: true, m: [10, 11],
      x: "Von Anfang Oktober bis zum Advent gibt es auf den Höfen neuen Wein, Kastanien und Hausmannskost. Bei bekannten Höfen vorher reservieren, am Wochenende besonders früh.",
      when: "1–2 Wochen vorher", lead: 14},
    {k: "bett", i: "bed", n: "Unterkunft im Advent", tip: true, m: [11, 12, 1],
      x: "Zum Christkindlmarkt (27.11.2026 bis 6.1.2027) ist Bozen gut besucht, besonders an Wochenenden. Früh buchen und eine Unterkunft wählen, die den Südtirol Guest Pass ausgibt.",
      when: "möglichst früh", lead: 60}
  ],

  // Wo übernachten? pro/con: Texte mit "~" am Anfang sind eigene Einschätzung (ohne Quelle). area = Viertel-Schlüssel, poi = Ort-ID
  stay: [
    {k: "alt", n: "Altstadt", area: "alt", fit: "Erster Besuch, ohne Auto, kurzer Aufenthalt",
      pro: ["Alles Wichtige zu Fuß: Waltherplatz, Lauben, Ötzi-Museum, Restaurants", "Im Advent wohnst du mitten im Christkindlmarkt"],
      con: ["Verkehrsbeschränkte Zone: mit Auto nur mit Genehmigung über das Hotel", "~Meist teurer, im Advent und an Wochenenden schnell ausgebucht", "~Rund um die Märkte abends belebt und lauter"],
      src: [Q.wegde, Q.expd, Q.evz]},
    {k: "bhf", n: "Rund um den Bahnhof", area: "alt", fit: "Anreise mit dem Zug, viele Ausflüge mit Bus und Bahn",
      pro: ["Der Hauptbahnhof liegt am Rand der Altstadt, zum Waltherplatz sind es wenige Minuten", "Die Rittner Seilbahn startet ein paar Schritte vom Bahnhof", "~Der Busbahnhof für die Überlandbusse liegt gleich daneben"],
      con: ["~Weniger Flair als in den Gassen, an der Hauptstraße Verkehr"],
      src: [Q.wum2, Q.rittA]},
    {k: "gries", n: "Gries", area: "gries", fit: "Ruhiger wohnen, mit Auto, längerer Aufenthalt",
      pro: ["Früher Kurort, mit dörflichem Charakter rund um den Grieser Platz und die Abtei Muri-Gries", "Weinberge und Kellereien direkt im Viertel, Guntschna-Promenade", "Über die Talferbrücke mit der Altstadt verbunden"],
      con: ["~Zur Altstadt etwa 20 bis 25 Minuten zu Fuß oder ein paar Minuten mit dem Bus", "~Abends weniger Lokale als in der Altstadt"],
      plus: "~Mit Auto: Hotel mit eigenem Parkplatz außerhalb der Sperrzone wählen.",
      src: [Q.griesA, Q.griesB, Q.wegde]},
    {k: "ritten", n: "Oberbozen am Ritten", poi: 19, far: "auf 1.200 m, außerhalb", fit: "Sommer, Wandern, Ruhe mit Stadt in Reichweite",
      pro: ["Alte Sommerfrische der Bozner: oben ist es im Sommer deutlich kühler als im heißen Talkessel", "Seilbahn in 12 Minuten zum Bahnhof Bozen, mit Gästekarte gratis", "Wandern, Erdpyramiden und Rittner Bahn vor der Tür"],
      con: ["Letzte Seilbahn um 22:45 Uhr, an Heiligabend und Silvester schon um 19:24 Uhr", "~Fürs Abendessen in Bozen immer die Rückfahrt einplanen"],
      src: [Q.oberb, Q.rittA, Q.rittB]}
  ],
  stayNote: "Unsere Empfehlung beim ersten Besuch: Altstadt oder Bahnhofsnähe ohne Auto, Gries mit Auto, im Hochsommer Oberbozen.",

  sec: [
    {k: "anreise", i: "train", t: "Anreise", items: [
      {h: "Mit dem Zug", x: "Von München fährt der Railjet fünfmal am Tag direkt nach Bozen, in knapp 4 Stunden über Innsbruck und den Brenner. Sparpreise gibt es bei DB und ÖBB, früh buchen lohnt sich.", src: [Q.seat61, Q.stZug]},
      {h: "Mit dem Auto", x: "Durch Österreich brauchst du eine Vignette: 10 Tage kosten 12,80 € (2026), ab 2027 gibt es sie nur noch digital, an das Kennzeichen gebunden. Dazu kommt die Brennermaut Innsbruck–Brenner: 12,50 € pro Fahrt (2026).", src: [Q.adacVig, Q.gvVig, Q.amsMaut]},
      {h: "Achtung Altstadt (ZTL)", x: "Die Bozner Altstadt ist eine verkehrsbeschränkte Zone. Kameras erfassen jedes Kennzeichen, eine Einfahrt ohne Genehmigung kostet rund 100 €, auch bei mehrfacher Einfahrt jedes Mal. Liegt dein Hotel drin, gib ihm vorher Kennzeichen und Ankunftszeit durch.", src: [Q.evz, Q.wum, Q.adacZtl]}
    ]},
    {k: "vorort", i: "ticket", t: "Tickets und Gästekarten", items: [
      {h: "Südtirol Guest Pass", x: "Viele Unterkünfte geben ihn kostenlos aus, per Mail aufs Handy. Damit fährst du gratis mit Bussen und Regionalzügen in ganz Südtirol und mit den Seilbahnen auf den Ritten und nach Kohlern. Vor jeder Fahrt am blauen Gerät scannen. Fernzüge wie Railjet oder Frecciarossa sind nicht dabei.", src: [Q.guest, Q.bzCard2]},
      {h: "Bolzano Bozen Card", x: "Bekommst du gratis bei Partnerunterkünften in Bozen, in der Variante „Mobility“ mit Nahverkehr. Dazu: kostenlose Stadtführung, ein Tag Leihrad und eine Fahrt pro Tag mit der Rittner Horn Bahn. Museen sind nicht frei, das Merkantilmuseum ist ermäßigt.", src: [Q.bzCard, Q.bzCard2]},
      {h: "Mobilcard (zum Kaufen)", x: "Ohne Gästekarte: 1 Tag 22 €, 3 Tage 32 €, 7 Tage 52 €, Kinder 6–13 die Hälfte (2026). Gilt für Busse, Regionalzüge, Rittner Bahn, Seilbahnen Ritten, Kohlern, Mölten, Vöran und die Mendelbahn. Erhältlich in der App südtirolmobil und an Bahnhöfen.", src: [Q.mobil, Q.mobil2]}
    ]},
    {k: "tage", i: "cal", t: "Feiertage und Schließtage", items: [
      {h: "Feiertage", x: "Wie in ganz Italien: 1.1., 6.1., Ostermontag, 25.4., 1.5., 2.6., 15.8., 1.11., 8.12., 25. und 26.12. In Südtirol zusätzlich Pfingstmontag. Kleinere Läden sind dann meist zu, große Ketten oft offen.", src: [Q.ftInfo, Q.ftCom], hol: true},
      {h: "Montags zu", x: "Das Archäologiemuseum mit Ötzi hat montags Ruhetag, außer im Juli, August und an Feiertagen. Plane den Montag lieber draußen, etwa auf dem Ritten.", src: [Q.iceman, Q.stl]}
    ]},
    {k: "geld", i: "coin", t: "Geld und Gebühren", items: [
      {h: "Ortstaxe", x: "Pro Person und Nacht zahlst du am Ende in der Unterkunft eine Ortstaxe, je nach Sterne-Kategorie ein paar Euro. Unter 14 Jahren frei.", warn: "Höhe: suedtirol.com nennt 1,50–2,50 € (Stand 2024), sudtirol.com 2–3 € (seit 2025). Gemeinden dürfen mehr verlangen. Am besten bei der Buchung fragen.", src: [Q.taxA, Q.taxB]}
    ]},
    {k: "sicher", i: "shield", t: "Einreise, Gesundheit, Notfall", items: [
      {h: "Ausweis", x: "Für Deutsche reicht der Personalausweis, ein Visum brauchst du nicht.", src: [Q.aa, Q.adacE]},
      {h: "Krankenversicherung", x: "Die Europäische Krankenversicherungskarte (Rückseite der Gesundheitskarte) mitnehmen. Das Auswärtige Amt rät zusätzlich zu einer Auslandsreisekrankenversicherung mit Rücktransport.", src: [Q.aa, Q.adacE]},
      {h: "Notruf 112", x: "Die europäische Notrufnummer 112 funktioniert auch in Italien, kostenlos und vom Handy.", src: [Q.aa, Q.eu112]},
      {h: "Taschendiebe", x: "Vor allem in Touristenzentren und an Bahnhöfen. Dokumente als Kopie aufs Handy, wenig Bargeld.", src: [Q.aa, Q.adacE]}
    ]}
  ],

  // Datumsbezogene Hinweise (erscheinen, wenn das Reisedatum passt)
  cal: [
    {from: "2026-11-27", to: "2027-01-06", n: "Bozner Christkindlmarkt", x: "Waltherplatz, täglich 10–19 Uhr, am 25.12. geschlossen, 24.12. nur bis 16 Uhr.", src: [Q.ckm1, Q.ckm2]},
    {from: "2027-07-01", to: "2027-09-15", n: "Pragser Wildsee nur mit Reservierung", x: "Zeitraum wie 2026 angenommen, Regeln für 2027 folgen im Frühjahr.", src: [Q.pragsO, Q.pragsS], est: true}
  ],
  // Feiertage in Südtirol (ohne Ostern/Pfingsten, die rechnet die App selbst aus)
  hol: [["01-01","Neujahr"],["01-06","Heilige Drei Könige"],["04-25","Tag der Befreiung"],["05-01","Tag der Arbeit"],["06-02","Tag der Republik"],["08-15","Mariä Himmelfahrt"],["11-01","Allerheiligen"],["12-08","Mariä Empfängnis"],["12-25","Weihnachten"],["12-26","Stephanstag"]],
  holMove: ["osterm", "pfingstm"]
};
}
