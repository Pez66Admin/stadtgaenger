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
  park: ["Verkehrsamt Bozen – Parken 2026 (PDF)", "https://www.bolzano-bozen.it/images/Parcheggi_Parken_Parking_2026.pdf"],
  parkT: ["Telepass – Parken in Bozen", "https://www.telepass.com/de/consumer/services/parkings/bolzano"],
  gep1: ["südtirolmobil – Wohin mit dem Gepäck", "https://suedtirolmobil.info/en/news/details/what-do-to-with-my-luggage"],
  gep2: ["südtirolmobil – Ohne Gepäck in die Stadt", "https://www.suedtirolmobil.info/en/news/details/a-trip-into-town-without-luggage"],
  tel: ["Verkehrsamt Bozen – Nützliche Nummern", "https://www.bolzano-bozen.it/en/useful-info/useful-telephone-numbers"],
  shop: ["Verkehrsamt Bozen – Shopping und Märkte", "https://www.bolzano-bozen.it/en/anita-1081-en.htm"],
  wumSo: ["wandernundmehr.at – Hat Bozen sonntags geöffnet?", "https://www.wandernundmehr.at/faq/hat-bozen-sonntags-geoffnet"],
  mit: ["Verkehrsministerium Italien – Streikkalender", "https://www.mit.gov.it/index.php/calendario-scioperi"],
  fasce: ["FIRSTonline – Bahnstreik, garantierte Zeiten", "https://www.firstonline.info/de/sciopero-treni-11-e-12-giugno-2026-coinvolte-trenitalia-italo-e-trenord-ecco-orari-e-fasce-di-garanzia/"],
  tipA: ["ÖAMTC – Trinkgeld im Ausland", "https://www.oeamtc.at/thema/reiseplanung/trinkgeld-im-ausland-so-viel-ist-angemessen-18013306"],
  tipB: ["Utopia – Trinkgeld in Italien", "https://utopia.de/ratgeber/trinkgeld-in-italien-so-viel-ist-ueblich_530194/"],
  aper: ["Südtirols Süden – Aperitivo in Bozen", "https://www.suedtirols-sueden.info/en/bolzano-culture/bolzano/aperitivo-lungo.html"],
  aperL: ["Südtirolerland – Aperitivo lungo six to nine", "https://suedtirolerland.it/en/calendar/details/aperitivo-lungo-six-to-nine"],
  numbeo: ["Numbeo – Lebenshaltungskosten Bozen", "https://www.numbeo.com/cost-of-living/in/Bolzano-Bozen"],
  living: ["livingcost.org – Bozen", "https://livingcost.org/cost/italy/tt/bolzano"],
  lang1: ["Wikipedia (en) – Bolzano, Sprachgruppen", "https://en.wikipedia.org/wiki/Bolzano"],
  lang2: ["Austria-Forum (Wikipedia) – Bozen", "https://austria-forum.org/af/AustriaWiki/Bozen"],
  roam1: ["Europäisches Parlament – Roam like at home", "https://www.europarl.europa.eu/topics/en/article/20211015STO15005/roam-like-at-home-no-roaming-charges-for-travel-in-eu"],
  roam2: ["Bundeskanzleramt AT – Roaming bis 2032", "https://www.bundeskanzleramt.gv.at/themen/europa-aktuell/2021/roamlikeathome-roaming-regelung-wird-bis-2032-verlaengert-und-verbessert.html"],
  plugA: ["t-online – Steckdosen in Italien", "https://www.t-online.de/leben/reisen/europa/italien/id_100307850/steckdosen-in-italien-was-sie-vor-ihrer-reise-wissen-sollten.html"],
  plugB: ["netzwelt – Reiseadapter Italien", "https://www.netzwelt.de/reiseadapter/italien.html"],
  water: ["suedtirol.info – Wasser", "https://www.suedtirol.info/de/info/nuetzliche-infos/wasser"],
  barr: ["suedtirol.info – Südtirol für alle", "https://www.suedtirol.info/de/informationen/suedtirol-apps/die-suedtirol-fur-alle-app---barrierefrei-unterwegs"],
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
    {k: "anreise", i: "train", t: "Anreise, Parken, Gepäck", items: [
      {h: "Mit dem Zug", x: "Von München fährt der Railjet fünfmal am Tag direkt nach Bozen, in knapp 4 Stunden über Innsbruck und den Brenner. Sparpreise gibt es bei DB und ÖBB, früh buchen lohnt sich.", src: [Q.seat61, Q.stZug]},
      {h: "Mit dem Auto", x: "Durch Österreich brauchst du eine Vignette: 10 Tage kosten 12,80 € (2026), ab 2027 gibt es sie nur noch digital, an das Kennzeichen gebunden. Dazu kommt die Brennermaut Innsbruck–Brenner: 12,50 € pro Fahrt (2026).", src: [Q.adacVig, Q.gvVig, Q.amsMaut]},
      {h: "Achtung Altstadt (ZTL)", x: "Die Bozner Altstadt ist eine verkehrsbeschränkte Zone. Kameras erfassen jedes Kennzeichen, eine Einfahrt ohne Genehmigung kostet rund 100 €, auch bei mehrfacher Einfahrt jedes Mal. Liegt dein Hotel drin, gib ihm vorher Kennzeichen und Ankunftszeit durch.", src: [Q.evz, Q.wum, Q.adacZtl]},
      {h: "Parken", x: "Am Rand der Altstadt: Bozen Mitte (P8, Mayr-Nusser-Straße) 2 € pro Stunde, 20 € für 24 Stunden. Waltherplatz und WaltherPark 4,50 € pro Stunde, 24 € am Tag. Günstig, aber weiter draußen: Messeparkplatz, die ersten 2 Stunden gratis (Preise Nov. 2026).", src: [Q.park, Q.parkT]},
      {h: "Gepäck abgeben", x: "Am Bahnhof Bozen, neben dem Haupteingang an Gleis 1, gibt es eine Gepäckaufbewahrung (Basecamp Dolomites), täglich etwa 9 bis 18 Uhr, ohne Reservierung. Laut südtirolmobil 6 € pro Stück für 5 Stunden, danach 1 € pro Stunde.", warn: "Öffnungszeiten: Die zwei Seiten von südtirolmobil nennen 9–18 Uhr bzw. 8:50–18:30 Uhr.", src: [Q.gep1, Q.gep2]}
    ]},
    {k: "vorort", i: "ticket", t: "Tickets, Gästekarten, Apps", items: [
      {h: "Südtirol Guest Pass", x: "Viele Unterkünfte geben ihn kostenlos aus, per Mail aufs Handy. Damit fährst du gratis mit Bussen und Regionalzügen in ganz Südtirol und mit den Seilbahnen auf den Ritten und nach Kohlern. Vor jeder Fahrt am blauen Gerät scannen. Fernzüge wie Railjet oder Frecciarossa sind nicht dabei.", src: [Q.guest, Q.bzCard2]},
      {h: "Bolzano Bozen Card", x: "Bekommst du gratis bei Partnerunterkünften in Bozen, in der Variante „Mobility“ mit Nahverkehr. Dazu: kostenlose Stadtführung, ein Tag Leihrad und eine Fahrt pro Tag mit der Rittner Horn Bahn. Museen sind nicht frei, das Merkantilmuseum ist ermäßigt.", src: [Q.bzCard, Q.bzCard2]},
      {h: "Mobilcard (zum Kaufen)", x: "Ohne Gästekarte: 1 Tag 22 €, 3 Tage 32 €, 7 Tage 52 €, Kinder 6–13 die Hälfte (2026). Gilt für Busse, Regionalzüge, Rittner Bahn, Seilbahnen Ritten, Kohlern, Mölten, Vöran und die Mendelbahn.", src: [Q.mobil, Q.mobil2]},
      {h: "Nützliche Apps und Nummern", x: "südtirolmobil: Fahrplan und Tickets für ganz Südtirol. Funktaxi Bozen: 0471 981111. Tourismusbüro: 0471 307000. Parken in den großen Parkhäusern geht auch mit Telepass.", src: [Q.mobil, Q.tel, Q.parkT]}
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten, Feiertage, Streiks", items: [
      {h: "Läden und Märkte", x: "Geschäfte meist Montag bis Freitag 9–19 Uhr, manche mit Mittagspause von 13 bis 15 Uhr, samstags 10–18 Uhr. Sonntags haben vor allem Ketten offen, kleine Läden selten, außer zur Christkindlmarkt-Zeit. Der Obstmarkt ist Montag bis Freitag 7–19 Uhr und samstags bis 13 Uhr. Samstagvormittag gibt es einen großen Wochenmarkt am Siegesplatz.", src: [Q.shop, Q.wumSo]},
      {h: "Feiertage", x: "Wie in ganz Italien: 1.1., 6.1., Ostermontag, 25.4., 1.5., 2.6., 15.8., 1.11., 8.12., 25. und 26.12. In Südtirol zusätzlich Pfingstmontag. Kleinere Läden sind dann meist zu, große Ketten oft offen.", src: [Q.ftInfo, Q.ftCom]},
      {h: "Montags zu", x: "Das Archäologiemuseum mit Ötzi hat montags Ruhetag, außer im Juli, August und an Feiertagen. Plane den Montag lieber draußen, etwa auf dem Ritten.", src: [Q.iceman, Q.stl]},
      {h: "Streiks", x: "Streiks bei Bahn und Bus werden in Italien vorher angekündigt und stehen im offiziellen Streikkalender des Verkehrsministeriums. Bei Regionalzügen fahren meist trotzdem Züge zwischen 6 und 9 Uhr und zwischen 18 und 21 Uhr. Vor einer Bahnfahrt kurz nachsehen.", url: "https://scioperi.mit.gov.it", ul: "Streikkalender", src: [Q.mit, Q.fasce]}
    ]},
    {k: "essen", i: "fork", t: "Essen gehen und Etikette", items: [
      {h: "Coperto und Trinkgeld", x: "Viele Lokale berechnen ein Coperto, also Gedeck und Brot, meist 2 bis 3 € pro Person, das steht extra auf der Rechnung. Trinkgeld ist dann kein Muss. Ohne Coperto sind 5 bis 10 % üblich, in Südtirol ähnlich wie in Deutschland. An der Bar erwartet niemand Trinkgeld. Trinkgeld lieber bar geben.", src: [Q.tipA, Q.tipB]},
      {h: "Aperitif am Abend", x: "Vor dem Abendessen trifft man sich zum Aperitif, etwa am Waltherplatz, rund um den Obstmarkt und in der Dr.-Streiter-Gasse. Im Parkhotel Laurin gibt es donnerstags den „Aperitivo lungo“ von 18 bis 21 Uhr.", src: [Q.aper, Q.aperL]},
      {h: "Kirchen", x: "~In Kirchen Schultern und Knie bedecken und während der Messe nicht herumgehen. Ein leichtes Tuch im Tagesrucksack hilft im Sommer."}
    ]},
    {k: "geld", i: "coin", t: "Geld, Gebühren, Tagesbudget", items: [
      {h: "Ortstaxe", x: "Pro Person und Nacht zahlst du am Ende in der Unterkunft eine Ortstaxe, je nach Sterne-Kategorie ein paar Euro. Unter 14 Jahren frei.", warn: "Höhe: suedtirol.com nennt 1,50–2,50 € (Stand 2024), sudtirol.com 2–3 € (seit 2025). Gemeinden dürfen mehr verlangen. Am besten bei der Buchung fragen.", src: [Q.taxA, Q.taxB]},
      {h: "Was kostet ein Tag?", x: "Grobe Richtwerte: Cappuccino 2–2,50 €, einfaches Mittagessen 10–20 €, Abendessen für zwei im mittleren Restaurant etwa 50–80 €, Bier 0,5 l etwa 4–5 €, Busfahrt 1,50 €. Eine Taxifahrt von 8 km kostet um die 35 €.", warn: "Durchschnittswerte aus Nutzerangaben (Numbeo Mai 2025, livingcost Juni 2026), keine amtlichen Preise. Führer-Lokale liegen deutlich darüber.", src: [Q.numbeo, Q.living]}
    ]},
    {k: "sprache", i: "talk", t: "Sprache", items: [
      {h: "Deutsch oder Italienisch?", x: "In der Stadt Bozen sprechen rund drei Viertel der Menschen Italienisch als Muttersprache, etwa ein Viertel Deutsch (Erhebung 2024). Straßen und Schilder sind zweisprachig. In Hotels und vielen Lokalen kommst du mit Deutsch durch, ein paar Sätze Italienisch kommen trotzdem gut an.", src: [Q.lang1, Q.lang2]}
    ], phrases: [
      ["Guten Tag", "Buongiorno", "bu-on-DSCHOR-no"], ["Guten Abend", "Buonasera", "bu-o-na-SE-ra"], ["Danke", "Grazie", "GRAZ-zie"], ["Bitte (gern geschehen)", "Prego", "PRE-go"],
      ["Entschuldigung", "Scusi", "SKU-si"], ["Einen Tisch für zwei, bitte", "Un tavolo per due, per favore", "un TA-wo-lo per DU-e, per fa-WO-re"],
      ["Die Rechnung, bitte", "Il conto, per favore", "il KON-to, per fa-WO-re"], ["Wo ist …?", "Dov'è …?", "do-WE"],
      ["Ein Glas Rotwein", "Un bicchiere di vino rosso", "un bik-KJE-re di WI-no ROS-so"], ["Sprechen Sie Deutsch?", "Parla tedesco?", "PAR-la te-DES-ko"]
    ]},
    {k: "technik", i: "plug", t: "Handy, Strom, Wasser", items: [
      {h: "Handy und Internet", x: "In der EU telefonierst und surfst du zu deinen Heimatpreisen. Die Regel gilt mindestens bis 2032. Eine eSIM brauchst du in Italien nicht.", src: [Q.roam1, Q.roam2]},
      {h: "Steckdosen", x: "230 Volt wie zu Hause. Flache Eurostecker passen überall. Schuko-Stecker passen nicht in die italienischen Steckdosen mit drei Löchern in einer Reihe (Typ L), dafür einen kleinen Reiseadapter einpacken.", src: [Q.plugA, Q.plugB]},
      {h: "Leitungswasser", x: "Das Leitungswasser in Südtirol ist trinkbar und wird laufend kontrolliert. Eine Trinkflasche spart Geld, an vielen Brunnen kannst du nachfüllen.", src: [Q.water, Q.aa]}
    ]},
    {k: "barriere", i: "access", t: "Barrierefreiheit", items: [
      {h: "Unterwegs", x: "Das Portal „Südtirol für alle“ prüft Hotels, Lokale, Museen und Wege auf Barrierefreiheit. Das Archäologiemuseum hat Aufzüge. Für Hilfe beim Ein- und Aussteigen am Bahnhof Bozen den Mobilitätsservice mindestens 24 Stunden vorher bestellen.", src: [Q.barr, Q.icemanR]},
      {h: "Altstadt", x: "~Die Lauben sind eben und überdacht. Auf dem Kopfsteinpflaster rund um Obstmarkt und Dom wird es mit Rollstuhl oder Kinderwagen holprig."}
    ]},
    {k: "sicher", i: "shield", t: "Einreise, Gesundheit, Notfall", items: [
      {h: "Ausweis", x: "Für Deutsche reicht der Personalausweis, ein Visum brauchst du nicht.", src: [Q.aa, Q.adacE]},
      {h: "Krankenversicherung", x: "Die Europäische Krankenversicherungskarte (Rückseite der Gesundheitskarte) mitnehmen. Das Auswärtige Amt rät zusätzlich zu einer Auslandsreisekrankenversicherung mit Rücktransport. Besondere Impfungen sind für Italien nicht nötig.", src: [Q.aa, Q.adacE]},
      {h: "Notruf 112", x: "Die europäische Notrufnummer 112 funktioniert auch in Italien, kostenlos und vom Handy.", src: [Q.aa, Q.eu112]},
      {h: "Taschendiebe", x: "Vor allem in Touristenzentren und an Bahnhöfen. Dokumente als Kopie aufs Handy, wenig Bargeld.", src: [Q.aa, Q.adacE]}
    ]}
  ],
  // Packliste: Grundausstattung + automatisch nach Klima des Reisemonats (siehe reiseplan.js)
  pack: ["Personalausweis und Krankenversicherungskarte", "Bequeme Schuhe fürs Pflaster", "Reiseadapter für italienische Steckdosen (Typ L)", "Trinkflasche (Leitungswasser ist trinkbar)", "Leichtes Tuch oder Jacke für Kirchen", "Feste Schuhe, wenn du auf den Ritten oder die Seiser Alm willst"],

  // Datumsbezogene Hinweise (erscheinen, wenn das Reisedatum passt)
  cal: [
    {from: "2026-11-27", to: "2027-01-06", n: "Bozner Christkindlmarkt", x: "Waltherplatz, täglich 10–19 Uhr, am 25.12. geschlossen, 24.12. nur bis 16 Uhr.", src: [Q.ckm1, Q.ckm2]},
    {from: "2027-07-01", to: "2027-09-15", n: "Pragser Wildsee nur mit Reservierung", x: "Zeitraum wie 2026 angenommen, Regeln für 2027 folgen im Frühjahr.", src: [Q.pragsO, Q.pragsS], est: true}
  ],
  // Feiertage in Südtirol (ohne Ostern/Pfingsten, die rechnet die App selbst aus)
  hol: [["01-01","Neujahr"],["01-06","Heilige Drei Könige"],["04-25","Tag der Befreiung"],["05-01","Tag der Arbeit"],["06-02","Tag der Republik"],["08-15","Mariä Himmelfahrt"],["11-01","Allerheiligen"],["12-08","Mariä Empfängnis"],["12-25","Weihnachten"],["12-26","Stephanstag"]],
  holMove: ["osterm", ["pfingstm", "Pfingstmontag (Südtirol)"]],
  closed: [{wd: 1, notM: [7, 8], x: "Ötzi-Museum geschlossen."}]
};
}
