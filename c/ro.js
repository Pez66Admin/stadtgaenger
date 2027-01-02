/* Stadtgänger: Stadtdaten Rosenheim, aus quelle/cities/ro.js, quelle/cities/ro_reise.js, quelle/cities/ro_umgebung.js (build.py, Audit B4) */
(function(){ const PREPARED = {push(){}};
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

/* ---------- Rosenheim: Umgebung (Tab „Umgebung“, Format quelle/umgebung.js) ----------
   Stand 07.12.2026, recherchiert von Claude mit dem festen Quellen-Mix (Chiemsee-Alpenland Tourismus, Bayerische Schlösserverwaltung,
   Betreiber der Bergbahnen, Wikipedia, Stadt- und Gemeindeseiten). Fahrzeiten sind ca.-Werte ab Max-Josefs-Platz, die Knöpfe öffnen Google Maps live.
   Statt Weingütern (gibt es hier nicht) Brauereien mit Bräustüberl; Auszeichnungen: European Beer Star 2025 und 2026.
   Koordinaten aus OpenStreetMap (Workflow „Orte prüfen“, quelle/check-ro-umg.json). */
const ROU = {
  ebs25: "https://european-beer-star.de/ebs-de-wAssets/docs/gewinnerliste-de/Gewinner_2025.pdf",
  ebs26: "https://european-beer-star.com/ebs-wAssets/docs/gewinnerliste-en/Gewinner_2026.pdf",
  schoen: "https://www.schoenramer.de/news/vier-european-beer-stars/"
};
const ROS = {
  ca: ["Chiemsee-Alpenland Tourismus", "https://www.chiemsee-alpenland.de/"],
  cc: ["Chiemsee-Chiemgau Tourismus", "https://www.chiemsee-chiemgau.info/"],
  dt: ["Deutsche Bahn: Deutschlandticket im Ausland", "https://www.bahn.de/faq/deutschlandticket-verkehrsmittel-ausland"]
};
const RO_BEER = "Im Bräustüberl kannst du die Biere frisch vom Fass probieren. Brauereiführungen gibt es meist nur zu festen Terminen oder nach Anmeldung, darum vorher auf der Seite der Brauerei schauen.";
const RO_DRIVE = "Wenn du Bier probierst, fahr nicht selbst. Mit Bus und Bahn oder einem Taxi bist du entspannter unterwegs.";

RO.around = { max: 90,
 wl: {one:1, n:"Brauereien", sub:"🍺 Brauereien mit Bräustüberl", rated:"🍺 Nur Brauereien mit Auszeichnung", sum:"nur ausgezeichnete Brauereien", lbl:"Auszeichnungen"},
 ptNote: "Mit dem Deutschlandticket fährst du in allen Regionalzügen und Bussen, auch bis Kufstein und Salzburg Hauptbahnhof. Bergbahnen und Schiffe kosten extra.",
 trips: [
/* ---- Chiemsee ---- */
{k:"herrenchiemsee", n:"Herrenchiemsee", c:["burg","see"], lat:47.86039, lon:12.40185, km:28, d:2, rain:1, q:"Neues Schloss Herrenchiemsee",
 pt:{min:60, how:[["🚆","Zug von Rosenheim nach Prien am Chiemsee, ca. 15 Min."],["🚂","Vom Bahnhof zum Hafen Prien-Stock: ca. 20 Min. zu Fuß oder im Sommer mit der Chiemsee-Bahn"],["⛴️","Schiff zur Herreninsel, ca. 15 Min."],["🚶","Vom Steg ca. 20 Min. durch den Wald zum Neuen Schloss"]]},
 car:{min:45, park:"Parkplätze am Hafen Prien-Stock (gebührenpflichtig). Weiter nur mit dem Schiff."},
 sn:"Schiffe und Schloss gibt es das ganze Jahr, im Winter fahren die Schiffe seltener. Das Neue Schloss siehst du nur mit Führung, Tickets gibt es an der Kasse an der Schiffsanlegestelle.",
 x:`Auf der Herreninsel im Chiemsee ließ König Ludwig der Zweite sein größtes Schloss bauen, nach dem Vorbild von Versailles. Höhepunkt ist der fast hundert Meter lange Spiegelsaal. Fertig wurde das Schloss nie, und der König wohnte nur wenige Tage darin. Mit dem Schiff von Prien aus bist du in einer Viertelstunde auf der Insel.`,
 l:`Die Herreninsel ist die größte Insel im Chiemsee. Schon im Mittelalter stand hier ein Kloster der Augustiner-Chorherren. Nach der Säkularisation kaufte König Ludwig der Zweite von Bayern die Insel im Jahr 1873, auch um die alten Wälder vor dem Abholzen zu retten.

Ab 1878 ließ er hier das Neue Schloss bauen. Sein großes Vorbild war Versailles, das Schloss des französischen Sonnenkönigs Ludwig des Vierzehnten, den er sehr verehrte. Herrenchiemsee sollte kein Wohnschloss sein, sondern ein Denkmal für das absolute Königtum.

Der berühmteste Raum ist die Große Spiegelgalerie. Sie ist fast hundert Meter lang und damit sogar länger als das Vorbild in Versailles. Dutzende Kristalllüster und Kandelaber mit tausenden Kerzen hängen dort. Prunkvoll sind auch das Paradeschlafzimmer und das Prunktreppenhaus.

Fertig wurde das Schloss nie. Als der König 1886 starb, war das Geld längst ausgegeben, und viele Räume waren noch leer. Ludwig selbst wohnte nur etwa zehn Tage im Herbst 1885 hier. Wenige Wochen nach seinem Tod wurde das Schloss für Besucher geöffnet.

Im Alten Schloss, dem früheren Kloster, tagte 1948 der Verfassungskonvent. Hier entstanden wichtige Entwürfe für das Grundgesetz der Bundesrepublik. Eine Ausstellung erinnert daran. Nimm dir nach der Führung Zeit für einen Spaziergang um die Insel, der Weg ist eben und führt immer wieder an den See.`,
 vor:["Führung durch das Neue Schloss mit Spiegelgalerie","König-Ludwig-II.-Museum im Schloss","Altes Schloss mit Ausstellung zum Verfassungskonvent","Rundweg um die Insel, ca. 1,5 Std., eben"],
 src:[["Bayerische Schlösserverwaltung: Herrenchiemsee","https://www.herrenchiemsee.de/"],["Wikipedia: Schloss Herrenchiemsee","https://de.wikipedia.org/wiki/Schloss_Herrenchiemsee"],["Chiemsee-Schifffahrt","https://www.chiemsee-schifffahrt.de/"],ROS.cc]},

{k:"fraueninsel", n:"Fraueninsel", c:["kloster","see","dorf"], lat:47.87172, lon:12.42500, km:30, d:2, q:"Frauenchiemsee",
 pt:{min:65, how:[["🚆","Zug nach Prien am Chiemsee, ca. 15 Min."],["🚶","Zum Hafen Prien-Stock ca. 20 Min. zu Fuß (Sommer: Chiemsee-Bahn)"],["⛴️","Schiff zur Fraueninsel, ca. 30 Min., oft mit Halt auf der Herreninsel"]]},
 car:{min:50, park:"Parkplätze am Hafen Prien-Stock oder in Gstadt (von dort ist die Überfahrt am kürzesten)."},
 sn:"Ganzjährig. An den ersten beiden Adventswochenenden (Donnerstag bis Sonntag) ist hier die Inselweihnacht, ein Christkindlmarkt mit vielen Besuchern. Früh fahren lohnt sich.",
 x:`Die Fraueninsel ist klein, autofrei und in einer halben Stunde umrundet. Seit über 1200 Jahren leben hier Benediktinerinnen im Kloster Frauenwörth. Die Nonnen machen Likör und Lebkuchen, die Fischer verkaufen frisch geräucherte Renken. Dazu kommen alte Bäume, Gärten und Blick auf die Berge.`,
 l:`Die Fraueninsel ist die zweitgrößte Insel im Chiemsee, aber nur etwa fünfzehn Hektar groß. Rund dreihundert Menschen leben hier, Autos gibt es keine. Gegründet wurde das Kloster Frauenwörth im achten Jahrhundert, wohl von Herzog Tassilo dem Dritten. 782 wurde die Kirche geweiht.

Ältester Bau der Insel ist die Torhalle aus der Zeit der Karolinger, mehr als tausend Jahre alt. Im Obergeschoss sind Reste alter Wandmalereien erhalten. Daneben steht der freistehende Glockenturm mit seiner Zwiebelhaube, das Wahrzeichen der Insel.

In der Klosterkirche liegt die selige Irmengard begraben. Sie war eine Urenkelin Karls des Großen und Äbtissin des Klosters. Noch heute kommen Pilger zu ihrem Grab. Die Benediktinerinnen führen das Kloster bis heute und verkaufen im Klosterladen ihren Likör, Lebkuchen und Marzipan.

Ein Spaziergang um die Insel dauert nur eine halbe Stunde. Du kommst an Fischerhäusern vorbei, an Gärten und an der großen Linde, unter der schon Künstler im neunzehnten Jahrhundert saßen. Damals war die Insel ein beliebtes Ziel für Maler, die hier die Landschaft des Chiemsees malten.

Zum Mittag gibt es bei den Fischern geräucherte Renken und Saiblinge aus dem See, oft mit Brot und Meerrettich. Im Advent verwandelt sich die Insel an zwei Wochenenden in einen Christkindlmarkt.`,
 vor:["Klosterkirche und karolingische Torhalle","Klosterladen mit Likör und Lebkuchen","Räucherfisch bei den Inselfischern","Rundweg um die Insel, ca. 30 Min."],
 src:[["Wikipedia: Frauenchiemsee","https://de.wikipedia.org/wiki/Frauenchiemsee"],["Wikipedia: Kloster Frauenwörth","https://de.wikipedia.org/wiki/Kloster_Frauenw%C3%B6rth"],["ADAC: Inselweihnacht Chiemsee","https://www.adac.de/der-adac/regionalclubs/suedbayern/reise-freizeit/besondere-christkindlmaerkte-bayern-inselweihnacht-chiemsee/"],ROS.cc]},

{k:"seeon", n:"Kloster Seeon", c:["kloster","see"], lat:47.97369, lon:12.44469, km:35, d:1, q:"Kloster Seeon",
 pt:{min:80, note:"Bus fährt selten", how:[["🚆","Zug nach Bad Endorf, ca. 12 Min."],["🚌","Regionalbus Richtung Seeon, fährt nicht oft. Verbindung vorher in Google Maps prüfen."]]},
 car:{min:35, park:"Parkplatz am Kloster"},
 x:`Kloster Seeon liegt auf einer Insel im Klostersee, nur über einen Damm erreichbar. Fast neunhundert Jahre lebten hier Benediktiner. Auch der junge Mozart war mehrmals zu Gast. Heute ist das Kloster ein Kulturzentrum mit Klosterwirtschaft. Ein schöner, ruhiger Ort für einen Spaziergang um den See.`,
 vor:["Klosterkirche St. Lambert","Spaziergang um den Klostersee","Kleine Kirche St. Walburg am Ufer","Einkehr in der Klostergaststätte (siehe Essen)"],
 src:[["Kloster Seeon (Bezirk Oberbayern)","https://www.kloster-seeon.de/"],["Wikipedia: Kloster Seeon","https://de.wikipedia.org/wiki/Kloster_Seeon"],ROS.cc]},

/* ---- Berge ---- */
{k:"kampenwand", n:"Kampenwand & Aschau", c:["bahn","alm","burg"], lat:47.75289, lon:12.35199, km:25, d:2, q:"Kampenwandseilbahn, Aschau im Chiemgau",
 pt:{min:65, how:[["🚆","Zug nach Prien, ca. 15 Min."],["🚆","Chiemgaubahn von Prien nach Aschau, ca. 20 Min."],["🚶","Vom Bahnhof ca. 20 Min. zur Talstation der Kampenwandseilbahn"],["🚡","Seilbahn hinauf, Bergstation auf knapp 1.500 m"]]},
 car:{min:35, park:"Parkplatz an der Talstation in Aschau"},
 sn:"Die Seilbahn fährt fast das ganze Jahr, im Frühjahr und Spätherbst gibt es eine Pause für die Wartung. Im Winter ist oben ein kleines Skigebiet.",
 x:`Die Kampenwand mit ihren zackigen Felsen ist der Hausberg des Chiemgaus. Die kleinen Viererkabinen der Seilbahn fahren seit den Fünfzigerjahren hinauf. Oben gehst du auf einem fast ebenen Panoramaweg und siehst den ganzen Chiemsee mit seinen Inseln. Unten in Aschau steht auf einem Felsen Schloss Hohenaschau.`,
 l:`Die Kampenwand ist 1.669 Meter hoch und von Weitem an ihrer gezackten Felskrone zu erkennen. Auf dem Ostgipfel steht das Chiemgaukreuz, eines der größten Gipfelkreuze der bayerischen Alpen. Für den Gipfel brauchst du allerdings Trittsicherheit, das letzte Stück ist felsig.

Viel bequemer ist die Kampenwandseilbahn. Sie fährt seit 1957 von Aschau hinauf, noch immer mit kleinen Kabinen für vier Personen. Die Bahn soll in den nächsten Jahren erneuert werden, Strecke und Stationen bleiben dabei gleich.

Oben bei der Bergstation liegt die Sonnenalm. Von dort führt ein fast ebener Panoramaweg über die Almwiesen. Du schaust über das ganze Voralpenland, auf den Chiemsee mit Herren- und Fraueninsel, und bei klarem Wetter bis zu den Berchtesgadener Bergen. Im Sommer weiden hier Kühe, und mehrere Almen laden zur Brotzeit ein.

Zurück im Tal lohnt sich Aschau selbst. Hoch über dem Ort thront Schloss Hohenaschau, eine Burg aus dem zwölften Jahrhundert, die später zum Barockschloss umgebaut wurde. Im Sommer gibt es Führungen. Im Ort sitzt das Sternerestaurant Residenz Heinz Winkler, eines von mehreren ausgezeichneten Restaurants rund um Aschau und Frasdorf.`,
 vor:["Panoramaweg an der Bergstation, fast eben","Einkehr in der Sonnenalm (GenussKüche Bayern)","Schloss Hohenaschau (Führungen meist Mai bis Oktober)","Für Geübte: Gipfel mit Chiemgaukreuz"],
 src:[["Kampenwandseilbahn","https://www.kampenwand.de/"],["Chiemsee-Chiemgau: Kampenwandbahn","https://www.chiemsee-chiemgau.info/en/kampenwandbahn-aschau-en"],["Wikipedia: Kampenwand","https://de.wikipedia.org/wiki/Kampenwand"],["Wikipedia: Schloss Hohenaschau","https://de.wikipedia.org/wiki/Schloss_Hohenaschau"]]},

{k:"wendelstein", n:"Wendelstein", c:["bahn","natur","kloster"], lat:47.70220, lon:12.01226, km:25, d:2, q:"Wendelsteinbahn Talstation, Brannenburg",
 pt:{min:75, how:[["🚆","Zug Richtung Kufstein bis Brannenburg, ca. 15 Min."],["🚶","Vom Bahnhof ca. 20 Min. zur Talstation der Zahnradbahn"],["🚞","Zahnradbahn auf den Wendelstein, ca. 25 Min."]]},
 car:{min:30, park:"Parkplatz an der Talstation in Brannenburg (Zahnradbahn) oder in Bayrischzell-Osterhofen (Seilbahn)"},
 sn:"Die Zahnradbahn macht vom 16. November bis 22. Dezember 2026 Wartungspause. Die Seilbahn von Bayrischzell-Osterhofen fährt meist weiter. Bei Nebel siehst du oben wenig, vorher die Webcam prüfen.",
 x:`Der Wendelstein ist mit 1.838 Metern einer der markantesten Berge im Inntal. Seit 1912 fährt eine Zahnradbahn hinauf, in etwa 25 Minuten von Brannenburg. Oben stehen die höchstgelegene Kirche Deutschlands, eine Sternwarte und der Eingang zu einer Tropfsteinhöhle. Der Rundblick reicht über die halben Alpen.`,
 l:`Die Wendelstein-Zahnradbahn wurde zwischen 1910 und 1912 gebaut und gehört zu den ältesten Bergbahnen Deutschlands. Sie fährt 7,6 Kilometer von Brannenburg im Inntal hinauf und überwindet dabei mehr als 1.200 Höhenmeter. Unterwegs geht es durch Tunnels und über Galerien, die direkt in den Fels gebaut sind.

Die Bergstation liegt auf 1.723 Metern. Von hier sind es noch etwa zwanzig bis dreißig Minuten auf einem gesicherten Steig zum Gipfel. Auf dem Weg kommst du am Wendelsteinkircherl vorbei. Es wurde 1890 geweiht und gilt als höchstgelegene Kirche Deutschlands.

Auf dem Gipfel steht das Observatorium der Universität München. Die Sternwarte ist eine der modernsten in Deutschland, weil hier oben die Luft oft sehr klar ist. Daneben gibt es einen Geopark-Rundweg, der zeigt, wie die Alpen entstanden sind.

Unter dem Gipfel liegt die Wendelsteinhöhle. Ein Teil davon ist für Besucher geöffnet, mit Tropfsteinen und Spalten im Kalkstein. Im Winter ist sie meist geschlossen.

Von der anderen Seite fährt seit 1970 eine Seilbahn aus Bayrischzell-Osterhofen hinauf. Viele fahren mit der Zahnradbahn hinauf und mit der Seilbahn hinunter, dann fehlt aber der Rückweg zum Auto. Mit Bus und Bahn klappt diese Runde besser.`,
 vor:["Gipfelweg zum Wendelsteinkircherl und zum Gipfel, ca. 30 Min.","Geopark-Rundweg","Wendelsteinhöhle (meist Sommer)","Einkehr im Wendelsteinhaus"],
 src:[["Wendelsteinbahn","https://www.wendelsteinbahn.de/en/cog-railway"],["Wikipedia: Wendelstein","https://de.wikipedia.org/wiki/Wendelstein_(Berg)"],["Wikipedia: Wendelsteinbahn","https://de.wikipedia.org/wiki/Wendelsteinbahn"],ROS.ca]},

{k:"hochries", n:"Hochries & Samerberg", c:["bahn","alm"], lat:47.74735, lon:12.24904, km:18, d:2, m:[4,5,6,7,8,9,10], q:"Hochriesbahn, Samerberg",
 pt:{min:55, note:"Bus fährt nicht oft", how:[["🚌","Bus von Rosenheim nach Grainbach am Samerberg, ca. 40 Min."],["🚡","Sessellift bis zur Mittelstation, dann Pendelbahn, zusammen ca. 20 Min."]]},
 car:{min:25, park:"Parkplatz an der Talstation in Grainbach"},
 sn:"Die Hochriesbahn fährt von Anfang April bis Ende Oktober. Von November bis März ist kein Betrieb, dann geht es nur zu Fuß hinauf.",
 x:`Die Hochries ist der Hausberg der Rosenheimer. Erst mit einem Einersessellift, dann mit einer kleinen Pendelbahn kommst du fast bis zum Gipfel auf rund 1.570 Metern. Oben steht die Hochrieshütte der Rosenheimer Alpenvereinssektion, und du siehst vom Chiemsee bis zum Wendelstein. Unten am Samerberg warten gute Gasthäuser.`,
 vor:["Hochrieshütte des Alpenvereins, 10 Min. von der Bergstation","Blick auf Chiemsee und Inntal","Einkehr am Samerberg: Gasthof Alpenrose oder Entenwirt (siehe Essen)"],
 src:[["Hochriesbahn Infoflyer 2026","https://samerberg.de/cdn/uploads/01-hbb-infoflyer-2026-low-final.pdf"],["Wikipedia: Hochries","https://de.wikipedia.org/wiki/Hochries"],ROS.ca]},

{k:"tatzelwurm", n:"Tatzelwurm-Wasserfall", c:["natur"], lat:47.67130, lon:12.08265, km:30, d:1, q:"Tatzelwurm Wasserfall, Oberaudorf",
 pt:null, ptno:"Mit Bus und Bahn kaum erreichbar. Mit dem Auto über die Tatzelwurmstraße (kleine Mautstraße) oder von Oberaudorf hinauf.",
 car:{min:35, park:"Wanderparkplatz am Gasthof Tatzelwurm, von dort ca. 10 Min. zu Fuß"},
 sn:"Im Winter kann der Weg vereist sein, die Tatzelwurmstraße ist dann teils gesperrt.",
 x:`In einer Schlucht oberhalb von Oberaudorf stürzt der Auerbach über zwei Stufen in die Tiefe. Der Sage nach hauste hier ein Drache, der Tatzelwurm. Ein kurzer Waldweg führt vom Parkplatz zu den Wasserfällen. Gut zu verbinden mit einer Einkehr im Gasthof oben am Weg.`,
 vor:["Kurzer Weg zu oberem und unterem Fall","Gasthof Tatzelwurm am Parkplatz"],
 src:[["Wikipedia: Tatzelwurm (Wasserfall)","https://de.wikipedia.org/wiki/Tatzelwurm_(Wasserfall)"],["Oberaudorf Tourismus","https://www.oberaudorf.de/"]]},

/* ---- Städtchen ---- */
{k:"wasserburg", n:"Wasserburg am Inn", c:["dorf"], lat:48.06075, lon:12.23301, km:30, d:2, rain:1, q:"Marienplatz, Wasserburg am Inn",
 pt:{min:50, how:[["🚆","Zug RB 44 Richtung Mühldorf bis Wasserburg (Inn) Bahnhof in Reitmehring, ca. 26 Min."],["🚌","Stadtbus in die Altstadt, ca. 10 Min."]]},
 car:{min:35, park:"Parkhäuser am Rand der Altstadt, die Altstadt selbst ist eng"},
 x:`Wasserburg liegt fast ganz vom Inn umschlossen, wie auf einer Halbinsel. Durch das Brucktor kommst du in eine Altstadt mit bunten Fassaden, Laubengängen und Innstadt-Häusern wie in Rosenheim. Am Marienplatz stehen das gotische Rathaus und das Kernhaus mit seiner prächtigen Rokoko-Fassade. Vom Ufer gegenüber hast du den schönsten Blick.`,
 l:`Wasserburg ist eine der ältesten Städte Altbayerns. Der Inn macht hier eine enge Schleife und umschließt die Altstadt fast vollständig. Das machte den Ort im Mittelalter sicher und reich. Wasserburg war ein wichtiger Hafen für Salz, Wein und Getreide, das auf Schiffen den Inn hinunter fuhr.

Du betrittst die Altstadt über die Innbrücke und durch das Brucktor. Dahinter beginnen die Gassen mit den typischen Häusern der Inn-Salzach-Städte: hohe Fassaden mit geraden Dachkanten, darunter Laubengänge, unter denen man trocken einkaufen kann.

Am Marienplatz steht das Rathaus aus dem fünfzehnten Jahrhundert mit seinem Treppengiebel. Gegenüber leuchtet das Kernhaus. Seine Fassade wurde im achtzehnten Jahrhundert von Johann Baptist Zimmermann mit Stuck geschmückt, einem der großen Künstler des bayerischen Rokoko.

Über der Stadt liegt die Burg der Wittelsbacher, und die Stadtpfarrkirche St. Jakob ist eine große gotische Hallenkirche. Im Museum Wasserburg erfährst du mehr über Handel und Handwerk am Inn.

Den schönsten Blick auf die Stadt hast du von der Schönen Aussicht am anderen Ufer. Von dort siehst du, wie eng der Fluss die Häuser umschließt. Ein Bummel durch die Altstadt dauert gut zwei Stunden, mit Café oder Mittagessen auch einen halben Tag.`,
 vor:["Brucktor und Innbrücke","Marienplatz mit Rathaus und Kernhaus","Stadtpfarrkirche St. Jakob","Aussichtspunkt Schöne Aussicht am anderen Innufer"],
 src:[["Stadt Wasserburg am Inn","https://www.wasserburg.de/"],["Wikipedia: Wasserburg am Inn","https://de.wikipedia.org/wiki/Wasserburg_am_Inn"],["Fahrplan RB 44","https://www.fahrplan.guru/linie/deutschland/bayern/rosenheim/rb44"]]},

{k:"rott", n:"Klosterkirche Rott am Inn", c:["kloster"], lat:47.98249, lon:12.12932, km:18, d:1, rain:1, q:"Pfarrkirche St. Marinus und Anianus, Rott am Inn",
 pt:{min:35, how:[["🚆","Zug RB 44 Richtung Mühldorf bis Rott (Inn), ca. 15 Min."],["🚶","Vom Bahnhof ca. 15 Min. zur Kirche"]]},
 car:{min:20, park:"Parkplätze am Kirchberg"},
 x:`Die ehemalige Klosterkirche von Rott ist ein Juwel des bayerischen Rokoko. Johann Michael Fischer baute sie um 1760, die Figuren schuf Ignaz Günther. Innen ist alles hell, weiß und gold, mit einer großen Kuppel voller Fresken. Für einen kurzen Halt auf dem Weg nach Wasserburg ideal.`,
 vor:["Kuppelfresko von Matthäus Günther","Figuren von Ignaz Günther","Grab von Franz Josef Strauß auf dem Friedhof"],
 src:[["Wikipedia: Kloster Rott","https://de.wikipedia.org/wiki/Kloster_Rott"],["Gemeinde Rott am Inn","https://www.rottinn.de/"]]},

{k:"neubeuern", n:"Neubeuern", c:["dorf","burg"], lat:47.77442, lon:12.13881, km:12, d:1, q:"Marktplatz, Neubeuern",
 pt:{min:35, how:[["🚌","Bus von Rosenheim nach Neubeuern, ca. 30 Min."]]},
 car:{min:20, park:"Parkplatz am Ortsrand, der Marktplatz ist klein"},
 x:`Neubeuern ist ein Bilderbuchdorf über dem Inntal. Um den Marktplatz stehen bunte Häuser mit Erkern, darüber thront das Schloss Neubeuern, heute ein Internat. Vom Schlossberg schaust du weit ins Inntal und auf den Wendelstein. Unten im Dorf wartet Auers Schlosswirtschaft mit Bib Gourmand.`,
 vor:["Marktplatz mit Marktbrunnen","Spaziergang zum Schlossberg (Schloss nur von außen)","Einkehr: Auers Schlosswirtschaft (siehe Essen)"],
 src:[["Wikipedia: Neubeuern","https://de.wikipedia.org/wiki/Neubeuern"],["Wikipedia: Schloss Neubeuern","https://de.wikipedia.org/wiki/Schloss_Neubeuern"],ROS.ca]},

{k:"kufstein", n:"Kufstein & Festung", c:["burg","dorf"], lat:47.58101, lon:12.16887, km:32, d:2, rain:1, q:"Festung Kufstein",
 pt:{min:40, how:[["🚆","Zug von Rosenheim nach Kufstein, ca. 20 bis 30 Min."],["🚶","Vom Bahnhof über die Innbrücke in die Altstadt, ca. 10 Min."],["🚠","Festungsbahn oder zu Fuß zur Festung"]]},
 car:{min:30, park:"Parkhäuser in der Innenstadt. Auf der Autobahn in Österreich brauchst du eine Vignette, über die Landstraße nicht."},
 x:`Kufstein liegt gleich hinter der Grenze in Tirol. Über der Stadt thront die mächtige Festung auf einem Felsen. Dort steht die Heldenorgel, eine der größten Freiorgeln der Welt. Jeden Mittag um zwölf erklingt sie über die ganze Stadt. Unten lockt die Römerhofgasse mit ihren alten Weinstuben.`,
 l:`Kufstein ist die zweitgrößte Stadt Tirols und liegt nur gut zwanzig Kilometer von Rosenheim entfernt. Jahrhundertelang war die Stadt zwischen Bayern und Tirol umkämpft. Erst 1504 kam sie endgültig zu Tirol, nachdem Kaiser Maximilian die Festung mit Kanonen beschossen hatte.

Die Festung Kufstein steht auf einem steilen Felsen über dem Inn. Sie wurde immer wieder ausgebaut. Der mächtige Rundturm, der Kaiserturm, hat Mauern, die an manchen Stellen über sieben Meter dick sind. Später diente die Festung als Gefängnis, vor allem für politische Gefangene.

Im Bürgerturm der Festung steht die Heldenorgel. Sie wurde 1931 zur Erinnerung an die Toten des Ersten Weltkriegs gebaut und gilt als größte Freiorgel der Welt. Jeden Tag um zwölf Uhr spielt sie, und die Musik ist in der ganzen Stadt zu hören. Im Sommer gibt es ein zweites Konzert am Abend.

Hinauf geht es mit der Festungsbahn oder zu Fuß über einen überdachten Treppengang. Oben gibt es ein Museum zur Geschichte der Festung und der Stadt.

Unten in der Stadt lohnt die Römerhofgasse. Die schmale Gasse mit ihren alten Häusern ist voller Weinstuben und kleiner Lokale. Am Innufer kannst du gemütlich spazieren und auf die Festung schauen.`,
 vor:["Festung mit Kaiserturm und Museum","Heldenorgel, täglich um 12 Uhr","Römerhofgasse","Spaziergang am Inn"],
 src:[["Festung Kufstein","https://www.festung.kufstein.at/"],["Wikipedia: Festung Kufstein","https://de.wikipedia.org/wiki/Festung_Kufstein"],["Wikipedia: Heldenorgel","https://de.wikipedia.org/wiki/Heldenorgel"],ROS.dt]},

{k:"salzburg", n:"Salzburg", c:["dorf","burg","feste"], lat:47.79852, lon:13.04615, km:85, d:3, rain:1, q:"Residenzplatz, Salzburg",
 pt:{min:75, how:[["🚆","Zug von Rosenheim nach Salzburg Hbf: Railjet ca. 50 Min., Regionalzug ca. 1 Std. 15 Min. (mit Deutschlandticket)"],["🚌","Obus oder ca. 20 Min. zu Fuß in die Altstadt"]]},
 car:{min:65, park:"Parkhäuser am Rand der Altstadt (z. B. Altstadtgarage im Mönchsberg). Auf der Autobahn ab Walserberg brauchst du eine Vignette."},
 sn:"Im Advent ist auf Dom- und Residenzplatz der Salzburger Christkindlmarkt, einer der ältesten im deutschsprachigen Raum.",
 x:`Salzburg ist die Stadt Mozarts und eine der schönsten Barockstädte Europas. Die Altstadt ist UNESCO-Welterbe. Über ihr thront die Festung Hohensalzburg, unten reihen sich Dom, Residenz und die Getreidegasse mit Mozarts Geburtshaus. Mit dem Zug bist du in gut einer Stunde da.`,
 l:`Salzburg liegt an der Salzach, eingerahmt von Mönchsberg und Kapuzinerberg. Ihren Namen hat die Stadt vom Salz, das im nahen Hallein abgebaut wurde. Der Salzhandel machte die Fürsterzbischöfe reich, und sie bauten ihre Residenzstadt nach italienischem Vorbild aus. Darum wirkt Salzburg oft so südlich.

Über allem steht die Festung Hohensalzburg. Ihr Bau begann 1077, und sie gehört zu den größten erhaltenen Burgen Mitteleuropas. Mit der Festungsbahn bist du in einer Minute oben und hast einen weiten Blick über Stadt und Berge.

Unten liegt der Dom. Er wurde im siebzehnten Jahrhundert neu gebaut und ist einer der ersten großen Barockbauten nördlich der Alpen. Gleich daneben stehen Residenz und Residenzbrunnen. In der Getreidegasse hängen schmiedeeiserne Zunftzeichen über den Läden. Im Haus Nummer neun wurde 1756 Wolfgang Amadeus Mozart geboren.

Auf der anderen Seite der Salzach findest du Schloss Mirabell mit seinem Garten, der Blick von dort auf Dom und Festung ist berühmt. Daneben liegt Mozarts Wohnhaus am Makartplatz.

Zum Schluss lohnt eine Einkehr im Augustiner Bräu im Stadtteil Mülln, einem großen Bierkeller der Augustiner-Mönche mit Biergarten unter Kastanien. Im Advent ist der Christkindlmarkt auf dem Domplatz ein Erlebnis, dann ist es allerdings auch sehr voll.`,
 vor:["Festung Hohensalzburg mit Festungsbahn","Dom und Residenzplatz","Getreidegasse und Mozarts Geburtshaus","Mirabellgarten","Augustiner Bräu Mülln (Bierkeller und Biergarten)"],
 src:[["Tourismus Salzburg","https://www.salzburg.info/de"],["Wikipedia: Salzburg","https://de.wikipedia.org/wiki/Salzburg"],["Wikipedia: Festung Hohensalzburg","https://de.wikipedia.org/wiki/Festung_Hohensalzburg"],ROS.dt]},

{k:"burghausen", n:"Burghausen", c:["burg","dorf"], lat:48.16015, lon:12.83123, km:80, d:2, rain:1, q:"Burg zu Burghausen",
 pt:{min:120, how:[["🚆","Zug über Mühldorf nach Burghausen, ca. 2 Std. mit Umstieg"]]},
 car:{min:70, park:"Parkplätze an der Burg und in der Altstadt"},
 x:`Die Burg zu Burghausen ist mit gut tausend Metern die längste Burganlage der Welt. Sechs Höfe reihen sich auf einem Bergrücken über der Salzach hintereinander. Unten liegt eine bunte Altstadt im Inn-Salzach-Stil. Mit dem Auto gut eine Stunde, mit dem Zug leider deutlich länger.`,
 vor:["Hauptburg mit Museum","Spaziergang durch alle sechs Burghöfe","Altstadt am Stadtplatz","Wöhrsee unter der Burg"],
 src:[["Bayerische Schlösserverwaltung: Burg zu Burghausen","https://www.burg-burghausen.de/"],["Wikipedia: Burg zu Burghausen","https://de.wikipedia.org/wiki/Burg_zu_Burghausen"]]},

{k:"koenigssee", n:"Königssee", c:["see","natur","kloster"], lat:47.58803, lon:12.98884, km:95, d:3, q:"Seelände, Schönau am Königssee",
 pt:{min:120, how:[["🚆","Zug über Freilassing nach Berchtesgaden, ca. 1 Std. 40 Min."],["🚌","Bus zum Königssee, ca. 15 Min."]]},
 car:{min:75, park:"Großer Parkplatz am Königssee (gebührenpflichtig)"},
 sn:"Die Schiffe fahren das ganze Jahr nach St. Bartholomä, im Winter seltener. Wenn der See zufriert, ruht der Betrieb.",
 x:`Der Königssee liegt wie ein Fjord zwischen steilen Bergwänden. Elektroboote bringen dich zur Wallfahrtskirche St. Bartholomä mit ihren roten Zwiebeltürmen. Unterwegs spielt der Bootsführer an der Echowand auf dem Flügelhorn. Mit dem Auto gut eine Stunde, für einen ganzen Tag.`,
 vor:["Bootsfahrt nach St. Bartholomä","Echo an der Echowand","Sommer: weiter nach Salet und zum Obersee"],
 src:[["Bayerische Seenschifffahrt: Königssee","https://www.seenschifffahrt.de/de/koenigssee/"],["Wikipedia: Königssee","https://de.wikipedia.org/wiki/K%C3%B6nigssee"]]},

/* ---- Seen & Bäder ---- */
{k:"tegernsee", n:"Tegernsee & Bräustüberl", c:["see","bier"], lat:47.70779, lon:11.75622, km:55, d:2, q:"Herzogliches Bräustüberl Tegernsee",
 pt:{min:90, how:[["🚆","Zug über Holzkirchen nach Tegernsee, ca. 1 Std. 20 Min. mit Umstieg"],["🚶","Vom Bahnhof ca. 10 Min. zum Bräustüberl am See"]]},
 car:{min:50, park:"Parkplätze in Tegernsee, am Wochenende oft voll"},
 x:`Der Tegernsee ist einer der schönsten Seen Oberbayerns. Im ehemaligen Kloster am Ostufer braut das Herzogliche Brauhaus, und im Bräustüberl sitzen Einheimische und Gäste an langen Tischen. Danach geht es mit dem Schiff über den See oder zu Fuß am Ufer entlang. Rundherum warten Sterneküche und Cafés.`,
 l:`Der Tegernsee liegt rund fünfzig Kilometer westlich von Rosenheim, eingerahmt von sanften Bergen. Schon im achten Jahrhundert gründeten Mönche hier ein Benediktinerkloster. Es wurde eines der wichtigsten Klöster Bayerns, mit großer Bibliothek und eigener Brauerei.

Nach der Säkularisation kaufte die königliche Familie der Wittelsbacher das Kloster. Bis heute gehört das Schloss Tegernsee den Herzögen in Bayern. Im alten Klosterbau braut das Herzogliche Brauhaus Tegernsee sein Bier, und daneben liegt das Bräustüberl.

Das Bräustüberl ist kein feines Restaurant, sondern ein großer, lauter Treffpunkt. An den langen Tischen sitzen Bauern, Bergsteiger und Ausflügler nebeneinander. Es gibt Bier frisch vom Fass, Weißwürste, Brezen und Schweinsbraten. Im Sommer ist der Biergarten voll.

Um den See führen Spazierwege, und die Schiffe der Bayerischen Seenschifffahrt verbinden die Orte Tegernsee, Rottach-Egern, Bad Wiessee und Gmund. In Rottach-Egern liegen gleich drei Sternerestaurants, darunter die Überfahrt, die der Feinschmecker 2026 zum Restaurant des Jahres gekürt hat.

Wer noch Zeit hat, fährt mit der Wallbergbahn auf den Wallberg oder macht eine Wanderung zur Neureuth über dem Ort Tegernsee.`,
 vor:["Herzogliches Bräustüberl im ehemaligen Kloster","Schifffahrt über den See","Spaziergang nach Rottach-Egern","Wallbergbahn (eigene Saisonzeiten)"],
 src:[["Herzogliches Bräustüberl Tegernsee","https://www.braustuberl.de/"],["Wikipedia: Herzogliches Brauhaus Tegernsee","https://de.wikipedia.org/wiki/Herzogliches_Brauhaus_Tegernsee"],["Wikipedia: Tegernsee","https://de.wikipedia.org/wiki/Tegernsee_(See)"],["Tegernseer Tal Tourismus","https://www.tegernsee.com/"]]},

{k:"schliersee", n:"Schliersee & Spitzingsee", c:["see","alm","dorf"], lat:47.73496, lon:11.86382, km:45, d:2, q:"Schliersee",
 pt:{min:80, how:[["🚆","Zug über Holzkirchen nach Schliersee, ca. 1 Std. 10 Min. mit Umstieg"],["🚌","Weiter zum Spitzingsee mit dem Bus, ca. 20 Min."]]},
 car:{min:45, park:"Parkplätze am Ufer in Schliersee und am Spitzingsee"},
 x:`Der Schliersee ist kleiner und ruhiger als der Tegernsee. Am Ufer liegt der gleichnamige Ort mit Kurpark und Schliersee-Kirche. Höher in den Bergen liegt der Spitzingsee, im Sommer zum Wandern und Baden, im Winter zum Skifahren. Im Freilichtmuseum von Markus Wasmeier siehst du, wie die Bauern früher lebten.`,
 vor:["Uferweg am Schliersee","Spitzingsee in 1.085 m Höhe","Markus Wasmeier Freilichtmuseum (eigene Saisonzeiten)","Forsthaus Valepp hinter dem Spitzingsee (siehe Essen)"],
 src:[["Wikipedia: Schliersee","https://de.wikipedia.org/wiki/Schliersee_(See)"],["Wikipedia: Spitzingsee","https://de.wikipedia.org/wiki/Spitzingsee"],["Markus Wasmeier Freilichtmuseum","https://www.wasmeier.de/"]]},

{k:"simssee", n:"Simssee", c:["see"], lat:47.87300, lon:12.23621, km:10, d:1, q:"Simssee",
 pt:{min:30, how:[["🚌","Bus von Rosenheim Richtung Stephanskirchen oder Bad Endorf, ca. 25 Min."]]},
 car:{min:15, park:"Parkplätze an den Strandbädern"},
 sn:"Baden ist im Sommer schön. Im Winter ist der See ruhig, für einen Spaziergang trotzdem nett.",
 x:`Der Simssee ist der Badesee der Rosenheimer, nur wenige Kilometer östlich der Stadt. Er ist kleiner und ruhiger als der Chiemsee, mit Strandbädern, Schilf und Blick auf die Berge. Gut für einen kurzen Ausflug am Nachmittag.`,
 vor:["Strandbäder am Ufer","Spaziergang am Ufer","Einkehr: Gocklwirt in Stephanskirchen (siehe Essen)"],
 src:[["Wikipedia: Simssee","https://de.wikipedia.org/wiki/Simssee"],ROS.ca]},

{k:"badaibling", n:"Therme Bad Aibling", c:["therme"], lat:47.85762, lon:12.00246, km:12, d:2, rain:1, q:"Therme Bad Aibling",
 pt:{min:30, how:[["🚆","Zug von Rosenheim nach Bad Aibling, ca. 10 Min."],["🚶","Vom Bahnhof ca. 15 Min. zur Therme"]]},
 car:{min:20, park:"Parkplatz an der Therme"},
 x:`Bad Aibling ist das älteste Moorheilbad Bayerns. Die Therme fällt durch ihre runden Kuppeln auf, darunter liegen warme Becken mit Thermalwasser und eine große Saunalandschaft. Genau richtig für einen verregneten Tag. Danach lohnt ein Bummel durch den Kurpark.`,
 vor:["Thermalbecken unter den Kuppeln","Saunalandschaft","Kurpark mit Café Bihler in der Villa Mina"],
 src:[["Therme Bad Aibling","https://www.therme-bad-aibling.de/"],["Wikipedia: Bad Aibling","https://de.wikipedia.org/wiki/Bad_Aibling"]]},

/* ---- Brauereien mit Bräustüberl (Auszeichnungen: European Beer Star) ---- */
{k:"b-aying", n:"Brauerei Aying", c:["bier","dorf"], lat:47.97194, lon:11.77389, km:35, d:1, q:"Brauerei Aying",
 pt:{min:60, how:[["🚆","Zug von Rosenheim über Bad Aibling nach Kreuzstraße, ca. 35 Min."],["🚆","S7 nach Aying, ca. 5 Min."],["🚶","Vom Bahnhof ca. 10 Min. zur Brauerei"]]},
 car:{min:35, park:RO_DRIVE},
 w:[{s:"ebs", l:"Gold", wn:"Ayinger Urweisse", y:"2025", u:ROU.ebs25},{s:"ebs", l:"Silber", wn:"Ayinger Jahrhundert Bier", y:"2026", u:ROU.ebs26}],
 visit:RO_BEER,
 x:`Aying ist ein Bilderbuchdorf mit Maibaum, Kirche und einer der bekanntesten Familienbrauereien Bayerns. Im Bräustüberl und im Brauereigasthof gegenüber trinkst du das Bier direkt am Ort. Beim European Beer Star bekam Aying 2025 Gold für die Urweisse und 2026 Silber für das Jahrhundert Bier.`,
 src:[["European Beer Star 2026", ROU.ebs26],["European Beer Star 2025", ROU.ebs25],["Brauerei Aying","https://www.ayinger.de/"],["Wikipedia: Brauerei Aying","https://de.wikipedia.org/wiki/Brauerei_Aying"]]},

{k:"b-schoenram", n:"Brauerei Schönram", c:["bier"], lat:47.88583, lon:12.84938, km:75, d:1, q:"Private Landbrauerei Schönram",
 pt:{min:110, how:[["🚆","Zug nach Traunstein oder Freilassing, dann Regionalbus, zusammen ca. 2 Std."]]},
 car:{min:60, park:RO_DRIVE},
 w:[{s:"ebs", l:"Gold", wn:"Schönramer Pils", y:"2025", u:ROU.ebs25},{s:"ebs", l:"Gold", wn:"Original Schönramer Dunkel", y:"2025", u:ROU.ebs25},{s:"ebs", l:"Silber", wn:"Schönramer Zwickl", y:"2025", u:ROU.ebs25},{s:"ebs", l:"Bronze", wn:"Surtaler Schankbier", y:"2025", u:ROU.ebs25}],
 visit:RO_BEER,
 x:`Die Landbrauerei Schönram im Rupertiwinkel gilt unter Bierkennern als eine der besten Brauereien Deutschlands. Sie braut klassische bayerische Biere, aber auch moderne Sorten. 2025 gewann sie beim European Beer Star gleich vier Medaillen, zweimal Gold. Im Bräustüberl nebenan probierst du alles frisch.`,
 src:[["European Beer Star 2025", ROU.ebs25],["Schönramer: Vier European Beer Stars", ROU.schoen],["Brauerei Schönram","https://www.schoenramer.de/"]]},

{k:"b-maxlrain", n:"Schloss & Brauerei Maxlrain", c:["bier","burg"], lat:47.90023, lon:11.99055, km:18, d:1, q:"Schloss Maxlrain",
 pt:{min:40, how:[["🚆","Zug nach Bad Aibling, ca. 10 Min."],["🚌","Bus oder Taxi nach Maxlrain, ca. 10 Min. (Bus fährt selten)"]]},
 car:{min:20, park:RO_DRIVE},
 visit:RO_BEER,
 x:`Bei Bad Aibling steht Schloss Maxlrain, ein Renaissanceschloss mit vier Zwiebeltürmen. Daneben braut die Schlossbrauerei, und in der Schlosswirtschaft mit großem Biergarten gibt es bayerische Küche, ausgezeichnet mit dem Siegel GenussKüche Bayern. Ein schöner Halt, auch zusammen mit der Therme Bad Aibling.`,
 vor:["Schloss Maxlrain von außen (privat bewohnt)","Schlosswirtschaft mit Biergarten (siehe Essen)","Golfplatz und Spazierwege im Park"],
 src:[["Schlossbrauerei Maxlrain","https://www.maxlrain.de/"],["Wikipedia: Schloss Maxlrain","https://de.wikipedia.org/wiki/Schloss_Maxlrain"],["Chiemsee-Alpenland: Ausgezeichnete Küche","https://www.chiemsee-alpenland.de/entdecken/essen-trinken/ausgezeichnete-kueche"]]},

{k:"b-stiegl", n:"Stiegl-Brauwelt Salzburg", c:["bier"], lat:47.79387, lon:13.02083, km:85, d:1, rain:1, q:"Stiegl-Brauwelt, Salzburg",
 pt:{min:90, how:[["🚆","Zug nach Salzburg Hbf, ca. 50 Min. bis 1 Std. 15 Min."],["🚌","Bus Richtung Maxglan, ca. 15 Min."]]},
 car:{min:70, park:"Parkplatz an der Brauwelt. "+RO_DRIVE},
 w:[{s:"ebs", l:"Gold", wn:"Stiegl-Kreativ Bio Hausbier Gipfelstürmer", y:"2026", u:ROU.ebs26},{s:"ebs", l:"Gold", wn:"Wildshut Bio Antique", y:"2025", u:ROU.ebs25}],
 visit:"Ausstellung mit Rundgang durch die Brauerei und Bierverkostung am Ende. Dazu Bräustübl mit Biergarten.",
 x:`Stiegl ist die größte Privatbrauerei Österreichs. In der Brauwelt im Salzburger Stadtteil Maxglan gehst du durch eine Ausstellung rund ums Bier und probierst am Ende frisch gezapft. Beim European Beer Star 2026 bekam Stiegl Gold. Gut zu verbinden mit einem Tag in Salzburg.`,
 src:[["European Beer Star 2026", ROU.ebs26],["European Beer Star 2025", ROU.ebs25],["Stiegl-Brauwelt","https://www.brauwelt.at/"],["Wikipedia: Stieglbrauerei","https://de.wikipedia.org/wiki/Stieglbrauerei_zu_Salzburg"]]}
]};

/* ---- Essen & Trinken in der Umgebung (Stand 07.12.2026) ----
   Guide Michelin Deutschland 2026 (Sterne, Bib Gourmand), Slow Food Genussführer (Convivium Chiemgau-Rosenheimer Land),
   Der Feinschmecker Gastro-Awards 2026, Qualitätssiegel „Ausgezeichnete GenussKüche“ Bayern (Verleihung 2025 und 2026).
   Gault&Millau Deutschland erscheint nicht mehr. Jede Auszeichnung gegen eine zweite Quelle geprüft. Koordinaten aus OpenStreetMap (check-ro-umg*.json); Ostiner Stub'n nur Ortsmitte Gmund. */
const ROF_U = {
  mich: "https://www.tageskarte.io/gastronomie/detail/michelin-guide-deutschland-2026-alle-sternerestaurants.html",
  ca: "https://www.chiemsee-alpenland.de/entdecken/essen-trinken/ausgezeichnete-kueche",
  bib: "https://guide.michelin.com/us/en/bayern/restaurants/bib-gourmand",
  sf: "https://www.slowfood.de/netzwerk/vor-ort/chiemgau_rosenheimer_land/genussfuehrer",
  fs: "https://muenchen.t-online.de/region/muenchen/id_101133204/-ueberfahrt-gourmetmagazin-kuert-tegernsee-restaurant-zum-besten-2026.html",
  gk26: "https://www.tageskarte.io/gastronomie/detail/bayern-zeichnet-ueber-50-betriebe-fuer-regionale-kueche-und-bierkultur-aus.html",
  gk25: "https://www.stmelf.bayern.de/mam/cms01/service/dateien/liste_verleihung_ausgezeichnete_genussk%C3%BCche.pdf"
};
const ROM1 = {s:"mich", l:"Stern", y:"2026", u:ROF_U.mich}, ROM2 = {s:"mich", l:"2 Sterne", y:"2026", u:ROF_U.mich}, ROM3 = {s:"mich", l:"3 Sterne", y:"2026", u:ROF_U.mich},
      ROBG = {s:"mich", l:"Bib Gourmand", y:"2026", u:ROF_U.bib}, ROSF = {s:"sf", l:"Genussführer", y:"", u:ROF_U.sf},
      ROGK = {s:"gk", l:"Ausgezeichnete GenussKüche", y:"2026", u:ROF_U.gk26}, ROGKc = {s:"gk", l:"Ausgezeichnete GenussKüche", y:"", u:ROF_U.ca};
RO.around.food = [
/* Michelin-Sterne */
{k:"essenz", n:"es:senz (Das Achental)", kind:"fein", a:"Grassau", lat:47.78568, lon:12.46474, near:"kampenwand", add:[40,15], g:[ROM3],
 s:"Edip Sigls Restaurant im Resort Das Achental, eines der wenigen Drei-Sterne-Restaurants in Deutschland. Er kocht mit Zutaten aus dem Chiemgau, oft von kleinen Bauern und Fischern der Gegend."},
{k:"epicures", n:"Epicures (Residenz Heinz Winkler)", kind:"fein", a:"Aschau im Chiemgau", lat:47.77907, lon:12.32154, near:"kampenwand", g:[ROM1],
 s:"Gourmetrestaurant im Boutique Hotel Residenz Heinz Winkler mitten in Aschau, französisch-mediterrane Küche. Liegt am Fuß der Kampenwand."},
{k:"leitenberg", n:"Michaels Leitenberg", kind:"fein", a:"Frasdorf", lat:47.80468, lon:12.30737, near:"kampenwand", add:[0,-10], g:[ROM1],
 s:"Michael Schlaipfers Sternerestaurant in Frasdorf, direkt an der Autobahnausfahrt zum Chiemsee. Kreative Küche mit Produkten aus der Region."},
{k:"karner", n:"Restaurant Karner", kind:"fein", a:"Frasdorf", lat:47.80016, lon:12.28236, near:"kampenwand", add:[0,-10], g:[ROM1],
 s:"Gourmetrestaurant im Landgasthof Karner in Frasdorf, Küchenchef Hannes Fussel. Im gleichen Haus gibt es auch eine einfachere Gaststube."},
{k:"wachter", n:"Wachter Foodbar", kind:"fein", a:"Prien am Chiemsee", lat:47.85060, lon:12.34505, near:"herrenchiemsee", add:[-25,-15], g:[ROM1],
 s:"Dominik Wachters Sternerestaurant in Prien, lässig wie eine Bar, mit vielen kleinen Gängen und regionalen Zutaten."},
{k:"june", n:"June", kind:"fein", a:"Übersee", lat:47.83957, lon:12.46968, near:"herrenchiemsee", add:[5,-15], g:[ROM1],
 s:"Junges Sternerestaurant von Rico Birndt in Übersee am Südostufer des Chiemsees. Einen Stern bekam es schon ein Jahr nach der Eröffnung."},
{k:"dichter", n:"Gourmetrestaurant Dichter", kind:"fein", a:"Rottach-Egern", lat:47.69399, lon:11.75420, near:"tegernsee", add:[10,5], g:[ROM2],
 s:"Zwei-Sterne-Restaurant in Rottach-Egern am Südufer des Tegernsees, kleine Stube mit feiner, moderner Küche."},
{k:"ueberfahrt", n:"Restaurant Überfahrt", kind:"fein", a:"Rottach-Egern", lat:47.69683, lon:11.75779, near:"tegernsee", add:[10,5], g:[ROM1, {s:"fs", l:"Restaurant des Jahres", y:"2026", u:ROF_U.fs}],
 s:"Gourmetrestaurant im Seehotel Überfahrt direkt am Tegernsee. Küchenchefin Cornelia Fischer, vom Feinschmecker 2026 zum Restaurant des Jahres gekürt."},
{k:"haubentaucher", n:"Haubentaucher", kind:"fein", a:"Rottach-Egern", lat:47.69531, lon:11.76640, near:"tegernsee", add:[10,5], g:[ROM1],
 s:"Sternerestaurant in einem Holzbau direkt am Seeufer von Rottach-Egern, mit Terrasse über dem Wasser."},
{k:"pur", n:"PUR (Kempinski Berchtesgaden)", kind:"fein", a:"Berchtesgaden", lat:47.63364, lon:13.04599, near:"koenigssee", g:[ROM2],
 s:"Ulrich Heimanns Zwei-Sterne-Restaurant im Kempinski Hotel hoch über Berchtesgaden, mit Blick auf Watzmann und Untersberg. Abends Mittwoch bis Samstag, vorher Ruhezeiten prüfen."},
{k:"grainer", n:"Christian's Restaurant (Gasthof Grainer)", kind:"fein", a:"Kirchdorf (bei Haag)", lat:48.17669, lon:12.19832, near:"wasserburg", add:[30,15], g:[ROM1],
 s:"Sternerestaurant in einem alten Dorfgasthof nördlich von Wasserburg. Klassische Küche mit Produkten aus der Region."},
/* Bib Gourmand */
{k:"fischer", n:"Zum Fischer am See", kind:"gast", a:"Prien am Chiemsee", lat:47.83963, lon:12.37173, near:"herrenchiemsee", add:[-20,-15], g:[ROBG, ROGK],
 s:"Wirtshaus direkt am Chiemseeufer in Prien-Harras, mit Fisch aus dem See und bayerischer Küche. Bib Gourmand und Ausgezeichnete GenussKüche."},
{k:"auers", n:"Auers Schlosswirtschaft", kind:"gast", a:"Neubeuern", lat:47.77998, lon:12.13523, near:"neubeuern", g:[ROBG],
 s:"Ehrliche regionale Küche unter dem Schloss Neubeuern, seit über dreißig Jahren. Gut mit einem Spaziergang durchs Dorf."},
{k:"alpenrose", n:"Gasthof Alpenrose", kind:"gast", a:"Grainbach am Samerberg", lat:47.77631, lon:12.23364, near:"hochries", g:[ROBG, ROSF],
 s:"Gasthof am Kirchplatz von Grainbach unter Linden mit Bergblick. Von Michelin und Slow Food empfohlen, nahe der Hochriesbahn."},
{k:"ostiner", n:"Ostiner Stub'n (Hotel Hirsch)", kind:"gast", a:"Gmund am Tegernsee", lat:47.7500, lon:11.7400, near:"tegernsee", add:[-10,-5], g:[ROBG],
 s:"Gemütliche Stube im Hotel Hirsch in Gmund am Nordufer des Tegernsees, mit gehobener bayerischer Küche."},
{k:"tanner", n:"Landhaus Tanner", kind:"gast", a:"Waging am See", lat:47.93175, lon:12.74275, near:"b-schoenram", add:[0,-10], g:[ROBG, ROSF],
 s:"Alpenländische Küche mit Südtiroler Einfluss im Rupertiwinkel. Von Michelin und Slow Food empfohlen, nicht weit vom Waginger See."},
{k:"lohmayr", n:"Lohmayr Stub'n", kind:"gast", a:"Piding", lat:47.77048, lon:12.91454, near:"salzburg", add:[0,-10], g:[ROBG, ROSF],
 s:"Alpenländisch-salzburgische Küche in einem alten Gasthof in Piding, kurz vor Salzburg. Von Michelin und Slow Food empfohlen."},
{k:"stanggass", n:"Kulturhof Stanggass", kind:"gast", a:"Bischofswiesen", lat:47.62778, lon:12.98963, near:"koenigssee", add:[0,-5], g:[ROBG],
 s:"Gasthaus im Kulturhof Stanggass bei Berchtesgaden mit regionaler Küche, Bib Gourmand."},
{k:"gocklwirt", n:"Gocklwirt", kind:"gast", a:"Stephanskirchen", lat:47.85890, lon:12.20435, near:"simssee", g:[{s:"mich", l:"Empfehlung", y:"2026", u:"https://guide.michelin.com/de/de/bayern/stephanskirchen/restaurant/gocklwirt"}],
 s:"Ländliches Wirtshaus mit einer Sammlung alter Landmaschinen. Bayerische Klassiker wie Böfflamott und Saisonmenüs, gleich in der Nähe des Simssees."},
/* Slow Food Genussführer */
{k:"wildenwart", n:"Schlosswirtschaft Wildenwart", kind:"gast", a:"Frasdorf-Wildenwart", lat:47.82755, lon:12.31095, near:"kampenwand", add:[-5,-10], g:[ROSF],
 s:"Traditionelle bayerische Wirtschaft beim Schloss Wildenwart, das Rindfleisch kommt vom Hof nebenan. Mit Biergarten. Montag und Dienstag Ruhetag."},
{k:"zellerwand", n:"Gasthof Zellerwand „Beim Birner“", kind:"gast", a:"Schleching-Mettenham", lat:47.73167, lon:12.41333, near:"kampenwand", add:[30,15], g:[ROSF],
 s:"Bayerische Küche und Kärntner Nachspeisen in einer alten Gaststube im Achental."},
{k:"kapuzinerhof", n:"Kapuzinerhof", kind:"gast", a:"Laufen", lat:47.93778, lon:12.93567, near:"b-schoenram", add:[10,5], g:[ROSF],
 s:"Konsequent regionale Küche in einem ehemaligen Kapuzinerkloster in Laufen an der Salzach."},
{k:"unterwirt", n:"Gasthaus Unterwirt", kind:"gast", a:"Fridolfing", lat:47.99789, lon:12.82603, near:"b-schoenram", add:[15,10], g:[ROSF],
 s:"Frische Chiemgauer Küche, bei der vom Tier alles verwertet wird."},
{k:"huberwirt", n:"Wirtshaus Huberwirt", kind:"gast", a:"Pleiskirchen", lat:48.30703, lon:12.59662, near:"burghausen", add:[0,-5], g:[ROSF],
 s:"Traditionell bayerisch trifft auf moderne Küche in einem Dorfwirtshaus im Landkreis Altötting."},
/* Ausgezeichnete GenussKüche Bayern */
{k:"sonnenalm", n:"SonnenAlm", kind:"huette", a:"Kampenwand, Bergstation", lat:47.75312, lon:12.35400, near:"kampenwand", g:[ROGK],
 s:"Berggasthaus direkt an der Bergstation der Kampenwandseilbahn, mit Sonnenterrasse und Blick auf den Chiemsee."},
{k:"entenwirt", n:"Zum Entenwirt", kind:"gast", a:"Törwang am Samerberg", lat:47.78174, lon:12.21378, near:"hochries", add:[0,0], g:[ROGK],
 s:"Traditionsgasthaus im Dorf Törwang am Samerberg, mit bayerischer Küche aus der Region."},
{k:"aschbacherhof", n:"Berghotel Aschbacher Hof", kind:"gast", a:"Feldkirchen-Westerham", lat:47.91769, lon:11.81911, near:"b-maxlrain", add:[10,10], g:[ROGK],
 s:"Ausflugsgasthaus in Aschbach hoch über dem Mangfalltal mit weitem Blick auf die Berge."},
{k:"maxlwirt", n:"Schlosswirtschaft Maxlrain", kind:"bier", a:"Tuntenhausen-Maxlrain", lat:47.89939, lon:11.98935, near:"b-maxlrain", g:[ROGKc],
 s:"Wirtshaus der Schlossbrauerei neben Schloss Maxlrain, mit großem Biergarten."},
{k:"seeonwirt", n:"Klostergaststätte Seeon", kind:"gast", a:"Seeon", lat:47.97491, lon:12.44786, near:"seeon", g:[ROGKc],
 s:"Wirtshaus im Kloster Seeon mit regionaler Küche und Terrasse am See."},
{k:"valepp", n:"Forsthaus Valepp", kind:"huette", a:"Schliersee, hinter dem Spitzingsee", lat:47.61638, lon:11.89395, near:"schliersee", add:[30,15], g:[{s:"gk", l:"Ausgezeichnete GenussKüche", y:"2025", u:ROF_U.gk25}],
 s:"Altes Berggasthaus im Valepptal hinter dem Spitzingsee. Zu Fuß oder mit dem Rad gut zu erreichen."},
/* Eigene Tipps, nicht in einem Führer */
{k:"braeu-tegernsee", n:"Herzogliches Bräustüberl", kind:"bier", a:"Tegernsee", lat:47.70779, lon:11.75622, near:"tegernsee", nl:1,
 s:"Großes, lautes Bräustüberl im ehemaligen Kloster. Bier vom Fass, Weißwurst und Schweinsbraten an langen Tischen. Keine Reservierung, einfach dazusetzen."},
{k:"braeu-aying", n:"Ayinger Bräustüberl", kind:"bier", a:"Aying", lat:47.97078, lon:11.77994, near:"b-aying", nl:1,
 s:"Bräustüberl der Brauerei Aying mit Biergarten. Gegenüber liegt der Brauereigasthof Aying, etwas feiner."},
{k:"braeu-schoenram", n:"Bräustüberl Schönram", kind:"bier", a:"Petting-Schönram", lat:47.88577, lon:12.84864, near:"b-schoenram", nl:1,
 s:"Wirtshaus neben der Brauerei Schönram mit allen Bieren der Brauerei frisch vom Fass."},
{k:"hochrieshuette", n:"Hochrieshütte", kind:"huette", a:"Hochries", lat:47.74735, lon:12.24904, near:"hochries", nl:1,
 s:"Hütte der Alpenvereinssektion Rosenheim, gebaut 1914, wenige Minuten über der Bergstation. Brotzeit mit Blick bis zum Chiemsee."},
{k:"bihler", n:"Café Bihler – Villa Mina", kind:"cafe", a:"Bad Aibling, Kurpark", lat:47.86112, lon:12.01071, near:"badaibling", nl:1,
 s:"Café in einer Villa im Kurpark von Bad Aibling, 2025 wieder eröffnet. Kuchen und Torten, täglich 9 bis 18 Uhr."},
{k:"dinzler", n:"Dinzler Kaffeerösterei", kind:"cafe", a:"Irschenberg", lat:47.82818, lon:11.90230, near:"b-maxlrain", add:[20,5], nl:1,
 s:"Große Kaffeerösterei mit Café und Konditorei an der Autobahn bei Irschenberg. Guter Halt auf dem Weg zum Tegernsee oder Schliersee."}
];

;cityDone("ro", RO);
})();
