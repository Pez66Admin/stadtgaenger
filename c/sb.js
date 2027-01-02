/* Stadtgänger: Stadtdaten Salzburg, aus quelle/cities/sb-1-orte.js, quelle/cities/sb-2-info.js, quelle/cities/sb-3-fuehrer.js, quelle/cities/sb-5-reise.js, quelle/cities/sb_umgebung.js (build.py, Audit B4) */
(function(){ const PREPARED = {push(){}};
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

/* ---------- Salzburg: Stadt-Infos, Viertel, Essen, Termine, Skyline, Anmeldung ---------- */
SB.about = [
{k:"blick", i:"🧭", t:"Auf einen Blick", x:`Salzburg ist die Hauptstadt des gleichnamigen österreichischen Bundeslandes und hat rund 157.000 Einwohner. Die Stadt liegt an der Salzach, direkt an der Grenze zu Bayern, dort wo die Alpen beginnen. Mitten in der Stadt erheben sich Felsberge: der Mönchsberg mit der Festung Hohensalzburg auf der einen Seite des Flusses, der Kapuzinerberg auf der anderen.

Die Altstadt ist seit 1996 UNESCO-Welterbe. Sie ist barock geprägt, mit Kuppeln, Türmen und weiten Plätzen, und wird oft das Rom des Nordens genannt. Dazwischen liegen enge mittelalterliche Gassen mit Durchhäusern und Innenhöfen.

Salzburg ist Mozarts Geburtsstadt und eine Stadt der Musik. Jeden Sommer kommen Gäste aus aller Welt zu den Salzburger Festspielen, und viele andere zum Drehort von „The Sound of Music“. Die Altstadt ist klein: Vom Dom zum Mirabellgarten gehst du nur eine Viertelstunde.`},
{k:"geschichte", i:"📜", t:"Geschichte", x:`Schon die Kelten bauten am nahen Dürrnberg Salz ab, und die Römer gründeten hier die Stadt Iuvavum. Um 696 kam der heilige Rupert und gründete das Kloster St. Peter, kurz danach das Frauenkloster Nonnberg. 798 wurde Salzburg Erzbistum.

Über tausend Jahre regierten die Fürsterzbischöfe das Land, als geistliche und weltliche Herren zugleich. Reich wurden sie durch das Salz aus Hallein, das auf der Salzach verschifft wurde. Um 1600 ließen Wolf Dietrich von Raitenau und seine Nachfolger die Stadt im italienischen Stil umbauen: mit Dom, Residenz und großen Plätzen. Durch kluge Politik blieb Salzburg im Dreißigjährigen Krieg verschont.

1803 endete das geistliche Fürstentum. Nach Jahren unter wechselnden Herren kam Salzburg 1816 zu Österreich. 1920 wurden die Festspiele gegründet. Im Zweiten Weltkrieg trafen Bomben auch die Altstadt und den Dom. Danach wurde alles wieder aufgebaut, und Salzburg wurde zu einer der meistbesuchten Städte Österreichs.`},
{k:"menschen", i:"🎻", t:"Musik und Mozart", x:`Wolfgang Amadeus Mozart wurde 1756 in der Getreidegasse geboren. Er war ein Wunderkind, reiste schon als Kind durch Europa und schrieb in seinem kurzen Leben über 600 Werke. Mit dem Erzbischof Colloredo verstand er sich schlecht und zog 1781 nach Wien. Heute ist Mozart überall in der Stadt: in Museen, Konzerten, auf Schokoladekugeln und Plakaten.

Doch Salzburg ist mehr als Mozart. Hier schrieben Joseph Mohr und Franz Xaver Gruber 1818 das Lied „Stille Nacht“. Der Dirigent Herbert von Karajan wurde 1908 in Salzburg geboren. Die Universität Mozarteum bildet Musiker aus aller Welt aus.

Jeden Sommer, von Ende Juli bis Ende August, finden die Salzburger Festspiele statt, mit Oper, Konzerten und Theater. Dazu kommen die Mozartwoche im Januar und die Osterfestspiele. Auch außerhalb davon gibt es fast jeden Abend Konzerte, etwa auf der Festung, im Schloss Mirabell oder im Stift St. Peter.`},
{k:"feste", i:"🎄", t:"Feste und Advent", x:`Im Advent wird Salzburg besonders schön. Der Salzburger Christkindlmarkt auf Dom- und Residenzplatz gehört zu den ältesten und bekanntesten im deutschsprachigen Raum. Dazu kommen Märkte auf der Festung, im Hof von Schloss Hellbrunn, am Mirabellplatz und im Sternbräu. Typisch sind Bratwürstel, Punsch, Bosna und Lebkuchen. In der Vorweihnachtszeit ziehen in der Region auch Krampusse und Perchten mit wilden Masken durch die Straßen.

Im Sommer geben die Festspiele den Ton an, mit dem „Jedermann“ auf dem Domplatz und vielen Gratis-Veranstaltungen beim Fest zur Festspieleröffnung. Im Herbst feiern die Salzburger beim Rupertikirtag rund um den Dom ihren Stadtpatron, den heiligen Rupert.

Das ganze Jahr über spielt das Salzburger Marionettentheater, und abends finden in Kirchen und Sälen Mozartkonzerte statt. Silvester feiern viele auf den Brücken und Plätzen, mit Blick auf das Feuerwerk über der Festung.`},
{k:"bauen", i:"🏛️", t:"Häuser und Plätze", x:`Die Altstadt besteht aus zwei Teilen. Links der Salzach liegt die barocke Fürstenstadt mit Dom, Residenz und großen Plätzen, dahinter das Bürgerviertel um Getreidegasse und Alten Markt. Rechts der Salzach liegt die kleinere Altstadt um Linzer Gasse und Steingasse, dazu Schloss Mirabell.

Die Bürgerhäuser sind schmal, hoch und tief, weil zwischen Fels und Fluss wenig Platz war. Typisch sind die Durchhäuser, Gänge durch Innenhöfe von einer Gasse zur nächsten, und die schmiedeeisernen Zunftschilder.

Die Fürsterzbischöfe holten italienische Baumeister wie Santino Solari, später schufen Johann Bernhard Fischer von Erlach und Lukas von Hildebrandt barocke Kirchen und Schlösser. Moderne Architektur findest du im Museum der Moderne auf dem Mönchsberg und im Großen Festspielhaus, das zum Teil in den Fels gesprengt wurde.`},
{k:"essen", i:"🥨", t:"Essen und Trinken", x:`Die Salzburger Küche ist deftig und süß zugleich. Berühmt sind die Salzburger Nockerl, eine Süßspeise aus Eischnee, die mit ihren drei Spitzen die Stadtberge darstellen soll. Dazu kommen Kasnocken, Schweinsbraten, Tafelspitz, Wiener Schnitzel und Fisch aus den Seen des Salzkammerguts. Ein Salzburger Klassiker auf die Hand ist die Bosna, eine würzige Bratwurst mit Zwiebeln und Curry im Weißbrot.

Kaffeehäuser gehören zum Alltag. Im Tomaselli oder Bazar bestellst du eine Melange, einen Einspänner oder einen Verlängerten, dazu Sachertorte oder Apfelstrudel. Die Mozartkugel wurde 1890 vom Konditor Paul Fürst erfunden, seine Familie macht sie bis heute von Hand.

Salzburg ist eine Bierstadt. Stiegl, Augustiner Mülln, Trumer und viele kleine Brauereien liegen in der Stadt und rundherum. Gleichzeitig ist die Stadt ein Zentrum der Spitzenküche: Im Restaurant Ikarus und im SENNS wird mit zwei Michelin-Sternen gekocht.`},
{k:"praktisch", i:"🧳", t:"Praktische Tipps", x:`Die Altstadt ist größtenteils Fußgängerzone, du erkundest sie am besten zu Fuß. Für weitere Wege fahren Obusse und Busse, für die Festung die Festungsbahn und auf den Mönchsberg der MönchsbergAufzug. Die Salzburg Card enthält freien Eintritt in fast alle Sehenswürdigkeiten, freie Fahrt mit Bus und Bahn und lohnt sich schon ab wenigen Besuchen.

In Österreich zahlst du mit Euro, Karte geht fast überall, an Würstelständen und Marktständen manchmal nur bar. Im Kaffeehaus wird ein Glas Wasser zum Kaffee serviert. Trinkgeld gibst du direkt beim Zahlen, etwa fünf bis zehn Prozent, indem du den Betrag aufrundest.

Viele Geschäfte schließen am Samstag früher und haben sonntags zu. Viele Museen sind montags geschlossen. Im Sommer während der Festspiele und im Advent ist die Stadt sehr voll, frühe Morgenstunden sind dann am ruhigsten. Regen ist hier häufig, die Salzburger nennen ihn Schnürlregen. Ein Schirm gehört ins Gepäck.`}
];

// Viertel für die Stadtteil-Übersicht (Format siehe quelle/viertel.js). Flächen vereinfacht, von Claude gezeichnet.
SB.areas = [
{k:"alt", n:"Altstadt links der Salzach", c:"#D99A12", s:"Dom, Residenz, Getreidegasse, St. Peter, Festspielhäuser", tags:["Erster Tag","Alles zu Fuß"], top:[7,1,2,4,9], ids:[10,14,34,35],
 poly:[[47.8030,13.0385],[47.8018,13.0422],[47.8010,13.0447],[47.7988,13.0488],[47.7970,13.0500],[47.7968,13.0475],[47.7962,13.0450],[47.7975,13.0410],[47.7990,13.0395],[47.8010,13.0380]],
 x:`Zwischen Mönchsberg und Salzach liegt das Herz Salzburgs. Im Süden die Fürstenstadt der Erzbischöfe mit Dom, Residenz und weiten Plätzen, im Norden das Bürgerviertel mit Getreidegasse, Altem Markt und Universitätsplatz.

Hier stehen die meisten Sehenswürdigkeiten dicht beieinander: Mozarts Geburtshaus, das Kloster St. Peter mit seinem Friedhof, die Festspielhäuser und die Pferdeschwemme. Durch die Durchhäuser kommst du von einer Gasse in die nächste.

Tagsüber ist es voll, am frühen Morgen und am Abend gehört die Altstadt den Salzburgern. Dann sitzt du ruhig in einem Kaffeehaus oder bei einem Glas Wein in der Gstättengasse.`},
{k:"festung", n:"Festungsberg & Nonntal", c:"#B24A3A", s:"Festung Hohensalzburg, Stift Nonnberg, Kapitelplatz", tags:["Aussicht","Geschichte"], top:[12,13,8],
 poly:[[47.7962,13.0450],[47.7968,13.0475],[47.7970,13.0500],[47.7975,13.0540],[47.7940,13.0560],[47.7900,13.0540],[47.7920,13.0440]],
 x:`Über der Altstadt thront die Festung Hohensalzburg, eine der größten erhaltenen Burgen Mitteleuropas. Mit der Festungsbahn bist du in einer Minute oben, zu Fuß in einer Viertelstunde.

Auf der Ostseite des Festungsbergs liegt das Kloster Nonnberg, das älteste Frauenkloster nördlich der Alpen, wo Maria von Trapp Novizin war. Von hier führen stille Wege und die Nonnbergstiege hinunter nach Nonntal.

Nonntal ist ein ruhiges Wohnviertel mit kleinen Lokalen und einigen der besten Restaurants der Stadt. Von hier sind es nur wenige Schritte zurück in die Altstadt oder an die Salzach.`},
{k:"mb", n:"Mönchsberg & Mülln", c:"#4FA36B", s:"Museum der Moderne, Richterhöhe, Augustiner Bräu", tags:["Grün","Bier"], top:[17,26,18], ids:[17],
 poly:[[47.8085,13.0345],[47.8060,13.0375],[47.8035,13.0398],[47.8030,13.0385],[47.8010,13.0380],[47.7990,13.0395],[47.7975,13.0410],[47.7962,13.0450],[47.7920,13.0440],[47.7940,13.0340],[47.8010,13.0300],[47.8070,13.0310]],
 x:`Der Mönchsberg ist ein bewaldeter Felsrücken mitten in der Stadt. Mit dem Aufzug aus der Gstättengasse bist du in Sekunden oben am Museum der Moderne, mit dem klassischen Blick auf die Altstadt.

Oben führen Waldwege an alten Mauern und Türmen vorbei, zur Richterhöhe mit Blick auf die Berge und bis hinüber zur Festung. Hier ist es ruhig, nur Spaziergänger und Läufer sind unterwegs.

Am Nordende liegt Mülln, ein altes Vorstadtviertel mit der Müllner Kirche und dem Augustiner Bräustübl, dem größten Bräustübl Österreichs. In der Müllner Hauptstraße findest du außerdem eine feine Patisserie und das Sternerestaurant Esszimmer.`},
{k:"rechts", n:"Rechte Altstadt & Mirabell", c:"#5B8DD6", s:"Mirabellgarten, Mozart-Wohnhaus, Linzer Gasse, Steingasse, Kapuzinerberg", tags:["Gärten","Abends"], top:[19,20,21,24,25], ids:[22,33],
 poly:[[47.8080,13.0355],[47.8060,13.0375],[47.8035,13.0398],[47.8018,13.0422],[47.8010,13.0447],[47.7988,13.0488],[47.7955,13.0560],[47.7990,13.0580],[47.8050,13.0560],[47.8085,13.0480],[47.8095,13.0400]],
 x:`Auf der rechten Seite der Salzach liegt die Neustadt mit dem Schloss Mirabell und seinem barocken Garten, wo Maria in „The Sound of Music“ mit den Kindern „Do-Re-Mi“ sang. Am Makartplatz steht das Mozart-Wohnhaus, gegenüber das Landestheater.

Die Linzer Gasse ist die Hauptstraße der rechten Altstadt, ruhiger als die Getreidegasse, mit Cafés und Eisdielen. Hinter der Sebastianskirche liegt der Friedhof mit den Gräbern von Mozarts Vater und Constanze.

Darüber erhebt sich der Kapuzinerberg mit Kloster und Aussichtspunkten. Unten schlängelt sich die mittelalterliche Steingasse am Fels entlang. Abends öffnen hier kleine Bars, und am Giselakai siehst du die Altstadt im Licht.`},
{k:"sued", n:"Leopoldskron & Hellbrunn", c:"#8A6BC9", s:"Schloss Leopoldskron, Schloss Hellbrunn mit Wasserspielen", tags:["Schlösser","Sound of Music"], top:[30,29], ids:[36], far:1,
 poly:[[47.7920,13.0300],[47.7920,13.0560],[47.7700,13.0750],[47.7560,13.0700],[47.7560,13.0500],[47.7800,13.0250]],
 x:`Südlich der Altstadt wird Salzburg grün. Am Leopoldskroner Weiher steht das Rokokoschloss Leopoldskron, einst Wohnsitz von Max Reinhardt und Kulisse für „The Sound of Music“. Vom Ufer siehst du das Schloss mit dem Untersberg dahinter.

Weiter im Süden liegt Schloss Hellbrunn mit seinen berühmten Wasserspielen, einem großen Park und dem Steintheater. Die Hellbrunner Allee, eine der ältesten Alleen Mitteleuropas, führt von der Stadt dorthin, schön zum Radfahren oder Spazieren.

Plane für diesen Teil einen halben Tag ein. Mit dem Bus 25 bist du in etwa 20 Minuten von der Altstadt in Hellbrunn.`},
{k:"west", n:"Maxglan & Flughafen", c:"#E0703A", s:"Stiegl-Brauwelt, Hangar-7", tags:["Bier","Flugzeuge"], top:[32,31], far:1,
 poly:[[47.7975,13.0020],[47.7975,13.0260],[47.7905,13.0260],[47.7905,13.0020]],
 x:`Im Westen der Stadt liegt Maxglan, ein früheres Bauerndorf, das heute zu Salzburg gehört. Hier braut die Stieglbrauerei seit 1863, und in der Brauwelt kannst du die Geschichte des Bieres erleben und frisch gezapft probieren.

Weiter am Flughafen steht der gläserne Hangar-7 mit historischen Flugzeugen, Rennwagen und Kunst, bei freiem Eintritt. Dort kocht auch das Zwei-Sterne-Restaurant Ikarus.

Beides erreichst du mit dem Bus in etwa 15 bis 20 Minuten aus der Altstadt. Ein guter Plan für einen Regentag.`}
];

// Kuratierte Tipps (Pause machen / Entdecken), plus Bar-Viertel. Quellen: Falstaff Café-Guide und Bar-Guide,
// Tourismus Salzburg (Eisläden, Via Culinaria), Stadtmagazine (salzburg24). Stand Dez. 2026.
SB.food = [
  {chk:"12/2026", n:"Bars in der Steingasse", area:1, lat:47.80130, lon:13.04650, kinds:["bar"], s:"Abends treffen sich die Salzburger in der engen Steingasse unter dem Kapuzinerberg. In alten Gewölben liegen Darwin's, Pepe, die Weinbar Köchelverzeichnis und am Anfang der Gasse die Steinterrasse über den Dächern. Einfach durchschlendern."},
  {chk:"12/2026", n:"Kaigasse und Rudolfskai", area:1, lat:47.79900, lon:13.04880, kinds:["bar"], s:"Zwischen Kaigasse, Chiemseegasse und Rudolfskai liegen viele kleine Kneipen und Bars, beliebt bei Studenten. Lauter und günstiger als die Steingasse."},
  {chk:"12/2026", n:"Gstättengasse und Herbert-von-Karajan-Platz", area:1, lat:47.80000, lon:13.03990, kinds:["bar"], s:"Am Fuß des Mönchsbergs reihen sich Weinbar Pan e Vin, Einser Wein & Bar, Mentor's und Flip. Gut für ein Glas vor oder nach dem Konzert."},
  {chk:"12/2026", n:"Sporer", lat:47.79991, lon:13.04084, kinds:["bar"], s:"Winzige Likör- und Punschstube in der Getreidegasse, ein Familienbetrieb seit über hundert Jahren. Man trinkt im Stehen einen selbst angesetzten Likör oder im Winter einen Orangenpunsch."},
  {chk:"12/2026", n:"Balkan Grill Walter", lat:47.79996, lon:13.04132, kinds:["street"], s:"Der berühmteste Bosna-Stand der Stadt, in einem Durchhaus der Getreidegasse. Die Bosna ist eine Bratwurst im Weißbrot mit Zwiebeln und einer geheimen Currymischung. Oft lange Schlange, es geht aber schnell."},
  {chk:"12/2026", n:"Café Konditorei Fürst", lat:47.79912, lon:13.04556, kinds:["cafe","sweet"], s:"Hier erfand Paul Fürst 1890 die Mozartkugel. Die Original Salzburger Mozartkugeln in Silberpapier gibt es nur in seinen Geschäften, bis heute von Hand gemacht."},
  {chk:"12/2026", n:"Eisgrotte", lat:47.80002, lon:13.04308, kinds:["eis"], s:"Eisdiele in der Altstadt, seit 1958. Klassische Sorten, große Portionen, eine zweite Filiale gibt es an der Rainerstraße."},
  {chk:"12/2026", n:"Eis Greissler", lat:47.80216, lon:13.04550, kinds:["eis"], s:"Eis aus Bio-Milch vom eigenen Hof in Niederösterreich in der Linzer Gasse, mit ungewöhnlichen Sorten wie Mohn oder Salzpistazie und veganen Sorten."},
  {chk:"12/2026", n:"Alpz", lat:47.80169, lon:13.04495, kinds:["eis","cafe"], s:"Eiscafé am Platzl an der Staatsbrücke. Von Lesern eines Salzburger Stadtmagazins zur besten Eisdiele der Stadt gewählt, bekannt für Haselnusseis und große Eisbecher."},
  {chk:"12/2026", n:"Eisl Eis", lat:47.80030, lon:13.04270, kinds:["eis"], s:"Kleiner Eissalon in einem Durchgang zwischen Getreidegasse und Griesgasse, mit Eis aus Bio-Schafmilch. Ungewöhnlich und sehr cremig."},
  {chk:"12/2026", n:"Sternbräu", lat:47.80072, lon:13.04122, kinds:["lokal","bar"], s:"Großes Traditionsgasthaus zwischen Getreidegasse und Griesgasse mit mehreren Stuben und Innenhof-Biergarten. Österreichische Klassiker zu fairen Preisen. Auf dem Genussweg für Salzburger Wirtshäuser der Via Culinaria."},
  {chk:"12/2026", n:"Gasthaus Wastlwirt", lat:47.79604, lon:13.01967, kinds:["lokal"], s:"Altes Vorstadtwirtshaus in Maxglan mit Gastgarten unter Kastanien, nah an der Stiegl-Brauwelt. Salzburger Küche, auf dem Genussweg für Salzburger Wirtshäuser der Via Culinaria."},
  {chk:"12/2026", n:"Weiserhof bei Jules", lat:47.81241, lon:13.04801, kinds:["lokal"], s:"Wirtshaus in Schallmoos, nicht weit vom Hauptbahnhof, mit gutbürgerlicher Küche. Auf dem Genussweg für Salzburger Wirtshäuser der Via Culinaria."}
];

// Restaurantführer: siehe sb-3-fuehrer.js

// Termine (Format wie GT.events). Quellen: Tourismus Salzburg (Veranstaltungskalender) und news.at, Stand 12.12.2026.
SB.events = [
  {n:"Salzburger Christkindlmarkt", pid:4, w:{from:"2026-11-19", to:"2026-12-23"}, t:"10:00-20:30", s:"Auf Dom- und Residenzplatz. Freitag bis 21 Uhr, Samstag 9 bis 21 Uhr, Sonntag 9 bis 20.30 Uhr.", ok:true},
  {n:"Salzburger Christkindlmarkt", pid:4, w:{from:"2026-12-24", to:"2026-12-24"}, t:"09:00-15:00", s:"Am Heiligen Abend nur bis 15 Uhr.", ok:true},
  {n:"Salzburger Christkindlmarkt", pid:4, w:{from:"2026-12-25", to:"2026-12-26"}, t:"11:00-18:00", s:"An den Weihnachtsfeiertagen verkürzt geöffnet.", ok:true},
  {n:"Salzburger Christkindlmarkt", pid:4, w:{from:"2026-12-27", to:"2026-12-31"}, t:"10:00-20:30", s:"Nach Weihnachten geht der Markt weiter. An Silvester schließen die meisten Stände um 18 Uhr, einige Essens- und Getränkestände bleiben bis 1 Uhr nachts.", ok:true},
  {n:"Salzburger Christkindlmarkt", pid:4, w:{from:"2027-01-01", to:"2027-01-01"}, t:"11:00-18:00", s:"Letzter Markttag an Neujahr.", ok:true},
  {n:"Hellbrunner Adventzauber", pid:30, w:{from:"2026-12-12", to:"2026-12-23"}, t:"13:00-20:00", s:"Weihnachtsmarkt im Schlosshof und Park von Hellbrunn, zum 25. Mal. Dienstag bis Freitag ab 13 Uhr, Samstag und Sonntag ab 10 Uhr, montags zu (außer 21.12.).", ok:true},
  {n:"Hellbrunner Adventzauber", pid:30, w:{from:"2026-12-24", to:"2026-12-24"}, t:"10:00-14:00", s:"Letzter Tag am Heiligen Abend.", ok:true}
];

// Linien-Skyline: Kapuzinerberg mit Kloster, Salzach, Kollegienkirche, Dom mit zwei Türmen und Kuppel, Glockenspielturm, Festungsberg mit Festung Hohensalzburg
SKY.sb = { name:"Salzburg", c:["#F4C76B","#9FD8E8","#F2A0B8"], d:
  "M0 150 L0 104 Q20 88 44 86 Q62 86 74 96 Q84 104 92 112 L104 112 " +
  "L104 84 L106 84 L109 74 L112 84 L114 84 L114 92 Q122 76 130 92 L130 84 L132 84 L135 74 L138 84 L140 84 L140 112 " +
  "L146 112 L146 100 L152 94 L158 100 L158 112 " +
  "L164 112 L164 78 L166 78 L166 66 L169 58 L172 66 L172 78 L176 78 Q190 52 204 78 L208 78 L208 66 L211 58 L214 66 L214 78 L216 78 L216 112 " +
  "L222 112 L222 82 L226 82 L226 74 Q229 66 232 74 L232 82 L236 82 L236 112 " +
  "L244 112 Q262 104 276 92 L282 90 L282 72 L290 72 L290 66 L296 66 L296 72 L306 72 L306 54 L312 54 L312 48 L326 48 L326 54 L332 54 L332 72 L346 72 L346 64 L352 64 L352 72 L366 72 L366 84 Q384 96 400 104 L400 150",
  x:"M34 87 L34 80 L46 80 L46 86 M40 80 L40 74 " +
    "M122 80 L122 72 M119 75 L125 75 M190 58 L190 48 M187 51 L193 51 M229 68 L229 62 " +
    "M170 96 L170 112 M210 96 L210 112 M182 92 Q190 84 198 92 L198 112 M182 92 L182 112 " +
    "M319 48 L319 38 L326 41 L319 44 M286 76 L286 88 M300 76 L300 88 M316 60 L316 66 M322 60 L322 66 M338 76 L338 86 M358 76 L358 84 " +
    "M0 124 Q20 120 40 124 Q60 128 80 124 Q100 120 120 124 M10 132 Q30 128 50 132 Q70 136 90 132" };

PREPARED.push({wp: "Salzburg", c: () => SB, img: "linear-gradient(135deg,#3E2F5B,#8A5A8C 55%,#F2B880)", tag: "Salzburger Land, Österreich", info: () => `${SB.pois.length} Orte · Führungen zum Anhören · Geheimtipps`});

/* ---------- Salzburg: Führer-Tipps (Format quelle/guides.js) ----------
   Stand 12.12.2026, recherchiert von Claude. Jede Auszeichnung gegen eine zweite Quelle geprüft.
   - Guide Michelin Österreich 2026 (März 2026): Sterne, Bib Gourmand, Empfehlungen. Quelle: guide.michelin.com, dazu Tourismus Salzburg.
   - Gault&Millau Österreich 2027 (Nov. 2026): Hauben und Punkte. Quelle: Liste „Awarded Restaurants 2026/2027“ von Tourismus Salzburg (Stand 18.11.2026), gegengeprüft mit news.at.
   - Falstaff Restaurantguide 2026, Falstaff Café-Guide und Bar-Guide (2027): Punkte bis 100.
   Slow Food: In der Stadt Salzburg gibt es keine offizielle Slow-Food-Liste für Lokale (kein Genussführer wie in Bayern, keine Osterie wie in Italien).
   Koordinaten aus OpenStreetMap (Workflow „Orte prüfen“, quelle/check-sb-food.json und check-sb2.json). */
const MI_SB = slug => "https://guide.michelin.com/at/de/salzburg-region/salzburg/restaurant/" + slug;
const GM_SB = "https://www.salzburg.info/PDF/04_Kulinarik-Shopping/Awarded%20Restaurants.pdf";
const GM_SB2 = "https://www.news.at/kulinarik/gault-millau-2027-alle-gewinner-rankings";
const FA_SB = {
  top: "https://www.falstaff.com/en/the-best/falstaff-restaurantguide-2026-the-best-restaurants-in-salzburg",
  inn: "https://www.falstaff.com/en/listings/the-best-of-falstaff-restaurant-inn-guide-2026-in-salzburg",
  g2: "https://www.falstaff.com/en/listings/the-best-restaurants-with-2-falstaff-gabeln-in-salzburg",
  cafe: "https://www.falstaff.com/nordics/listings/the-best-cafes-in-5020-salzburg",
  bar: "https://www.falstaff.com/at/listings/die-besten-bars-in-salzburg",
  wein: "https://www.falstaff.com/en/the-best/bar-guide-2027-the-best-wine-locations-in-austria",
  koechel: "https://www.falstaff.com/en/winebars/koechelverzeichnis-weinbar"
};
const sbM = (l, slug) => ({s:"mich", l, y:"2026", u:MI_SB(slug)});
const sbG = (h, p) => ({s:"gm", l:`${h} ${h===1?"Haube":"Hauben"} · ${p} Punkte`, y:"2027", u:GM_SB});
const sbF = (p, u) => ({s:"fal", l:`${p} Punkte`, y:"2026", u:u||FA_SB.g2});
SB.guides = [
  /* ---- Spitzenküche ---- */
  {n:"Ikarus", lat:47.79369, lon:13.00738, al:["Restaurant Ikarus","Ikarus im Hangar-7"], a:"Wilhelm-Spazier-Straße 7a (Hangar-7)", kinds:["fein"],
   s:"Im Hangar-7 am Flughafen kocht jeden Monat ein anderer Spitzenkoch aus aller Welt als Gast. Eines der besten Restaurants Österreichs.",
   g:[sbM("2 Sterne","ikarus"), sbG(5,"19"), sbF(100, FA_SB.top)]},
  {n:"SENNS.Restaurant", lat:47.83685, lon:13.06335, al:["SENNS","Senns Restaurant","Senns Restaurant & Bar"], a:"Söllheimer Straße 16 (Gusswerk)", kinds:["fein","bar"],
   s:"Andreas Senn kocht im alten Gusswerk im Norden der Stadt mit Produkten aus aller Welt, kreativ und verspielt. Dazu eine der besten Bars der Stadt.",
   g:[sbM("2 Sterne","senns-restaurant"), sbG(4,"18,5"), sbF(99, FA_SB.top)]},
  {n:"The Glass Garden", lat:47.80406, lon:13.03570, al:["Glass Garden","Schloss Mönchstein"], a:"Mönchsberg Park 26 (Hotel Schloss Mönchstein)", kinds:["fein"],
   s:"Gourmetrestaurant unter einer Glaskuppel im Hotel Schloss Mönchstein auf dem Mönchsberg, mit Blick über die Stadt.",
   g:[sbM("Stern","the-glass-garden"), sbG(4,"17"), sbF(97, FA_SB.top)]},
  {n:"Esszimmer", lat:47.80668, lon:13.03419, a:"Müllner Hauptstraße 33", kinds:["fein"],
   s:"Andreas Kaiblingers Restaurant in Mülln, kreativ und mediterran beeinflusst.",
   g:[sbM("Stern","esszimmer"), sbG(4,"17"), sbF(95, FA_SB.top)]},
  {n:"Pfefferschiff", lat:47.83817, lon:13.07855, al:["Vigne Pfefferschiff","Vigne's Pfefferschiff"], a:"Söllheim 3, Hallwang (Stadtrand)", kinds:["fein"],
   s:"Feine Küche in einem alten Pfarrhof am nördlichen Stadtrand, etwa 15 Minuten mit dem Taxi.",
   g:[sbM("Stern","pfefferschiff"), sbG(3,"16"), sbF(95, FA_SB.inn)]},
  {n:"Brunnauer", lat:47.79029, lon:13.04760, a:"Fürstenallee 5 (Nonntal)", kinds:["fein"],
   s:"Richard Brunnauer kocht in einer Villa in Nonntal klassisch-französisch mit österreichischen Wurzeln. Schöner Garten.",
   g:[sbM("Empfehlung","brunnauer"), sbG(3,"16,5"), sbF(94, FA_SB.inn)]},
  {n:"Huber's im Fischerwirt", lat:47.81930, lon:13.01288, al:["Hubers im Fischerwirt","Fischerwirt"], a:"Peter-Pfenninger-Straße 8 (Liefering)", kinds:["fein","lokal"],
   s:"Wirtshaus mit gehobener österreichischer Küche im Stadtteil Liefering.",
   g:[sbM("Empfehlung","huber-s-im-fischerwirt"), sbG(3,"16")]},
  {n:"Paradoxon", lat:47.79407, lon:13.05129, a:"Zugallistraße 7 (Nonntal)", kinds:["fein"],
   s:"Kleines, ungewöhnliches Restaurant in Nonntal mit kreativer Marktküche.",
   g:[sbM("Empfehlung","paradoxon"), sbG(3,"16")]},
  {n:"St. Peter Stiftskulinarium", lat:47.79700, lon:13.04500, al:["Stiftskulinarium","Restaurant Peter","St. Peter Stiftskeller","Stiftskeller St. Peter"], a:"St.-Peter-Bezirk 1/4", kinds:["lokal","fein"],
   s:"Im Stiftskeller von St. Peter, schon 803 erwähnt, wird seit Jahrhunderten bewirtet. Bei Gault&Millau 2027 Aufsteiger des Jahres. Abends gibt es auch das Mozart Dinner Concert.",
   g:[sbG(3,"15,5")]},
  /* ---- Gehobene Wirtshäuser und Bistros ---- */
  {n:"Zum Buberlgut", lat:47.77852, lon:13.04969, al:["Buberlgut","Zum Buberl Gut"], a:"Gneiser Straße 31 (Morzg)", kinds:["fein"],
   s:"Elegantes Restaurant in einem alten Gutshof im Süden der Stadt, mit Garten.",
   g:[sbM("Empfehlung","zum-buberl-gut"), sbG(2,"14,5")]},
  {n:"Gasthof Schloss Aigen", lat:47.78627, lon:13.08874, al:["Schloss Aigen"], a:"Schwarzenbergpromenade 37 (Aigen)", kinds:["lokal"],
   s:"Traditionsgasthof am Schlosspark Aigen, berühmt für Rindfleischgerichte wie Tafelspitz.",
   g:[sbM("Empfehlung","gasthof-schloss-aigen"), sbG(2,"14")]},
  {n:"Merkel & Merkel", lat:47.77934, lon:13.05810, al:["Restaurant Merkel und Merkel","Merkel und Merkel"], a:"Morzger Straße 31", kinds:["fein"],
   s:"Modernes Restaurant im Süden der Stadt mit regionaler Küche.",
   g:[sbG(2,"14"), sbF(89)]},
  {n:"Animo by Aigner", lat:47.78595, lon:13.05249, al:["Animo"], a:"Nonntaler Hauptstraße 55", kinds:["fein"],
   s:"Mediterrane Küche in Nonntal, mit Garten.",
   g:[sbM("Empfehlung","animo-by-aigner"), sbG(2,"13,5")]},
  {n:"Brandstätter", lat:47.82670, lon:13.01001, al:["Hotel Restaurant Brandstätter","Hotel Brandstätter"], a:"Münchner Bundesstraße 69 (Liefering)", kinds:["lokal"],
   s:"Familiengeführtes Hotelrestaurant mit Salzburger Küche in gemütlichen Stuben, gutes Preis-Leistungs-Verhältnis.",
   g:[sbM("Bib Gourmand","brandstatter"), sbG(2,"13,5"), sbF(89)]},
  {n:"Pan e Vin", lat:47.80043, lon:13.03938, a:"Gstättengasse 1", kinds:["fein","bar"],
   s:"Italienisches Restaurant mit Weinbar und großer Weinkarte am Fuß des Mönchsbergs.",
   g:[sbG(2,"13,5"), sbF(89)]},
  {n:"Blaue Gans", lat:47.79996, lon:13.04076, al:["Arthotel Blaue Gans","Restaurant Blaue Gans"], a:"Getreidegasse 41–43", kinds:["lokal","bar"],
   s:"Restaurant im Arthotel Blaue Gans, in Gewölben am Ende der Getreidegasse, moderne österreichische Küche.",
   g:[sbG(2,"13"), {s:"fal", l:"Bar 91 Punkte", y:"", u:FA_SB.bar}]},
  {n:"Zirbelzimmer", lat:47.80206, lon:13.04359, al:["Sacher Grill","Hotel Sacher Salzburg","Sacher Salzburg"], a:"Schwarzstraße 5–7 (Hotel Sacher)", kinds:["fein"],
   s:"Restaurant im Hotel Sacher an der Salzach, mit Zirbenholz getäfelt.",
   g:[sbG(2,"13"), sbF(88)]},
  {n:"Auerhahn", lat:47.82056, lon:13.04849, al:["Gasthof Auerhahn","Hotel Restaurant Auerhahn"], a:"Bahnhofstraße 15 (Itzling)", kinds:["lokal"],
   s:"Wirtshaus der Familie Pongratz nördlich des Hauptbahnhofs, Salzburger und Wiener Küche.",
   g:[sbM("Empfehlung","gasthof-auerhahn"), sbG(1,"12,5"), sbF(89)]},
  {n:"Gersberg Alm", lat:47.80485, lon:13.08212, al:["Die Gersberg Alm"], a:"Gersberg 37 (am Gaisberg)", kinds:["lokal"],
   s:"Hotel-Restaurant am Fuß des Gaisbergs mit Blick auf die Stadt, regionale Küche.",
   g:[sbM("Empfehlung","die-gersberg-alm"), sbG(1,"12,5"), sbF(88)]},
  {n:"Herzl", lat:47.79989, lon:13.04095, al:["Restaurant Herzl","Herzl Tavern"], a:"Getreidegasse 37 (Hotel Goldener Hirsch)", kinds:["lokal"],
   s:"Gemütliche Taverne im Hotel Goldener Hirsch, österreichische Küche, Wiener Schnitzel.",
   g:[sbM("Empfehlung","herzl"), sbG(1,"12"), sbF(88)]},
  {n:"IMLAUER Sky", lat:47.80775, lon:13.04174, al:["Imlauer Sky Bar & Restaurant","IMLAUER Sky Bar"], a:"Rainerstraße 6", kinds:["fein","bar"],
   s:"Restaurant und Bar ganz oben im Hotel Imlauer nahe dem Mirabellgarten, mit Rundumblick auf Festung und Berge.",
   g:[sbG(1,"12"), sbF(88)]},
  {n:"M32", lat:47.80081, lon:13.03846, al:["Restaurant M32"], a:"Mönchsberg 32 (Museum der Moderne)", kinds:["fein","bar"],
   s:"Restaurant im Museum der Moderne auf dem Mönchsberg, mit großer Terrasse und dem Blick über die Altstadt.",
   g:[sbG(1,"12"), sbF(86)]},
  {n:"Gasthof Goldgasse", lat:47.79934, lon:13.04597, al:["Goldgasse","Hotel Goldgasse"], a:"Goldgasse 10", kinds:["lokal"],
   s:"Altes Gasthaus mitten in der Altstadt mit Salzburger Klassikern wie Kasnocken und Nockerl.",
   g:[sbM("Empfehlung","goldgasse"), sbG(1,"11,5"), sbF(86)]},
  {n:"Meissl & Schadn", lat:47.80200, lon:13.04417, al:["Meissl und Schadn"], a:"Schwarzstraße 10", kinds:["lokal"],
   s:"Schnitzel-Restaurant aus Wien. Du wählst, ob dein Schnitzel in Butterschmalz, Schweineschmalz oder Öl gebacken wird.",
   g:[sbM("Empfehlung","meissl-schadn-1204729"), sbF(87)]},
  {n:"Das Schrei", lat:47.80841, lon:13.06454, al:["das Schrei"], a:"Fürbergstraße 18 (Schallmoos)", kinds:["fein"],
   s:"Kreative Küche in Schallmoos, östlich der Altstadt.",
   g:[sbM("Empfehlung","das-schrei"), sbF(92, FA_SB.inn)]},
  {n:"magazin", lat:47.80195, lon:13.03208, al:["Magazin","magazin Bistro Vinothek Shop"], a:"Augustinergasse 13 (Mülln)", kinds:["fein","bar"],
   s:"Bistro, Vinothek und Feinkostladen in Felsengewölben am Mönchsberg in Mülln, mit einer der besten Weinkarten Österreichs.",
   g:[sbF(88), {s:"fal", l:"Weinbar 95 Punkte", y:"2027", u:FA_SB.wein}]},
  {n:"Boutique-Gasthof Überfuhr", lat:47.78982, lon:13.07046, al:["Gasthof Überfuhr","Überfuhr"], a:"Ignaz-Rieder-Kai 43 (Aigen)", kinds:["lokal"],
   s:"Gasthof direkt an der Salzach im Süden, mit Gastgarten am Fluss. Auch auf dem Genussweg für Salzburger Wirtshäuser.",
   g:[sbF(87)]},
  {n:"Wirtshaus Elefant", lat:47.79973, lon:13.04447, al:["Elefant"], a:"Sigmund-Haffner-Gasse 4", kinds:["lokal"],
   s:"Wirtshaus im Hotel Elefant in der Altstadt, österreichische Küche.",
   g:[sbF(86)]},
  {n:"Kuglhof", lat:47.79235, lon:13.01266, al:["Gasthaus Kuglhof"], a:"Kuglhofstraße 13 (Maxglan)", kinds:["lokal"],
   s:"Altes Wirtshaus in Maxglan mit Gastgarten, regionale Küche.",
   g:[sbF(86)]},
  /* ---- Cafés (Falstaff Café-Guide, Punkte bis 100) ---- */
  {n:"Café Bazar", lat:47.80186, lon:13.04383, al:["Cafe Bazar"], a:"Schwarzstraße 3", kinds:["cafe"],
   s:"Klassisches Kaffeehaus an der Salzach, mit Terrasse und Blick auf die Altstadt. Treffpunkt der Festspielkünstler.",
   g:[{s:"fal", l:"Café 96 Punkte", y:"", u:FA_SB.cafe}]},
  {n:"Baltram", lat:47.80669, lon:13.03465, al:["Baltram feine Patisserie","Baltram – feine Patisserie"], a:"Müllner Hauptstraße 28", kinds:["cafe","sweet"],
   s:"Feine Patisserie in Mülln mit Törtchen, Croissants und Kuchen, alles hausgemacht.",
   g:[{s:"fal", l:"Café 95 Punkte", y:"", u:FA_SB.cafe}]},
  {n:"220GRAD Rösthaus und Café", al:["220 Grad","220GRAD","220Grad"], a:"Wiener-Philharmoniker-Gasse 9, dazu Maxglan und Nonntal", kinds:["cafe"],
   s:"Salzburger Kaffeerösterei mit eigenen Cafés, Frühstück und sehr gutem Kaffee.",
   g:[{s:"fal", l:"Café 96 Punkte", y:"", u:FA_SB.cafe}]},
  {n:"Joseph Brot", lat:47.80040, lon:13.04008, a:"Münzgasse 2", kinds:["cafe","snack"],
   s:"Bio-Bäckerei mit Café, Sauerteigbrot, Gebäck und Frühstück.",
   g:[{s:"fal", l:"Café 94 Punkte", y:"", u:FA_SB.cafe}]},
  {n:"Afro Cafe", lat:47.80035, lon:13.03971, al:["Afro Café"], a:"Bürgerspitalplatz 5", kinds:["cafe"],
   s:"Buntes Café mit afrikanischem Design und Rooibos-Spezialitäten, gleich bei der Pferdeschwemme.",
   g:[{s:"fal", l:"Café 93 Punkte", y:"", u:FA_SB.cafe}]},
  {n:"Kaffee Alchemie", lat:47.79898, lon:13.04948, al:["Kaffee-Alchemie"], a:"Rudolfskai 38", kinds:["cafe"],
   s:"Kleine Kaffeebar an der Salzach für Liebhaber von Spezialitätenkaffee.",
   g:[{s:"fal", l:"Café 92 Punkte", y:"", u:FA_SB.cafe}]},
  {n:"Café Tomaselli", lat:47.79922, lon:13.04488, al:["Tomaselli"], a:"Alter Markt 9", kinds:["cafe","sweet"],
   s:"Ältestes noch bestehendes Kaffeehaus Österreichs, seit 1700. Die Kuchen werden auf einem Tablett an den Tisch gebracht.",
   g:[{s:"fal", l:"Café 92 Punkte", y:"", u:FA_SB.cafe}]},
  {n:"Café Sacher", lat:47.80210, lon:13.04345, al:["Cafe Sacher","Café Sacher Salzburg"], a:"Schwarzstraße 5–7", kinds:["cafe","sweet"],
   s:"Kaffeehaus im Hotel Sacher an der Salzach, hier gibt es die Original Sacher-Torte.",
   g:[{s:"fal", l:"Café 92 Punkte", y:"", u:FA_SB.cafe}]},
  {n:"Konditorei Schatz", lat:47.79965, lon:13.04390, al:["Schatz-Konditorei","Schatz Konditorei"], a:"Getreidegasse 3 (im Schatz-Durchhaus)", kinds:["cafe","sweet"],
   s:"Kleine Traditionskonditorei im Schatz-Durchhaus zwischen Getreidegasse und Universitätsplatz.",
   g:[{s:"fal", l:"Café 92 Punkte", y:"", u:FA_SB.cafe}]},
  /* ---- Bars und Weinbars (Falstaff Bar-Guide) ---- */
  {n:"Burdock", lat:47.80521, lon:13.05129, al:["Burdock Bar"], a:"Schallmooser Hauptstraße 10a", kinds:["bar"],
   s:"Die am besten bewertete Cocktailbar der Stadt, klein und kreativ.",
   g:[{s:"fal", l:"Bar 95 Punkte", y:"", u:FA_SB.bar}]},
  {n:"Bar Goldener Hirsch", lat:47.79982, lon:13.04102, al:["Goldener Hirsch Bar"], a:"Getreidegasse 37", kinds:["bar"],
   s:"Elegante Hotelbar im Goldenen Hirsch, Treffpunkt in der Festspielzeit.",
   g:[{s:"fal", l:"Bar 93 Punkte", y:"", u:FA_SB.bar}]},
  {n:"Sacher Bar", lat:47.80214, lon:13.04370, a:"Schwarzstraße 5–7", kinds:["bar"],
   s:"Klassische Hotelbar im Sacher an der Salzach.",
   g:[{s:"fal", l:"Bar 93 Punkte", y:"", u:FA_SB.bar}]},
  {n:"Darwin's", lat:47.80165, lon:13.04529, al:["Darwins","Darwin"], a:"Steingasse 1", kinds:["bar"],
   s:"Loungebar am Anfang der Steingasse, gute Cocktails und kleine Gerichte.",
   g:[{s:"fal", l:"Bar 92 Punkte", y:"", u:FA_SB.bar}]},
  {n:"Steinterrasse", lat:47.80130, lon:13.04517, al:["Steinterrasse inspired by Senns"], a:"Giselakai 3–5 (Hotel Stein)", kinds:["bar"],
   s:"Dachterrasse über der Salzach mit dem Blick auf Altstadt und Festung. Zum Sonnenuntergang voll.",
   g:[{s:"fal", l:"Bar 90 Punkte", y:"", u:FA_SB.bar}]},
  {n:"Einser Wein & Bar", lat:47.79966, lon:13.04033, al:["Einser"], a:"Herbert-von-Karajan-Platz 1", kinds:["bar"],
   s:"Wein- und Cocktailbar an der Pferdeschwemme.",
   g:[{s:"fal", l:"Bar 90 Punkte", y:"", u:FA_SB.bar}]},
  {n:"Köchelverzeichnis", lat:47.80117, lon:13.04717, al:["Köchelverzeichnis Weinbar","Koechelverzeichnis"], a:"Steingasse 27", kinds:["bar"],
   s:"Kleine Weinbar in der Steingasse mit österreichischen Winzern und günstiger, oft wechselnder Karte. Donnerstag bis Samstag abends.",
   g:[{s:"fal", l:"Weinbar 90 Punkte", y:"2027", u:FA_SB.koechel}]}
];

/* ---------- Salzburg: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. */
{
const Q = {
  wikiEn: ["Wikipedia (en) – Salzburg, Klimatabelle", "https://en.wikipedia.org/wiki/Salzburg"],
  wikiDe: ["Wikipedia (de) – Salzburg, Klima", "https://de.wikipedia.org/wiki/Salzburg"],
  card: ["Tourismus Salzburg – Salzburg Card Preise", "https://salzburg.info/de/hotels-angebote/salzburg-card/preise"],
  cardO: ["ÖBB – Salzburg Card", "https://www.oebb.at/de/tickets-kundenkarten/freizeit-urlaub/oebb-plus/salzburg/salzburg-card"],
  gmt: ["Tourismus Salzburg – Guest Mobility Ticket", "https://salzburg.info/de/reiseinfos/anreise-verkehr/guest_mobility_ticket"],
  gmtL: ["SalzburgerLand – Öffi-Ticket für alle Gäste", "https://www.salzburgerland.com/de/oeffi-ticket-fuer-alle-gaeste-im-salzburgerland"],
  fsO: ["Salzburger Festspiele – Karteninformation", "https://www.salzburgerfestspiele.at/en/ticketing-information"],
  fsS: ["Salzburg24 – Festspiele 2027", "https://www.salzburg24.at/news/salzburg/tickets-ab-5-euro-das-bieten-die-salzburger-festspiele-2027-art-346573"],
  hbO: ["Schloss Hellbrunn – Öffnungszeiten und Preise", "https://www.hellbrunn.at/en/info/opening-hours-prices-arrival"],
  hbS: ["Salzkammergut – Schloss Hellbrunn Wasserspiele", "https://www.salzkammergut.at/oesterreich-poi/detail/430003951/schloss-hellbrunn-wasserspiele.html?type=2026"],
  dbS: ["Deutsche Bahn – Korridorsanierung Rosenheim–Salzburg", "https://www.deutschebahn.com/de/presse/presse-regional/pr-muenchen-de/aktuell/presseinformationen/Korridorsanierung-Rosenheim-Salzburg-Fahrgaeste-bleiben-dank-eines-umfassenden-Verkehrskonzepts-mobil-14067012"],
  adacS: ["ADAC Südbayern – Sperrung Rosenheim–Salzburg 2027", "https://www.adac.de/der-adac/regionalclubs/suedbayern/news/sperrung-zugstrecke-rosenheim-salzburg/"],
  db27: ["Deutsche Bahn – Fahrplan 2027 (Bayern)", "https://www.deutschebahn.com/de/presse/presse-regional/pr-muenchen-de/aktuell/presseinformationen/Fahrplan-2027-stabile-Preise-neue-Sprinter-mehr-europaeische-Verbindungen-14065312"],
  adacVig: ["ADAC – Vignette und Maut Österreich", "https://www.adac.de/reise-freizeit/maut-vignette/oesterreich/"],
  gvVig: ["oesterreich.gv.at – Vignette", "https://www.oesterreich.gv.at/de/themen/mobilitaet/kfz/10/Vignette-und-Maut/Vignette-fuer-Fahrzeuge-bis-3%2C5-t"],
  park: ["Tourismus Salzburg – Parken", "https://salzburg.info/de/reiseinfos/anreise-verkehr/auto/parken"],
  parkPR: ["Tourismus Salzburg – Park & Ride", "https://www.salzburg.info/de/reiseinfos/anreise-verkehr/auto/park-ride"],
  park27: ["Salzburg24 – Parken und Öffis ab 2027", "https://www.salzburg24.at/news/salzburg/stadt/parken-und-oeffis-werden-teurer-das-aendert-sich-ab-2027-in-der-stadt-salzburg-art-338039"],
  gepO: ["ÖBB – Gepäckaufbewahrung am Bahnhof", "https://www.oebb.at/de/reiseplanung-services/am-bahnhof/gepaeckaufbewahrung"],
  gepB: ["ÖBB – Salzburg Hauptbahnhof", "https://bahnhof.oebb.at/de/salzburg/salzburg-hauptbahnhof"],
  ftA: ["advantageaustria – Feiertage in Österreich", "https://www.advantageaustria.org/de/zentral/business-guide/reisen-nach-oesterreich/gut-zu-wissen/feiertage-und-ferientermine/feiertage-und-ferientermine.de.html"],
  ftB: ["absentify – Feiertage Österreich 2027", "https://absentify.com/public-holidays/austria/2027"],
  wko: ["WKO – Öffnungszeiten im Handel", "https://www.wko.at/handel/oeffnungszeiten-handel-und-abweichende-regelungen"],
  bmw: ["Wirtschaftsministerium – Öffnungszeiten", "https://www.bmwet.gv.at/Themen/Unternehmen/Gewerbe/Oeffnungszeiten.html"],
  wko8: ["WKO Kärnten – Öffnungszeiten 8. Dezember 2026", "https://www.wko.at/ktn/handel/oeffnungszeiten-8.-dezember-2026"],
  we8: ["weekend.at – Geschäfte am 8. Dezember", "https://www.weekend.at/chronik/8-dezember-feiertag-geschafte-offen"],
  tipT: ["Stiftung Warentest – Trinkgeld im Ausland", "https://www.test.de/Urlaub-So-viel-Trinkgeld-ist-im-Ausland-ueblich-5493141-0/"],
  tipTT: ["Tiroler Tageszeitung – So viel Trinkgeld ist angemessen", "https://www.tt.com/artikel/30854917/gut-zu-wissen-so-viel-trinkgeld-ist-in-anderen-laendern-angemessen"],
  numbeo: ["Numbeo – Lebenshaltungskosten Salzburg", "https://www.numbeo.com/cost-of-living/in/Salzburg"],
  living: ["livingcost.org – Salzburg", "https://livingcost.org/cost/austria/salzburg"],
  roam1: ["Europäisches Parlament – Roam like at home", "https://www.europarl.europa.eu/topics/en/article/20211015STO15005/roam-like-at-home-no-roaming-charges-for-travel-in-eu"],
  roam2: ["Bundeskanzleramt AT – Roaming bis 2032", "https://www.bundeskanzleramt.gv.at/themen/europa-aktuell/2021/roamlikeathome-roaming-regelung-wird-bis-2032-verlaengert-und-verbessert.html"],
  plugA: ["netzwelt – Reiseadapter Österreich", "https://www.netzwelt.de/reiseadapter/oesterreich.html"],
  plugB: ["netzwelt – Technik im Urlaub: Österreich", "https://www.netzwelt.de/technik-im-urlaub/oesterreich.html"],
  wat1: ["Tourismus Salzburg – Die Trinkbrunnen", "https://www.salzburg.info/de/magazin/schauplaetze/Die-Trinkbrunnen-in-Salzburg_a_276014"],
  wat2: ["Salzburg24 – Trinkbrunnen wieder in Betrieb", "https://www.salzburg24.at/news/salzburg/stadt/wasser-marsch-trinkbrunnen-in-der-stadt-salzburg-wieder-in-betrieb-art-322339"],
  aa: ["Auswärtiges Amt – Österreich", "https://www.auswaertiges-amt.de/de/ReiseUndSicherheit/oesterreichsicherheit/210962"],
  gvAus: ["oesterreich.gv.at – Personalausweis als Reisedokument", "https://www.oesterreich.gv.at/de/themen/persoenliche_dokumente_und_bestaetigungen/personalausweis/Seite.030700"],
  not: ["oesterreich.gv.at – Notrufnummern", "https://www.oesterreich.gv.at/de/themen/notfaelle_unfaelle_und_kriminalitaet/notrufnummern"],
  notG: ["gesundheit.gv.at – Notrufnummern", "https://www.gesundheit.gv.at/service/notruf/notrufnummern.html"],
  lp: ["Lonely Planet – Best neighborhoods in Salzburg", "https://www.lonelyplanet.com/articles/best-neighborhoods-in-salzburg"],
  tl: ["Travel Lemming – Where to stay in Salzburg", "https://travellemming.com/where-to-stay-in-salzburg/"]
};

SB.trip = {
  chk: "2026-12",
  clim: {
    st: "Salzburg-Flughafen, Temperatur und Sonne 1991–2020, Regentage 1961–1990",
    hi: [3.4, 6.2, 10.2, 15.7, 19.3, 23.2, 24.3, 24.0, 19.9, 14.4, 8.5, 4.0],
    lo: [-3.6, -2.8, 0.7, 4.3, 8.3, 12.5, 13.8, 13.6, 10.1, 5.6, 0.9, -2.5],
    rd: [11, 10, 11, 12, 13, 15, 15, 14, 10, 9, 10, 12],
    sun: [67, 92, 130, 153, 196, 194, 221, 203, 168, 130, 81, 63],
    best: [5, 6, 9, 10],
    src: [Q.wikiEn, Q.wikiDe]
  },
  bestX: "Salzburg ist eine der regenreicheren Städte Österreichs, ein Schirm gehört immer ins Gepäck. Am angenehmsten zum Laufen sind Mai, Juni, September und Oktober. Im Juli und August ist Festspielzeit: dann ist die Stadt voll und Hotels teuer. Im Advent lockt der Christkindlmarkt am Domplatz, Januar bis März sind kalt und ruhig.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  book: [
    {k: "fest", i: "ticket", n: "Salzburger Festspiele (Sommer)", m: [7, 8],
      x: "Festspiele 2027 vom 16. Juli bis 29. August. Karten bestellst du schriftlich (online oder per Post) bis 19. Januar 2027. Danach wird zugeteilt, Bescheid kommt bis Ende März. Der freie Verkauf der Restkarten startet am 24. März 2027. Über 100.000 Karten kosten 5 bis 115 €.",
      when: "Bestellung bis 19.1.2027", by: "2027-01-19",
      url: "https://www.salzburgerfestspiele.at/en/ticketing-information", ul: "Karten bestellen",
      warn: "Die Bestellfrist steht nur auf der offiziellen Festspielseite, Salzburg24 bestätigt Termine und Preise.",
      src: [Q.fsO, Q.fsS]},
    {k: "hell", i: "museum", n: "Wasserspiele Hellbrunn", m: [3, 4, 5, 6, 7, 8, 9, 10, 11],
      x: "Online-Tickets kommen aufs Handy, damit sparst du dir die Schlange an der Kasse. Erwachsene 16,50 €, Kinder 4–18 6,50 € (2026). Die Wasserspiele laufen bei jedem Wetter.",
      when: "ein paar Tage vorher", lead: 3,
      url: "https://www.hellbrunn.at/en/info/opening-hours-prices-arrival", ul: "Tickets und Zeiten",
      also: "Saison 2027 ab 25. März bis Anfang November. Im Winter geschlossen, der Park bleibt offen.",
      src: [Q.hbO, Q.hbS]},
    {k: "card", i: "ticket", n: "Salzburg Card",
      x: "Freier Eintritt in die Sehenswürdigkeiten der Stadt und freie Fahrt mit den Öffis. 24/48/72 Stunden: Januar bis März und November bis Dezember 35/41/44 €, April bis Oktober 38/45/49 €. Kinder 6–15 die Hälfte.",
      when: "vor Ort oder online",
      url: "https://salzburg.info/de/hotels-angebote/salzburg-card/preise", ul: "Salzburg Card",
      src: [Q.card, Q.cardO]},
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Die Lokale mit Michelin-, Gault&Millau- oder Falstaff-Abzeichen in „Pause machen“ sind abends oft voll, in der Festspielzeit besonders. Reservier ein paar Tage vorher.",
      when: "einige Tage vorher", lead: 7},
    {k: "bett", i: "bed", n: "Unterkunft zu Festspielen und Advent", tip: true, m: [7, 8, 11, 12],
      x: "Zur Festspielzeit und im Advent sind die zentralen Hotels früh ausgebucht und teurer. Früh buchen oder mit dem Bus von außerhalb kommen, die Fahrt ist für Übernachtungsgäste gratis.",
      when: "möglichst früh", lead: 90}
  ],

  stay: [
    {k: "alt", n: "Altstadt", area: "alt", fit: "Erster Besuch, Kultur, kurzer Aufenthalt",
      pro: ["Die meisten Sehenswürdigkeiten liegen wenige Schritte auseinander", "Altstadt-Flair mit traditioneller Küche"],
      con: ["Teuerste Gegend der Stadt, Hotels und Restaurants", "Das ganze Jahr voll, abends oft Wartezeiten in Lokalen"],
      src: [Q.lp, Q.tl]},
    {k: "rechts", n: "Rechte Altstadt, Linzergasse und Mirabell", area: "rechts", fit: "Zentral, aber etwas günstiger",
      pro: ["Zentral, aber entspannter als die Altstadt, kurze Wege zu allem", "In der Linzergasse historische Gasthöfe und Pensionen, oft günstiger als links der Salzach"],
      con: ["Weniger berühmte Hotels und weniger historischer Charme"],
      src: [Q.lp, Q.tl]},
    {k: "bhf", n: "Rund um den Hauptbahnhof (Elisabeth-Vorstadt)", fit: "Anreise mit Zug, kleineres Budget",
      pro: ["Beste Lage für Bahn und Bus", "Günstigere Unterkünfte, die Altstadt ist trotzdem zu Fuß erreichbar"],
      con: ["Wenig Charme, kaum historisch", "Weniger Lokale und Nachtleben"],
      src: [Q.tl, Q.lp]},
    {k: "nonntal", n: "Nonntal", area: "festung", fit: "Ruhig wohnen, nah an der Altstadt",
      pro: ["Nah an der Altstadt, aber ruhiger", "Günstiger essen, junges Studentenviertel, Natur und Spazierwege nah"],
      con: ["Wenige Hotels", "Abends weniger Lokale"],
      src: [Q.lp, Q.tl]}
  ],
  stayNote: "Unsere Empfehlung beim ersten Besuch: Altstadt oder rechte Altstadt rund um die Linzergasse, mit Zug und kleinerem Budget rund um den Hauptbahnhof.",

  sec: [
    {k: "anreise", i: "train", t: "Anreise, Parken, Gepäck", items: [
      {h: "Mit dem Zug: Sperre 2027 beachten", x: "Vom 7. Februar bis 9. Juli 2027 ist die Bahnstrecke Rosenheim–Salzburg wegen Sanierung voll gesperrt. Ersatz-EC-Züge fahren von München über Mühldorf nach Salzburg, die Railjets München–Wien fahren dann über Passau, ohne Halt in Salzburg. Im Nahverkehr fahren Busse. Plane deutlich mehr Zeit ein.", warn: "Beginn: Die DB nennt den 7. Februar abends, ihre Fahrplanmeldung den 8. Februar.", src: [Q.dbS, Q.adacS, Q.db27]},
      {h: "Mit dem Auto", x: "Für Österreichs Autobahnen brauchst du eine Vignette: 10 Tage kosten 12,80 € (2026), ab 2027 gibt es sie nur noch digital, an das Kennzeichen gebunden.", src: [Q.adacVig, Q.gvVig]},
      {h: "Parken", x: "Das ganze Zentrum ist Kurzparkzone, höchstens 3 Stunden. Montag bis Freitag 9–19 Uhr kostet es, ab 2027 1,25 € pro halbe Stunde. Samstag 9–16 Uhr gratis, aber mit Parkuhr. Am günstigsten: Park & Ride (Messe, Süd, Designer Outlet, Flughafen) für 15 € inklusive Tageskarte für bis zu fünf Personen, im Juli und August 7,50 €. Das Neutor ist wegen Bauarbeiten gesperrt, Zufahrt zu den Altstadtgaragen nur über die Neutorstraße.", src: [Q.park, Q.parkPR, Q.park27]},
      {h: "Gepäck abgeben", x: "Am Salzburger Hauptbahnhof gibt es Schließfächer der ÖBB, die Preise siehst du bei der Buchung am Fach.", src: [Q.gepO, Q.gepB]}
    ]},
    {k: "vorort", i: "ticket", t: "Tickets und Gästekarten", items: [
      {h: "Guest Mobility Ticket (gratis)", x: "Wer im Bundesland Salzburg übernachtet, bekommt beim Check-in ein Ticket aufs Handy. Es gilt für die ganze Aufenthaltsdauer in allen Bussen, S-Bahnen und Zügen im Bundesland, auch für die Anreise innerhalb des Landes. Dafür zahlst du pro Nacht eine kleine Abgabe (0,50 €, ab 1. Mai 2027 1,10 €).", src: [Q.gmt, Q.gmtL]},
      {h: "Salzburg Card", x: "Zum Kaufen: freier Eintritt in die Sehenswürdigkeiten und Öffis. Lohnt sich an vollen Museumstagen.", src: [Q.card, Q.cardO]},
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten und Feiertage", items: [
      {h: "Läden", x: "Geschäfte dürfen Montag bis Freitag 6–21 Uhr und Samstag 6–18 Uhr öffnen. Sonntags und an Feiertagen ist grundsätzlich zu.", src: [Q.wko, Q.bmw]},
      {h: "Feiertage", x: "1.1., 6.1., Ostermontag, 1.5., Christi Himmelfahrt, Pfingstmontag, Fronleichnam, 15.8., 26.10., 1.11., 8.12., 25. und 26.12. Am 8. Dezember dürfen Geschäfte von 10 bis 18 Uhr öffnen.", src: [Q.ftA, Q.ftB, Q.wko8, Q.we8]}
    ]},
    {k: "essen", i: "fork", t: "Essen gehen und Trinkgeld", items: [
      {h: "Trinkgeld", x: "Im Restaurant ist ein Trinkgeld von etwa 10 % üblich. Beim Bezahlen sagst du gleich den aufgerundeten Betrag.", warn: "Stiftung Warentest nennt 10–15 %, die Tiroler Tageszeitung als Faustregel für Europa etwa 10 %.", src: [Q.tipT, Q.tipTT]}
    ]},
    {k: "geld", i: "coin", t: "Geld und Tagesbudget", items: [
      {h: "Was kostet ein Tag?", x: "Grobe Richtwerte: Cappuccino 4–4,50 €, einfaches Mittagessen um 16 €, Abendessen für zwei im mittleren Restaurant 60–70 €, Bier um 5 €.", warn: "Durchschnittswerte aus Nutzerangaben (Numbeo Dez. 2025, livingcost Juni 2026), keine amtlichen Preise.", src: [Q.numbeo, Q.living]}
    ]},
    {k: "technik", i: "plug", t: "Handy, Strom, Wasser", items: [
      {h: "Handy und Internet", x: "In der EU telefonierst und surfst du zu deinen Heimatpreisen, mindestens bis 2032.", src: [Q.roam1, Q.roam2]},
      {h: "Steckdosen", x: "Gleiche Steckdosen und 230 Volt wie in Deutschland, du brauchst keinen Adapter.", src: [Q.plugA, Q.plugB]},
      {h: "Trinkbrunnen", x: "Rund 30 öffentliche Trinkbrunnen in der Stadt liefern Gebirgswasser vom Untersberg, kostenlos zum Nachfüllen. Im Winter sind sie abgestellt, ab etwa April laufen sie wieder.", src: [Q.wat1, Q.wat2]}
    ]},
    {k: "sicher", i: "shield", t: "Einreise und Notfall", items: [
      {h: "Ausweis", x: "Für Deutsche reicht der Personalausweis.", src: [Q.aa, Q.gvAus]},
      {h: "Notrufnummern", x: "112 Euro-Notruf, 144 Rettung, 133 Polizei, 122 Feuerwehr, 140 Bergrettung, 141 Ärztenotdienst.", src: [Q.not, Q.notG]}
    ]}
  ],
  pack: ["Personalausweis und Krankenversicherungskarte", "Regenschirm oder Regenjacke, Salzburg ist regenreich", "Bequeme Schuhe für Kopfsteinpflaster und den Weg zur Festung", "Trinkflasche für die Trinkbrunnen"],

  closed: [{m: [11, 12, 1, 2], n: "Wasserspiele Hellbrunn", x: "Winterpause, wieder offen ab 25. März 2027. Der Schlosspark ist offen."}],
  cal: [
    {from: "2027-02-07", to: "2027-07-09", n: "Bahnstrecke Rosenheim–Salzburg gesperrt", x: "Mit dem Zug aus München über Mühldorf, mehr Zeit einplanen.", src: [Q.dbS, Q.adacS]},
    {from: "2027-07-16", to: "2027-08-29", n: "Salzburger Festspiele", x: "Stadt voll, Hotels teuer, früh buchen.", src: [Q.fsO, Q.fsS]}
  ],
  hol: [["01-01","Neujahr"],["01-06","Heilige Drei Könige"],["05-01","Staatsfeiertag"],["08-15","Mariä Himmelfahrt"],["10-26","Nationalfeiertag"],["11-01","Allerheiligen"],["12-08","Mariä Empfängnis (Läden 10–18 Uhr offen)"],["12-25","Christtag"],["12-26","Stephanitag"]],
  holMove: ["osterm", "himmelf", "pfingstm", "fronl"]
};
}

/* ---------- Salzburg: Umgebung (Tab „Umgebung“, Format quelle/umgebung.js) ----------
   Stand 12.12.2026, recherchiert von Claude mit dem festen Quellen-Mix (SalzburgerLand Tourismus, Salzkammergut Tourismus,
   Berchtesgadener Land Tourismus, Betreiber von Bergbahnen, Burgen und Höhlen, Wikipedia, Gemeindeseiten).
   Fahrzeiten sind ca.-Werte ab der Altstadt, die Knöpfe öffnen Google Maps live. Statt Weingütern (gibt es hier kaum)
   Brauereien mit Bräustüberl; Auszeichnungen: Austrian Beer Challenge 2026 (Staatsmeisterschaft), European Beer Star, Falstaff Bier Trophy 2026.
   Koordinaten aus OpenStreetMap (Workflow „Orte prüfen“, quelle/check-sb-umg.json, check-sb2.json). */
if (typeof WSRC !== "undefined"){
  if (!WSRC.abc) WSRC.abc = {n:"Austrian Beer Challenge", c:"#C0392B", d:"Österreichische Staatsmeisterschaft für Bier (BierIG), Bier und Brauerei des Jahres"};
  if (!WSRC.fbt) WSRC.fbt = {n:"Falstaff Bier Trophy", c:"#8C1D40", d:"Blindverkostung der Falstaff-Jury, Punkte bis 100"};
  ["abc","fbt"].forEach(k => { if (!WORDER.includes(k)) WORDER.push(k); });
}
const SBU = {
  abc: "https://www.salzburg24.at/news/salzburg/stiegl-feiert-doppelsieg-bei-bier-staatsmeisterschaft-und-sorgt-damit-fuer-novum-art-328761",
  ebs25: "https://european-beer-star.de/ebs-de-wAssets/docs/gewinnerliste-de/Gewinner_2025.pdf",
  fbt: "https://www.falstaff.com/en/the-best/bier-trophy-2026-austria-best-of-pilsner"
};
const SBS = {
  sl: ["SalzburgerLand Tourismus", "https://www.salzburgerland.com/de/"],
  skg: ["Salzkammergut Tourismus", "https://www.salzkammergut.at/"],
  bgl: ["Berchtesgadener Land Tourismus", "https://www.berchtesgaden.de/"],
  sv: ["Salzburger Verkehrsverbund", "https://salzburg-verkehr.at/"]
};
const SB_BEER = "Im Bräustüberl oder Braugasthof probierst du die Biere frisch vom Fass. Brauereiführungen gibt es meist nur zu festen Terminen oder nach Anmeldung, darum vorher auf der Seite der Brauerei schauen.";
const SB_DRIVE = "Wenn du Bier probierst, fahr nicht selbst. Mit Bus und Bahn oder einem Taxi bist du entspannter unterwegs.";

SB.around = { max: 90,
 wl: {one:1, n:"Brauereien", sub:"🍺 Brauereien mit Bräustüberl", rated:"🍺 Nur Brauereien mit Auszeichnung", sum:"nur ausgezeichnete Brauereien", lbl:"Auszeichnungen"},
 ptNote: "Mit der Salzburg Card fährst du in der Stadt gratis, für die Umgebung brauchst du Tickets des Salzburger Verkehrsverbunds. Nach Bayern (Berchtesgaden, Bad Reichenhall) fährt der Bus 840 ab Hauptbahnhof. Bergbahnen, Schiffe und Eintritte kosten extra.",
 trips: [
/* ---- Hausberge ---- */
{k:"untersberg", n:"Untersberg", c:["bahn","alm"], lat:47.72565, lon:13.04214, km:12, d:2, q:"Untersbergbahn Talstation, Grödig",
 pt:{min:35, how:[["🚌","Bus 25 ab Mirabellplatz oder Rathaus Richtung Grödig, bis Untersbergbahn, ca. 30 Min."],["🚡","Seilbahn auf das Geiereck, ca. 9 Min."]]},
 car:{min:20, park:"Parkplatz an der Talstation in St. Leonhard."},
 sn:"Die Seilbahn fährt fast das ganze Jahr, macht aber im Frühjahr und im Spätherbst einige Wochen Revisionspause. Oben liegt oft Schnee bis in den Mai, feste Schuhe mitnehmen.",
 x:`Der Untersberg ist Salzburgs Hausberg an der Grenze zu Bayern. Die Seilbahn bringt dich in wenigen Minuten auf fast 1800 Meter. Oben stehst du am Geiereck mit Blick auf die Stadt, das Alpenvorland und die Gipfel der Berchtesgadener Alpen. Ein kurzer Weg führt zum Salzburger Hochthron.`,
 l:`Der Untersberg ist ein mächtiger Kalkstock, der sich direkt südlich der Stadt erhebt. Die Grenze zwischen Österreich und Bayern läuft über seinen Gipfel. Seit 1961 fährt die Untersbergbahn von St. Leonhard bei Grödig hinauf zur Bergstation am Geiereck auf rund 1780 Metern.

Oben öffnet sich ein Panorama über das ganze Salzburger Becken. Im Norden liegt die Stadt mit der Festung, dahinter das flache Land bis zum Chiemsee. Im Süden siehst du den Watzmann, das Tennengebirge und bei klarer Sicht bis zu den Hohen Tauern.

Vom Geiereck führt ein Steig in etwa 20 Minuten zum Salzburger Hochthron mit Gipfelkreuz. Trittsicherheit brauchst du hier schon, im Winter ist der Weg oft vereist.

Um den Untersberg ranken sich viele Sagen. Im Inneren soll Kaiser Karl der Große schlafen, umgeben von seinem Heer, und erst erwachen, wenn die Raben aufhören, um den Berg zu fliegen. Die vielen Höhlen im Kalk, darunter Eishöhlen, haben solche Geschichten befeuert.`,
 vor:["Aussicht am Geiereck neben der Bergstation","Kurzer Steig zum Salzburger Hochthron, ca. 20 Min.","Einkehr im Hochalm-Restaurant an der Bergstation"],
 src:[["Untersbergbahn","https://www.untersbergbahn.at/"],["Wikipedia: Untersberg","https://de.wikipedia.org/wiki/Untersberg"],SBS.sl]},

{k:"gaisberg", n:"Gaisberg", c:["alm","natur"], lat:47.80356, lon:13.11128, km:12, d:2, q:"Gaisbergspitze, Salzburg",
 pt:{min:35, how:[["🚌","Bus 151 ab Mirabellplatz bis Gaisbergspitze, ca. 30 Min. Im Winter fährt er seltener und teils nur bis Zistelalm."]]},
 car:{min:25, park:"Parkplätze an der Gaisbergspitze (gebührenpflichtig)."},
 sn:"Ganzjährig. Bei Nebel in der Stadt liegt der Gipfel oft in der Sonne über dem Nebelmeer.",
 x:`Der Gaisberg ist der Aussichtsberg im Osten der Stadt, 1287 Meter hoch. Mit dem Bus fährst du bis fast auf den Gipfel. Oben gehst du über Wiesen, schaust weit ins Salzkammergut und auf die Seen, und siehst Paragleiter starten. Ein bequemer Rundweg um das Gipfelplateau dauert etwa eine Stunde.`,
 l:`Der Gaisberg liegt so nah an der Stadt, dass die Salzburger ihn nach Feierabend besuchen. Früher fuhr eine Zahnradbahn hinauf, von 1887 bis 1928, heute führt eine Straße bis auf das Gipfelplateau. Auf dem Gipfel steht ein großer Sendemast.

Oben ist der Berg flach und offen. Der Rundweg führt über Almwiesen und an Aussichtspunkten vorbei. Im Osten siehst du ins Salzkammergut mit dem Fuschlsee, dem Mondsee und dem Wolfgangsee. Im Süden reihen sich die Berge, vom Untersberg bis zum Dachstein, im Westen liegt die Stadt.

Bei Inversionswetterlagen im Herbst und Winter ist der Gaisberg ein Geheimtipp. Unten in der Stadt hängt grauer Nebel, oben scheint die Sonne, und vor dir liegt ein Meer aus Wolken, aus dem nur die Gipfel ragen.

Wer wandern möchte, geht über die Zistelalm hinunter oder auf dem Weg über den Nockstein zurück Richtung Stadt. Auf der Zistelalm kannst du einkehren.`,
 vor:["Gipfelrundweg, ca. 1 Std., flach","Wanderung zur Zistelalm mit Einkehr","Paragleiter beim Start beobachten"],
 src:[["Wikipedia: Gaisberg","https://de.wikipedia.org/wiki/Gaisberg"],["Tourismus Salzburg: Gaisberg","https://www.salzburg.info/de/sehenswertes/ausflugsziele/gaisberg"],SBS.sv]},

/* ---- Tennengau und Pongau ---- */
{k:"hallein", n:"Hallein & Salzbergwerk Dürrnberg", c:["natur","dorf"], lat:47.66696, lon:13.09018, km:20, d:2, rain:1, q:"Salzwelten Salzburg, Bad Dürrnberg, Hallein",
 pt:{min:50, how:[["🚆","S-Bahn S3 ab Salzburg Hbf nach Hallein, ca. 25 Min."],["🚌","Bus 41 vom Bahnhof Hallein nach Bad Dürrnberg, ca. 10 Min."]]},
 car:{min:30, park:"Parkplatz beim Salzbergwerk in Bad Dürrnberg."},
 sn:"Das Salzbergwerk ist das ganze Jahr geöffnet, im Winter mit kürzeren Zeiten. Im Berg ist es immer etwa 10 Grad kühl, eine Jacke mitnehmen.",
 x:`Hier kam der Reichtum Salzburgs her. In den Salzwelten am Dürrnberg ziehst du einen Schutzanzug an, fährst mit der Grubenbahn in den Berg, rutschst auf Holzrutschen in die Tiefe und überquerst einen unterirdischen Salzsee mit dem Floß. Unten in Hallein erzählt das Keltenmuseum von den ersten Bergleuten.`,
 l:`Schon vor über 2500 Jahren bauten die Kelten am Dürrnberg Salz ab. Sie lebten hier in einer großen Siedlung, und ihre Gräber mit reichen Beigaben zeigen, wie wohlhabend sie wurden. Im Mittelalter übernahmen die Salzburger Erzbischöfe das Bergwerk. Das Salz wurde auf der Salzach verschifft und brachte der Stadt Salzburg ihren Reichtum und ihren Namen. Abgebaut wurde hier bis 1989.

Heute ist das Bergwerk ein Schaubergwerk. Mit der kleinen Grubenbahn fährst du in den Berg. Dann geht es zu Fuß weiter durch Stollen, über zwei lange Holzrutschen, auf denen schon die Bergleute in die Tiefe sausten, und über die Grenze nach Bayern, die unter Tage verläuft. Auf einem Floß gleitest du über einen beleuchteten Salzsee. Am Ende kommst du in ein nachgebautes Keltendorf.

In Hallein lohnt sich ein Spaziergang durch die Altstadt mit ihren bunten Häusern. Das Keltenmuseum an der Salzach zeigt Funde vom Dürrnberg, darunter eine berühmte bronzene Schnabelkanne. Auf dem Friedhof liegt Franz Xaver Gruber begraben, der Komponist von „Stille Nacht“.`,
 vor:["Führung im Salzbergwerk, ca. 1,5 Std.","Keltenmuseum in Hallein","Altstadt von Hallein und Grab von Franz Xaver Gruber"],
 src:[["Salzwelten Hallein","https://www.salzwelten.at/de/hallein/"],["Wikipedia: Salzbergwerk Hallein","https://de.wikipedia.org/wiki/Salzbergwerk_Hallein"],["Keltenmuseum Hallein","https://www.keltenmuseum.at/"],SBS.sl]},

{k:"golling", n:"Gollinger Wasserfall", c:["natur"], lat:47.60140, lon:13.13707, km:30, d:1, q:"Gollinger Wasserfall",
 pt:{min:70, how:[["🚆","Zug ab Salzburg Hbf nach Golling-Abtenau, ca. 30 Min."],["🚶","Zu Fuß zum Wasserfall, ca. 35 Min., oder Taxi"]]},
 car:{min:35, park:"Parkplatz beim Gasthof Wasserfall, von dort 10 Min. zu Fuß."},
 sn:"Der Weg ist von etwa April bis Oktober offen, im Winter kann er wegen Eis gesperrt sein. Kleiner Eintritt.",
 x:`Der Wasserfall stürzt rund 75 Meter in zwei Stufen über eine Felswand am Fuß des Hohen Göll. Ein Steig mit Brücken führt durch den Sprühnebel bis nach oben, wo das Wasser aus einer Höhle hervorquillt. Danach lohnt ein Halt in Golling, wo der Spitzenkoch Andreas Döllerer zu Hause ist.`,
 l:`Der Gollinger Wasserfall liegt im Ortsteil Torren, am Fuß des Hohen Göll. Das Wasser entspringt einer Quelle im Berg, schießt aus einer Höhle heraus und fällt über zwei Stufen rund 75 Meter in die Tiefe. Schon im 19. Jahrhundert kamen Maler und Reisende hierher, um das Naturschauspiel zu sehen.

Vom Eingang führt ein gut ausgebauter Weg mit Stufen und Brücken nach oben. An der unteren Stufe stehst du direkt im Sprühnebel, an sonnigen Vormittagen bildet sich hier oft ein Regenbogen. Oben siehst du, wie das Wasser durch einen natürlichen Felsbogen strömt. Der Aufstieg dauert etwa 20 Minuten.

In der Nähe liegen die Salzachöfen, eine wilde Schlucht, durch die sich die Salzach zwängt. Und Golling selbst ist ein hübscher Markt mit einer kleinen Burg. Feinschmecker kennen den Ort wegen Andreas Döllerer, dessen Restaurant zu den besten Österreichs zählt.`,
 vor:["Aufstieg am Wasserfall, ca. 20 Min.","Salzachöfen, Schlucht der Salzach","Markt Golling mit Burg"],
 src:[["Wikipedia: Gollinger Wasserfall","https://de.wikipedia.org/wiki/Gollinger_Wasserfall"],["Tennengau Tourismus","https://www.tennengau.com/"],SBS.sl]},

{k:"hohenwerfen", n:"Burg Hohenwerfen", c:["burg"], lat:47.48272, lon:13.18821, km:45, d:2, m:[3,4,5,6,7,8,9,10,11], q:"Burg Hohenwerfen",
 pt:{min:70, how:[["🚆","Zug ab Salzburg Hbf nach Werfen, ca. 40 Min."],["🚶","Zu Fuß zur Talstation des Burgaufzugs, ca. 20 Min."],["🚡","Schrägaufzug zur Burg, ca. 1 Min."]]},
 car:{min:40, park:"Parkplatz unterhalb der Burg, dann Schrägaufzug oder 20 Min. zu Fuß."},
 sn:"Geöffnet etwa von Ende März bis Anfang November. Die Greifvogelschau findet mehrmals täglich statt, außer bei schlechtem Wetter.",
 x:`Die Burg thront auf einem Felskegel hoch über dem Salzachtal, vor der Kulisse des Tennengebirges. Sie wurde 1077 gebaut, im selben Jahr wie die Festung Hohensalzburg. Höhepunkt ist die Greifvogelschau, bei der Adler und Falken über dich hinwegfliegen. Gut zu verbinden mit der Eisriesenwelt.`,
 l:`Erzbischof Gebhard ließ Hohenwerfen 1077 bauen, um das Salzachtal zu sichern. Wie die Festung in Salzburg entstand sie im Streit zwischen Papst und Kaiser. Später diente sie auch als Gefängnis. Erzbischof Wolf Dietrich wurde nach seiner Absetzung 1611 zuerst hierher gebracht.

Die Burg liegt rund 150 Meter über dem Tal auf einem steilen Felsen. Ein Schrägaufzug bringt dich hinauf, oder du gehst den steilen Weg zu Fuß. Bei der Führung siehst du die Waffenkammer, den Glockenturm und die Folterkammer. Vom Turm reicht der Blick über das Tal bis zu den Gipfeln des Hochkönigs.

Ein Erlebnis ist die Vorführung des Landesfalkenhofs. Adler, Geier, Falken und Uhus fliegen über den Burghof und das Tal, und die Falkner erzählen von der alten Kunst der Beizjagd. Die Burg diente auch als Filmkulisse, etwa für den Kriegsfilm „Agenten sterben einsam“ mit Clint Eastwood.`,
 vor:["Burgführung, ca. 1 Std.","Greifvogelschau des Landesfalkenhofs","Burgschenke mit Blick ins Tal"],
 src:[["Burg Hohenwerfen (Salzburger Burgen und Schlösser)","https://www.salzburg-burgen.at/de/burg-hohenwerfen/"],["Wikipedia: Burg Hohenwerfen","https://de.wikipedia.org/wiki/Burg_Hohenwerfen"],SBS.sl]},

{k:"eisriesenwelt", n:"Eisriesenwelt Werfen", c:["natur"], lat:47.49753, lon:13.19364, km:48, d:3, m:[5,6,7,8,9,10], q:"Eisriesenwelt, Werfen",
 pt:{min:90, how:[["🚆","Zug nach Werfen, ca. 40 Min."],["🚌","Shuttlebus vom Bahnhof Werfen zum Besucherzentrum, ca. 20 Min. (nur in der Saison)"],["🚶","Zu Fuß zur Seilbahn, ca. 20 Min., Seilbahn 3 Min., dann ca. 20 Min. Aufstieg zum Höhleneingang"]]},
 car:{min:55, park:"Parkplatz am Besucherzentrum, dann zu Fuß und mit der Seilbahn."},
 sn:"Geöffnet etwa von Anfang Mai bis Ende Oktober. In der Höhle hat es um 0 Grad, warme Kleidung und feste Schuhe mitnehmen. Es gibt über 1400 Stufen.",
 x:`Die größte Eishöhle der Welt liegt hoch im Tennengebirge. Mit Karbidlampen gehst du durch Hallen voller Eisfiguren, Eiswände und gefrorener Wasserfälle. Der Weg ist anstrengend, mit vielen Stufen und einem Aufstieg zur Höhle, aber das Erlebnis ist einzigartig. Plane einen ganzen Tag ein.`,
 l:`Die Eisriesenwelt ist ein über 40 Kilometer langes Höhlensystem im Tennengebirge. Nur der erste Kilometer ist vereist, und genau dort führt die Führung hin. Entdeckt wurde die Höhle für die Forschung 1879 von Anton von Posselt, systematisch erforscht ab 1912 von Alexander von Mörk und anderen.

Das Eis entsteht, weil im Winter kalte Luft in die Höhle sinkt und im Frühling Schmelzwasser hineinsickert und gefriert. So wachsen jedes Jahr neue Eisgebilde, mit Namen wie Posselt-Turm, Hymir-Burg oder Eispalast.

Der Weg ist ein kleines Abenteuer. Vom Besucherzentrum gehst du zur Seilbahn, fährst hinauf und steigst noch ein Stück zum Höhleneingang auf über 1600 Metern. In der Höhle gibt es kein elektrisches Licht. Jede Gruppe trägt Karbidlampen, und der Führer zündet an besonderen Stellen Magnesiumbänder an, die das Eis hell aufleuchten lassen. Fotografieren ist in der Höhle nicht erlaubt.`,
 vor:["Führung durch die Eishöhle, ca. 75 Min.","Blick vom Höhleneingang ins Salzachtal","Kombination mit Burg Hohenwerfen am selben Tag"],
 src:[["Eisriesenwelt","https://www.eisriesenwelt.at/"],["Wikipedia: Eisriesenwelt","https://de.wikipedia.org/wiki/Eisriesenwelt"],SBS.sl]},

{k:"klamm", n:"Liechtensteinklamm", c:["natur"], lat:47.31336, lon:13.18981, km:65, d:2, m:[5,6,7,8,9,10], q:"Liechtensteinklamm",
 pt:{min:80, how:[["🚆","Zug ab Salzburg Hbf nach St. Johann im Pongau, ca. 55 Min."],["🚕","Bus oder Taxi zur Klamm, ca. 10 Min., oder 40 Min. zu Fuß"]]},
 car:{min:60, park:"Parkplatz am Eingang der Klamm."},
 sn:"Geöffnet etwa von Mai bis Oktober. Nach einem Felssturz 2017 war die Klamm lange zu, seit 2023 führt ein neuer Weg mit Brücken und einer Wendeltreppe hindurch.",
 x:`Eine der tiefsten Klammen der Alpen. Die Großarler Ache hat sich hier bis zu 300 Meter tief in den Fels gegraben. Auf Stegen gehst du durch die enge, dunkle Schlucht, über dir nur ein schmaler Streifen Himmel. In der Nähe kocht Vitus Winkler in St. Veit mit zwei Michelin-Sternen.`,
 l:`Die Liechtensteinklamm liegt am Eingang des Großarltals bei St. Johann im Pongau. Ihren Namen hat sie von Fürst Johann II. von Liechtenstein, der 1875 den ersten Weg durch die Schlucht mitfinanzierte. Seitdem ist sie ein beliebtes Ausflugsziel.

Die Großarler Ache hat sich über Jahrtausende durch den Fels gefressen. An manchen Stellen ist die Klamm nur wenige Meter breit, die Wände ragen senkrecht auf. Das Wasser donnert unter den Stegen, und das Licht fällt grünlich herab.

2017 löste sich ein großer Felsbrocken und zerstörte Teile des Weges. Die Klamm blieb mehrere Jahre geschlossen. Seit 2023 ist sie mit einem neu gebauten Weg wieder offen. Eine Wendeltreppe in Form einer Spirale, die Helix, führt am Ende hinauf zu einer Aussichtsplattform. Für den Weg hin und zurück brauchst du etwa eine Stunde.`,
 vor:["Weg durch die Klamm mit Helix-Treppe, ca. 1 Std.","St. Johann im Pongau mit dem Pongauer Dom","Einkehr in St. Veit (siehe Essen)"],
 src:[["Liechtensteinklamm","https://www.liechtensteinklamm.at/"],["Wikipedia: Liechtensteinklamm","https://de.wikipedia.org/wiki/Liechtensteinklamm"],SBS.sl]},

/* ---- Salzkammergut ---- */
{k:"fuschlsee", n:"Fuschlsee", c:["see"], lat:47.79639, lon:13.30278, km:25, d:1, q:"Fuschl am See",
 pt:{min:35, how:[["🚌","Bus 150 ab Salzburg Hbf oder Mirabellplatz Richtung Bad Ischl, bis Fuschl, ca. 35 Min."]]},
 car:{min:30, park:"Parkplätze im Ort und am Seeufer (gebührenpflichtig)."},
 sn:"Ganzjährig schön. Im Sommer ist der See einer der saubersten und wärmsten zum Baden, mit Trinkwasserqualität.",
 x:`Der erste See des Salzkammerguts, nur eine halbe Stunde von Salzburg. Das Wasser ist türkisgrün und klar. Ein Rundweg führt in etwa drei Stunden ganz um den See, flach und ruhig. Am Westufer steht das Schloss Fuschl, einst Jagdschloss der Erzbischöfe, heute ein Luxushotel mit feinem Restaurant.`,
 l:`Der Fuschlsee ist etwa vier Kilometer lang und liegt eingebettet in bewaldete Hügel. Er gilt als einer der saubersten Seen Österreichs. Elektromotorboote sind erlaubt, Motorboote mit Verbrennungsmotor nicht, darum ist es hier besonders still.

Am Ostende liegt das Dorf Fuschl mit Badeplätzen und Gasthöfen. Der Rundweg um den See ist etwa elf Kilometer lang und fast eben, schön im Herbst, wenn die Buchen leuchten. Im Sommer springen die Salzburger hier ins klare Wasser.

Am Westufer steht auf einer Halbinsel das Schloss Fuschl. Die Fürsterzbischöfe ließen es im 15. Jahrhundert als Jagdschloss bauen. Im 20. Jahrhundert wurde es ein Hotel, berühmte Gäste kamen, und in den 1950er Jahren wurden hier die Sissi-Filme mit Romy Schneider teilweise gedreht. Heute gehört es zur Hotelgruppe Rosewood, und auf der Terrasse sitzt du mit Blick über den See.`,
 vor:["Rundweg um den See, ca. 3 Std.","Baden im Sommer","Terrasse von Schloss Fuschl (siehe Essen)"],
 src:[["Fuschlsee Tourismus","https://fuschlsee.salzkammergut.at/"],["Wikipedia: Fuschlsee","https://de.wikipedia.org/wiki/Fuschlsee"],SBS.skg]},

{k:"stgilgen", n:"St. Gilgen & Zwölferhorn", c:["see","bahn","dorf"], lat:47.76667, lon:13.36667, km:30, d:2, q:"St. Gilgen, Wolfgangsee",
 pt:{min:45, how:[["🚌","Bus 150 ab Salzburg Hbf oder Mirabellplatz Richtung Bad Ischl, bis St. Gilgen, ca. 45 Min."]]},
 car:{min:35, park:"Parkplätze im Ort und an der Zwölferhornbahn (gebührenpflichtig)."},
 sn:"Ganzjährig. Die Zwölferhornbahn hat im Frühjahr und Spätherbst Revisionspausen, die Schiffe auf dem Wolfgangsee fahren vor allem von April bis Oktober und im Advent.",
 x:`Ein Bilderbuchort am Wolfgangsee. Hier wurde Mozarts Mutter geboren, und seine Schwester Nannerl lebte hier nach ihrer Heirat. Mit der Seilbahn fährst du aufs Zwölferhorn und siehst über acht Seen. Von St. Gilgen fahren Schiffe nach St. Wolfgang und zur Schafbergbahn.`,
 l:`St. Gilgen liegt am Westende des Wolfgangsees, am Fuß des Zwölferhorns. Der Ort ist eng mit der Familie Mozart verbunden. Im Bezirksgericht am See kam 1720 Anna Maria Pertl zur Welt, die Mutter Wolfgang Amadeus Mozarts. Ihr Vater war hier Pfleger, ein Beamter des Erzbischofs. Später heiratete Mozarts Schwester Nannerl einen Mann aus St. Gilgen und lebte viele Jahre in demselben Haus. Heute erinnert dort das Mozarthaus mit einer kleinen Ausstellung an die beiden Frauen.

Der Ort hat bunte Häuser, eine Uferpromenade und kleine Cafés. Die Zwölferhornbahn bringt dich in Gondeln auf über 1500 Meter. Oben öffnet sich der Blick über den Wolfgangsee, den Mondsee, den Fuschlsee und viele andere Seen bis zum Dachstein.

Vom Hafen fahren Schiffe über den See nach St. Wolfgang und Strobl. So lässt sich ein ganzer Tag im Salzkammergut verbringen, mit Seilbahn, Schiff und Zahnradbahn.`,
 vor:["Zwölferhornbahn, Blick über die Seen","Mozarthaus am See","Schifffahrt nach St. Wolfgang"],
 src:[["Wolfgangsee Tourismus","https://wolfgangsee.salzkammergut.at/"],["Wikipedia: St. Gilgen","https://de.wikipedia.org/wiki/St._Gilgen"],["Wikipedia: Zwölferhorn","https://de.wikipedia.org/wiki/Zw%C3%B6lferhorn"],SBS.skg]},

{k:"schafberg", n:"St. Wolfgang & Schafbergbahn", c:["bahn","see","dorf"], lat:47.74218, lon:13.43893, km:50, d:3, m:[4,5,6,7,8,9,10,11,12], q:"Schafbergbahn, St. Wolfgang im Salzkammergut",
 pt:{min:85, how:[["🚌","Bus 150 nach St. Gilgen, ca. 45 Min."],["⛴️","Schiff von St. Gilgen nach St. Wolfgang, ca. 40 Min. (in der Saison)"],["🚂","Schafbergbahn auf den Gipfel, ca. 35 Min."]]},
 car:{min:55, park:"Parkplätze an der Talstation der Schafbergbahn in St. Wolfgang."},
 sn:"Die Schafbergbahn fährt etwa von Ende April bis Ende Oktober. Im Advent ist in St. Wolfgang der Wolfgangseer Advent mit schwimmendem Adventkranz, Schiffe und Märkte dann am Wochenende sehr voll.",
 x:`Die Schafbergbahn ist die steilste Zahnradbahn Österreichs. Seit 1893 fährt sie von St. Wolfgang auf den 1783 Meter hohen Schafberg. Oben liegen dir drei Seen zu Füßen. Unten wartet der Wallfahrtsort St. Wolfgang mit dem berühmten Pacher-Altar und dem Hotel Im Weissen Rössl.`,
 l:`St. Wolfgang liegt am Nordufer des Wolfgangsees und ist seit dem Mittelalter ein Wallfahrtsort. In der Pfarrkirche steht der Flügelaltar von Michael Pacher, geschaffen von 1471 bis 1481. Er gilt als eines der bedeutendsten Werke der Spätgotik. Die Schnitzfiguren in Gold zeigen die Krönung Mariens, die Tafeln sind fein bemalt.

Weltberühmt wurde der Ort durch das Singspiel „Im weißen Rößl“ von Ralph Benatzky aus dem Jahr 1930. Das Hotel gibt es wirklich, direkt am See, mit Terrasse und Seebad.

Die Schafbergbahn startet am Ortsrand. Ihre Dampf- und Dieselloks schieben die roten Wagen in etwa 35 Minuten auf den Gipfel. Oben auf dem Schafberg steht ein altes Berghotel, und der Blick ist überwältigend: Der Mondsee, der Attersee und der Wolfgangsee liegen direkt unter dir, dahinter der Dachstein und an klaren Tagen der Böhmerwald.`,
 vor:["Fahrt mit der Schafbergbahn und Blick über die Seen","Pacher-Altar in der Pfarrkirche St. Wolfgang","Terrasse am Weissen Rössl"],
 src:[["SchafbergBahn (Salzkammergut Erlebnis)","https://www.schafbergbahn.at/"],["Wikipedia: Schafbergbahn","https://de.wikipedia.org/wiki/Schafbergbahn"],["Wikipedia: St. Wolfgang im Salzkammergut","https://de.wikipedia.org/wiki/St._Wolfgang_im_Salzkammergut"],SBS.skg]},

{k:"mondsee", n:"Mondsee", c:["see","kloster","dorf"], lat:47.85618, lon:13.35142, km:28, d:2, q:"Basilika St. Michael, Mondsee",
 pt:{min:45, how:[["🚌","Bus 140 ab Salzburg Hbf oder Mirabellplatz nach Mondsee, ca. 45 Min."]]},
 car:{min:30, park:"Parkplätze im Ort und am See (gebührenpflichtig)."},
 sn:"Ganzjährig. Im Sommer Bootsverleih und Badeplätze, im Advent ein kleiner Markt vor der Basilika.",
 x:`Der Ort am gleichnamigen See ist berühmt für seine gelbe Basilika. Hier wurde 1965 die Hochzeit von Maria und Georg von Trapp für „The Sound of Music“ gedreht. Rund um den Marktplatz liegen Cafés, am See eine Promenade und Badeplätze.`,
 l:`Im Jahr 748 gründete Herzog Odilo von Bayern hier ein Benediktinerkloster. Es wurde eines der wichtigsten Klöster im Land, mit einer berühmten Schreibstube. 1791 wurde es aufgelöst. Die Klosterkirche wurde zur Pfarrkirche, seit 2005 trägt sie den Titel Basilika.

Die Kirche ist spätgotisch und innen barock ausgestattet, mit vielen Altären des Bildhauers Meinrad Guggenbichler. Weltbekannt wurde sie durch den Film „The Sound of Music“: Hier schreitet Maria im Brautkleid durch das Kirchenschiff zu Georg von Trapp. Die echte Hochzeit fand in Salzburg im Stift Nonnberg statt.

Der Mondsee ist einer der wärmsten Seen des Salzkammerguts. Er hat seinen Namen vielleicht von seiner Form, die an einen Halbmond erinnert. Am Ufer gibt es Badeplätze und Bootsverleih. Rund um den Marktplatz liegen Cafés und Konditoreien.`,
 vor:["Basilika St. Michael","Spaziergang an der Seepromenade","Freilichtmuseum Mondseer Rauchhaus"],
 src:[["Mondsee-Irrsee Tourismus","https://mondsee.salzkammergut.at/"],["Wikipedia: Mondsee (Gemeinde)","https://de.wikipedia.org/wiki/Mondsee_(Gemeinde)"],SBS.skg]},

{k:"badischl", n:"Bad Ischl & Kaiservilla", c:["burg","dorf","therme"], lat:47.71499, lon:13.62101, km:55, d:3, q:"Kaiservilla, Bad Ischl",
 pt:{min:100, how:[["🚌","Bus 150 ab Salzburg Hbf nach Bad Ischl, ca. 1 Std. 40 Min."],["🚶","Vom Busbahnhof zur Kaiservilla ca. 15 Min."]]},
 car:{min:55, park:"Parkplätze im Ort und an der Kaiservilla."},
 sn:"Die Kaiservilla zeigt man etwa von April bis Oktober mit Führung, im Advent an einigen Tagen. Der Park ist im Sommer offen. Die Therme ist ganzjährig geöffnet.",
 x:`In Bad Ischl verbrachte Kaiser Franz Joseph über 60 Sommer. In der Kaiservilla erfährst du, wie er hier wohnte, jagte und Politik machte. Im Ort warten Kaffeehäuser wie die Konditorei Zauner mit dem berühmten Zaunerstollen, dazu Promenaden an der Traun und eine Therme.`,
 l:`Im 19. Jahrhundert wurde Bad Ischl zum Kurort, berühmt für seine Solebäder. Die Mutter von Franz Joseph, Erzherzogin Sophie, kam zur Kur hierher, und ihre Söhne nannte man scherzhaft die Salzprinzen. 1853 verlobte sich der junge Kaiser in Bad Ischl mit Elisabeth, der späteren Kaiserin Sisi. Als Hochzeitsgeschenk bekamen sie die Kaiservilla.

Franz Joseph verbrachte hier fast jeden Sommer. In der Villa unterschrieb er 1914 die Kriegserklärung an Serbien, die zum Ersten Weltkrieg führte. Die Villa gehört bis heute den Nachfahren des Kaisers. Bei der Führung siehst du sein Arbeitszimmer, Jagdtrophäen und private Räume. Im Park steht das Marmorschlössl, ein kleines Teehaus der Kaiserin.

Bad Ischl war 2024 Europäische Kulturhauptstadt, zusammen mit dem Salzkammergut. Im Ort lohnt die Konditorei Zauner, seit 1832, mit dem Zaunerstollen aus Haselnuss und Schokolade.`,
 vor:["Führung durch die Kaiservilla","Konditorei Zauner","Esplanade an der Traun und Salzkammergut-Therme"],
 src:[["Kaiservilla Bad Ischl","https://www.kaiservilla.at/"],["Wikipedia: Kaiservilla","https://de.wikipedia.org/wiki/Kaiservilla"],["Wikipedia: Bad Ischl","https://de.wikipedia.org/wiki/Bad_Ischl"],SBS.skg]},

{k:"hallstatt", n:"Hallstatt", c:["dorf","see"], lat:47.56240, lon:13.64905, km:75, d:3, q:"Hallstatt Marktplatz",
 pt:{min:150, how:[["🚌","Bus 150 nach Bad Ischl, ca. 1 Std. 40 Min."],["🚆","Zug nach Hallstatt, ca. 25 Min."],["⛴️","Fähre über den See in den Ort, ca. 10 Min."]]},
 car:{min:75, park:"Große Parkplätze P1 und P2 am Ortsrand, der Ort selbst ist autofrei."},
 sn:"Ganzjährig, im Sommer und an Wochenenden sehr voll. Am frühen Morgen oder am späten Nachmittag ist es ruhiger. Das Salzbergwerk ist etwa von April bis Oktober und im Advent offen.",
 x:`Das berühmte Dorf zwischen steilen Bergen und dem Hallstätter See gehört zum UNESCO-Welterbe. Seit über 7000 Jahren wird hier Salz abgebaut. Mit der Standseilbahn fährst du zum Salzbergwerk und zum Welterbeblick. Das Beinhaus mit bemalten Schädeln ist einzigartig. Mit Bus und Bahn ist es weit, mit dem Auto gut machbar.`,
 l:`Hallstatt liegt auf einem schmalen Streifen Land zwischen dem See und der Felswand des Dachsteingebirges. Die Häuser kleben übereinander am Hang, und die Kirchtürme spiegeln sich im Wasser. Kein Wunder, dass dieser Blick um die Welt ging.

Die Geschichte des Ortes ist die Geschichte des Salzes. Schon vor rund 7000 Jahren holten Menschen hier Salz aus dem Berg. Die Funde aus einem Gräberfeld waren so bedeutend, dass eine ganze Epoche nach dem Ort benannt ist: die Hallstattzeit, die frühe Eisenzeit in Europa. Das Salzbergwerk ist das älteste der Welt, das noch in Betrieb ist.

Neben der katholischen Kirche liegt das Beinhaus. Weil der Friedhof am Hang so klein ist, wurden Gebeine nach einiger Zeit ausgegraben und hier aufbewahrt. Viele Schädel sind bemalt, mit Namen, Daten, Blumen und Kränzen. Über 600 sind es.

Mit der Salzbergbahn fährst du hinauf zum Skywalk, dem Welterbeblick, mit einer Plattform hoch über dem Dorf.`,
 vor:["Salzbergbahn und Welterbeblick","Salzbergwerk mit Führung","Beinhaus an der katholischen Kirche","Spaziergang an der Seepromenade"],
 src:[["UNESCO: Hallstatt-Dachstein/Salzkammergut","https://whc.unesco.org/en/list/806/"],["Wikipedia: Hallstatt","https://de.wikipedia.org/wiki/Hallstatt"],["Salzwelten Hallstatt","https://www.salzwelten.at/de/hallstatt/"],SBS.skg]},

{k:"gmunden", n:"Gmunden & Traunsee", c:["see","burg","dorf"], lat:47.91144, lon:13.79206, km:75, d:3, q:"Seeschloss Ort, Gmunden",
 pt:{min:100, how:[["🚆","Zug ab Salzburg Hbf nach Attnang-Puchheim, ca. 50 Min."],["🚆","Umsteigen nach Gmunden, ca. 15 Min."],["🚋","Traunseetram oder zu Fuß zur Esplanade"]]},
 car:{min:65, park:"Parkplätze an der Esplanade und beim Seeschloss Ort."},
 sn:"Ganzjährig. Das Seeschloss ist von außen und im Hof frei zugänglich. Die Traunsee-Schiffe fahren vor allem im Sommer.",
 x:`Gmunden liegt am Nordufer des Traunsees, des tiefsten Sees Österreichs. Wahrzeichen ist das Seeschloss Ort auf einer kleinen Insel, verbunden durch einen langen Holzsteg. Die Stadt ist bekannt für ihre grün geflammte Keramik. Auf dem Weg liegt Traunkirchen mit einem der besten Restaurants der Gegend.`,
 l:`Gmunden war lange eine Salzstadt. Von hier aus wurde das Salz aus Hallstatt und Bad Ischl über die Traun weiter verschifft. Später wurde sie eine elegante Sommerfrische, mit Villen und einer langen Esplanade am See.

Das Seeschloss Ort steht auf einer kleinen Insel im See. Ein langer Holzsteg verbindet es mit dem Landschloss am Ufer. Das Schloss ist sehr alt, die Anfänge reichen ins Mittelalter. Bekannt wurde es durch die Fernsehserie „Schlosshotel Orth“. Im Innenhof mit Arkaden und im kleinen Café kannst du gemütlich sitzen.

Gmunden ist auch die Stadt der Keramik. Die Gmundner Keramik mit dem grünen Flammendekor findest du in vielen Küchen in Österreich. In der Manufaktur kannst du zusehen, wie sie bemalt wird.

Gegenüber erhebt sich der Traunstein, mit seiner steilen Felswand das Wahrzeichen des Sees.`,
 vor:["Seeschloss Ort und Holzsteg","Esplanade und Rathausplatz mit Keramik-Glockenspiel","Gmundner Keramik Manufaktur","Abstecher nach Traunkirchen"],
 src:[["Traunsee-Almtal Tourismus","https://traunsee-almtal.salzkammergut.at/"],["Wikipedia: Seeschloss Ort","https://de.wikipedia.org/wiki/Seeschloss_Ort"],["Wikipedia: Gmunden","https://de.wikipedia.org/wiki/Gmunden"],SBS.skg]},

/* ---- Berchtesgadener Land (Bayern) ---- */
{k:"koenigssee", n:"Königssee & St. Bartholomä", c:["see","kloster"], lat:47.58803, lon:12.98884, km:30, d:3, q:"Königssee Seelände, Schönau",
 pt:{min:65, how:[["🚌","Bus 840 ab Salzburg Hbf nach Berchtesgaden Bahnhof, ca. 45 Min."],["🚌","Bus 841 zum Königssee, ca. 10 Min."],["⛴️","Elektroboot nach St. Bartholomä, ca. 35 Min."]]},
 car:{min:40, park:"Großer Parkplatz am Königssee (gebührenpflichtig)."},
 sn:"Die Boote fahren das ganze Jahr nach St. Bartholomä, im Winter seltener und bei Eis nicht. Im Sommer bis Salet mit Weg zum Obersee.",
 x:`Der Königssee liegt wie ein Fjord zwischen steilen Felswänden. Mit leisen Elektrobooten fährst du über das smaragdgrüne Wasser. Unterwegs spielt der Bootsführer an der Echowand Trompete, und das Echo hallt mehrfach zurück. Ziel ist die Wallfahrtskirche St. Bartholomä mit ihren roten Zwiebelkuppeln vor der Watzmann-Ostwand.`,
 l:`Der Königssee ist etwa acht Kilometer lang und bis zu 190 Meter tief. Er liegt im Nationalpark Berchtesgaden, und um das Wasser sauber zu halten, fahren hier seit über hundert Jahren nur Elektroboote.

Auf halber Strecke hält das Boot an der Echowand. Der Bootsführer spielt auf dem Flügelhorn eine kurze Melodie, und die Felswände werfen sie mehrfach zurück. Dann taucht die Halbinsel von St. Bartholomä auf: eine kleine Kirche mit roten Kuppeln, daneben ein Jagdschloss der bayerischen Könige, heute ein Gasthaus. Dahinter steigt die Watzmann-Ostwand fast 2000 Meter senkrecht auf. Sie ist die höchste Felswand der Ostalpen.

In St. Bartholomä gibt es frisch geräucherten Saibling aus dem See. Wer mehr Zeit hat, fährt weiter bis Salet und geht zum Obersee, einem kleinen See mit einer Almhütte und dem Röthbach-Wasserfall dahinter.`,
 vor:["Bootsfahrt mit Echo an der Echowand","Kirche St. Bartholomä","Weg zum Obersee (Sommer)","Malerwinkel-Rundweg am Nordende"],
 src:[["Bayerische Seenschifffahrt: Königssee","https://www.seenschifffahrt.de/de/koenigssee/"],["Wikipedia: Königssee","https://de.wikipedia.org/wiki/K%C3%B6nigssee"],["Nationalpark Berchtesgaden","https://www.nationalpark-berchtesgaden.bayern.de/"],SBS.bgl]},

{k:"kehlstein", n:"Kehlsteinhaus & Obersalzberg", c:["bahn","natur"], lat:47.61150, lon:13.04193, km:35, d:2, m:[5,6,7,8,9,10], rain:1, q:"Kehlsteinhaus",
 pt:{min:85, how:[["🚌","Bus 840 nach Berchtesgaden Bahnhof, ca. 45 Min."],["🚌","Bus 838 zum Obersalzberg, ca. 15 Min."],["🚌","Kehlsteinbus, ca. 15 Min., dann Aufzug im Berg"]]},
 car:{min:45, park:"Parkplatz am Obersalzberg (Kehlstein-Busabfahrt), die Straße zum Kehlstein ist für Autos gesperrt."},
 sn:"Das Kehlsteinhaus ist etwa von Mitte Mai bis Ende Oktober erreichbar. Die Dokumentation Obersalzberg ist ganzjährig geöffnet und auch bei Regen ein Ziel.",
 x:`Das Haus auf dem Gipfel des Kehlsteins wurde 1938 für Adolf Hitler gebaut. Heute ist es ein Ausflugslokal mit einem der schönsten Blicke in den Alpen. Ein Spezialbus fährt die kühne Straße hinauf, ein Messingaufzug im Fels bringt dich das letzte Stück. Unten erklärt die Dokumentation Obersalzberg die Geschichte dieses Ortes.`,
 l:`Der Obersalzberg oberhalb von Berchtesgaden war in der NS-Zeit ein zweiter Regierungssitz. Hitler hatte hier sein Haus, den Berghof, und die Parteiführung baute sich Villen, Kasernen und Bunker. Nach dem Krieg wurden die meisten Gebäude abgerissen. Die Dokumentation Obersalzberg erzählt in einer großen Ausstellung, was hier geschah und wie es mit den Verbrechen des Regimes zusammenhängt. Du kannst auch in die alten Bunkeranlagen gehen.

Das Kehlsteinhaus auf 1834 Metern war ein Geschenk der Partei zu Hitlers 50. Geburtstag. Er selbst war nur selten dort. Die Straße hinauf ist eine Meisterleistung des Straßenbaus, mit Tunneln und Felsgalerien. Am Ende führt ein Tunnel in den Berg zu einem Aufzug mit Messingwänden, der dich 124 Meter hinauf bringt.

Heute ist das Haus ein Gasthaus. Die Einnahmen gehen an eine Stiftung. Von der Terrasse siehst du auf den Königssee, den Watzmann und bis nach Salzburg.`,
 vor:["Dokumentation Obersalzberg mit Bunkeranlagen","Fahrt mit Kehlsteinbus und Aufzug","Rundweg auf dem Kehlstein-Gipfel"],
 src:[["Dokumentation Obersalzberg (Institut für Zeitgeschichte)","https://www.obersalzberg.de/"],["Wikipedia: Kehlsteinhaus","https://de.wikipedia.org/wiki/Kehlsteinhaus"],["Kehlsteinhaus","https://www.kehlsteinhaus.de/"],SBS.bgl]},

{k:"bgdsalz", n:"Salzbergwerk Berchtesgaden", c:["natur"], lat:47.63769, lon:13.01775, km:25, d:2, rain:1, q:"Salzbergwerk Berchtesgaden",
 pt:{min:50, how:[["🚌","Bus 840 ab Salzburg Hbf Richtung Berchtesgaden, bis Salzbergwerk, ca. 45 Min."]]},
 car:{min:30, park:"Parkplatz am Salzbergwerk."},
 sn:"Ganzjährig geöffnet, im Sommer und bei Regen voll. Tickets online mit Zeitfenster buchen.",
 x:`Seit 1517 wird im Berchtesgadener Salzbergwerk Salz abgebaut, bis heute. Mit der Grubenbahn fährst du in den Berg, rutschst auf langen Holzrutschen in die Tiefe und gleitest mit einem Floß über einen unterirdischen Salzsee. Ein gutes Ziel für Regentage, und schnell von Salzburg zu erreichen.`,
 l:`Das Salzbergwerk Berchtesgaden ist das älteste aktive Salzbergwerk Deutschlands. 1517 schlugen die Bergleute hier den ersten Stollen in den Berg, damals im Auftrag des Fürstpropstes von Berchtesgaden, eines kleinen geistlichen Staates. Berchtesgaden und Salzburg waren lange Konkurrenten im Salzhandel.

Bei der Führung ziehst du Bergmannskleidung an und fährst mit der Grubenbahn tief in den Berg. Zu Fuß geht es weiter durch Stollen, über zwei Bergmannsrutschen in die Tiefe und mit einem Floß über den Spiegelsee, einen unterirdischen See mit Licht und Musik. In der Salzkathedrale zeigt eine Lichtinstallation, wie Sole entsteht.

Heute wird das Salz gelöst, als Sole durch Leitungen nach Bad Reichenhall gepumpt und dort gesiedet. Die alte Soleleitung von Berchtesgaden nach Bad Reichenhall war im 19. Jahrhundert eine technische Meisterleistung.`,
 vor:["Führung mit Grubenbahn, Rutschen und Salzsee, ca. 1 Std.","Berchtesgaden Markt und Schlossplatz"],
 src:[["Salzbergwerk Berchtesgaden","https://www.salzbergwerk.de/"],["Wikipedia: Salzbergwerk Berchtesgaden","https://de.wikipedia.org/wiki/Salzbergwerk_Berchtesgaden"],SBS.bgl]},

{k:"reichenhall", n:"Bad Reichenhall & Alte Saline", c:["therme","dorf"], lat:47.72178, lon:12.87711, km:20, d:2, rain:1, q:"Alte Saline, Bad Reichenhall",
 pt:{min:40, how:[["🚆","Zug ab Salzburg Hbf über Freilassing nach Bad Reichenhall, ca. 30 Min."],["🚶","Zur Alten Saline ca. 10 Min."]]},
 car:{min:25, park:"Parkhäuser in der Innenstadt."},
 sn:"Ganzjährig. Die Rupertustherme ist das ganze Jahr geöffnet, das Gradierwerk im Kurpark vor allem im Sommerhalbjahr.",
 x:`Die Kurstadt lebt seit Jahrtausenden vom Salz. In der Alten Saline treiben riesige Wasserräder noch heute die Pumpen für die Sole an. Im Kurpark atmest du am Gradierwerk salzige Luft, und in der Rupertustherme badest du in warmer Sole mit Blick auf die Berge.`,
 l:`Unter Bad Reichenhall liegen salzhaltige Quellen. Schon die Kelten und Römer nutzten sie, und im Mittelalter war die Stadt eines der wichtigsten Salzzentren in Europa. 1834 brannte die alte Saline ab. König Ludwig I. von Bayern ließ sie danach prachtvoll neu bauen, wie ein Schloss mit Brunnenhaus und Kapelle.

In den Gewölben unter der Alten Saline drehen sich große Wasserräder, angetrieben vom Wasser des Grabenbachs. Sie bewegen die Pumpen, die die Sole aus der Tiefe holen. Bei einer Führung gehst du durch die Stollen und siehst die alte Technik in Betrieb.

Im 19. Jahrhundert wurde Reichenhall ein mondänes Kurbad. Im Königlichen Kurgarten steht das Gradierwerk, eine lange Wand aus Schwarzdornreisig, über die Sole rieselt. Die salzige Luft soll den Atemwegen guttun. In der Rupertustherme badest du in Solebecken, mit Blick auf den Predigtstuhl, den Hausberg mit seiner historischen Seilbahn von 1928.`,
 vor:["Führung in der Alten Saline","Gradierwerk im Kurgarten","Rupertustherme","Predigtstuhlbahn"],
 src:[["Alte Saline Bad Reichenhall","https://www.alte-saline.de/"],["Wikipedia: Alte Saline (Bad Reichenhall)","https://de.wikipedia.org/wiki/Alte_Saline_(Bad_Reichenhall)"],["Bad Reichenhall Tourismus","https://www.bad-reichenhall.de/"],SBS.bgl]},

/* ---- Flachgau und Salzach ---- */
{k:"maria-plain", n:"Maria Plain", c:["kloster"], lat:47.83865, lon:13.03981, km:6, d:1, q:"Wallfahrtsbasilika Maria Plain",
 pt:{min:35, how:[["🚌","Bus 21 ab Hanuschplatz bis Bergheim Maria Plain/Plainbrücke, ca. 15 Min."],["🚶","Kreuzweg hinauf zur Basilika, ca. 20 Min."]]},
 car:{min:15, park:"Kleiner Parkplatz an der Basilika."},
 sn:"Ganzjährig. Am schönsten am späten Nachmittag mit Blick auf die Stadt im Abendlicht.",
 x:`Die Wallfahrtskirche auf dem Plainberg ist von der Stadt aus zu sehen und bietet selbst einen schönen Blick über Salzburg zur Festung. Ein Kreuzweg mit Kapellen führt hinauf. Der Legende nach schrieb Mozart seine Krönungsmesse für das Gnadenbild hier, belegt ist das aber nicht.`,
 l:`Maria Plain liegt auf einem Hügel nördlich der Stadt, in der Gemeinde Bergheim. Die zweitürmige Barockkirche wurde von 1671 bis 1674 gebaut, um ein Marienbild zu verehren. Dieses Bild soll 1633 einen Brand in Bayern unversehrt überstanden haben und kam so nach Salzburg. Seitdem pilgern Menschen hierher.

1751 wurde das Gnadenbild feierlich gekrönt. Jedes Jahr wird daran mit einem Fest erinnert. Lange erzählte man, Mozart habe seine Krönungsmesse von 1779 für dieses Fest geschrieben. Heute halten Fachleute das für unwahrscheinlich, die Messe entstand wohl für den Salzburger Dom. Die Geschichte hält sich aber hartnäckig.

Der Weg hinauf führt an Kapellen mit Szenen der Passion vorbei. Oben wartet ein weiter Blick: im Süden die ganze Stadt mit der Festung, dahinter Untersberg und Hoher Göll. Neben der Kirche gibt es einen Gasthof mit Terrasse.`,
 vor:["Kreuzweg zur Basilika","Blick auf Salzburg und die Berge","Einkehr im Gasthof neben der Kirche"],
 src:[["Wikipedia: Maria Plain","https://de.wikipedia.org/wiki/Maria_Plain"],["Erzdiözese Salzburg: Maria Plain","https://www.eds.at/"],SBS.sl]},

{k:"anif", n:"Wasserschloss Anif", c:["burg"], lat:47.74500, lon:13.07028, km:8, d:1, q:"Schloss Anif",
 pt:{min:30, how:[["🚌","Bus 25 ab Mirabellplatz oder Rathaus Richtung Grödig, bis Anif, ca. 25 Min."]]},
 car:{min:15, park:"Keine Parkplätze am Schloss, im Ort parken."},
 sn:"Das Schloss ist in Privatbesitz und nicht zu besichtigen. Du siehst es vom Ufer des Weihers. Gut zu verbinden mit Hellbrunn.",
 x:`Ein märchenhaftes Wasserschloss, das scheinbar im Teich schwimmt. Es ist privat, aber der Blick vom Ufer ist wunderschön, besonders mit Spiegelung im Wasser. In der Nähe liegen Hellbrunn und einige gute Wirtshäuser.`,
 l:`Das Wasserschloss Anif steht auf einer kleinen Insel in einem Weiher südlich von Salzburg. Erste Bauten gab es schon im 16. Jahrhundert, als Sommersitz der Bischöfe von Chiemsee. Seine heutige Gestalt im Stil der englischen Neugotik bekam es um 1840. Mit seinen Türmchen und Zinnen sieht es aus wie aus einem Märchen.

Das Schloss gehört bis heute einer Adelsfamilie und ist nicht zu besichtigen. Am besten siehst du es vom Ufer an der Straße, besonders am Morgen, wenn sich die Fassade im ruhigen Wasser spiegelt. Es diente auch als Filmkulisse.

In Anif lebte und starb der Dirigent Herbert von Karajan, er liegt auf dem Friedhof von Anif begraben.`,
 vor:["Blick auf das Schloss vom Weiher","Grab Herbert von Karajans am Friedhof Anif","Kombination mit Schloss Hellbrunn"],
 src:[["Wikipedia: Schloss Anif","https://de.wikipedia.org/wiki/Schloss_Anif"],SBS.sl]},

{k:"freilicht", n:"Salzburger Freilichtmuseum", c:["dorf"], lat:47.74993, lon:12.95087, km:15, d:2, m:[3,4,5,6,7,8,9,10,11,12], q:"Salzburger Freilichtmuseum, Großgmain",
 pt:{min:40, how:[["🚌","Bus 180 ab Salzburg Hbf nach Großgmain, bis Freilichtmuseum, ca. 35 Min."]]},
 car:{min:20, park:"Großer Parkplatz am Museum."},
 sn:"Geöffnet etwa von Ende März bis Anfang November, dazu an den Adventwochenenden. Montags meist geschlossen, im Sommer täglich.",
 x:`Über hundert alte Bauernhäuser, Mühlen und Werkstätten aus dem ganzen Land Salzburg wurden hier am Fuß des Untersbergs wieder aufgebaut. Du gehst durch fünf Jahrhunderte ländliches Leben, eine historische Bahn fährt durch das Gelände. Schön für einen halben Tag.`,
 l:`Das Salzburger Freilichtmuseum in Großgmain wurde 1984 eröffnet. Auf einem weiten Gelände stehen originale Gebäude aus allen Gauen des Landes: Bauernhöfe aus dem Pinzgau und dem Lungau, Almhütten, Mühlen, eine Schmiede, eine Schule und Kapellen. Sie wurden an ihrem alten Ort abgebaut und hier Stück für Stück wieder aufgestellt.

In den Häusern siehst du, wie die Menschen früher lebten: Stuben mit Kachelofen, Rauchküchen ohne Kamin, Kammern für Mägde und Knechte. An vielen Tagen zeigen Handwerker alte Techniken, und im Gasthaus gibt es Bauernkrapfen.

Eine kleine historische Bahn fährt durch das Gelände, so musst du die Wege nicht alle zu Fuß gehen. Im Advent gibt es hier einen ruhigen, ländlichen Adventmarkt.`,
 vor:["Bauernhäuser aus allen Gauen","Fahrt mit der Museumsbahn","Handwerksvorführungen an Aktionstagen"],
 src:[["Salzburger Freilichtmuseum","https://www.freilichtmuseum.com/"],["Wikipedia: Salzburger Freilichtmuseum","https://de.wikipedia.org/wiki/Salzburger_Freilichtmuseum"],SBS.sl]},

{k:"oberndorf", n:"Oberndorf & Stille-Nacht-Kapelle", c:["kloster","feste","dorf"], lat:47.94556, lon:12.93642, km:20, d:1, q:"Stille-Nacht-Kapelle, Oberndorf bei Salzburg",
 pt:{min:40, how:[["🚆","Salzburger Lokalbahn S1 ab Hauptbahnhof nach Oberndorf, ca. 30 Min."],["🚶","Zur Stille-Nacht-Kapelle ca. 10 Min."]]},
 car:{min:25, park:"Parkplätze in der Nähe der Kapelle."},
 sn:"Ganzjährig. Am 24. Dezember wird um 17 Uhr vor der Kapelle das Lied in der Gedenkfeier gesungen, dann ist es sehr voll. Im Advent gibt es ein eigenes Postamt mit Sonderstempel.",
 x:`Hier erklang an Heiligabend 1818 zum ersten Mal das Lied „Stille Nacht, heilige Nacht“. Joseph Mohr hatte den Text geschrieben, Franz Xaver Gruber die Melodie. Die Kirche von damals gibt es nicht mehr, an ihrer Stelle steht die kleine Stille-Nacht-Kapelle. Ein Museum erzählt die Geschichte des Liedes.`,
 l:`Oberndorf liegt an der Salzach, gegenüber vom bayerischen Laufen. Im 19. Jahrhundert lebten hier Schiffer, die das Salz auf dem Fluss transportierten. Ihre Kirche war St. Nikolaus.

Am 24. Dezember 1818 war der Hilfspriester Joseph Mohr hier. Er bat den Lehrer und Organisten Franz Xaver Gruber, eine Melodie für sein Gedicht „Stille Nacht“ zu schreiben, für zwei Stimmen und Gitarre. Bei der Christmette sangen die beiden das Lied zum ersten Mal. Warum mit Gitarre, ist nicht ganz klar. Eine Geschichte erzählt, die Orgel sei kaputt gewesen.

Über Tiroler Sängerfamilien, die auf Reisen gingen, verbreitete sich das Lied in der Welt. Heute ist es in über 300 Sprachen übersetzt und seit 2011 Teil des immateriellen Kulturerbes in Österreich.

Die Nikolauskirche wurde nach Hochwasserschäden abgerissen. An ihrer Stelle entstand von 1924 bis 1937 die kleine Stille-Nacht-Kapelle. Im Stille-Nacht-Museum daneben erfährst du mehr über die beiden Männer und die Geschichte des Liedes.`,
 vor:["Stille-Nacht-Kapelle","Stille-Nacht-Museum","Über die Salzachbrücke in die bayerische Altstadt von Laufen"],
 src:[["Stille Nacht Oberndorf","https://www.stillenacht-oberndorf.at/"],["Wikipedia: Stille-Nacht-Kapelle","https://de.wikipedia.org/wiki/Stille-Nacht-Kapelle"],["Wikipedia: Stille Nacht, heilige Nacht","https://de.wikipedia.org/wiki/Stille_Nacht,_heilige_Nacht"],SBS.sl]},

{k:"mattsee", n:"Mattsee & Trumer Seen", c:["see","kloster"], lat:47.97066, lon:13.10383, km:22, d:2, q:"Stift Mattsee",
 pt:{min:45, how:[["🚌","Bus 120 ab Salzburg Hbf oder Mirabellplatz nach Mattsee, ca. 45 Min."]]},
 car:{min:30, park:"Parkplätze am Seeufer und im Ort."},
 sn:"Ganzjährig, im Sommer Baden in drei Seen. Die Schlossberg-Ruine ist frei zugänglich.",
 x:`Drei Seen, sanfte Hügel und ein altes Stift: Das Trumer Seenland nördlich von Salzburg ist ruhig und ländlich. Der Ort Mattsee liegt zwischen Mattsee und Obertrumer See, mit dem Stift aus dem 8. Jahrhundert und einem kleinen Burghügel. Gleich nebenan braut Trumer in Obertrum sein bekanntes Pils.`,
 l:`Das Trumer Seenland mit Mattsee, Obertrumer See und Grabensee ist eine Landschaft aus Wiesen, Wäldern und Wasser. Hier gibt es keine hohen Berge, dafür weite Blicke und ruhige Badeplätze.

Im Ort Mattsee steht das Stift, gegründet um 777 vom bayerischen Herzog Tassilo. Heute ist es ein Kollegiatstift. Die Stiftskirche ist barock ausgestattet, im Kreuzgang und Kapitelhaus spürt man die lange Geschichte. Gleich daneben erhebt sich der Schlossberg mit den Resten einer Burg, von oben siehst du über die Seen.

Im Sommer kannst du in allen drei Seen baden, mit dem Boot hinausfahren oder um den Obertrumer See radeln. Im nahen Obertrum liegt die Trumer Brauerei, deren Pils in ganz Österreich und darüber hinaus getrunken wird, mit dem Braugasthof Sigl am Dorfplatz.`,
 vor:["Stift Mattsee und Kreuzgang","Schlossberg mit Burgruine","Baden im Mattsee oder Obertrumer See","Braugasthof Sigl in Obertrum"],
 src:[["Salzburger Seenland Tourismus","https://www.seenland.at/"],["Wikipedia: Mattsee (Gemeinde)","https://de.wikipedia.org/wiki/Mattsee_(Gemeinde)"],SBS.sl]},

{k:"burghausen", n:"Burghausen", c:["burg","dorf"], lat:48.16015, lon:12.83123, km:60, d:3, q:"Burg zu Burghausen",
 pt:{min:110, how:[["🚆","Zug ab Salzburg Hbf über Freilassing und Mühldorf, ca. 1 Std. 45 Min."],["🚶","Vom Bahnhof Burghausen zur Burg ca. 20 Min."]]},
 car:{min:60, park:"Parkplätze an der Burg und in der Altstadt."},
 sn:"Die Burg ist ganzjährig zugänglich, die Museen haben im Winter kürzere Zeiten.",
 x:`Mehr als einen Kilometer lang zieht sich die Burg über einen Bergrücken über der Salzach. Sie gilt als längste Burganlage der Welt. Unten liegt eine bunte Altstadt mit Inn-Salzach-Häusern. Mit dem Auto eine Stunde, für einen gemütlichen Tag in Bayern.`,
 l:`Die Burg zu Burghausen steht auf einem schmalen Bergrücken zwischen der Salzach und dem Wöhrsee. Mit rund 1050 Metern Länge gilt sie als längste Burg der Welt. Sie hat sechs Burghöfe hintereinander, mit Toren, Gräben und Türmen dazwischen.

Ausgebaut wurde sie im 15. Jahrhundert von den Herzögen von Bayern-Landshut. Sie bewahrten hier ihren Schatz auf und brachten ihre Frauen und Witwen unter. In der Hauptburg zeigt ein Museum fürstliche Räume und Gemälde.

Unten an der Salzach liegt die Altstadt mit ihren typischen Inn-Salzach-Häusern. Die Fassaden sind farbig, und die Dächer verstecken sich hinter geraden Mauern, damit Feuer nicht von Haus zu Haus springen kann. Gegenüber auf der anderen Flussseite liegt schon Österreich.

Im Sommer kannst du im Wöhrsee unterhalb der Burg baden, und im Herbst ist die Stadt Gastgeber eines bekannten Jazzfestivals.`,
 vor:["Spaziergang über alle sechs Burghöfe","Museum in der Hauptburg","Altstadt am Stadtplatz","Wöhrsee im Sommer"],
 src:[["Bayerische Schlösserverwaltung: Burg zu Burghausen","https://www.burg-burghausen.de/"],["Wikipedia: Burg zu Burghausen","https://de.wikipedia.org/wiki/Burg_zu_Burghausen"],["Burghausen Touristik","https://www.visit-burghausen.com/"]]},

/* ---- Brauereien mit Bräustüberl ---- */
{k:"b-trumer", n:"Trumer Privatbrauerei", c:["bier","dorf"], lat:47.93760, lon:13.07916, km:20, d:1, q:"Trumer Privatbrauerei, Obertrum am See",
 pt:{min:35, how:[["🚌","Bus 120 ab Salzburg Hbf oder Mirabellplatz nach Obertrum, ca. 30 Min."]]},
 car:{min:25, park:SB_DRIVE},
 visit:"Am Dorfplatz liegt der Braugasthof Sigl der Brauerfamilie mit Biergarten. Brauereiführungen nach Anmeldung.",
 x:`Die Familie Sigl braut in Obertrum seit 1775 Bier. Bekannt ist vor allem das Trumer Pils, hell, schlank und hopfig, das in Österreich in vielen Lokalen ausgeschenkt wird. Im Braugasthof Sigl am Dorfplatz probierst du es frisch, dazu Salzburger Wirtshausküche. Er steht auf dem Genussweg für Salzburger Wirtshäuser der Via Culinaria.`,
 src:[["Trumer Privatbrauerei","https://www.trumer.at/"],["Wikipedia: Trumer Privatbrauerei","https://de.wikipedia.org/wiki/Trumer_Privatbrauerei"],["Via Culinaria: Genussweg für Salzburger Wirtshäuser","https://www.salzburgerland.com/de/der-genussweg-fuer-salzburger-wirtshaeuser/"]]},

{k:"b-wildshut", n:"Stiegl-Gut Wildshut", c:["bier"], lat:48.00887, lon:12.86482, km:35, d:1, q:"Stiegl-Gut Wildshut, St. Pantaleon",
 pt:{min:90, how:[["🚆","Zug oder Lokalbahn bis Oberndorf oder Ostermiething, dann Taxi, zusammen ca. 1,5 Std."]]},
 car:{min:40, park:"Parkplatz am Gut. "+SB_DRIVE},
 w:[{s:"abc", l:"Bier des Jahres", wn:"Wildshut Bio Mystique", y:"2026", u:SBU.abc},{s:"ebs", l:"Gold", wn:"Wildshut Bio Antique", y:"2025", u:SBU.ebs25}],
 visit:"Gutshof mit Gasthaus, Hofladen und Führungen. Öffnungszeiten vorher auf der Seite prüfen, nicht täglich geöffnet.",
 x:`Auf dem Bio-Gut der Stieglbrauerei im Innviertel wachsen alte Getreidesorten, die hier zu besonderen Bieren gebraut werden, manche reifen in Holzfässern. Bei der Austrian Beer Challenge 2026 wurde ein Bier aus Wildshut Bier des Jahres. Dazu gibt es ein Gasthaus mit Zutaten vom eigenen Hof.`,
 src:[["Salzburg24: Austrian Beer Challenge 2026", SBU.abc],["European Beer Star 2025", SBU.ebs25],["Stiegl-Gut Wildshut","https://www.stiegl.at/de/gut-wildshut/"]]},

{k:"b-kaltenhausen", n:"Hofbräu Kaltenhausen", c:["bier"], lat:47.69405, lon:13.07822, km:15, d:1, q:"Hofbräu Kaltenhausen, Hallein",
 pt:{min:35, how:[["🚆","S-Bahn S3 nach Hallein-Burgfried oder Hallein, ca. 20 Min."],["🚶","Zu Fuß oder mit dem Bus Richtung Kaltenhausen, ca. 10 Min."]]},
 car:{min:20, park:"Parkplatz am Braugasthof. "+SB_DRIVE},
 visit:"Braugasthof mit Gastgarten und Spezialitätenbrauerei. Führungen nach Anmeldung.",
 x:`Die älteste Brauerei im Land Salzburg, gegründet 1475 am Fuß des Bergs bei Hallein. Später war sie die Hofbrauerei der Fürsterzbischöfe. Heute braut hier eine kleine Spezialitätenbrauerei besondere Biere, und im Braugasthof sitzt du unter alten Gewölben oder im Garten. Gut zu verbinden mit dem Salzbergwerk Hallein.`,
 src:[["Wikipedia: Hofbräu Kaltenhausen","https://de.wikipedia.org/wiki/Hofbr%C3%A4u_Kaltenhausen"],["Tennengau Tourismus","https://www.tennengau.com/"]]},

{k:"b-schnaitl", n:"Brauerei Schnaitl", c:["bier","dorf"], lat:48.08982, lon:12.99067, km:40, d:1, q:"Brauerei Schnaitl, Gundertshausen",
 pt:{min:110, how:[["🚌","Bus und Zug über Braunau oder Mattighofen, ca. 2 Std., besser mit dem Auto oder Taxi"]]},
 car:{min:40, park:"Parkplatz an der Brauerei. "+SB_DRIVE},
 w:[{s:"fbt", l:"89 Punkte", wn:"Schnaitl Pils de luxe", y:"2026", u:SBU.fbt}],
 visit:"Familienbrauerei im Innviertel mit Bräustüberl. Öffnungszeiten vorher prüfen.",
 x:`Eine Familienbrauerei im oberösterreichischen Innviertel, eine knappe Stunde nördlich von Salzburg. Das Schnaitl Pils de luxe bekam bei der Falstaff Bier Trophy 2026 89 Punkte. Ein Ziel für Bierliebhaber, die gern aufs Land fahren.`,
 src:[["Falstaff Bier Trophy 2026: Pils", SBU.fbt],["Brauerei Schnaitl","https://www.schnaitl.at/"]]}
]};

/* ---- Essen & Trinken in der Umgebung (Stand 12.12.2026) ----
   Guide Michelin Österreich 2026 und Deutschland 2026 (Sterne, Bib Gourmand, Empfehlungen), Gault&Millau Österreich 2027 (Hauben),
   Falstaff Restaurantguide 2026 und Bar-Guide 2027. Jede Auszeichnung gegen eine zweite Quelle geprüft.
   Restaurant Obauer in Werfen hat am 26.10.2026 geschlossen und ist darum nicht dabei. Koordinaten aus OpenStreetMap (check-sb-umg.json, check-sb2.json). */
const SBF_U = {
  mich: "https://guide.michelin.com/kr/ko/salzburg-region/salzburg/salzburg-district/restaurants",
  stars: "https://www.1000thingsmagazine.com/de/a/2190625/guide-michelin-2026-oesterreich/",
  gm: "https://www.salzburgerland.com/de/magazin/hauben-restaurants-im-salzburgerland/",
  gmn: "https://www.news.at/kulinarik/gault-millau-2027-alle-gewinner-rankings",
  fal: "https://www.falstaff.com/en/listings/the-best-of-falstaff-restaurant-inn-guide-2026-in-salzburg",
  falw: "https://www.falstaff.com/en/the-best/bar-guide-2027-the-best-wine-locations-in-austria",
  wolf: "https://www.tips.at/nachrichten/gmunden/land-leute/716908-michelin-sterne-am-wolfgangsee-zwei-spitzenrestaurants-verteidigen-2026-ihre-auszeichnungen",
  vc: "https://www.salzburgerland.com/de/der-genussweg-fuer-salzburger-wirtshaeuser/"
};
const sbuM = (l, u) => ({s:"mich", l, y:"2026", u:u||SBF_U.mich});
const sbuG = (h, p, u) => ({s:"gm", l:`${h} ${h===1?"Haube":"Hauben"}${p?" · "+p+" Punkte":""}`, y:"2027", u:u||SBF_U.gm});
const sbuF = p => ({s:"fal", l:`${p} Punkte`, y:"2026", u:SBF_U.fal});
SB.around.food = [
/* Tennengau und Pongau */
{k:"doellerer", n:"Döllerer", kind:"fein", a:"Golling an der Salzach", lat:47.59733, lon:13.16775, near:"golling", add:[10,5], g:[sbuM("2 Sterne", SBF_U.stars), sbuG(5,"19",SBF_U.gmn), sbuF(100)],
 s:"Andreas Döllerers Genießerrestaurant im Familienhotel am Marktplatz von Golling, eine der besten Adressen Österreichs. Er kocht alpin mit Zutaten aus der Region."},
{k:"doellerer-wh", n:"Döllerers Wirtshaus", kind:"gast", a:"Golling an der Salzach", lat:47.59743, lon:13.16785, near:"golling", add:[10,5], g:[sbuM("Empfehlung"), sbuG(2), sbuF(94)],
 s:"Das Wirtshaus im selben Haus wie das Gourmetrestaurant: Salzburger Klassiker wie Beuschel, Schnitzel und Kasnocken auf sehr hohem Niveau."},
{k:"doellerer-enoteca", n:"Döllerers Enoteca", kind:"gast", a:"Kuchl", lat:47.60554, lon:13.17915, near:"golling", add:[0,5], g:[{s:"fal", l:"Weinbar 96 Punkte", y:"2027", u:SBF_U.falw}],
 s:"Weinbar und Genusswelt der Familie Döllerer in Kuchl, mit großem Weinkeller und kleinen Gerichten."},
{k:"winterstellgut", n:"Winterstellgut", kind:"fein", a:"Annaberg im Lammertal", lat:47.53596, lon:13.43926, near:"golling", add:[30,30], g:[sbuG(3), sbuF(94)],
 s:"Alter Bauernhof in den Bergen über dem Lammertal, mit eigener Landwirtschaft und Küche aus dem, was der Hof liefert."},
{k:"aarons", n:"Aarons Genusskrämerei", kind:"gast", a:"Hallein", lat:47.68330, lon:13.09670, near:"hallein", add:[-10,-5], g:[sbuM("Empfehlung"), sbuG(2)],
 s:"Kleines Lokal mit Feinkostladen in der Altstadt von Hallein, regionale und saisonale Küche."},
{k:"kellerbauer", n:"Kellerbauer", kind:"fein", a:"Bad Vigaun", lat:47.67162, lon:13.13372, near:"hallein", add:[10,10], g:[sbuM("Empfehlung"), sbuG(3)],
 s:"Restaurant auf einem alten Hof bei Bad Vigaun mit saisonaler Küche und Blick ins Tal."},
{k:"langwies", n:"Langwies Genussherberge", kind:"gast", a:"Bad Vigaun", lat:47.66419, lon:13.12350, near:"hallein", add:[10,10], g:[sbuM("Empfehlung"), sbuG(2)],
 s:"Wirtshaus mit Zimmern an der Salzach bei Bad Vigaun, saisonale Küche."},
{k:"schuetzenwirt", n:"Der Schützenwirt", kind:"gast", a:"St. Jakob am Thurn", lat:47.73949, lon:13.09387, near:"hallein", add:[-15,-10], g:[sbuM("Empfehlung"), sbuG(2,"","https://www.news.at/kulinarik/gault-millau-2027-alle-gewinner-rankings")],
 s:"Wirtshaus in einem Dorf zwischen Salzburg und Hallein, bei Gault&Millau 2027 mit dem Future Award ausgezeichnet. Regionale, saisonale Küche."},
{k:"hohlwegwirt", n:"Hohlwegwirt", kind:"gast", a:"Hallein-Taxach", lat:47.71668, lon:13.06154, near:"hallein", add:[-15,-10], g:[sbuG(1)],
 s:"Traditionsgasthof an der Straße nach Hallein mit klassischer österreichischer Küche."},
{k:"kraeuterreich", n:"Kräuterreich by Vitus Winkler", kind:"fein", a:"St. Veit im Pongau", lat:47.32783, lon:13.15287, near:"klamm", add:[10,10], g:[sbuM("2 Sterne", SBF_U.stars), sbuG(4,"18,5",SBF_U.gmn), sbuF(97)],
 s:"Vitus Winkler kocht im Hotel Sonnhof hoch über dem Salzachtal mit Kräutern, Wild und Gemüse aus den Bergen rundherum."},
{k:"sonnhof-wh", n:"Wirtshaus im Sonnhof", kind:"gast", a:"St. Veit im Pongau", lat:47.32793, lon:13.15297, near:"klamm", add:[10,10], g:[sbuG(2)],
 s:"Das Wirtshaus im Hotel Sonnhof von Vitus Winkler, einfacher als das Gourmetrestaurant, mit Pongauer Küche."},
/* Salzkammergut */
{k:"schloss-fuschl", n:"Schloss Restaurant im Schloss Fuschl", kind:"fein", a:"Hof bei Salzburg", lat:47.80863, lon:13.25618, near:"fuschlsee", add:[5,0], g:[sbuM("Empfehlung"), sbuG(2), sbuF(95)],
 s:"Restaurant im ehemaligen Jagdschloss der Erzbischöfe am Fuschlsee, heute Rosewood Hotel. Im Sommer auf der Seeterrasse."},
{k:"atelier-fischer", n:"Atelier Fischer", kind:"fein", a:"St. Gilgen", lat:47.76670, lon:13.36670, near:"stgilgen", g:[sbuM("Stern", SBF_U.wolf), sbuG(4)],
 s:"Stefan Fischers kleines Gourmetrestaurant in St. Gilgen am Wolfgangsee, kreative Küche."},
{k:"haus-am-hang", n:"Lucky's Restaurant im Haus am Hang", kind:"fein", a:"St. Gilgen", lat:47.77070, lon:13.36137, near:"stgilgen", g:[sbuM("Empfehlung"), sbuG(3)],
 s:"Restaurant im Hotel Haus am Hang über St. Gilgen, mit Blick auf den Wolfgangsee."},
{k:"batzenhaeusl", n:"Batzenhäusl", kind:"gast", a:"St. Gilgen", lat:47.78255, lon:13.38519, near:"stgilgen", add:[10,5], g:[sbuM("Empfehlung")],
 s:"Gasthaus nördlich von St. Gilgen mit französisch geprägter Küche."},
{k:"paula", n:"Paula", kind:"fein", a:"St. Wolfgang im Salzkammergut", lat:47.73900, lon:13.44700, near:"schafberg", g:[sbuM("Stern", SBF_U.wolf), sbuG(4,"17",SBF_U.gmn)],
 s:"Gourmetrestaurant von Sebastian Leutgeb in St. Wolfgang, neu bei Gault&Millau 2027 mit vier Hauben."},
{k:"kaiserterrasse", n:"Poll's Kaiserterrasse im Weissen Rössl", kind:"fein", a:"St. Wolfgang im Salzkammergut", lat:47.73781, lon:13.44824, near:"schafberg", g:[sbuF(92)],
 s:"Das Restaurant im berühmten Hotel Im Weissen Rössl, direkt am See, mit Terrasse über dem Wasser."},
{k:"seesushi", n:"Seesushi", kind:"fein", a:"Strobl", lat:47.71670, lon:13.48330, near:"schafberg", add:[10,10], g:[sbuG(2)],
 s:"Japanische Küche mit Fisch aus dem Salzkammergut in Strobl am Wolfgangsee."},
{k:"lackner", n:"Lackner", kind:"fein", a:"Mondsee", lat:47.85019, lon:13.34344, near:"mondsee", g:[sbuM("Empfehlung")],
 s:"Restaurant im Seehotel Lackner am Ufer des Mondsees, Marktküche mit Seeblick."},
{k:"wirt-zell", n:"Wirt z'Zell", kind:"gast", a:"Zell am Moos", lat:47.90198, lon:13.31873, near:"mondsee", add:[15,10], g:[sbuM("Empfehlung")],
 s:"Gasthaus Langwallner am Irrsee, regionale Küche in einem alten Dorfwirtshaus."},
{k:"bootshaus", n:"Das Bootshaus", kind:"fein", a:"Traunkirchen", lat:47.84598, lon:13.79002, near:"gmunden", add:[10,10], g:[sbuM("Stern", SBF_U.stars), sbuG(4,"18,5",SBF_U.gmn)],
 s:"Lukas Nagls Restaurant im Hotel Post am Traunsee, kreative Küche mit Fisch aus dem See."},
/* Flachgau und Seenland */
{k:"weyringer", n:"Weyringer Wallersee", kind:"fein", a:"Henndorf am Wallersee", lat:47.90920, lon:13.18008, near:"mattsee", add:[15,10], g:[sbuM("Empfehlung"), sbuG(4)],
 s:"Restaurant am Ufer des Wallersees in Henndorf, bei Gault&Millau mit vier Hauben."},
{k:"overture", n:"Overture", kind:"fein", a:"Mattsee", lat:47.97150, lon:13.10500, near:"mattsee", g:[sbuG(2)],
 s:"Feines Restaurant in Mattsee im Trumer Seenland."},
{k:"hochfuchs", n:"Restaurant am Hochfuchs", kind:"gast", a:"Eugendorf", lat:47.84371, lon:13.13533, near:"mattsee", add:[-15,-10], g:[sbuM("Empfehlung"), sbuG(2)],
 s:"Hotel-Restaurant auf einem Hügel in Eugendorf mit Blick über das Salzburger Land, österreichische Küche."},
{k:"sigl", n:"Braugasthof Sigl", kind:"bier", a:"Obertrum am See", lat:47.93708, lon:13.07687, near:"b-trumer", nl:1, tip:1,
 s:"Braugasthof der Trumer Brauerei am Dorfplatz von Obertrum. Frisches Trumer Pils und Salzburger Wirtshausküche. Auf dem Genussweg für Salzburger Wirtshäuser der Via Culinaria."},
{k:"elixhauser", n:"Elixhauser Wirt", kind:"gast", a:"Elixhausen", lat:47.86670, lon:13.06670, near:"maria-plain", add:[10,5], g:[sbuG(1)],
 s:"Romantik-Hotel mit Wirtshaus im Dorf Elixhausen nördlich der Stadt."},
{k:"schlosswirt-anif", n:"Schlosswirt zu Anif", kind:"gast", a:"Anif", lat:47.74642, lon:13.06752, near:"anif", g:[sbuG(1)],
 s:"Alter Gasthof gegenüber vom Wasserschloss Anif, Salzburger Küche in historischen Stuben."},
{k:"friesacher", n:"Friesacher", kind:"gast", a:"Anif", lat:47.75052, lon:13.06553, near:"anif", g:[sbuG(1)],
 s:"Großer Familienbetrieb in Anif mit Wirtshaus, Hotel und Garten, nicht weit von Hellbrunn."},
{k:"kaltenhausen-gh", n:"Braugasthof Hofbräu Kaltenhausen", kind:"bier", a:"Hallein-Kaltenhausen", lat:47.69405, lon:13.07822, near:"b-kaltenhausen", nl:1, tip:1,
 s:"Braugasthof der ältesten Brauerei im Land Salzburg, mit Gewölben und Gastgarten."},
/* Berchtesgadener Land (Bayern) */
{k:"pur", n:"PUR", kind:"fein", a:"Berchtesgaden", lat:47.63204, lon:13.00139, near:"koenigssee", add:[-10,-5], g:[sbuM("2 Sterne")],
 s:"Zwei-Sterne-Restaurant im Hotel Edelweiss mitten in Berchtesgaden, moderne Küche."},
{k:"solo-du", n:"Solo Du", kind:"fein", a:"Bischofswiesen", lat:47.65100, lon:12.95200, near:"bgdsalz", add:[5,5], g:[sbuM("Stern")],
 s:"Kleines Sternerestaurant in Bischofswiesen bei Berchtesgaden, moderne Küche."},
{k:"stanggass", n:"Kulturhof Stanggass", kind:"gast", a:"Bischofswiesen", lat:47.62778, lon:12.98963, near:"bgdsalz", add:[5,5], g:[sbuM("Bib Gourmand")],
 s:"Wirtshaus in einem alten Hof bei Berchtesgaden, saisonale bayerische Küche zu fairen Preisen."},
{k:"lohmayr", n:"Lohmayr Stub'n", kind:"gast", a:"Piding", lat:47.77048, lon:12.91454, near:"reichenhall", add:[5,0], g:[sbuM("Bib Gourmand")],
 s:"Gemütliche Gaststube in Piding zwischen Salzburg und Bad Reichenhall, bayerische Küche."}
];

;cityDone("sb", SB);
})();
