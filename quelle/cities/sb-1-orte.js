/* ---------- Salzburg: Orte (fertig vorbereitete Stadt, Audio-Präfix "sb-") ----------
   Recherche Dez. 2026 mit dem festen Quellen-Mix: Tourismus Salzburg (salzburg.info), Betreiber und Museen,
   UNESCO (Historisches Zentrum der Stadt Salzburg, Welterbe seit 1996), Wikipedia, Reiseführer und Stadtmagazine.
   Fakten gegen mindestens zwei Quellen geprüft. Koordinaten mit OpenStreetMap (Nominatim) und Wikipedia abgeglichen
   (Workflow „Orte prüfen“, quelle/check-sb.json). Preise und Öffnungszeiten ändern sich, darum nur als Richtwert.
   Feld o = weitere Quellen, daraus wird p.src. */
const SB_TS = ["Tourismus Salzburg", "https://www.salzburg.info/de/"];
const SB_UN = ["UNESCO: Historisches Zentrum der Stadt Salzburg", "https://whc.unesco.org/en/list/784/"];
const SB = {
  id: "sb", name: "Salzburg", gq: "Salzburg", region: "Salzburger Land, Österreich", alias: ["Salzburg Stadt", "Salisburgo", "Salzbourg"],
  center: [47.8000, 13.0440], prep: 1,
  catNames: {tempel: "Kirchen & Klöster", kolonial: "Burg & Schlösser", museum: "Mozart & Museen", streetart: "Brunnen & Kunst", essen: "Bräustübl, Brot & Märkte", viertel: "Plätze & Gassen", spaziergang: "Gärten & Salzach", aussicht: "Stadtberge & Aussicht"},
  transport: [{n: "Obus & Stadtbus", min: 1, max: 12, gm: "transit"}, {n: "Festungsbahn & Mönchsbergaufzug", min: 1, max: 5, gm: "walking"}, {n: "Taxi", min: 1, max: 20, gm: "driving"}],
  intro: "Salzburg liegt an der Salzach, eingerahmt von zwei Stadtbergen, über denen die Festung Hohensalzburg thront. Die barocke Altstadt mit ihren Kuppeln und Türmen ist UNESCO-Welterbe. Hier wurde Mozart geboren, hier finden jeden Sommer die Festspiele statt, und hier wurde „The Sound of Music“ gedreht. Fast alles erreichst du zu Fuß: Dom, Getreidegasse, Mirabellgarten, und dazwischen Kaffeehäuser, Bräustübl und kleine Gassen.",
  pois: [
{id:1, q:"Getreidegasse, Salzburg", n:"Getreidegasse", c:"viertel", lat:47.80000, lon:13.04250, m:20, r:3, sc:1,
 wp:["de:Getreidegasse"], o:[SB_TS, SB_UN],
 s:"Die berühmteste Einkaufsstraße Salzburgs ist schmal, lang und voller kunstvoller Zunftschilder aus Schmiedeeisen. Hinter den hohen Bürgerhäusern verbergen sich Durchhäuser und stille Innenhöfe.",
 t:"Morgens vor zehn oder abends ist es ruhig. Geh durch die Durchhäuser zur Universität oder zur Griesgasse, etwa beim Haus Nummer 38 oder 25.",
 l:`## In der Gasse
Die Getreidegasse ist eine der ältesten Straßen Salzburgs. Schon im Mittelalter führte hier der Handelsweg entlang, und reiche Kaufleute bauten ihre Häuser dicht an dicht. Weil der Platz zwischen Mönchsberg und Salzach knapp war, wurden die Häuser schmal, tief und hoch, oft fünf oder sechs Stockwerke.

Schau nach oben. Fast jedes Geschäft hat ein Schild aus Schmiedeeisen, verziert mit Ranken und Bildern. Früher zeigten diese Zunftzeichen auch Menschen, die nicht lesen konnten, was es hier gab: einen Schlüssel für den Schlosser, eine Brezel für den Bäcker, einen Stiefel für den Schuster. Heute tragen selbst internationale Ketten solche Schilder, so verlangt es die Altstadt.

## Die Durchhäuser
Das Besondere an der Getreidegasse sind die Durchhäuser. Viele Häuser haben einen Durchgang, der durch Innenhöfe mit Arkaden und Galerien bis zum Universitätsplatz oder zur Griesgasse führt. Früher lagerten hier Waren, heute findest du kleine Läden, Cafés und Ruhe abseits des Trubels.

Im Haus Nummer 9 mit der gelben Fassade wurde 1756 Wolfgang Amadeus Mozart geboren. Ein paar Häuser weiter, bei Nummer 33, steht der Balkan Grill, wo seit Jahrzehnten die würzige Bosna verkauft wird, eine Salzburger Wurstspezialität im Brot.`},
{id:2, q:"Mozarts Geburtshaus, Salzburg", n:"Mozarts Geburtshaus", c:"museum", lat:47.80000, lon:13.04333, m:45, r:3,
 wp:["de:Mozarts Geburtshaus"], o:[SB_TS, ["Stiftung Mozarteum","https://mozarteum.at/museen/"]],
 s:"Im dritten Stock dieses Hauses wurde Wolfgang Amadeus Mozart am 27. Januar 1756 geboren. Heute zeigt das Museum seine Kindergeige, Porträts, Briefe und die Wohnung der Familie.",
 t:"Kombiticket mit dem Mozart-Wohnhaus lohnt sich. Am frühen Morgen und kurz vor Schluss ist es weniger voll. Die gelbe Fassade fotografierst du am besten vom Universitätsplatz auf der Rückseite.",
 l:`## Vor dem Haus
Das gelbe Haus in der Getreidegasse 9 gehörte dem Kaufmann Johann Lorenz Hagenauer. Er vermietete die Wohnung im dritten Stock an den Hofmusiker Leopold Mozart und seine Frau Anna Maria. Hier lebte die Familie von 1747 bis 1773, und hier kamen ihre Kinder zur Welt. Nur zwei überlebten: Maria Anna, genannt Nannerl, und das jüngste Kind, Wolfgang, geboren am 27. Januar 1756.

Seit 1880 ist das Haus ein Museum. Es gehört der Internationalen Stiftung Mozarteum, die sich um Mozarts Werk und Erbe kümmert.

## In der Wohnung
Oben gehst du durch die Räume, in denen Mozart seine ersten Jahre verbrachte: Küche, Wohnzimmer und Schlafzimmer. Die Wohnung war für eine Musikerfamilie nicht groß. Hier übte der kleine Wolfgang am Klavier, und hier schrieb er schon als Kind seine ersten Stücke.

In den Vitrinen liegen Schätze: die Geige, die Mozart als Kind spielte, sein Clavichord, Haarlocken, Briefe der Familie und das berühmte unvollendete Porträt von Joseph Lange, das Mozarts Schwager malte. Viele halten es für das ähnlichste Bild des Komponisten.

## Das Wunderkind
Mit sechs Jahren ging Mozart mit Vater und Schwester auf Reisen, nach München, Wien, Paris und London. Er spielte vor Kaiserin Maria Theresia und vor Königen. Mehr als ein Drittel seines Lebens war er unterwegs. Doch Salzburg blieb seine Heimat, auch wenn er sich mit dem Erzbischof überwarf und 1781 nach Wien ging.`},
{id:3, q:"Alter Markt, Salzburg", n:"Alter Markt und Café Tomaselli", c:"viertel", lat:47.79935, lon:13.04500, m:15, r:2, sc:1,
 wp:["de:Alter Markt (Salzburg)","de:Café Tomaselli"], o:[SB_TS],
 s:"Der kleine Platz mit dem Florianibrunnen ist umgeben von bunten Bürgerhäusern. Hier steht das Café Tomaselli, das älteste noch bestehende Kaffeehaus Österreichs, seit 1700.",
 t:"Im Tomaselli bringt dir eine Kellnerin das Kuchentablett an den Tisch, du suchst direkt aus. Schau auch nach dem kleinsten Haus der Altstadt an der Ecke zur Sigmund-Haffner-Gasse.",
 l:`## Auf dem Platz
Der Alte Markt war jahrhundertelang der Marktplatz der Bürger. In der Mitte steht der Florianibrunnen mit einem schmiedeeisernen Gitter aus der Renaissance. Oben auf der Säule steht der heilige Florian, der Schutzheilige gegen Feuer. Rundherum siehst du schmale Häuser in Gelb, Rosa und Grün.

An der Ecke steht die Hofapotheke aus dem 16. Jahrhundert, mit einer schönen Einrichtung aus der Barockzeit. Und gegenüber, eingezwängt zwischen zwei Häusern, das kleinste Haus der Altstadt. Seine Fassade ist nur gut einen Meter breit.

## Café Tomaselli
Seit 1700 wird hier Kaffee ausgeschenkt. Damals bekam Johann Fontaine die Erlaubnis für einen Kaffeeausschank, 1764 zog das Café an diesen Platz. Mozart war hier Gast, und seine Witwe Constanze wohnte später einige Jahre im selben Haus. 1852 kaufte Carl Tomaselli das Café, und seine Familie führt es bis heute, in fünfter Generation.

Setz dich in einen der holzgetäfelten Räume oder im Sommer an die Tische auf dem Platz. Das Besondere: Eine Kellnerin trägt ein großes Tablett mit Torten und Strudeln herum, und du suchst dir dein Stück direkt aus. Gegenüber steht der kleine Tomaselli-Kiosk, im Sommer ein beliebter Treffpunkt.`},
{id:4, q:"Residenzplatz, Salzburg", n:"Residenzplatz", c:"viertel", lat:47.79848, lon:13.04630, m:15, r:3, sc:1,
 wp:["de:Residenzplatz (Salzburg)","de:Residenzbrunnen (Salzburg)"], o:[SB_TS, SB_UN],
 s:"Der große Platz zwischen Dom, Residenz und Neuer Residenz ist das barocke Herz der Stadt. In der Mitte steht der Residenzbrunnen, einer der größten Barockbrunnen nördlich der Alpen.",
 t:"Um 7, 11 und 18 Uhr spielt das Glockenspiel. Im Advent steht hier der Christkindlmarkt, am schönsten am späten Nachmittag, wenn die Lichter angehen.",
 l:`## Ein Platz für den Fürsten
Salzburg war über tausend Jahre lang die Stadt der Fürsterzbischöfe. Sie waren geistliche Herren und weltliche Fürsten zugleich und sehr reich, vor allem durch das Salz. Erzbischof Wolf Dietrich von Raitenau wollte um 1600 eine Stadt wie in Italien. Er ließ mittelalterliche Häuser abreißen und schuf große Plätze. Der Residenzplatz ist das Ergebnis.

Im Westen siehst du die Residenz, wo die Erzbischöfe wohnten und regierten. Im Osten steht die Neue Residenz mit dem Glockenspielturm, im Süden der Dom. Die Kutschen, die hier warten, gehören seit Langem zum Bild.

## Der Residenzbrunnen
Der Brunnen entstand zwischen 1656 und 1661, der Bildhauer Tommaso di Garona kam aus Italien. Schau dir die Figuren an: Unten springen vier Pferde aus dem Felsen, darüber tragen Atlanten eine Schale, darauf spucken Delfine, und ganz oben bläst ein Triton Wasser in die Luft. Er gilt als einer der schönsten Barockbrunnen nördlich der Alpen.

Im Film „The Sound of Music“ läuft Maria hier singend vorbei und spritzt die Pferde mit Wasser an. Im Advent steht rund um den Brunnen der Christkindlmarkt, einer der ältesten im deutschsprachigen Raum.`},
{id:5, q:"Salzburg Museum, Neue Residenz", n:"Glockenspiel und Salzburg Museum", c:"museum", lat:47.79855, lon:13.04765, m:15, r:2,
 wp:["de:Salzburg Museum","de:Salzburger Glockenspiel"], o:[SB_TS, ["Salzburg Museum","https://www.salzburgmuseum.at/"]],
 s:"Im Turm der Neuen Residenz hängt das Glockenspiel mit 35 Glocken aus Antwerpen. Das Salzburg Museum im Gebäude ist wegen Umbau geschlossen, die Wiedereröffnung ist für 2027 angekündigt.",
 t:"Das Glockenspiel spielt um 7, 11 und 18 Uhr, je nach Monat eine andere Melodie, oft von Mozart. Das Salzburg Museum in der Neuen Residenz ist seit Ende Oktober 2023 geschlossen (Stand Dez. 2026), Wiedereröffnung voraussichtlich 2027.",
 l:`## Das Glockenspiel
Schau hinauf zum Turm der Neuen Residenz. Dort hängen 35 Glocken, gegossen 1688 und 1689 von Melchior de Haze in Antwerpen. Erzbischof Johann Ernst von Thun kaufte sie, und Anfang des 18. Jahrhunderts wurde das Spielwerk eingebaut. Eine große Walze mit Stiften schlägt die Glocken an, ähnlich wie bei einer Spieldose.

Dreimal am Tag erklingt es, um 7, 11 und 18 Uhr. Die Melodien wechseln je nach Monat, oft spielt es Stücke von Mozart oder seinem Vater Leopold.

## Das Museum
In der Neuen Residenz wohnten früher Gäste der Erzbischöfe. Heute ist hier das Salzburg Museum, 2009 wurde es zum Europäischen Museum des Jahres gewählt. Es erzählt die Geschichte von Stadt und Land: von den Kelten, die am Dürrnberg Salz abbauten, über die Römerstadt Iuvavum bis zu den Fürsterzbischöfen und den Festspielen.

Das berühmte Rundbild von Johann Michael Sattler aus dem Jahr 1829 war früher hier im Untergeschoss zu sehen. Heute findest du es in der Orangerie am Mirabellgarten. Es zeigt Salzburg so, wie es damals von der Festung aus aussah.`},
{id:6, q:"DomQuartier, Salzburg", n:"DomQuartier", c:"museum", lat:47.79831, lon:13.04564, m:90, r:2, rain:1,
 wp:["de:DomQuartier","de:Salzburger Residenz"], o:[SB_TS, ["DomQuartier Salzburg","https://www.domquartier.at/"]],
 s:"Ein Rundgang durch die Prunkräume der Residenz, über die Dombögen mit Blick auf den Domplatz, hinauf auf die Orgelempore des Doms und weiter ins Museum von St. Peter. Hier siehst du, wie die Fürsterzbischöfe lebten.",
 t:"Plane mindestens eineinhalb Stunden ein. Der Blick von der Dombogen-Terrasse auf den Domplatz ist einer der schönsten der Stadt. Am Dienstag ist meist geschlossen, im Sommer nicht.",
 l:`## Die Prunkräume
Seit 2014 sind Residenz, Dom und Kloster St. Peter durch einen Rundgang verbunden, der mehr als 400 Jahre lang für Besucher gesperrt war. Du beginnst in der Residenz, wo die Fürsterzbischöfe ihre Gäste empfingen. Die Räume sind prächtig: Stuck, Fresken, Kristalllüster und Wandteppiche. Im Rittersaal und im Konferenzsaal spielte der junge Mozart vor dem Erzbischof.

Im Obergeschoss liegt die Residenzgalerie mit europäischer Malerei aus dem 16. bis 19. Jahrhundert, darunter Werke von Rembrandt und Rubens.

## Über den Dombögen
Dann gehst du hinaus auf die Terrasse über den Dombögen. Unter dir liegt der Domplatz, gegenüber die Fassade des Doms. Hier verstehst du, wie die Erzbischöfe ihre Stadt geplant haben: Plätze, Bögen und Kirchen als großes Bühnenbild.

## Im Dom und in St. Peter
Der Weg führt weiter auf die Orgelempore des Doms, von wo du von oben in den riesigen Kirchenraum schaust. Danach kommst du ins Dommuseum mit Kirchenschätzen und einer barocken Kunst- und Wunderkammer voller Kuriositäten. Am Ende erreichst du das Museum St. Peter mit Schätzen aus dem ältesten Kloster im deutschen Sprachraum.`},
{id:7, q:"Salzburger Dom", n:"Salzburger Dom", c:"tempel", lat:47.79786, lon:13.04663, m:30, r:3,
 wp:["de:Salzburger Dom"], o:[SB_TS, ["Salzburger Dom","https://www.salzburger-dom.at/"]],
 s:"Der gewaltige Barockdom mit der grünen Kuppel und den zwei Türmen wurde 1628 geweiht. Hier wurde Mozart getauft, und vor seiner Fassade wird jeden Sommer der „Jedermann“ gespielt.",
 t:"Eintritt frei, um einen kleinen Beitrag wird gebeten. Schau dir am Domplatz die Mariensäule von der Mitte des Dombogens aus an: Dann sieht es aus, als würden die Engel an der Fassade Maria krönen.",
 l:`## Auf dem Domplatz
Du stehst auf dem Domplatz, an drei Seiten von Arkaden umschlossen. In der Mitte steht die Mariensäule, 1771 von den Brüdern Hagenauer geschaffen. Geh einmal zum mittleren Bogen am Eingang des Platzes und schau von dort: Dann sieht es so aus, als hielten die Engel auf dem Dachgiebel eine Krone genau über Marias Kopf.

Jeden Sommer wird hier seit 1920 der „Jedermann“ von Hugo von Hofmannsthal gespielt, das Stück vom Sterben des reichen Mannes. Es eröffnete die ersten Salzburger Festspiele und ist bis heute ihr Herzstück.

## Die Geschichte
Schon um 774 weihte Bischof Virgil hier einen ersten Dom. Er brannte mehrmals, zuletzt 1598. Erzbischof Wolf Dietrich ließ die Reste abreißen, und sein Nachfolger Markus Sittikus beauftragte den Italiener Santino Solari mit einem Neubau. 1628 wurde der Dom geweiht, mit einem Fest, das eine Woche dauerte.

Im Zweiten Weltkrieg traf 1944 eine Bombe die Kuppel, sie stürzte ein. 1959 war der Dom wieder aufgebaut. Daran erinnern die drei Bronzetore am Eingang von 1957 und 1958, sie heißen Glaube, Liebe und Hoffnung.

## Im Inneren
Drinnen ist der Dom hell, weiß und mit Stuck überzogen, darüber die hohe Kuppel. Links vom Eingang steht das romanische Taufbecken aus Bronze. Darin wurde Mozart am 28. Januar 1756 getauft, einen Tag nach seiner Geburt. Später war er hier Hoforganist, und viele seiner Kirchenwerke erklangen zuerst in diesem Raum. Der Dom hat mehrere Orgeln, die manchmal zusammen gespielt werden, wie zu Mozarts Zeiten.`},
{id:8, q:"Kapitelplatz, Salzburg", n:"Kapitelplatz", c:"streetart", lat:47.79722, lon:13.04680, m:10, r:2, sc:1,
 wp:["de:Kapitelplatz (Salzburg)"], o:[SB_TS, ["Salzburg Foundation: Kunstprojekt","https://www.salzburgfoundation.at/"]],
 s:"Auf dem Platz hinter dem Dom steht ein Mann auf einer riesigen goldenen Kugel, die Skulptur „Sphaera“ von Stephan Balkenhol. Daneben spielen Salzburger auf dem großen Bodenschach, darüber thront die Festung.",
 t:"Hier ist die Talstation der Festungsbahn ganz nah. Die Pferdeschwemme am Rand des Platzes heißt Kapitelschwemme, hier wurden früher die Pferde der Domherren getränkt.",
 l:`## Die goldene Kugel
Seit 2007 steht auf dem Kapitelplatz die „Sphaera“ des deutschen Bildhauers Stephan Balkenhol: eine goldene Kugel mit gut acht Metern Durchmesser, und oben darauf ein Mann in weißem Hemd und schwarzer Hose, der in die Ferne blickt. Sie gehört zu einem Kunstprojekt, bei dem Künstler jedes Jahr ein Werk für einen Ort in der Altstadt schufen.

Viele Salzburger fanden die Kugel anfangs seltsam, heute gehört sie zum Stadtbild. Und sie ist ein beliebtes Fotomotiv mit der Festung im Hintergrund.

## Schach und Schwemme
Gleich daneben ist ein großes Schachbrett in den Boden gelegt. Wenn es nicht regnet, spielen hier Salzburger mit kniehohen Figuren, und Zuschauer geben Ratschläge.

Am südöstlichen Rand des Platzes steht die Kapitelschwemme, eine Pferdetränke von 1732. Neptun mit dem Dreizack reitet auf einem Seepferd. Hier tränkten die Domherren ihre Pferde. Von hier aus ist es nicht weit zur Festungsbahn, die dich in einer Minute nach oben bringt.`},
{id:9, q:"Petersfriedhof, Salzburg", n:"Stift St. Peter und Petersfriedhof", c:"tempel", lat:47.79672, lon:13.04545, m:40, r:3, sc:1,
 wp:["de:Erzabtei St. Peter (Salzburg)","de:Petersfriedhof (Salzburg)"], o:[SB_TS, ["Erzabtei St. Peter","https://www.erzabtei.at/"]],
 s:"Das älteste bestehende Kloster im deutschen Sprachraum, gegründet um 696 vom heiligen Rupert. Der Friedhof mit seinen schmiedeeisernen Grabkreuzen lehnt am Mönchsberg, darüber liegen Katakomben im Fels.",
 t:"Der Friedhof ist frei zugänglich und sehr ruhig. Die Katakomben kosten wenig Eintritt. Nebenan liegt das Stiftskulinarium, gerne als ältestes Restaurant Europas bezeichnet.",
 l:`## Das Kloster
Um das Jahr 696 kam der heilige Rupert, ein fränkischer Bischof, nach Salzburg und gründete hier ein Kloster. Aus ihm wuchs die Stadt. St. Peter ist das älteste bestehende Kloster im deutschen Sprachraum, und bis heute leben hier Benediktinermönche.

Die Stiftskirche war ursprünglich romanisch. Im 18. Jahrhundert bekam sie ein prächtiges Rokoko-Kleid in Weiß, Grün und Gold. Ein Denkmal im Inneren erinnert an Michael Haydn, Hofmusiker in Salzburg und Bruder des berühmten Joseph Haydn.

## Der Petersfriedhof
Der Friedhof gilt als einer der schönsten der Welt. Arkaden mit Gruften umgeben ihn, die Gräber sind mit schmiedeeisernen Kreuzen und Blumen geschmückt. Hier liegen Salzburger Familien seit Jahrhunderten, auch Mozarts Schwester Nannerl. Der Friedhof inspirierte die Fluchtszene in „The Sound of Music“, gedreht wurde sie aber im Studio.

## Die Katakomben
In den Felsen des Mönchsbergs sind Räume gehauen, die man Katakomben nennt. Über Treppen kommst du zur Gertraudenkapelle und weiter hinauf zur Maximuskapelle. Wie alt sie sind, weiß niemand genau, wohl frühchristlich oder frühmittelalterlich. Von oben blickst du über den Friedhof auf die Dächer der Stadt.

Gleich neben dem Kloster liegt das Stiftskulinarium St. Peter. Schon im Jahr 803 wird hier ein Weinkeller erwähnt, darum gilt es als eines der ältesten Gasthäuser Europas.`},
{id:10, q:"Stiftsbäckerei St. Peter", n:"Stiftsbäckerei St. Peter", c:"essen", lat:47.79692, lon:13.04596, m:10, r:1, g:1, fk:["sweet","snack"],
 wp:[], o:[["Tourismus Salzburg: Stiftsbäckerei St. Peter","https://salzburg.info/de/kulinarik-shopping/traditionsbetriebe/stiftsbaeckerei-st-peter"], ["Tourismus Salzburg: Almkanal","https://www.salzburg.info/de/reiseinfos/salzburg-a-z/almkanal-historischer-wasserweg-zwischen-koenigsseeache-und-salzburg_az_7149"]],
 s:"Die älteste Bäckerei der Stadt backt ihr Sauerteigbrot noch im Holzofen. Neben der Tür dreht sich ein Wasserrad im Almkanal, der seit dem 12. Jahrhundert unter dem Mönchsberg hindurch in die Stadt fließt.",
 t:"Montag und Sonntag zu, Samstag nur vormittags. Nimm ein Stück vom Bauernbrot oder ein Vinschgerl mit auf den Weg. Oft gibt es Schlangen, aber es geht schnell.",
 l:`## Am Wasserrad
Du stehst an einem kleinen Durchgang zwischen Kapitelplatz und Petersfriedhof. Hier dreht sich ein großes Wasserrad. Das Wasser kommt aus dem Almkanal, dem ältesten erhaltenen Wasserweg seiner Art in Mitteleuropa. Zwischen 1137 und 1143 trieben Bergleute für das Kloster St. Peter einen Stollen durch den Fels unter Mönchsberg und Festungsberg, um Wasser aus dem Süden in die Stadt zu holen.

Das Wasser trieb Mühlen, Sägen und Schmieden, löschte Brände und spülte die Gassen. Das Kloster baute am Ausgang des Stollens eine Mühle und daneben die Bäckerei. Das Rad, das du heute siehst, wurde nach alten Vorbildern wieder aufgebaut.

## In der Backstube
Die Bäckerei wird schon im 12. Jahrhundert erwähnt. Gebacken wird bis heute im alten Holzofen, mit natürlichem Sauerteig. Das große runde Brot hält lange frisch. Daneben gibt es Vinschgerl, kleine würzige Fladen, und süße Brioche. Die Auswahl ist klein, aber genau das macht den Reiz aus.

Einmal im Jahr, Anfang September, wird der Almkanal für ein paar Tage abgelassen. Dann kann man bei der Almabkehr durch den alten Stollen gehen.`},
{id:11, q:"Franziskanerkirche, Salzburg", n:"Franziskanerkirche", c:"tempel", lat:47.79818, lon:13.04408, m:15, r:2, g:1,
 wp:["de:Franziskanerkirche (Salzburg)"], o:[SB_TS],
 s:"Von außen schlicht, innen ein Erlebnis: Du trittst aus einem dunklen romanischen Langhaus in einen hellen gotischen Chor mit schlanken Säulen. In der Mitte thront eine Madonna von Michael Pacher.",
 t:"Geh langsam vom Eingang nach vorne und achte darauf, wie es heller wird. Eintritt frei.",
 l:`## Vom Dunkel ins Licht
Die Franziskanerkirche ist die älteste Kirche der Altstadt, die noch weitgehend ihre alte Gestalt hat. Das Langhaus ist romanisch, aus dem 13. Jahrhundert: dicke Pfeiler, wenig Licht, gedrungene Bögen. Dann öffnet sich der Raum in den gotischen Hallenchor aus dem 15. Jahrhundert. Er ist hoch, hell und von schlanken Säulen getragen, die oben wie Palmen in das Gewölbe auslaufen.

Gebaut hat den Chor der Baumeister Hans von Burghausen, einer der großen Architekten der Spätgotik. Der Gegensatz zwischen dunklem Schiff und lichtem Chor sollte zeigen, wie der Weg vom Irdischen zum Himmel führt.

## Die Madonna
Im Hochaltar sitzt eine Madonna von Michael Pacher, dem berühmten Tiroler Bildhauer und Maler. Pacher schuf ab 1484 einen großen gotischen Flügelaltar für diese Kirche. Im Barock wurde er abgebaut, nur die Madonna blieb. Der Baumeister Johann Bernhard Fischer von Erlach setzte sie um 1709 in einen neuen barocken Altar. Ihr Kind ist eine spätere Ergänzung.

Die Kirche war lange die Stadtpfarrkirche der Salzburger Bürger, und durch einen Gang war sie mit der Residenz verbunden, sodass der Erzbischof trockenen Fußes zur Messe kam.`},
{id:12, q:"Festung Hohensalzburg", n:"Festung Hohensalzburg", c:"kolonial", lat:47.79497, lon:13.04726, m:120, r:3, sc:1,
 wp:["de:Festung Hohensalzburg","de:Festungsbahn Salzburg"], o:[SB_TS, ["Festung Hohensalzburg (Burgen Salzburg)","https://www.salzburg-burgen.at/de/festung-hohensalzburg/"]],
 s:"Die Festung über der Stadt ist eine der größten erhaltenen Burgen Mitteleuropas. Seit 1077 wurde sie immer weiter ausgebaut. Oben warten Fürstenzimmer, Museen und ein weiter Blick auf Stadt und Alpen.",
 t:"Mit der Festungsbahn bist du in einer Minute oben, zu Fuß über den Festungsgasse-Weg in 20 Minuten. Am Morgen ist es ruhig. Abends finden in der Festung oft Konzerte statt.",
 l:`## Der Weg hinauf
Die Festungsbahn fährt seit 1892 vom Festungsgassl hinauf. Sie ist nur knapp 200 Meter lang, überwindet aber fast 100 Höhenmeter und ist die älteste noch fahrende Standseilbahn Österreichs. Wenn du zu Fuß gehst, führt dich der Weg an Mauern und Toren vorbei, und du siehst, wie gut die Burg geschützt war.

## Die Geschichte
1077 ließ Erzbischof Gebhard hier eine erste Burg bauen. Es war die Zeit des Investiturstreits, und der Erzbischof stand auf der Seite des Papstes gegen den Kaiser. Er brauchte einen sicheren Ort. Über die Jahrhunderte bauten seine Nachfolger die Burg immer weiter aus, mit Türmen, Basteien und Mauern.

Ihre heutige Gestalt verdankt sie vor allem Erzbischof Leonhard von Keutschach, der um 1500 regierte. Sein Wappen zeigt eine Rübe. Du findest es an vielen Stellen der Festung, insgesamt 58 Mal. Erobert wurde die Burg nie. Als 1800 die Truppen Napoleons kamen, wurde sie kampflos übergeben.

## In der Burg
Das Schönste sind die Fürstenzimmer aus der Zeit Keutschachs. In der Goldenen Stube glänzen vergoldete Schnitzereien, ein prächtiger Kachelofen und ein Himmel aus blauen und goldenen Ornamenten. Im Goldenen Saal finden heute Konzerte statt.

Achte auf den „Salzburger Stier“, eine Orgel aus dem Jahr 1502, die nur Akkorde spielen kann. Sie brummt so tief, dass die Salzburger sie mit einem Stier verglichen. Sie spielt bis heute, meist nach dem Glockenspiel.

## Oben auf der Bastei
Geh zum Schluss auf die Aussichtsterrassen. Im Norden liegt dir die Altstadt mit ihren Kuppeln zu Füßen, die Salzach, der Kapuzinerberg. Im Süden siehst du die Berge, den Untersberg und bei klarer Sicht weit ins Salzburger Land.`},
{id:13, q:"Stift Nonnberg, Salzburg", n:"Stift Nonnberg", c:"tempel", lat:47.79611, lon:13.05167, m:20, r:2, g:1,
 wp:["de:Stift Nonnberg"], o:[SB_TS, ["Benediktinenabtei Nonnberg","https://www.benediktinen-nonnberg.at/"]],
 s:"Das älteste bestehende Frauenkloster nördlich der Alpen, gegründet um 714. Hier war Maria Kutschera Novizin, bevor sie Georg von Trapp heiratete, die Geschichte hinter „The Sound of Music“.",
 t:"Der Weg von der Festung oder über die Nonnbergstiege ist ruhig und schön. Die Kirche ist tagsüber offen. Im Klosterladen gibt es Kräuterlikör und Liköre der Schwestern.",
 l:`## Das Kloster
Um 714 gründete der heilige Rupert auf diesem Felsen unterhalb der Festung ein Kloster für Frauen. Die erste Äbtissin war seine Verwandte Erentrudis. Seitdem leben hier ununterbrochen Benediktinerinnen, über 1300 Jahre lang. Kein anderes Frauenkloster nördlich der Alpen besteht so lange.

Die Kirche, die du heute siehst, ist spätgotisch, nach einem Brand im 15. Jahrhundert neu gebaut. Unter dem Chor liegt eine Krypta, in der die heilige Erentrudis verehrt wird. Im Nonnenchor, der für Besucher meist nicht zugänglich ist, sind romanische Wandmalereien aus dem 12. Jahrhundert erhalten.

## Maria von Trapp
1924 trat hier die junge Maria Kutschera als Kandidatin ein. Sie wurde als Hauslehrerin zur Familie des Witwers Georg von Trapp geschickt, der sieben Kinder hatte. Die beiden verliebten sich und heirateten am 26. November 1927 in dieser Kirche. Später floh die Familie vor den Nationalsozialisten in die USA und wurde als Trapp Family Singers bekannt.

Aus ihrer Geschichte entstand das Musical und 1965 der Film „The Sound of Music“. Die Hochzeitsszene im Film wurde allerdings in Mondsee gedreht. Wenn du still in der Kirche sitzt und die Schwestern beim Chorgebet hörst, verstehst du, warum Maria diesen Ort nie vergaß.`},
{id:14, q:"Kollegienkirche, Salzburg", n:"Universitätsplatz und Kollegienkirche", c:"essen", lat:47.79925, lon:13.04320, m:20, r:2, fk:["street","snack"],
 wp:["de:Kollegienkirche (Salzburg)","de:Universitätsplatz (Salzburg)"], o:[SB_TS],
 s:"Auf dem Universitätsplatz ist von Montag bis Samstag der Grünmarkt mit Obst, Käse, Brot und Würstelstand. Darüber erhebt sich die Kollegienkirche, ein Meisterwerk von Fischer von Erlach.",
 t:"Probier am Würstelstand eine Bosna oder Käsekrainer. Samstagvormittag ist am meisten los. Von hier siehst du die Rückseite von Mozarts Geburtshaus.",
 l:`## Der Grünmarkt
Der Universitätsplatz ist der Markt der Salzburger. An den Ständen gibt es Obst und Gemüse aus der Umgebung, Bergkäse, Speck, Brot, Blumen und im Herbst frisch gebratene Maroni. Die Salzburger kaufen hier ein, trinken einen Kaffee oder stehen am Würstelstand. Der Markt ist von Montag bis Samstag, samstags ist er am größten.

Schau auf die Häuser am Platz. Die Rückseiten der Getreidegasse-Häuser haben hier ihre Fassaden, darunter auch das gelbe Geburtshaus Mozarts. Durch die Durchhäuser gelangst du direkt in die Getreidegasse.

## Die Kollegienkirche
An der Südseite steht die Kollegienkirche, die Universitätskirche. Gebaut wurde sie von 1696 bis 1707 nach Plänen von Johann Bernhard Fischer von Erlach, dem großen Baumeister des österreichischen Barock, der später in Wien die Karlskirche baute. Die Fassade schwingt nach außen, mit Türmen und Figuren, und wirkt wie eine Bühne.

Innen ist die Kirche ungewöhnlich hell und fast schmucklos weiß. Alles lenkt den Blick zum Hochaltar mit einer Strahlenglorie und Wolken aus Stuck. Bei den Festspielen wird die Kirche manchmal als Konzertraum genutzt.`},
{id:15, q:"Felsenreitschule, Salzburg", n:"Festspielhäuser und Felsenreitschule", c:"kolonial", lat:47.79810, lon:13.04190, m:15, r:2,
 wp:["de:Felsenreitschule","de:Salzburger Festspiele"], o:[SB_TS, ["Salzburger Festspiele","https://www.salzburgerfestspiele.at/"]],
 s:"In der Hofstallgasse stehen die Spielstätten der Salzburger Festspiele: das Große Festspielhaus, das Haus für Mozart und die Felsenreitschule mit ihren in den Mönchsberg gehauenen Arkaden.",
 t:"Außerhalb der Festspielzeit gibt es Führungen durch die Häuser. Während der Festspiele im Juli und August lohnt es sich, abends die Gäste in Abendkleid und Tracht zu beobachten.",
 l:`## Die Festspiele
1920 gründeten der Dichter Hugo von Hofmannsthal, der Theatermann Max Reinhardt und der Komponist Richard Strauss die Salzburger Festspiele. Nach dem Ersten Weltkrieg sollten Musik und Theater Europa wieder verbinden. Heute sind sie das berühmteste Musik- und Theaterfestival der Welt, jeden Sommer von Ende Juli bis Ende August.

## Die Häuser
Die Festspielhäuser stehen in den ehemaligen Hofstallungen der Erzbischöfe. Das Große Festspielhaus wurde 1960 eröffnet, gebaut von Clemens Holzmeister. Seine Bühne ist eine der breitesten der Welt, und ein Teil des Hauses ist in den Mönchsberg gesprengt. Daneben liegt das Haus für Mozart, das kleinere Haus für Opern.

## Die Felsenreitschule
Das Besondere ist die Felsenreitschule. 1693 entstand hier ein Steinbruch am Mönchsberg, aus dem Material für den Dom kam. Dann wurde er zur Reitschule der Erzbischöfe. In den Fels gehauen sind drei Reihen mit Arkaden, insgesamt 96 Bögen. Von dort sahen die Zuschauer den Reitern und Tierhetzen zu.

Max Reinhardt entdeckte den Raum als Theater. Heute ist er mit einem beweglichen Dach überspannt. Im Film „The Sound of Music“ singt die Familie Trapp hier beim Festival und flieht danach.`},
{id:16, q:"Pferdeschwemme, Herbert-von-Karajan-Platz, Salzburg", n:"Pferdeschwemme", c:"streetart", lat:47.79937, lon:13.04041, m:10, r:2, sc:1,
 wp:["de:Pferdeschwemme (Salzburg)"], o:[SB_TS],
 s:"Eine prächtige Pferdetränke aus dem Barock: Ein Rossbändiger zähmt ein steigendes Pferd, dahinter zeigen Fresken galoppierende Rösser. Hier wurden die Pferde der Erzbischöfe gewaschen.",
 t:"Gleich daneben beginnt der Weg durch das Neutor, einen Tunnel durch den Mönchsberg. Gute Fotos gelingen am Vormittag, wenn die Sonne auf die Fresken fällt.",
 l:`## Die Schwemme
Die Erzbischöfe hielten viele Pferde, ihre Stallungen lagen gleich nebenan, wo heute die Festspielhäuser stehen. Hier wurden die Pferde gewaschen und getränkt. 1693 entstand die Schwemme, um 1695 kam die Figurengruppe von Michael Bernhard Mandl dazu: ein Mann, der ein wildes, steigendes Pferd am Zügel hält.

Hinter dem Becken sind die Wände bemalt. Die Fresken von 1732 zeigen edle Pferde verschiedener Rassen, wie in einem Bilderbuch. Die Erzbischöfe waren stolz auf ihr Gestüt.

## Am Neutor
Gleich neben der Pferdeschwemme führt das Neutor, auch Sigmundstor genannt, durch den Mönchsberg. Der Tunnel wurde 1764 bis 1767 durch den Fels gehauen, damit die Stadt einen kurzen Weg in den Westen bekam. Über dem Tor auf der Stadtseite siehst du ein Relief von Erzbischof Sigismund von Schrattenbach, darunter steht auf Latein: „Die Felsen sprechen von dir“.`},
{id:17, q:"Museum der Moderne Mönchsberg", n:"Mönchsberg und Museum der Moderne", c:"aussicht", lat:47.80081, lon:13.03846, m:60, r:3, sc:1,
 wp:["de:Museum der Moderne Salzburg","de:Mönchsberg"], o:[SB_TS, ["Museum der Moderne Salzburg","https://www.museumdermoderne.at/"]],
 s:"Der MönchsbergAufzug bringt dich in Sekunden aus der Gstättengasse hinauf. Oben stehen das Museum der Moderne und die Terrasse mit dem wohl schönsten Blick auf Altstadt und Festung.",
 t:"Der Blick ist am späten Nachmittag und zum Sonnenuntergang am schönsten. Von oben kannst du über den Waldweg zur Festung gehen, etwa 30 Minuten.",
 l:`## Mit dem Aufzug hinauf
Seit 1890 fährt hier ein Aufzug auf den Mönchsberg. Früher war er ein Stahlgerüst an der Felswand, seit 1948 fahren die Kabinen innen im Berg. In wenigen Sekunden bist du rund 60 Meter höher.

Oben trittst du auf eine Terrasse, und die ganze Altstadt liegt vor dir: die Kuppeln von Dom und Kollegienkirche, die Türme, die Salzach, dahinter Kapuzinerberg und Gaisberg, und rechts die Festung. Das ist der klassische Postkartenblick auf Salzburg.

## Das Museum
An der Stelle des alten Café Winkler steht seit 2004 das Museum der Moderne, ein schlichter Kubus aus hellem Marmor. Es zeigt Kunst des 20. und 21. Jahrhunderts, Fotografie und wechselnde Ausstellungen. Im Restaurant M32 kannst du mit Blick über die Stadt essen.

## Der Berg
Der Mönchsberg ist ein langer Felsrücken, oben bewaldet und ruhig. Wege führen durch den Wald, vorbei an alten Mauern und Türmen der Stadtbefestigung, bis zur Festung im Osten oder nach Mülln im Norden, wo das Augustiner Bräustübl wartet. Oben wohnen nur wenige Menschen in alten Villen. Kaum zu glauben, dass du mitten in der Stadt bist.`},
{id:18, q:"Richterhöhe, Mönchsberg, Salzburg", n:"Richterhöhe und Bürgerwehr", c:"spaziergang", lat:47.79368, lon:13.04032, m:45, r:1, g:1, sc:1,
 wp:["de:Bürgerwehr (Salzburg)","de:Mönchsberg"], o:[SB_TS],
 s:"Ein stiller Waldspaziergang auf dem Mönchsberg führt zur Richterhöhe mit Blick nach Süden auf die Berge und zur Bürgerwehr, einer mittelalterlichen Mauer mit acht Türmen.",
 t:"Vom Museum der Moderne sind es etwa 15 Minuten. Nimm dir Zeit, hier oben ist kaum jemand. Im Herbst leuchten die Buchen.",
 l:`## Auf dem Weg
Vom Museum der Moderne folgst du dem Weg nach Süden in den Wald. Nach wenigen Minuten bist du weit weg vom Trubel der Altstadt. Rechts und links stehen alte Bäume, dazwischen tauchen Mauern und Wehrgänge auf.

## Die Richterhöhe
Die Richterhöhe ist ein Aussichtspunkt mit einem kleinen Turm. Von hier blickst du nicht auf die Altstadt, sondern nach Süden: auf die Wiesen von Leopoldskron, den Untersberg und bei klarer Sicht bis zu den Gipfeln der Berchtesgadener Alpen. Auf einer Bank kannst du einfach sitzen und schauen.

## Die Bürgerwehr
Etwas weiter westlich liegt die Bürgerwehr. Sie wurde 1487 und 1488 als Teil der Stadtmauer gebaut und danach zu einer Anlage mit acht Türmen erweitert. Sie sollte die Stadt von Westen schützen, wo der Mönchsberg flach abfällt. Der breite Graben davor wurde 2023 freigelegt.

Die Mauern sind ein Zeugnis davon, wie sehr die Salzburger Erzbischöfe sich vor Angriffen fürchteten. Heute sind sie ein Ort für Spaziergänger und Läufer. Über den Weg zurück oder hinunter nach Mülln kommst du direkt zum Augustiner Bräustübl.`},
{id:19, q:"Mirabellgarten, Salzburg", n:"Mirabellgarten", c:"spaziergang", lat:47.80450, lon:13.04200, m:30, r:3, sc:1,
 wp:["de:Mirabellgarten"], o:[SB_TS],
 s:"Der barocke Garten mit Blumenbeeten, Statuen, Pegasusbrunnen und Heckentheater hat den berühmtesten Blick auf Dom und Festung. Hier sang Maria mit den Kindern „Do-Re-Mi“.",
 t:"Eintritt frei, täglich offen. Den klassischen Blick hast du vom Nordende der großen Beete Richtung Süden. Im Zwerglgarten stehen lustige Steinfiguren.",
 l:`## Der Garten
Der Mirabellgarten gehört zum Schloss Mirabell. Er wurde um 1690 unter Erzbischof Johann Ernst von Thun nach Plänen von Johann Bernhard Fischer von Erlach angelegt und später verändert. Die Beete sind streng geometrisch, im Sommer leuchten sie in allen Farben. Am Ende der Achse siehst du über die Stadt hinweg Dom und Festung, wie gemalt.

Rundherum stehen Figuren aus der griechischen Sage: Paris, Helena, Herkules, Aeneas. Sie sind paarweise aufgestellt und zeigen, wie die Elemente Feuer, Wasser, Luft und Erde gezähmt werden.

## Pegasus und Zwerge
Im Westen steht der Pegasusbrunnen mit dem geflügelten Pferd. An seinen Stufen hüpfen Maria und die Kinder in „The Sound of Music“ beim Lied „Do-Re-Mi“. Gleich daneben liegt das Heckentheater, eine Bühne aus geschnittenen Hecken, eines der ältesten seiner Art.

Lustig ist der Zwerglgarten. Dort stehen Figuren kleinwüchsiger Menschen aus Stein, um 1690 geschaffen. Damals waren solche Figuren in Mode. Später galten sie als geschmacklos und wurden verkauft, heute stehen viele wieder hier. Kinder lieben sie, und Salzburger sagen, wer ihnen über den Kopf streicht, hat Glück.`},
{id:20, q:"Schloss Mirabell, Salzburg", n:"Schloss Mirabell", c:"kolonial", lat:47.80554, lon:13.04180, m:20, r:2,
 wp:["de:Schloss Mirabell"], o:[SB_TS, ["Stadt Salzburg: Schloss Mirabell","https://www.stadt-salzburg.at/schloss-mirabell/"]],
 s:"Wolf Dietrich ließ das Schloss 1606 für seine Geliebte Salome Alt bauen. Heute sitzt hier der Bürgermeister. Das Treppenhaus mit tanzenden Putten und der Marmorsaal, wo Mozart spielte, sind zu besichtigen.",
 t:"Marmorsaal und Treppenhaus sind werktags meist frei zugänglich, außer bei Trauungen. Abends gibt es hier Kammerkonzerte.",
 l:`## Eine Liebesgeschichte
Erzbischof Wolf Dietrich von Raitenau lebte mit Salome Alt, der Tochter eines Salzburger Kaufmanns, zusammen, obwohl er als Geistlicher nicht heiraten durfte. Sie hatten mehr als zehn Kinder. 1606 ließ er für sie vor der Stadt ein Schloss bauen, das Schloss Altenau.

Doch Wolf Dietrich stürzte. Nach einem Streit mit Bayern wurde er 1612 abgesetzt und verbrachte den Rest seines Lebens als Gefangener auf der Festung. Sein Nachfolger Markus Sittikus vertrieb Salome und gab dem Schloss den Namen Mirabell, nach dem italienischen „mirabile“ und „bella“, wunderbar und schön.

## Das Schloss heute
Von 1721 bis 1727 baute Johann Lukas von Hildebrandt das Schloss im Barockstil um. 1818 zerstörte ein Stadtbrand große Teile, danach wurde es schlichter wiederaufgebaut. Erhalten blieben das Treppenhaus und der Marmorsaal.

Das Treppenhaus ist ein Kunstwerk: Auf dem Geländer klettern und tanzen Putten aus Marmor, geschaffen von Georg Raphael Donner. Oben liegt der Marmorsaal, ganz in rotem und weißem Marmor mit Gold. Hier spielte der junge Mozart mit seinem Vater und seiner Schwester vor dem Hof. Heute gilt er als einer der schönsten Trauungssäle der Welt, und abends finden hier Kammerkonzerte statt.`},
{id:21, q:"Mozart-Wohnhaus, Makartplatz, Salzburg", n:"Mozart-Wohnhaus", c:"museum", lat:47.80266, lon:13.04385, m:45, r:2, rain:1,
 wp:["de:Mozart-Wohnhaus"], o:[SB_TS, ["Stiftung Mozarteum","https://mozarteum.at/museen/"]],
 s:"1773 zog Familie Mozart in das geräumige Tanzmeisterhaus am Makartplatz. Hier komponierte Wolfgang viele Sinfonien und Konzerte. Das Museum zeigt seinen Hammerflügel und erzählt mit Audioguide sein Leben.",
 t:"Ruhiger als das Geburtshaus. Der Audioguide ist inklusive und gut. Gegenüber liegt das Landestheater.",
 l:`## Das Tanzmeisterhaus
Die Wohnung in der Getreidegasse wurde zu eng, die Kinder waren erwachsen. 1773 zog die Familie Mozart über die Salzach in das Tanzmeisterhaus am heutigen Makartplatz. Der Name kommt von einem Tanzmeister, der hier früher dem Adel Tanzunterricht gab. Der große Tanzsaal mit acht Zimmern bot endlich Platz für Konzerte und Besuch.

Hier lebte Wolfgang bis 1781, dann ging er nach Wien. Sein Vater Leopold wohnte hier bis zu seinem Tod 1787.

## Was Mozart hier schrieb
In diesen Jahren entstanden viele Werke: Sinfonien, die Violinkonzerte, Klavierkonzerte, Messen für den Dom. Mozart war Konzertmeister am Hof, fühlte sich aber vom Erzbischof Colloredo eingeengt. 1777 reiste er mit seiner Mutter nach Paris, um eine bessere Stelle zu finden. Dort starb seine Mutter. Er kam enttäuscht zurück.

## Das Museum
Im Krieg wurde das Haus 1944 von Bomben getroffen und schwer beschädigt. Die Stiftung Mozarteum baute es auf und eröffnete es 1996 als Museum. Im Tanzmeistersaal steht Mozarts Hammerflügel, Bilder zeigen die Familie. Ein Audioguide mit Musik führt dich durch Wolfgangs Leben, die Reisen und die Briefe an seinen Vater.`},
{id:22, q:"Marko-Feingold-Steg, Salzburg", n:"Marko-Feingold-Steg und Salzachufer", c:"spaziergang", lat:47.80176, lon:13.04218, m:20, r:2, sc:1,
 wp:["de:Marko-Feingold-Steg","de:Marko Feingold"], o:[SB_TS, ["Stadt Salzburg: Marko Feingold","https://www.stadt-salzburg.at/fileadmin/landingpages/stadtgeschichte/marko_feingold_seite/ausstellung_2025_salzburg_museum/samu25_feingoldsteg_de_web.pdf"]],
 s:"Die Fußgängerbrücke voller Liebesschlösser hieß früher Makartsteg. Seit 2021 trägt sie den Namen von Marko Feingold, der vier Konzentrationslager überlebte. Von hier siehst du die Altstadt mit Festung über der Salzach.",
 t:"Am Abend leuchten Festung und Kuppeln. Die Uferwege rechts der Salzach eignen sich für einen Spaziergang flussabwärts bis Mülln. Viele Salzburger sagen noch Makartsteg.",
 l:`## Auf dem Steg
Die Fußgängerbrücke verbindet die Altstadt mit dem Makartplatz. Verliebte hängen hier seit Jahren Schlösser an das Gitter, als Zeichen ewiger Liebe. Tausende sind es, und die Stadt lässt sie hängen.

Bleib in der Mitte stehen und schau flussaufwärts. Vor dir liegt die Altstadt mit den Kuppeln, darüber die Festung. Das ist einer der schönsten Blicke Salzburgs, besonders am Abend, wenn die Lichter angehen.

## Marko Feingold
Lange hieß die Brücke Makartsteg, nach dem Salzburger Maler Hans Makart. 2021 bekam sie einen neuen Namen. Marko Feingold war Jude und überlebte die Konzentrationslager Auschwitz, Neuengamme, Dachau und Buchenwald. Nach dem Krieg kam er nach Salzburg und half tausenden jüdischen Flüchtlingen auf ihrem Weg nach Palästina. Jahrzehntelang leitete er die Israelitische Kultusgemeinde Salzburg und erzählte Schulklassen von seinem Leben. Er starb 2019 mit 106 Jahren. Der Steg erinnert an ihn und an die Pflicht, nicht zu vergessen.

## Die Salzach
Die Salzach kommt aus den Hohen Tauern und fließt bei Burghausen in den Inn. Ihr Name kommt vom Salz: Jahrhundertelang wurden hier Salzschiffe von Hallein flussabwärts gefahren. Das Salz machte die Erzbischöfe reich, und darum heißt die Stadt Salzburg.

An beiden Ufern laufen Promenaden mit Bänken. Im Sommer sitzen die Salzburger auf den Böschungen in der Sonne.`},
{id:23, q:"Sebastiansfriedhof, Salzburg", n:"Linzer Gasse und Sebastiansfriedhof", c:"tempel", lat:47.80452, lon:13.04722, m:25, r:2, g:1,
 wp:["de:Friedhof St. Sebastian (Salzburg)","de:Linzer Gasse (Salzburg)"], o:[SB_TS],
 s:"In der Altstadt rechts der Salzach liegt hinter der Sebastianskirche ein Friedhof im italienischen Stil. Hier ruhen Mozarts Vater, seine Witwe Constanze, der Arzt Paracelsus und Erzbischof Wolf Dietrich.",
 t:"Der Friedhof ist ein stiller Ort, mitten in der belebten Linzer Gasse. Der Eingang liegt durch den Torbogen neben der Kirche.",
 l:`## Die Linzer Gasse
Die Linzer Gasse ist die Hauptstraße der Altstadt auf der rechten Salzachseite. Sie war früher der Weg nach Linz und Wien. Heute ist sie Fußgängerzone, ruhiger als die Getreidegasse, mit kleinen Läden, Cafés und Eisdielen. Schau auch hier nach den schmiedeeisernen Schildern.

Beim Haus Nummer 14 führt ein Durchgang zur Kapuzinerberg-Stiege, dem steilen Weg hinauf auf den Stadtberg.

## Der Friedhof
Hinter der Sebastianskirche liegt der Friedhof, angelegt 1595 bis 1600 auf Wunsch von Erzbischof Wolf Dietrich. Er wollte einen Camposanto wie in Italien, einen Friedhof, der von Arkaden umgeben ist. In den Arkaden liegen Gruften reicher Familien.

In der Mitte steht die Gabrielskapelle, das Mausoleum von Wolf Dietrich, innen mit bunten Keramikfliesen ausgekleidet. Der Erzbischof wurde hier nach seinem Tod 1617 begraben.

## Die Gräber
Auf dem Weg zur Kapelle findest du das Grab der Familie Mozart. Hier liegen Mozarts Vater Leopold und Mozarts Witwe Constanze. Wolfgang selbst wurde in Wien begraben, die genaue Stelle ist nicht bekannt.

An der Kirchenmauer erinnert ein Grabmal an Paracelsus, den berühmten Arzt und Naturforscher. Er starb 1541 in Salzburg. Er gilt als einer der Väter der modernen Medizin.`},
{id:24, q:"Steingasse, Salzburg", n:"Steingasse", c:"viertel", lat:47.80090, lon:13.04900, m:20, r:2, g:1, sc:1,
 wp:["de:Steingasse (Salzburg)"], o:[SB_TS],
 s:"Eine schmale, mittelalterliche Gasse unter dem Kapuzinerberg. Im Haus Nummer 9 wurde Joseph Mohr geboren, der Dichter von „Stille Nacht“. Abends öffnen hier kleine Bars.",
 t:"Am Anfang der Gasse hast du durch einen Torbogen einen schönen Blick auf die Altstadt. Abends sind Darwin's, Pepe und die Weinbar Köchelverzeichnis gute Adressen.",
 l:`## Die alte Straße
Die Steingasse ist eine der ältesten Straßen Salzburgs. Sie führte schon im Mittelalter nach Süden, Richtung Italien, eingezwängt zwischen dem Fels des Kapuzinerbergs und der Salzach. Die Häuser sind schmal und hoch, die Gasse ist eng, und das Pflaster holprig.

Hier wohnten Handwerker, Fuhrleute und Färber, die das Wasser der Salzach brauchten. Am Eingang der Gasse steht ein altes Stadttor. Schau durch den Torbogen zurück: Vor dir liegen der Fluss und die Kuppeln der Altstadt, wie in einem Bilderrahmen.

## Stille Nacht
Im Haus Nummer 9 kam am 11. Dezember 1792 Joseph Mohr zur Welt. Er wuchs arm auf, wurde Priester und schrieb 1816 das Gedicht „Stille Nacht, heilige Nacht“. Zwei Jahre später, an Weihnachten 1818, wurde es in Oberndorf bei Salzburg zum ersten Mal gesungen, mit der Melodie von Franz Xaver Gruber. Heute ist es das bekannteste Weihnachtslied der Welt. Eine Tafel am Haus erinnert an ihn.

## Am Abend
Abends erwacht die Steingasse zu neuem Leben. In alten Gewölben öffnen Bars und Lokale, etwa die Weinbar Köchelverzeichnis mit österreichischen Weinen oder die Bar Darwin's. Es ist ein Lieblingsort der Salzburger für ein Glas zum Ausklang.`},
{id:25, q:"Kapuzinerkloster, Kapuzinerberg, Salzburg", n:"Kapuzinerberg", c:"aussicht", lat:47.80186, lon:13.04677, m:60, r:2, g:1,
 wp:["de:Kapuzinerberg","de:Kapuzinerkloster Salzburg"], o:[SB_TS],
 s:"Der Stadtberg rechts der Salzach ist ein Waldstück mitten in der Stadt. Oben steht das Kapuzinerkloster, dazu Aussichtspunkte auf Altstadt und Festung. Mit Glück siehst du Gämsen.",
 t:"Aufstieg über die Imbergstiege in der Steingasse oder durch den Durchgang Linzer Gasse 14. Gute Schuhe, viele Stufen. Die Aussicht an der Hettwer-Bastei ist am Nachmittag am besten.",
 l:`## Der Aufstieg
Der Kapuzinerberg ist der höchste der Stadtberge, etwa 640 Meter hoch. Vom Durchgang in der Linzer Gasse steigst du über Stufen hinauf, vorbei an kleinen Kapellen mit Szenen des Kreuzwegs. Bald hörst du den Lärm der Stadt nur noch von fern.

## Das Kloster
Oben steht das Kapuzinerkloster, um 1600 von Wolf Dietrich gebaut, an der Stelle eines alten Wehrturms, des Trompeterschlössls. Die Mönche leben hier bis heute. Die Kirche ist schlicht, wie es die Kapuziner wollen, aber das Tor hat schöne geschnitzte Holzflügel aus der Gotik.

## Stefan Zweig
Unterhalb des Klosters steht das Paschinger Schlössl. Hier lebte von 1919 bis 1934 der Schriftsteller Stefan Zweig. In diesem Haus schrieb er viele seiner Novellen und Biografien, und Gäste wie Thomas Mann und James Joyce kamen zu Besuch. Als die Nationalsozialisten erstarkten, verließ er Salzburg. Ein Denkmal erinnert an ihn.

## Die Aussicht
Folge den Wegen zur Hettwer-Bastei und zu den anderen Aussichtspunkten. Von hier siehst du auf die Altstadt mit der Festung von der anderen Seite. Wer leise ist, sieht vielleicht Gämsen, die auf dem Berg wild leben. Der Weg über die Mauerreste der alten Befestigung führt dich bis zum Franziski-Schlössl.`},
{id:26, q:"Augustiner Bräu Kloster Mülln, Salzburg", n:"Augustiner Bräu Mülln", c:"essen", lat:47.80557, lon:13.03329, m:60, r:3, fk:["bar","lokal"], open:"abends",
 wp:["de:Augustiner Bräu Kloster Mülln"], o:[SB_TS, ["Augustiner Bräu Kloster Mülln","https://www.augustinerbier.at/"]],
 s:"Österreichs größtes Bräustübl liegt in einem alten Kloster. Du holst deinen Steinkrug selbst aus dem Regal, spülst ihn am Brunnen und lässt ihn aus dem Holzfass füllen. Dazu gibt es Brezen, Würstel und Hendl aus den Ständen im Schmankerlgang.",
 t:"Werktags meist ab 15 Uhr, am Wochenende und an Feiertagen ab 14.30 Uhr offen. Im Sommer sitzt du im großen Biergarten unter Kastanien. Eigene Brotzeit darf mitgebracht werden.",
 l:`## Das Kloster
In Mülln, am Fuß des Mönchsbergs, kamen 1605 Augustinermönche aus München an. Sie fingen 1621 an, Bier zu brauen, und verkauften es zuerst an der Klosterpforte. Heute gehören Brauerei und Stübl zur Hälfte der Benediktinerabtei Michaelbeuern, und das Bier heißt noch immer Augustiner.

## So geht es
Das Bräustübl hat seine eigenen Regeln. Am Eingang nimmst du dir einen Steinkrug aus dem Regal, halb oder ganz. Du spülst ihn am Brunnen aus und zahlst an der Kasse. Dann gibst du ihn an der Schank ab, und der Schankbursche füllt ihn direkt aus dem Holzfass. Das Bier fließt ohne Kohlensäure-Druck, nur durch die Schwerkraft. Es ist ein Märzen, mild und süffig.

## Essen und Feiern
Im Schmankerlgang, einem langen Gang mit kleinen Ständen, gibt es Brezen, Radi, Würstel, Schweinsbraten, Steckerlfisch und Kuchen. Du kannst auch eigenes Essen mitbringen, das ist hier üblich.

Drinnen sind mehrere große Säle mit Holztischen, draußen ein Biergarten mit Kastanien und rund 1400 Plätzen. An den Tischen sitzen Studenten, Familien, ältere Herren und Touristen nebeneinander. Das ist Salzburger Gemütlichkeit. Im Advent gibt es ein eigenes Bockbier, in der Fastenzeit das Fastenbier.`},
{id:27, q:"Haus der Natur, Salzburg", n:"Haus der Natur", c:"museum", lat:47.80180, lon:13.03919, m:90, r:1, rain:1,
 wp:["de:Haus der Natur"], o:[SB_TS, ["Haus der Natur","https://www.hausdernatur.at/"]],
 s:"Das große Natur- und Technikmuseum zeigt Dinosaurier, ein Aquarium, Reptilien, den Weltraum und ein Science Center zum Ausprobieren. Ideal bei Regen.",
 t:"Plane mindestens zwei Stunden ein. Das Aquarium und der Reptilienzoo sind die Höhepunkte. Gleich neben dem Mönchsbergaufzug.",
 l:`## Ein Museum zum Staunen
Das Haus der Natur wurde 1924 gegründet und ist heute eines der meistbesuchten Museen Österreichs. Es liegt am Museumsplatz, gleich bei der Talstation des Mönchsbergaufzugs.

Auf mehreren Stockwerken findest du sehr unterschiedliche Welten. Im Aquarium schwimmen Fische aus Alpenseen und tropischen Riffen, im Reptilienzoo leben Schlangen, Echsen und Krokodile. In der Dinosaurierhalle stehen große Modelle der Urzeittiere.

## Mitmachen
Im Science Center darfst du alles anfassen: Wie entsteht Energie? Wie funktioniert der Körper? Wie fliegt ein Flugzeug? Daneben gibt es Ausstellungen über den Weltraum, über Kristalle aus den Hohen Tauern und über die Natur des Salzburger Landes. Bei schlechtem Wetter ist das Haus der Natur ein guter Ort, um Stunden zu verbringen.`},
{id:28, q:"Salzburger Marionettentheater", n:"Salzburger Marionettentheater", c:"museum", lat:47.80567, lon:13.04554, m:120, r:1, open:"abends",
 wp:["de:Salzburger Marionettentheater"], o:[SB_TS, ["Salzburger Marionettentheater","https://www.marionetten.at/"]],
 s:"Seit 1913 spielen hier Puppenspieler Opern wie „Die Zauberflöte“ mit Marionetten an Fäden. Ein Erlebnis für Erwachsene, nicht nur für Kinder. Die Puppenspielkunst ist immaterielles UNESCO-Kulturerbe in Österreich.",
 t:"Vorstellungen meist abends und an einigen Nachmittagen, nicht täglich. Karten vorher reservieren, vor allem in der Weihnachtszeit.",
 l:`## Das Theater
1913 gründete der Bildhauer Anton Aicher das Marionettentheater. Er schnitzte die ersten Figuren selbst. Sein Sohn Hermann und später seine Enkelin Gretl Aicher führten das Theater weiter und machten es weltberühmt, mit Tourneen bis nach Amerika und Japan.

Heute spielt das Theater im Gebäude des Hotels Mirabell an der Schwarzstraße, in einem schönen Saal mit Rängen und Logen.

## Die Aufführungen
Gespielt werden vor allem Opern: „Die Zauberflöte“, „Don Giovanni“ und „Figaros Hochzeit“ von Mozart, dazu „Der Nussknacker“ und „The Sound of Music“. Die Musik kommt von Aufnahmen berühmter Orchester. Über der Bühne stehen die Puppenspieler auf einer Brücke und führen die Figuren an langen Fäden. Bald vergisst du, dass es Puppen sind.

Die Salzburger Marionetten gehören zum immateriellen Kulturerbe in Österreich, das die UNESCO-Kommission führt.`},
{id:29, q:"Schloss Leopoldskron, Salzburg", n:"Schloss Leopoldskron", c:"kolonial", lat:47.78835, lon:13.03868, m:40, r:1, g:1, sc:1,
 wp:["de:Schloss Leopoldskron"], o:[SB_TS, ["Schloss Leopoldskron","https://www.schloss-leopoldskron.com/"]],
 s:"Ein Rokokoschloss an einem Weiher mit Blick auf den Untersberg, einst Max Reinhardts Wohnsitz. Die Seeseite kennst du aus „The Sound of Music“. Vom Weg am Ostufer des Weihers hast du den schönsten Blick.",
 t:"Das Schloss ist ein Hotel, innen nur für Gäste. Zu Fuß sind es vom Festspielhaus etwa 25 Minuten, oder du fährst mit dem Rad. Im Winter friert der Weiher manchmal zu, dann wird hier Eis gelaufen.",
 l:`## Das Schloss
1736 ließ Erzbischof Leopold Anton von Firmian das Schloss für seine Familie bauen, am Ufer eines künstlichen Weihers südlich der Stadt. Es ist ein Rokokoschloss mit großen Fenstern und einem Garten, der sich zum Wasser öffnet. Firmian ist auch bekannt, weil er 1731 die Protestanten aus Salzburg vertrieb.

## Max Reinhardt
1918 kaufte Max Reinhardt, der große Theaterregisseur und Mitgründer der Festspiele, das verfallene Schloss. Er ließ es prächtig herrichten, mit einer Bibliothek, die über zwei Stockwerke reicht, und einem venezianischen Saal. Hier lud er Künstler und Schauspieler aus ganz Europa zu Festen ein. 1938 nahmen ihm die Nationalsozialisten das Schloss weg, weil er Jude war. Er starb 1943 im Exil in New York.

## Sound of Music
Seit 1947 ist das Schloss Sitz des Salzburg Global Seminar, einer Einrichtung für internationale Begegnungen, und heute auch ein Hotel. Weltberühmt wurde es durch „The Sound of Music“. Die Szenen an der Terrasse am See, wo die Kinder ins Wasser fallen, entstanden auf dem Grundstück am Weiher. Die Vorderseite der Trapp-Villa im Film ist dagegen Schloss Frohnburg in Nonntal. Vom Weg am Ostufer des Weihers hast du den schönsten Blick über das Wasser auf das Schloss und den Untersberg dahinter.`},
{id:30, q:"Schloss Hellbrunn, Salzburg", n:"Schloss Hellbrunn und Wasserspiele", c:"kolonial", lat:47.76217, lon:13.06055, m:150, r:3,
 wp:["de:Schloss Hellbrunn"], o:[SB_TS, ["Schloss Hellbrunn","https://www.hellbrunn.at/"]],
 s:"Das Lustschloss von Erzbischof Markus Sittikus mit den berühmten Wasserspielen: versteckte Fontänen, die Besucher überraschen, Grotten und ein mechanisches Theater, alles vom Wasser angetrieben. Im Park steht der Sound-of-Music-Pavillon.",
 t:"Wasserspiele nur mit Führung, meist von April bis Anfang November. Im Advent ist hier der Hellbrunner Adventzauber. Bus 25 fährt von der Altstadt in etwa 20 Minuten. Der Park ist frei zugänglich.",
 l:`## Das Lustschloss
Erzbischof Markus Sittikus von Hohenems ließ Hellbrunn von 1613 bis 1615 bauen, durch Santino Solari, den Baumeister des Doms. Es war kein Wohnschloss, sondern ein Ort für Sommertage, Feste und Spaß. Der Erzbischof liebte Italien, Theater und Musik. Und er hatte einen besonderen Humor.

## Die Wasserspiele
Darum ließ er Wasserspiele anlegen, die bis heute funktionieren, angetrieben nur durch das Wasser vom Hellbrunner Berg. Bei der Führung setzt du dich vielleicht an den steinernen Fürstentisch, an dem der Erzbischof mit Gästen speiste. Plötzlich spritzen aus den Sitzen Wasserstrahlen, nur der Platz des Gastgebers bleibt trocken. Überall gibt es versteckte Düsen, in Grotten, an Wegen, aus Hirschgeweihen. Rechne damit, nass zu werden.

Höhepunkt ist das mechanische Theater, um 1750 gebaut. Mehr als hundert kleine Holzfiguren bewegen sich, angetrieben vom Wasser: Handwerker arbeiten, Soldaten marschieren, Musiker spielen, und dazu spielt eine Wasserorgel.

## Park, Steintheater und Pavillon
Im Park steht auf dem Hellbrunner Berg das Steintheater, eine Bühne in einem alten Steinbruch. Hier wurde 1617 wohl die erste Oper nördlich der Alpen aufgeführt. Das kleine Monatsschlössl beherbergt ein Volkskundemuseum.

Und dann ist da der gläserne Pavillon aus „The Sound of Music“, in dem Liesl und Rolf „Sixteen Going on Seventeen“ singen. Er stand früher in Leopoldskron und wurde hierher versetzt. Im Advent verwandelt sich der Schlosshof in einen stimmungsvollen Weihnachtsmarkt.`},
{id:31, q:"Hangar-7, Salzburg", n:"Hangar-7", c:"museum", lat:47.79369, lon:13.00738, m:60, r:1, rain:1,
 wp:["de:Hangar-7"], o:[SB_TS, ["Hangar-7","https://www.hangar-7.com/"]],
 s:"Eine gläserne Halle am Flughafen, in der die historischen Flugzeuge der Flying Bulls stehen, dazu Formel-1-Wagen und Kunst. Eintritt frei. Im Haus kocht das Zwei-Sterne-Restaurant Ikarus.",
 t:"Mit dem Bus 2 vom Bahnhof Richtung Walserfeld, etwa 20 Minuten. In der Carpe Diem Lounge gibt es guten Kaffee mit Blick auf die Flugzeuge.",
 l:`## Die Halle
Der Hangar-7 wurde 2003 eröffnet, gebaut für Red Bull, dessen Gründer Dietrich Mateschitz aus Österreich kam. Die Halle aus Glas und Stahl hat die Form eines Flügels oder Wassertropfens. Drinnen stehen die Flugzeuge der Flying Bulls: eine Douglas DC-6, die einst einem Präsidenten gehörte, Kampfflugzeuge aus dem Zweiten Weltkrieg, Hubschrauber und Kunstflugmaschinen. Viele davon fliegen noch.

Daneben siehst du Rennwagen aus der Formel 1 und wechselnde Kunstausstellungen. Der Eintritt ist frei.

## Ikarus
Im Hangar-7 liegt das Restaurant Ikarus, eines der besten Österreichs, mit zwei Michelin-Sternen und fünf Hauben bei Gault&Millau. Das Besondere: Jeden Monat kocht ein anderer Spitzenkoch aus der Welt als Gast und bringt seine Küche mit. In der Bar Mayday und der Carpe Diem Lounge kannst du auch einfach einen Kaffee oder Drink nehmen.`},
{id:32, q:"Stiegl-Brauwelt, Salzburg", n:"Stiegl-Brauwelt", c:"essen", lat:47.79387, lon:13.02083, m:90, r:1, fk:["bar","lokal"], rain:1,
 wp:["de:Stieglbrauerei zu Salzburg"], o:[["Stiegl-Brauwelt","https://www.brauwelt.at/"], ["Falstaff Bier Trophy 2026: Pils","https://www.falstaff.com/en/the-best/bier-trophy-2026-austria-best-of-pilsner"], ["Salzburg24: Austrian Beer Challenge 2026","https://www.salzburg24.at/news/salzburg/stiegl-feiert-doppelsieg-bei-bier-staatsmeisterschaft-und-sorgt-damit-fuer-novum-art-328761"]],
 s:"Österreichs größte Privatbrauerei braut seit 1492 in Salzburg. In der Brauwelt erfährst du alles über Bier und probierst am Ende frisch gezapft. 2026 wurde Stiegl bei der Staatsmeisterschaft Brauerei des Jahres.",
 t:"In Maxglan, mit Bus 1 oder 10 in etwa 15 Minuten. Im Bräustüberl gibt es Salzburger Küche. Das Stiegl-Pils bekam bei der Falstaff Bier Trophy 2026 die Bestnote unter den Pils.",
 l:`## Die Brauerei
Die Stieglbrauerei wird 1492 zum ersten Mal erwähnt, im selben Jahr, in dem Kolumbus Amerika erreichte. Der Name kommt von einer kleinen Treppe, einem Stiegl, vor dem ersten Brauhaus in der Getreidegasse. Seit 1863 braut Stiegl hier in Maxglan, und seit 1887 gehört sie der Familie Kiener. Heute ist Stiegl die größte Privatbrauerei Österreichs, also nicht Teil eines großen Konzerns.

## Die Brauwelt
Bei der Ausstellung gehst du durch die Welt des Bieres: Hopfen, Malz, Wasser und Hefe, die Geschichte der Brauerei und die Kunst des Brauens. Du siehst alte Sudkessel und Bierflaschen aus aller Welt. Am Ende wartet die Verkostung, mit zwei kleinen Gläsern frisch gezapftem Bier.

## Ausgezeichnet
Stiegl braut neben dem bekannten Goldbräu auch viele Kreativbiere und Bio-Biere vom eigenen Gut in Wildshut. Bei der Austrian Beer Challenge, der österreichischen Staatsmeisterschaft, wurde Stiegl 2026 zur Brauerei des Jahres gekürt, und ein Bier vom Gut Wildshut wurde Bier des Jahres. Im Bräustüberl mit Biergarten isst du Salzburger Klassiker dazu.`},
{id:33, q:"Orangerie Mirabellgarten Salzburg", n:"Orangerie mit Sattler-Panorama", c:"museum", lat:47.80442, lon:13.04282, m:45, r:2, rain:1,
 wp:["de:Sattler-Panorama"], o:[["salzburg.info: Orangerie Salzburg – Panorama | Welterbe","https://www.salzburg.info/de/sehenswertes/museen/orangerie-salzburg-panorama-welterbezentrum"]],
 s:"Ein riesiges Rundgemälde zeigt Salzburg um 1829, gesehen von der Festung. Du stehst mittendrin. Dazu erfährst du, was die Altstadt zum Welterbe macht.",
 t:"Täglich 9 bis 17 Uhr, 8 €. Direkt am Mirabellgarten. Am schönsten, wenn du vorher oder nachher selbst auf der Festung stehst.",
 l:`## Mitten im Bild
Stell dich in die Mitte und dreh dich langsam einmal um dich selbst. Du siehst Salzburg, wie es vor rund zweihundert Jahren aussah, an einem Septembernachmittag gegen vier Uhr. Der Maler Johann Michael Sattler hat die Stadt von der Festung aus aufgenommen und von 1825 bis 1829 an dem Gemälde gearbeitet. Es ist etwa fünf Meter hoch und rund 26 Meter lang.

## Auf großer Reise
Damals gab es noch keine Fotos und kein Kino. Wer eine fremde Stadt sehen wollte, ging in ein Panorama. Sattler packte sein Riesenbild zusammen und zog damit zehn Jahre lang durch Europa. Eine bessere Werbung hätte sich Salzburg nicht wünschen können.

Such die Orte, die du schon kennst: den Dom, die Salzach, den Mirabellgarten. Achte auch auf das, was fehlt. Wo heute ganze Viertel stehen, lagen damals noch Wiesen und Felder.

## Zurück am Mirabell
Das Bild war früher schon einmal für Jahrzehnte hier beim Mirabellgarten zu Hause. Später hing es in der Neuen Residenz. Nun ist es zurückgekehrt, in die Orangerie. Digitale Stationen helfen dir, das alte und das neue Salzburg zu vergleichen.`},
{id:34, q:"Spielzeug Museum Salzburg", n:"Spielzeug Museum im Bürgerspital", c:"museum", lat:47.79965, lon:13.03992, m:60, r:1, rain:1,
 o:[["Salzburg Museum: Spielzeug Museum","https://salzburgmuseum.at/index.php?id=1833"],["visit-salzburg.net: Bürgerspital","https://visit-salzburg.net/sights/buergerspital-hospital.htm"],["visit-salzburg.net: Spielzeugmuseum","https://visit-salzburg.net/sights/toymuseum.htm"]],
 s:"Altes Spielzeug ansehen und neues ausprobieren: Murmelbahnen, Kasperltheater, Autorennbahn. Im alten Bürgerspital mit seinem schönen Arkadenhof.",
 t:"Montags geschlossen, sonst 9 bis 17 Uhr, 5 €. Ideal mit Kindern und bei Regen. Der Arkadenhof lohnt auch ohne Museumsbesuch.",
 l:`## Im Hof
Bleib erst einmal im Innenhof stehen und schau dir die Arkaden an. Dieses Haus war kein Palast, sondern ein Spital. Erzbischof Friedrich der Dritte gründete es 1327, um Kranke und Alte zu versorgen. Gleich daneben steht bis heute die Spitalskirche St. Blasius. Dahinter steigt die Felswand des Mönchsbergs auf.

## Drinnen wird gespielt
Heute geht es hier fröhlicher zu. Du findest Puppenküchen, Teddybären und Spielzeug vom Barock bis ins 19. Jahrhundert. Aber das Beste ist: Anfassen ist an vielen Stellen erlaubt. Es gibt Murmelbahnen, große Baukästen aus Holz, eine Autorennbahn und ein Kasperltheater.

Erwachsene kommen übrigens oft später wieder heraus als geplant. Fast jeder findet hier irgendein Stück, bei dem er sagt: Das hatte ich auch.`},
{id:35, q:"Rupertinum Salzburg", n:"Museum der Moderne – Rupertinum", c:"museum", lat:47.79820, lon:13.04328, m:50, r:1, rain:1,
 wp:["de:Rupertinum"], o:[["salzburg.info: Sehenswürdigkeiten (PDF)","https://www.salzburg.info/PDF/02_Sehenswertes/Sehenswuerdigkeiten.pdf"]],
 s:"Das Altstadthaus des Museums der Moderne, mit Fotografie, Grafik und wechselnden Ausstellungen in einem ehemaligen Studentenhaus. An der Fassade hat sich Hundertwasser verewigt.",
 t:"Dienstag bis Sonntag 10 bis 18 Uhr, montags nur zur Festspielzeit. Mit dem Kombiticket kommst du auch ins Museum auf dem Mönchsberg.",
 l:`Schau zuerst an der Fassade hinauf. Unter einigen Fenstern hängen bunte Streifen heraus, als würde das Haus dir die Zunge zeigen. Friedensreich Hundertwasser hat sie Zungenbärte genannt. Sie kamen Anfang der 1980er Jahre an die alte Fassade.

Das Gebäude selbst ist viel älter. Schon 1350 wird es erwähnt. Im 17. Jahrhundert ließ Erzbischof Paris Lodron es umbauen, und es entstand das Collegium Rupertinum, ein Haus für Studenten, benannt nach dem Stadtheiligen Rupert. Noch bis 1974 wohnten hier junge Leute. 1983 zog die moderne Kunst ein. Den Grundstock bildete die Sammlung des Galeristen Friedrich Welz.

Heute gehört das Rupertinum zum Museum der Moderne, dessen großer Bau oben auf dem Mönchsberg steht. Hier unten ist es kleiner und ruhiger. Oft geht es um Fotografie, denn auch die Fotosammlung des Bundes wird von diesem Museum betreut. Die Ausstellungen wechseln, darum lohnt vorher ein Blick ins Programm.`},
{id:36, q:"Zoo Salzburg Hellbrunn", n:"Zoo Salzburg Hellbrunn", c:"spaziergang", lat:47.75683, lon:13.06408, m:150, r:1,
 wp:["de:Zoo Salzburg"], o:[["salzburg.info: Sehenswürdigkeiten (PDF)","https://www.salzburg.info/PDF/02_Sehenswertes/Sehenswuerdigkeiten.pdf"]],
 s:"Ein schmaler Zoo unter den Felsen des Hellbrunner Bergs, mit rund 150 Tierarten und Gänsegeiern, die frei über dem Gelände kreisen.",
 t:"Ganzjährig täglich ab 9 Uhr, im Winter bis 16.30 Uhr. 17 €, ab März 2027 18 €. Gut mit Schloss Hellbrunn zu verbinden.",
 l:`Tiere gibt es an diesem Berg schon seit sechshundert Jahren. 1421 wird hier ein Tiergarten der Erzbischöfe erwähnt. Als Markus Sittikus 1612 Schloss Hellbrunn baute, gehörte auch ein Jagdpark dazu. Der heutige Zoo begann 1961 als kleiner Alpenzoo und wuchs mit der Zeit weit über die Alpen hinaus.

Rund 150 Arten leben auf 14 Hektar, eingeklemmt zwischen Felswand und Wiesen. Viele Gehege nutzen die Steilwand als natürliche Kulisse.

Und nun schau nach oben. Mit etwas Glück kreisen dort riesige Gänsegeier. Sie sitzen nicht in einer Voliere, sondern fliegen frei und kommen immer wieder an den Hellbrunner Berg zurück. Die Kolonie gibt es seit 1966. Auch im Zoo selbst kommst du manchen Tieren nah: Die Kattas, Halbaffen mit geringeltem Schwanz, dürfen sich frei im Zoo bewegen.`}
  ]
};
// Quellen je Ort: Wikipedia-Artikel aus wp plus weitere Quellen aus o
SB.pois.forEach(p => {
  p.src = [...(p.wp||[]).map(w => { const i = w.indexOf(":"), lang = w.slice(0, i), t = w.slice(i+1); return ["Wikipedia: " + t, "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"))]; }), ...(p.o||[])];
  p.chk = p.id >= 33 ? "2027-01" : "2026-12"; delete p.o;
});
