/* Stadtgänger: Stadtdaten Innsbruck, aus quelle/cities/ib-1-orte.js, quelle/cities/ib-2-info.js, quelle/cities/ib-3-fuehrer.js, quelle/cities/ib-5-reise.js, quelle/cities/ib_umgebung.js (build.py, Audit B4) */
(function(){ const PREPARED = {push(){}};
/* ---------- Innsbruck: Orte (fertig vorbereitete Stadt, Audio-Präfix "ib-") ----------
   Recherche Dez. 2026 mit dem festen Quellen-Mix: Innsbruck Tourismus (innsbruck.info), Tirol Werbung (tirol.at),
   Betreiber und Museen (Tiroler Landesmuseen, KHM Schloss Ambras, Nordkettenbahnen, Alpenzoo, Grassmayr), Wikipedia,
   Reiseführer und Stadtblogs. Fakten gegen mindestens zwei Quellen geprüft. Koordinaten mit OpenStreetMap (Nominatim)
   und Wikipedia abgeglichen (Workflow „Orte prüfen“, quelle/check-ib.json). Das Ferdinandeum ist wegen Umbau bis
   voraussichtlich 2028 geschlossen und darum nicht als Ort aufgenommen. Preise und Öffnungszeiten nur als Richtwert.
   Feld o = weitere Quellen, daraus wird p.src. */
const IB_TS = ["Innsbruck Tourismus", "https://www.innsbruck.info/"];
const IB_TW = ["Tirol Werbung", "https://www.tirol.at/"];
const IB_TLM = ["Tiroler Landesmuseen", "https://www.tiroler-landesmuseen.at/"];
const IB_NK = ["Innsbrucker Nordkettenbahnen", "https://www.nordkette.com/"];
const IB = {
  id: "ib", name: "Innsbruck", gq: "Innsbruck", region: "Tirol, Österreich", alias: ["Innsbruck Stadt", "Innsbrucco"],
  center: [47.2680, 11.3933], prep: 1,
  catNames: {tempel: "Kirchen & Klöster", kolonial: "Kaiser & Schlösser", museum: "Museen", streetart: "Brunnen & Denkmäler", essen: "Märkte & Genuss", viertel: "Plätze & Gassen", spaziergang: "Gärten, Inn & Wege", aussicht: "Berge & Aussicht"},
  transport: [{n: "Tram & Stadtbus (IVB)", min: 1, max: 15, gm: "transit"}, {n: "Hungerburgbahn & Nordkettenbahn", min: 1, max: 35, gm: "transit"}, {n: "Taxi", min: 1, max: 20, gm: "driving"}],
  intro: "Innsbruck liegt am Inn, mitten in den Alpen. Im Norden steigt die Nordkette steil auf über 2000 Meter, und mit der Bahn bist du in einer halben Stunde vom Stadtplatz im Hochgebirge. Unten wartet die kleine Altstadt mit dem Goldenen Dachl, Kaiser Maximilian und der Hofburg von Maria Theresia. Dazu bunte Häuser am Inn, Sprungschanze, Schloss Ambras und gemütliche Cafés mit Strudel.",
  pois: [
{id:1, q:"Goldenes Dachl, Innsbruck", n:"Goldenes Dachl", c:"kolonial", lat:47.26857, lon:11.39328, m:20, r:3, sc:1,
 wp:["de:Goldenes Dachl"], o:[IB_TS, ["Stadt Innsbruck: Museum Goldenes Dachl","https://www.innsbruck.gv.at/freizeit/kultur/museen-stadtarchiv/museum-goldenes-dachl"]],
 s:"Das Wahrzeichen Innsbrucks ist ein Prunkerker mit 2657 feuervergoldeten Kupferschindeln. Kaiser Maximilian I. ließ ihn um 1500 bauen, um von hier aus Turniere und Feste auf dem Platz zu beobachten.",
 t:"Am schönsten am frühen Morgen, bevor die Gruppen kommen, oder abends, wenn das Dach angestrahlt ist. Im Haus zeigt ein kleines Museum Maximilians Leben.",
 l:`## Vor dem Erker
Du stehst vor dem bekanntesten Balkon der Alpen. Das Haus dahinter heißt Neuer Hof und war schon um 1420 die Residenz der Tiroler Landesfürsten. Um 1500 ließ Maximilian I. den Erker anbauen, geplant vom Hofbaumeister Niklas Türing. Das Dach glänzt mit 2657 feuervergoldeten Kupferschindeln, darum der Name.

Maximilian war damals römisch-deutscher König, später Kaiser, und Innsbruck war eine seiner liebsten Städte. Von der Loggia aus schaute er mit seinem Hof auf den Platz hinunter, wo Turniere, Tänze und Spiele stattfanden.

## Die Reliefs
Schau auf die Brüstung im ersten Stock. In der Mitte siehst du Maximilian gleich zweimal: einmal mit seiner zweiten Frau Bianca Maria Sforza und einer weiteren Frau, wohl seiner ersten Frau Maria von Burgund, die früh gestorben war. Daneben stehen ein Kanzler und ein Hofnarr. Ringsum tanzen Moriskentänzer, die sich verrenken, als wären sie aus Gummi. Diese Tänze waren damals an Fürstenhöfen große Mode.

Die Reliefs hier sind Kopien, die Originale werden im Tiroler Landesmuseum aufbewahrt. Darunter siehst du die Wappen der Länder, über die Maximilian herrschte.

## Im Museum
Im Gebäude zeigt das kleine Museum Goldenes Dachl, wer Maximilian war: ein Kaiser, der klug heiratete, viele Kriege führte, die Jagd in den Tiroler Bergen liebte und sein Leben in Büchern und Bildern verewigen ließ. Vom Fenster im Obergeschoss schaust du selbst einmal so auf die Altstadt, wie er es tat.`},
{id:2, q:"Herzog-Friedrich-Straße, Innsbruck", n:"Herzog-Friedrich-Straße und Lauben", c:"viertel", lat:47.26800, lon:11.39340, m:20, r:3, sc:1,
 wp:["de:Herzog-Friedrich-Straße"], o:[IB_TS, IB_TW],
 s:"Die Hauptgasse der Altstadt führt in einem Bogen vom Inn zum Goldenen Dachl. Unter den Lauben, den Arkadengängen, gehst du trocken an alten Bürgerhäusern mit Erkern, Gewölben und Wirtshausschildern vorbei.",
 t:"Schau in die Seitengassen wie Kiebachgasse, Seilergasse und Schlossergasse. Dort ist es ruhiger, und in den Innenhöfen verstecken sich Cafés und Läden.",
 l:`## Unter den Lauben
Die Altstadt von Innsbruck ist klein. Sie entstand im Mittelalter an der Brücke über den Inn, die der Stadt den Namen gab. Die Herzog-Friedrich-Straße ist ihr Rückgrat. Sie heißt nach Herzog Friedrich IV., den man spöttisch „Friedrich mit der leeren Tasche“ nannte. Er machte Innsbruck um 1420 zur Residenzstadt.

Die Häuser sind schmal und hoch, mit Erkern, die etwas Licht in die Gasse holen. Im Erdgeschoss laufen die Lauben, überwölbte Gänge, wie du sie auch aus Bozen oder Meran kennst. Hier hatten die Händler ihre Läden, und hier schützten sich die Leute vor Regen und Schnee.

## Häuser mit Geschichten
Fast jedes Haus hat eine eigene Geschichte. Beim Goldenen Adler stiegen Goethe und Mozart ab. Das Katzunghaus gegenüber dem Goldenen Dachl hat Reliefs mit Turnierszenen. Und das Helblinghaus an der Ecke ist mit seinen Stuckverzierungen so verspielt wie eine Hochzeitstorte.

Bleib ruhig einmal stehen und schau nach oben. Viele Fassaden tragen Fresken, Wappen und Hausmadonnen. Im Advent stehen in der Gasse die Hütten des Christkindlmarkts, dann duftet die ganze Altstadt nach Glühwein und Kiachl.`},
{id:3, q:"Stadtturm, Innsbruck", n:"Stadtturm", c:"aussicht", lat:47.26822, lon:11.39345, m:25, r:2, sc:1,
 wp:["de:Stadtturm (Innsbruck)"], o:[IB_TS, IB_TW],
 s:"Der 51 Meter hohe Turm neben dem alten Rathaus wurde um 1450 fertig. Über 133 Stufen steigst du auf die Plattform in 31 Metern Höhe und schaust über die Dächer der Altstadt bis zur Nordkette.",
 t:"Es gibt keinen Aufzug. Oben ist es eng, darum lieber früh am Tag kommen. Mit der Innsbruck Card ist der Eintritt frei.",
 l:`## Der Wachturm
Der Stadtturm ist etwa fünfzig Jahre älter als das Goldene Dachl. Er gehörte zum alten Rathaus der Bürger, die damit zeigten, dass auch sie Macht hatten, nicht nur der Landesfürst. Die Zwiebelhaube kam erst rund hundert Jahre später dazu.

Fast 450 Jahre lang wohnte oben ein Türmer. Er hielt Tag und Nacht Ausschau nach Feuer, denn ein Brand war in einer Stadt aus engen Holzdächern die größte Gefahr. Sah er Rauch, schlug er Alarm. In den unteren Stockwerken war lange das Stadtgefängnis.

## Oben auf der Plattform
Nach 133 Stufen trittst du hinaus auf den Rundgang. Unter dir liegen die roten Dächer der Altstadt, das Goldene Dachl und der Dom. Im Norden steigt die Nordkette fast senkrecht auf, im Süden siehst du den Bergisel mit der Sprungschanze und dahinter die Berge Richtung Brenner. So verstehst du auf einen Blick, wie eng Innsbruck zwischen den Bergen liegt.`},
{id:4, q:"Helblinghaus, Innsbruck", n:"Helblinghaus", c:"viertel", lat:47.26841, lon:11.39292, m:5, r:2, sc:1,
 wp:["de:Helblinghaus"], o:[IB_TS, IB_TW],
 s:"Ein gotisches Bürgerhaus direkt gegenüber vom Goldenen Dachl, das im 18. Jahrhundert eine verspielte Stuckfassade bekam. Ranken, Muscheln, Köpfe und Blüten bedecken jeden Erker.",
 t:"Am besten von der Ecke beim Goldenen Dachl fotografieren, dann hast du beide Häuser im Bild.",
 l:`Das Helblinghaus ist eigentlich ein gotisches Haus aus dem 15. Jahrhundert. Um 1730 wurde es im Stil des Spätbarock und Rokoko umgestaltet. Die Stuckarbeiten bedecken die ganze Fassade: Fensterrahmen voller Ranken, Muscheln und Blüten, kleine Köpfe, Säulen und geschwungene Giebel. Viele schreiben sie dem Stuckateur Anton Gigl zu.

Der Name kommt von Sebastian Helbling, der das Haus im 19. Jahrhundert besaß. Schau dir die Erker an, die über mehrere Stockwerke laufen. Sie ließen Licht und Luft in die tiefen Häuser und erlaubten den Blick in die Gasse. Neben dem strengen, goldenen Erker des Kaisers wirkt das Helblinghaus wie ein fröhlicher Nachbar.`},
{id:5, q:"Goldener Adler, Herzog-Friedrich-Straße 6, Innsbruck", n:"Gasthof Goldener Adler", c:"essen", lat:47.26777, lon:11.39282, m:10, r:1, g:1, fk:["lokal"],
 wp:[], o:[IB_TS, ["Goldener Adler","https://www.goldeneradler.com/"]],
 s:"Eines der ältesten Gasthäuser der Alpen, seit dem 14. Jahrhundert. Auf Marmortafeln am Eingang stehen die Namen berühmter Gäste, darunter Goethe, Mozart und Heinrich Heine.",
 t:"Schau dir die Tafeln am Eingang an. Im Gewölbe-Restaurant gibt es Tiroler Klassiker wie Gröstl und Kasspatzln.",
 l:`Der Goldene Adler wird schon im späten 14. Jahrhundert als Gasthaus erwähnt. Wer über den Brenner nach Italien reiste, kam durch Innsbruck, und viele stiegen hier ab. Am Eingang erinnern Tafeln an die bekanntesten Gäste.

Der junge Mozart übernachtete hier 1769 mit seinem Vater auf der Reise nach Italien. Goethe kam auf seiner Italienreise durch die Stadt, Heinrich Heine und Kaiser kamen ebenso. 1809 soll Andreas Hofer, der Anführer des Tiroler Aufstands, aus einem Fenster des Hauses zu den Menschen gesprochen haben.

Heute ist der Goldene Adler Hotel und Restaurant. In den gewölbten Stuben isst du Tiroler Küche, und für einen Moment fühlst du dich wie ein Reisender von damals, der sich nach der Fahrt durch die Berge aufwärmt.`},
{id:6, q:"Dom zu St. Jakob, Innsbruck", n:"Dom St. Jakob", c:"tempel", lat:47.26936, lon:11.39421, m:25, r:3,
 wp:["de:Innsbrucker Dom"], o:[IB_TS, ["Dompfarre St. Jakob","https://www.dibk.at/dom"]],
 s:"Der barocke Dom wurde von 1717 bis 1724 gebaut und von den Brüdern Asam ausgemalt. Über dem Hochaltar hängt das berühmte Gnadenbild „Mariahilf“ von Lucas Cranach dem Älteren.",
 t:"Setz dich in eine Bank und schau zur Decke: Die Fresken wirken wie ein Blick in den offenen Himmel. Beim Gottesdienst bitte nicht herumgehen.",
 l:`## Ein Dom aus dem Barock
Schon im Mittelalter stand hier eine Kirche für den heiligen Jakobus, den Schutzpatron der Pilger. Nach einem Erdbeben wurde sie abgerissen, und von 1717 bis 1724 entstand die heutige Kirche nach Plänen des Baumeisters Johann Jakob Herkomer. Dom ist sie erst seit 1964, als Innsbruck eine eigene Diözese wurde.

Innen malte Cosmas Damian Asam die Deckenfresken, sein Bruder Egid Quirin Asam schuf den Stuck. Die beiden Brüder aus Bayern gehörten zu den großen Künstlern des Barock. Ihre Bilder zeigen den heiligen Jakobus und öffnen die Decke wie einen Himmel voller Wolken und Engel.

## Das Gnadenbild
Das kleine Bild über dem Hochaltar ist der größte Schatz. Lucas Cranach der Ältere malte es um 1537: Maria hält das Kind, das sich zärtlich an ihre Wange schmiegt. Es kam als Geschenk an den Tiroler Landesfürsten nach Innsbruck. Im Dreißigjährigen Krieg beteten die Menschen vor diesem Bild um Schutz, und es wurde eines der beliebtesten Marienbilder in den Alpen. Unzählige Kopien hängen in Kirchen und Bauernstuben.

Im linken Seitenschiff steht das Grabmal Maximilians des Deutschmeisters, eines Erzherzogs, der um 1600 Tirol regierte.`},
{id:7, q:"Hofburg, Innsbruck", n:"Kaiserliche Hofburg", c:"kolonial", lat:47.26890, lon:11.39480, m:60, r:3, rain:1,
 wp:["de:Hofburg (Innsbruck)"], o:[IB_TS, ["Hofburg Innsbruck","https://www.burghauptmannschaft.at/Betriebe/Hofburg-Innsbruck.html"]],
 s:"Die Residenz der Habsburger in Tirol. Maria Theresia ließ sie im 18. Jahrhundert im Stil des Rokoko umbauen. Höhepunkt ist der Riesensaal mit Bildern der Kaiserfamilie.",
 t:"Für den Rundgang durch die Prunkräume brauchst du etwa eine Stunde. Gut bei Regen. Mit der Innsbruck Card frei.",
 l:`## Vom Schloss zur Residenz
Die Hofburg geht auf Erzherzog Sigmund den Münzreichen zurück, der im 15. Jahrhundert eine Burg am Rand der Altstadt baute. Maximilian I. erweiterte sie. Ihr heutiges Gesicht bekam sie unter Maria Theresia, die sie ab 1754 im Stil des Spätbarock und Rokoko umbauen ließ.

Die Kaiserin hatte einen traurigen Grund, an Innsbruck zu denken. 1765 feierte die Familie hier die Hochzeit ihres Sohnes Leopold. Während der Feste starb ihr Mann, Kaiser Franz I. Stephan, ganz plötzlich in der Hofburg. Maria Theresia trug danach bis zu ihrem Tod Schwarz und ließ das Sterbezimmer in eine Kapelle umwandeln.

## Der Riesensaal
Höhepunkt des Rundgangs ist der Riesensaal, ein langer, festlicher Saal in Weiß und Gold. An den Wänden hängen die Porträts von Maria Theresia, ihrem Mann und ihren vielen Kindern, darunter Marie Antoinette, die spätere Königin von Frankreich. Das Deckenfresko malte Franz Anton Maulbertsch.

In den Wohnräumen siehst du Möbel aus der Zeit Maria Theresias und aus dem 19. Jahrhundert, als Kaiserin Elisabeth, genannt Sisi, und Kaiser Franz Joseph zu Besuch kamen. Im Erdgeschoss liegt der gotische Keller, ein Rest der alten Burg.`},
{id:8, q:"Hofkirche, Innsbruck", n:"Hofkirche mit den Schwarzen Mandern", c:"tempel", lat:47.26830, lon:11.39525, m:40, r:3, rain:1,
 wp:["de:Hofkirche (Innsbruck)"], o:[IB_TS, IB_TLM, ["Innsbruck Blog: Die Hofkirche","https://www.innsbruck.info/blog/de/kunst-kultur/die-hofkirche-denkmaeler-helden-schaetze/"]],
 s:"In dieser Kirche steht das Grabmal Kaiser Maximilians I., umringt von 28 überlebensgroßen Bronzefiguren, den „Schwarzen Mandern“. Der Kaiser liegt allerdings gar nicht hier, das Grab ist leer.",
 t:"Eingang über das Tiroler Volkskunstmuseum, ein Kombiticket lohnt sich. Schau auch in die Silberne Kapelle und zur Orgel aus dem Jahr 1558.",
 l:`## Die Schwarzen Mander
Wenn du eintrittst, stehst du zwischen zwei Reihen dunkler Gestalten aus Bronze. Es sind 28 überlebensgroße Figuren, die Innsbrucker nennen sie die Schwarzen Mander. Maximilian I. plante sie selbst. Er ließ sich als Erbe großer Herrscher darstellen: Seine Vorfahren und Verwandten stehen hier, aber auch Helden wie König Artus, der in Wirklichkeit vielleicht nie gelebt hat.

Geplant waren rund 40 vergoldete Figuren, fertig wurden 28. Einige entwarf Albrecht Dürer. Schau dir König Artus genau an: Er gilt als eine der schönsten Ritterfiguren der Renaissance. An manchen Figuren glänzen Knie und Hände, weil Besucher sie seit Jahrhunderten berühren.

## Das leere Grab
In der Mitte steht das Grabmal, ein Kenotaph, mit 24 Marmorreliefs aus Maximilians Leben. Oben kniet der Kaiser in Bronze. Doch Maximilian starb 1519 in Wels und wurde nach seinem Wunsch in Wiener Neustadt begraben. Die Kirche selbst ließ sein Enkel Ferdinand I. erst ab 1553 bauen.

## Andreas Hofer und die Silberne Kapelle
Links vom Eingang liegt Andreas Hofer, der Anführer des Tiroler Aufstands von 1809. Er wurde 1810 in Mantua erschossen, Jahre später brachten Tiroler Soldaten seine Gebeine heim. Oben über eine Treppe erreichst du die Silberne Kapelle, die Erzherzog Ferdinand II. für seine Frau Philippine Welser bauen ließ. Beide liegen dort begraben. Und auf der Empore steht die Ebert-Orgel von 1558, eine der ältesten spielbaren Orgeln der Welt.`},
{id:9, q:"Tiroler Volkskunstmuseum, Innsbruck", n:"Tiroler Volkskunstmuseum", c:"museum", lat:47.26835, lon:11.39560, m:60, r:2, rain:1,
 wp:["de:Tiroler Volkskunstmuseum"], o:[IB_TLM, IB_TS],
 s:"Im alten Franziskanerkloster neben der Hofkirche zeigt das Museum, wie die Menschen in Tirol früher lebten. Höhepunkte sind die ganzen eingebauten Bauern- und Bürgerstuben aus Holz und die große Krippensammlung.",
 t:"Das Ticket gilt auch für die Hofkirche. Plane Zeit für die Stuben im ersten Stock ein, dort riecht es noch nach altem Zirbenholz.",
 l:`## Stuben aus vier Jahrhunderten
Das Tiroler Volkskunstmuseum ist eines der Häuser der Tiroler Landesmuseen. Es liegt im ehemaligen Kloster der Franziskaner, direkt an die Hofkirche angebaut.

Das Besondere sind die Stuben. Ganze Räume wurden aus Bauernhöfen und Bürgerhäusern abgebaut und hier wieder eingebaut: gotische Stuben mit dunklem Holz, Renaissance-Stuben mit Schnitzereien und barocke Räume mit bemalten Decken. Du gehst von einem Jahrhundert ins nächste und siehst, wie Menschen gewohnt, gekocht und gefeiert haben.

## Krippen, Trachten, Masken
Im Erdgeschoss steht eine große Sammlung von Weihnachtskrippen, eine Tradition, die in Tirol bis heute lebt. Dazu kommen Trachten, Möbel, Geschirr und religiöse Volkskunst. Schau dir die Fasnachtsmasken an: Mit solchen Holzmasken ziehen in Tiroler Dörfern bis heute Gestalten durch die Straßen, um den Winter zu vertreiben.`},
{id:10, q:"Hofgarten, Innsbruck", n:"Hofgarten", c:"spaziergang", lat:47.27140, lon:11.39714, m:30, r:2, sc:1,
 wp:["de:Hofgarten (Innsbruck)"], o:[IB_TS, ["Österreichische Bundesgärten: Hofgarten Innsbruck","https://www.bundesgaerten.at/hofgarten-innsbruck"]],
 s:"Der große Park hinter der Hofburg war einst der Garten der Landesfürsten. Heute liegen hier alte Bäume, ein Teich, ein Musikpavillon und ein Palmenhaus, nur wenige Schritte von der Altstadt entfernt.",
 t:"Im Sommer gibt es im Musikpavillon Konzerte. Am Rand des Parks liegt der Kunstpavillon, und auf der Wiese spielen Kinder mit dem großen Gartenschach.",
 l:`Schon im 15. Jahrhundert legten die Landesfürsten hinter ihrer Burg einen Garten an. Erzherzog Ferdinand II. machte daraus im 16. Jahrhundert einen Renaissancegarten mit Wasserspielen. Später wurde er im englischen Stil umgestaltet, mit geschwungenen Wegen, Wiesen und großen Bäumen.

Heute ist der Hofgarten ein Lieblingsplatz der Innsbrucker. Studenten lernen auf den Wiesen, Familien füttern Enten am Teich, und im Sommer spielen im Musikpavillon Blasmusik und Orchester. Im Palmenhaus überwintern exotische Pflanzen.

Vom Park aus siehst du über den Bäumen die Nordkette. Am Rand stehen das Kongresshaus und die Talstation der Hungerburgbahn, von wo du in die Berge fährst.`},
{id:11, q:"Leopoldsbrunnen, Rennweg, Innsbruck", n:"Leopoldsbrunnen", c:"streetart", lat:47.26907, lon:11.39546, m:5, r:2, sc:1,
 wp:["de:Leopoldsbrunnen"], o:[IB_TS, IB_TW],
 s:"Der Brunnen vor dem Haus der Musik zeigt Erzherzog Leopold V. auf einem steigenden Pferd. Das Reiterstandbild aus dem 17. Jahrhundert war eines der ersten, bei dem das Pferd nur auf den Hinterbeinen steht.",
 t:"Rund um den Brunnen sitzen Meeresgötter und Nymphen aus Bronze. Von hier siehst du gut die Fassade der Hofburg.",
 l:`Erzherzog Leopold V. regierte Tirol im 17. Jahrhundert. Er gab den Brunnen beim Hofbildhauer Caspar Gras in Auftrag. Das Besondere ist das Pferd: Es bäumt sich auf und steht nur auf den Hinterbeinen. Damals war das eine technische Meisterleistung, denn das ganze Gewicht der Bronze ruht auf zwei Beinen.

Ursprünglich standen die Figuren an einem anderen Ort und wurden mehrmals versetzt. Heute steht der Brunnen am Rennweg, vor dem Haus der Musik und gegenüber der Hofburg. Rundherum liegen Meeresgötter und Nymphen auf dem Rand, als würden sie das Wasser bewachen.

Leopolds Frau, Claudia de' Medici, kam aus Florenz. Nach seinem Tod regierte sie Tirol selbst, klug und sparsam, mitten im Dreißigjährigen Krieg. Beide liegen in der Jesuitenkirche begraben, nur ein paar Schritte weiter.`},
{id:12, q:"Annasäule, Maria-Theresien-Straße, Innsbruck", n:"Maria-Theresien-Straße und Annasäule", c:"viertel", lat:47.26567, lon:11.39420, m:20, r:3, sc:1,
 wp:["de:Annasäule (Innsbruck)","de:Maria-Theresien-Straße (Innsbruck)"], o:[IB_TS, IB_TW],
 s:"Die breite Prachtstraße führt aus der Altstadt nach Süden. In der Mitte steht die Annasäule aus rotem Marmor. Mit Blick nach Norden siehst du über den Häusern die Felsen der Nordkette, das klassische Innsbruck-Foto.",
 t:"Für das Foto stell dich südlich der Annasäule auf und schau Richtung Altstadt. Im Advent steht hier ein moderner Christkindlmarkt.",
 l:`## Die Neustadt
Die Maria-Theresien-Straße entstand im 13. Jahrhundert als Neustadt vor den Toren der Altstadt. Sie ist breit, gerade und von barocken Palästen gesäumt. Heute ist sie Fußgängerzone mit Geschäften, Cafés und Kaufhäusern. Den Namen bekam sie im 19. Jahrhundert, zu Ehren der Kaiserin.

## Die Annasäule
Die Säule erinnert an den 26. Juli 1703, den Tag der heiligen Anna. Damals zogen im Spanischen Erbfolgekrieg die letzten bayerischen Soldaten aus Tirol ab, nachdem sie das Land besetzt hatten. Die Tiroler Stände gelobten ein Denkmal, und 1706 wurde die Säule geweiht.

Der Bildhauer Cristoforo Benedetti aus dem Trentino schuf sie aus rotem Marmor. Unten stehen vier Heilige: Anna, Georg mit dem Drachen sowie Kassian und Vigilius, die Patrone der Bistümer Brixen und Trient. Oben steht Maria auf einer Mondsichel.

Dreh dich um und schau nach Norden. Über den Dächern steigen die Felswände der Nordkette auf. Kaum eine andere Stadt hat ein Hochgebirge so direkt am Ende ihrer Einkaufsstraße.`},
{id:13, q:"Triumphpforte, Innsbruck", n:"Triumphpforte", c:"streetart", lat:47.26260, lon:11.39480, m:10, r:2,
 wp:["de:Triumphpforte"], o:[IB_TS, IB_TW],
 s:"Maria Theresia ließ das Tor 1765 zur Hochzeit ihres Sohnes Leopold errichten. Weil ihr Mann während der Feiern starb, zeigt die eine Seite Freude, die andere Trauer.",
 t:"Geh einmal ganz herum. Auf der Südseite siehst du das Hochzeitspaar, auf der Nordseite Trauerbilder für den verstorbenen Kaiser.",
 l:`Im Sommer 1765 heiratete in Innsbruck Erzherzog Leopold, der Sohn Maria Theresias, die spanische Prinzessin Maria Ludovica. Für den Einzug der Hochzeitsgäste ließ die Kaiserin am südlichen Ende der Stadt ein Triumphtor bauen.

Doch mitten in den Festen starb ihr Mann, Kaiser Franz I. Stephan, ganz plötzlich. Aus dem Freudentor wurde auch ein Trauertor. Darum hat es zwei Gesichter: Die Südseite feiert die Hochzeit mit Bildern des jungen Paares. Die Nordseite, zur Stadt hin, trauert um den Kaiser, mit einer verhüllten Frauenfigur und Totenköpfen. Die Reliefs schuf Balthasar Moll.

Leopold wurde später selbst Kaiser. Das Tor steht heute mitten im Verkehr, aber wenn du die Geschichte kennst, siehst du darin Glück und Schmerz einer ganzen Familie.`},
{id:14, q:"Landhausplatz, Innsbruck", n:"Landhausplatz und Befreiungsdenkmal", c:"streetart", lat:47.26360, lon:11.39611, m:10, r:1, g:1,
 wp:["de:Landhausplatz (Innsbruck)","de:Befreiungsdenkmal (Innsbruck)"], o:[IB_TS, IB_TW],
 s:"Ein moderner Platz mit weißen Betonwellen, auf denen Skater fahren. In der Mitte steht das Befreiungsdenkmal, das an die Menschen erinnert, die gegen den Nationalsozialismus kämpften.",
 t:"Am Abend sitzen hier junge Innsbrucker auf den Wellen. Schau dir das Alte Landhaus an der Maria-Theresien-Straße an, ein schöner Barockpalast.",
 l:`Der Landhausplatz zeigt eine andere Seite von Innsbruck. Seit seiner Neugestaltung ziehen sich helle Betonwellen über den Platz, mit Wasserspielen und Bänken. Skater und Kinder haben ihn sich längst erobert.

In der Mitte steht das Befreiungsdenkmal, ein Tor mit Adler, das nach dem Zweiten Weltkrieg errichtet wurde. Es ist den Menschen gewidmet, die für die Befreiung Österreichs vom Nationalsozialismus gestorben sind. Der Platz liegt vor einem großen Bau aus der NS-Zeit, dem früheren Gauhaus, heute Sitz der Landesregierung. Ein Denkmal in Form einer Menora erinnert an die Juden, die beim Novemberpogrom 1938 in Innsbruck ermordet wurden.

Ein paar Schritte weiter, an der Maria-Theresien-Straße, steht das Alte Landhaus, ein barocker Palast von Georg Anton Gumpp. Hier tagt bis heute der Tiroler Landtag.`},
{id:15, q:"Jesuitenkirche, Innsbruck", n:"Jesuitenkirche", c:"tempel", lat:47.26845, lon:11.39797, m:15, r:1, g:1,
 wp:["de:Jesuitenkirche (Innsbruck)"], o:[IB_TS, IB_TW],
 s:"Die große Kuppelkirche nahe der Universität wurde im 17. Jahrhundert nach dem Vorbild römischer Kirchen gebaut. In der Gruft liegen Erzherzog Leopold V. und Claudia de' Medici.",
 t:"Ruhig und weniger besucht als der Dom. Am Mittag läutet hier oft die große Glocke, ein tiefer, voller Klang.",
 l:`Die Jesuiten kamen im 16. Jahrhundert nach Innsbruck, gründeten ein Gymnasium und später die Universität. Ihre Kirche entstand ab 1627, gefördert von Erzherzog Leopold V. und seiner Frau Claudia de' Medici. Vorbild waren die großen Kirchen in Rom: ein hoher, heller Raum unter einer mächtigen Kuppel.

Leopold und Claudia sind in der Gruft unter der Kirche begraben, ebenso andere Mitglieder ihrer Familie. Claudia regierte Tirol nach dem Tod ihres Mannes allein, mitten im Dreißigjährigen Krieg, und ließ die Grenzen befestigen.

Die Kirche wurde im Zweiten Weltkrieg schwer beschädigt und danach wieder aufgebaut. Heute ist sie ein stiller Ort mitten in der Stadt, wo du dich gut einen Moment ausruhen kannst.`},
{id:16, q:"Markthalle, Innsbruck", n:"Markthalle", c:"essen", lat:47.26719, lon:11.38960, m:30, r:2, fk:["snack","lokal"],
 wp:[], o:[IB_TS, ["Markthalle Innsbruck","https://www.markthalle-innsbruck.at/"]],
 s:"Die Markthalle am Inn ist der Ort für Tiroler Produkte: Speck, Bergkäse, Brot, Obst und Gemüse, dazu kleine Stände zum Essen. Sie liegt gleich neben der Innbrücke.",
 t:"Am Samstagvormittag ist am meisten los, dann kommen auch Bauern aus dem Umland. Gleich daneben am Marktplatz siehst du die bunten Häuser am anderen Ufer.",
 l:`Die Markthalle liegt am Herzog-Siegmund-Ufer, zwischen Altstadt und Inn. Unter einem Dach verkaufen Händler und Bauern, was in Tirol wächst und gemacht wird: Tiroler Speck, Bergkäse aus dem Zillertal, Graukäse, frisches Brot, Schnaps und Kräuter.

Zwischen den Ständen gibt es kleine Lokale, wo du eine Brettljause, eine Suppe oder einen Kaffee bekommst. Das ist ein guter Ort, um Tiroler Spezialitäten kennenzulernen und einzukaufen, bevor du in die Berge fährst.

Probiere den Graukäse, einen mageren, würzigen Sauermilchkäse aus Tirol. Die Einheimischen essen ihn mit Essig, Öl und Zwiebeln. Und frag nach Kiachl, einem Schmalzgebäck, das es mit Sauerkraut oder Preiselbeeren gibt.`},
{id:17, q:"Mariahilfkirche, Innsbruck", n:"Bunte Häuser in Mariahilf", c:"spaziergang", lat:47.26880, lon:11.38900, m:20, r:3, sc:1,
 wp:["de:Mariahilfkirche (Innsbruck)","de:Mariahilf-St. Nikolaus"], o:[IB_TS, IB_TW],
 s:"Auf der anderen Seite des Inn reihen sich bunte Häuser am Ufer, dahinter die Felsen der Nordkette. Das ist eines der bekanntesten Fotomotive der Alpen. Mittendrin steht die Mariahilfkirche mit ihrer Kuppel.",
 t:"Das beste Foto machst du vom Marktplatz oder vom Innufer bei der Markthalle. Am frühen Abend leuchten die Farben besonders schön.",
 l:`## Am Inn
Stell dich ans Ufer beim Marktplatz und schau hinüber. Am anderen Ufer stehen schmale Häuser in Gelb, Rosa, Grün und Blau, dicht an dicht. Darüber steigen der Wald und die Felsen der Nordkette auf, im Winter oft mit Schnee bedeckt. Das ist das Innsbruck der Postkarten.

Die Häuser gehören zum Stadtteil Mariahilf. Früher wohnten hier Handwerker, Flößer und Fuhrleute, die mit dem Fluss und dem Verkehr über die Brücke lebten. Der Inn war damals ein wichtiger Handelsweg, Schiffe brachten Waren bis nach Wien.

## Die Mariahilfkirche
Mittendrin steht die runde Mariahilfkirche mit ihrer Kuppel. Die Tiroler Stände gelobten sie im Dreißigjährigen Krieg, als sie fürchteten, die Schweden könnten bis nach Tirol vordringen. Gebaut wurde sie ab 1647 von Christoph Gumpp. Innen siehst du eine Kopie des berühmten Gnadenbilds aus dem Dom.

Geh über die Innbrücke hinüber und schlendere durch die Gassen von Mariahilf und St. Nikolaus. Dort ist es ruhiger, mit kleinen Cafés, Ateliers und alten Wirtshäusern.`},
{id:18, q:"Innstraße, Innsbruck", n:"Anpruggen und Innstraße", c:"viertel", lat:47.27150, lon:11.39250, m:30, r:1, g:1, sc:1,
 wp:[], o:[IB_TS, ["Tirol Blog: Cafés mit Kuchen in Innsbruck","https://www.tirol.at/blog/b-essen-und-trinken/meine-6-besten-cafes-mit-kuchen-in-innsbruck"]],
 s:"Anpruggen heißt „an der Brücke“: das alte Viertel gegenüber der Altstadt. In der Innstraße findest du kleine Läden, Cafés, Bäcker und Bars, wo die Innsbrucker selbst unterwegs sind.",
 t:"Starte im Café haepinest am Anfang der Innstraße, mit veganem Kuchen. Abends sind die Bars in St. Nikolaus und Anpruggen gemütlicher als die in der Altstadt.",
 l:`Anpruggen ist einer der ältesten Teile von Innsbruck. Schon bevor es die Stadt gab, lag hier am Nordufer des Inn eine Siedlung an der Brücke, daher der Name. Später wurden die Vororte Mariahilf und St. Nikolaus eingemeindet.

Die Innstraße läuft parallel zum Fluss. Hier gibt es keine Souvenirläden, sondern Bäcker, Kaffeeröster, Secondhand-Läden, kleine Restaurants und Ateliers. Viele junge Innsbrucker wohnen hier, und das spürst du.

Von hier führen steile Gassen hinauf nach Hötting, dem alten Dorf am Hang. Unten am Ufer sitzt du auf den Stufen am Inn und schaust auf die Altstadt gegenüber. Im Advent gibt es in St. Nikolaus einen kleinen, ruhigen Christkindlmarkt.`},
{id:19, q:"Hungerburgbahn Congress, Innsbruck", n:"Hungerburgbahn und Hungerburg", c:"aussicht", lat:47.27050, lon:11.39530, m:45, r:3, sc:1,
 wp:["de:Hungerburgbahn","de:Hungerburg"], o:[IB_NK, IB_TS],
 s:"Die Standseilbahn fährt mitten aus der Stadt auf die Hungerburg in fast 900 Metern Höhe. Die Stationen aus Glas und Stahl hat die Stararchitektin Zaha Hadid entworfen, sie sehen aus wie Eisschollen.",
 t:"Setz dich bergwärts nach vorne, dann siehst du, wie die Bahn über den Inn fährt und im Berg verschwindet. Oben auf der Hungerburg hast du schon einen weiten Blick über die Stadt.",
 l:`## Die Stationen
Die Hungerburgbahn fuhr schon 1906 zum ersten Mal auf den Berg. Die heutige Bahn wurde 2007 eröffnet, mit neuer Strecke und neuen Stationen. Entworfen hat sie Zaha Hadid, eine der berühmtesten Architektinnen der Welt. Ihre geschwungenen Dächer aus weißem Glas sollen an Gletscher und Eis erinnern.

Die Talstation liegt beim Kongresshaus, gleich an der Altstadt. Die Bahn fährt erst unter der Erde, dann über eine Brücke über den Inn und den Hang hinauf, am Alpenzoo vorbei. Die Wagen sind so gebaut, dass die Kabinen immer waagrecht bleiben, egal wie steil es wird.

## Auf der Hungerburg
Nach wenigen Minuten bist du auf der Hungerburg, einem Ortsteil auf einer Terrasse am Hang. Von hier überblickst du die ganze Stadt, das Inntal und die Berge im Süden. Es gibt Spazierwege, eine kleine Kirche und Gasthäuser.

Wer weiter will, steigt in die Seilbahn zur Seegrube und zum Hafelekar um. So kommst du in rund einer halben Stunde von der Altstadt ins Hochgebirge.`},
{id:20, q:"Seegrube, Innsbruck", n:"Nordkette: Seegrube und Hafelekar", c:"aussicht", lat:47.30746, lon:11.37866, m:180, r:3, sc:1,
 wp:["de:Seegrube","de:Nordkettenbahn"], o:[IB_NK, IB_TS, IB_TW],
 s:"Mit der Seilbahn fährst du über die Seegrube auf 1905 Meter bis zum Hafelekar auf 2256 Meter. Oben liegt dir Innsbruck zu Füßen, und auf der anderen Seite erstreckt sich das wilde Karwendel.",
 t:"Vom Hafelekar sind es nur etwa 15 Minuten zu Fuß bis zum Gipfel der Hafelekarspitze. Bei Föhn oder Gewitter kann die Bahn stehen, Wetter vorher prüfen. Warme Jacke mitnehmen.",
 l:`## Die Bahn von 1928
Die Seilbahn auf die Nordkette wurde 1928 eröffnet. Die Stationen entwarf der Innsbrucker Architekt Franz Baumann. Er wollte Häuser bauen, die in die Berge passen und trotzdem modern sind. Seine Stationen mit den flachen Dächern und Holzfenstern gelten heute als Meisterwerke der Alpenarchitektur und stehen unter Denkmalschutz.

## Seegrube
Auf der Seegrube, auf 1905 Metern, steigst du um. Hier gibt es ein Restaurant mit großer Terrasse, im Winter ein Skigebiet mit steilen Abfahrten, im Sommer Wege und Klettersteige. Abends siehst du von hier die Lichter der Stadt, und an manchen Abenden bleibt das Restaurant länger offen.

## Hafelekar
Die zweite Seilbahn bringt dich auf das Hafelekar, auf 2256 Meter. Ein kurzer Weg führt zur Hafelekarspitze auf 2334 Meter. Im Süden liegt das Inntal mit der Stadt, dahinter die Stubaier und Zillertaler Alpen mit ihren Gletschern. Im Norden schaust du ins Karwendel, das größte Naturschutzgebiet Österreichs, eine stille Welt aus grauem Fels und Tälern ohne Straßen.

Auf dem Hafelekar steht ein kleines Observatorium. Hier wurde 1931 von Victor Franz Hess kosmische Strahlung erforscht, wofür er später den Nobelpreis bekam.`},
{id:21, q:"Alpenzoo, Innsbruck", n:"Alpenzoo", c:"spaziergang", lat:47.28133, lon:11.39793, m:150, r:2,
 wp:["de:Alpenzoo Innsbruck"], o:[["Alpenzoo Innsbruck","https://www.alpenzoo.at/"], IB_TW],
 s:"Der höchstgelegene Zoo Europas liegt auf rund 750 Metern am Hang der Nordkette. Hier leben rund 2000 Tiere aus den Alpen: Bären, Wölfe, Luchse, Steinböcke, Bartgeier und viele Fische und Vögel.",
 t:"Mit der Hungerburgbahn bis zur Station Alpenzoo. Rechne mit zwei bis drei Stunden. Hunde sind nicht erlaubt.",
 l:`Der Alpenzoo wurde 1962 von Hans Psenner gegründet. Hier leben nur Tiere, die in den Alpen zu Hause sind oder es früher waren. Dadurch lernst du die Tierwelt der Berge kennen, die du draußen selten zu sehen bekommst.

Der Weg führt in Kehren den Hang hinauf. Du kommst an Braunbären, Wölfen und Luchsen vorbei, an Steinböcken, Gämsen und Murmeltieren. In einer großen Voliere fliegen Bartgeier. Diese riesigen Vögel waren in den Alpen ausgerottet, der Alpenzoo hilft seit Jahrzehnten, sie wieder anzusiedeln.

Im Aquarium siehst du Fische aus Bergseen und Bächen, im Terrarium Schlangen und Eidechsen. Auf dem alten Bauernhof leben seltene Haustierrassen aus Tirol, wie das Tiroler Grauvieh. Zwischendurch hast du immer wieder einen schönen Blick über die Stadt.`},
{id:22, q:"Schloss Ambras, Innsbruck", n:"Schloss Ambras", c:"kolonial", lat:47.25664, lon:11.43520, m:150, r:3, rain:1,
 wp:["de:Schloss Ambras"], o:[["KHM: Schloss Ambras Innsbruck","https://www.schlossambras-innsbruck.at/"], IB_TS],
 s:"Erzherzog Ferdinand II. machte die mittelalterliche Burg ab 1564 zu einem Renaissanceschloss für seine Frau Philippine Welser. Hier stehen der prachtvolle Spanische Saal und die älteste erhaltene Kunst- und Wunderkammer der Welt.",
 t:"Mit dem Sightseer-Bus oder Bus 4134 in etwa 15 Minuten. Plane Zeit für den Park ein, mit Pfauen und einem Wasserfall. Im Winter sind manche Räume geschlossen.",
 l:`## Ein Schloss für Philippine
Erzherzog Ferdinand II., ein Sohn Kaiser Ferdinands I., verliebte sich in Philippine Welser, die Tochter einer reichen Augsburger Kaufmannsfamilie. Weil sie nicht adelig war, heirateten sie heimlich. Ferdinand kaufte 1564 die Burg Ambras über Innsbruck und schenkte sie ihr. Bis heute erzählt man sich von Philippines Klugheit, ihrem Kochbuch und ihren Heilkräutern. Im Hochschloss siehst du ihr Bad mit einer großen Wanne aus Kupfer.

## Die Wunderkammer
Ferdinand war ein großer Sammler. Im Unterschloss ließ er Räume für seine Schätze bauen. Die Kunst- und Wunderkammer ist die einzige Sammlung dieser Art aus der Renaissance, die noch an ihrem ursprünglichen Ort steht. Hier liegen Korallen, Bergkristalle, Uhren, seltsame Tiere, Bilder von Riesen und Zwergen und Gegenstände aus fernen Ländern. Alles, was die Welt an Staunenswertem bot, wollte er in einem Raum versammeln.

In den Rüstkammern stehen prächtige Rüstungen, auch die eines Riesen, der über zwei Meter groß war.

## Der Spanische Saal
Der Spanische Saal wurde von 1569 bis 1571 gebaut. Er ist ein langer Festsaal mit Holzdecke und Wandbildern der Tiroler Landesfürsten. Hier finden im Sommer Konzerte statt. Im Hochschloss hängen außerdem hunderte Porträts der Habsburger. Schloss Ambras gehört heute zum Kunsthistorischen Museum in Wien.`},
{id:23, q:"Bergisel Sprungschanze, Innsbruck", n:"Bergisel-Sprungschanze", c:"aussicht", lat:47.24719, lon:11.39977, m:60, r:2, sc:1,
 wp:["de:Bergiselschanze","de:Bergisel"], o:[["Bergisel","https://www.bergisel.info/"], IB_TS],
 s:"Die Sprungschanze von Zaha Hadid ragt wie eine Schlange über die Stadt. Mit einem Schrägaufzug fährst du auf den Turm, wo ein Café mit Rundumblick wartet. Hier springt jedes Jahr die Vierschanzentournee.",
 t:"Mit der Tram 1 bis Bergisel, dann ein kurzer Anstieg. Am Turm siehst du von oben auf den Friedhof hinunter, darum sagen die Innsbrucker, die Springer springen ins Grab.",
 l:`## Ein Berg mit Geschichte
Der Bergisel ist ein kleiner Hügel im Süden der Stadt. Hier kämpften 1809 die Tiroler unter Andreas Hofer gegen die Truppen Napoleons und Bayerns. Eine Statue Hofers erinnert daran.

Schon 1927 gab es hier eine Sprungschanze aus Holz. Für die Olympischen Winterspiele 1964 und 1976 wurde sie ausgebaut, Tausende Zuschauer standen damals im Stadion.

## Die neue Schanze
Die heutige Schanze wurde 2002 von Zaha Hadid entworfen. Der Turm ist etwa 50 Meter hoch und trägt oben einen geschwungenen Aufbau mit Café und Aussichtsplattform. Sie gewann den österreichischen Staatspreis für Architektur.

Ein Schrägaufzug bringt dich nach oben. Von dort schaust du die Anlaufspur hinunter und verstehst, welchen Mut Skispringer brauchen. Unter dir liegt die Stadt, dahinter die Nordkette. Jedes Jahr Anfang Januar ist der Bergisel eine Station der Vierschanzentournee, dann kommen Zehntausende Fans.`},
{id:24, q:"Tirol Panorama, Innsbruck", n:"Tirol Panorama mit Riesenrundgemälde", c:"museum", lat:47.25048, lon:11.40158, m:75, r:2, rain:1,
 wp:["de:Tirol Panorama","de:Innsbrucker Riesenrundgemälde"], o:[IB_TLM, IB_TS],
 s:"Ein 360-Grad-Gemälde von rund 1000 Quadratmetern zeigt die Schlacht am Bergisel von 1809. Du stehst mitten im Bild und siehst die Tiroler Bauern gegen die bayerischen und französischen Truppen kämpfen.",
 t:"Liegt direkt neben der Sprungschanze, gut zu kombinieren. Ein unterirdischer Gang führt ins Kaiserjägermuseum.",
 l:`## Mitten in der Schlacht
Du gehst eine Treppe hinauf und stehst plötzlich in einem runden Saal, umgeben von einem einzigen riesigen Bild. Es zeigt den 13. August 1809, die dritte Schlacht am Bergisel. Tiroler Bauern und Schützen kämpfen unter Andreas Hofer gegen bayerische und französische Soldaten. Rauch steigt auf, im Hintergrund liegt Innsbruck mit seinen Türmen.

Das Gemälde malte Michael Zeno Diemer im Jahr 1896. Rundgemälde waren damals so etwas wie das Kino des 19. Jahrhunderts. Die Menschen standen staunend in der Mitte und fühlten sich wie dabei. Lange hing das Bild in einer Rotunde in Wilten, seit 2011 hat es hier ein neues Haus.

## Andreas Hofer
Hofer war ein Gastwirt aus dem Passeiertal in Südtirol. 1809 führte er den Aufstand gegen Bayern an, dem Napoleon Tirol zugesprochen hatte. Die Tiroler siegten mehrmals am Bergisel und Hofer regierte für kurze Zeit in der Hofburg. Doch am Ende verlor er, wurde verraten und 1810 in Mantua erschossen. In Tirol gilt er bis heute als Volksheld.

Im Haus zeigt eine Ausstellung, was Tirol ausmacht: Berge, Glaube, Politik und Tourismus. Durch einen Gang kommst du ins Museum der Kaiserjäger, eines Tiroler Regiments.`},
{id:25, q:"Stift Wilten, Innsbruck", n:"Stift Wilten", c:"tempel", lat:47.25372, lon:11.40046, m:20, r:2, g:1,
 wp:["de:Stift Wilten"], o:[["Stift Wilten","https://www.stift-wilten.at/"], IB_TS],
 s:"Das Kloster der Prämonstratenser wurde 1138 gegründet. Am Eingang der Stiftskirche wachen zwei riesige Holzfiguren: die Riesen Haymon und Thyrsus aus der Gründungssage.",
 t:"Nur wenige Minuten von der Basilika Wilten entfernt, beide gehören zusammen. Von hier startet der Weg durch die Sillschlucht zum Bergisel.",
 l:`Wilten ist älter als Innsbruck. Hier lag schon die römische Station Veldidena, und im Mittelalter entstand ein Kloster. Seit 1138 leben hier Prämonstratenser, ein Orden, der sich um Seelsorge in den Pfarreien kümmert.

Am Eingang der Stiftskirche stehen zwei Riesen. Die Sage erzählt: Der Riese Haymon kam ins Inntal und traf auf den Riesen Thyrsus. Sie kämpften, und Haymon tötete Thyrsus. Aus Reue gründete er das Kloster und half beim Bau. Später soll er einen Drachen in der Sillschlucht besiegt haben, dessen Zunge man im Stift lange als Reliquie zeigte.

Die Stiftskirche ist barock, mit dunklem Holz, Gold und Stuck. Im Stiftshof ist es still, obwohl die Stadt gleich daneben rauscht.`},
{id:26, q:"Basilika Wilten, Innsbruck", n:"Basilika Wilten", c:"tempel", lat:47.25409, lon:11.39832, m:15, r:2,
 wp:["de:Basilika Wilten"], o:[IB_TS, IB_TW],
 s:"Eine der schönsten Rokokokirchen Österreichs, gebaut von 1751 bis 1756. Innen ist alles hell, mit zartem Stuck in Weiß und Rosa und Deckenbildern von Matthäus Günther.",
 t:"Komm am Vormittag, wenn Licht durch die Fenster fällt. Die Basilika liegt gegenüber vom Stift Wilten.",
 l:`Schon im Mittelalter pilgerten Menschen nach Wilten zu einer Madonna unter den vier Säulen. Daraus entstand die Pfarr- und Wallfahrtskirche. Die heutige Kirche wurde von 1751 bis 1756 gebaut, nach Plänen des Priesters und Baumeisters Franz de Paula Penz.

Innen ist sie ein Juwel des Rokoko. Weiß, Rosa und Gold dominieren, der Stuck von Franz Xaver Feichtmayr wirkt leicht wie Zuckerguss. Matthäus Günther malte die Deckenfresken, die Szenen aus dem Leben Marias zeigen. Am Hochaltar steht unter einem Baldachin aus Säulen die alte Madonnenfigur, zu der die Pilger kamen.

1957 erhob der Papst die Kirche zur Basilika. Im Vergleich zum ernsten Dom wirkt sie fröhlich und licht, fast wie ein Festsaal.`},
{id:27, q:"Glockengießerei Grassmayr, Leopoldstraße, Innsbruck", n:"Glockengießerei Grassmayr", c:"museum", lat:47.25629, lon:11.39814, m:45, r:1, g:1, rain:1,
 wp:["de:Glockengießerei Grassmayr"], o:[["Grassmayr Glockenmuseum","https://www.grassmayr.at/"], IB_TS],
 s:"Seit 1599 gießt die Familie Grassmayr hier Glocken, inzwischen in der 14. Generation. Im Glockenmuseum siehst du, wie eine Glocke entsteht, und im Klangraum darfst du selbst Glocken anschlagen.",
 t:"Ein Geheimtipp, wenn es regnet. Manchmal siehst du durch Fenster in die Werkstatt, wo gerade gearbeitet wird.",
 l:`Glocken aus Innsbruck läuten in aller Welt. Die Familie Grassmayr gießt sie seit 1599, und das Unternehmen ist bis heute in Familienhand. Es gehört zu den ältesten Familienbetrieben Österreichs.

Im Museum erfährst du, wie eine Glocke entsteht. Zuerst wird eine Form aus Lehm gebaut, dann fließt glühende Bronze hinein. Nach dem Abkühlen wird die Glocke ausgegraben, poliert und gestimmt. Das ist eine Kunst, denn jede Glocke soll einen ganz bestimmten Ton haben.

Im Klangraum darfst du Glocken verschiedener Größe anschlagen und spürst die Schwingungen im ganzen Körper. Das macht auch Kindern Spaß. Im Hof stehen fertige Glocken, die auf ihre Reise warten.`},
{id:28, q:"Wiltener Platzl, Innsbruck", n:"Wiltener Platzl", c:"viertel", lat:47.25930, lon:11.39695, m:20, r:1, g:1, fk:["cafe","lokal"],
 wp:["de:Wilten"], o:[IB_TS, ["Innsbruck Tourismus: Christkindlmärkte","https://www.innsbruck.info/events/christkindlmaerkte.html"]],
 s:"Der kleine Platz im Stadtteil Wilten ist ein Treffpunkt der Einheimischen. Rundherum gibt es Cafés, Bäcker und kleine Läden, und samstags einen Bauernmarkt.",
 t:"Komm am Samstagvormittag zum Markt. Im Advent steht hier ein kleiner Christkindlmarkt, fast ohne Touristen.",
 l:`Wilten war lange ein eigenes Dorf und wurde erst 1904 Teil von Innsbruck. Das Viertel hat sich seinen eigenen Charakter bewahrt. Rund um das Wiltener Platzl liegen Gründerzeithäuser, kleine Geschäfte, Bäcker und Cafés.

Am Samstag kommen Bauern aus dem Umland und verkaufen Gemüse, Käse, Eier und Brot. Dann ist der Platz voller Menschen, die einkaufen, plaudern und einen Kaffee trinken.

Von hier sind es nur ein paar Minuten zum Stift Wilten, zur Basilika und zur Glockengießerei Grassmayr. Ein guter Ort, um zu sehen, wie die Innsbrucker abseits der Altstadt leben.`},
{id:29, q:"Museum im Zeughaus, Innsbruck", n:"Museum im Zeughaus", c:"museum", lat:47.27076, lon:11.40712, m:60, r:1, rain:1,
 wp:["de:Zeughaus (Innsbruck)"], o:[IB_TLM, IB_TS],
 s:"Im Waffenlager, das Kaiser Maximilian um 1500 bauen ließ, erzählt das Landesmuseum die Geschichte Tirols: Bergbau und Silber, Kriege, Erfindungen und den Tiroler Aufstand. Der Hof ist im Sommer eine Konzertbühne.",
 t:"Etwas abseits östlich der Altstadt, am Sillkanal. Weniger Besucher als in den großen Museen, gut bei Regen.",
 l:`Maximilian I. ließ das Zeughaus bauen, um hier Kanonen, Waffen und Rüstungen zu lagern. Er war ein Kaiser, der viel Krieg führte und modernste Waffen wollte. In Innsbruck goss man damals Geschütze aus Bronze.

Heute gehört das Zeughaus zu den Tiroler Landesmuseen. Die Ausstellung erzählt die Geschichte des Landes: vom Silberbergbau in Schwaz, der die Habsburger reich machte, über den Aufstand von 1809 bis ins 20. Jahrhundert. Du siehst alte Landkarten, Münzen, Musikinstrumente und Fahrzeuge.

Im Sommer finden im Innenhof Konzerte und Kinoabende statt. Während das Ferdinandeum umgebaut wird, zeigen die Landesmuseen manche Schätze auch hier.`},
{id:30, q:"Sillschlucht, Innsbruck", n:"Sillschlucht", c:"spaziergang", lat:47.24800, lon:11.40250, m:45, r:1, g:1, sc:1,
 wp:["de:Sillschlucht"], o:[IB_TS, IB_TW],
 s:"Eine wilde Schlucht mitten in der Stadt. Ein Wanderweg führt vom Stift Wilten am rauschenden Fluss Sill entlang, unter Felsen und Brücken, bis hinauf zum Bergisel.",
 t:"Feste Schuhe anziehen, nach Regen ist der Weg rutschig. Gut als Weg zwischen Wilten und der Sprungschanze.",
 l:`Die Sill kommt vom Brenner herunter und hat sich am Bergisel tief in den Fels gegraben. Die Schlucht liegt nur wenige Minuten von der Stadt entfernt, und doch fühlst du dich hier wie in der Wildnis.

Der Weg beginnt beim Stift Wilten und führt am Wasser entlang. Über dir spannen sich Eisenbahnbrücken der Brennerbahn und der Autobahn, unter dir rauscht der Fluss. Nach der Sage tötete der Riese Haymon hier einen Drachen, der die Gegend bedrohte.

Am Ende steigst du hinauf zum Bergisel. Für die ganze Runde brauchst du etwa eine Stunde.`},
{id:31, q:"Alte Höttinger Pfarrkirche, Innsbruck", n:"Alt-Hötting", c:"viertel", lat:47.27252, lon:11.38445, m:45, r:1, g:1, sc:1,
 wp:["de:Alte Höttinger Pfarrkirche","de:Hötting"], o:[IB_TS, IB_TW],
 s:"Über dem Inn am Hang liegt das alte Dorf Hötting mit verwinkelten Gassen, alten Höfen und einer gotischen Kirche. Von der Kirchenmauer hast du einen der schönsten Blicke auf die Stadt.",
 t:"Über die steile Höttinger Gasse in etwa 15 Minuten zu Fuß. Danach hinunter durch die Schneeburggasse oder weiter hinauf zum Planötzenhof.",
 l:`Hötting war jahrhundertelang ein Bauerndorf auf der Sonnenseite des Inntals. Erst 1938 wurde es Teil von Innsbruck. Der alte Ortskern hat sich wenig verändert: enge Gassen, Bauernhäuser mit Holzbalkonen, Gärten und Brunnen.

Die alte Höttinger Pfarrkirche steht auf einem Hügel über dem Dorf. Sie ist gotisch, mit spitzem Turm und einem kleinen Friedhof. Von hier schaust du über die Dächer von Innsbruck bis zum Bergisel und zum Patscherkofel.

Kaum ein Tourist kommt hier herauf, und doch ist es nur eine Viertelstunde von der Altstadt. Weiter oben am Hang liegen Gasthäuser wie der Planötzenhof, wo die Innsbrucker sonntags einkehren.`},
{id:32, q:"Bogenmeile, Innsbruck", n:"Bogenmeile", c:"essen", lat:47.27080, lon:11.40500, m:60, r:1, fk:["bar"], open:"abends",
 wp:[], o:[IB_TS, ["Stadt Innsbruck","https://www.innsbruck.gv.at/"]],
 s:"In den Bögen unter dem Bahnviadukt reihen sich Bars, Kneipen und Clubs aneinander. Hier geht Innsbruck am Abend aus, vor allem Studenten und junge Leute.",
 t:"Ab etwa 21 Uhr wird es voll, am Wochenende bis spät in die Nacht. Die Bögen liegen östlich des Hauptbahnhofs, in der Ingenieur-Etzel-Straße.",
 l:`Ende des 19. Jahrhunderts bauten die Eisenbahner einen langen Viadukt quer durch die Stadt, damit die Züge Richtung Osten fahren konnten. Unter den Steinbögen entstanden Werkstätten und Lager.

Heute sind viele Bögen zu Lokalen umgebaut. Die Bogenmeile ist die bekannteste Ausgehmeile von Innsbruck. Du findest hier Cocktailbars, Weinbars, Pubs und kleine Clubs, eine neben der anderen. Über dir rattert ab und zu ein Zug.

Im Sommer stehen Tische draußen, im Winter ist es in den gewölbten Räumen gemütlich warm. Gut, um eine Tour am Abend ausklingen zu lassen.`},
{id:33, q:"Höttinger Bild, Innsbruck", n:"Höttinger Bild", c:"spaziergang", lat:47.28245, lon:11.36947, m:150, r:1, g:1, sc:1,
 wp:["de:Höttinger Bild"], o:[IB_TS, IB_TW],
 s:"Eine kleine Wallfahrtskapelle im Wald über Hötting, auf rund 900 Metern. Der Weg hinauf ist der Lieblingsspaziergang vieler Innsbrucker, mit Blick über das Inntal.",
 t:"Ab der Hungerburg über einen fast ebenen Waldweg in etwa 45 Minuten, oder von Hötting aus steiler. Unterwegs liegt der Planötzenhof, ein beliebtes Ausflugsgasthaus.",
 l:`Das Höttinger Bild ist eine Kapelle mitten im Wald am Hang der Nordkette. Der Name kommt von einem Marienbild. 1675 hängte der Student Franz Anton Peier es an eine Lärche und betete hier um Hilfe für seine Prüfungen. Sie gelangen, und bald pilgerten auch andere Studenten herauf. 1705 entstand eine Holzkapelle, 1774 die heutige Kapelle aus Stein.

Bis heute steigen Studenten vor Prüfungen hier herauf und hoffen auf Glück. Für die meisten Innsbrucker ist es aber einfach ein schöner Spaziergang: durch Föhren- und Fichtenwald, mit Blicken hinunter auf die Stadt.

Auf dem Weg liegt der Planötzenhof, ein alter Bauernhof mit Gaststube. Bei einer Brettljause oder einem Kaiserschmarrn schaust du über das ganze Inntal.`},
{id:34, q:"Audioversum Innsbruck", n:"Audioversum", c:"museum", lat:47.26347, lon:11.39678, m:75, r:1, rain:1,
 wp:["de:Audioversum"], o:[["Audioversum: Besucherinfo","https://www.audioversum.at/en/besucherinfo"],["tyrol.tl: Audioversum","https://tyrol.tl/en/highlights/museums-and-exhibitions/audioversum-science-center-innsbruck"]],
 s:"Ein Mitmachmuseum rund ums Hören: Du reist durch das Innere des Ohrs, spielst mit Klängen und erfährst, warum Stille so wertvoll ist.",
 t:"Montags geschlossen, sonst 10 bis 18 Uhr. 14 €, mit der Innsbruck Card frei. Gut bei Regen und mit Kindern.",
 l:`Hör einmal genau hin: Was nimmst du gerade alles wahr? Meist merken wir gar nicht, wie viel unsere Ohren leisten. In diesem Museum spielen sie die Hauptrolle.

Dahinter steht die Innsbrucker Firma MED-EL, die Hörimplantate herstellt. Kein Wunder also, dass hier viel Wissen über das Ohr zusammenkommt. Trocken ist das nicht, denn fast überall darfst du etwas ausprobieren.

Du reist in bewegten Bildern durch das Ohr und siehst, wie ein Ton seinen Weg nach innen findet. Dort sitzen winzige Haarzellen. Sie verwandeln Schwingungen in Signale für das Gehirn. Gehen sie durch zu viel Lärm kaputt, wachsen sie nicht nach. An einer Station werden sie riesengroß und zum Anfassen nah.

Nimm dir am Ende noch einen Moment draußen auf der Straße. Nach dem Besuch klingt Innsbruck anders: die Straßenbahn, die Schritte, die Stimmen und vielleicht irgendwo eine Glocke.`},
{id:35, q:"Taxispalais Kunsthalle Tirol Innsbruck", n:"Taxispalais Kunsthalle Tirol", c:"museum", lat:47.26425, lon:11.39502, m:45, r:1, rain:1,
 wp:["de:Taxispalais"], o:[["innsbruck.info: Taxispalais Kunsthalle Tirol","https://www.innsbruck.info/sehenswuerdigkeiten/i/taxispalais-kunsthalle-tirol.html"],["discover-innsbruck.at: Palais Fugger-Taxis","https://www.discover-innsbruck.at/en/palais-fugger-taxis/"]],
 s:"Zeitgenössische Kunst hinter einer barocken Palastfassade an der Maria-Theresien-Straße, mit einer Ausstellungshalle unter dem Innenhof.",
 t:"Montags geschlossen, sonst 11 bis 18 Uhr, donnerstags bis 20 Uhr. Die Ausstellungen wechseln, vorher ins Programm schauen.",
 l:`## Vor dem Palais
Diese Fassade gehörte einst zu den vornehmsten Adressen der Stadt. Graf Hans Otto Fugger ließ das Palais nach einem Brand errichten, entworfen von Johann Martin Gumpp dem Älteren. 1679 war es fertig. Etwa zehn Jahre später beschädigte ein schweres Erdbeben den Bau.

Der heutige Name kommt von der Familie Thurn und Taxis, die mit der Post reich wurde. 1784 kaufte sie das Haus und brachte hier auch die Poststation unter. Wo heute Kunst hängt, kamen also einmal Briefe und Reisende an. Seit 1905 gehört das Palais dem Land Tirol.

## Kunst unter dem Hof
1964 entstand hier eine Galerie für moderne Kunst. Zu den Gründern gehörte der Zeichner Paul Flora. Schon 1973 zeigte sie Bilder von Gerhard Richter, in seiner ersten Ausstellung in Österreich.

Ende der 1990er Jahre brauchte man mehr Platz. Der Architekt Hanno Schlögl ließ den Innenhof offen und baute die neue Halle einfach darunter. Seit 2017 heißt das Haus Kunsthalle Tirol. Geh auch ohne großes Kunstinteresse kurz in den Hof. Der Wechsel zwischen Barock und Moderne ist schon für sich sehenswert.`}
  ]
};
// Quellen je Ort: Wikipedia-Artikel aus wp plus weitere Quellen aus o
IB.pois.forEach(p => {
  p.src = [...(p.wp||[]).map(w => { const i = w.indexOf(":"), lang = w.slice(0, i), t = w.slice(i+1); return ["Wikipedia: " + t, "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"))]; }), ...(p.o||[])];
  p.chk = p.id >= 34 ? "2027-01" : "2026-12"; delete p.o;
});

/* ---------- Innsbruck: Stadt-Infos, Viertel, Essen, Termine, Skyline, Anmeldung ---------- */
IB.about = [
{k:"blick", i:"🧭", t:"Auf einen Blick", x:`Innsbruck ist die Hauptstadt von Tirol und hat rund 130.000 Einwohner. Die Stadt liegt auf etwa 575 Metern im breiten Tal des Inn, genau dort, wo die Straße zum Brennerpass nach Italien abzweigt. Im Norden steigt die Nordkette fast senkrecht über 2000 Meter auf, im Süden liegen der Bergisel und der Patscherkofel.

Kaum eine andere Stadt hat das Hochgebirge so nah. Mit der Hungerburgbahn und der Nordkettenbahn bist du in einer halben Stunde von der Altstadt auf über 2200 Metern. Im Winter fahren die Innsbrucker nach der Arbeit Ski, im Sommer wandern sie nach Feierabend auf die Alm.

Die Altstadt ist klein und in wenigen Minuten durchquert. Hier stehen das Goldene Dachl, die Hofburg, die Hofkirche und der Dom. Dazu kommt eine junge Stadt: Über 30.000 Menschen studieren an den Hochschulen, und das merkst du in Cafés, Bars und auf den Wiesen am Inn.`},
{k:"geschichte", i:"📜", t:"Geschichte", x:`Schon die Römer hatten hier die Station Veldidena, im heutigen Wilten. Im 12. Jahrhundert gründeten die Grafen von Andechs einen Markt an der Brücke über den Inn, daher der Name Innsbruck. Um 1239 bekam der Ort das Stadtrecht.

1363 kam Tirol an die Habsburger. Herzog Friedrich IV. machte Innsbruck um 1420 zur Residenz. Die große Zeit begann mit Maximilian I. um 1500. Er liebte die Stadt, ließ das Goldene Dachl bauen und plante hier sein Grabmal. Später machten Erzherzog Ferdinand II. mit Schloss Ambras und Maria Theresia mit der Hofburg die Stadt prächtiger.

1809 erhoben sich die Tiroler unter Andreas Hofer gegen Bayern und Napoleon und siegten mehrmals am Bergisel, verloren aber am Ende. Nach dem Ersten Weltkrieg kam Südtirol zu Italien, und Innsbruck wurde Grenzstadt. Im Zweiten Weltkrieg trafen Bomben die Stadt schwer. Danach wuchs sie neu, und mit den Olympischen Winterspielen 1964 und 1976 wurde Innsbruck in der ganzen Welt bekannt.`},
{k:"menschen", i:"⛷️", t:"Berge und Sport", x:`In Innsbruck gehören die Berge zum Alltag. Rund um die Stadt liegen mehrere Skigebiete, die meisten in weniger als einer Stunde erreichbar. Im Sommer wandern, klettern und radeln die Innsbrucker auf der Nordkette, am Patscherkofel und in den Tälern rundherum.

Zweimal war Innsbruck Gastgeber der Olympischen Winterspiele, 1964 und 1976, dazu 2012 der ersten Olympischen Jugend-Winterspiele. Bis heute springen jedes Jahr Anfang Januar die besten Skispringer der Welt am Bergisel bei der Vierschanzentournee. Auf der Olympia-Bobbahn in Igls kannst du als Gast in einem Bob mitfahren.

Gleichzeitig ist Innsbruck eine Stadt der Habsburger und eine Universitätsstadt. Die Universität wurde 1669 gegründet. Viele Studierende kommen aus Südtirol, Deutschland und Italien, und so hörst du in der Stadt oft mehrere Sprachen.`},
{k:"feste", i:"🎄", t:"Feste und Advent", x:`Im Advent stehen in Innsbruck mehrere Christkindlmärkte, jeder mit eigenem Charakter. Der bekannteste liegt in der Altstadt vor dem Goldenen Dachl, unter einem großen Christbaum. In der Maria-Theresien-Straße ist er modern, auf der Hungerburg hoch über der Stadt, in St. Nikolaus und am Wiltener Platzl klein und ruhig. Probier Kiachl, ein Schmalzgebäck, und einen heißen Glühwein oder Punsch.

Zu Silvester feiert die Stadt den Bergsilvester. Lichtprojektionen erhellen Hofburg, Dom und Altstadt, und um Mitternacht leuchtet ein Feuerwerk von der Nordkette herunter. Gleich danach, Anfang Januar, kommt die Vierschanzentournee an den Bergisel.

Im Sommer gibt es Konzerte im Hofgarten und im Zeughaus, die Innsbrucker Festwochen der Alten Musik und die Promenadenkonzerte im Innenhof der Hofburg. In den Dörfern rundherum wird viel Brauchtum gepflegt, mit Schützen, Blasmusik und Almabtrieb im Herbst.`},
{k:"bauen", i:"🏛️", t:"Häuser und Architektur", x:`Die Altstadt ist mittelalterlich. Die Häuser stehen eng, mit Lauben im Erdgeschoss, Erkern an den Fassaden und tiefen Innenhöfen. Viele Häuser sind gotisch und wurden im Barock mit Stuck verziert, wie das Helblinghaus.

Die Habsburger brachten Prunk: das Goldene Dachl von Maximilian I., die Hofkirche mit den Schwarzen Mandern, Schloss Ambras aus der Renaissance und die Hofburg mit ihren Rokoko-Sälen. In der Maria-Theresien-Straße stehen barocke Adelspaläste, und im Süden der Stadt die Basilika Wilten, ein Juwel des Rokoko.

Innsbruck ist aber auch eine Stadt moderner Architektur. Die Stararchitektin Zaha Hadid baute hier die Sprungschanze am Bergisel und die Stationen der Hungerburgbahn. Schon 1928 schuf Franz Baumann die Stationen der Nordkettenbahn, die heute als Klassiker der Bergarchitektur gelten.`},
{k:"essen", i:"🥨", t:"Essen und Trinken", x:`Die Tiroler Küche ist eine Bergküche: einfach, deftig und sättigend. Typisch sind das Tiroler Gröstl aus Kartoffeln, Fleisch und Zwiebeln mit Spiegelei, Speckknödel in der Suppe, Kaspressknödel und Kasspatzln mit Bergkäse und Röstzwiebeln. Dazu kommt Tiroler Speck, mild geräuchert und luftgetrocknet, und der würzige Graukäse.

Bei den Süßspeisen sind Kaiserschmarrn und Apfelstrudel die Klassiker. In der Altstadt gibt es ein eigenes Strudel-Café, und die Konditoreien haben ihre eigenen Torten. Auf den Christkindlmärkten isst du Kiachl, ein Schmalzgebäck mit Sauerkraut oder Preiselbeeren.

Getrunken wird Bier aus Tiroler Brauereien, nach dem Essen ein Schnaps, etwa ein Zirbenschnaps. Weil Südtirol so nah ist, haben viele Lokale gute Weine aus dem Eisacktal und von der Weinstraße. In Innsbruck kochen auch Haubenköche, angeführt vom Oniriq, und im nahen Hall in Tirol steht der Schwarze Adler mit zwei Michelin-Sternen.`},
{k:"praktisch", i:"🧳", t:"Praktische Tipps", x:`Die Altstadt ist Fußgängerzone, und alle wichtigen Orte im Zentrum erreichst du zu Fuß. Für weitere Wege fahren Trams und Busse, zum Bergisel die Tram 1, nach Igls die Tram 6, nach Ambras Busse und der Sightseer. Die Innsbruck Card enthält freien Eintritt in die Museen, eine Berg- und Talfahrt mit der Nordkettenbahn sowie Bus und Tram und lohnt sich schon für einen Tag.

In Österreich zahlst du mit Euro, Karte geht fast überall, auf Märkten manchmal nur bar. Trinkgeld gibst du beim Zahlen, etwa fünf bis zehn Prozent. Sonntags haben die meisten Geschäfte zu, und viele Museen haben einen Ruhetag.

Das Wetter wechselt in den Bergen schnell. Typisch ist der Föhn, ein warmer, stürmischer Südwind, der klare Sicht, aber auch Kopfweh bringen kann. Bei starkem Wind stehen manchmal die Seilbahnen still. Auch im Sommer ist es auf der Nordkette kühl, nimm eine Jacke mit. Wasser aus den Brunnen kannst du fast überall trinken.`}
];

// Viertel für die Stadtteil-Übersicht (Format siehe quelle/viertel.js). Flächen vereinfacht, von Claude gezeichnet.
IB.areas = [
{k:"alt", n:"Altstadt & Hofburg", c:"#D99A12", s:"Goldenes Dachl, Stadtturm, Dom, Hofburg, Hofkirche", tags:["Erster Tag","Alles zu Fuß"], top:[1,8,7,6,3], ids:[15],
 poly:[[47.2697,11.3911],[47.2705,11.3940],[47.2712,11.3955],[47.2703,11.3972],[47.2690,11.3972],[47.2678,11.3967],[47.2674,11.3945],[47.2672,11.3925],[47.2680,11.3910]],
 x:`Die Altstadt ist klein, du durchquerst sie in zehn Minuten. Mittendrin steht das Goldene Dachl, rundherum schmale Häuser mit Lauben, Erkern und Gasthausschildern.

Am Rand liegen die Bauten der Habsburger: die Hofburg mit ihren Prunkräumen, die Hofkirche mit dem Grabmal Maximilians und der Dom mit dem Gnadenbild von Cranach. Dahinter beginnt der Hofgarten, der große Park der Stadt.

Tagsüber ist es voll mit Gruppen. Früh am Morgen und am Abend wird es ruhig. Dann gehst du durch die Seitengassen und siehst die Altstadt so, wie die Innsbrucker sie kennen.`},
{k:"neu", n:"Maria-Theresien-Straße & Neustadt", c:"#B24A3A", s:"Annasäule, Triumphpforte, Landhausplatz, Geschäfte und Cafés", tags:["Bummeln","Cafés"], top:[12,13,14], ids:[34,35],
 poly:[[47.2672,11.3925],[47.2674,11.3945],[47.2678,11.3967],[47.2660,11.3990],[47.2630,11.3985],[47.2610,11.3960],[47.2612,11.3930],[47.2640,11.3922]],
 x:`Südlich der Altstadt öffnet sich die Maria-Theresien-Straße, die breite Prachtstraße von Innsbruck. Barocke Paläste, Kaufhäuser und Cafés säumen die Fußgängerzone, und in der Mitte steht die Annasäule. Über allem ragt die Nordkette auf.

Am Südende steht die Triumphpforte, die Maria Theresia 1765 bauen ließ. Gleich daneben liegt der Landhausplatz mit seinen weißen Wellen, auf denen Skater fahren.

Hier kaufen die Innsbrucker ein, hier treffen sie sich zum Kaffee. In den Rathausgalerien gibt es Restaurants und eine Bar mit Blick über die Dächer.`},
{k:"inn", n:"Mariahilf, St. Nikolaus & Hötting", c:"#5B8DD6", s:"Bunte Häuser am Inn, Innstraße, Alt-Hötting, Markthalle", tags:["Fotospot","Abseits"], top:[17,18,31,16], ids:[16],
 poly:[[47.2697,11.3911],[47.2680,11.3910],[47.2668,11.3880],[47.2675,11.3820],[47.2720,11.3800],[47.2760,11.3830],[47.2765,11.3900],[47.2740,11.3955],[47.2712,11.3955],[47.2705,11.3940]],
 x:`Gegenüber der Altstadt, auf der anderen Seite des Inn, liegen die alten Vororte Mariahilf und St. Nikolaus. Vom Marktplatz aus siehst du ihre bunten Häuser am Ufer, das schönste Fotomotiv der Stadt.

In der Innstraße gibt es Bäcker, Cafés, Kaffeeröster und kleine Läden, kaum Touristen. Abends sind die Bars hier gemütlich. Steile Gassen führen hinauf nach Hötting, einem alten Bauerndorf mit gotischer Kirche und weitem Blick.

Gleich an der Brücke, auf der Altstadtseite, liegt die Markthalle mit Tiroler Speck, Käse und Brot.`},
{k:"wilten", n:"Wilten & Bergisel", c:"#4FA36B", s:"Stift und Basilika Wilten, Glockengießerei, Sprungschanze, Tirol Panorama", tags:["Kirchen","Aussicht"], top:[26,23,24,25,27], ids:[30],
 poly:[[47.2612,11.3930],[47.2610,11.3960],[47.2590,11.4010],[47.2540,11.4080],[47.2480,11.4070],[47.2440,11.4010],[47.2450,11.3940],[47.2520,11.3900],[47.2580,11.3900]],
 x:`Wilten ist älter als Innsbruck. Hier lag schon das römische Veldidena, und seit 1138 steht das Stift der Prämonstratenser. Gegenüber leuchtet die Basilika Wilten, eine der schönsten Rokokokirchen Österreichs.

Rund um das Wiltener Platzl leben die Innsbrucker ihren Alltag, mit Bauernmarkt am Samstag, Cafés und kleinen Läden. Ein paar Schritte weiter gießt die Familie Grassmayr seit über 400 Jahren Glocken.

Im Süden steigt der Bergisel an, mit der Sprungschanze von Zaha Hadid und dem Tirol Panorama. Durch die Sillschlucht kommst du auf einem wilden Weg hinauf.`},
{k:"ost", n:"Dreiheiligen, Pradl & Ambras", c:"#8A5AC8", s:"Zeughaus, Bogenmeile, Schloss Ambras", tags:["Abends","Schloss"], top:[22,29,32],
 poly:[[47.2703,11.3990],[47.2720,11.4040],[47.2715,11.4150],[47.2650,11.4400],[47.2540,11.4420],[47.2530,11.4300],[47.2590,11.4100],[47.2630,11.4010],[47.2660,11.3990],[47.2678,11.3990],[47.2690,11.3990]],
 x:`Östlich der Altstadt liegt das alte Handwerkerviertel Dreiheiligen mit dem Zeughaus, in dem Kaiser Maximilian seine Kanonen lagerte. Heute zeigt hier das Landesmuseum die Geschichte Tirols.

Unter den Bögen des Bahnviadukts liegt die Bogenmeile, die Ausgehmeile mit Bars und Clubs. Weiter südöstlich, in Pradl und Amras, wohnen die Innsbrucker in ruhigen Straßen.

Am Hang über Amras liegt Schloss Ambras, das Renaissanceschloss von Erzherzog Ferdinand II. und Philippine Welser, mit Wunderkammer und großem Park.`},
{k:"nord", n:"Hungerburg & Nordkette", c:"#2E8FA8", far:1, s:"Hungerburgbahn, Alpenzoo, Seegrube, Hafelekar, Höttinger Bild", tags:["Berge","Halber Tag","Seilbahn"], top:[19,20,21,33],
 poly:[[47.2765,11.3900],[47.2740,11.3955],[47.2712,11.3955],[47.2703,11.3972],[47.2780,11.4050],[47.2900,11.4050],[47.3200,11.4000],[47.3200,11.3600],[47.2850,11.3600],[47.2780,11.3750]],
 x:`Direkt über der Stadt beginnt das Hochgebirge. Mit der Hungerburgbahn von Zaha Hadid fährst du aus der Altstadt auf die Hungerburg, unterwegs hältst du am Alpenzoo, dem höchstgelegenen Zoo Europas.

Von der Hungerburg bringt dich die Nordkettenbahn auf die Seegrube und zum Hafelekar auf über 2200 Meter. Oben schaust du auf der einen Seite auf Innsbruck, auf der anderen in die Felswildnis des Karwendels.

Wer lieber spaziert, geht von der Hungerburg auf einem Waldweg zum Höttinger Bild, einer kleinen Kapelle. Plane für die Nordkette einen halben Tag ein und schau vorher aufs Wetter.`}
];

// Essen & Trinken: Bar-Viertel und kuratierte Tipps (ohne Führer-Abzeichen; Führer-Lokale stehen in ib-3-fuehrer.js)
IB.food = [
  {chk:"12/2026", n:"Bogenmeile", area:1, lat:47.27080, lon:11.40500, kinds:["bar"], s:"In den Bögen unter dem Bahnviadukt liegen Bars, Pubs und kleine Clubs nebeneinander. Hier gehen vor allem Studenten und junge Innsbrucker aus, am Wochenende bis spät."},
  {chk:"12/2026", n:"Bars in Anpruggen und St. Nikolaus", area:1, lat:47.27150, lon:11.39250, kinds:["bar"], s:"Am anderen Innufer, in der Innstraße und rund um die Mariahilfstraße, gibt es kleine Bars und Weinlokale, gemütlicher und ruhiger als in der Altstadt."},
  {chk:"12/2026", n:"Altstadt am Abend", area:1, lat:47.26800, lon:11.39340, kinds:["bar"], s:"Rund um die Herzog-Friedrich-Straße, Seilergasse und Kiebachgasse findest du Gewölbekeller, Weinbars und Hotelbars. Am Abend, wenn die Gruppen weg sind, ist die Altstadt besonders schön."},
  {chk:"12/2026", n:"Strudel-Café Kröll", lat:47.26848, lon:11.39405, kinds:["cafe","sweet"], s:"Kleines Café in der Hofgasse, nur ein paar Schritte vom Goldenen Dachl. Hier gibt es nur Strudel, süß und pikant, vom Apfelstrudel bis zum Topfen-Weichsel-Strudel."},
  {chk:"12/2026", n:"Café Katzung", lat:47.26816, lon:11.39314, kinds:["cafe","sweet"], s:"Kaffeehaus gegenüber dem Goldenen Dachl in einem Haus mit Turnierreliefs. Wiener Kaffeehaustradition, französische Tartes und die hauseigene Katzung-Torte."},
  {chk:"12/2026", n:"Konditorei Munding", lat:47.26721, lon:11.39263, kinds:["cafe","sweet"], s:"Eine der ältesten Konditoreien Tirols, in der Kiebachgasse in der Altstadt. Probier die Innsbrucker Torte, dazu eine heiße Schokolade."},
  {chk:"12/2026", n:"Café Sacher Innsbruck", lat:47.26918, lon:11.39471, kinds:["cafe","sweet"], s:"Elegantes Kaffeehaus in der Hofburg, am Rennweg. Hier bekommst du die Original Sacher-Torte, im Sommer auf der Terrasse mit Blick auf die Hofburg."},
  {chk:"12/2026", n:"Café Central", lat:47.26588, lon:11.39653, kinds:["cafe","sweet"], s:"Klassisches Kaffeehaus im Wiener Stil an der Gilmstraße, mit Zeitungen, Marmortischen und hohen Decken. Sachertorte und Melange gehören hier dazu."},
  {chk:"12/2026", n:"haepinest", lat:47.27108, lon:11.39191, kinds:["cafe","sweet"], s:"Kleines Café am Anfang der Innstraße mit regionalen Zutaten, fairem Kaffee und täglich veganem Kuchen. Laut Falstaff eines der besten Cafés der Stadt."},
  {chk:"12/2026", n:"Gasthaus Weisses Rössl", lat:47.26757, lon:11.39223, kinds:["lokal"], s:"Altes Gasthaus in der Kiebachgasse mit holzgetäfelten Stuben. Tiroler Klassiker wie Gröstl, Schlutzkrapfen und Tafelspitz."},
  {chk:"12/2026", n:"Stiftskeller", lat:47.26836, lon:11.39480, kinds:["lokal","bar"], s:"Großes Wirtshaus mit Biergarten zwischen Hofburg und Dom. Bier vom Fass, Tiroler und österreichische Küche, im Sommer sitzt du draußen unter Bäumen."},
  {chk:"12/2026", n:"Ottoburg", lat:47.26847, lon:11.39201, kinds:["lokal"], s:"Gasthaus in einem gotischen Wohnturm am Inn, gleich am Anfang der Altstadt. In den kleinen Stuben über mehrere Stockwerke isst du Tiroler Küche."},
  {chk:"12/2026", n:"Markthalle", lat:47.26719, lon:11.38960, kinds:["snack","street"], s:"Stände mit Tiroler Speck, Bergkäse, Graukäse und Brot, dazu kleine Lokale für eine Jause oder Suppe. Am Samstagvormittag am lebendigsten."},
  {chk:"12/2026", n:"Planötzenhof", lat:47.27454, lon:11.37616, kinds:["lokal"], s:"Ausflugsgasthaus in einem alten Bauernhof am Hang über Hötting. Bei den Innsbruckern beliebt für eine Brettljause oder Kaiserschmarrn mit Blick über die Stadt. Gut auf dem Weg zum Höttinger Bild."}
];

IB.events = [
  {n:"Christkindlmarkt in der Altstadt", pid:1, w:{from:"2026-11-13", to:"2026-12-23"}, t:"11:00-21:00", s:"Vor dem Goldenen Dachl unter dem großen Christbaum. Täglich um 17.30 Uhr spielen Turmbläser vom Goldenen Dachl, in der Kiebachgasse gibt es Märchen am Theaterwagen.", ok:true},
  {n:"Christkindlmarkt Maria-Theresien-Straße", pid:12, w:{from:"2026-11-25", to:"2026-12-23"}, t:"11:00-21:00", s:"Moderner Markt mit großem Kristallbaum, täglich um 17 Uhr Musik.", ok:true},
  {n:"Christkindlmarkt Maria-Theresien-Straße", pid:12, w:{from:"2026-12-24", to:"2026-12-24"}, t:"11:00-15:00", s:"Am Heiligen Abend nur bis 15 Uhr.", ok:true},
  {n:"Christkindlmarkt Maria-Theresien-Straße", pid:12, w:{from:"2026-12-25", to:"2027-01-06"}, t:"11:00-21:00", s:"Bleibt bis Dreikönig. An Silvester nur bis 19 Uhr.", ok:true},
  {n:"Christkindlmarkt St. Nikolaus", pid:18, w:{from:"2026-11-20", to:"2026-12-23"}, t:"16:00-21:00", s:"Kleiner, ruhiger Markt am Hans-Brenner-Platz, vor allem für Einheimische.", ok:true},
  {n:"Christkindlmarkt am Wiltener Platzl", pid:28, w:{from:"2026-11-20", to:"2026-12-23"}, t:"16:00-20:00", s:"Kleiner Nachbarschaftsmarkt im Stadtteil Wilten.", ok:true},
  {n:"Christkindlmarkt auf der Hungerburg", pid:19, w:{from:"2026-11-20", to:"2026-12-23"}, t:"13:00-19:00", s:"Markt hoch über der Stadt, mit der Hungerburgbahn in wenigen Minuten erreichbar. Am Wochenende schon ab 12 Uhr.", ok:true},
  {n:"Christkindlmarkt auf der Hungerburg", pid:19, w:{from:"2026-12-24", to:"2026-12-24"}, t:"12:00-15:00", s:"Am Heiligen Abend kurz geöffnet.", ok:true},
  {n:"Christkindlmarkt auf der Hungerburg", pid:19, w:{from:"2026-12-25", to:"2027-01-06"}, t:"13:00-18:00", s:"Nach Weihnachten bis Dreikönig, am Wochenende und an Feiertagen ab 12 Uhr, an Silvester 12 bis 17 Uhr.", ok:true},
  {n:"Kaiserweihnacht am Bergisel", pid:23, w:{from:"2026-12-13", to:"2026-12-13"}, t:"11:00-20:00", s:"Weihnachtsmarkt am Bergisel, nur an Wochenenden: freitags 14 bis 20 Uhr, samstags und sonntags 11 bis 20 Uhr.", ok:true},
  {n:"Kaiserweihnacht am Bergisel", pid:23, w:{from:"2026-12-18", to:"2026-12-18"}, t:"14:00-20:00", s:"Letztes Wochenende des Markts.", ok:true},
  {n:"Kaiserweihnacht am Bergisel", pid:23, w:{from:"2026-12-19", to:"2026-12-20"}, t:"11:00-20:00", s:"Letztes Wochenende des Markts, er endet am 20. Dezember.", ok:true},
  {n:"Bergsilvester", pid:1, w:{from:"2026-12-30", to:"2026-12-31"}, t:"17:00-24:00", s:"Lichtprojektionen in der Altstadt, am 30.12. Kindersilvester, am 31.12. Musik und DJs in der Altstadt und um Mitternacht Feuerwerk von der Nordkette.", ok:true},
  {n:"Vierschanzentournee am Bergisel", pid:23, w:{from:"2027-01-02", to:"2027-01-03"}, t:"", s:"Die 75. Vierschanzentournee macht Station am Bergisel, am 2. Januar erstmals mit einem Springen der Frauen. Genaue Zeiten und Karten auf vierschanzentournee.com.", ok:false}
];

// Linien-Skyline: Nordkette mit Zacken, Stadtturm mit Zwiebelhaube, Goldenes Dachl, Dom St. Jakob mit zwei Türmen und Kuppel, Hofkirchturm, Nordkette, Bergisel-Sprungschanze, Inn
SKY.ib = { name:"Innsbruck", c:["#7FD1C8","#F4D35E","#E8875A"], d:
  "M0 150 L0 92 L14 80 L24 86 L38 62 L48 70 L60 52 L70 62 L82 56 L92 72 L96 112 " +
  "L100 112 L100 64 L102 64 L102 58 Q100 52 106 46 Q112 52 110 58 L110 64 L112 64 L112 112 " +
  "L118 112 L118 92 L124 86 L130 92 L130 112 " +
  "L134 112 L134 80 L146 70 L158 80 L158 112 " +
  "L164 112 L164 72 L166 72 L166 62 Q169 56 172 62 L172 72 L176 72 Q188 46 200 72 L204 72 L204 62 Q207 56 210 62 L210 72 L212 72 L212 112 " +
  "L218 112 L218 74 L222 60 L226 74 L226 112 " +
  "L232 112 L232 100 L238 94 L244 100 L244 112 L250 112 " +
  "L254 84 L266 64 L276 72 L290 44 L300 56 L312 50 L322 66 L332 60 L338 80 L340 112 " +
  "L344 112 L346 62 Q356 52 368 60 Q372 64 366 66 L354 68 Q380 100 400 132 L400 150",
  x:"M106 46 L106 40 M104 70 L104 80 M108 70 L108 80 " +
    "M140 100 L140 88 L152 88 L152 100 M138 88 L146 82 L154 88 M143 92 L149 92 M143 96 L149 96 " +
    "M169 56 L169 50 M207 56 L207 50 M188 52 L188 44 M185 47 L191 47 M184 90 Q188 84 192 90 L192 112 M184 90 L184 112 " +
    "M222 60 L222 54 M121 98 L127 98 M237 104 L239 104 " +
    "M38 62 L44 74 M60 52 L64 66 M290 44 L294 58 M312 50 L316 62 " +
    "M0 124 Q20 120 40 124 Q60 128 80 124 Q100 120 120 124 M10 132 Q30 128 50 132 Q70 136 90 132" };

PREPARED.push({wp: "Innsbruck", c: () => IB, img: "linear-gradient(135deg,#1F4E5F,#3F8C8C 55%,#F2C66D)", tag: "Tirol, Österreich", info: () => `${IB.pois.length} Orte · Führungen zum Anhören · Geheimtipps`});

/* ---------- Innsbruck: Führer-Tipps (Format quelle/guides.js) ----------
   Stand 13.12.2026, recherchiert von Claude. Jede Auszeichnung gegen eine zweite Quelle geprüft.
   - Guide Michelin Österreich 2026: In Innsbruck selbst gibt es keinen Stern und kein Bib Gourmand, fünf Lokale sind als
     Empfehlung gelistet (guide.michelin.com, gegengeprüft mit lotsotravel.com/Tirol Werbung). Sterne gibt es im Umland
     (Hall, Mieming, Telfs, Neustift), siehe ib_umgebung.js.
   - Gault&Millau Österreich 2027 (Nov. 2026): Hauben und Punkte von gaultmillau.at, gegengeprüft mit top.tirol, meinbezirk.at
     und 1000thingsmagazine.com. Wo nur die Ausgabe 2026 abrufbar war, steht 2026.
   - Falstaff Restaurantguide 2026 (Punkte bis 100) und Falstaff Café-Guide (Liste der besten Cafés in Innsbruck).
   Slow Food: Für Innsbruck wurde keine offizielle Slow-Food-Liste für Lokale gefunden (anders als Genussführer in Bayern oder Osterie in Italien).
   Koordinaten aus OpenStreetMap (Workflow „Orte prüfen“, quelle/check-ib2.json). */
const MI_IB = slug => "https://guide.michelin.com/ch/de/tirol/sankt-nikolaus_3259180/restaurant/" + slug;
const GM_IB = slug => "https://www.gaultmillau.at/restaurant/" + slug;
const FA_IB = {
  r: "https://www.falstaff.com/en/listings/the-best-restaurants-in-innsbruck",
  inn: "https://www.falstaff.com/en/listings/the-best-of-falstaff-restaurant-inn-guide-2026-in-innsbruck",
  cafe: "https://www.falstaff.com/en/listings/the-best-cafes-in-innsbruck"
};
const ibM = slug => ({s:"mich", l:"Empfehlung", y:"2026", u:MI_IB(slug)});
const ibG = (h, p, slug, y) => ({s:"gm", l:`${h} ${h===1?"Haube":"Hauben"} · ${p} Punkte`, y:y||"2027", u:GM_IB(slug)});
const ibF = (p, u) => ({s:"fal", l:`${p} Punkte`, y:"2026", u:u||FA_IB.inn});
const ibC = () => ({s:"fal", l:"Café-Guide", y:"", u:FA_IB.cafe});
IB.guides = [
  /* ---- Spitzenküche und Haubenlokale ---- */
  {n:"Oniriq", lat:47.26470, lon:11.39061, a:"Bürgerstraße 13", kinds:["fein"],
   s:"Das beste Restaurant der Stadt: kreative Menüs aus regionalen Zutaten, Signature ist eine ausgehöhlte Zwiebel mit Heuschaum, Eigelb und Trüffel. Nur abends, reservieren.",
   g:[ibM("oniriq"), ibG(4,"18","oniriq"), ibF(95, FA_IB.r)]},
  {n:"Die Wilderin", lat:47.26790, lon:11.39277, al:["Wilderin"], a:"Seilergasse 5 (Altstadt)", kinds:["lokal","fein"],
   s:"Gemütliches Lokal in der Altstadt, das das ganze Tier verwertet: ehrliche, kräftige Küche mit Wild und Fleisch aus der Region. Gault&Millau Future Award Tirol 2027.",
   g:[ibG(2,"13,5","die-wilderin"), ibF(87)]},
  {n:"Das Schindler", lat:47.26550, lon:11.39470, al:["Schindler"], a:"Maria-Theresien-Straße 31", kinds:["fein","bar"],
   s:"Restaurant und Bar im ersten Stock über der Maria-Theresien-Straße, moderne österreichische Küche und große Champagner-Auswahl an der Bar.",
   g:[ibM("das-schindler"), ibG(2,"13","das-schindler"), ibF(86)]},
  {n:"Fischiff", lat:47.27778, lon:11.43500, a:"Josef-Wilberger-Straße 19 (Fruchthof)", kinds:["fein"],
   s:"Fischrestaurant im alten Fruchthof im Osten der Stadt, beim Stadtteil Arzl, mit Fisch aus Tiroler Gewässern und vom Meer.",
   g:[ibG(2,"13","fischiff"), ibF(85)]},
  {n:"Sitzwohl", lat:47.26610, lon:11.39666, al:["Sitzwohl in der Gilmschule"], a:"Stadtforum (Gilmschule)", kinds:["fein","bar"],
   s:"Restaurant in der ehemaligen Gilmschule, mit Weinbar im Erdgeschoss und Terrasse am Stadtforum. Sehr gute Weinauswahl.",
   g:[ibM("sitzwohl"), ibG(1,"12,5","sitzwohl-in-der-gilmschule"), ibF(88)]},
  {n:"Blum", lat:47.26553, lon:11.38258, a:"Fürstenweg 7", kinds:["fein"],
   s:"Junges Team, gemüselastige, kreative Gerichte zum Teilen. 2027 neu mit einer Haube bei Gault&Millau.",
   g:[ibG(1,"12","blum")]},
  {n:"Bistro Gourmand", lat:47.26123, lon:11.39343, al:["Bistro Gourmand de Thierry"], a:"Templstraße 4", kinds:["fein"],
   s:"Französisches Bistro mit klassischer Küche aus Frankreich, ein Stück Paris in Wilten.",
   g:[{s:"gm", l:"12,5 Punkte", y:"2026", u:GM_IB("bistro-gourmand")}, ibF(88)]},
  {n:"Lichtblick", lat:47.26558, lon:11.39308, al:["Restaurant Lichtblick"], a:"Maria-Theresien-Straße 18 (Rathausgalerien, 7. Stock)", kinds:["fein","bar"],
   s:"Im gläsernen Dach der Rathausgalerien, mit Blick über die Stadt auf die Nordkette. Daneben die Bar 360°.",
   g:[ibM("lichtblick"), ibF(88)]},
  {n:"Restaurant Café Arkadenhof", lat:47.26486, lon:11.39398, al:["Arkadenhof"], a:"Maria-Theresien-Straße 34", kinds:["fein","cafe"],
   s:"Restaurant und Café in einem Arkadenhof an der Maria-Theresien-Straße. Neu im Guide Michelin 2026.",
   g:[ibM("arkadenhof"), ibF(84)]},
  {n:"Burkia – Essen bei Freunden", lat:47.26110, lon:11.37143, al:["Burkia"], a:"Exlgasse 24 (Höttinger Au)", kinds:["fein","lokal"],
   s:"Kleines Lokal im Westen der Stadt, wo du wie bei Freunden isst, mit wechselndem Menü.",
   g:[ibF(88)]},
  {n:"Woodfire", lat:47.26906, lon:11.39713, a:"Universitätsstraße 5–7", kinds:["fein"],
   s:"Restaurant mit Küche über offenem Feuer, gegenüber der Jesuitenkirche.",
   g:[ibF(87)]},
  {n:"weitsicht im Hotel aDLERS", lat:47.26594, lon:11.40136, al:["weitsicht","aDLERS"], a:"Brunecker Straße 1", kinds:["fein","bar"],
   s:"Restaurant im 12. Stock eines Hotelturms beim Bahnhof, mit Panoramablick. Die Bar darüber ist ein Platz für den Sonnenuntergang.",
   g:[ibF(87)]},
  /* ---- Wirtshäuser und Bistros ---- */
  {n:"Sailer", lat:47.26346, lon:11.39797, al:["Hotel Sailer"], a:"Adamgasse 8", kinds:["lokal"],
   s:"Traditionsrestaurant beim Bahnhof mit Tiroler Stuben und österreichischen Klassikern.",
   g:[ibF(85)]},
  {n:"Paninothek", lat:47.26491, lon:11.39820, a:"Bozner Platz 4", kinds:["lokal","snack"],
   s:"Italienisches Bistro mit Panini, Antipasti und Wein, beliebt für ein schnelles Mittagessen.",
   g:[ibF(85)]},
  {n:"Leipziger Hof – Defreggerstube", lat:47.26481, lon:11.40822, al:["Defreggerstube","Leipziger Hof"], a:"Defreggerstraße 13", kinds:["lokal"],
   s:"Historische Tiroler Stube aus Zirbenholz in einem Hotel in Pradl, mit Tiroler Küche.",
   g:[ibF(85)]},
  {n:"Restaurant 1809", lat:47.24980, lon:11.40100, al:["1809"], a:"Bergisel 2 (Tirol Panorama)", kinds:["lokal"],
   s:"Restaurant im Tirol Panorama am Bergisel, mit Terrasse und Blick über die Stadt.",
   g:[ibF(84)]},
  {n:"Bergisel Sky", lat:47.24720, lon:11.39977, a:"Bergiselweg 3 (Sprungschanze)", kinds:["cafe"],
   s:"Café und Restaurant oben im Turm der Sprungschanze, mit Rundumblick.",
   g:[ibF(83)]},
  {n:"Le Murge", lat:47.25954, lon:11.39687, a:"Leopoldstraße 27 (Wilten)", kinds:["lokal"],
   s:"Italienisches Restaurant mit apulischer Küche in Wilten.",
   g:[ibF(83)]},
  {n:"Il Convento", lat:47.26792, lon:11.39487, a:"Burggraben 29", kinds:["lokal","fein"],
   s:"Italienisches Restaurant am Rand der Altstadt, in Gewölben des alten Franziskanerklosters.",
   g:[ibF(82)]},
  /* ---- Cafés (Falstaff Café-Guide Innsbruck) ---- */
  {n:"haepinest", lat:47.27108, lon:11.39191, a:"Innstraße 2", kinds:["cafe"],
   s:"Café am Anfang der Innstraße, regional, fair und mit veganen Kuchen.", g:[ibC()]},
  {n:"Brennpunkt", lat:47.27052, lon:11.40382, al:["Brennpunkt Kaffeerösterei"], a:"Viaduktbogen 46–48", kinds:["cafe"],
   s:"Kaffeerösterei und Café in einem Bogen des Bahnviadukts.", g:[ibC()]},
  {n:"Café Central", lat:47.26588, lon:11.39653, a:"Gilmstraße 5", kinds:["cafe"],
   s:"Klassisches Wiener Kaffeehaus mit Zeitungen und Marmortischen.", g:[ibC()]},
  {n:"Munding", lat:47.26721, lon:11.39263, al:["Konditorei Munding","Café Munding"], a:"Kiebachgasse 16 (Altstadt)", kinds:["cafe"],
   s:"Eine der ältesten Konditoreien Tirols, berühmt für die Innsbrucker Torte.", g:[ibC()]},
  {n:"Café Momo", lat:47.26721, lon:11.39503, al:["Momo"], a:"Museumstraße 4 (Wagner'sche Buchhandlung)", kinds:["cafe"],
   s:"Café in einer Buchhandlung, vegetarisch und teils vegan, mit sonniger Terrasse.", g:[ibC()]},
  {n:"coffeekult", lat:47.25663, lon:11.39589, a:"Tschamlerstraße 10", kinds:["cafe"],
   s:"Kleine Kaffeebar für Spezialitätenkaffee.", g:[ibC()]}
];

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

/* ---------- Innsbruck: Umgebung (Tab „Umgebung“, Format quelle/umgebung.js) ----------
   Stand 13.12.2026, recherchiert von Claude mit dem festen Quellen-Mix (Tirol Werbung, Innsbruck Tourismus, Tourismusverbände
   Silberregion Karwendel, Achensee, Seefeld, Stubai, Ötztal, Kufstein, Brixen, Betreiber von Bahnen, Burgen und Museen, Wikipedia).
   Fahrzeiten sind ca.-Werte ab der Altstadt, die Knöpfe öffnen Google Maps live. Weingüter gibt es in Nordtirol kaum, darum
   Tiroler Brauereien plus drei ausgezeichnete Weingüter im Eisacktal (Südtirol, gut 1 Std. über den Brenner).
   Auszeichnungen: Gambero Rosso Tre Bicchieri 2026/2027, Vinum und Henris 2026 (wie bei Bozen), Beer Alps Competition 2026.
   Koordinaten aus OpenStreetMap (Workflow „Orte prüfen“, quelle/check-ib.json, check-ib2.json). */
if (typeof WSRC !== "undefined"){
  if (!WSRC.bac) WSRC.bac = {n:"Beer Alps Competition", c:"#2E6B8A", d:"Internationaler Bierwettbewerb im Alpenraum (Tirol), Platzierungen je Kategorie"};
  ["bac"].forEach(k => { if (!WORDER.includes(k)) WORDER.push(k); });
}
const IBU = {
  gr26: "https://www.gamberorossointernational.com/?p=546546",
  gr27: "https://www.gourmetsuedtirol.com/vini-d-italia-tre-bicchieri-suedtirol-gambero-rosso-2027/",
  gr27b: "https://vinodabere.it/gambero-rosso-i-tre-bicchieri-2027-dellalto-adige/",
  vin: "https://www.suedtirolwein.com/uploads/files/de_auszeichnungen-weinfuhrer-int._vinum-weinguide-2026.pdf",
  hen: "https://www.suedtirolwein.com/uploads/files/de_auszeichnungen-weinfuhrer-int._henris-2026.pdf",
  bac: "https://www.starkenberger.at/news-2175.html"
};
const IBS = {
  tw: ["Tirol Werbung", "https://www.tirol.at/"],
  ib: ["Innsbruck Tourismus", "https://www.innsbruck.info/"],
  vvt: ["Verkehrsverbund Tirol (VVT)", "https://www.vvt.at/"],
  st: ["Südtirol Marketing", "https://www.suedtirol.info/de/"]
};
const IB_WINE = "Weinprobe und Hofverkauf meist nach Anmeldung. Öffnungszeiten vorher auf der Seite des Weinguts prüfen.";
const IB_BEER = "Im Bräustüberl oder Brauereiladen probierst du die Biere frisch. Führungen gibt es meist nur zu festen Terminen oder nach Anmeldung.";
const IB_DRIVE = "Wenn du Wein oder Bier probierst, fahr nicht selbst. Mit Zug und Bus bist du entspannter unterwegs.";

IB.around = { max: 90,
 wl: {n:"Weingüter & Brauereien", sub:"🍷🍺 Weingüter und Brauereien", rated:"🍷 Nur mit Auszeichnung", sum:"nur ausgezeichnete Weingüter und Brauereien", lbl:"Auszeichnungen"},
 ptNote: "In Tirol fährst du mit Tickets des Verkehrsverbunds Tirol (VVT), etwa der Tageskarte. Mit der Innsbruck Card sind Bus und Tram in der Stadt frei. Nach Südtirol fahren Züge über den Brenner, ab Brenner gilt der Südtiroler Tarif. Bergbahnen, Schiffe und Eintritte kosten extra.",
 trips: [
/* ---- Städtchen im Inntal ---- */
{k:"hall", n:"Hall in Tirol", c:["dorf","burg"], lat:47.28171, lon:11.50770, km:10, d:2, rain:1, q:"Oberer Stadtplatz, Hall in Tirol",
 pt:{min:20, how:[["🚆","S-Bahn ab Innsbruck Hbf nach Hall in Tirol, ca. 8 Min."],["🚶","Vom Bahnhof ca. 10 Min. in die Altstadt"]]},
 car:{min:20, park:"Parkgaragen am Rand der Altstadt, die Altstadt selbst ist Fußgängerzone."},
 x:`Hall liegt nur zehn Kilometer östlich von Innsbruck und hat die größte erhaltene mittelalterliche Altstadt Nordtirols. Reich wurde die Stadt durch Salz aus dem Halltal und durch die Münze: In der Burg Hasegg wurden ab 1486 große Silbermünzen geprägt, die Vorläufer des Talers. Heute bummelst du durch stille Gassen mit Laubengängen und Kirchen.`,
 l:`Hall war im Mittelalter wichtiger als Innsbruck. Seit dem 13. Jahrhundert wurde im Halltal nördlich der Stadt Salz abgebaut und hier in der Saline gesotten. Am Inn begann die Schifffahrt nach Osten: Auf Flößen und Schiffen fuhren Salz und Waren bis nach Wien.

1477 holte Erzherzog Sigmund die Münzstätte von Meran nach Hall. 1486 wurde hier der Guldiner geprägt, eine große Silbermünze aus dem Silber der Schwazer Bergwerke. Sie wurde zum Vorbild für den Taler, und vom Taler kommt das Wort Dollar. In der Burg Hasegg mit dem Münzerturm zeigt das Museum Münze Hall, wie Münzen früher geprägt wurden. Vom Turm hast du einen weiten Blick über das Inntal.

Die Altstadt ist die größte erhaltene in Nordtirol. Am Oberen Stadtplatz stehen das Rathaus und die gotische Pfarrkirche St. Nikolaus. Rundherum liegen enge Gassen mit Bürgerhäusern, Erkern und Innenhöfen, und kaum Touristengruppen. Im Advent gibt es einen kleinen Christkindlmarkt mit Musik.`,
 vor:["Oberer Stadtplatz mit Rathaus und Pfarrkirche St. Nikolaus","Burg Hasegg mit Münzerturm und Museum Münze Hall","Gassen rund um die Salvatorgasse und den Unteren Stadtplatz"],
 src:[["Hall-Wattens Tourismus","https://www.hall-wattens.at/"],["Wikipedia: Hall in Tirol","https://de.wikipedia.org/wiki/Hall_in_Tirol"],["Wikipedia: Burg Hasegg","https://de.wikipedia.org/wiki/Burg_Hasegg"]]},

{k:"swarovski", n:"Swarovski Kristallwelten", c:["natur"], lat:47.29471, lon:11.60116, km:18, d:2, rain:1, q:"Swarovski Kristallwelten, Wattens",
 pt:{min:35, how:[["🚌","Shuttlebus der Kristallwelten ab Innsbruck (Hbf, Altstadt), ca. 30 Min."],["🚆","Oder S-Bahn nach Fritzens-Wattens, dann Bus, zusammen ca. 40 Min."]]},
 car:{min:25, park:"Großer Parkplatz an den Kristallwelten."},
 x:`André Heller schuf die Kristallwelten 1995 zum 100. Geburtstag der Firma Swarovski. Ein Riese aus Gras speit Wasser, und in seinem Inneren liegen Wunderkammern, in denen Künstler mit Kristall spielen. Draußen schwebt eine Wolke aus rund 800.000 Kristallen über einem schwarzen Spiegelbecken.`,
 l:`Swarovski ist ein Familienunternehmen, das seit 1895 in Wattens Kristall schleift. Zum 100. Jubiläum ließ die Firma vom Wiener Künstler André Heller eine Erlebniswelt bauen. Von außen siehst du nur einen grünen Hügel mit einem Gesicht: den Riesen, aus dessen Mund ein Wasserfall fließt.

Im Inneren gehst du durch Wunderkammern, angelegt wie die Kunstkammern der Fürsten im 16. Jahrhundert. Künstler wie Brian Eno, Salvador Dalí und Andy Warhol haben Räume oder Werke gestaltet. Im Kristalldom stehst du in einer Kuppel aus Spiegeln und fühlst dich wie in einem riesigen Kristall.

Seit der Erweiterung 2015 ist der Garten viel größer. Über einem schwarzen Wasserbecken schwebt die Kristallwolke aus rund 800.000 handgesetzten Kristallen. Dazu gibt es ein Karussell, einen Spielturm für Kinder und ein Labyrinth in Form einer Hand. Im Advent leuchtet der Garten besonders schön.`,
 vor:["Der Riese mit Wasserfall am Eingang","Wunderkammern und Kristalldom","Kristallwolke im Garten"],
 src:[["Swarovski Kristallwelten","https://kristallwelten.swarovski.com/"],["Wikipedia: Swarovski Kristallwelten","https://de.wikipedia.org/wiki/Swarovski_Kristallwelten"],IBS.tw]},

{k:"schwaz", n:"Silberbergwerk Schwaz", c:["natur"], lat:47.35360, lon:11.72645, km:30, d:2, rain:1, q:"Silberbergwerk Schwaz",
 pt:{min:45, how:[["🚆","S-Bahn oder Regionalzug nach Schwaz, ca. 20 bis 25 Min."],["🚶","Vom Bahnhof ca. 20 Min. zu Fuß oder mit dem Bus zum Bergwerk"]]},
 car:{min:30, park:"Parkplatz am Silberbergwerk."},
 x:`Im 15. und 16. Jahrhundert war Schwaz eines der größten Bergbauzentren Europas. Das Silber aus diesem Berg machte Kaiser Maximilian und die Fugger reich. Mit einer kleinen Grubenbahn fährst du tief in den Stollen und erlebst, wie die Knappen hier arbeiteten. Drinnen ist es das ganze Jahr kühl, also eine Jacke mitnehmen.`,
 l:`Um 1500 war Schwaz nach Wien die größte Stadt im Gebiet des heutigen Österreich. Tausende Bergknappen arbeiteten in den Stollen am Falkenstein und holten Silber und Kupfer aus dem Berg. Ein großer Teil des Silbers in Europa kam damals aus Schwaz.

Kaiser Maximilian I. finanzierte mit diesem Silber seine Politik und seine Kriege. Weil er dauernd Geld brauchte, lieh er bei der Augsburger Kaufmannsfamilie Fugger, und die bekam als Sicherheit Anteile am Schwazer Silber. So wurde Jakob Fugger einer der reichsten Männer der Geschichte.

Bei der Führung setzt du einen Helm auf, ziehst einen Schutzmantel an und fährst mit der Grubenbahn fast einen Kilometer in den Berg hinein. Unten zeigen Stationen, wie die Knappen mit Hammer und Meißel arbeiteten, wie das Wasser aus dem Berg gepumpt wurde und wie gefährlich das Leben unter Tage war. In Schwaz selbst lohnt die große gotische Pfarrkirche einen Blick, eine der größten Hallenkirchen Tirols.`,
 vor:["Grubenbahn in den Stollen","Pfarrkirche Maria Himmelfahrt in Schwaz","Kombinierbar mit Schloss Tratzberg"],
 src:[["Silberbergwerk Schwaz","https://www.silberbergwerk.at/"],["Wikipedia: Schwazer Silberbergwerk","https://de.wikipedia.org/wiki/Schwazer_Silberbergwerk"],["Silberregion Karwendel","https://www.silberregion-karwendel.com/"]]},

{k:"tratzberg", n:"Schloss Tratzberg", c:["burg"], lat:47.38470, lon:11.74310, km:35, d:2, rain:1, m:[4,5,6,7,8,9,10], q:"Schloss Tratzberg, Stans",
 pt:{min:55, how:[["🚆","Zug nach Jenbach oder Stans, ca. 20 bis 25 Min."],["🚶","Zu Fuß oder mit der Schlossbahn hinauf, ca. 20 bis 30 Min."]]},
 car:{min:35, park:"Parkplatz unten am Schlossweg, dann Fußweg oder Schlossbahn."},
 sn:"Geöffnet etwa von April bis Anfang November, nur mit Führung.",
 x:`Das Renaissanceschloss über dem Inntal sieht innen aus, als hätten die Besitzer gerade erst den Raum verlassen. Berühmt ist der Habsburgersaal mit einem riesigen Stammbaum: 148 Figuren der Familie Kaiser Maximilians auf 46 Metern Wand. Im Schlosswirt isst du heute auf Haubenniveau.`,
 src:[["Schloss Tratzberg","https://www.schloss-tratzberg.at/"],["Wikipedia: Schloss Tratzberg","https://de.wikipedia.org/wiki/Schloss_Tratzberg"],IBS.tw]},

{k:"rattenberg", n:"Rattenberg", c:["dorf"], lat:47.43989, lon:11.89411, km:45, d:2, rain:1, q:"Rattenberg, Tirol",
 pt:{min:45, how:[["🚆","Zug nach Rattenberg-Kramsach, ca. 35 Min."],["🚶","Vom Bahnhof ca. 5 Min. in die Altstadt"]]},
 car:{min:40, park:"Parkplätze am Ortsrand, die Stadt ist autofrei."},
 x:`Rattenberg ist mit rund 400 Einwohnern die kleinste Stadt Österreichs. Die mittelalterlichen Häuser drängen sich zwischen Inn und Burgberg, und in vielen Werkstätten wird Glas geblasen und geschliffen. Im Advent leuchtet das Städtchen nur im Kerzenlicht.`,
 l:`Rattenberg liegt eng zwischen dem Inn und einem steilen Felsen, auf dem die Ruine der Burg steht. Weil der Platz so knapp ist, konnte die Stadt nie wachsen. Mit rund 400 Einwohnern ist sie die kleinste Stadt Österreichs.

Im Mittelalter war Rattenberg reich, durch Bergbau und den Handel auf dem Inn. Bis 1504 gehörte es zu Bayern, dann holte Kaiser Maximilian es zu Tirol. Aus dieser Zeit stammen die Häuser mit ihren typischen Grabendächern, bei denen die Dachrinnen hinter einer geraden Mauer verschwinden. Weil der Burgberg im Winter die Sonne verdeckt, liegt die Stadt monatelang im Schatten.

Heute ist Rattenberg eine Glasstadt. In der Hauptstraße reihen sich Glasbläser, Glasschleifer und Läden. Bei manchen schaust du zu, wie aus einem glühenden Tropfen eine Vase wird. Im Advent findet der Rattenberger Advent statt: Dann gibt es kein elektrisches Licht, nur Kerzen und Fackeln.`,
 vor:["Glasbläsereien in der Hauptstraße","Aufstieg zur Burgruine mit Blick über das Inntal","Augustinermuseum im alten Kloster"],
 src:[["Alpbachtal Tourismus: Rattenberg","https://www.alpbachtal.at/de/rattenberg"],["Wikipedia: Rattenberg (Tirol)","https://de.wikipedia.org/wiki/Rattenberg_(Tirol)"],IBS.tw]},

{k:"kufstein", n:"Kufstein und Festung", c:["burg","dorf"], lat:47.58101, lon:12.16887, km:75, d:3, rain:1, q:"Festung Kufstein",
 pt:{min:55, how:[["🚆","Railjet oder Regionalzug nach Kufstein, ca. 40 bis 55 Min."],["🚶","Vom Bahnhof über die Innbrücke ca. 10 Min., dann Panoramabahn zur Festung"]]},
 car:{min:60, park:"Parkgaragen in der Stadt, etwa an der Festung."},
 x:`Hoch über dem Inn thront die Festung Kufstein, eine der mächtigsten Burgen Tirols. Jeden Mittag um zwölf spielt hier die Heldenorgel, die größte Freiorgel der Welt, und ihr Klang ist kilometerweit zu hören. Unten lockt die kleine Römerhofgasse mit Weinstuben.`,
 l:`Kufstein liegt an der Grenze zu Bayern, und darum war die Festung lange heiß umkämpft. Bayern und Tirol stritten jahrhundertelang um diesen Felsen. 1504 belagerte Kaiser Maximilian die Festung mit schweren Kanonen, eroberte sie und ließ danach den mächtigen Kaiserturm bauen. Später diente die Festung als gefürchtetes Staatsgefängnis.

Heute fährst du mit der Panoramabahn hinauf und gehst durch Höfe, Wehrgänge und Museen. Vom Kaiserturm schaust du über das Inntal bis zum Wilden Kaiser.

Im Bürgerturm steht die Heldenorgel. Sie wurde 1931 eingeweiht, zur Erinnerung an die Gefallenen des Ersten Weltkriegs. Täglich um 12 Uhr, im Sommer auch am Abend, wird sie gespielt. Die Pfeifen sind nach außen gerichtet, darum hörst du sie in der ganzen Stadt. Am besten setzt du dich unten in den Stadtpark und lauschst.

In der Altstadt lohnt die Römerhofgasse, eine enge, malerische Gasse mit Weinstuben. Und Kufstein ist die Stadt des Lieds „Kufsteinlied“, das hier jeder kennt.`,
 vor:["Panoramabahn zur Festung","Heldenorgel täglich um 12 Uhr","Römerhofgasse mit Weinstuben"],
 src:[["Festung Kufstein","https://www.festung.kufstein.at/"],["Wikipedia: Festung Kufstein","https://de.wikipedia.org/wiki/Festung_Kufstein"],["Kufsteinerland Tourismus","https://www.kufstein.com/"]]},

/* ---- Achensee und Karwendel ---- */
{k:"achensee", n:"Achensee", c:["see","bahn"], lat:47.44007, lon:11.69901, km:50, d:3, q:"Pertisau, Achensee",
 pt:{min:75, how:[["🚆","Zug nach Jenbach, ca. 20 Min."],["🚌","Bus 8330 nach Pertisau oder Maurach, ca. 30 bis 40 Min. Im Sommer alternativ mit der Achenseebahn."]]},
 car:{min:50, park:"Parkplätze in Pertisau und Maurach."},
 sn:"Die Schiffe fahren im Sommer häufig, im Winter seltener. Die Dampf-Zahnradbahn Achenseebahn fährt von etwa Mai bis Oktober, im Advent nur an einzelnen Tagen.",
 x:`Der Achensee ist der größte See Tirols, türkisgrün zwischen Karwendel und Rofan. Die Einheimischen nennen ihn das Tiroler Meer. Fahr mit dem Schiff über den See, wandere am Ufer oder nimm im Sommer die alte Dampf-Zahnradbahn ab Jenbach, eine der ältesten der Welt.`,
 l:`Der Achensee liegt auf über 900 Metern, eingerahmt von steilen Bergen. Er ist rund neun Kilometer lang und bis zu 133 Meter tief. Das Wasser ist so klar, dass du weit hinunter sehen kannst, aber auch im Sommer frisch.

Die Achenseebahn fährt seit 1889 von Jenbach im Inntal hinauf zum See. Sie ist eine Dampf-Zahnradbahn, die älteste noch mit Dampf betriebene ihrer Art. Die kleine Lok schiebt die Wagen steil bergauf, dann geht es gemütlich weiter bis zur Seespitz, wo die Schiffe warten.

Mit dem Schiff fährst du von Seespitz über Pertisau bis nach Achenkirch. Pertisau ist der Ausgangspunkt ins Karwendel: Ein Weg führt in die Gramai Alm, ein anderer mit der Karwendel-Bergbahn hinauf. Auf der anderen Seite liegt Maurach, von dort fährt die Rofanseilbahn. Am Ufer zwischen Pertisau und Gaisalm gibt es einen schönen Uferweg, im Sommer fährt das Schiff wieder zurück.`,
 vor:["Schifffahrt von Seespitz nach Achenkirch","Uferweg von Pertisau zur Gaisalm","Gramai Alm im Karwendel"],
 src:[["Achensee Tourismus","https://www.achensee.com/"],["Wikipedia: Achensee","https://de.wikipedia.org/wiki/Achensee"],["Achenseebahn","https://www.achenseebahn.at/"]]},

{k:"wolfsklamm", n:"Wolfsklamm und St. Georgenberg", c:["natur","kloster"], lat:47.37279, lon:11.71028, km:32, d:2, m:[5,6,7,8,9,10], q:"Wolfsklamm, Stans",
 pt:{min:50, how:[["🚆","Zug nach Stans bei Schwaz, ca. 25 Min."],["🚶","Vom Bahnhof ca. 15 Min. zum Klammeingang"]]},
 car:{min:35, park:"Parkplatz am Klammeingang in Stans."},
 sn:"Die Klamm ist nur etwa von Mai bis Oktober geöffnet. Über 350 Stufen, feste Schuhe nötig.",
 x:`Durch eine wilde Schlucht steigst du über Stege und Treppen an tosenden Wasserfällen vorbei hinauf. Am Ende wartet St. Georgenberg, eine Wallfahrtskirche, die auf einem Felsen klebt, und eine hohe Holzbrücke. Einer der schönsten Wege Tirols, etwa eine Stunde bergauf.`,
 src:[["Silberregion Karwendel: Wolfsklamm","https://www.silberregion-karwendel.com/"],["Wikipedia: Wolfsklamm","https://de.wikipedia.org/wiki/Wolfsklamm"],IBS.tw]},

/* ---- Hausberge und Mittelgebirge ---- */
{k:"patscherkofel", n:"Patscherkofel", c:["bahn","alm"], lat:47.22207, lon:11.42675, km:8, d:2, q:"Patscherkofelbahn Talstation, Igls",
 pt:{min:35, how:[["🚋","Tram 6 oder Bus J nach Igls, ca. 25 bis 30 Min."],["🚡","Patscherkofelbahn auf rund 1950 Meter, ca. 9 Min."]]},
 car:{min:20, park:"Parkplatz an der Talstation in Igls."},
 sn:"Ganzjährig, mit kurzen Revisionspausen im Frühjahr und Herbst. Im Winter Skigebiet.",
 x:`Der Patscherkofel ist der Hausberg im Süden. Eine moderne Seilbahn bringt dich aus Igls auf fast 2000 Meter, und oben schaust du hinüber auf die Nordkette und ins Wipptal. Hier fanden 1964 und 1976 die olympischen Abfahrtsrennen statt. Der Zirbenweg führt fast eben durch alten Zirbenwald zum Tulfeinjoch.`,
 vor:["Zirbenweg zum Tulfeinjoch, ca. 2 Std.","Alpengarten an der Bergstation","Tram 6 durch den Wald nach Igls"],
 src:[["Patscherkofelbahn","https://www.patscherkofelbahn.at/"],["Wikipedia: Patscherkofel","https://de.wikipedia.org/wiki/Patscherkofel"],IBS.ib]},

{k:"lanser", n:"Lanser See und Igls", c:["see","alm"], lat:47.23860, lon:11.41930, km:7, d:1, q:"Lanser See",
 pt:{min:30, how:[["🚋","Tram 6 bis Lanser See, ca. 25 Min. Die Fahrt durch den Wald ist schon ein Ausflug."]]},
 car:{min:15, park:"Kleiner Parkplatz am See, oft voll."},
 x:`Ein kleiner Moorsee im Wald über der Stadt, im Sommer zum Baden, im Winter manchmal zum Eislaufen. Schon die Fahrt mit der Tram 6, der Mittelgebirgsbahn, ist ein Erlebnis: Sie fährt durch den Wald hinauf nach Igls. Rundherum gibt es Spazierwege und Gasthäuser.`,
 src:[["Wikipedia: Lanser See","https://de.wikipedia.org/wiki/Lanser_See"],IBS.ib,IBS.vvt]},

{k:"natters", n:"Natterer See", c:["see"], lat:47.23768, lon:11.34144, km:7, d:1, q:"Natterer See",
 pt:{min:30, how:[["🚌","Bus ab Innsbruck nach Natters, ca. 20 Min."],["🚶","Vom Dorf ca. 15 Min. zum See"]]},
 car:{min:15, park:"Parkplatz am See."},
 x:`Der Natterer See liegt auf einer Wiese über dem Inntal, umgeben von Wald und mit Blick auf die Nordkette. Im Sommer ist er ein beliebter Badesee, sonst ein Ziel für einen Spaziergang. Von hier führen Wege nach Mutters und hinauf zur Mutterer Alm.`,
 src:[["Wikipedia: Natterer See","https://de.wikipedia.org/wiki/Natterer_See"],IBS.ib,IBS.tw]},

{k:"halltal", n:"Halltal und Absam", c:["alm","kloster"], lat:47.32823, lon:11.49741, km:15, d:2, q:"Halltal, Absam",
 pt:{min:45, how:[["🚌","Bus nach Absam, ca. 25 Min."],["🚶","Zu Fuß ins Halltal, zur Knappenkapelle ca. 1 Std. bergauf"]]},
 car:{min:25, park:"Parkplatz am Eingang des Halltals."},
 sn:"Die Straße ins Halltal ist im Winter für Autos gesperrt.",
 x:`Ein stilles Tal im Karwendel, in dem jahrhundertelang Salz abgebaut wurde. Du wanderst an alten Stollen und den Herrenhäusern der Knappen vorbei. Unten in Absam steht die Basilika, ein bekannter Wallfahrtsort. Hier lebte auch Jakob Stainer, einer der besten Geigenbauer Europas.`,
 src:[["Wikipedia: Halltal","https://de.wikipedia.org/wiki/Halltal"],["Hall-Wattens Tourismus","https://www.hall-wattens.at/"],IBS.tw]},

/* ---- Seefeld, Leutasch, Mittenwald ---- */
{k:"seefeld", n:"Seefeld und Wildsee", c:["dorf","see","alm"], lat:47.32892, lon:11.18672, km:25, d:2, q:"Seefeld in Tirol",
 pt:{min:45, how:[["🚆","Karwendelbahn (S5) nach Seefeld, ca. 35 bis 40 Min."],["🚶","Vom Bahnhof direkt ins Zentrum"]]},
 car:{min:30, park:"Parkgaragen im Ort."},
 x:`Seefeld liegt auf einem Hochplateau auf 1200 Metern. Schon die Fahrt mit der Karwendelbahn über Brücken und durch Tunnel hoch über dem Inntal ist ein Erlebnis. Oben spazierst du um den Wildsee, zum kleinen Seekirchl oder zur Wildmoosalm. Im Winter ist Seefeld ein Zentrum für Langläufer.`,
 l:`Die Karwendelbahn wurde 1912 eröffnet und gilt als eine der schönsten Bahnstrecken der Alpen. Von Innsbruck schraubt sie sich am Hang der Nordkette entlang hinauf, über Viadukte und durch Tunnel, mit Blicken tief ins Inntal. Hinter Seefeld fährt sie weiter nach Mittenwald und Garmisch.

Seefeld ist ein eleganter Ferienort auf einem Hochplateau, umgeben von Wiesen und Wäldern. Im Zentrum steht die gotische Pfarrkirche St. Oswald. Sie war im Mittelalter Ziel einer Wallfahrt, wegen eines Hostienwunders, das sich hier zugetragen haben soll.

Ein schöner Spaziergang führt um den Wildsee am Ortsrand. Auf einer kleinen Anhöhe steht das Seekirchl, eine runde Barockkapelle, eines der beliebtesten Fotomotive Tirols. Wer länger gehen will, wandert in einer guten Stunde zur Wildmoosalm mit ihren Seen, die manchmal ganz verschwinden und dann wieder auftauchen. Im Winter gibt es hier Hunderte Kilometer Langlaufloipen, 2019 fand die Nordische Ski-WM in Seefeld statt.`,
 vor:["Runde um den Wildsee","Seekirchl am Ortsrand","Wanderung zur Wildmoosalm"],
 src:[["Olympiaregion Seefeld","https://www.seefeld.com/"],["Wikipedia: Seefeld in Tirol","https://de.wikipedia.org/wiki/Seefeld_in_Tirol"],IBS.tw]},

{k:"leutasch", n:"Leutascher Geisterklamm", c:["natur"], lat:47.42571, lon:11.24972, km:40, d:2, m:[5,6,7,8,9,10], q:"Leutascher Geisterklamm",
 pt:{min:75, how:[["🚆","Karwendelbahn nach Mittenwald, ca. 55 Min."],["🚶","Vom Bahnhof Mittenwald ca. 20 Min. zum Klammeingang"]]},
 car:{min:45, park:"Parkplatz in Leutasch-Klamm oder in Mittenwald."},
 sn:"Nur etwa von Mai bis Oktober begehbar.",
 x:`Eine Schlucht an der Grenze zu Bayern, durch die Stege und Hängebrücken führen. Auf dem Geisterweg erzählen Schilder von einem Klammgeist, der hier wohnen soll, ideal mit Kindern. Ein Wasserfall und eine Panoramabrücke hoch über der Schlucht sind die Höhepunkte.`,
 src:[["Olympiaregion Seefeld: Leutascher Geisterklamm","https://www.seefeld.com/"],["Wikipedia: Leutaschklamm","https://de.wikipedia.org/wiki/Leutaschklamm"],IBS.tw]},

{k:"mittenwald", n:"Mittenwald", c:["dorf"], lat:47.44178, lon:11.26143, km:40, d:2, rain:1, q:"Mittenwald",
 pt:{min:60, how:[["🚆","Karwendelbahn über Seefeld nach Mittenwald, ca. 55 Min."]]},
 car:{min:45, park:"Parkplätze am Ortsrand."},
 x:`Gleich hinter der Grenze in Bayern liegt Mittenwald, berühmt für seine bemalten Häuser mit Lüftlmalerei und für den Geigenbau. Im Geigenbaumuseum erfährst du, wie hier seit über 300 Jahren Instrumente entstehen. Über dem Ort ragt die Karwendelspitze auf.`,
 src:[["Alpenwelt Karwendel","https://www.alpenwelt-karwendel.de/"],["Wikipedia: Mittenwald","https://de.wikipedia.org/wiki/Mittenwald"],IBS.tw]},

/* ---- Stubaital ---- */
{k:"stubai", n:"Stubaier Gletscher", c:["bahn","alm"], lat:47.01180, lon:11.15619, km:45, d:3, q:"Stubaier Gletscher Talstation Mutterberg",
 pt:{min:80, how:[["🚌","Bus 590 ab Innsbruck Hbf durchs Stubaital bis Mutterberg, ca. 1 Std. 20 Min."],["🚡","Gondeln bis zum Top of Tyrol, ca. 30 Min."]]},
 car:{min:55, park:"Großer Parkplatz an der Talstation Mutterberg."},
 sn:"Fast das ganze Jahr Betrieb, von Herbst bis Frühsommer mit Skigebiet. Oben ist es auch im Sommer kalt.",
 x:`Am Ende des Stubaitals bringen dich Gondeln mitten in die Gletscherwelt. Die Plattform Top of Tyrol ragt auf über 3200 Metern über den Fels, mit Blick auf Gipfel bis nach Italien. In der Eisgrotte gehst du durch einen Gang im Gletscher.`,
 l:`Das Stubaital zweigt südlich von Innsbruck ab und zieht sich über 30 Kilometer bis zu den Gletschern. Ganz hinten, an der Talstation Mutterberg, beginnt das größte Gletscherskigebiet Österreichs.

Mit mehreren Gondelbahnen schwebst du hinauf, über Felsen, Moränen und schließlich über das Eis. Von der Bergstation Schaufeljoch gehst du ein paar Minuten über einen Steg zur Aussichtsplattform Top of Tyrol auf über 3200 Metern. Bei klarer Sicht siehst du über hundert Dreitausender, bis zu den Dolomiten.

In der Eisgrotte gehst du durch einen Tunnel in den Gletscher hinein, das Eis schimmert blau. Im Sommer sieht man hier aber auch, wie schnell der Gletscher schmilzt. Auf dem Rückweg lohnt ein Halt beim Grawa-Wasserfall, dem breitesten Wasserfall der Ostalpen.`,
 vor:["Aussichtsplattform Top of Tyrol","Eisgrotte im Gletscher","Grawa-Wasserfall auf dem Rückweg"],
 src:[["Stubaier Gletscher","https://www.stubaier-gletscher.com/"],["Wikipedia: Stubaier Gletscher","https://de.wikipedia.org/wiki/Stubaier_Gletscher"],["Tourismusverband Stubai Tirol","https://www.stubai.at/"]]},

{k:"grawa", n:"Grawa-Wasserfall", c:["natur","alm"], lat:47.01203, lon:11.19023, km:40, d:2, q:"Grawa Wasserfall, Neustift im Stubaital",
 pt:{min:65, how:[["🚌","Bus 590 ab Innsbruck Hbf bis Grawa Alm, ca. 1 Std."]]},
 car:{min:50, park:"Parkplatz an der Grawa Alm."},
 x:`Der Grawa-Wasserfall ist der breiteste Wasserfall der Ostalpen. Auf einem Weg mit Aussichtsplattformen gehst du am rauschenden Wasser entlang, unten steht eine Alm zum Einkehren. Der Wasserfallweg führt weiter hinauf, Liegen laden zum Ausruhen im Sprühnebel ein.`,
 src:[["Tourismusverband Stubai Tirol","https://www.stubai.at/"],["Wikipedia: Grawa-Wasserfall","https://de.wikipedia.org/wiki/Grawa-Wasserfall"],IBS.tw]},

/* ---- Oberland und Ötztal ---- */
{k:"stams", n:"Stift Stams", c:["kloster"], lat:47.27759, lon:10.98452, km:35, d:1, rain:1, q:"Stift Stams",
 pt:{min:45, how:[["🚆","S-Bahn oder Regionalzug nach Stams, ca. 35 Min."],["🚶","Vom Bahnhof ca. 10 Min. zum Stift"]]},
 car:{min:35, park:"Parkplatz am Stift."},
 x:`Das Zisterzienserkloster Stams leuchtet mit seinen zwei Zwiebeltürmen weit über das Oberinntal. Gegründet wurde es 1273 als Grabstätte der Tiroler Landesfürsten. Die barocke Stiftskirche mit dem Rosengitter ist prachtvoll. Heute ist Stams auch berühmt für sein Skigymnasium, aus dem viele Olympiasieger kommen.`,
 l:`Graf Meinhard II. von Tirol und seine Frau Elisabeth gründeten das Kloster 1273. Sie wollten eine würdige Grablege für die Landesfürsten. Bis heute liegen hier Fürsten aus der Zeit, als Tirol noch nicht zu den Habsburgern gehörte.

Im Barock wurde das Stift prächtig umgebaut. Von weitem siehst du die beiden Zwiebeltürme und die lange Fassade, die das Tal beherrschen. In der Stiftskirche fällt das Rosengitter auf, ein kunstvolles schmiedeeisernes Gitter, das wie ein Rosenstrauch wächst. In der Gruft unter dem Hochaltar stehen die Figuren der Landesfürsten.

Neben dem Kloster steht das Skigymnasium Stams, eine berühmte Sportschule. Viele österreichische Skifahrer und Skispringer sind hier zur Schule gegangen. Im Klosterladen gibt es Kräuterliköre, Säfte und Schnäpse aus der eigenen Produktion.`,
 vor:["Stiftskirche mit Rosengitter","Fürstengruft","Klosterladen mit Kräuterlikören"],
 src:[["Stift Stams","https://www.stift-stams.at/"],["Wikipedia: Stift Stams","https://de.wikipedia.org/wiki/Stift_Stams"],IBS.tw]},

{k:"stuibenfall", n:"Stuibenfall und Ötzi-Dorf", c:["natur"], lat:47.12662, lon:10.94905, km:55, d:2, q:"Stuibenfall, Umhausen",
 pt:{min:80, how:[["🚆","Zug nach Ötztal Bahnhof, ca. 35 Min."],["🚌","Bus ins Ötztal bis Umhausen, ca. 25 Min."],["🚶","Vom Ort ca. 30 Min. zum Fall"]]},
 car:{min:55, park:"Parkplatz in Umhausen beim Ötzi-Dorf."},
 sn:"Das Ötzi-Dorf hat nur etwa von Ostern bis Oktober geöffnet. Der Weg am Fall ist im Winter teilweise gesperrt.",
 x:`Der Stuibenfall ist mit rund 159 Metern der höchste Wasserfall Tirols. Über Stege und Stiegen steigst du direkt neben dem tosenden Wasser hinauf. Im Ort Umhausen liegt das Ötzi-Dorf, ein Freilichtmuseum über das Leben in der Steinzeit, als der Mann aus dem Eis in den Ötztaler Alpen unterwegs war.`,
 src:[["Ötztal Tourismus","https://www.oetztal.com/"],["Wikipedia: Stuibenfall","https://de.wikipedia.org/wiki/Stuibenfall"],["Ötzi-Dorf","https://www.oetzi-dorf.at/"]]},

{k:"aquadome", n:"Aqua Dome Längenfeld", c:["therme"], lat:47.07008, lon:10.96478, km:70, d:2, rain:1, q:"Aqua Dome, Längenfeld",
 pt:{min:90, how:[["🚆","Zug nach Ötztal Bahnhof, ca. 35 Min."],["🚌","Bus nach Längenfeld, ca. 40 Min."]]},
 car:{min:65, park:"Großer Parkplatz an der Therme."},
 x:`Die Therme im Ötztal ist berühmt für ihre drei schwebenden Becken in Form von Schalen, mitten zwischen den Bergen. Das Thermalwasser kommt aus fast 2000 Metern Tiefe. Besonders schön ist es an einem Wintertag, wenn du im warmen Wasser liegst und rundherum Schnee liegt.`,
 src:[["Aqua Dome","https://www.aqua-dome.at/"],["Wikipedia: Aqua Dome","https://de.wikipedia.org/wiki/Aqua_Dome"],IBS.tw]},

{k:"zugspitze", n:"Tiroler Zugspitzbahn", c:["bahn"], lat:47.42713, lon:10.94182, km:75, d:3, q:"Tiroler Zugspitzbahn, Ehrwald",
 pt:{min:120, how:[["🚆","Zug über Garmisch-Partenkirchen nach Ehrwald, ca. 1 Std. 45 Min."],["🚌","Bus zur Talstation, ca. 10 Min."]]},
 car:{min:70, park:"Parkplatz an der Talstation in Ehrwald."},
 sn:"Ganzjährig, mit Revisionspausen im Frühjahr und Herbst. Oben kann es sehr kalt und windig sein.",
 x:`Von Ehrwald in Tirol bringt dich die Seilbahn in wenigen Minuten fast 2000 Höhenmeter hinauf auf die Zugspitze, den höchsten Berg Deutschlands mit 2962 Metern. Oben stehst du genau auf der Grenze. Mit dem Auto in gut einer Stunde, mit Bahn und Bus deutlich länger.`,
 src:[["Tiroler Zugspitzbahn","https://www.zugspitze.at/"],["Wikipedia: Tiroler Zugspitzbahn","https://de.wikipedia.org/wiki/Tiroler_Zugspitzbahn"],IBS.tw]},

/* ---- Zillertal ---- */
{k:"zillertal", n:"Zillertal und Mayrhofen", c:["dorf","bahn"], lat:47.16711, lon:11.86419, km:65, d:3, q:"Mayrhofen",
 pt:{min:80, how:[["🚆","Zug nach Jenbach, ca. 20 Min."],["🚆","Zillertalbahn nach Mayrhofen, ca. 55 Min. Im Sommer fährt an manchen Tagen ein Dampfzug."]]},
 car:{min:60, park:"Parkplätze und Garagen in Mayrhofen."},
 x:`Das Zillertal ist eines der bekanntesten Täler Tirols, mit Almen, Bergbahnen und Blasmusik. Mit der Zillertalbahn fährst du gemütlich von Jenbach bis Mayrhofen, im Sommer manchmal mit Dampf. Von Mayrhofen gondelst du auf den Penken oder Ahorn, und in den Käsereien probierst du Zillertaler Bergkäse.`,
 src:[["Zillertal Tourismus","https://www.zillertal.at/"],["Wikipedia: Zillertalbahn","https://de.wikipedia.org/wiki/Zillertalbahn"],["Wikipedia: Mayrhofen","https://de.wikipedia.org/wiki/Mayrhofen"]]},

/* ---- Über den Brenner nach Südtirol ---- */
{k:"sterzing", n:"Sterzing", c:["dorf"], lat:46.89632, lon:11.43194, km:70, d:2, rain:1, q:"Sterzing",
 pt:{min:70, how:[["🚆","Zug über den Brenner nach Sterzing, ca. 1 Std. bis 1 Std. 10 Min."],["🚶","Vom Bahnhof ca. 10 Min. in die Altstadt"]]},
 car:{min:50, park:"Parkplätze am Rand der Altstadt. Für die Brennerautobahn brauchst du eine Vignette und Maut."},
 x:`Gleich hinter dem Brenner liegt Sterzing, das erste Städtchen Südtirols. Durch den Zwölferturm gehst du in die Neustadt, eine einzige Prachtstraße mit Erkern, Zinnen und bunten Fassaden. Hier spürst du schon Italien: beim Espresso, Gelato und Südtiroler Wein.`,
 src:[["Sterzing Tourismus","https://www.sterzing.com/de/"],["Wikipedia: Sterzing","https://de.wikipedia.org/wiki/Sterzing"],IBS.st]},

{k:"brixen", n:"Brixen und Kloster Neustift", c:["dorf","kloster","wein"], lat:46.71580, lon:11.65694, km:85, d:3, rain:1, q:"Domplatz, Brixen",
 pt:{min:85, how:[["🚆","Eurocity oder Regionalzug über den Brenner nach Brixen, ca. 1 Std. 10 Min. bis 1 Std. 20 Min."],["🚶","Vom Bahnhof ca. 10 Min. zum Domplatz"]]},
 car:{min:65, park:"Parkgaragen am Rand der Altstadt. Brennerautobahn mit Vignette und Maut."},
 x:`Brixen ist die älteste Stadt Tirols, jahrhundertelang Sitz der Fürstbischöfe. Dom, Kreuzgang mit Fresken und die Hofburg zeigen den alten Reichtum, in den Lauben gehst du einkaufen. Drei Kilometer nördlich liegt das Kloster Neustift mit seiner berühmten Bibliothek und Stiftskellerei.`,
 l:`Brixen wird im Jahr 901 zum ersten Mal erwähnt. Bald darauf zogen die Bischöfe von Säben hierher, und für 800 Jahre war Brixen Bischofsstadt. Die Fürstbischöfe regierten ein eigenes Land, und auch Innsbruck gehörte lange zu ihrem Bistum.

Am Domplatz steht der barocke Dom mit seinen zwei Türmen. Gleich daneben liegt der Kreuzgang, der zu den schönsten in den Alpen gehört. Seine Bögen sind über und über mit Fresken aus dem 14. und 15. Jahrhundert bemalt, darunter ein Elefant, wie ihn der Maler sich vorstellte, ohne je einen gesehen zu haben. In der Hofburg, dem Palast der Bischöfe, zeigt ein Museum Kirchenschätze und eine große Krippensammlung.

Drei Kilometer nördlich liegt das Augustiner-Chorherrenstift Neustift, gegründet 1142. Hier siehst du eine prachtvolle Rokoko-Bibliothek und einen Kreuzgang. Die Stiftskellerei gehört zu den besten Weingütern Südtirols, mit frischen Weißweinen aus dem Eisacktal. Mit dem Zug von Innsbruck ist Brixen ein großer, aber lohnender Tagesausflug.`,
 vor:["Dom und Kreuzgang mit Fresken","Hofburg mit Krippensammlung","Kloster Neustift mit Bibliothek und Weinprobe"],
 src:[["Brixen Tourismus","https://www.brixen.org/de/"],["Wikipedia: Brixen","https://de.wikipedia.org/wiki/Brixen"],["Wikipedia: Kloster Neustift","https://de.wikipedia.org/wiki/Kloster_Neustift"]]},

/* ---- Weingüter im Eisacktal ---- */
{k:"w-neustift", n:"Stiftskellerei Neustift", c:["wein","kloster"], lat:46.74370, lon:11.64838, km:90, d:2, rain:1, q:"Kloster Neustift, Vahrn",
 pt:{min:95, how:[["🚆","Zug nach Brixen, ca. 1 Std. 10 Min."],["🚌","Bus nach Neustift, ca. 10 Min., oder 40 Min. zu Fuß"]]}, car:{min:65, park:"Parkplatz am Kloster. "+IB_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Riesling Praepositus 2023", y:"2026", u:IBU.gr26}],
 visit:IB_WINE + " Das Kloster mit Kirche, Bibliothek und Kreuzgang kannst du bei Führungen besichtigen.",
 x:`Das Augustiner-Chorherrenstift Neustift bei Brixen wurde 1142 gegründet und ist eines der nördlichsten Weingüter Italiens. Im Eisacktal wachsen frische, mineralische Weißweine. Der Riesling Praepositus bekam für 2026 drei Gläser von Gambero Rosso. Verbinde die Weinprobe mit einer Führung durch Kirche und Bibliothek.`,
 src:[["Gambero Rosso Tre Bicchieri 2026", IBU.gr26],["Wikipedia: Kloster Neustift","https://de.wikipedia.org/wiki/Kloster_Neustift"],["Stiftskellerei Neustift","https://www.kloster-neustift.it/"]]},

{k:"w-koefererhof", n:"Köfererhof (Günther Kerschbaumer)", c:["wein"], lat:46.74463, lon:11.65053, km:90, d:1, q:"Köfererhof, Neustift, Vahrn",
 pt:{min:95, how:[["🚆","Zug nach Brixen, ca. 1 Std. 10 Min."],["🚌","Bus nach Neustift, ca. 10 Min."]]}, car:{min:65, park:"Parkplatz am Hof. "+IB_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Riesling R 2024", y:"2027", u:IBU.gr27}],
 visit:"Familienweingut mit Hofverkauf. Verkostung bitte vorher anmelden.",
 x:`Der Köfererhof liegt in Neustift bei Brixen, nur wenige Schritte vom Kloster. Günther Kerschbaumer macht hier Eisacktaler Weißweine wie Sylvaner, Kerner und Riesling. Sein Riesling R bekam für 2027 drei Gläser von Gambero Rosso. Gut zu verbinden mit der Stiftskellerei Neustift.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", IBU.gr27],["vinodabere: Tre Bicchieri 2027 Alto Adige", IBU.gr27b]]},

{k:"w-eisacktal", n:"Kellerei Eisacktal", c:["wein"], lat:46.64787, lon:11.58383, km:95, d:1, q:"Kellerei Eisacktal Klausen",
 pt:{min:105, how:[["🚆","Zug über Brixen nach Klausen, ca. 1 Std. 30 Min."],["🚶","Vom Bahnhof ca. 10 Min. zur Kellerei"]]}, car:{min:70, park:IB_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Kerner Aristos 2025", y:"2027", u:IBU.gr27},{s:"vin", l:"95 Punkte", wn:"Cuvée Adamantis 2021", y:"2026", u:IBU.vin},{s:"hen", l:"95 Punkte", wn:"Cuvée Adamantis 2022", y:"2026", u:IBU.hen}],
 visit:IB_WINE,
 x:`Die Kellerei Eisacktal am Rand von Klausen ist die Kellerei der Bergbauern des Tals. Hier wachsen frische Weißweine wie Kerner, Sylvaner und Grüner Veltliner. Der Kerner Aristos bekam für 2027 drei Gläser von Gambero Rosso. Gut zu verbinden mit dem malerischen Klausen und dem Kloster Säben.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", IBU.gr27],["vinodabere: Tre Bicchieri 2027 Alto Adige", IBU.gr27b],["Vinum Weinguide 2026", IBU.vin]]},

/* ---- Tiroler Brauereien ---- */
{k:"b-starkenberg", n:"Brauerei Schloss Starkenberg", c:["bier","burg"], lat:47.26149, lon:10.75337, km:55, d:1, rain:1, q:"Starkenberger, Griesegg 1, Tarrenz",
 pt:{min:85, how:[["🚆","Zug nach Imst-Pitztal, ca. 45 Min."],["🚌","Bus nach Tarrenz, ca. 20 Min."]]},
 car:{min:50, park:"Parkplatz am Schloss. "+IB_DRIVE},
 w:[{s:"bac", l:"1. Platz", wn:"Gold Lager", y:"2026", u:IBU.bac}],
 visit:IB_BEER + " In der BierMythos-Erlebniswelt gibt es Führungen mit Verkostung.",
 x:`In einem alten Schloss bei Imst braut die Brauerei Starkenberger seit 1810 Bier. Bei einer Führung gehst du durch die Gewölbe und probierst frisch gezapft. Berühmt ist das Bierbad: In alten Gärbottichen kannst du in einem Bad aus Wasser und Bier liegen. Das Gold Lager gewann 2026 die Beer Alps Competition in seiner Kategorie.`,
 src:[["Starkenberger","https://www.starkenberger.at/"],["Starkenberger News: Beer Alps Competition 2026", IBU.bac],IBS.tw]},

{k:"b-zillertal", n:"Zillertal Bier", c:["bier"], lat:47.23002, lon:11.89067, km:60, d:1, q:"Zillertal Bier, Bräuweg 1, Zell am Ziller",
 pt:{min:75, how:[["🚆","Zug nach Jenbach, ca. 20 Min."],["🚆","Zillertalbahn nach Zell am Ziller, ca. 45 Min."]]},
 car:{min:55, park:"Parkplatz an der Brauerei. "+IB_DRIVE},
 visit:IB_BEER,
 x:`Die Brauerei in Zell am Ziller gilt als eine der ältesten in Tirol, schon um 1500 wurde hier gebraut. In der Erlebnisbrauerei siehst du, wie Bier entsteht, und probierst es im Bräustüberl. Jedes Jahr im Frühling feiert Zell mit dem Gauderfest eines der größten Trachtenfeste Österreichs, mit eigenem starkem Gauderbier.`,
 src:[["Zillertal Bier","https://www.zillertal-bier.at/"],["Zillertal Tourismus","https://www.zillertal.at/"],IBS.tw]},

{k:"b-bierol", n:"Bierol", c:["bier"], lat:47.53572, lon:12.14177, km:75, d:1, q:"Bierol, Sonnendorf 27, Schwoich",
 pt:{min:90, how:[["🚆","Zug nach Kufstein, ca. 40 bis 55 Min."],["🚌","Bus nach Schwoich, ca. 15 Min., oder Taxi"]]},
 car:{min:60, park:"Parkplatz an der Brauerei. "+IB_DRIVE},
 visit:IB_BEER + " Taproom mit wechselnden Bieren, Öffnungszeiten vorher prüfen.",
 x:`Eine junge Craft-Brauerei in einem Dorf bei Kufstein, bekannt für hopfige und experimentelle Biere. Bei einer Leserwahl von Falstaff 2026 wurde Bierol zur beliebtesten kleinen Brauerei Tirols gewählt. Gut zu verbinden mit der Festung Kufstein.`,
 src:[["Bierol","https://www.bierol.at/"],["MeinBezirk: Bierol ist Tirols beliebteste kleine Braustätte","https://www.meinbezirk.at/kufstein/c-wirtschaft/schwoicher-brauerei-bierol-ist-tirols-beliebteste-kleine-braustaette_a8844833"]]}
]};

/* ---- Essen & Trinken in der Umgebung (Stand 13.12.2026) ----
   Guide Michelin Österreich 2026 und Italien 2027 (Südtirol), Gault&Millau Österreich 2027, Falstaff Restaurantguide 2026.
   Quellen: guide.michelin.com, tirol.at, businessmobility.travel (Michelin 2027 Südtirol), 1000thingsmagazine.com und top.tirol (G&M 2027). */
const IBF_U = {
  mich: "https://guide.michelin.com/at/de/article/michelin-guide-ceremony/alle-sternerestaurants---michelin-guide-osterreich-2026",
  tw: "https://www.tirol.at/aktivitaeten/kulinarik/guide-michelin",
  mit: "https://www.businessmobility.travel/ristoranti-stellati-trentino-alto-adige-2027/20637/",
  gm: "https://www.1000thingsmagazine.com/de/a/2223697/gaultmillau-2027-oesterreichs-beste-haubenlokale/",
  gmn: "https://www.top.tirol/news/gault-millau-2027-diese-11-restaurants-sind-neu-dabei",
  fal: "https://www.falstaff.com/en/the-best/falstaff-restaurantguide-2026-the-best-restaurants-in-tyrol"
};
const ibuM = (l, u, y) => ({s:"mich", l, y:y||"2026", u:u||IBF_U.mich});
const ibuG = (h, p, u) => ({s:"gm", l:`${h ? h+" "+(h===1?"Haube":"Hauben")+" · " : ""}${p} Punkte`, y:"2027", u:u||IBF_U.gm});
const ibuF = p => ({s:"fal", l:`${p} Punkte`, y:"2026", u:IBF_U.fal});
IB.around.food = [
{k:"schwarzer-adler", n:"Schwarzer Adler", kind:"fein", a:"Hall in Tirol", lat:47.28119, lon:11.50826, near:"hall", g:[ibuM("2 Sterne", IBF_U.tw), ibuG(4,"18"), ibuF(97)],
 s:"Das einzige Zwei-Sterne-Restaurant nahe Innsbruck, mitten in Hall. Feine, moderne Küche, nur abends und mit Reservierung."},
{k:"secco", n:"Secco", kind:"gast", a:"Hall in Tirol", lat:47.28118, lon:11.50836, near:"hall", g:[ibuM("Bib Gourmand", IBF_U.tw)],
 s:"Bistro im selben Haus wie der Schwarze Adler in Hall, mit guter Küche zu fairen Preisen, ausgezeichnet mit dem Bib Gourmand."},
{k:"restaurant-141", n:"Restaurant 141 by Joachim Jaud", kind:"fein", a:"Mieming", lat:47.30722, lon:10.98601, near:"stams", add:[20,10], g:[ibuM("2 Sterne"), ibuG(4,"18"), ibuF(98)],
 s:"Joachim Jaud kocht im Hotel Schwarz auf dem Mieminger Plateau, eine der besten Adressen Tirols."},
{k:"interalpen", n:"Interalpen – Chef's Table", kind:"fein", a:"Telfs-Buchen", lat:47.33006, lon:11.12386, near:"seefeld", add:[20,5], g:[ibuM("Stern"), ibuG(4,"17,5"), ibuF(96)],
 s:"Gourmetrestaurant im Interalpen-Hotel Tyrol hoch über dem Inntal, zwischen Seefeld und Telfs."},
{k:"hubertusstube", n:"Hubertusstube im Hotel Jagdhof", kind:"fein", a:"Neustift im Stubaital", lat:47.10500, lon:11.29900, near:"grawa", add:[-20,-15], g:[ibuM("Stern"), ibuG(4,"18"), ibuF(97)],
 s:"Feine Küche im Spa-Hotel Jagdhof im Stubaital, gut zu verbinden mit einem Ausflug zum Gletscher."},
{k:"gruendler-stueberl", n:"Gründler's Gourmet Stüberl", kind:"fein", a:"Achenkirch", lat:47.51800, lon:11.70500, near:"achensee", add:[10,10], g:[ibuM("Stern"), ibuG(4,"17,5")],
 s:"Gourmetstube im Hotel Gründler in Achenkirch am Nordende des Achensees."},
{k:"gruendler-wirtshaus", n:"Gründler's Genießer Wirtshaus", kind:"gast", a:"Achenkirch", lat:47.51810, lon:11.70510, near:"achensee", add:[10,10], g:[ibuM("Bib Gourmand", IBF_U.tw)],
 s:"Das Wirtshaus im selben Haus: Tiroler Küche zu fairen Preisen, mit Bib Gourmand."},
{k:"tratzberg-wirt", n:"Schlosswirt Tratzberg", kind:"gast", a:"Stans", lat:47.38302, lon:11.74079, near:"tratzberg", g:[ibuG(2,"13", IBF_U.gmn)],
 s:"Wirtshaus am Fuß von Schloss Tratzberg, 2027 neu mit zwei Hauben bei Gault&Millau."},
{k:"winklers", n:"Winklers Chef's Table", kind:"fein", a:"Rattenberg", lat:47.43950, lon:11.89350, near:"rattenberg", g:[ibuG(0,"17")],
 s:"Kleines Gourmetrestaurant in Rattenberg, bei Gault&Millau 2027 mit 17 Punkten."},
{k:"guatz", n:"Guat'z Essen", kind:"fein", a:"Stumm im Zillertal", lat:47.28700, lon:11.88900, near:"zillertal", add:[-15,-10], g:[ibuM("Stern")],
 s:"Sternerestaurant im vorderen Zillertal, moderne alpine Küche."},
{k:"apostelstube", n:"Apostelstube im Hotel Elephant", kind:"fein", a:"Brixen", lat:46.71939, lon:11.65351, near:"brixen", g:[ibuM("Stern", IBF_U.mit, "2027")],
 s:"Gourmetstube im traditionsreichen Hotel Elephant in Brixen."},
{k:"einhorn", n:"Gourmetstube Einhorn", kind:"fein", a:"Mauls", lat:46.85100, lon:11.52075, near:"sterzing", add:[10,10], g:[ibuM("Stern", IBF_U.mit, "2027")],
 s:"Sternerestaurant im Romantik Hotel Stafler in Mauls, südlich von Sterzing."},
{k:"starkenberg-stube", n:"Schloss-Stube Starkenberg", kind:"bier", a:"Tarrenz", lat:47.26149, lon:10.75337, near:"b-starkenberg", nl:1, tip:1,
 s:"Gaststube der Schlossbrauerei mit regionalen Gerichten und Bier frisch vom Fass."},
{k:"gramai", n:"Gramai Alm", kind:"huette", a:"Pertisau", lat:47.43100, lon:11.63100, near:"achensee", add:[25,15], nl:1, tip:1,
 s:"Große Alm im Karwendel hinter Pertisau, mit Käse und Milch vom eigenen Vieh. Zu Fuß, mit dem Rad oder mit dem Almbus erreichbar."},
{k:"wildmoos", n:"Wildmoosalm", kind:"huette", a:"Seefeld", lat:47.33900, lon:11.14800, near:"seefeld", add:[30,10], nl:1, tip:1,
 s:"Alm auf einem Hochplateau über Seefeld, ein beliebtes Ziel für eine Wanderung mit Einkehr."}
];

;cityDone("ib", IB);
})();
