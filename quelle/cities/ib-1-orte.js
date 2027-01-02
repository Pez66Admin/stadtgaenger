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
