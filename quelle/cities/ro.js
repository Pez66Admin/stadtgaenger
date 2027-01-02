/* ---------- Rosenheim: fertig vorbereitete Stadt (wie George Town und Malakka) ----------
   Recherche Dezember 2026: Stadt Rosenheim (Altstadtrundgang, rosenheim.jetzt), Stadtarchiv Rosenheim (Schauplätze),
   Wikipedia, Wikivoyage, Bayern Tourismus. Fakten gegen mindestens zwei Quellen geprüft. Koordinaten mit OpenStreetMap
   (Workflow "Orte prüfen", quelle/check-ro.json) gegengeprüft. Audio-Schlüssel mit Präfix "ro-". */
const RO_Q = {
  fly: ["Stadt Rosenheim: Altstadtrundgang (Faltblatt 2025)", "https://rosenheim.jetzt/_Resources/Persistent/a/f/5/c/af5cea7a368048e7ef7d4020fdea74011229ec6e/RosenheimTourismus_Flyer_Rundgang_Altstadt_DL_PRINT.pdf"],
  wp: ["Wikipedia: Rosenheim", "https://de.wikipedia.org/wiki/Rosenheim"],
  wv: ["Wikivoyage: Rosenheim", "https://de.wikivoyage.org/wiki/Rosenheim"],
  bt: ["Bayern Tourismus: Citycheck Rosenheim", "https://bavaria.travel/stories/citycheck-rosenheim"],
  pt: ["phototravellers: Rosenheim Sehenswürdigkeiten", "https://phototravellers.de/rosenheim-sehenswuerdigkeiten/"],
  saBahn: ["Stadtarchiv Rosenheim: Erster Bahnhof", "https://www.stadtarchiv.de/stadtgeschichte/schauplaetze/14-erster-rosenheimer-bahnhof/"],
  saSal: ["Stadtarchiv Rosenheim: Saline", "https://www.stadtarchiv.de/stadtgeschichte/schauplaetze/19-saline/"],
  saFaerb: ["Stadtarchiv Rosenheim: Tor zum Färberviertel", "https://www.stadtarchiv.de/stadtgeschichte/schauplaetze/12-tor-zum-faerberviertel/"],
  rjMus: ["Rosenheim Tourismus: Städtisches Museum", "https://rosenheim.jetzt/en/tourist-information/sights-and-attractions/kulturstaetten/staedtisches-museum-im-mittertor"],
  rjHolz: ["Rosenheim Tourismus: Holztechnisches Museum", "https://rosenheim.jetzt/en/tourist-information/sights-and-attractions/kulturstaetten/holztechnisches-museum-am-max-josefs-platz"],
  rjLoreto: ["Rosenheim Tourismus: Loretokapelle", "https://rosenheim.jetzt/en/tourist-information/sights-and-attractions/kirchen/loretokapelle"],
  rjBlut: ["Rosenheim Tourismus: Wallfahrtskirche Heilig Blut", "https://rosenheim.jetzt/en/tourist-information/sights-and-attractions/kirchen/wallfahrtskirche-heilig-blut"],
  rjMangf: ["Rosenheim Tourismus: Mangfallpark", "https://rosenheim.jetzt/en/tourist-information/sights-and-attractions/parks/mangfallpark"],
  rjLeucht: ["Rosenheim Tourismus: Leuchtenwald", "https://rosenheim.jetzt/en/tourist-information/sights-and-attractions/kulturstaetten/leuchtenwald-mangfallpark"],
  lok: ["Museen in Bayern: Lokschuppen, Ausstellung RÖMER", "https://museen-in-bayern.de/en/exhibitions/exhibition/lokschuppen-rosenheim/exhibition/15905"],
  gal: ["Städtische Galerie: Besucherinfo", "https://galerie.rosenheim.de/en/visit/visitor-information/"],
  wwa: ["Wasserwirtschaftsamt Rosenheim: Saisonstart Inn-Museum", "https://www.wwa-ro.bayern.de/wir/presse/doc/pm_saisonstartinn-museum2025.pdf"],
  burg: ["komoot: Burgstall Rosenheim (Schlossberg)", "https://www.komoot.com/highlight/618814"]
};
const RO = {
  id: "ro", name: "Rosenheim", gq: "Rosenheim", region: "Oberbayern, Deutschland", alias: ["Rosenheim Stadt"], prep: 1,
  center: [47.8556, 12.1282],
  transport: [{n:"Stadtbus", min:1, max:15, gm:"transit"}, {n:"Taxi", min:1, max:25, gm:"driving"}],
  intro: "Rosenheim liegt dort, wo die Mangfall in den Inn mündet, eine Stunde südöstlich von München. Die Altstadt mit ihren bunten Häusern im Inn-Salzach-Stil ist klein und gemütlich, und an klaren Tagen siehst du die Berge.",
  catNames: {tempel:"Kirchen & Kapellen", kolonial:"Geschichte & Bauwerke", streetart:"Kunst & Skulpturen", essen:"Wirtshäuser & Märkte", viertel:"Plätze & Gassen", spaziergang:"Parks & Flussufer", aussicht:"Aussicht & Natur"},
  pois: []
};
{ const Q = RO_Q, add = p => { p.chk = p.id >= 24 ? "2027-01" : "2026-12"; RO.pois.push(p); };

add({id:1, q:"Max-Josefs-Platz, Rosenheim", n:"Max-Josefs-Platz", c:"viertel", lat:47.8557, lon:12.1274, m:25, r:3, sc:1,
 s:"Die gute Stube der Stadt: ein langer Platz mit bunten Bürgerhäusern im Inn-Salzach-Stil, Laubengängen und Cafés. Früher war hier der Getreidemarkt.",
 t:"Im Advent steht hier der Christkindlmarkt. Schau nach oben: Viele Häuser haben hohe Mauern vor dem Dach, die das Dach verstecken.",
 wp:["de:Max-Josefs-Platz (Rosenheim)"], src:[Q.fly, Q.wp, Q.bt],
 l:`## Der Platz
Du stehst auf dem Max-Josefs-Platz, dem Herzstück der Altstadt. Früher hieß er Innerer Markt, und hier war die Schranne, der Getreidemarkt. Seit 1984 ist der Platz Fußgängerzone, und die Rosenheimer nennen ihn ihre gute Stube.

Rosenheim war im Mittelalter ein Markt von Schiffsleuten. Auf dem Inn zogen Pferde flache Holzboote, die Plätten, flussaufwärts, oft mit Getreide beladen. Bis etwa 1600 gehörte Rosenheim zu den größten Märkten Bayerns.

## Die Häuser
Die Häuser hier sind im Inn-Salzach-Stil gebaut, wie du ihn auch aus Wasserburg oder Burghausen kennst. Typisch sind die Laubengänge im Erdgeschoss, gewölbte Räume, Erker und vor allem die hohen, geraden Mauern vor dem Dach. Dahinter verstecken sich sogenannte Grabendächer, die zur Mitte hin abfallen.

Der Grund ist der große Marktbrand von 1641. Danach baute man die Häuser so, dass ein Feuer nicht mehr so leicht von Dach zu Dach springen konnte. Ihr Kern ist teilweise noch aus dem 14. und 15. Jahrhundert. Im 19. Jahrhundert wurden viele Häuser aufgestockt und die Fassaden neu gestaltet.

## Achte auf die Details
Das Haus Nummer 22 war von 1641 bis 1878 das Rathaus. Eine Tafel zeigt, wie es vor der Aufstockung aussah, und die Getreidesäcke erinnern an den Handel auf der Schranne.

Am Haus Stockhammer hängt ein Wirtshausschild mit einem Schiffszug: Pferde ziehen beladene Boote den Inn hinauf. Und das Haus Nummer 18, lange das Weinhaus Fortner, genannt Zum Santa, gehört zu den ältesten Bürgerhäusern der Stadt. Seine Fassade bekam 1745 ihren verspielten Rokoko-Schmuck, drinnen ist ein gotisches Gewölbe erhalten. Heute ist dort ein Wirtshaus.

Vor dem Bergmeister-Haus mit seinem Eckerker steht ein Brunnen mit dem heiligen Nepomuk, dem Schutzpatron der Schiffsleute. Und in der Hafnerstraße findest du ein Relief des Flussgottes Inn von 1927, das an die Innschifffahrt erinnert.`});

add({id:2, q:"Mittertor, Rosenheim", n:"Mittertor und Städtisches Museum", c:"museum", lat:47.8564, lon:12.1283, m:45, r:3,
 s:"Das einzige erhaltene Tor des alten Marktes und im Kern das älteste Gebäude der Stadt. Drinnen erzählt das Städtische Museum Rosenheims Geschichte von den Römern bis heute.",
 t:"Museum Di bis Sa 10 bis 17 Uhr, am 1., 3. und 5. Sonntag im Monat 13 bis 17 Uhr. Das Tor selbst kannst du jederzeit durchqueren.",
 wp:["de:Mittertor (Rosenheim)","de:Städtisches Museum Rosenheim"], src:[Q.fly, Q.wp, Q.rjMus],
 l:`## Das Tor
Das Mittertor ist das letzte von ehemals fünf Toren des alten Marktes Rosenheim. Vor 1350 war es das Osttor des Marktes, der von einem doppelten Graben umgeben war. Als der Markt im 15. Jahrhundert wuchs, trennte es den Inneren Markt, den heutigen Max-Josefs-Platz, vom Äußeren Markt, dem heutigen Ludwigsplatz.

Im Tor saß damals die Verwaltung, die Marktschreiberei. Nach dem großen Brand von 1641 bekam es seinen Zwiebelturm. Im Kern ist das Mittertor das älteste Gebäude der Stadt.

Schau dir die Seite zum Ludwigsplatz an. Dort siehst du das Rosenheimer Wappen, eine weiße Rose auf rotem Grund, und daneben das bayerische Wappen. Und am Schuhhaus Reindl gleich nebenan steckt eine Kanonenkugel aus der Zeit Napoleons in der Wand.

## Das Museum
Seit 1895 ist im Mittertor das Städtische Museum untergebracht. Es zeigt die Geschichte der Stadt und der Region, von der Römerzeit bis ins 20. Jahrhundert. Damals hieß der Ort Pons Aeni, die Brücke über den Inn, und war eine römische Militärstation.

Besonders anschaulich ist das Modell des mittelalterlichen Rosenheim. Darauf erkennst du gut die Marktgräben, die Tore und den Fluss, der die Stadt reich gemacht hat.`});

add({id:3, q:"Stadtpfarrkirche St. Nikolaus, Rosenheim", n:"St. Nikolaus", c:"tempel", lat:47.8557, lon:12.1281, m:20, r:3,
 s:"Die Stadtpfarrkirche mit dem 65 Meter hohen Zwiebelturm ist das Wahrzeichen Rosenheims. Drinnen leuchten moderne Glasfenster, die die Bürger mitfinanziert haben.",
 t:"Der Eintritt ist frei. Vom Turm gibt es einen barrierefreien Panoramablick, die Öffnungszeiten erfährst du in der Tourist-Info.",
 wp:["de:St. Nikolaus (Rosenheim)"], src:[Q.fly, Q.wp, Q.wv, Q.bt],
 l:`## Der Turm
Der Zwiebelturm von St. Nikolaus ist 65 Meter hoch und von fast überall in der Stadt zu sehen. Er ist das Wahrzeichen Rosenheims.

Die Kirche entstand um 1450 als spätgotischer Bau mit spitzem Turmhelm. Beim großen Marktbrand von 1641 brannte sie bis auf die Mauern aus. Beim Wiederaufbau bis 1657 bekam der Turm seine barocke Zwiebel, so wie viele Kirchen im Inntal.

Der heilige Nikolaus passt gut zu Rosenheim: Er ist unter anderem der Schutzpatron der Schiffer und Flößer, und die Innschifffahrt hat den Ort groß gemacht.

## In der Kirche
1880 wurde das Kirchenschiff um drei Joche in Richtung Ludwigsplatz verlängert. Von 2004 bis 2007 wurde die Kirche saniert und innen neu gestaltet. Dabei kamen die neuen Glasfenster des Künstlers Karl-Martin Hartmann dazu. Viele Rosenheimer haben dafür gespendet.

Das älteste Kunstwerk der Kirche ist eine Schutzmantelmadonna von 1514. Maria breitet darauf ihren Mantel schützend über die Menschen aus. Such sie dir in Ruhe, die Kirche ist meist angenehm still, auch wenn draußen Markt ist.`});

add({id:4, q:"Heilig-Geist-Kirche, Rosenheim", n:"Heilig-Geist-Kirche", c:"tempel", lat:47.856, lon:12.1265, m:15, r:2,
 s:"Die kleine Spitalkirche von 1449 ist gotisch im Kern und wurde später barock umgestaltet. In der Wolfgangskapelle hängt ein Bild aus dem 15. Jahrhundert.",
 t:"Liegt nur ein paar Schritte vom Max-Josefs-Platz in der Heilig-Geist-Straße.",
 wp:["de:Heilig-Geist-Kirche (Rosenheim)"], src:[Q.fly, Q.wv],
 l:`Die Heilig-Geist-Kirche ließ der Rosenheimer Bürger Hans Stier um 1449 bauen, als Kirche zu einer Spitalstiftung. Ein Spital war damals eine Mischung aus Altenheim, Armenhaus und Krankenhaus.

Ursprünglich war die Kirche rein gotisch. Ab 1684 wurde sie barock umgestaltet, und der Turm bekam statt des gotischen Spitzhelms eine Zwiebel.

Sehenswert ist das sogenannte Lucca-Bild in der Wolfgangskapelle. Es ist eine Secco-Malerei aus dem 15. Jahrhundert, also auf den trockenen Putz gemalt. So eine alte Malerei hat den Stadtbrand von 1641 überstanden, und das macht sie in Rosenheim zu etwas Besonderem.`});

add({id:5, q:"Ludwigsplatz, Rosenheim", n:"Ludwigsplatz und Grüner Markt", c:"viertel", lat:47.8562, lon:12.1292, m:20, r:2, open:"morgens",
 s:"Der zweite große Platz der Altstadt mit dem Fischbrunnen und dem täglichen Grünen Markt. Hier wurde früher Fisch verkauft.",
 t:"Der Markt ist von Montag bis Samstag vormittags am lebendigsten. Samstags gibt es am Wurststand Weißwürste.",
 wp:["de:Ludwigsplatz (Rosenheim)"], src:[Q.fly, Q.wv, Q.bt],
 l:`Der Ludwigsplatz war der Äußere Markt, der im 15. Jahrhundert bei der Erweiterung des Marktes entstand. Das Mittertor trennt ihn vom Max-Josefs-Platz.

Zur Landesgartenschau 2010 wurde der Platz neu gestaltet und der Stadtbach teilweise wieder freigelegt. Seitdem plätschert hier wieder Wasser durch die Altstadt.

Der Fischbrunnen stammt von dem Bildhauer Hans Albertshofer aus dem Jahr 1928. Er erinnert daran, dass hier früher die Fische verkauft wurden. Vom selben Künstler ist auch das Relief des Flussgottes Inn in der Hafnerstraße.

Von Montag bis Samstag ist hier der Grüne Markt mit Obst, Gemüse, Blumen und Käse aus der Region. Am Samstagvormittag ist besonders viel los, dann stehen die Rosenheimer am Wurststand für Weißwürste und Wiener an.`});

add({id:6, q:"Holztechnisches Museum, Max-Josefs-Platz 4, Rosenheim", n:"Holztechnisches Museum", c:"museum", lat:47.8551, lon:12.1264, m:45, r:2,
 s:"Ein Museum über Holz, wie es wächst, verarbeitet und verbaut wird, passend zur Holzstadt Rosenheim. Im Ellmaierhaus ist eine alte Himmelsleiter erhalten.",
 t:"Di bis Fr 10 bis 17 Uhr, Sa 13 bis 17 Uhr, am 2. und 4. Sonntag 13 bis 17 Uhr. Montags geschlossen.",
 wp:["de:Holztechnisches Museum Rosenheim"], src:[Q.fly, Q.rjHolz, Q.wv],
 l:`## Das Haus
Das Holztechnische Museum ist seit 1990 im Ellmaierhaus am Max-Josefs-Platz untergebracht, einem alten Bürgerhaus im Inn-Salzach-Stil. Darin ist eine sogenannte Himmelsleiter erhalten, eine steile, gerade Treppe, die über mehrere Stockwerke nach oben führt. So eine Treppe sparte in den schmalen, tiefen Häusern viel Platz.

## Die Ausstellung
Auf über 400 Quadratmetern geht es um Holz: wie es wächst, wie es früher und heute bearbeitet wird und was man daraus baut. Es gibt Werkzeuge, Modelle, Maschinen und Filme.

Das passt zu Rosenheim. Die Stadt ist seit Langem ein Zentrum der Holzwirtschaft. 1925 wurde hier das Holztechnikum gegründet, aus dem die Hochschule Rosenheim hervorging, und das ift Rosenheim prüft Fenster und Türen für ganz Europa.`});

add({id:7, q:"Rathaus Rosenheim, Königstraße", n:"Rathaus (alter Bahnhof)", c:"kolonial", lat:47.8532, lon:12.1293, m:10, r:3,
 s:"Das Rathaus war ursprünglich Rosenheims erster Bahnhof von 1858. Heute kennen es Millionen als Polizeistation aus der ZDF-Serie Die Rosenheim-Cops.",
 t:"Am besten von vorne fotografieren, vom Platz an der Königstraße. Gegenüber liegt der Lokschuppen.",
 wp:["de:Rathaus Rosenheim"], src:[Q.fly, Q.saBahn, Q.wp, Q.pt],
 l:`## Ein Bahnhof wie ein Schloss
Was aussieht wie ein kleines Schloss, wurde als Bahnhof gebaut. Von 1856 bis 1858 entstand er nach Plänen des Architekten Eduard Rüber, mit Sichtziegeln und Bändern aus Naturstein. Damals lag er noch auf freiem Feld vor dem Ort. Er galt als einer der schönsten Bahnhöfe Bayerns.

Dass die Bahn von München nach Salzburg überhaupt durch Rosenheim führte, lag auch an der Saline: Die Stadt war wirtschaftlich wichtig.

## Vom Bahnhof zum Rathaus
Schon nach rund 20 Jahren war der Bahnhof zu klein. Rosenheim wurde zum Eisenbahnknoten, und für mehr Gleise zog der Bahnhof Ende der 1870er Jahre an seinen heutigen Platz. 1878 wurde das alte Gebäude zum Rathaus. Bis 1997 wurde es immer wieder umgebaut und erweitert.

## Die Rosenheim-Cops
Seit 2002 läuft im ZDF die Krimiserie Die Rosenheim-Cops. Das Rathaus spielt darin die Polizeistation. Wenn dir das Gebäude also bekannt vorkommt, liegt das wahrscheinlich am Fernsehen. Die Stadt bietet sogar eigene Führungen zu den Drehorten an.`});

add({id:8, q:"Lokschuppen, Rathausstraße, Rosenheim", n:"Lokschuppen", c:"museum", lat:47.8527, lon:12.1282, m:120, r:3,
 s:"Im alten Lokomotivschuppen zeigt Rosenheim große Erlebnisausstellungen. Bis 1. August 2027 läuft RÖMER, Gesichter eines Weltreiches.",
 t:"Täglich 10 bis 17 Uhr, Eintritt 19,50 Euro, ermäßigt 8 Euro. Am 24. und 31. Dezember geschlossen. Zeiten vorher prüfen.",
 wp:["de:Lokschuppen Rosenheim"], src:[Q.fly, Q.saBahn, Q.lok, Q.wv],
 l:`## Der Lokschuppen
Gegenüber dem Rathaus, also dem alten Bahnhof, steht der halbrunde Lokschuppen. Von 1857 bis 1878 standen hier die Dampflokomotiven. Als der Bahnhof umzog, wurde der Schuppen lange als städtisches Lagerhaus genutzt.

Seit 1988 ist er ein Ausstellungszentrum. Jedes Jahr gibt es eine große Erlebnisausstellung, oft zu Geschichte, Natur oder fernen Kulturen. Mit bis zu 280.000 Besuchern im Jahr gehört der Lokschuppen zu den erfolgreichsten Ausstellungshäusern Europas.

## Die Ausstellung RÖMER
Bis 1. August 2027 läuft die Ausstellung RÖMER, Gesichter eines Weltreiches. Das passt gut: Schon die Römer hatten hier am Inn eine Station namens Pons Aeni. Für Kinder gibt es die Mitmachaktion LOCDVNVM, eine Römerstadt aus Legosteinen, die kostet 3 Euro extra.`});

add({id:9, q:"Städtische Galerie Rosenheim", n:"Städtische Galerie", c:"museum", lat:47.8522, lon:12.1299, m:60, r:2,
 s:"Ausstellungshaus für moderne und zeitgenössische Kunst, besonders aus der Region. Das Gebäude von 1937 stammt von German Bestelmeyer.",
 t:"Di bis So 12 bis 17 Uhr, Eintritt 6 Euro, bis 21 Jahre frei. Montags geschlossen.",
 wp:["de:Städtische Galerie Rosenheim"], src:[Q.fly, Q.gal, Q.wp],
 l:`Die Städtische Galerie gehört zu den wichtigsten Kunsthäusern der Region. Sie zeigt Werkschauen bekannter Künstlerinnen und Künstler der Moderne und vor allem Kunst aus dem Raum Rosenheim, vom Chiemsee bis ins Inntal.

Das Haus selbst wurde von 1935 bis 1937 von dem Münchner Architekten German Bestelmeyer gebaut. Die Ausstellungen wechseln mehrmals im Jahr. Was gerade läuft, steht auf der Website der Galerie.`});

add({id:10, q:"Salingarten, Rosenheim", n:"Salingarten", c:"streetart", lat:47.8535, lon:12.1242, m:15, r:2, g:1,
 s:"Ein kleiner Skulpturenpark vor dem Kongresszentrum. Wo heute Bronzefiguren stehen, wurde von 1810 bis 1958 Salz gesiedet.",
 t:"Gut für eine kurze Pause auf dem Weg zwischen Bahnhof und Altstadt.",
 wp:["de:Salingarten"], src:[Q.fly, Q.wp, Q.bt],
 l:`An dieser Stelle stand von 1607 bis 1803 ein Kapuzinerkloster. 1810 entstand hier die Saline, die Salzsiederei. Die Gebäude wurden 1967 abgerissen, und heute steht hier das Kultur- und Kongresszentrum, das alle KU'KO nennen.

1987 wurde der Garten davor zu einem Skulpturenpark mit großen Plastiken von Bildhauern aus der Region. Bekannt ist die Bronze Mensch und Pferd von Heinrich Kirchner. Mensch und Tier stehen darin auf einer Ebene, ganz ohne Reiter und Herr.

Lauf eine Runde und schau dir die Figuren aus der Nähe an. Die meisten Besucher eilen hier nur zum Bahnhof durch.`});

add({id:11, q:"Solepumpenhaus, Reifenstuelstraße, Rosenheim", n:"Solepumpenhaus", c:"kolonial", lat:47.8523, lon:12.126, m:10, r:1, g:1,
 s:"Das kleine Pumpenhaus ist einer der letzten Reste der Saline. Über eine rund 80 Kilometer lange Leitung kam die Sole aus Bad Reichenhall.",
 t:"Außen mit Infotafeln, jederzeit zugänglich.",
 wp:["de:Saline Rosenheim"], src:[Q.saSal, Q.fly, Q.bt, Q.pt],
 l:`Salz machte Rosenheim im 19. Jahrhundert reich. Die salzhaltige Sole wurde aus Bad Reichenhall durch eine rund 80 Kilometer lange Leitung aus Holzrohren bis hierher gepumpt. In Rosenheim gab es genug Holz aus den Wäldern im Inntal, um die Sole in großen Pfannen zu verkochen, bis Salz übrig blieb.

1810 ging die Saline in Betrieb, zuerst mit vier Sudpfannen, ab 1869 mit sechs. Sie brachte den ersten großen Aufschwung und war ein Grund, warum die Bahn nach Salzburg über Rosenheim gebaut wurde. 1958 wurde die Salzproduktion eingestellt, weil sie sich nicht mehr lohnte.

Auf der Leitung mussten Höhen überwunden werden. Dafür gab es Pumpenhäuser wie dieses: Ein Wasserrad trieb über ein Kolbenwerk die Pumpe an, die die Sole in hoch gelegene Becken drückte. Zusammen mit dem alten Verwaltungsgebäude in der Salinstraße ist es alles, was von der Saline geblieben ist.`});

add({id:12, q:"Riedergarten, Rosenheim", n:"Riedergarten", c:"spaziergang", lat:47.8546, lon:12.128, m:20, r:2, g:1,
 s:"Ein verwunschener kleiner Stadtpark von 1729, einst Kräutergarten des Stadtapothekers. Mit Apothekergarten, Stadtbach, Kneippbecken und einem Mammutbaum.",
 t:"Ideal für eine ruhige Pause abseits der Fußgängerzone, nur wenige Schritte vom Max-Josefs-Platz.",
 wp:["de:Riedergarten"], src:[Q.fly, Q.wp, Q.bt, Q.pt],
 l:`Der Riedergarten ist einer der ruhigsten Orte in der Innenstadt, obwohl er nur ein paar Schritte vom Max-Josefs-Platz entfernt liegt.

Der Stadtapotheker legte ihn 1729 als privaten Garten an, vor allem für Heilpflanzen und Kräuter. 1925 verkaufte die Familie Rieder den Garten an die Stadt, daher der Name. 2002 wurde er neu gestaltet und der Stadtbach wieder offengelegt, und zur Landesgartenschau 2010 kam ein Apothekergarten mit beschrifteten Heilkräutern dazu.

Schau dir die alten Bäume an, darunter ein Mammutbaum und eine Blutbuche. Im Sommer kannst du im Kneippbecken die Füße abkühlen.`});

add({id:13, q:"St. Joseph, Ludwigsplatz, Rosenheim", n:"Spitalkirche St. Joseph", c:"tempel", lat:47.8555, lon:12.1296, m:10, r:1, g:1,
 s:"Eine kleine Barockkirche am Ludwigsplatz, 1618 von einem Bürger gestiftet. Innen Rokokokanzel und Bilder eines Rosenheimer Malers.",
 t:"Wird oft übersehen. Ein kurzer Blick hinein lohnt sich.",
 wp:["de:St. Joseph (Rosenheim)"], src:[Q.fly, Q.wp],
 l:`Die Spitalkirche St. Joseph ließ der Rosenheimer Bürger Simon Peer 1618 und 1619 als Kirche zu einer Spitalstiftung bauen. Beim Marktbrand 1641 brannte sie ab, und sein Sohn Andreas Peer baute sie wieder auf.

Mitte des 18. Jahrhunderts wurde sie neu eingerichtet: mit einem barocken Altar, einer verspielten Rokokokanzel und Bildern des Rosenheimer Malers Joseph Anton Höttinger, die das Leben des heiligen Joseph erzählen.`});

add({id:14, q:"Erlöserkirche, Rosenheim", n:"Erlöserkirche", c:"tempel", lat:47.853, lon:12.1305, m:10, r:1,
 s:"Die evangelische Backsteinkirche von 1886 im neugotischen Stil. Ihr Architekt wurde später Dombaumeister in Straßburg.",
 t:"Im Pfarrgarten gibt es wechselnde Kunstausstellungen.",
 wp:["de:Erlöserkirche (Rosenheim)"], src:[Q.fly, Q.wp],
 l:`Im katholischen Oberbayern war Rosenheim lange fast rein katholisch. Erst mit der Saline und der Eisenbahn kamen im 19. Jahrhundert viele Protestanten in die Stadt, Beamte, Ingenieure und Eisenbahner.

Für sie baute der Leipziger Architekt August Hartel 1885 und 1886 die Erlöserkirche, einen neugotischen Bau aus Backstein. Hartel wurde später Dombaumeister in Straßburg.

Drinnen hängen Nachbildungen von Reliefs des Nürnberger Bildhauers Adam Kraft, zwei Bilder von Luther und Melanchthon und seit 1999 ein abstrakter Kreuzweg der Münchner Künstlerin Petra Winterkamp.`});

add({id:15, q:"Gillitzerblock, Münchener Straße, Rosenheim", n:"Gillitzerblock", c:"kolonial", lat:47.8553, lon:12.1247, m:5, r:1,
 s:"Prächtige Gründerzeitfassaden an der Münchener Straße, Ende des 19. Jahrhunderts von einem Münchner Unternehmer gebaut.",
 t:"Liegt auf dem Weg vom Bahnhof in die Altstadt.",
 wp:["de:Gillitzerblock"], src:[Q.fly, Q.pt],
 l:`Von 1894 bis 1897 baute der Münchner Unternehmer Thomas Gillitzer hier einen ganzen Block mit ursprünglich 15 Häusern, im Stil der Neurenaissance und des Neubarock. Rosenheim war damals im Aufschwung, und die Häuser sollten großstädtisch wirken.

Ende der 1960er Jahre wurde ein großer Teil abgerissen und unter anderem durch ein Kaufhaus ersetzt. Die prächtigen Fassaden zur Straße hin blieben aber teilweise erhalten und wurden restauriert.`});

add({id:16, q:"Loretokapelle, Ebersberger Straße, Rosenheim", n:"Loretokapelle", c:"tempel", lat:47.8613, lon:12.1263, m:10, r:1, g:1,
 s:"Eine kleine Kapelle von 1636, gestiftet aus einem Gelübde. Daneben liegt die Loretowiese, auf der jedes Jahr das Herbstfest stattfindet.",
 t:"Gut zu verbinden mit einem Spaziergang über die Loretowiese.",
 wp:["de:Loretokapelle (Rosenheim)"], src:[Q.rjLoreto, Q.wp],
 l:`Die Loretokapelle hat eine schöne Entstehungsgeschichte. Der Rosenheimer Georg Schaur erkrankte im Jahr 1600 auf einer Pilgerreise nach Rom und Loreto schwer. Er gelobte, zu Hause eine Kapelle zu bauen, wenn er wieder gesund würde.

Gebaut wurde sie erst 1635 und 1636, da war Schaur inzwischen Bürgermeister von Rosenheim. Geweiht hat sie der Fürstbischof von Freising.

Gleich nebenan liegt die Loretowiese. Hier steht jedes Jahr ab dem letzten Samstag im August für 16 Tage das Rosenheimer Herbstfest, eines der größten Volksfeste Bayerns.`});

add({id:17, q:"Färberstraße, Rosenheim", n:"Färberstraße", c:"viertel", lat:47.8564, lon:12.1304, m:15, r:2, g:1,
 s:"Das alte Handwerkerviertel am Mühlbach, wo Färber, Lederer, Fischer und Metzger arbeiteten. Heute eine ruhige Gasse mit Wirtshaus und Weinbar.",
 t:"Abends schön für ein Glas Wein. Die Terrasse des Wirtshauses zum Johann Auer liegt direkt über dem Mühlbach.",
 wp:[], src:[Q.saFaerb, Q.bt, Q.wv],
 l:`Im 16. Jahrhundert entstanden außerhalb der Marktgräben Handwerkerviertel am Mühlbach. Östlich des Ludwigsplatzes nutzten Färber, Lederer, Fischer und Metzger das Wasser für ihre Arbeit. In den Markt kamen sie durch ein kleines Tor, das Färbertor. Es stand bis 1873.

Anders als die Häuser am Max-Josefs-Platz haben die Häuser hier einfache Satteldächer. Brände und Hochwasser haben das Viertel mehrmals zerstört. Nach dem Brand von 1847 wurden zwei Häuserzeilen ganz neu aufgebaut. Die steilen Dächer und die Fenster mit flachen Bögen stammen aus dieser Zeit, dem späten Biedermeier.

Heute ist es eine ruhige Ecke mit Wirtshaus und Weinbar, nur ein paar Schritte vom Trubel entfernt.`});

add({id:18, q:"Flötzinger Bräustüberl, Rosenheim", n:"Flötzinger Bräustüberl", c:"essen", lat:47.8548, lon:12.1217, m:60, r:2,
 s:"Das Wirtshaus der Rosenheimer Brauerei, die auch das Festbier für das Herbstfest braut. Bayerische Küche, Bier frisch vom Fass.",
 t:"Am Wochenende abends besser reservieren.",
 wp:["de:Flötzinger Bräu"], src:[Q.wp, Q.bt, Q.wv],
 l:`Um 1900 gab es in Rosenheim neun Brauereien. Heute brauen noch das Auerbräu, das Flötzinger Bräu und eine kleine Weißbierbrauerei.

Das Flötzinger Bräu braut das Märzen für das Rosenheimer Herbstfest. Im Bräustüberl an der Samerstraße kannst du die Biere frisch vom Fass probieren, dazu gibt es bayerische Küche wie Schweinebraten, Knödel und Brotzeiten.`});

add({id:19, q:"Inn-Museum, Innstraße 74, Rosenheim", n:"Inn-Museum", c:"museum", lat:47.8549, lon:12.141, m:45, r:1, g:1,
 s:"Ein kleines Museum am Fluss über 2000 Jahre Schifffahrt auf dem Inn: Plätten, Schiffszüge und die harte Arbeit der Schiffsleute.",
 t:"Nur von April bis Oktober geöffnet, Samstag und Sonntag 10 bis 16 Uhr. Im Winter geschlossen.",
 wp:["de:Inn-Museum"], src:[Q.wwa, Q.wv, Q.bt],
 l:`Ohne den Inn gäbe es Rosenheim nicht. Über 2000 Jahre lang war der Fluss eine der wichtigsten Handelsstraßen zwischen Italien, Tirol und Bayern. Flussabwärts trieben die Boote mit der Strömung. Flussaufwärts zogen Pferde auf dem Uferweg ganze Schiffszüge aus flachen Holzbooten, den Plätten.

Das Inn-Museum des Wasserwirtschaftsamts zeigt, was transportiert wurde, vom Getreide bis zu Stoffen und Gewürzen, wie die Schiffsleute lebten und wie gefährlich die Fahrt war. Ein zweiter Teil erklärt, wie man den Inn heute wieder naturnäher gestaltet.

Mitte des 19. Jahrhunderts übernahm die Eisenbahn den Transport, und die Innschifffahrt endete.`});

add({id:20, q:"Innbrücke, Rosenheim", n:"Innufer und Innbrücke", c:"spaziergang", lat:47.854, lon:12.142, m:30, r:2, sc:1,
 s:"Ein Spaziergang am grünen Inn mit Blick auf die Berge. Hier überquerten schon die Römer den Fluss.",
 t:"Am schönsten am späten Nachmittag. Bei klarer Sicht siehst du im Süden die Chiemgauer Alpen und den Wendelstein.",
 wp:[], src:[Q.wp, Q.wwa],
 l:`Hier am Inn begann alles. Die Römer hatten an diesem Flussübergang eine Militärstation namens Pons Aeni, die Brücke über den Inn. Im Mittelalter siedelten sich Schiffsleute an, und auf der anderen Seite stand auf dem Schlossberg die Burg Rosenheim.

Heute ist der Inn hier ein breiter, grünlicher Gebirgsfluss. Auf den Uferwegen kannst du flussaufwärts Richtung Süden laufen, mit den Bergen vor dir, oder flussabwärts bis zum Innspitz, wo die Mangfall mündet.`});

add({id:21, q:"Mangfallpark, Rosenheim", n:"Mangfallpark und Leuchtenwald", c:"spaziergang", lat:47.8588, lon:12.135, m:45, r:2, sc:1,
 s:"Der rund 1,5 Kilometer lange Park an der Mangfall entstand zur Landesgartenschau 2010. Mit dem Leuchtenwald aus 30 Straßenlaternen aus ganz Europa und dem Innspitz, wo Mangfall und Inn zusammenfließen.",
 t:"Jederzeit offen. Abends sind die Laternen im Leuchtenwald besonders schön.",
 wp:["de:Mangfallpark"], src:[Q.rjMangf, Q.rjLeucht, Q.wv, Q.bt],
 l:`Der Mangfallpark entstand zur Bayerischen Landesgartenschau 2010. Er zieht sich rund eineinhalb Kilometer an der Mangfall entlang, über mehrere Brücken, bis zu ihrer Mündung in den Inn.

Das bekannteste Kunstwerk ist der Leuchtenwald der Künstlerin Sonja Vordermaier. 30 alte Straßenlaternen aus ganz Europa stehen hier wie Bäume in der Wiese, aus Städten wie Wien, Prag, Mailand, Triest, Glasgow und Sarajevo. Ein Kanaldeckel in der Mitte verrät, woher sie stammen.

Am nördlichen Ende, am Innspitz, fließt die Mangfall in den Inn. Sie kommt aus dem Tegernsee. Mit etwas Glück siehst du, wie das bräunliche Mangfallwasser und das grüne Innwasser noch eine Weile nebeneinander herfließen. Ein Aussichtssteg lädt dort zum Schauen ein.

Im Sommer finden im südlichen Teil des Parks Konzerte und das Rosenheimer Sommerfestival statt.`});

add({id:22, q:"Schloßberg, Stephanskirchen", n:"Schlossberg", c:"aussicht", lat:47.8561, lon:12.1435, m:60, r:1, g:1,
 s:"Auf der anderen Innseite stand die Burg Rosenheim, erstmals 1234 erwähnt. Heute gibt es dort einen Aussichtspunkt über Stadt, Inn und Alpen.",
 t:"Etwa 20 Minuten zu Fuß von der Altstadt über die Innbrücke, das letzte Stück geht bergauf.",
 wp:["de:Burg Rosenheim"], src:[Q.burg, Q.wv, Q.wp],
 l:`Auf dem Schlossberg, am Ostufer des Inn, stand die Burg Rosenheim. Sie wurde 1234 zum ersten Mal erwähnt und bewachte den Flussübergang und den Handel auf dem Inn. Am Fuß der Burg entstand die Siedlung der Schiffsleute, aus der Rosenheim wurde.

Von der Burg ist nichts mehr zu sehen. Heute stehen dort eine Infotafel, ein kleiner Pavillon und eine Bank mit Aussicht. Von oben schaust du über den Inn auf die Altstadt mit dem Zwiebelturm von St. Nikolaus und bei gutem Wetter weit in die Berge.`});

add({id:23, q:"Wallfahrtskirche Heilig Blut, Zugspitzstraße, Rosenheim", n:"Heilig Blut am Wasen", c:"tempel", lat:47.8356, lon:12.1201, m:20, r:1, g:1,
 s:"Eine spätgotische Wallfahrtskirche im Süden der Stadt, 1686 und 1687 barock umgestaltet. Mit feinem Stuck und einer achteckigen Brunnenkapelle.",
 t:"Etwa 2 Kilometer südlich der Altstadt, mit Stadtbus oder Rad gut erreichbar.",
 wp:["de:Heilig Blut (Rosenheim)"], src:[Q.rjBlut, Q.wp, Q.wv],
 l:`Die Wallfahrtskirche Heilig Blut liegt etwas außerhalb im Süden der Stadt. Sie ist im Kern spätgotisch, Anfang des 17. Jahrhunderts kam ein Langhaus dazu, und 1686 und 1687 wurde sie barock umgestaltet.

Drinnen ist der Stuck gut erhalten. Sehenswert ist eine spätgotische Schnitzgruppe, ein sogenannter Gnadenstuhl: Gottvater hält seinen gekreuzigten Sohn, darüber schwebt die Taube des Heiligen Geistes. Draußen steht eine kleine, achteckige Brunnenkapelle.`});

add({id:24, q:"Am Wasen 70, Rosenheim", n:"Rundkirche Westerndorf am Wasen", c:"tempel", lat:47.82235, lon:12.07835, m:25, r:2, g:1,
 s:"Eine barocke Rundkirche unter einer gewaltigen Zwiebelhaube, rund 20 Meter breit und 20 Meter hoch. Sie soll die größte in ganz Deutschland sein.",
 t:"Liegt am südwestlichen Stadtrand, am besten mit Rad oder Auto. Öffnungszeiten sind nicht bekannt, der Blick von außen lohnt auf jeden Fall.",
 src:[["ausflugsziele.jetzt: Kirche am Wasen","https://www.ausflugsziele.jetzt/ausflugsziel/kirche-st-johann-baptist-heilig-kreuz-am-wasen-rosenheim/"],["ADAC Maps: St. Johann Baptist und Heilig Kreuz","https://maps.adac.de/poi/st-johann-baptist-und-heilig-kreuz-rosenheim"],Q.wv],
 l:`## Draußen
Was für eine Haube! Diese Kirche scheint fast nur aus Dach zu bestehen. Die Zwiebel ist rund 20 Meter breit und 20 Meter hoch und soll die größte in Deutschland sein. Darunter steckt ein kunstvolles Gerüst aus Holz. Früher war sie mit Holzschindeln gedeckt, heute mit Schiefer.

Eine Kirche gab es hier schon 1315. Als sie baufällig wurde, ließ Pfarrer Kaspar Waldherr ab 1668 eine neue bauen. Die Pläne zeichnete der Münchner Baumeister Konstantin Bader, und Georg Zwerger aus Schliersee leitete den Bau. Statt eines langen Kirchenschiffs wählten sie einen Rundbau, das war im Barock etwas Besonderes. Der untere Teil des Turms stammt noch von der alten gotischen Kirche.

## Drinnen
Falls die Tür offen ist, stell dich genau in die Mitte des runden Raums und dreh dich langsam um. Auf dem schwarz und rot gefassten Hochaltar steht Maria mit zwölf Sternen auf einer Mondsichel. An ihrer Seite stehen Johannes der Täufer und der Evangelist Johannes. Das älteste Stück ist eine Pietà von 1520, also älter als die Kirche, in der sie steht.`});
}

/* ---------- Über Rosenheim (7 Themen, vorab eingesprochen) ---------- */
RO.about = [
{k:"blick", i:"🧭", t:"Auf einen Blick", x:`Rosenheim liegt in Oberbayern, etwa 60 Kilometer südöstlich von München, dort, wo die Mangfall in den Inn fließt. Mit gut 65.000 Einwohnern ist es eine überschaubare Stadt, aber das Zentrum einer ganzen Region zwischen Chiemsee und Inntal.

Die Altstadt ist klein und in einer Stunde zu Fuß erkundet. Herzstück sind der Max-Josefs-Platz und der Ludwigsplatz mit ihren bunten Häusern im Inn-Salzach-Stil, getrennt durch das Mittertor.

Bei klarem Wetter siehst du von vielen Ecken die Berge. Bis zur Grenze nach Österreich bei Kufstein ist es nur eine halbe Stunde.`},
{k:"geschichte", i:"📜", t:"Geschichte", x:`Schon die Römer hatten hier eine Station am Inn, Pons Aeni, die Brücke über den Inn. 1234 wird die Burg Rosenheim zum ersten Mal erwähnt, und darunter entstand eine Siedlung von Schiffsleuten. 1328 bekam Rosenheim das Marktrecht.

Durch die Schifffahrt auf dem Inn wurde der Markt reich. Im 17. Jahrhundert kamen dann schwere Zeiten: der Dreißigjährige Krieg, die Pest und 1641 ein großer Brand, der fast den ganzen Markt zerstörte.

Den neuen Aufschwung brachten 1810 die Saline und 1858 die Eisenbahn. 1864 machte König Ludwig der Zweite Rosenheim zur Stadt. Im Zweiten Weltkrieg wurde vor allem der Bahnhof bei Luftangriffen schwer getroffen.`},
{k:"salz", i:"🧂", t:"Salz, Holz und Eisenbahn", x:`Drei Dinge haben Rosenheim groß gemacht. Zuerst der Inn: Über Jahrhunderte zogen Pferde Schiffszüge flussaufwärts, beladen mit Getreide, Wein und Waren aus dem Süden.

Dann das Salz: Ab 1810 floss Sole aus Bad Reichenhall durch eine rund 80 Kilometer lange Holzleitung bis hierher und wurde in der Saline verkocht, bis 1958. Weil Rosenheim so wichtig war, führte man auch die Bahn von München nach Salzburg hier durch. Bald wurde die Stadt zu einem der großen Bahnknoten Bayerns.

Und das Holz: Aus den Wäldern im Inntal entstand eine starke Holzindustrie. 1925 wurde das Holztechnikum gegründet, heute die Hochschule Rosenheim. Bis heute gilt Rosenheim als Stadt des Holzes.`},
{k:"feste", i:"🎡", t:"Feste und Bräuche", x:`Das größte Ereignis des Jahres ist das Rosenheimer Herbstfest auf der Loretowiese. Es beginnt am letzten Samstag im August und dauert 16 Tage. Mit über einer Million Besuchern gehört es zu den größten Volksfesten Bayerns, und es ist deutlich gemütlicher als das Oktoberfest.

In der Fastenzeit gibt es das Starkbierfest, im Juli das Sommerfestival im Mangfallpark und am 1. Mai das Aufstellen der Maibäume.

Im Advent verwandeln sich der Max-Josefs-Platz und der Ludwigsplatz in den Christkindlmarkt mit rund 50 Holzhütten und Märchenfiguren auf den Dächern.

Und dann sind da die Rosenheim-Cops. Die ZDF-Serie läuft seit 2002 und hat die Stadt in ganz Deutschland bekannt gemacht. Das Rathaus spielt darin die Polizeistation.`},
{k:"bauen", i:"🏘️", t:"Häuser im Inn-Salzach-Stil", x:`Die Altstadt ist typisch für die Städte am Inn und an der Salzach. Die Häuser haben Laubengänge im Erdgeschoss, gewölbte Räume und Erker, und vor allem hohe, gerade Mauern vor dem Dach.

Hinter diesen Mauern liegen Grabendächer, die zur Mitte hin abfallen wie ein V. So sieht man von der Straße kein Dach, nur eine glatte Fassade. Der Grund war Brandschutz: Nach dem großen Brand von 1641 sollte ein Feuer nicht mehr so leicht von Haus zu Haus springen.

Achte auch auf die Farben. Die Fassaden sind in kräftigem Gelb, Rosa, Grün und Blau gestrichen, und an vielen Häusern hängen kunstvolle Wirtshausschilder.`},
{k:"essen", i:"🥨", t:"Essen und Trinken", x:`In Rosenheim isst du bayerisch: Schweinebraten mit Knödel, Brotzeit mit Obatzda und Radi, und am Vormittag Weißwürste mit süßem Senf und Brezn. Die Weißwurst soll das Zwölf-Uhr-Läuten nicht hören, sagt man, sie wird also bis Mittag gegessen.

In der Stadt brauen noch drei Brauereien, darunter das Auerbräu und das Flötzinger Bräu. Im Sommer sitzt du im Biergarten unter Kastanien.

Gutes aus der Region gibt es vom Chiemsee, etwa Renken und Saiblinge, und Wild aus den Bergwäldern. Die Restaurants mit Auszeichnungen liegen eher im Umland, zum Beispiel in Neubeuern oder am Samerberg, und lohnen einen kleinen Ausflug.`},
{k:"praktisch", i:"🧳", t:"Praktische Tipps", x:`Vom Münchner Hauptbahnhof bist du mit dem Zug in etwa einer Stunde in Rosenheim, auch Salzburg, Kufstein und Innsbruck sind direkt erreichbar. Seit Dezember 2023 gehört Rosenheim zum Münchner Verkehrsverbund, das Deutschlandticket gilt in Zügen und Stadtbussen.

Vom Bahnhof läufst du in etwa zehn Minuten in die Altstadt. Innerhalb der Stadt kommst du gut zu Fuß zurecht, für den Süden und die Seen gibt es Stadtbusse.

Viele Museen haben montags geschlossen, das Inn-Museum öffnet nur von April bis Oktober am Wochenende. Der Grüne Markt am Ludwigsplatz ist von Montag bis Samstag am Vormittag. Und an Sonntagen sind die Geschäfte zu, Cafés und Wirtshäuser aber offen.`}
];

/* ---------- Essen & Trinken: eigene Tipps (kuratiert) und Bar-Viertel ---------- */
RO.pois.forEach(p => { if (p.id===18) p.fk = ["lokal"]; if (p.id===5) p.fk = ["snack","street"]; });
RO.food = [
  {chk:"12/2026", n:"Wirtshaus zum Johann Auer", lat:47.8564, lon:12.1308, kinds:["lokal"], s:"Bayerisches Wirtshaus mit Terrasse direkt über dem Mühlbach. Wild aus den Bergwäldern, Fisch aus dem Chiemsee."},
  {chk:"12/2026", n:"Das Færber", lat:47.8564, lon:12.1300, kinds:["bar","cafe"], s:"Vinothek und Tagesbar in der Färberstraße, mit Antipasti und eigenem Gebäck. Sehr gut bewertet."},
  {chk:"12/2026", n:"Café Bergmeister", lat:47.8559, lon:12.1268, kinds:["cafe","sweet"], s:"Traditionscafé im Eckhaus am Max-Josefs-Platz. Kuchen mit Blick auf den Nepomukbrunnen."},
  {chk:"12/2026", n:"Wurststand am Ludwigsplatz", lat:47.8562, lon:12.1292, kinds:["snack","street"], s:"Samstagvormittag Treffpunkt der Rosenheimer: Weißwurst, Wiener und Pfefferbeißer am Grünen Markt."},
  {chk:"12/2026", n:"Kneipen rund um Weinstraße und Färberstraße", area:1, lat:47.8570, lon:12.1295, kinds:["bar"], s:"Kleines Ausgehviertel östlich des Ludwigsplatzes. Mehrere Bars, Weinbar und Wirtshäuser auf wenigen Metern. Einfach durchschlendern."}
];

/* ---------- Führer-Tipps (Format aus quelle/guides.js) ----------
   In Rosenheim selbst gibt es keine Einträge im Guide Michelin 2026 und im Slow Food Genussführer.
   Die nächsten ausgezeichneten Lokale liegen im Umland (Ausflug, mit Auto oder Bus). */
RO.guides = [
  {n:"Gocklwirt", lat:47.8589, lon:12.2044, kinds:["lokal"], s:"Ländliches Wirtshaus in Stephanskirchen mit einer Sammlung alter Landmaschinen. Bayerische Klassiker wie Böfflamott und Saisonmenüs. Etwa 6 km östlich.",
   g:[{s:"mich", l:"Empfehlung", y:"2026", u:"https://guide.michelin.com/de/de/bayern/stephanskirchen/restaurant/gocklwirt"}]},
  {n:"Auers Schlosswirtschaft", lat:47.7800, lon:12.1352, kinds:["lokal"], s:"Ehrliche regionale Küche unter dem Schloss Neubeuern, seit über 30 Jahren. Etwa 12 km südlich, schön mit einem Spaziergang durch das Dorf.",
   g:[{s:"mich", l:"Bib Gourmand", y:"2026", u:"https://guide.michelin.com/de/de/bayern/neubeuern/restaurant/auers-schlosswirtschaft"}]},
  {n:"Gasthof Alpenrose", lat:47.7763, lon:12.2336, kinds:["lokal"], s:"Gasthof am Kirchplatz von Grainbach am Samerberg, unter Linden mit Bergblick. Von Slow Food und Michelin empfohlen. Etwa 13 km südöstlich.",
   g:[{s:"sf", l:"Genussführer", y:"2025/26", u:"https://www.slowfood.de/netzwerk/vor-ort/chiemgau_rosenheimer_land/genussfuehrer"},
      {s:"mich", l:"Bib Gourmand", y:"2026", u:"https://guide.michelin.com/de/de/bayern/samerberg/restaurant/gasthof-alpenrose"}]}
];

/* ---------- Heute in Rosenheim ---------- */
RO.events = [
  {n:"Rosenheimer Christkindlmarkt", pid:1, w:{from:"2026-11-28", to:"2026-12-24"}, t:"10:30-20:00", s:"Rund 50 Hütten auf Max-Josefs-Platz und Ludwigsplatz, Märchenfiguren auf den Dächern, Kutschfahrten. Freitag und Samstag bis 21 Uhr, Heiligabend nur bis 13 Uhr.", ok:true},
  {n:"Der Nikolaus kommt zum Christkindlmarkt", pid:1, w:{dates:["2026-12-06"]}, t:"16:00-17:00", s:"Am Nikolaustag besucht der heilige Nikolaus den Markt.", ok:true},
  {n:"Grüner Markt am Ludwigsplatz", pid:5, w:{days:[1,2,3,4,5,6]}, t:"07:00-13:00", s:"Obst, Gemüse, Blumen und Käse aus der Region. Samstags mit Weißwurststand. Genaue Zeiten können abweichen.", ok:false},
  {n:"Orgelmusik zur Marktzeit", pid:3, w:{days:[6]}, t:"12:00-12:30", s:"Samstags eine halbe Stunde Orgelmusik in St. Nikolaus. Bitte vorher prüfen.", ok:false},
  {n:"Ausstellung RÖMER im Lokschuppen", pid:8, w:{from:"2026-03-20", to:"2027-08-01"}, t:"10:00-17:00", s:"Große Erlebnisausstellung über das Römische Reich. Am 24. und 31. Dezember geschlossen.", ok:true},
  {n:"Rosenheimer Herbstfest", pid:16, w:{from:"2027-08-28", to:"2027-09-12"}, t:"10:00-23:00", s:"16 Tage Volksfest auf der Loretowiese mit Bierzelten und Fahrgeschäften. Beginnt immer am letzten Samstag im August.", ok:false}
];

PREPARED.push({wp: "Rosenheim", c: () => RO, img: "linear-gradient(135deg,#1F4E79,#3F7CAC 55%,#E9B949)", tag: "Oberbayern, Deutschland", info: () => `${RO.pois.length} Orte · Führungen zum Anhören · Geheimtipps`});

// Linien-Skyline: Laubenhäuser mit Grabendach-Fassaden, Mittertor, Zwiebelturm St. Nikolaus, Heilig-Geist, Lokschuppen-Bogen, Berge (Wendelstein) dahinter
SKY.ro = { name:"Rosenheim", c:["#7FD1FF","#FFD166","#FF8FA3"], d:
  // Laubenhäuser links mit geraden Vorschussmauern und Bögen
  "M0 150 L0 112 L28 112 L28 150 M6 150 L6 140 Q10 134 14 140 L14 150 M18 150 L18 140 Q22 134 26 140 L26 150 " +
  "M28 150 L28 104 L54 104 L54 150 M34 150 L34 140 Q38 134 42 140 L42 150 M44 150 L44 140 Q48 134 52 140 L52 150 " +
  // Mittertor mit Zwiebel
  "M54 150 L54 98 L68 98 L68 76 C68 70 64 68 72 60 C80 68 76 70 76 76 L76 98 L90 98 L90 150 M64 150 L64 128 Q72 116 80 128 L80 150 " +
  // Laubenhaus
  "M90 150 L90 108 L118 108 L118 150 M96 150 L96 140 Q100 134 104 140 L104 150 M106 150 L106 140 Q110 134 114 140 L114 150 " +
  // St. Nikolaus: Kirchenschiff und hoher Zwiebelturm
  "M118 150 L118 100 L150 86 L150 150 M150 150 L150 64 L146 64 L146 56 L154 50 L154 42 C148 38 150 30 158 24 C166 30 168 38 162 42 L162 50 L170 56 L170 64 L166 64 L166 150 " +
  // Laubenhäuser rechts
  "M166 150 L166 110 L196 110 L196 150 M172 150 L172 140 Q176 134 180 140 L180 150 M184 150 L184 140 Q188 134 192 140 L192 150 " +
  "M196 150 L196 102 L222 102 L222 150 M202 150 L202 140 Q206 134 210 140 L210 150 M212 150 L212 140 Q216 134 220 140 L220 150 " +
  // Heilig-Geist mit kleiner Zwiebel
  "M222 150 L222 108 L240 100 L240 150 M240 150 L240 80 C236 76 238 70 244 64 C250 70 252 76 248 80 L248 150 " +
  // Lokschuppen-Bogen und Rathaus (alter Bahnhof) mit Giebel
  "M248 150 L248 120 Q276 96 304 120 L304 150 M258 150 L258 132 M276 150 L276 126 M294 150 L294 132 " +
  "M304 150 L304 108 L314 108 L314 98 L324 88 L334 98 L334 108 L344 108 L344 150 M318 150 L318 136 L330 136 L330 150 " +
  // Innbrücke mit Bögen und Berge rechts
  "M344 132 L400 132 M350 132 Q358 122 366 132 M366 132 Q374 122 382 132 M382 132 Q390 122 398 132",
  // Berge (Wendelstein und Chiemgauer Alpen) nur über den Dächern
  x:"M72 60 L72 52 M158 24 L158 12 M154 18 L162 18 M244 64 L244 58 " +
    "M0 98 L18 84 L32 90 L54 70 M90 84 L102 70 L118 80 M196 88 L212 74 L222 80 M250 96 L268 80 L282 88 L300 72 L312 84 M346 104 L362 76 L376 88 L392 66 L400 72" };
