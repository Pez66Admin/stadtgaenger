/* Stadtgänger: Stadtdaten Bozen, aus quelle/cities/bz-1-orte.js, quelle/cities/bz-2-info.js, quelle/cities/bz-3-fuehrer.js, quelle/cities/bz-4-umgebung.js, quelle/cities/bz-5-reise.js (build.py, Audit B4) */
(function(){ const PREPARED = {push(){}};
/* ---------- Bozen: Orte (fertig vorbereitete Stadt, Audio-Präfix "bz-") ----------
   Recherche Dez. 2026: Fakten gegen mindestens zwei Quellen (Wikipedia + offizielle Seite von Stadt, Tourismusverein oder Betreiber).
   Koordinaten mit OpenStreetMap (Nominatim) und Wikipedia abgeglichen (Workflow „Orte prüfen“, quelle/check-bz.json).
   Preise und Öffnungszeiten ändern sich, darum nur als Richtwert. Feld o = weitere Quellen, daraus wird p.src. */
const BZ_TV = ["Verkehrsamt Bozen", "https://www.bolzano-bozen.it/de/"];
const BZ = {
  id: "bz", name: "Bozen", gq: "Bozen", region: "Südtirol, Italien", alias: ["Bolzano", "Bozen-Bolzano", "Bulsan"],
  center: [46.4990, 11.3540], prep: 1,
  catNames: {tempel: "Kirchen & Klöster", kolonial: "Burgen & Geschichte", museum: "Museen", streetart: "Denkmäler & Kunst", essen: "Märkte & Wein", viertel: "Plätze & Gassen", spaziergang: "Am Fluss", aussicht: "Promenaden & Seilbahnen"},
  transport: [{n: "Stadtbus (SASA)", min: 1, max: 12, gm: "transit"}, {n: "Seilbahn & Bus", min: 1, max: 30, gm: "transit"}, {n: "Taxi", min: 1, max: 25, gm: "driving"}],
  intro: "Bozen ist die Hauptstadt Südtirols und liegt dort, wo Talfer und Eisack zusammenfließen. Hier treffen deutsche und italienische Kultur aufeinander: Laubengassen wie in Tirol, Espresso und Aperitivo wie in Italien. Rundherum steigen Weinberge an, dahinter leuchten die Dolomiten. Die Altstadt ist klein und ganz zu Fuß zu erkunden, drei Seilbahnen bringen dich direkt aus der Stadt auf die Berge.",
  pois: [
{id:1, q:"Waltherplatz Bozen", n:"Waltherplatz", c:"viertel", lat:46.49811, lon:11.35478, m:15, r:3, sc:1,
 wp:["de:Waltherplatz"], o:[BZ_TV],
 s:"Der große Platz ist das Wohnzimmer der Stadt. In der Mitte steht das Denkmal des Minnesängers Walther von der Vogelweide, rundherum Cafés mit Blick auf den Dom. Im Advent steht hier der Christkindlmarkt.",
 t:"Für einen Espresso oder Aperitif an einem der Café-Tische. Im Advent ist es abends sehr voll, morgens ruhig.",
 l:`## Auf dem Platz
Du stehst auf dem schönsten Platz Bozens. Bis Anfang des 19. Jahrhunderts wuchs hier noch Wein. 1808, als Tirol kurz zu Bayern gehörte, verkaufte der bayerische König Maximilian das Grundstück an die Stadt, und so entstand ein offener Platz am Rand der Altstadt. Er hieß zuerst Maximiliansplatz, später, wieder unter Österreich, Johannsplatz nach Erzherzog Johann.

Im Süden siehst du den Dom mit seinem durchbrochenen Turm und dem bunten Ziegeldach, rundherum stehen stattliche Häuser aus dem 19. Jahrhundert mit Hotels und Cafés. Seit unter dem Platz Anfang der 1980er Jahre die erste Tiefgarage der Stadt gebaut wurde, ist er autofrei.

## Am Walther-Denkmal
Die Marmorfigur in der Mitte zeigt Walther von der Vogelweide, den berühmtesten Minnesänger des Mittelalters. Der Bildhauer Heinrich Natter schuf sie aus Laaser Marmor, enthüllt wurde sie 1889. Viele Tiroler glaubten damals, Walther sei in Südtirol geboren, und das Denkmal sollte die deutsche Kultur der Stadt betonen.

Genau deshalb störte es die Faschisten. Sie benannten den Platz 1925 nach dem italienischen König Vittorio Emanuele und versetzten Walther 1935 in einen kleinen Park am Stadtrand. Erst 1981 kehrte er auf seinen Platz zurück. Heute heißt der Platz zweisprachig Waltherplatz und Piazza Walther, und an seinem Denkmal treffen sich Bozner aller Sprachgruppen.`},
{id:2, q:"Bozner Dom", n:"Dom Maria Himmelfahrt", c:"tempel", lat:46.49753, lon:11.35394, m:20, r:3,
 wp:["de:Bozner Dom"], o:[BZ_TV, ["Diözese Bozen-Brixen","https://www.bz-bx.net/de/"]],
 s:"Die gotische Pfarrkirche mit dem filigranen Turm und dem bunt glasierten Ziegeldach ist das Wahrzeichen Bozens. Seit 1964 wohnt hier der Bischof der Diözese Bozen-Brixen.",
 t:"Eintritt frei, während der Messen bitte nicht herumgehen. Geh einmal ganz um die Kirche herum zur Nordseite: Dort ist das Leitacher Törl.",
 l:`## Vor dem Dom
Schon im 5. oder 6. Jahrhundert stand hier eine frühchristliche Kirche. Darauf folgte eine romanische, geweiht 1180, und ab etwa 1300 baute man die gotische Hallenkirche, die du heute siehst. Das Dach mit den bunt glasierten Ziegeln in Rauten und Zickzack ist typisch für Kirchen im Alpenraum. Es wurde zuletzt bis 2010 aufwendig erneuert.

Der Turm ist das Schönste am Dom. Er wurde von 1501 bis 1519 gebaut, nach Plänen des Augsburger Dombaumeisters Burkhard Engelberg, ausgeführt vom schwäbischen Steinmetz Hans Lutz von Schussenried. Die durchbrochene Steinspitze wirkt wie Spitze aus Stein. Im Zweiten Weltkrieg trafen Bomben die Kirche schwer, der Turm aber blieb stehen.

## Das Leitacher Törl
Geh an der Nordseite entlang zu einem kleinen gotischen Portal aus dem 14. Jahrhundert mit Figuren. Es heißt Leitacher Törl, nach den Weinbauern vom Leitacher Hang über der Stadt. An festgelegten Tagen durften sie hier ihren Wein ausschenken. Der Wein und die Kirche gehören in Bozen eben zusammen.

## Im Inneren
Drinnen ist der Raum hell und hoch. Achte auf die spätgotische Kanzel aus Sandstein von 1514 mit den vier Kirchenvätern und den Symbolen der Evangelisten. Sie wurde bei dem Bombenangriff von 1944 beschädigt und danach wieder zusammengesetzt. Der barocke Hochaltar aus Marmor stammt von 1716, in einer Seitenkapelle steht eine Madonna aus dem 12. Jahrhundert. Bozen ist übrigens nur Mitsitz des Bistums: Die Kathedra steht weiterhin im Dom von Brixen.`},
{id:3, q:"Lauben Bozen", n:"Lauben", c:"viertel", lat:46.49967, lon:11.35524, m:25, r:3, sc:1,
 wp:["de:Bozen"], o:[BZ_TV, ["Südtirol: Bozen","https://www.suedtirol.info/de/de/regionen/staedte/bozen"]],
 s:"Die Laubengasse ist die älteste Straße Bozens: rund 300 Meter Bogengänge mit schmalen, tiefen Kaufmannshäusern. Seit über 800 Jahren wird hier gehandelt, heute mit Mode, Delikatessen und alten Läden.",
 t:"Schau in die offenen Hauseingänge: Dahinter liegen oft Lichthöfe mit Galerien. Sonntags sind die Läden zu, dann ist es still und schön zum Schauen.",
 l:`## Unter den Bögen
Die Lauben sind das Herz der Altstadt. Gegen Ende des 12. Jahrhunderts ließen die Bischöfe von Trient hier einen Marktort anlegen, mit einer langen Straße und Häusern auf beiden Seiten. Daraus entstand die Stadt Bozen. Die Bögen schützten die Händler und ihre Waren vor Regen und Sonne, und so ist es bis heute: Du kannst die ganze Gasse trocken entlanggehen.

Bozen lag auf dem wichtigsten Handelsweg zwischen Venedig und Augsburg. Vier große Messen im Jahr zogen Kaufleute aus Italien und Deutschland an. Wer hier ein Haus hatte, verdiente gut.

## Die Häuser
Schau dir die Häuser genauer an. Sie sind nur wenige Meter breit, aber bis zu fünfzig Meter tief. Vorne lag das Geschäft, dahinter Lager, Werkstätten und Wohnräume. Damit Licht in die Tiefe kam, haben viele Häuser Lichthöfe mit Holzgalerien. An den Fassaden siehst du Erker, gemalte Fenster und alte Schilder.

Die Südseite grenzt an die Silbergasse. Dort, auf der Rückseite, liegt der Eingang des Merkantilgebäudes, in dem einst die Streitigkeiten der Kaufleute verhandelt wurden.

## Bis zum Kornplatz
Am westlichen Ende kommst du zum Obstplatz, am östlichen Ende zum Rathausplatz. Gleich südlich liegt der kleine Kornplatz, wo früher das Getreide verkauft wurde. Hier, im Schatten der Bögen, merkt man am besten, warum Bozen eine Stadt zwischen Nord und Süd ist: Die Lauben sind tirolerisch, das Leben darunter oft sehr italienisch.`},
{id:4, q:"Obstplatz Bozen", n:"Obstplatz", c:"essen", lat:46.49970, lon:11.35255, m:20, r:3, sc:1, fk:["street","lokal"],
 wp:["de:Obstmarkt (Bozen)"], o:[BZ_TV],
 s:"Der lebendige Marktplatz am Ende der Lauben. Unter Sonnenschirmen gibt es Obst, Gemüse, Speck und Käse, am Rand Feinkostläden und Bars. Am Brunnen steht Neptun mit seinem Dreizack.",
 t:"Markt meist Mo bis Sa am Vormittag, samstags nur bis Mittag. Für einen kleinen Imbiss Speck, Kaminwurzen und Schüttelbrot kaufen.",
 l:`## Am Markt
Der Obstplatz ist der älteste Markt Bozens und bis heute jeden Werktag in Betrieb. Hier stehen Stände mit Äpfeln aus dem Etschtal, Trauben und Kastanien im Herbst, Gemüse, Kräutern und Blumen. In den Läden rundherum findest du Südtiroler Speck, Bergkäse, Schüttelbrot, ein hartes Fladenbrot mit Kümmel und Fenchel, und Kaminwurzen, kleine geräucherte Würste.

Als Goethe 1786 auf seiner Reise nach Italien durch Bozen kam, war er begeistert vom Markt und den Früchten. Für ihn begann hier der Süden. Die Goethestraße, die vom Platz abgeht, erinnert daran.

## Am Neptunbrunnen
In der Mitte steht der Neptunbrunnen aus dem 18. Jahrhundert. Die Bozner nennen ihn liebevoll den Gabelwirt, weil der Meeresgott seinen Dreizack wie eine Gabel hält. Der Brunnen erinnert daran, wie wichtig Wasser und Handel für die Stadt waren.

## Rundherum
Am Obstplatz enden die Lauben, und hier beginnen auch die Silbergasse und die Goethestraße mit alten Gasthäusern. Am späten Nachmittag wird der Platz zum Treffpunkt für den Aperitif: Ein Glas Wein oder einen Spritz trinkst du am besten stehend an einer der kleinen Bars, so wie die Bozner.`},
{id:5, q:"Südtiroler Archäologiemuseum", n:"Ötzi im Archäologiemuseum", c:"museum", lat:46.49985, lon:11.34958, m:75, r:3,
 wp:["de:Südtiroler Archäologiemuseum","de:Ötzi"], o:[["Südtiroler Archäologiemuseum","https://www.iceman.it/de/"]],
 s:"Hier liegt Ötzi, der Mann aus dem Eis, über 5000 Jahre alt. Das Museum zeigt die Mumie durch ein kleines Fenster, dazu seine Kleidung, das Kupferbeil und alles, was Forscher über sein Leben herausgefunden haben.",
 t:"Di bis So 10 bis 18 Uhr, Montag zu (außer Juli/August), ca. 13 €. Tickets nur an der Kasse, Reservierung online bis 6 Tage vorher empfohlen. Am besten gleich um 10 Uhr kommen.",
 l:`## Vor dem Museum
Am 19. September 1991 fanden zwei Bergwanderer aus Nürnberg, Erika und Helmut Simon, am Tisenjoch in den Ötztaler Alpen auf über 3200 Metern einen Körper im Eis. Zuerst dachte man an einen verunglückten Bergsteiger. Dann stellte sich heraus: Der Mann war über 5000 Jahre alt. Er hatte in der Kupferzeit gelebt, lange vor den Pyramiden von Gizeh.

Weil der Fundort knapp auf italienischer Seite liegt, kam Ötzi nach Südtirol. Seit 1998 ruht er hier in Bozen.

## Bei Ötzi
Im ersten Stock siehst du Ötzi durch ein kleines Fenster. Er liegt in einer Kühlkammer bei minus sechs Grad und sehr hoher Luftfeuchtigkeit, so wie im Gletscher. Er war etwa 1,60 Meter groß, um die 45 Jahre alt und trug über 60 Tätowierungen, kleine Striche auf der Haut, vermutlich zur Behandlung von Schmerzen.

Lange wusste man nicht, wie er gestorben ist. 2001 entdeckte man auf einem Röntgenbild eine Pfeilspitze in seiner linken Schulter. Ötzi wurde ermordet. Kurz zuvor hatte er noch gegessen, unter anderem Steinbockfleisch.

## Seine Ausrüstung
Das Erstaunlichste ist seine Ausrüstung, die fast vollständig erhalten ist: Mantel und Leggings aus Fell, Schuhe mit Heu gefüttert, eine Bärenfellmütze, ein Bogen, ein Köcher mit Pfeilen und ein Beil mit Klinge aus fast reinem Kupfer, damals ein Zeichen von Rang. Im obersten Stock steht eine lebensgroße Rekonstruktion, die zeigt, wie Ötzi ausgesehen haben könnte. Plane etwa eine Stunde ein.`},
{id:6, q:"Dominikanerkirche Bozen", n:"Dominikanerkirche", c:"tempel", lat:46.49755, lon:11.35205, m:20, r:2,
 wp:["de:Dominikanerkirche (Bozen)"], o:[BZ_TV],
 s:"Von außen schlicht, innen ein Schatz: In der Johanneskapelle leuchten Fresken aus der Zeit um 1330, gemalt von Künstlern aus dem Umkreis Giottos. Sie gelten als die bedeutendsten ihrer Art nördlich von Padua.",
 t:"Eintritt frei. Die Johanneskapelle liegt rechts vom Chor. Im Kreuzgang daneben sind weitere Fresken, wenn er offen ist.",
 l:`## Vor der Kirche
Die Dominikaner kamen im 13. Jahrhundert nach Bozen, und um 1300 begannen sie mit dieser Kirche. Lange war das Kloster ein wichtiges Zentrum, bis Kaiser Joseph der Zweite es 1784 aufhob. Danach diente es als Kaserne, Lager, Bäckerei und Schule. 1944 zerstörten Bomben Kirche und Turm, in den 1960er Jahren wurde alles wieder aufgebaut. Heute ist es die Kirche der italienischsprachigen Gemeinde, und im Kloster ist das Musikkonservatorium untergebracht.

## In der Johanneskapelle
Das Kostbarste ist die Johanneskapelle rechts vom Chor. Gestiftet hat sie ein reicher Bankier aus Florenz, Giovannino de' Rossi, der hier 1324 begraben wurde. Um 1330 bemalten vier oder fünf Maler aus Venetien die Wände. Sie hatten Giottos berühmte Fresken in der Scrovegni-Kapelle in Padua gesehen und brachten diesen neuen Stil über die Alpen.

Schau dir die Gesichter und Gewänder an: Die Figuren wirken körperlich und lebendig, sie stehen in Räumen mit Tiefe. Das war damals revolutionär. Die älteren Fresken nördlich der Alpen sind viel flacher und linienhafter. Entdeckt wurden diese Bilder übrigens erst 1915 unter späteren Schichten.

## Kreuzgang und Merkantilkapelle
Im Kreuzgang malte unter anderem Friedrich Pacher ab 1496 Szenen aus dem Leben Marias. Und in einer kleinen Kapelle an der Ostseite hängt ein Altarbild des berühmten Barockmalers Guercino von 1655, bestellt von den Bozner Kaufleuten des Merkantilmagistrats.`},
{id:7, q:"Franziskanerkloster Bozen", n:"Franziskanerkloster", c:"tempel", lat:46.50080, lon:11.35400, m:20, r:2,
 wp:["de:Franziskanerkloster Bozen"], o:[BZ_TV],
 s:"Ein ruhiger Ort mitten in der Altstadt: gotische Kirche, ein geschnitzter Flügelaltar von Hans Klocker aus dem Jahr 1500 und ein stiller Kreuzgang mit Fresken aus der Schule Giottos.",
 t:"Eintritt frei. Gleich nebenan in der Franziskanergasse liegt eine alte Bäckerei, gut für einen Krapfen.",
 l:`## Vor dem Kloster
Die Franziskaner kamen schon im frühen 13. Jahrhundert nach Bozen, nur wenige Jahre nach dem Tod ihres Gründers. Ihr Kloster lag damals direkt an der Stadtmauer. Die heutige gotische Kirche wurde 1348 geweiht, ihr schlanker Turm ist 44 Meter hoch. Auch sie wurde 1944 von Bomben getroffen und danach wieder aufgebaut. Bis heute leben hier Franziskaner, und sie leiten das Franziskanergymnasium, das schon Maria Theresia gründen ließ.

## In der Kirche
Im Chor steht der Flügelaltar von Hans Klocker aus dem Jahr 1500. Er zeigt die Geburt Jesu, umrahmt von einem geschnitzten Stammbaum, der Wurzel Jesse. Klocker war einer der großen Schnitzer der Spätgotik in Tirol, und dieser Altar ist eines seiner Hauptwerke. Die farbigen Fenster im Chor sind dagegen modern, sie stammen von 1954 und erzählen das Leben des heiligen Franziskus.

## Im Kreuzgang
Wenn der Kreuzgang offen ist, geh hinein. Der stille Hof mit Garten ist einer der friedlichsten Orte der Altstadt. Im Südflügel findest du Fresken aus der Zeit um 1320 bis 1330, eine Kreuzigung und eine Kreuzabnahme, gemalt in der Art Giottos. Dazu kommen barocke Bilder aus dem Leben des heiligen Franziskus.`},
{id:8, q:"Merkantilmuseum Bozen", n:"Merkantilmuseum", c:"museum", lat:46.49947, lon:11.35419, m:30, r:1, g:1,
 wp:["it:Palazzo Mercantile"], o:[["Merkantilmuseum (Handelskammer Bozen)","https://www.bz.camcom.it/de/merkantilmuseum"],["Südtiroler Land: Merkantilmuseum","https://www.suedtirolerland.it/de/highlights/museen-ausstellungen/merkantilmuseum-bozen/"]],
 s:"Im barocken Merkantilgebäude zwischen Lauben und Silbergasse saß ab 1635 ein eigenes Handelsgericht. Der prunkvolle Ehrensaal und die alten Urkunden erzählen, wie reich Bozen als Messestadt war.",
 t:"Im Winter nur vormittags geöffnet, sonntags und an Feiertagen zu, ca. 7 €. Wenig besucht, ein echter Geheimtipp.",
 l:`## Am Gebäude
Das Merkantilgebäude ist das einzige große Barockbauwerk in den Lauben. Gebaut wurde es zwischen 1708 und 1727 nach Plänen des Veroneser Architekten Francesco Perotti. Es hat zwei Gesichter: Zu den Lauben hin wirkt es tirolerisch, zur Silbergasse hin wie ein italienischer Palast.

## Das Handelsgericht
Bozen war im 17. und 18. Jahrhundert eine der wichtigsten Messestädte zwischen Italien und Deutschland. Vier Mal im Jahr kamen Kaufleute aus Venedig, Augsburg, Nürnberg und vielen anderen Städten. Damit Streitigkeiten schnell geklärt werden konnten, gab Erzherzogin Claudia de' Medici der Stadt 1635 ein besonderes Recht: den Merkantilmagistrat. Er bestand aus Kaufleuten aus dem deutschen und dem italienischen Raum und verhandelte in beiden Sprachen. Ein frühes Beispiel für Bozens Zweisprachigkeit.

## Im Ehrensaal
Oben liegt der prächtige Ehrensaal, in dem einst Gericht gehalten wurde, mit Stuck, Gemälden und Möbeln. In den Räumen daneben siehst du Urkunden, Waagen, Münzen und Porträts der Kaufleute. Nach dem Ende des Magistrats saß hier lange die Handelskammer, die das Museum bis heute betreibt.`},
{id:9, q:"Naturmuseum Südtirol", n:"Naturmuseum Südtirol", c:"museum", lat:46.50113, lon:11.35700, m:60, r:1,
 wp:["de:Naturmuseum Südtirol"], o:[["Naturmuseum Südtirol","https://www.natura.museum/"]],
 s:"Wie sind die Dolomiten entstanden, und was lebt in Südtirols Bergen? Das Naturmuseum erklärt es anschaulich, mit einem großen Meerwasseraquarium und Funden aus der Zeit, als hier ein tropisches Meer war.",
 t:"Montags geschlossen. Gut bei Regen und mit Kindern. Das Haus selbst ist ein alter Amtssitz aus der Zeit Kaiser Maximilians.",
 l:`## Am Haus
Das Naturmuseum liegt am Anfang der Bindergasse in einem alten Amtshaus. Gebaut wurde es Anfang des 16. Jahrhunderts als Verwaltungssitz der Landesfürsten, zur Zeit Kaiser Maximilians des Ersten. Heute zeigt es auf mehreren Stockwerken die Natur Südtirols.

## Die Dolomiten
Das Herzstück ist die Geschichte der Berge. Die bleichen Gipfel, die du von Bozen aus siehst, waren vor etwa 250 Millionen Jahren Korallenriffe in einem warmen, tropischen Meer. Später wurden sie gehoben und vom Eis geformt. Deshalb findest du in den Dolomiten Versteinerungen von Meerestieren auf 3000 Metern Höhe. Seit 2009 gehören die Dolomiten zum Weltnaturerbe der UNESCO.

## Das Aquarium
Ein Höhepunkt ist das große Meerwasseraquarium mit einem lebenden Korallenriff. Es zeigt, wie es hier damals ausgesehen haben könnte. Daneben gibt es Ausstellungen zu Tieren und Pflanzen von der Talsohle bis ins Hochgebirge und Sonderausstellungen. Plane etwa eine Stunde ein.`},
{id:10, q:"Talferbrücke Bozen", n:"Talferwiesen und Wassermauer", c:"spaziergang", lat:46.50110, lon:11.34880, m:30, r:2, sc:1,
 wp:["de:Talferbrücke","de:Talfer"], o:[BZ_TV, ["Bozner Promenaden (Verkehrsamt, PDF)","https://www.bolzano-bozen.it/images/pdf/promenaden-bozen.pdf"]],
 s:"Am Wildbach Talfer liegt die grüne Lunge der Stadt: weite Wiesen, Spielplätze und die Wassermauerpromenade unter alten Bäumen. Von hier siehst du Schloss Maretsch, die Weinberge von St. Magdalena und den Rosengarten.",
 t:"Schön am späten Nachmittag, wenn die Sonne die Berge rot färbt. Der Weg führt flach bis Schloss Runkelstein, etwa 40 Minuten.",
 l:`## An der Talferbrücke
Die Talfer kommt aus dem Sarntal und fließt hier zwischen Altstadt und Neustadt in Richtung Eisack. Lange war sie ein gefährlicher Wildbach, der bei Unwettern Geröll und Hochwasser brachte. Deshalb baute man am Ostufer eine hohe Schutzmauer, die Wassermauer. Auf ihr verläuft heute die schönste Promenade der Stadt.

Die Talferbrücke verbindet die Altstadt mit dem Siegesplatz. Von hier siehst du in beide Richtungen: nach Norden das Tal hinauf zu den Burgen, nach Westen auf die Neustadt der 1930er Jahre.

## Auf den Wiesen
Zwischen Fluss und Mauer liegen die Talferwiesen, ein langer Park mitten in der Stadt. Hier liegen die Bozner in der Sonne, spielen Kinder, joggen Läufer. Achte auf die Pflanzen an der Promenade: Palmen und Zedern neben Kastanien. Bozen hat ein mildes Klima, im Sommer ist es oft eine der heißesten Städte Italiens.

## Der Blick
Wenn du nach Osten schaust, siehst du die Weinberge von St. Magdalena und dahinter, am Abend oft rot leuchtend, den Rosengarten. Der Sage nach war das der Garten des Zwergenkönigs Laurin. Als man ihm den Garten nahm, verfluchte er die Rosen, sodass man sie weder bei Tag noch bei Nacht sehen sollte. Die Dämmerung vergaß er, und darum glühen die Felsen bei Sonnenuntergang.`},
{id:11, q:"Siegesdenkmal Bozen", n:"Siegesdenkmal und BZ '18–'45", c:"kolonial", lat:46.50050, lon:11.34502, m:40, r:2,
 wp:["de:Siegesdenkmal (Bozen)"], o:[["BZ '18–'45 (Stadt Bozen)","https://www.monumentoallavittoria.com/de"],["Südtiroler Land: Dokumentationszentrum","https://www.suedtirolerland.it/de/highlights/museen-ausstellungen/dokumentationszentrum-im-siegesdenkmal/"]],
 s:"Der Marmorbogen von 1928 sollte den Sieg Italiens über Österreich feiern und war lange ein Zankapfel. Seit 2014 erklärt eine Ausstellung im Untergeschoss ehrlich die Zeit von Faschismus und Nationalsozialismus in Bozen.",
 t:"Ausstellung Di bis So 10 bis 18 Uhr, Eintritt frei, 24., 25., 31.12. und 1.1. zu. Sehr gut gemacht und zweisprachig.",
 l:`## Vor dem Bogen
Nach dem Ersten Weltkrieg kam Südtirol zu Italien. Mussolinis Faschisten wollten das Land möglichst schnell italienisch machen. 1926 bis 1928 entstand dieses Denkmal nach Plänen des Architekten Marcello Piacentini, ein Triumphbogen aus weißem Marmor, gut zwanzig Meter hoch. An derselben Stelle hatte Österreich zuvor ein Denkmal für die Kaiserjäger begonnen. Dessen Reste ließ man 1927 sprengen.

Schau dir die Säulen an: Sie haben die Form von Liktorenbündeln, Rutenbündeln mit Beil, dem Symbol der Faschisten. Oben steht eine lateinische Inschrift. Sinngemäß heißt sie: Hier an den Grenzen des Vaterlandes setze die Feldzeichen. Von hier aus haben wir die anderen gebildet, durch Sprache, Gesetze und Künste. Für die deutschsprachigen Südtiroler war das eine Beleidigung, und das Denkmal blieb jahrzehntelang umstritten.

## Unter dem Denkmal
2014 hat die Stadt einen mutigen Weg gefunden. Statt das Denkmal abzureißen, hat sie es erklärt. Im Untergeschoss zeigt die Ausstellung BZ achtzehn bis fünfundvierzig in dreizehn Räumen, was in Bozen zwischen 1918 und 1945 geschah: Italianisierung, verbotene deutsche Schulen, die Katakombenschulen im Geheimen, die Option von 1939, als die Südtiroler zwischen Auswanderung ins Deutsche Reich und Bleiben wählen mussten, und schließlich die deutsche Besatzung mit dem Durchgangslager Bozen.

Leuchtschrift-Tafeln am Denkmal weisen auf die Ausstellung hin. Nimm dir Zeit für die Filme und Fotos. Danach siehst du die Stadt mit anderen Augen.`},
{id:12, q:"Museion Bozen", n:"Museion", c:"museum", lat:46.49728, lon:11.34835, m:60, r:2,
 wp:["de:Museion"], o:[["Museion","https://www.museion.it/de"]],
 s:"Der gläserne Würfel an der Talfer ist das Museum für moderne und zeitgenössische Kunst. Abends leuchtet seine Fassade als riesiger Bildschirm für Kunst. Zwei schmale Brücken führen über den Fluss.",
 t:"Di bis So 10 bis 18 Uhr, donnerstags bis 22 Uhr und ab 18 Uhr gratis. Eintritt ca. 10 €, unter 18 frei.",
 l:`## Vor dem Würfel
Das Museion wurde 2008 eröffnet. Den Entwurf lieferte das Berliner Architekturbüro KSV Krüger Schuberth Vandreike: ein langer Kubus, dessen Stirnseiten ganz aus Glas sind. Eine Seite schaut auf die Altstadt, die andere auf die Neustadt. Das Gebäude soll so eine Brücke zwischen den beiden Teilen der Stadt sein.

Im Dunkeln werden die Glasflächen zur Medienfassade. Künstler zeigen hier Videos und Lichtinstallationen, die du von der Talferpromenade aus siehst.

## Drinnen
Das Museum sammelt Kunst seit 1985, vor allem aus der Zeit ab 1950. Gezeigt werden wechselnde Ausstellungen internationaler Künstler auf vier Stockwerken. Ganz oben hast du durch die Glaswand einen schönen Blick auf die Altstadt und die Berge.

## Über die Brücken
Hinter dem Museum führen zwei schlanke Fußgängerbrücken über die Talfer. Sie gehören zum Konzept des Hauses. Über sie kommst du direkt auf die Talferwiesen und zur Wassermauerpromenade.`},
{id:13, q:"Schloss Maretsch Bozen", n:"Schloss Maretsch", c:"kolonial", lat:46.50348, lon:11.35046, m:15, r:1, g:1,
 wp:["de:Schloss Maretsch"], o:[["Schloss Maretsch","https://www.maretsch.info/de/"]],
 s:"Eine Burg mitten in den Weinreben, nur fünf Minuten von der Altstadt. Der Turm stammt aus dem 13. Jahrhundert, die vier runden Ecktürme und die Fresken aus der Renaissance.",
 t:"Innen meist nur bei Veranstaltungen oder Führungen offen, aber der Weg durch die Reben rund um das Schloss ist immer schön.",
 l:`## Zwischen den Reben
Kaum zu glauben, dass du hier noch mitten in der Stadt bist. Schloss Maretsch steht inmitten von Weinbergen gleich neben der Talferpromenade. Der mächtige Bergfried ist der älteste Teil, er stammt aus dem 13. Jahrhundert. Damals lebte hier die Familie der Herren von Maretsch.

## Ein Renaissance-Schloss
Im 16. Jahrhundert baute Lukas Römer, ein hoher Ritter des Deutschen Ordens, die Burg zu einem eleganten Wohnschloss aus. Aus dieser Zeit stammen die vier runden Ecktürme in unterschiedlicher Höhe, der Graben und die Fresken in den Sälen. Später wechselten die Besitzer oft, darunter ein Kloster und ein Erzbischof.

Heute gehört Maretsch der Stadt Bozen und dient als Tagungs- und Veranstaltungsort. Von außen siehst du es am schönsten von der Promenade, wenn sich die Türme über den Reben erheben. Im Herbst, wenn die Trauben reif sind, ist es hier besonders schön.`},
{id:14, q:"Schloss Runkelstein", n:"Schloss Runkelstein", c:"kolonial", lat:46.51754, lon:11.35898, m:75, r:3,
 wp:["de:Schloss Runkelstein"], o:[["Schloss Runkelstein","https://www.runkelstein.info/de/"]],
 s:"Die Bilderburg am Eingang zum Sarntal hat den größten erhaltenen Zyklus weltlicher Wandmalereien des Mittelalters: Ritter, Liebespaare, Jagden und die Geschichte von Tristan und Isolde.",
 t:"Di bis So, im Winter 10 bis 17 Uhr, im Sommer bis 18 Uhr, Montag zu, 10 €. Zu Fuß über die Talferpromenade ca. 40 Minuten, werktags auch Bus 12. Bequeme Schuhe, die Säle sind nicht beheizt.",
 l:`## Auf dem Felsen
Runkelstein steht auf einem Porphyrfelsen hoch über der Talfer, dort wo das Sarntal beginnt. Gebaut wurde die Burg ab 1237. Berühmt wurde sie aber durch zwei reiche Brüder aus Bozen: Franz und Niklaus Vintler kauften sie 1385. Sie waren Kaufleute und Bankiers, und sie wollten zeigen, dass sie so vornehm sind wie Ritter. Darum ließen sie ab 1388 fast alle Wände bemalen.

## Die Fresken
Das Ergebnis ist einzigartig. Statt Heiliger siehst du hier das Leben des Adels: Turniere, Jagden, Tänze, Ballspiele und höfische Mode. In einem Saal sind Szenen aus der Sage von Tristan und Isolde in grünen Tönen gemalt, in einem anderen der Ritterroman von Garel vom blühenden Tal. Außen am Sommerhaus stehen die Triaden, Gruppen von je drei Helden, darunter Alexander der Große und Dietrich von Bern, aber auch drei berühmte Liebespaare und die drei stärksten Riesen.

Es ist der größte erhaltene Zyklus weltlicher Wandmalereien aus dem Mittelalter. Hier siehst du, wie sich Menschen um 1400 kleideten, feierten und verliebten.

## Später
Mehrmals brannte es, und 1868 stürzte ein Teil der Burg nach einem Felssturz ab. Kaiser Franz Joseph ließ sie in den 1880er Jahren restaurieren und schenkte sie 1893 der Stadt Bozen. In der Burgschänke im Hof kannst du nach dem Rundgang einkehren.`},
{id:15, q:"Oswaldpromenade Bozen", n:"Oswaldpromenade", c:"aussicht", lat:46.50494, lon:11.36131, m:60, r:2,
 wp:["de:Oswaldpromenade"], o:[BZ_TV, ["Bozner Promenaden (Verkehrsamt, PDF)","https://www.bolzano-bozen.it/images/pdf/promenaden-bozen.pdf"]],
 s:"Auf Serpentinen geht es von St. Anton hinauf zu einem Sonnenweg über der Stadt. Von oben siehst du die Dächer Bozens, den Schlern, den Rosengarten und das Etschtal. Am Ende warten die Weinberge von St. Magdalena.",
 t:"Etwa 20 Minuten bergauf, danach flach. Im Winter angenehm, weil sonnig. Gut kombinierbar mit St. Magdalena und einer Weinverkostung.",
 l:`## Der Aufstieg
Die Oswaldpromenade ist einer der drei großen Spazierwege, die Bozen im 19. und frühen 20. Jahrhundert für seine Kurgäste anlegte. Der Weg zur Stadt hin wurde 1908 eröffnet. In bequemen Kehren steigst du von St. Anton am Ausgang des Sarntals hinauf. Unterwegs stehen Bänke, Steineichen und Zypressen, und schon nach wenigen Minuten wird der Blick weit.

## Oben auf dem Hang
Oben verläuft der Weg fast flach am Südhang des Hügels. Hier ist es so sonnig und geschützt, dass mediterrane Pflanzen wachsen. Unter dir liegen die Altstadt, der Dom, die Talfer und die Neustadt. Gegenüber erheben sich der Schlern mit seiner markanten Form und der Rosengarten, nach Süden öffnet sich das Etschtal.

Eine Gedenktafel erinnert an Karl von Ritter, der die Promenade plante. 1937 kam eine Abzweigung nach Osten dazu, die zu den Weinbergen von St. Magdalena führt.

## Weiter nach St. Magdalena
Wenn du Zeit hast, geh weiter bis St. Magdalena. Dort stehen Weinhöfe, die Verkostungen anbieten, und das kleine Kirchlein mitten in den Reben. Zurück in die Stadt kommst du zu Fuß in gut zwanzig Minuten.`},
{id:16, q:"Guntschnapromenade Bozen", n:"Guntschnapromenade", c:"aussicht", lat:46.50666, lon:11.33059, m:60, r:2,
 wp:["de:Guntschnapromenade"], o:[["Südtiroler Weinstraße: Guntschnapromenade","https://www.weinstrasse.com/de/highlights/stadt-bozen/bozner-promenaden/guntschna-promenade/"],["Bozner Promenaden (Verkehrsamt, PDF)","https://www.bolzano-bozen.it/images/pdf/promenaden-bozen.pdf"]],
 s:"Die älteste Promenade Bozens schlängelt sich in Gries den Guntschnaberg hinauf, vorbei an Palmen, Agaven, Olivenbäumen und Zypressen. Oben schaust du über die ganze Stadt bis zu den Dolomiten.",
 t:"Start beim Grieser Platz, etwa eine Stunde hin und zurück. Ideal am Morgen oder bei Sonnenuntergang.",
 l:`## Der Kurort Gries
Gries war im 19. Jahrhundert ein eigener, berühmter Kurort. Das milde Klima, geschützt vor kalten Nordwinden, lockte Gäste aus ganz Europa, besonders im Winter. Für sie legte man Spazierwege an. Die Guntschnapromenade ist benannt nach Erzherzog Heinrich von Habsburg, der in Gries lebte und den Bau förderte.

## Der Weg
Der Weg steigt in sanften Kehren den Guntschnaberg hinauf. Am Hang wachsen Pflanzen, die du eher am Mittelmeer erwartest: Zwergpalmen, Olivenbäume, Agaven, Zypressen und Palmlilien. Tafeln erklären die Pflanzen. Unterwegs gibt es Bänke und kleine Aussichtsplätze.

## Oben
Je höher du kommst, desto weiter wird der Blick: unten Gries mit dem Kloster, die Stadt, im Osten der Rosengarten und der Schlern, im Süden das Überetsch und das Unterland mit ihren Weinbergen. Am höchsten Punkt überquerst du die Straße nach Jenesien. Für den Rückweg nimmst du denselben Weg oder steigst über Nebenwege ab.`},
{id:17, q:"Alte Grieser Pfarrkirche", n:"Alte Grieser Pfarrkirche mit Pacher-Altar", c:"tempel", lat:46.50483, lon:11.33258, m:20, r:2, g:1,
 wp:["de:Alte Pfarrkirche Gries"], o:[["Südtiroler Weinstraße: Bozen-Gries","https://www.weinstrasse.com/de/"], BZ_TV],
 s:"In dieser kleinen gotischen Kirche am Fuß des Guntschnabergs steht ein Meisterwerk: der Flügelaltar von Michael Pacher aus den Jahren 1471 bis 1475, dazu ein romanisches Kreuz aus der Zeit um 1200.",
 t:"Nicht immer offen, meist nur von Frühjahr bis Herbst zu festen Zeiten. Vorher beim Verkehrsamt nachfragen.",
 l:`## Vor der Kirche
Die Kirche wird schon 1165 erwähnt und war lange die Pfarrkirche von Gries. Von der romanischen Kirche stehen noch Teile des Schiffs und des Turms, um 1414 kam der gotische Chor dazu. 1788 verlor sie ihre Rolle als Pfarrkirche an die neue Stiftskirche am Grieser Platz, und deshalb heißt sie seitdem die Alte Pfarrkirche. Daneben liegt der alte Friedhof.

## Der Pacher-Altar
Im Inneren wartet ein großer Schatz. Michael Pacher, einer der bedeutendsten Künstler der Spätgotik, schuf diesen Altar zwischen 1471 und 1475. Erhalten ist der Schrein mit der Krönung Marias durch die Dreifaltigkeit. Links und rechts stehen der Erzengel Michael und der heilige Erasmus. Engel halten einen Vorhang. Dazu kommen zwei geschnitzte Flügelreliefs mit der Verkündigung und der Anbetung der Könige.

Pacher verband die Schnitzkunst des Nordens mit der Raumkunst Italiens. Schau dir an, wie natürlich die Figuren stehen und wie die Gewänder fallen.

## Das romanische Kreuz
Ebenso kostbar ist das große Kruzifix aus der Zeit kurz nach 1200. Christus hängt ruhig und aufrecht am Kreuz, nicht leidend wie in späteren Darstellungen. Ein ganz anderes Bild des Glaubens.`},
{id:18, q:"Grieser Platz Bozen", n:"Grieser Platz und Abtei Muri-Gries", c:"viertel", lat:46.50320, lon:11.33470, m:20, r:1,
 wp:["de:Abtei Muri-Gries"], o:[["Abtei Muri-Gries","https://www.muri-gries.com/"], BZ_TV],
 s:"Der ruhige Platz war das Zentrum des alten Kurorts Gries. Hier steht das Benediktinerkloster Muri-Gries mit seiner Barockkirche und einer eigenen Kellerei, die für ihren Lagrein bekannt ist.",
 t:"Im Klosterladen kannst du Wein kaufen. Freitags ist am Platz oft Bauernmarkt. Von hier startet die Guntschnapromenade.",
 l:`## Am Platz
Bis 1925 war Gries eine eigene Gemeinde und ein beliebter Kurort mit Hotels, Villen und Parks. Dann wurde es unter den Faschisten mit Bozen vereinigt. Der Grieser Platz ist bis heute das Herz des Viertels und viel ruhiger als die Altstadt.

## Das Kloster
Das große Gebäude ist die Abtei Muri-Gries. Ursprünglich lebten hier Augustiner Chorherren, die 1406 in die alte Burg von Gries zogen. 1845 kamen Benediktiner aus dem Kloster Muri in der Schweiz. Ihr Kloster im Kanton Aargau war aufgelöst worden, und sie fanden hier ein neues Zuhause. Bis heute heißt die Abtei deshalb Muri-Gries.

Die Stiftskirche ist dem heiligen Augustinus geweiht und wurde von 1769 bis 1771 gebaut. Die Fresken an Decke und Altären malte Martin Knoller, einer der großen Tiroler Barockmaler.

## Der Lagrein
Die Mönche sind auch Weinbauern. Der Lagrein, ein kräftiger, dunkler Rotwein, ist die typische Rebsorte von Bozen, und Gries gilt als seine Heimat. Die Klosterkellerei keltert ihn seit Generationen. Im Laden am Kloster kannst du eine Flasche kaufen.`},
{id:19, q:"Rittner Seilbahn Bozen", n:"Rittner Seilbahn und Erdpyramiden", c:"aussicht", lat:46.50000, lon:11.36425, m:180, r:3,
 wp:["de:Rittner Seilbahn","de:Rittner Bahn","de:Erdpyramiden"], o:[["Ritten: Seilbahn","https://www.ritten.com/de/"]],
 s:"In zwölf Minuten schwebst du vom Stadtrand hinauf nach Oberbozen auf über 1200 Meter. Oben fährt die alte Rittner Bahn über die Hochfläche, und zu Fuß erreichst du die Erdpyramiden. Der Blick auf die Dolomiten ist großartig.",
 t:"Einzelfahrt ca. 6 €, hin und zurück 10 €, Kabinen alle paar Minuten. Für Seilbahn, Bahn und Busse lohnt die Mobilcard (1 Tag ca. 20 €). Halber Tag einplanen.",
 l:`## An der Talstation
Die Talstation liegt nur zehn Minuten zu Fuß vom Waltherplatz. Die heutige Seilbahn fährt seit 2009, mit Kabinen, die im Abstand von wenigen Minuten ständig unterwegs sind. Sie ist für die Leute am Ritten ein ganz normales Verkehrsmittel. Viele pendeln damit zur Arbeit in die Stadt.

## Die Sommerfrische
Oben in Oberbozen bist du auf etwa 1200 Metern. Schon im 17. Jahrhundert flohen reiche Bozner Familien im Sommer vor der Hitze der Stadt hier herauf. Sie nannten das Sommerfrische, und sie bauten sich Landhäuser zwischen Wiesen und Lärchen. Einige davon stehen noch rund um Oberbozen.

## Mit der Rittner Bahn
Von der Bergstation fährt die kleine Rittner Bahn, eine Schmalspurbahn von 1907, über die Hochfläche nach Klobenstein. Die Fahrt durch Wiesen und Wälder mit Blick auf den Schlern dauert etwa eine Viertelstunde.

## Die Erdpyramiden
Am Ritten stehen die bekannten Erdpyramiden: hohe, schlanke Säulen aus Lehm, auf denen oben ein Stein sitzt. Sie sind nach der Eiszeit entstanden. Der Stein schützt den Lehm darunter vor dem Regen, während rundherum alles abgetragen wird. Die schönsten siehst du bei Lengmoos, von Klobenstein aus in etwa zwanzig Minuten zu Fuß. Plane für den ganzen Ausflug einen halben Tag ein.`},
{id:20, q:"Kohlerer Bahn Bozen", n:"Kohlerer Bahn", c:"aussicht", lat:46.49064, lon:11.36844, m:120, r:1, g:1,
 wp:["de:Kohlerer Bahn"], o:[["Kohlerer Bahn","https://kohlererbahn.it/"]],
 s:"Die Kohlerer Bahn von 1908 gilt als erste Seilbahn der Welt, die für Personen zugelassen wurde. Die kleine Kabine bringt dich rund 900 Höhenmeter hinauf nach Kohlern, in einen stillen Wald mit Gasthöfen und Blick auf die Stadt.",
 t:"Talstation im Süden der Stadt, etwa 20 Minuten zu Fuß vom Zentrum. Kleine Kabinen, darum am Wochenende manchmal Wartezeit. An der Bergstation steht eine der alten Kabinen.",
 l:`## An der Talstation
Kohlern ist der Hausberg der Bozner im Süden. Früher brauchten die Menschen Stunden für den Aufstieg. Am 29. Juni 1908 nahm hier eine Schwebebahn den Betrieb auf, die als erste Seilbahn in den Bergen für den Personenverkehr zugelassen wurde. Die Idee dazu hatte ein Gastwirt aus Kohlern, der so mehr Gäste auf den Berg bringen wollte.

## Die Fahrt
Die heutige Bahn ist die dritte an dieser Stelle. Die Kabinen sind klein, du schwebst steil über Wald und Felsen nach oben, rund 900 Meter höher. Unten wird Bozen immer kleiner, und du siehst, wie die Stadt im Talkessel zwischen den Bergen liegt.

## Oben in Kohlern
Oben ist es still und grün. Es gibt Gasthöfe mit Terrassen und Wanderwege durch den Wald. An der Bergstation steht eine der historischen Kabinen von früher. Viele Bozner kommen hier im Sommer herauf, weil es kühler ist als in der Stadt.`},
{id:21, q:"Silvius-Magnago-Platz Bozen", n:"Laurinbrunnen", c:"streetart", lat:46.49755, lon:11.35753, m:10, r:1, g:1,
 wp:["de:Laurinbrunnen"], o:[BZ_TV],
 s:"Der Brunnen vor dem Landtag zeigt, wie Dietrich von Bern den Zwergenkönig Laurin besiegt. Er hat eine bewegte Geschichte: Die Faschisten zerstörten ihn 1933, erst 1996 kehrte er nach Bozen zurück.",
 t:"Nur wenige Schritte vom Waltherplatz. Erzählt die Sage vom Rosengarten, dem Bergmassiv, das abends rot glüht.",
 l:`## Am Brunnen
Der Brunnen steht vor dem Palais Widmann, dem Sitz der Südtiroler Landesregierung, gleich neben dem Landtag. Er zeigt eine Szene aus der Sage von König Laurin: Der Held Dietrich von Bern ringt den Zwergenkönig nieder.

## Die Sage
Laurin herrschte über die Zwerge im Inneren der Berge, und er hatte einen wunderschönen Garten voller Rosen. Als er eine Prinzessin raubte, kamen Dietrich und seine Ritter, zertrampelten den Garten und nahmen Laurin gefangen. Laurin verfluchte die Rosen: Weder bei Tag noch bei Nacht sollte sie jemand sehen. Doch er vergaß die Dämmerung. Darum leuchtet der Rosengarten bei Sonnenuntergang rot.

## Die Geschichte des Brunnens
Gebaut wurde der Brunnen 1907 von den Bildhauern Andreas Kompatscher und Arthur Winder, damals an der Wassermauer mit Blick auf den Rosengarten. Er sollte Touristen anlocken. Nach dem Anschluss an Italien sahen die Faschisten darin ein Symbol des Deutschtums, einen germanischen Helden, der einen Fremden besiegt. 1933 wurde er in einer Nacht beschädigt und dann weggebracht, zuletzt in ein Kriegsmuseum in Rovereto. Erst 1993 kam er zurück, seit 1996 steht er hier. Bis heute wird über seine Deutung gestritten.`},
{id:22, q:"Gerichtsplatz Bozen", n:"Relief am Gerichtsplatz", c:"streetart", lat:46.49757, lon:11.33921, m:15, r:2, g:1,
 wp:["de:Casa Littoria (Bozen)"], o:[["Monumentales Relief Bozen (Stadt Bozen)","https://www.basrelief-bolzano.com/de/"],["Südtiroler Land: Relief","https://www.suedtirolerland.it/de/highlights/museen-ausstellungen/monumentales-relief-in-bozen/"]],
 s:"An der Fassade des früheren Parteihauses der Faschisten reitet Mussolini auf einem riesigen Steinrelief. Seit 2017 läuft quer darüber in Leuchtschrift ein Satz von Hannah Arendt: Niemand hat das Recht zu gehorchen.",
 t:"Im Viertel westlich des Siegesplatzes, gut kombinierbar mit dem Siegesdenkmal. Am schönsten am Abend, wenn die Schrift leuchtet.",
 l:`## Vor dem Gebäude
Am Gerichtsplatz in der Neustadt stehen mächtige Bauten aus der Zeit des Faschismus: das Gericht und gegenüber das frühere Haus der faschistischen Partei, die Casa Littoria. Heute sitzen hier die Finanzämter.

Über die ganze Fassade zieht sich ein Relief aus Stein, rund 36 Meter lang. Der Südtiroler Bildhauer Hans Piffrader entwarf es ab 1939. Es erzählt die Geschichte des Faschismus, von den Anfängen bis zur Eroberung Äthiopiens. In der Mitte reitet Mussolini auf einem Pferd, den Arm zum Gruß erhoben. Darunter stand der Leitspruch der Faschisten: Glauben, gehorchen, kämpfen.

## Die Leuchtschrift
Jahrzehntelang wurde gestritten: abreißen oder stehen lassen? Die Stadt und das Land suchten in einem Wettbewerb eine Lösung. Gewonnen haben die Künstler Arnold Holzknecht und Michele Bernardi. Seit 2017 läuft vor dem Relief eine Leuchtschrift in Deutsch, Italienisch und Ladinisch, mit einem Satz der Philosophin Hannah Arendt: Niemand hat das Recht zu gehorchen.

Der Satz widerspricht dem Relief, ohne es zu zerstören. Das Denkmal bleibt sichtbar, aber es hat nicht mehr das letzte Wort. Viele halten das für einen klugen Umgang mit schwieriger Geschichte, und Fachleute aus anderen Ländern kommen eigens, um ihn zu sehen.`},
{id:23, q:"St. Magdalena Bozen", n:"St. Magdalena in den Weinbergen", c:"aussicht", lat:46.50223, lon:11.37218, m:60, r:2, g:1, fk:["bar"],
 wp:["de:St. Magdalena (Bozen)"], o:[BZ_TV, ["Bozen, Weinstadt (Verkehrsamt, PDF)","https://www.bolzano-bozen.it/images/pdf/bz-weinstadt.pdf"]],
 s:"Ein kleines gotisches Kirchlein mitten in steilen Weinbergen, dahinter der Rosengarten: Das ist das Postkartenmotiv Bozens. Hier wächst der St. Magdalener, der bekannteste Rotwein der Stadt.",
 t:"Vom Zentrum etwa 25 Minuten zu Fuß bergauf, oder über die Oswaldpromenade. Mehrere Weinhöfe bieten Verkostungen, oft nur nach Anmeldung.",
 l:`## Im Weinberg
Wenn du hier oben stehst, verstehst du, warum Bozen eine Weinstadt ist. Die Reben ziehen sich bis an die Häuser heran, viele noch als Pergeln, die typischen Lauben aus Holz, unter denen die Trauben hängen. Mittendrin steht das Kirchlein St. Magdalena mit seinem spitzen Turm.

Innen hat die kleine Kirche Fresken aus dem 14. Jahrhundert. Sie ist nicht immer geöffnet, aber schon der Blick von außen mit dem Rosengarten im Hintergrund lohnt den Weg.

## Der St. Magdalener
Der Wein von hier heißt St. Magdalener. Er wird vor allem aus Vernatsch gemacht, einer alten Südtiroler Rebsorte, mit etwas Lagrein. Er ist hell, fruchtig und leicht, und die Bozner trinken ihn gern zur Marende, der Brotzeit am Nachmittag, mit Speck, Käse und Schüttelbrot.

In den Höfen rundherum bieten Winzer Verkostungen an. Im Herbst, zur Zeit des Törggelen, öffnen manche ihre Stuben für neuen Wein, Kastanien und Hausmannskost.`},
{id:24, q:"Schloss Sigmundskron", n:"Messner Mountain Museum Firmian", c:"museum", lat:46.48028, lon:11.30528, m:120, r:1,
 wp:["de:Schloss Sigmundskron","de:Messner Mountain Museum"], o:[["Messner Mountain Museum Firmian","https://www.messner-mountain-museum.it/"]],
 s:"In der mächtigen Burg Sigmundskron über dem Etschtal hat Reinhold Messner ein Museum über Berge und Menschen eingerichtet. Treppen, Türme und Stege führen durch die Ruine, mit weitem Blick bis zu den Dolomiten.",
 t:"Nur von etwa Mitte März bis Mitte November offen, donnerstags zu, ca. 15 €. Mit Bus oder Taxi, ca. 15 Minuten von der Stadt. Halber Tag.",
 l:`## Die Burg
Sigmundskron ist eine der größten Burganlagen Südtirols. Sie steht auf einem Porphyrfelsen am Ort, wo Etsch und Eisack zusammenfließen. Benannt ist sie nach Herzog Sigmund von Tirol, der sie im 15. Jahrhundert ausbauen ließ.

Für Südtirol ist sie ein besonderer Ort. Im November 1957 versammelten sich hier rund 35.000 Menschen zu einer großen Kundgebung. Unter dem Ruf Los von Trient forderten sie unter der Führung von Silvius Magnago mehr Selbstverwaltung für Südtirol. Daraus entstand später die Autonomie, die Südtirol bis heute hat.

## Das Museum
Der Bergsteiger Reinhold Messner, der als erster alle vierzehn Achttausender bestieg, hat die Ruine zu einem Museum gemacht. Es ist das Herz seiner Messner Mountain Museen. Thema ist die Begegnung von Mensch und Berg: heilige Berge, Bergsteigen, Religion, Kunst und die Folgen des Tourismus.

Moderne Treppen und Stege aus Eisen führen durch Türme und Mauern. So erlebst du die Burg selbst als Teil der Ausstellung, mit Blick auf die Weinberge des Überetsch und, an klaren Tagen, die Gipfel der Dolomiten.`},
{id:25, q:"Kellerei Bozen", n:"Kellerei Bozen", c:"essen", lat:46.50146, lon:11.31217, m:60, r:1, fk:["bar"],
 wp:["de:Kellerei Bozen"], o:[["Kellerei Bozen","https://www.kellereibozen.com/"]],
 s:"Die große Genossenschaftskellerei der Stadt hat ihr Haus 2018 neu gebaut, zum Teil in den Hang hinein. Im Weinladen kannst du Lagrein und St. Magdalener verkosten und kaufen.",
 t:"Am westlichen Stadtrand in Moritzing, mit Bus oder Rad. Führungen und Verkostungen nach Anmeldung, Laden meist Mo bis Sa.",
 l:`## Die Kellerei
Die Kellerei Bozen entstand 2001 aus zwei alten Genossenschaften: der Kellerei Gries, seit jeher bekannt für Lagrein, und der Kellerei St. Magdalena, bekannt für den St. Magdalener. Hunderte Weinbauern aus Bozen und Umgebung liefern hier ihre Trauben ab.

2018 bezog die Kellerei ihren neuen Sitz in Moritzing. Ein großer Teil des Baus liegt unter der Erde, darüber wachsen Reben. Oben siehst du nur einen schlichten Bau mit einer Hülle aus Metall, deren Muster an Weinlaub erinnert.

## Der Wein
In der Vinothek kannst du die beiden typischen Bozner Rotweine probieren. Der Lagrein ist dunkel, kräftig und würzig, der St. Magdalener hell, fruchtig und leicht. Dazu kommen Weißweine wie Weißburgunder und Sauvignon von den höheren Lagen. Wenn du Wein magst, ist das ein guter Ort, um zu verstehen, warum Südtirol als eine der besten Weinregionen Italiens gilt.`},
{id:26, q:"Seilbahn Jenesien", n:"Seilbahn nach Jenesien", c:"aussicht", lat:46.51432, lon:11.35241, m:150, r:1, g:1,
 wp:["de:Seilbahn Jenesien","de:Jenesien"], o:[BZ_TV],
 s:"Die dritte Seilbahn der Stadt bringt dich in wenigen Minuten auf das Hochplateau von Jenesien. Oben warten Lärchenwiesen, Haflingerpferde und ein freier Blick auf die Dolomiten, viel ruhiger als am Ritten.",
 t:"Talstation im Norden, an der Straße nach Runkelstein. Gut zu verbinden: Runkelstein am Vormittag, Jenesien am Nachmittag.",
 l:`## Die Fahrt
Die Talstation liegt am Eingang des Sarntals, nicht weit von Schloss Runkelstein. Die Seilbahn bringt dich auf das Plateau von Jenesien auf rund 1000 Meter Höhe. Unter dir siehst du die Talfer und die Stadt.

## Oben in Jenesien
Jenesien ist ein Bergdorf mit weiten Wiesen und Lärchenwäldern. Bekannt ist es für die Haflinger, die kräftigen blonden Pferde mit heller Mähne, die hier gezüchtet werden. Im Sommer stehen sie auf den Weiden.

Ein beliebter Spaziergang führt zum Salten, einer großen Hochfläche mit alten Lärchen, die im Herbst goldgelb leuchten. Unterwegs liegen Gasthöfe mit Südtiroler Küche. Von hier oben siehst du den ganzen Bogen der Dolomiten, vom Rosengarten bis zum Schlern.`},
{id:27, q:"Bindergasse Bozen", n:"Bindergasse und Rathausplatz", c:"viertel", lat:46.50000, lon:11.35680, m:15, r:1, sc:1,
 wp:["de:Bindergasse (Bozen)"], o:[BZ_TV],
 s:"Die Gasse der Fassbinder führt von den Lauben nach Norden, mit alten Gasthöfen, bemalten Fassaden und kleinen Läden. Am Rathausplatz endet die Altstadt, dienstags und freitags ist hier Bauernmarkt.",
 t:"Im Gasthaus Weißes Rössl in der Bindergasse isst du deftig und günstig. Am Anfang der Gasse liegt das Naturmuseum.",
 l:`## In der Bindergasse
In dieser Gasse arbeiteten früher die Binder, die Fassmacher. In einer Weinstadt wie Bozen hatten sie immer genug zu tun. Heute reihen sich hier Gasthöfe, Bars und kleine Geschäfte. Achte auf die Fassaden: Erker, gemalte Wappen und Wirtshausschilder aus Schmiedeeisen.

Das bekannteste Haus ist das Gasthaus Weißes Rössl, ein traditionsreiches Wirtshaus, in dem Einheimische mittags Knödel und Gulasch essen. Am nördlichen Ende der Gasse steht das alte Amtshaus, heute das Naturmuseum.

## Am Rathausplatz
Am östlichen Ende der Lauben öffnet sich der Rathausplatz. Das Rathaus mit seinem Turm entstand Anfang des 20. Jahrhunderts, in einer Zeit, als Bozen schnell wuchs und stolz auf sich war. Dienstags und freitags am Vormittag halten Bauern aus der Umgebung hier Markt. Dann gibt es Obst, Gemüse, Honig, Käse und Brot direkt vom Hof.`},
{id:28, q:"Stadtmuseum Bozen", n:"Stadtmuseum Bozen", c:"museum", lat:46.49980, lon:11.34902, m:50, r:1, rain:1,
 wp:["de:Stadtmuseum Bozen"], o:[["suedtirolerland.it: Stadtmuseum Bozen","https://www.suedtirolerland.it/en/highlights/museums-and-exhibitions/bolzano-municipal-museum/"]],
 s:"Kunst und Alltag aus zwölf Jahrhunderten: romanische Madonnen, gotische Altäre, Stuben und Trachten. Vom Turm schaust du über Bozen.",
 t:"Eintritt frei, montags geschlossen. Bis 8. Januar 2027 von 10 bis 16 Uhr, ab 1. März bis 18 Uhr. Für die Wochen dazwischen vorher nachfragen. Liegt schräg gegenüber von Ötzi.",
 l:`Alle wollen zu Ötzi, und an diesem Haus gleich um die Ecke laufen die meisten vorbei. Das ist schade, denn es erzählt die Geschichte der Stadt, und der Eintritt ist frei.

1882 gründeten Bozner Bürger einen Museumsverein. Sie wollten bewahren, was sonst verkauft oder weggeworfen worden wäre. Das Gebäude entstand auf den Fundamenten eines mittelalterlichen Ansitzes namens Hurlach. 1905 wurde das Museum eröffnet. Es ist im Überetscher Stil gebaut, einer Mischung aus später Gotik und italienischer Renaissance, die du auch in den Weindörfern südlich von Bozen findest.

2003 musste das Haus schließen, weil die Räume den alten Stücken nicht guttaten. Acht Jahre später kehrte ein Teil der Sammlung zurück, rund 200 Werke vom achten bis zum 20. Jahrhundert. Du siehst Madonnen aus der Romanik, geschnitzte Altäre, getäfelte Stuben, Kachelöfen und Trachten aus den Tälern.

Zum Schluss steig auf den Turm. Von oben überblickst du die Dächer der Altstadt und die Berge, die Bozen von allen Seiten umgeben.`},
{id:29, q:"Bunker H Bozen, Fagenstraße 14", n:"Bunker H", c:"museum", lat:46.50878, lon:11.34240, m:90, r:1, g:1, rain:1,
 o:[["suedtirol.info: Bunker H","https://www.suedtirol.info/de/de/erlebnisse-und-events/plp-erlebnisse/erlebnisse-suedtirol/pdp-erlebnisse.smgpoif3c3bdbdbc55ddb1f0439233f8a44ef9.bunker-h.gries"],["Audiala: Bunker H","https://audiala.com/de/italien/bozen/bunker-h"]],
 s:"Der größte Luftschutzbunker Bozens, rund 7000 Quadratmeter Gänge und Räume, im Zweiten Weltkrieg in den Porphyrfelsen von Gries getrieben.",
 t:"Nur mit Führung, mittwochs 18 Uhr, etwa 1,5 Stunden, 10 €. Anmeldung unter +39 353 4746100. Drinnen hat es immer 13 Grad, nimm eine Jacke mit.",
 l:`Hinter diesem Eingang beginnt eine andere Stadt, still, dunkel und kühl. Der Bunker wurde 1943 und 1944 in den harten Porphyr unter dem Guntschnaberg getrieben. Italien hatte im September 1943 einen Waffenstillstand geschlossen, und deutsche Truppen besetzten das Land. Bozen lag an der wichtigen Bahnlinie über den Brenner und wurde immer wieder bombardiert.

Beim Bau mussten auch Zwangsarbeiter schuften. So entstanden rund 7000 Quadratmeter Gänge und Räume. Es war der größte Luftschutzbunker der Stadt.

Nach dem Krieg geriet die Anlage in Vergessenheit. In den 1970er Jahren war sie verwahrlost, und es rankten sich allerlei Legenden um sie. Später kümmerten sich engagierte Leute aus der Stadt darum, den Bunker wieder zugänglich zu machen. Heute gibt es hier Führungen und manchmal auch Kultur unter der Erde.

Wenn du nachher wieder ins Freie trittst, geh ein Stück die Guntschnapromenade hinauf. Der Gegensatz zwischen dem dunklen Stollen und dem weiten Blick über Bozen bleibt in Erinnerung.`},
{id:30, q:"Stiftung Antonio Dalle Nogare Bozen", n:"Stiftung Antonio Dalle Nogare", c:"museum", lat:46.51581, lon:11.35206, m:60, r:1, g:1, rain:1,
 o:[["suedtirolerland.it: Stiftung Antonio Dalle Nogare","https://www.suedtirolerland.it/de/highlights/museen-ausstellungen/stiftung-antonio-dalle-nogare/"]],
 s:"Eine private Sammlung zeitgenössischer Kunst in einem Bau, der mit dem Porphyrfelsen verwächst. Ruhig am Stadtrand unterhalb der Ruine Rafenstein.",
 t:"Nur samstags 9.30 bis 19.30 Uhr, Eintritt frei. Um 11 Uhr kostenlose Führung ohne Anmeldung. Bus 156 bis Rafensteiner Weg.",
 l:`Du hast den Stadtrand erreicht, über dir liegt die Ruine Rafenstein. Und hier am Hang steht ein Haus, das sich nicht in den Vordergrund drängt. Die Architekten Walter Angonese und Andrea Marastoni haben beim Bau auch Porphyr aus dem Felsen gleich nebenan verwendet, den rötlichen Stein, aus dem rund um Bozen vieles gebaut ist.

Seit 2011 ist hier die Kunstsammlung von Antonio Dalle Nogare zu Hause. Eine kleine Auswahl reicht, um neugierig zu werden. Jedes Jahr lädt die Stiftung außerdem internationale Künstlerinnen und Künstler ein, Werke eigens für diesen Ort zu schaffen. Manche wohnen dafür sogar eine Zeit lang hier.

Zeitgenössische Kunst kann sperrig sein. Darum ist die kostenlose Führung am Samstag um 11 Uhr eine gute Idee. Plane danach noch etwas Zeit für die Umgebung ein: Zur Burg Runkelstein ist es von hier nicht weit.`}
  ]
};
// Quellen je Ort: Wikipedia-Artikel aus wp plus weitere Quellen aus o
BZ.pois.forEach(p => {
  p.src = [...(p.wp||[]).map(w => { const i = w.indexOf(":"), lang = w.slice(0, i), t = w.slice(i+1); return ["Wikipedia: " + t, "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"))]; }), ...(p.o||[])];
  p.chk = p.id >= 28 ? "2027-01" : "2026-12"; delete p.o;
});

/* ---------- Bozen: Stadt-Infos, Viertel, Essen, Termine, Skyline, Anmeldung ---------- */
BZ.about = [
{k:"blick", i:"🧭", t:"Auf einen Blick", x:`Bozen ist die Hauptstadt Südtirols, der nördlichsten Provinz Italiens. Rund 107.000 Menschen leben hier, auf nur 260 Metern Höhe in einem weiten Talkessel, wo Talfer und Eisack zusammenfließen. Rundherum steigen Weinberge an, und dahinter siehst du die Gipfel der Dolomiten, allen voran den Rosengarten und den Schlern.

Bozen ist eine Stadt zwischen zwei Welten. Die Altstadt mit ihren Lauben, Erkern und gotischen Kirchen sieht aus wie in Tirol. Die Menschen trinken ihren Espresso aber an der Theke, treffen sich abends zum Aperitivo und sprechen Italienisch und Deutsch, oft im selben Satz.

Die Altstadt ist klein. Vom Waltherplatz bist du in wenigen Minuten an den Lauben, am Obstplatz und bei Ötzi. Drei Seilbahnen fahren direkt aus der Stadt auf die umliegenden Berge, und die Promenaden führen dich zu Fuß hinauf in die Sonne.`},
{k:"geschichte", i:"📜", t:"Geschichte", x:`Schon die Römer hatten hier eine Station an der Straße über die Alpen. Die eigentliche Stadt gründeten aber gegen Ende des 12. Jahrhunderts die Bischöfe von Trient, als Marktort mit einer langen Laubengasse. Bozen lag ideal am Weg zwischen Venedig und Augsburg und wurde mit seinen großen Messen reich. Später gehörte es zur Grafschaft Tirol und damit über Jahrhunderte zu den Habsburgern.

Nach dem Ersten Weltkrieg kam Südtirol 1919 zu Italien. Die Faschisten wollten das deutschsprachige Land italienisch machen: Deutsche Schulen wurden verboten, Namen übersetzt, und im Westen der Stadt entstanden eine Neustadt und eine große Industriezone, in die Arbeiter aus ganz Italien zogen. 1939 mussten sich die Südtiroler zwischen Auswanderung ins Deutsche Reich und Bleiben entscheiden.

Nach dem Zweiten Weltkrieg dauerte es lange, bis ein Ausgleich gelang. Seit dem Autonomiestatut von 1972 regelt Südtirol vieles selbst, und Deutsch und Italienisch sind gleichberechtigt. Heute gilt Bozen als Beispiel dafür, wie Menschen verschiedener Sprachen friedlich zusammenleben können.`},
{k:"menschen", i:"🤝", t:"Die Bozner", x:`In Bozen leben drei Sprachgruppen zusammen. Etwa drei Viertel der Einwohner sprechen Italienisch als Muttersprache, rund ein Viertel Deutsch, dazu kommt eine kleine ladinische Gruppe aus den Dolomitentälern. Im übrigen Südtirol ist es genau umgekehrt, dort überwiegt Deutsch.

Fast alles ist zweisprachig: Straßenschilder, Speisekarten, Ansagen im Bus. Viele Bozner wechseln mühelos zwischen den Sprachen. Die Deutschsprachigen sprechen untereinander meist Südtiroler Dialekt, der dem Tirolerischen ähnelt. Zur Begrüßung hörst du Grüß Gott, Servus oder einfach Ciao.

Die Lebensart ist eine Mischung aus Nord und Süd: pünktlich und ordentlich, aber mit viel Zeit für einen Kaffee in der Sonne. Am Wochenende zieht es die Bozner in die Berge, zum Wandern im Sommer und zum Skifahren im Winter.`},
{k:"feste", i:"🎪", t:"Feste und Bräuche", x:`Das bekannteste Fest ist der Bozner Christkindlmarkt auf dem Waltherplatz, der seit 1991 jedes Jahr Ende November beginnt und bis zum Dreikönigstag dauert. Es gibt Holzhütten mit Handwerk, Glühwein, Zelten, ein Früchtebrot, und Kiachl, ein Schmalzgebäck mit Preiselbeeren.

Am letzten Tag des Jahres läuft die internationale Leichtathletik-Elite beim Silvesterlauf BOclassic durch die Altstadt. Im Frühling verwandelt sich der Waltherplatz zum Blumenmarkt in ein Blütenmeer, und bei der Bozner Weinkost stellen die Winzer der Umgebung ihre neuen Weine vor.

Im Herbst ist Törggelezeit. Dann ziehen die Südtiroler in die Bauernstuben und Weinhöfe, probieren den neuen Wein und essen geröstete Kastanien, Schlachtplatten und Krapfen. Dazu kommen Konzerte, etwa der berühmte Klavierwettbewerb Ferruccio Busoni.`},
{k:"bauen", i:"🏛️", t:"Häuser und Plätze", x:`Die Altstadt ist mittelalterlich geprägt. Die Lauben mit ihren schmalen, tiefen Kaufmannshäusern, Erkern und Lichthöfen entstanden seit dem 12. Jahrhundert. Die gotischen Kirchen, der Dom, die Dominikaner- und die Franziskanerkirche, zeigen, wie reich die Stadt im Spätmittelalter war, mit Fresken im Stil Giottos aus Italien und Schnitzaltären aus dem Norden.

Um 1900 wurde Bozen zu einem Ziel für Kurgäste und Reisende. Aus dieser Zeit stammen Hotels, Villen und Promenaden, besonders im damals eigenständigen Kurort Gries.

Westlich der Talfer liegt die Neustadt der 1920er und 1930er Jahre. Breite Straßen, Arkaden und monumentale Bauten wie das Siegesdenkmal sollten die Macht des faschistischen Italiens zeigen. Heute geht die Stadt offen mit diesem Erbe um, mit Ausstellungen und Kunst. Moderne Architektur findest du im Museion und in der neuen Kellerei Bozen.`},
{k:"essen", i:"🥨", t:"Essen und Trinken", x:`In Bozen isst du das Beste aus zwei Küchen. Von der Tiroler Seite kommen Knödel in allen Varianten, mit Speck, Käse oder Spinat, Schlutzkrapfen, gefüllte Teigtaschen, und Gerstsuppe. Zum Südtiroler Speck, einem mild geräucherten Schinken, gibt es Schüttelbrot, ein knuspriges Fladenbrot. Süß sind Apfelstrudel, Kaiserschmarrn und Krapfen. Von der italienischen Seite kommen Pasta, Risotto, Pizza und natürlich der Espresso.

Am späten Nachmittag gibt es die Marende, eine Brotzeit mit Speck, Käse und Wein, oder den Aperitivo. Dazu trinken die Bozner gern einen Spritz oder einen Hugo, der übrigens in Südtirol erfunden wurde.

Bozen ist eine Weinstadt. Die typischen Weine sind der dunkle, kräftige Lagrein aus Gries und der helle, fruchtige St. Magdalener aus den Hängen über der Stadt. Die Weinberge reichen bis an die Häuser heran, und viele Kellereien öffnen ihre Türen für Verkostungen.`},
{k:"praktisch", i:"🧳", t:"Praktische Tipps", x:`Die Altstadt ist Fußgängerzone, du erkundest sie am besten zu Fuß. Für weitere Wege fahren die Stadtbusse der SASA. Für Seilbahnen, Rittner Bahn und Busse in ganz Südtirol lohnt die Mobilcard für einen oder mehrere Tage. Viele Hotels geben ihren Gästen außerdem eine Gästekarte mit freier Fahrt.

Viele kleinere Geschäfte machen mittags eine Pause, etwa von halb eins bis drei. Sonntags sind die meisten Läden zu. Museen haben oft am Montag geschlossen, das Archäologiemuseum mit Ötzi im Sommer aber nicht.

Kaffee an der Theke ist günstiger als am Tisch. Trinkgeld ist nicht Pflicht, man rundet auf oder gibt bei gutem Service etwa fünf bis zehn Prozent. Mit Deutsch kommst du überall zurecht, ein Buongiorno und Grazie freut aber jeden.`}
];

// Viertel für die Stadtteil-Übersicht (Format siehe quelle/viertel.js). Flächen vereinfacht, von Claude gezeichnet.
BZ.areas = [
{k:"alt", n:"Altstadt", c:"#D99A12", s:"Waltherplatz, Dom, Lauben, Obstplatz, Ötzi", tags:["Erster Tag","Alles zu Fuß"], top:[1,3,2,5,4], ids:[28],
 poly:[[46.4962,11.3492],[46.5022,11.3492],[46.5022,11.3592],[46.4985,11.3622],[46.4960,11.3592]],
 x:`Die Altstadt liegt zwischen Talfer und Eisack und ist so klein, dass du sie an einem Vormittag zu Fuß durchstreifen kannst. Ihr Rückgrat sind die Lauben, die lange Bogengasse aus dem Mittelalter.

Am Waltherplatz und am Dom schlägt das Herz der Stadt, am Obstplatz wird jeden Tag Markt gehalten. Dazwischen liegen gotische Kirchen mit Fresken, das Merkantilgebäude und kleine Gassen wie die Bindergasse und die Silbergasse.

Am westlichen Rand, schon nah an der Talfer, liegt das Archäologiemuseum mit Ötzi. Abends treffen sich die Bozner rund um den Obstplatz und in den Gassen zum Aperitivo.`},
{k:"tal", n:"Talfer & Neustadt", c:"#5B8DD6", s:"Talferwiesen, Museion, Siegesdenkmal, Schloss Maretsch", tags:["Grün","Geschichte"], top:[10,11,12,22,13],
 poly:[[46.4950,11.3370],[46.5030,11.3370],[46.5065,11.3455],[46.5065,11.3530],[46.5022,11.3530],[46.5022,11.3492],[46.4962,11.3492],[46.4950,11.3480]],
 x:`An der Talfer liegt die grüne Mitte Bozens. Auf den Talferwiesen und der Wassermauerpromenade gehen die Bozner spazieren, joggen und liegen in der Sonne. Mittendrin steht der gläserne Würfel des Museion, und nördlich davon Schloss Maretsch zwischen den Reben.

Auf der anderen Seite der Talferbrücke beginnt die Neustadt aus der Zeit des Faschismus. Hier stehen das Siegesdenkmal mit der Ausstellung über die Jahre 1918 bis 1945 und am Gerichtsplatz das Relief mit Mussolini, über das heute ein Satz von Hannah Arendt läuft.

In den breiten Straßen rund um den Siegesplatz ist Bozen sehr italienisch, mit Bars, Pizzerien und dem Wochenmarkt am Samstag.`},
{k:"gries", n:"Gries", c:"#4FA36B", s:"Grieser Platz, Kloster Muri-Gries, Pacher-Altar, Guntschnapromenade", tags:["Ruhiger","Kurort"], top:[18,17,16], ids:[29],
 poly:[[46.4990,11.3240],[46.5110,11.3240],[46.5110,11.3400],[46.5030,11.3370],[46.4990,11.3370]],
 x:`Gries war bis 1925 eine eigene Gemeinde und im 19. Jahrhundert ein berühmter Kurort. Gäste aus ganz Europa kamen wegen des milden Klimas, und aus dieser Zeit stammen Villen, Parks und Hotels.

Heute ist Gries ein ruhiges Wohnviertel. Am Grieser Platz steht das Benediktinerkloster Muri-Gries mit seiner Barockkirche und einer eigenen Kellerei, die für ihren Lagrein bekannt ist. Ein paar Schritte weiter wartet in der Alten Pfarrkirche der Flügelaltar von Michael Pacher.

Von hier steigt die Guntschnapromenade zwischen Palmen und Olivenbäumen den Hang hinauf, mit einem der schönsten Blicke über die Stadt.`},
{k:"ren", n:"Rentsch & St. Magdalena", c:"#E0607E", s:"Weinberge, Oswaldpromenade, Rittner Seilbahn", tags:["Wein","Aussicht"], top:[23,15,19],
 poly:[[46.4975,11.3630],[46.5005,11.3605],[46.5070,11.3580],[46.5090,11.3700],[46.5040,11.3780],[46.4985,11.3760]],
 x:`Östlich der Altstadt steigen die Weinberge an. Rentsch und St. Magdalena sind alte Weindörfer, die heute zur Stadt gehören. Hier wächst der St. Magdalener, und mittendrin steht das kleine Kirchlein, das auf so vielen Postkarten zu sehen ist.

Die Oswaldpromenade führt von St. Anton hinauf an den sonnigen Hang und weiter zu den Weinhöfen, in denen du verkosten kannst. Am Fuß des Hügels liegt die Talstation der Rittner Seilbahn, mit der du in zwölf Minuten auf über 1200 Meter Höhe schwebst.

Im Herbst, zur Zeit der Weinlese und des Törggelen, ist dieses Viertel besonders schön.`},
{k:"nord", n:"Runkelstein & Jenesien", c:"#C9A227", s:"Bilderburg Runkelstein, Seilbahn Jenesien", tags:["Halber Tag","Burg und Berg"], top:[14,26], ids:[30], far:1,
 poly:[[46.5120,11.3495],[46.5200,11.3495],[46.5200,11.3640],[46.5120,11.3640]],
 x:`Im Norden, wo die Talfer aus dem Sarntal kommt, liegt Schloss Runkelstein auf seinem Felsen. Über die Wassermauerpromenade bist du in etwa vierzig Minuten zu Fuß dort, werktags fährt auch ein Bus.

Die Burg ist berühmt für ihre Fresken aus der Zeit um 1400, mit Rittern, Liebespaaren und der Geschichte von Tristan und Isolde. Nicht weit davon fährt die Seilbahn hinauf nach Jenesien, auf ein Hochplateau mit Lärchenwiesen und Haflingerpferden.

Plane für Burg und Seilbahn zusammen einen halben Tag ein.`}
];

// Kuratierte Tipps (Pause machen / Entdecken), plus Bar- und Wein-Viertel
BZ.food = [
  {chk:"12/2026", n:"Aperitivo rund um Obstplatz und Silbergasse", area:1, lat:46.49950, lon:11.35330, kinds:["bar"], s:"Am späten Nachmittag treffen sich die Bozner rund um den Obstplatz, in der Silbergasse und der Dr.-Streiter-Gasse zum Aperitivo: ein Glas Wein oder ein Spritz, oft im Stehen. Einfach durchschlendern."},
  {chk:"12/2026", n:"Weinhöfe in St. Magdalena", area:1, lat:46.50223, lon:11.37218, kinds:["bar"], s:"In den Weinbergen über der Stadt bieten Winzer Verkostungen von St. Magdalener und Lagrein an, meist nach Anmeldung. Im Herbst Törggelen."},
  {chk:"12/2026", n:"Fischbänke", lat:46.49985, lon:11.35370, kinds:["bar"], s:"Auf den alten Marmorbänken des früheren Fischmarkts in der Dr.-Streiter-Gasse wird heute Wein ausgeschenkt. Kleine Freiluftbar mit Kultstatus, im Winter oft zu."},
  {chk:"12/2026", n:"Enovit", lat:46.50019, lon:11.35376, kinds:["bar"], s:"Kleine Weinbar in der Dr.-Streiter-Gasse mit vielen Südtiroler Weinen im offenen Ausschank. Beliebt zum Aperitivo."},
  {chk:"12/2026", n:"Enoteca Il Bacaro", lat:46.49910, lon:11.35320, kinds:["bar"], s:"Winzige, gemütliche Weinbar versteckt in einem Innenhof der Silbergasse. Gute Weine und kleine Häppchen."},
  {chk:"12/2026", n:"Laurin Bar", lat:46.49797, lon:11.35693, kinds:["bar"], s:"Die Bar im Parkhotel Laurin mit Jugendstil-Fresken. Elegant, mit sehr guten Drinks und Blick in den Park."},
  {chk:"12/2026", n:"Walther's", lat:46.49826, lon:11.35522, kinds:["bar","cafe"], s:"Café-Bar direkt am Waltherplatz. Tagsüber Kaffee mit Blick auf den Dom, abends Treffpunkt zum Spritz."},
  {chk:"12/2026", n:"Alma9", lat:46.49768, lon:11.36646, kinds:["lokal"], s:"Bistro mit Garten im Bozner Boden, nach Slow-Food-Grundsätzen: Gemüse, Kräuter und Blüten vom eigenen Hof in Villnöss, Südtiroler Produkte mit israelischen Aromen, viel Vegetarisches. Hauptgerichte etwa 20 bis 30 €. Mittags meist Mo bis Fr, abends Mi bis Sa, Sonntag zu. Nicht offiziell bei Slow Food gelistet."},
  {chk:"12/2026", n:"Konditorei Monika", lat:46.49835, lon:11.35247, kinds:["cafe","sweet"], s:"Traditionskonditorei in der Goethestraße, gleich beim Obstplatz. Torten, Strudel und Krapfen."},
  {chk:"12/2026", n:"Officina del Gelo Avalon", lat:46.50163, lon:11.34088, kinds:["eis"], s:"Eisdiele in der Freiheitsstraße in der Neustadt, bekannt für Eis aus regionalen und biologischen Zutaten. Auch Gambero Rosso empfiehlt sie."}
];

// Restaurantführer: siehe bz-3-fuehrer.js (Liste aus dem Thread „Fundierte Restaurant-Empfehlungen einbinden“)

// Termine (Format wie GT.events). Christkindlmarkt laut Verkehrsamt Bozen und dolomiti.it, Stand Dez. 2026.
BZ.events = [
  {n:"Bozner Christkindlmarkt", pid:1, w:{from:"2026-11-26", to:"2026-12-24"}, t:"10:00-19:00", s:"Hütten mit Handwerk auf dem Waltherplatz und in den Gassen bis zum Dom, Essensstände bis 22 oder 23 Uhr. Am 24.12. nur bis 16 Uhr.", ok:true},
  {n:"Bozner Christkindlmarkt", pid:1, w:{from:"2026-12-26", to:"2027-01-06"}, t:"10:00-19:00", s:"Nach Weihnachten geht der Markt weiter, Essensstände meist bis 21 Uhr. Am 31.12. nur bis 18 Uhr, am 25.12. geschlossen.", ok:true},
  {n:"Solidaritätsmarkt am Kornplatz", lat:46.49917, lon:11.35514, place:"Kornplatz", w:{from:"2026-11-26", to:"2026-12-23"}, t:"10:00-19:00", s:"Kleiner Markt von Vereinen und Hilfsorganisationen gleich hinter den Lauben.", ok:true}
];

// Linien-Skyline: Runkelstein, Laubenhäuser, Walther-Denkmal, Dom mit durchbrochenem Turm, Siegesdenkmal, Weinberg mit St. Magdalena, Rosengarten, Rittner Seilbahn
SKY.bz = { name:"Bozen", c:["#9FD8A0","#FFD58A","#FF8FA3"], d:
  "M0 150 L0 120 L8 112 L12 114 L18 106 L18 84 L22 84 L22 80 L25 80 L25 84 L28 84 L28 80 L31 80 L31 84 L34 84 L34 100 L40 100 L40 92 L44 92 L44 100 L48 100 L52 108 L56 116 L60 116 " +
  "L60 98 L70 88 L80 98 L80 102 L90 92 L100 102 L100 96 L110 86 L120 96 L120 116 " +
  "L124 116 L124 106 L136 106 L136 116 " +
  "L142 116 L142 92 L162 78 L182 92 L182 60 L184 60 L184 50 L186 50 L189 22 L192 50 L194 50 L194 60 L196 60 L196 116 " +
  "L202 116 L202 80 L198 80 L198 74 L268 74 L268 80 L264 80 L264 116 " +
  "L276 116 L276 120 L296 120 L296 116 " +
  "L300 116 L300 104 Q320 92 340 84 L346 84 L346 72 L349 62 L352 72 L352 84 L360 84 Q380 80 400 70 L400 150",
  x:"M64 116 L64 108 Q68 102 72 108 L72 116 M84 116 L84 108 Q88 102 92 108 L92 116 M104 116 L104 108 Q108 102 112 108 L112 116 " +
    "M130 106 L130 97 M128 95 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 M150 88 L162 82 L174 88 M186 56 L192 56 M187 44 L191 44 M189 22 L189 15 " +
    "M214 116 L214 98 Q233 84 252 98 L252 116 M208 80 L208 116 M258 80 L258 116 M206 78 L262 78 " +
    "M306 110 L330 100 M310 118 L338 106 M318 124 L346 112 " +
    "M350 66 L358 40 L363 50 L370 22 L376 40 L382 16 L388 36 L394 28 L400 42 " +
    "M270 76 L326 58 M293 67 L293 74 L303 74 L303 67 Z M298 67 L298 65" };

PREPARED.push({wp: "Bolzano", c: () => BZ, img: "linear-gradient(135deg,#2E5E4E,#4F8F6B 55%,#E58F9A)", tag: "Südtirol, Italien", info: () => `${BZ.pois.length} Orte · Führungen zum Anhören · Geheimtipps`});

/* ---------- Bozen: Führer-Tipps (Format quelle/guides.js) ---------- */
// Führer-Tipps für Bozen (Stand 06.12.2026, recherchiert von Claude). Schema: city.guides aus quelle/guides.js (PR #6).
// Koordinaten aus OpenStreetMap (Nominatim, Workflow „Orte prüfen“). Il Corso und Walter & Michi ohne Koordinaten: nur Abgleich per Name.
// Slow Food: Osterie d'Italia 2026 führt keine Chiocciola in der Stadt Bozen; die nächsten (z. B. Alter Fausthof, Völs am Schlern) liegen außerhalb.
// Gambero Rosso: Empfehlungen aus dem Artikel „Dove mangiare a Bolzano“ (20.02.2024), keine Wertung aus dem Jahresführer.
const GR_BZ = "https://www.gamberorosso.it/ristoranti/dove-mangiare-a-bolzano-migliori-ristoranti-trattorie-e-pause-gourmet/";
// Slow Food: Liste der Slow-Food-Gastbetriebe von Südtirol Marketing (suedtirol.info), Stand Dez. 2026; in Bozen-Stadt nur Gasthof Kohlern, dazu Geyrerhof am Ritten.
const SF_ST = "https://www.suedtirol.info/de/de/erlebnisse-und-events/plp-erlebnisse/o/slow-food-restaurants";
const MI_BZ = slug => "https://guide.michelin.com/us/en/trentino-alto-adige/bolzano/restaurant/" + slug;
BZ.guides = [
  {n:"Gasthof Kohlern", lat:46.47620, lon:11.36923, al:["Kohlern"], a:"Kohlern 11 (Bergstation Kohlerer Bahn)", kinds:["lokal"],
   s:"Traditionsgasthof oben in Kohlern, mit der Kohlerer Bahn in wenigen Minuten aus der Stadt. Regionale Küche mit Zutaten aus der Umgebung.",
   g:[{s:"sf", l:"Slow-Food-Lokal", y:"2026", u:SF_ST}]},
  {n:"Geyrerhof", lat:46.53450, lon:11.40917, al:["Hotel Naturidylle Geyrerhof","Naturidylle Geyrerhof"], a:"Geirerweg, Oberbozen (Ritten)", kinds:["lokal"],
   s:"Gasthof in Oberbozen am Ritten, ein Ausflug mit der Rittner Seilbahn. Südtiroler Küche nach Slow-Food-Grundsätzen.",
   g:[{s:"sf", l:"Slow-Food-Lokal", y:"2026", u:SF_ST}]},
  {n:"Vögele", lat:46.49903, lon:11.3525, al:["Wirtshaus Vögele","Gasthaus Vögele"], a:"Goethestraße 3", kinds:["lokal"],
   s:"Holzgetäfeltes Traditionswirtshaus nahe dem Obstplatz, Südtiroler Hausmannskost mit Knödeln und Strudel.",
   g:[{s:"mich", l:"Bib Gourmand", y:"2026", u:MI_BZ("vogele")},
      {s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ},
      {s:"fal", l:"88 Punkte", y:"2027", u:"https://www.falstaff.com/en/restaurants/voegele-bozen"}]},
  {n:"Löwengrube", lat:46.50035, lon:11.36062, al:["Loewengrube"], a:"Zollstange 3 / Piazza della Dogana 3", kinds:["fein","lokal"],
   s:"Moderne italienische Küche in der Altstadt, mittlere Preise.",
   g:[{s:"mich", l:"Empfehlung", y:"2027", u:MI_BZ("loewengrube")}]},
  {n:"Zur Kaiserkron", lat:46.49835, lon:11.3535, al:["Kaiserkron"], a:"Musterplatz 1 / Piazza della Mostra 1", kinds:["fein"],
   s:"Gehobene Mittelmeerküche im Palais Pock, mit großem Weinkeller.",
   g:[{s:"mich", l:"Empfehlung", y:"2026", u:MI_BZ("zur-kaiserkron")},
      {s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Laurin", lat:46.49797, lon:11.35693, al:["ConTanima","Parkhotel Laurin","Restaurant Laurin"], a:"Laurinstraße 4 (Parkhotel Laurin)", kinds:["fein"],
   s:"Restaurant im Parkhotel Laurin; im Glashaus im Garten das ConTanima mit Zutaten aus der Region.",
   g:[{s:"mich", l:"Empfehlung", y:"2026", u:MI_BZ("laurin")},
      {s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Marechiaro", lat:46.49398, lon:11.34154, a:"Bozen", kinds:["fein"],
   s:"Fisch und Meeresfrüchte, gehobene Preise.",
   g:[{s:"mich", l:"Empfehlung", y:"2026", u:MI_BZ("marechiaro")}]},
  {n:"Gries 13", lat:46.50331, lon:11.33406, a:"Gries, Bozen", kinds:["lokal"],
   s:"Neu im Michelin: italienische Küche im Stadtteil Gries.",
   g:[{s:"mich", l:"Empfehlung", y:"2026", u:MI_BZ("gries-13")}]},
  {n:"Weißes Rössl", lat:46.50092, lon:11.3568, al:["Cavallino Bianco","Weisses Rössl"], a:"Bindergasse 6", kinds:["lokal"],
   s:"Familiengeführtes Gasthaus mit Südtiroler Klassikern wie Speckknödeln und Tafelspitz, faire Preise.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Gasthaus Fink", lat:46.4985, lon:11.35291, al:["Fink"], a:"Mustergasse 9", kinds:["lokal"],
   s:"Einfache traditionelle Küche in einem historischen Haus der Fußgängerzone, abends auch Pizza.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Batzen Häusl", lat:46.50136, lon:11.35744, al:["Batzenhäusl"], a:"Andreas-Hofer-Straße 30", kinds:["bar","lokal"],
   s:"Brauhaus mit eigenem Bier, durchgehend Suppen, Pasta und Batzen-Fleck.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Il Corso", al:["Pizzeria Il Corso"], a:"Siegesplatz 44", kinds:["lokal"],
   s:"Neapolitanische Pizza mit langer Teigführung, gute Desserts.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Walter & Michi", al:["Walter & Michi Würstelstand","Würstelstand Walter & Michi"], a:"Goethestraße 7", kinds:["street"],
   s:"Würstelstand, bekannt für Currywurst.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Franziskaner Bäckerei", lat:46.5005, lon:11.35366, al:["Franziskanerbäckerei","Panificio Franziskaner"], a:"Franziskanergasse 3", kinds:["sweet","snack"],
   s:"Bäckerei mit herzhaftem Gebäck, Krapfen und Kuchen.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]}
];

/* ---------- Bozen: Umgebung (Tab „Umgebung“, Format quelle/umgebung.js) ----------
   Stand 06.12.2026, recherchiert von Claude mit dem festen Quellen-Mix (Südtirol Marketing suedtirol.info, Tourismusvereine,
   Betreiber der Bahnen und Gärten, Wikipedia). Fahrzeiten sind ca.-Werte ab Waltherplatz, die Knöpfe öffnen Google Maps live.
   Weinführer: Gambero Rosso Vini d'Italia 2027 und 2026 (Tre Bicchieri, Liste 2027 über gourmetsuedtirol.com), Falstaff Weinguide Italien 2026, Vinum Weinguide 2026, Henris 2026,
   Doctor Wine 2026, Bibenda 2026. Koordinaten aus OpenStreetMap (Workflow „Orte prüfen“, check-bz-umg*.json). Sammelquelle: Konsortium Südtirol Wein (suedtirolwein.com). Feinschmecker bewertet keine Südtiroler Weingüter. */
const RG_SW = "https://www.suedtirolwein.com/images/internationale-weinfuhrer/2025-2026/";
const RGU = {
  gr: "https://www.gamberorossointernational.com/?p=546546",
  gr27: "https://www.gourmetsuedtirol.com/vini-d-italia-tre-bicchieri-suedtirol-gambero-rosso-2027/",
  fal: RG_SW + "de_auszeichnungen-weinfuhrer-int._falstaff-2025.pdf",
  vin: RG_SW + "de_auszeichnungen-weinfuhrer-int._vinum-weinguide-2026.pdf",
  hen: RG_SW + "de_auszeichnungen-weinfuhrer-int._henris-2026.pdf",
  henp: "https://www.hogapage.de/nachrichten/beverage/wein-sekt/henris-weinguide-2026-s%C3%BCdtirols-beste-weine-und-pers%C3%B6nlichkeiten-ausgezeichnet/",
  all: RG_SW + "de_auszeichnungen-_national-_und_international.pdf"
};
const RGS = {
  st: ["Südtirol Marketing", "https://www.suedtirol.info/de/"],
  xmas: ["Original Südtiroler Christkindlmärkte", "https://www.suedtirol.info/de/de/jahreszeiten/winter/weihnachten-und-weihnachtsmaerkte/original-suedtiroler-christkindlmaerkte"],
  guest: ["Südtirol Guest Pass", "https://guestpass.suedtirol.info/de"]
};
const rgW = n => ["Öffnungszeiten (Google)", "https://www.google.com/search?q=" + encodeURIComponent(n + " Öffnungszeiten Verkostung")];
const RG_VISIT = "Vinothek mit Weinverkauf und Verkostung, meist Montag bis Samstag. Führungen durch den Keller meist nur nach Anmeldung. Öffnungszeiten ändern sich im Winter, darum vorher kurz prüfen.";
const RG_DRIVE = "Wenn du Wein verkostest, fahr nicht selbst. Mit Bus und Bahn oder einem Taxi bist du entspannter unterwegs.";

BZ.around = { max: 90, trips: [
/* ---- Ausflüge ---- */
{k:"ritten", n:"Ritten & Erdpyramiden", c:["bahn","alm","natur"], lat:46.54039, lon:11.45703, km:15, d:2, q:"Klobenstein, Ritten",
 pt:{min:45, how:[["🚶","Vom Waltherplatz ca. 10 Min. zur Talstation der Rittner Seilbahn (Rittner Straße)"],["🚡","Rittner Seilbahn bis Oberbozen, 12 Min., fährt alle paar Minuten"],["🚋","Rittner Bahn bis Klobenstein, ca. 18 Min."],["🚶","Zu den Erdpyramiden bei Lengmoos ca. 30 bis 45 Min."]]},
 car:{min:30, park:"Parkplätze in Klobenstein und Oberbozen"},
 sn:"Seilbahn und Rittner Bahn fahren das ganze Jahr. Im Winter können die Wege vereist sein, gutes Schuhwerk mitnehmen.",
 x:`Der Ritten ist das sonnige Hochplateau über Bozen. Mit der Seilbahn schwebst du in zwölf Minuten hinauf nach Oberbozen, dort wartet die kleine Rittner Bahn, die seit 1907 über Wiesen und durch Lärchenwälder nach Klobenstein zuckelt. Unterwegs siehst du die Dolomiten, vom Schlern bis zum Rosengarten. Unterhalb von Lengmoos stehen die Erdpyramiden: schlanke Säulen aus Lehm, auf denen oben ein Stein balanciert.`,
 l:`Der Ritten ist Bozens Sommerfrische. Schon vor über dreihundert Jahren flohen die reichen Bozner Kaufleute im Sommer vor der Hitze im Talkessel hier herauf. In Oberbozen und Klobenstein bauten sie ihre Sommerhäuser, viele davon stehen noch heute zwischen den Wiesen.

Die Rittner Seilbahn bringt dich in zwölf Minuten von der Stadt nach Oberbozen. Die heutige Bahn ist von 2009, die Kabinen fahren im Takt von wenigen Minuten. Oben steigst du in die Rittner Bahn um, eine Schmalspurbahn, die seit 1907 fährt. Früher fuhr sie als Zahnradbahn bis hinunter nach Bozen, heute bleibt sie auf dem Hochplateau.

Zwischen Oberbozen und Klobenstein kannst du auch zu Fuß gehen, auf der Freud-Promenade. Sie ist nach Sigmund Freud benannt, der 1911 in Klobenstein Urlaub machte und von der Gegend begeistert war. Der Weg ist fast eben und bietet den ganzen Weg über Blick auf die Dolomiten.

Die Erdpyramiden im Finsterbachgraben unterhalb von Lengmoos sind das bekannteste Naturwunder am Ritten. Sie entstanden aus dem lehmigen Material, das die Gletscher der Eiszeit hier liegen ließen. Regen wäscht den Lehm aus, nur dort, wo ein Stein ihn wie ein Hut schützt, bleibt eine Säule stehen. Fällt der Stein herunter, wird auch die Säule bald kleiner.

Wer höher hinaus will, fährt von Pemmern mit der Kabinenbahn Richtung Rittner Horn. Von oben reicht der Blick an klaren Tagen über die halben Dolomiten. Zum Abschluss lohnt eine Einkehr in einem der Gasthöfe am Ritten, im Herbst vor allem zum Törggelen.`,
 vor:["Freud-Promenade zwischen Oberbozen und Klobenstein, fast eben","Erdpyramiden bei Lengmoos","Rittner Horn mit Kabinenbahn ab Pemmern (Winter: Skigebiet)","Einkehr: Geyrerhof in Oberbozen (Slow-Food-Lokal, siehe Pause machen)"],
 src:[["Rittner Seilbahn und Bahn","https://www.ritten.com/de/"],["Wikipedia: Rittner Bahn","https://de.wikipedia.org/wiki/Rittner_Bahn"],["Wikipedia: Erdpyramiden","https://de.wikipedia.org/wiki/Erdpyramiden_(Ritten)"],RGS.st]},

{k:"jenesien", n:"Jenesien & Salten", c:["bahn","alm"], lat:46.53503, lon:11.33138, km:10, d:2, q:"Jenesien",
 pt:{min:35, how:[["🚶","Ca. 20 Min. zu Fuß (oder Stadtbus) zur Talstation der Seilbahn Jenesien im Norden der Stadt, Richtung Runkelstein"],["🚡","Seilbahn nach Jenesien, wenige Minuten"],["🚶","Vom Dorf auf den Salten: ca. 1 bis 1,5 Std. Wanderung"]]},
 car:{min:25, park:"Parkplätze in Jenesien"},
 x:`Hoch über Bozen liegt Jenesien, das Tor zum Tschögglberg. Mit der Seilbahn bist du in wenigen Minuten oben. Von dort wanderst du auf den Salten, ein weites Hochplateau mit lichten Lärchenwiesen. Hier grasen oft Haflinger-Pferde, und der Blick reicht vom Rosengarten bis zum Ortler. Im Winter ist es ein schönes Gebiet für Winterwanderungen.`,
 vor:["Lärchenwiesen am Salten","Haflinger auf den Weiden","Gasthöfe am Weg, viele mit Südtiroler Küche"],
 src:[["Wikipedia: Jenesien","https://de.wikipedia.org/wiki/Jenesien"],["Wikipedia: Salten","https://de.wikipedia.org/wiki/Salten"],RGS.st]},

{k:"seiseralm", n:"Seiser Alm", c:["alm","bahn"], lat:46.54027, lon:11.61791, km:30, d:3, q:"Seiser Alm Bahn Bergstation Compatsch",
 pt:{min:75, how:[["🚌","Bus von Bozen nach Seis am Schlern, ca. 45 bis 50 Min."],["🚡","Seiser Alm Bahn von Seis nach Compatsch, ca. 15 Min."],["🚶","Oben Wanderwege, Winterwege oder Loipen in alle Richtungen"]]},
 car:{min:50, park:"Parkhaus an der Talstation in Seis. Die Straße auf die Alm ist tagsüber für Autos gesperrt, nimm die Seilbahn."},
 sn:"Die Seiser Alm Bahn macht im Frühjahr und Spätherbst einige Wochen Pause. Im Winter ist die Alm ein Ski- und Langlaufgebiet, Winterwandern geht auch.",
 x:`Die Seiser Alm gilt als größte Hochalm Europas. Unter dem Schlern und dem Langkofel breiten sich sanfte Wiesen aus, mit Heustadeln, Almhütten und einem Blick, der kaum schöner sein könnte. Mit der Seiser Alm Bahn schwebst du von Seis hinauf. Oben kannst du stundenlang wandern, ohne viele Höhenmeter zu machen. Im Winter wird die Alm zum Ski- und Langlaufgebiet.`,
 l:`Die Seiser Alm liegt auf rund 1.700 bis 2.300 Metern und bedeckt etwa 56 Quadratkilometer. Damit gilt sie als größte Hochalm Europas. Im Süden ragt der Schlern auf, das Wahrzeichen Südtirols, im Osten die zackigen Gipfel von Langkofel und Plattkofel.

Damit die Alm ruhig bleibt, ist die Straße hinauf tagsüber für Autos gesperrt. Seit 2003 bringt dich die Seiser Alm Bahn von Seis in etwa einer Viertelstunde nach Compatsch. Von dort führen breite Wege über die Wiesen, im Sommer auch mit Almbussen zu den Ausgangspunkten der Wanderungen.

Im Frühsommer blühen hier unzählige Blumen. Im Hochsommer sind die Wiesen gemäht, und die Heustadel stehen voll. Im Herbst färben sich die Lärchen golden, und im Winter liegt die Alm unter einer dicken Schneedecke. Dann ziehen Langläufer ihre Spuren, und die Skifahrer kommen über die Pisten bis nach Gröden.

Rund um die Alm stehen viele Hütten. Hier gibt es Kaiserschmarrn, Knödel und Speck, und auf den Sonnenterrassen sitzt du mit Blick auf die Berge. Der Schlern selbst ist Teil des Naturparks Schlern-Rosengarten. Der Sage nach tanzten auf seinem Plateau einst die Hexen.

Plane für die Seiser Alm einen ganzen Tag ein, und schau vor der Fahrt auf das Wetter. Bei Nebel siehst du von den Bergen leider wenig.`,
 vor:["Wanderung Compatsch – Saltria, fast eben","Hütten mit Sonnenterrasse","Blick auf Schlern, Langkofel und Plattkofel","Winter: Skigebiet und Loipen"],
 src:[["Seiser Alm (Tourismus)","https://www.seiseralm.it/de/"],["Wikipedia: Seiser Alm","https://de.wikipedia.org/wiki/Seiser_Alm"],RGS.st]},

{k:"karersee", n:"Karersee & Rosengarten", c:["see","natur","alm"], lat:46.41053, lon:11.57577, km:25, d:2, q:"Karersee",
 pt:{min:65, how:[["🚌","Bus von Bozen durch das Eggental Richtung Karerpass, ca. 1 Std., Haltestelle Karersee"],["🚶","Rundweg um den See, ca. 15 bis 20 Min."]]},
 car:{min:40, park:"Parkplatz an der Straße gegenüber dem See, Unterführung zum Ufer (gebührenpflichtig)"},
 sn:"Im Winter ist der See meist zugefroren und verschneit. Der Blick auf den Latemar bleibt schön.",
 x:`Der Karersee ist der berühmteste Bergsee Südtirols. Sein Wasser schimmert grün und blau, und darin spiegeln sich die Zacken des Latemar. Der Sage nach lebte hier eine Nixe, und ein Hexenmeister wollte sie mit einem Regenbogen fangen. Als sie ihn durchschaute, zerschlug er den Regenbogen, und die Farben fielen in den See. Ein kurzer Rundweg führt ums Ufer.`,
 l:`Der Karersee liegt auf gut 1.500 Metern im Wald unter dem Latemar. Er ist klein, aber seine Farben machen ihn zu einem der meistfotografierten Orte der Dolomiten. Je nach Licht und Jahreszeit schimmert er smaragdgrün, türkis oder tiefblau. Ladinisch heißt er Lec de Ergobando, der Regenbogensee.

Dazu gehört eine Sage. In dem See lebte eine schöne Nixe. Ein Hexenmeister vom Latemar verliebte sich in sie und wollte sie fangen. Eine Hexe riet ihm, sich als Juwelenhändler zu verkleiden und einen Regenbogen über den See zu spannen. Doch er vergaß die Verkleidung, die Nixe erkannte ihn und tauchte unter. Voller Wut riss er den Regenbogen herunter und warf ihn in den See. Seitdem leuchtet das Wasser in allen Farben.

Gespeist wird der See von unterirdischen Quellen. Darum schwankt sein Wasserstand: Im Frühsommer, wenn der Schnee schmilzt, ist er am vollsten. Baden ist nicht erlaubt, das Ufer ist geschützt.

Ein Weg führt in etwa einer Viertelstunde um den See. Wer mehr Zeit hat, fährt weiter zum Karerpass oder mit dem Sessellift unter die Wände des Rosengartens. Auf dem Rückweg lohnt ein Halt in Welschnofen. Von dort fährt eine Kabinenbahn hinauf zum Rosengarten, an dessen Felsen sich die Sage von König Laurin knüpft. Abends, wenn die Wände rot aufglühen, nennt man das Alpenglühen.`,
 vor:["Rundweg um den See","Blick auf den Latemar","Welschnofen und der Rosengarten auf dem Weg"],
 src:[["Wikipedia: Karersee","https://de.wikipedia.org/wiki/Karersee"],["Eggental Tourismus","https://www.eggental.com/de/"],RGS.st]},

{k:"kalterersee", n:"Kalterer See & Kaltern", c:["see","wein","dorf"], lat:46.37873, lon:11.26413, km:18, d:2, q:"Kalterer See",
 pt:{min:50, how:[["🚌","Bus von Bozen (Bahnhof) nach Kaltern, ca. 35 Min."],["🚌","Weiter mit dem Bus zum See, ca. 10 Min., oder ca. 45 Min. zu Fuß durch die Weinberge"]]},
 car:{min:25, park:"Parkplätze am See, im Sommer früh kommen"},
 sn:"Badesaison etwa Mai bis September. Im Winter ist es am See still, schön für einen Spaziergang.",
 x:`Der Kalterer See ist der größte natürliche Badesee Südtirols und gilt als einer der wärmsten Badeseen der Alpen. Rundherum wachsen Reben, und oberhalb liegt Kaltern, das größte Weindorf Südtirols. Im Sommer badest du im See, im Herbst wanderst du durch goldene Weinberge, und im Dorf probierst du den Kalterersee, einen leichten Rotwein aus der Vernatsch-Traube.`,
 l:`Der Kalterer See liegt in einer Senke südlich von Kaltern, umgeben von Weinbergen. Er ist nur wenige Meter tief und erwärmt sich darum im Sommer schnell. Im Juli und August hat das Wasser oft über 25 Grad. Am Südufer liegt ein Schilfgürtel, ein Schutzgebiet für Vögel.

Oberhalb des Sees liegt Kaltern an der Weinstraße. Hier wachsen auf vielen Hektar Reben, so viele wie in kaum einem anderen Ort Südtirols. Das Dorf ist bekannt für den Kalterersee, einen leichten, fruchtigen Rotwein aus der Vernatsch-Traube, der früher in großen Mengen nach Österreich und in die Schweiz ging. Heute setzen die Winzer auf Qualität: Mehrere Kellereien aus Kaltern stehen unter den Weingütern in diesem Tab.

Im Ortskern stehen Ansitze im Überetscher Stil, mit Erkern und Torbögen. Das Südtiroler Weinmuseum erzählt, wie hier früher Wein gemacht wurde. Am Marktplatz sitzt du in Cafés, und abends gibt es Wein in den Vinotheken.

Vom Dorf führt ein Weg in etwa 45 Minuten durch die Weinberge hinunter zum See. Wer höher hinaus will, fährt mit der Mendelbahn auf den Mendelpass. Und im Herbst, zur Weinlese, duftet die ganze Gegend nach Most.`,
 vor:["Strandbäder am Ost- und Westufer (Sommer)","Weinwanderweg Kaltern – See","Südtiroler Weinmuseum in Kaltern","Weingüter: Kellerei Kaltern, Manincor, Castel Sallegg"],
 src:[["Wikipedia: Kalterer See","https://de.wikipedia.org/wiki/Kalterer_See"],["Wikipedia: Kaltern","https://de.wikipedia.org/wiki/Kaltern_an_der_Weinstra%C3%9Fe"],RGS.st]},

{k:"mendel", n:"Mendelbahn & Mendelpass", c:["bahn"], lat:46.40757, lon:11.2341, km:17, d:2, q:"Mendelbahn Talstation St. Anton Kaltern",
 m:[1,2,3,4,5,6,7,8,9,10,12],
 pt:{min:55, how:[["🚌","Bus von Bozen Richtung Kaltern bis St. Anton (Talstation Mendelbahn), ca. 40 Min."],["🚞","Mendelbahn auf den Mendelpass, ca. 12 Min."]]},
 car:{min:25, park:"Parkplatz an der Talstation in St. Anton"},
 sn:"Winterbetrieb 13.12.2026 bis 14.03.2027, täglich ca. 8:30 bis 17:45 Uhr. Im November und Anfang Dezember Pause mit Ersatzbus.",
 x:`Die Mendelbahn ist eine der steilsten Standseilbahnen Europas. Seit 1903 fährt sie von St. Anton bei Kaltern auf den Mendelpass, über 850 Höhenmeter mit bis zu 64 Prozent Steigung. Die Fahrt dauert zwölf Minuten, und unter dir liegen das Etschtal, der Kalterer See und die Weinberge. Oben auf 1.363 Metern gibt es Spazierwege und Aussichtspunkte.`,
 vor:["Aussicht über das Überetsch","Spaziergänge am Mendelpass","Penegal mit Aussichtsturm (Auto/Bus)"],
 src:[["Südtiroler Land: Mendelbahn","https://www.suedtirolerland.it/de/highlights/sehenswuerdigkeiten/mendelbahn/"],["Wikipedia: Mendelbahn","https://de.wikipedia.org/wiki/Mendelbahn"]]},

{k:"montiggl", n:"Montiggler Seen", c:["see","alm"], lat:46.4231, lon:11.2899, km:15, d:1, q:"Großer Montiggler See",
 pt:{min:45, how:[["🚌","Bus von Bozen nach Eppan, dann Bus nach Montiggl, zusammen ca. 45 Min."]]},
 car:{min:25, park:"Parkplätze an den Seen (gebührenpflichtig)"},
 x:`Im Montiggler Wald bei Eppan liegen zwei Seen: der Große und der Kleine Montiggler See. Im Sommer sind sie beliebte Badeseen, mit Liegewiesen und Bad am großen See. Rundherum führen schattige Waldwege, ideal für einen ruhigen Spaziergang. Im Winter friert der große See in kalten Jahren zu, dann wird darauf Schlittschuh gelaufen.`,
 vor:["Rundweg um den Großen See, ca. 1 Std.","Strandbad am Großen See (Sommer)","Kleiner Montiggler See im Wald"],
 src:[["Wikipedia: Montiggler Seen","https://de.wikipedia.org/wiki/Montiggler_Seen"],["Eppan Tourismus","https://www.eppan.com/de/"]]},

{k:"hocheppan", n:"Burgen von Eppan (Hocheppan)", c:["burg","alm"], lat:46.49255, lon:11.24233, km:14, d:2, q:"Hocheppan",
 m:[4,5,6,7,8,9,10],
 pt:{min:70, how:[["🚌","Bus von Bozen nach Eppan / St. Pauls, ca. 30 Min."],["🚶","Aufstieg durch Wald und Weinberge nach Hocheppan, ca. 40 Min."]]},
 car:{min:25, park:"Parkplatz unterhalb der Burg, dann ca. 20 Min. zu Fuß"},
 sn:"Burg und Burgschenke etwa von Ostern bis Anfang November geöffnet.",
 x:`Über dem Eppaner Weinland stehen gleich drei Burgen: Hocheppan, Boymont und Korb, das Burgendreieck. Hocheppan ist die bekannteste. In ihrer Kapelle siehst du romanische Fresken aus dem 12. Jahrhundert, darunter eine Frau, die Knödel isst. Es ist eine der ältesten Darstellungen von Knödeln überhaupt. Unten in der Burgschenke gibt es dann echte.`,
 vor:["Burgkapelle mit Fresken","Burgendreieck-Wanderung Hocheppan – Boymont – Korb","Burgschenke"],
 src:[["Wikipedia: Hocheppan","https://de.wikipedia.org/wiki/Burg_Hocheppan"],["Eppan Tourismus","https://www.eppan.com/de/"]]},

{k:"tramin", n:"Tramin & Weinstraße", c:["wein","dorf"], lat:46.34151, lon:11.24227, km:25, d:2, q:"Tramin an der Weinstraße",
 pt:{min:55, how:[["🚌","Bus von Bozen über Kaltern nach Tramin, ca. 50 Min. (oder Zug nach Auer, dann Bus)"]]},
 car:{min:30, park:"Parkplätze am Ortsrand"},
 x:`Tramin ist das Dorf des Gewürztraminers. Die duftende Rebsorte trägt seinen Namen, und rund ums Dorf wachsen die Reben bis an die Häuser. Oberhalb liegt das Kirchlein St. Jakob in Kastelaz mit romanischen Fresken voller Fabelwesen. Hier stehen auch mehrere Spitzenweingüter, darunter die Kellerei Tramin mit ihrem markanten grünen Bau.`,
 vor:["St. Jakob in Kastelaz mit Fabelwesen-Fresken","Weinlehrpfad","Weingüter: Kellerei Tramin, Elena Walch, J. Hofstätter"],
 src:[["Wikipedia: Tramin","https://de.wikipedia.org/wiki/Tramin_an_der_Weinstra%C3%9Fe"],["Südtiroler Weinstraße","https://www.weinstrasse.com/de/"],RGS.st]},

{k:"meran", n:"Meran", c:["dorf","feste"], lat:46.67201, lon:11.1606, km:30, d:3, rain:1, q:"Meran Lauben",
 pt:{min:45, how:[["🚶","Ca. 7 Min. zum Bahnhof Bozen"],["🚆","Zug nach Meran, ca. 40 Min., meist zweimal pro Stunde"],["🚶","Vom Bahnhof Meran ca. 10 Min. in die Altstadt"]]},
 car:{min:35, park:"Parkhäuser am Rand der Altstadt, z. B. an der Therme"},
 sn:"Im Dezember: Meraner Weihnacht, Christkindlmarkt an der Passerpromenade, 27.11.2026 bis 06.01.2027.",
 x:`Meran war die Hauptstadt Tirols und wurde im 19. Jahrhundert zum berühmten Kurort. Kaiserin Sisi kam mehrmals hierher. Heute bummelst du durch die Laubengasse, spazierst an der Passer entlang und über die Gilfpromenade mit ihren Palmen hinauf zum Tappeinerweg. Im Dezember steht an der Passerpromenade einer der Original Südtiroler Christkindlmärkte.`,
 l:`Meran liegt dort, wo das Passeiertal ins Etschtal mündet, geschützt von Bergen im Norden. Darum ist das Klima hier mild: An der Promenade wachsen Palmen, Zypressen und Oleander.

Im Mittelalter war Meran die Hauptstadt der Grafschaft Tirol. Die Landesfürsten saßen auf Schloss Tirol oberhalb der Stadt. Im 15. Jahrhundert zog der Hof nach Innsbruck, und Meran wurde stiller. Aus dieser Zeit stammt die Laubengasse, die längste Einkaufsstraße der Stadt, mit ihren niedrigen Bögen.

Im 19. Jahrhundert entdeckten Ärzte das milde Klima. Meran wurde zum Kurort, und reiche Gäste aus ganz Europa kamen zur Traubenkur und zum Spazieren. Kaiserin Elisabeth, genannt Sisi, wohnte 1870 und später mehrmals auf Schloss Trauttmansdorff. Aus dieser Zeit stammen das Kurhaus im Jugendstil und das Stadttheater.

Am schönsten ist ein Spaziergang an der Passer. Die Winterpromenade liegt in der Sonne, die Sommerpromenade auf der anderen Seite im Schatten. Über die Gilfpromenade geht es hinauf zum Tappeinerweg, einem Höhenweg mit Blick über die Stadt.

Zum Abschluss kannst du in die Therme Meran gehen, mitten in der Stadt. Und im Advent duftet es an der Passer nach Glühwein und Zelten, dem Südtiroler Früchtebrot.`,
 vor:["Laubengasse","Kurhaus und Passerpromenade","Gilfpromenade und Tappeinerweg","Therme Meran (eigener Eintrag)","Gärten von Schloss Trauttmansdorff (eigener Eintrag)"],
 src:[["Meran Tourismus","https://www.meran.eu/de/"],["Wikipedia: Meran","https://de.wikipedia.org/wiki/Meran"],RGS.xmas]},

{k:"trauttmansdorff", n:"Gärten von Schloss Trauttmansdorff", c:["natur","burg"], lat:46.65999, lon:11.18596, km:31, d:2, q:"Gärten von Schloss Trauttmansdorff",
 m:[1,4,5,6,7,8,9,10,11,12],
 pt:{min:65, how:[["🚆","Zug nach Meran, ca. 40 Min."],["🚌","Stadtbus vom Bahnhof Meran zu den Gärten, ca. 15 Min."]]},
 car:{min:40, park:"Parkplatz an den Gärten (gebührenpflichtig)"},
 sn:"Gärten etwa April bis Anfang November geöffnet. Vom 19.11.2026 bis 10.01.2027 abends die Lichtershow Lumagica (16:30 bis 21 Uhr).",
 x:`Rund um das Schloss, in dem Kaiserin Sisi ihre Kuren verbrachte, liegen die Gärten von Trauttmansdorff. Auf einem steilen Hang wachsen Pflanzen aus aller Welt, von Kakteen bis zu Reisfeldern, mit Teichen, Aussichtsplattformen und Blick auf Meran. Im Schloss erzählt das Touriseum, wie der Tourismus in die Alpen kam.`,
 vor:["Gartenwelten aus aller Welt","Aussichtsplattform","Touriseum im Schloss","Winter: Lumagica am Abend"],
 src:[["Gärten von Schloss Trauttmansdorff","https://www.trauttmansdorff.it/de/"],["Wikipedia: Schloss Trauttmansdorff","https://de.wikipedia.org/wiki/Schloss_Trauttmansdorff"]]},

{k:"therme", n:"Therme Meran", c:["therme"], lat:46.66892, lon:11.16073, km:30, d:2, rain:1, q:"Therme Meran",
 pt:{min:50, how:[["🚆","Zug nach Meran, ca. 40 Min."],["🚶","Vom Bahnhof ca. 10 Min. zur Therme am Thermenplatz"]]},
 car:{min:35, park:"Tiefgarage an der Therme"},
 x:`Mitten in Meran liegt die Therme, ein gläserner Würfel des Designers Matteo Thun. Innen und außen gibt es mehrere Becken, eine Saunawelt und einen großen Park mit Blick auf die Berge. Ein schöner Plan für einen Regentag oder zum Aufwärmen nach einem Wintertag in der Stadt.`,
 vor:["Innen- und Außenbecken","Saunawelt","Thermenpark"],
 src:[["Therme Meran","https://www.thermemeran.it/de/"],["Wikipedia: Therme Meran","https://de.wikipedia.org/wiki/Therme_Meran"]]},

{k:"brixen", n:"Brixen", c:["dorf","feste"], lat:46.7158, lon:11.65694, km:40, d:2, rain:1, q:"Domplatz Brixen",
 pt:{min:45, how:[["🚶","Ca. 7 Min. zum Bahnhof Bozen"],["🚆","Zug nach Brixen, ca. 30 bis 35 Min."],["🚶","Vom Bahnhof Brixen ca. 10 Min. zum Domplatz"]]},
 car:{min:40, park:"Parkhäuser am Rand der Altstadt"},
 sn:"Im Dezember: Christkindlmarkt auf dem Domplatz, 27.11.2026 bis 06.01.2027.",
 x:`Brixen ist die älteste Stadt Tirols. Über Jahrhunderte regierten hier Fürstbischöfe, und das sieht man: am Dom mit seinem prächtigen Kreuzgang, an der Hofburg und an den Bürgerhäusern in den Lauben. Ein paar Kilometer nördlich liegt das Kloster Neustift mit seiner Stiftskellerei. Im Advent steht auf dem Domplatz ein stimmungsvoller Christkindlmarkt.`,
 l:`Brixen wird im Jahr 901 zum ersten Mal erwähnt. Damals schenkte der König dem Bischof von Säben einen Hof namens Prihsna. Ein knappes Jahrhundert später zogen die Bischöfe von ihrem Felsen bei Klausen hierher, und Brixen wurde für 800 Jahre Bischofsstadt.

Mittelpunkt ist der Domplatz. Der Dom Mariä Aufnahme in den Himmel ist innen barock, mit Fresken des Malers Paul Troger. Gleich daneben liegt der Kreuzgang, für viele der schönste Teil: Seine Bögen sind über und über mit Fresken aus dem 14. und 15. Jahrhundert bemalt, mit biblischen Szenen und einem Elefanten, den der Maler offenbar nur vom Hörensagen kannte.

Hinter dem Dom steht die Hofburg, der frühere Palast der Fürstbischöfe. Heute zeigt sie das Diözesanmuseum, mit einer großen Sammlung von Weihnachtskrippen. Die Lauben in der Altstadt sind schmaler und ruhiger als in Bozen.

Nördlich der Stadt liegt das Augustiner-Chorherrenstift Neustift, gegründet 1142. Hier kehrten früher Pilger auf dem Weg nach Rom ein. Heute ist das Kloster bekannt für seine Bibliothek und für seine Weine. Der Riesling Praepositus aus der Stiftskellerei hat für 2026 drei Gläser von Gambero Rosso bekommen.

Im Advent leuchten auf dem Domplatz die Hütten des Christkindlmarkts, und der Dom wird abends angestrahlt.`,
 vor:["Dom und Kreuzgang mit Fresken","Hofburg mit Diözesanmuseum und Krippen","Lauben und Großer Graben","Kloster Neustift mit Stiftskellerei (Weingut-Eintrag)"],
 src:[["Brixen Tourismus","https://www.brixen.org/de/"],["Wikipedia: Brixen","https://de.wikipedia.org/wiki/Brixen"],RGS.xmas]},

{k:"klausen", n:"Klausen & Kloster Säben", c:["dorf","burg"], lat:46.63992, lon:11.56635, km:30, d:2, rain:1, q:"Klausen Südtirol",
 pt:{min:35, how:[["🚆","Zug von Bozen nach Klausen, ca. 25 Min."],["🚶","Vom Bahnhof in die Altstadt ca. 5 Min., hinauf nach Säben ca. 30 bis 40 Min."]]},
 car:{min:30, park:"Parkplätze am Rand der Altstadt"},
 x:`Klausen ist eines der kleinsten Städtchen Südtirols und eines der malerischsten. Die Gassen sind eng, die Häuser haben Erker und bunte Fassaden. Hoch über dem Ort thront auf einem Felsen das Kloster Säben, einst Sitz der ersten Bischöfe Tirols. Ein steiler, schöner Weg führt hinauf. Albrecht Dürer hat Klausen schon um 1500 auf einem Kupferstich verewigt.`,
 l:`Klausen liegt im engen Eisacktal, dort, wo früher eine Zollsperre den Weg versperrte. Daher kommt der Name: Die Klause war eine Engstelle, an der Reisende auf der Straße über den Brenner Zoll zahlen mussten.

Über dem Ort ragt der Säbener Felsen auf. Hier oben stand schon in der Spätantike eine Kirche, und vom 6. bis ins 10. Jahrhundert war Säben Bischofssitz. Dann zogen die Bischöfe nach Brixen. Seit 1686 leben auf dem Felsen Benediktinerinnen. Das Kloster selbst ist nicht zu besichtigen, die Kirchen am Weg und die Aussicht aber schon.

Der Weg hinauf beginnt in der Altstadt und führt über Treppen und durch Weinberge. Nach einer guten halben Stunde stehst du oben, mit Blick über die Dächer und das ganze Tal.

Im 19. und frühen 20. Jahrhundert kamen viele Maler nach Klausen, angezogen von der Kulisse. Man nannte es darum das Künstlerstädtchen. Schon Albrecht Dürer zeichnete den Ort auf seiner Reise nach Italien. Auf seinem Kupferstich „Das große Glück“ ist Klausen unter einer schwebenden Figur zu sehen.

Im Herbst ist Klausen ein guter Ausgangspunkt zum Törggelen. Rund um den Ort liegen viele Höfe und Buschenschänke, und am Keschtnweg reifen die Kastanien.`,
 vor:["Altstadt mit Erkern und Lauben","Aufstieg zum Kloster Säben","Dürer-Blick","Kellerei Eisacktal am Ortsrand (Weingut-Eintrag)"],
 src:[["Klausen Tourismus","https://www.klausen.it/de/"],["Wikipedia: Klausen","https://de.wikipedia.org/wiki/Klausen_(S%C3%BCdtirol)"],["Wikipedia: Kloster Säben","https://de.wikipedia.org/wiki/Kloster_S%C3%A4ben"]]},

{k:"trostburg", n:"Trostburg", c:["burg"], lat:46.59785, lon:11.53179, km:22, d:1, q:"Trostburg Waidbruck",
 m:[4,5,6,7,8,9,10],
 pt:{min:55, how:[["🚆","Zug von Bozen nach Waidbruck, ca. 20 Min."],["🚶","Aufstieg zur Burg, ca. 30 Min."]]},
 car:{min:25, park:"Parkplätze in Waidbruck, dann ca. 30 Min. zu Fuß"},
 sn:"Besichtigung nur mit Führung, etwa Ostern bis Ende Oktober. Zeiten vorher prüfen.",
 x:`Hoch über Waidbruck, am Eingang zum Grödnertal, steht die Trostburg. Über Jahrhunderte gehörte sie den Herren von Wolkenstein, aus deren Familie der berühmte Liederdichter Oswald von Wolkenstein stammt. Bei der Führung siehst du die gotische Stube, den Rittersaal und ein Museum mit Modellen der Burgen Südtirols.`,
 vor:["Führung durch die Burg","Burgenmodelle Südtirols","Blick ins Eisacktal"],
 src:[["Südtiroler Burgeninstitut","https://www.burgeninstitut.com/"],["Wikipedia: Trostburg","https://de.wikipedia.org/wiki/Trostburg"]]},

{k:"proesels", n:"Schloss Prösels", c:["burg"], lat:46.50551, lon:11.49574, km:20, d:1, q:"Schloss Prösels",
 m:[5,6,7,8,9,10],
 pt:{min:60, how:[["🚌","Bus von Bozen nach Völs am Schlern, ca. 40 Min."],["🚌","Weiter nach Prösels oder ca. 30 Min. zu Fuß"]]},
 car:{min:30, park:"Parkplatz am Schloss"},
 sn:"Führungen etwa Mai bis Oktober. Zeiten vorher prüfen.",
 x:`Schloss Prösels liegt bei Völs am Schlern, mit dem Schlern im Rücken. Um 1500 baute Leonhard von Völs, damals Landeshauptmann von Tirol, die mittelalterliche Burg zu einem Renaissanceschloss aus. Bei der Führung siehst du Waffen und Säle, und du hörst von den Hexenprozessen, die zu seiner Zeit in Völs stattfanden.`,
 vor:["Führung durch das Schloss","Blick auf den Schlern","Völser Weiher in der Nähe"],
 src:[["Schloss Prösels","https://www.schloss-proesels.it/"],["Wikipedia: Schloss Prösels","https://de.wikipedia.org/wiki/Schloss_Pr%C3%B6sels"]]},

{k:"groeden", n:"Gröden (St. Ulrich)", c:["dorf","alm","bahn"], lat:46.57521, lon:11.67214, km:35, d:3, rain:1, q:"St. Ulrich in Gröden",
 pt:{min:70, how:[["🚌","Bus von Bozen nach Gröden, ca. 1 Std. bis St. Ulrich"]]},
 car:{min:45, park:"Parkhäuser in St. Ulrich"},
 x:`Gröden ist eines der ladinischen Täler der Dolomiten. Hier spricht man neben Deutsch und Italienisch Ladinisch, und die Holzschnitzer haben das Tal weltberühmt gemacht. In St. Ulrich siehst du ihre Arbeiten in Werkstätten und im Museum. Von hier fahren Seilbahnen auf die Seiser Alm und Richtung Seceda, im Winter ist Gröden ein großes Skigebiet.`,
 vor:["Fußgängerzone von St. Ulrich mit Schnitzwerkstätten","Museum Gherdëina","Seilbahn auf die Seiser Alm oder Richtung Seceda"],
 src:[["Gröden Tourismus","https://www.valgardena.it/de/"],["Wikipedia: St. Ulrich in Gröden","https://de.wikipedia.org/wiki/St._Ulrich_in_Gr%C3%B6den"]]},

{k:"sterzing", n:"Sterzing", c:["dorf","feste"], lat:46.89884, lon:11.43133, km:65, d:2, rain:1, q:"Zwölferturm Sterzing",
 pt:{min:70, how:[["🚆","Zug von Bozen über Brixen nach Sterzing, ca. 1 Std."],["🚶","Vom Bahnhof ca. 10 Min. in die Altstadt"]]},
 car:{min:50, park:"Parkplätze am Rand der Altstadt"},
 sn:"Im Dezember: Christkindlmarkt rund um den Zwölferturm, 27.11.2026 bis 06.01.2027.",
 x:`Sterzing liegt kurz vor dem Brenner und war im Mittelalter durch Handel und Bergbau reich. Mitten in der Altstadt steht der Zwölferturm, das Wahrzeichen. Die Neustadt dahinter ist eine einzige Prachtstraße mit Erkern, Zinnen und bunten Fassaden. Im Advent ist sie mit ihrem Christkindlmarkt einer der schönsten Weihnachtsorte Südtirols.`,
 vor:["Zwölferturm","Neustadt mit Bürgerhäusern","Christkindlmarkt (Advent)"],
 src:[["Sterzing Tourismus","https://www.sterzing.com/de/"],["Wikipedia: Sterzing","https://de.wikipedia.org/wiki/Sterzing"],RGS.xmas]},

{k:"trient", n:"Trient", c:["dorf"], lat:46.06735, lon:11.12143, km:60, d:3, rain:1, q:"Piazza Duomo Trento",
 pt:{min:55, how:[["🚶","Ca. 7 Min. zum Bahnhof Bozen"],["🚆","Zug nach Trient, ca. 35 bis 50 Min."],["🚶","Vom Bahnhof ca. 10 Min. zum Domplatz"]]},
 car:{min:50, park:"Parkhäuser am Rand der Altstadt"},
 sn:"Im Dezember steht auch in Trient ein Weihnachtsmarkt (Piazza Fiera).",
 x:`Trient ist die Hauptstadt des Trentino und schon ganz italienisch. Hier tagte im 16. Jahrhundert das Konzil von Trient, das die katholische Kirche neu ordnete. Am Domplatz stehen der romanische Dom und bemalte Renaissancehäuser, im Castello del Buonconsiglio siehst du Fresken der zwölf Monate. Das MUSE, ein Wissenschaftsmuseum von Renzo Piano, lohnt sich bei Regen.`,
 l:`Trient liegt an der Etsch, etwa 60 Kilometer südlich von Bozen. Hier endet das deutschsprachige Südtirol, und das Trentino beginnt. Du merkst es sofort: Die Stadt ist italienisch, mit Piazze, Palazzi und Aperitivo.

Berühmt wurde Trient durch das Konzil. Von 1545 bis 1563 trafen sich hier immer wieder Bischöfe und Gelehrte, um auf die Reformation zu antworten. Ihre Beschlüsse prägten die katholische Kirche für Jahrhunderte. Getagt wurde unter anderem im Dom San Vigilio, einem mächtigen romanischen Bau am Domplatz.

Der Domplatz ist das Herz der Stadt. In der Mitte steht der Neptunbrunnen, an der Seite die Case Cazuffi-Rella mit ihren bemalten Fassaden aus der Renaissance. Von hier aus bummelst du durch die Via Belenzani mit ihren Palästen.

Am Rand der Altstadt liegt das Castello del Buonconsiglio, die Burg der Fürstbischöfe. Im Adlerturm sind die Monatsbilder zu sehen, ein Zyklus von Fresken aus der Zeit um 1400. Sie zeigen das Leben von Adligen und Bauern durch das Jahr, bis hin zu einer Schneeballschlacht.

Etwas außerhalb steht das MUSE, ein Wissenschaftsmuseum, das der Architekt Renzo Piano entworfen hat. Seine Dachlinie erinnert an die Berge rundum. Und zum Schluss gönnst du dir einen Spritz oder ein Glas Trentodoc, den Schaumwein aus dem Trentino.`,
 vor:["Domplatz mit Dom und Neptunbrunnen","Castello del Buonconsiglio mit Monatsbildern","MUSE (Wissenschaftsmuseum)","Ein Glas Trentodoc"],
 src:[["Trento Tourismus","https://www.discovertrento.it/de/"],["Wikipedia: Trient","https://de.wikipedia.org/wiki/Trient"],["Wikipedia: Konzil von Trient","https://de.wikipedia.org/wiki/Konzil_von_Trient"]]},

{k:"bletterbach", n:"Bletterbachschlucht", c:["natur","alm"], lat:46.36225, lon:11.40178, km:30, d:3, q:"GEOPARC Bletterbach Besucherzentrum Aldein",
 m:[5,6,7,8,9,10], pt:null, ptno:"Mit Bus und Bahn nur umständlich und meist nur im Sommer erreichbar. Besser mit dem Auto.",
 car:{min:45, park:"Parkplatz am Besucherzentrum in Aldein (gebührenpflichtig)"},
 sn:"Besucherzentrum und Schluchtweg etwa Mai bis Oktober. Im Winter ist die Schlucht gesperrt.",
 x:`Die Bletterbachschlucht ist der Grand Canyon Südtirols. Etwa acht Kilometer lang und bis zu 400 Meter tief hat sich der Bach in die Gesteinsschichten gegraben. Wie in einem aufgeschlagenen Buch liest du darin rund 250 Millionen Jahre Erdgeschichte, mit versteinerten Pflanzen, Muscheln und sogar Fußspuren von Sauriern. Die Schlucht gehört zum UNESCO-Welterbe Dolomiten.`,
 vor:["Besucherzentrum Aldein","GEO-Weg durch die Schlucht (Helm empfohlen)","Wasserfall am Talschluss","GEOMuseum Radein"],
 src:[["GEOPARC Bletterbach","https://www.bletterbach.info/de/"],["Südtirols Süden: Geopark Bletterbach","https://www.suedtirol.com/suedtirols-sueden/aldein-radein/geopark-bletterbach"],["Wikipedia: Bletterbachschlucht","https://de.wikipedia.org/wiki/Bletterbachschlucht"]]},

{k:"toerggelen", n:"Törggelen im Eisacktal", c:["feste","wein","alm"], lat:46.66867, lon:11.59844, km:32, d:2, q:"Feldthurns",
 m:[10,11],
 pt:{min:50, how:[["🚆","Zug nach Klausen oder Brixen, ca. 25 bis 35 Min."],["🚌","Bus nach Feldthurns oder zu Fuß auf dem Keschtnweg zu den Höfen"]]},
 car:{min:35, park:"An den Höfen, aber nach dem Törggelen lieber nicht fahren"},
 sn:"Törggelen ist von Anfang Oktober bis zum Beginn des Advents. Bei bekannten Höfen vorher reservieren.",
 x:`Törggelen ist der Südtiroler Herbst. Nach der Weinlese ziehen die Leute zu den Bauernhöfen und Buschenschänken, probieren den neuen Wein, den Nuien, und essen Schlachtplatte, Schlutzkrapfen und zum Schluss geröstete Kastanien, die Keschtn. Am schönsten ist es im Eisacktal rund um Feldthurns und Klausen, am besten mit einer Wanderung auf dem Keschtnweg.`,
 vor:["Keschtnweg durch die Kastanienhaine","Buschenschänke rund um Feldthurns","Geröstete Kastanien und neuer Wein"],
 src:[["Wikipedia: Törggelen","https://de.wikipedia.org/wiki/T%C3%B6rggelen"],["Brixen Tourismus: Törggelen","https://www.brixen.org/de/"],RGS.st]},

/* ---- Weingüter (nach Weinführer-Bewertungen, Ausgabe 2026) ---- */
{k:"w-stmichael", n:"Kellerei St. Michael-Eppan", c:["wein"], lat:46.45233, lon:11.26872, km:12, d:1, q:"Kellerei St. Michael-Eppan",
 pt:{min:35, how:[["🚌","Bus von Bozen nach Eppan (St. Michael), ca. 30 Min."]]}, car:{min:20, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Pinot Grigio Sanct Valentin 2024", y:"2027", u:RGU.gr27},{s:"fal", l:"98 Punkte", wn:"Sauvignon The Wine Collection 2021", y:"2026", u:RGU.fal},{s:"hen", l:"99 Punkte", wn:"Sauvignon The Wine Collection 2021", y:"2026", u:RGU.hen},{s:"vin", l:"98 Punkte", wn:"Gewürztraminer Passito 2023", y:"2026", u:RGU.vin},{s:"dw", l:"Grande Vino", wn:"Appius 2020", y:"2026", u:RGU.all}],
 visit:RG_VISIT,
 x:`Die Kellerei St. Michael-Eppan ist eine der bekanntesten Genossenschaftskellereien Südtirols. Ihre Linie Sanct Valentin hat den Ruf der Südtiroler Weißweine in die Welt getragen. Gambero Rosso zählt sie zu den Ikonen des italienischen Weins. In der Vinothek kannst du die Weine probieren, vom frischen Weißburgunder bis zum Sauvignon.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Falstaff 2026", RGU.fal],["Henris 2026", RGU.hen],["Vinum 2026", RGU.vin],rgW("Kellerei St. Michael-Eppan")]},

{k:"w-girlan", n:"Kellerei Girlan", c:["wein"], lat:46.4618, lon:11.28346, km:10, d:1, q:"Kellerei Girlan",
 pt:{min:35, how:[["🚌","Bus von Bozen nach Girlan, ca. 25 Min."]]}, car:{min:20, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Blauburgunder Riserva Trattmann 2023", y:"2027", u:RGU.gr27},{s:"fal", l:"97 Punkte", wn:"Blauburgunder Riserva Vigna Ganger 2021", y:"2026", u:RGU.fal},{s:"hen", l:"98 Punkte", wn:"Blauburgunder Riserva Vigna Ganger 2021", y:"2026", u:RGU.hen},{s:"vin", l:"96 Punkte", wn:"Gewürztraminer Spätlese 2023", y:"2026", u:RGU.vin},{s:"dw", l:"Vino di territorio", wn:"Vernatsch Alte Reben Gschleier 2023", y:"2026", u:RGU.all}],
 visit:RG_VISIT,
 x:`In Girlan, dem Weindorf oberhalb von Bozen, liegt diese Genossenschaftskellerei. Bekannt ist sie für ihren Blauburgunder, also Pinot Noir, und für den Vernatsch von alten Reben. Girlan liegt nah an Bozen, ein guter erster Halt an der Weinstraße.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Falstaff 2026", RGU.fal],["Henris 2026", RGU.hen],rgW("Kellerei Girlan")]},

{k:"w-schreckbichl", n:"Kellerei Schreckbichl (Colterenzio)", c:["wein"], lat:46.46401, lon:11.28896, km:10, d:1, q:"Kellerei Schreckbichl Girlan",
 pt:{min:35, how:[["🚌","Bus von Bozen nach Girlan, ca. 25 Min."]]}, car:{min:20, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"", y:"2027", u:RGU.gr27},{s:"fal", l:"97 Punkte", wn:"Sauvignon Riserva Gran Lafóa 2022", y:"2026", u:RGU.fal},{s:"hen", l:"97 Punkte", wn:"Sauvignon Riserva Gran Lafóa 2022", y:"2026", u:RGU.hen}],
 visit:RG_VISIT,
 x:`Die Kellerei Schreckbichl, italienisch Colterenzio, liegt in Girlan und ist eine Genossenschaft vieler kleiner Weinbauern. Ihr Aushängeschild ist die Lafóa-Linie, vor allem der Sauvignon. Mit der Kellerei Girlan hast du hier zwei Spitzenkellereien in Gehweite.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Falstaff 2026", RGU.fal],["Henris 2026", RGU.hen],rgW("Kellerei Schreckbichl Colterenzio")]},

{k:"w-terlan", n:"Kellerei Terlan", c:["wein"], lat:46.53068, lon:11.25154, km:12, d:1, q:"Kellerei Terlan",
 pt:{min:30, how:[["🚆","Zug von Bozen Richtung Meran bis Terlan, ca. 15 Min."],["🚶","Vom Bahnhof ca. 10 Min. zur Kellerei"]]}, car:{min:20, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Weißburgunder Riserva Vorberg 2023", y:"2027", u:RGU.gr27},{s:"fal", l:"99 Punkte", wn:"Weißburgunder Rarity 2012", y:"2026", u:RGU.fal},{s:"hen", l:"100 Punkte", wn:"Weißburgunder Rarity 2012", y:"2026", u:RGU.hen},{s:"vin", l:"95 Punkte", wn:"Sauvignon Quarz 2023", y:"2026", u:RGU.vin},{s:"dw", l:"Grande Vino", wn:"Weißburgunder Rarity 2012", y:"2026", u:RGU.all}],
 visit:RG_VISIT,
 x:`Die Kellerei Terlan ist berühmt dafür, dass ihre Weißweine Jahrzehnte reifen können. Die Rarity-Weine liegen oft über zehn Jahre im Keller, bevor sie verkauft werden. 2026 bekam der Weißburgunder Rarity von Henris sogar die vollen 100 Punkte. Mit dem Zug bist du in einer Viertelstunde da.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Falstaff 2026", RGU.fal],["Henris 2026", RGU.hen],rgW("Kellerei Terlan")]},

{k:"w-nals", n:"Kellerei Nals Margreid", c:["wein"], lat:46.53883, lon:11.20404, km:16, d:1, q:"Kellerei Nals Margreid",
 pt:{min:40, how:[["🚌","Bus von Bozen nach Nals, ca. 30 Min."]]}, car:{min:20, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Weißburgunder Sirmian 2024", y:"2027", u:RGU.gr27},{s:"bib", l:"Top 10 Italiens", wn:"Chardonnay Nama 2021", y:"2026", u:RGU.all},{s:"fal", l:"97 Punkte", wn:"Chardonnay Nama 2021", y:"2026", u:RGU.fal},{s:"hen", l:"98 Punkte", wn:"Chardonnay Nama 2021", y:"2026", u:RGU.hen}],
 visit:RG_VISIT,
 x:`Die Kellerei Nals Margreid verbindet Weinbauern aus dem Norden und dem Süden des Weinlands. Ihr moderner Bau in Nals ist schon ein Grund für den Besuch. Der Chardonnay Nama steht bei Bibenda unter den zehn besten Weinen Italiens, und der Weißburgunder Sirmian hat drei Gläser von Gambero Rosso.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Übersicht Südtirol Wein (Bibenda)", RGU.all],["Henris 2026", RGU.hen],rgW("Kellerei Nals Margreid")]},

{k:"w-kaltern", n:"Kellerei Kaltern", c:["wein"], lat:46.4205, lon:11.25213, km:16, d:1, q:"Kellerei Kaltern",
 pt:{min:40, how:[["🚌","Bus von Bozen nach Kaltern, ca. 35 Min."]]}, car:{min:20, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Kalterersee Classico Superiore Quintessenz 2024", y:"2026", u:RGU.gr},{s:"hen", l:"95 Punkte", wn:"Cabernet Sauvignon Riserva Quintessenz 2022", y:"2026", u:RGU.hen}],
 visit:RG_VISIT,
 x:`Die Kellerei Kaltern ist die Kellerei des Dorfes, in dem in Südtirol am meisten Wein wächst. Ihr Kalterersee Quintessenz zeigt, wie fein der früher unterschätzte Vernatsch sein kann: Er hat für 2026 drei Gläser von Gambero Rosso bekommen. Die Vinothek liegt mitten im Ort.`,
 src:[["Gambero Rosso Tre Bicchieri 2026", RGU.gr],["Henris 2026", RGU.hen],rgW("Kellerei Kaltern")]},

{k:"w-manincor", n:"Manincor", c:["wein"], lat:46.39135, lon:11.25563, km:17, d:1, q:"Manincor Kaltern",
 pt:{min:50, how:[["🚌","Bus von Bozen nach Kaltern, dann Bus Richtung See, zusammen ca. 45 Min."]]}, car:{min:25, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Weißburgunder Eichhorn 2024", y:"2027", u:RGU.gr27},{s:"hen", l:"Weinpersönlichkeit des Jahres", wn:"Michael Graf Goëss-Enzenberg", y:"2026", u:RGU.henp},{s:"hen", l:"98 Punkte", wn:"Castel Campan 2022", y:"2026", u:RGU.hen},{s:"dw", l:"Preis für nachhaltigen Weinbau", wn:"", y:"2026", u:RGU.all}],
 visit:RG_VISIT,
 x:`Manincor liegt in den Weinbergen über dem Kalterer See. Das Weingut arbeitet biodynamisch, und der Keller ist fast vollständig in den Hang gebaut, damit er die Landschaft nicht stört. Der Besitzer, Michael Graf Goëss-Enzenberg, ist laut Henris die Weinpersönlichkeit des Jahres 2026. Gut zu verbinden mit einem Spaziergang am See.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Henris 2026 (Preise)", RGU.henp],["Henris 2026", RGU.hen],rgW("Manincor")]},

{k:"w-sallegg", n:"Castel Sallegg", c:["wein","burg"], lat:46.41422, lon:11.24063, km:16, d:1, q:"Castel Sallegg Kaltern",
 pt:{min:40, how:[["🚌","Bus von Bozen nach Kaltern, ca. 35 Min."]]}, car:{min:20, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Chardonnay Marei 2023", y:"2027", u:RGU.gr27},{s:"hen", l:"97 Punkte", wn:"Merlot Riserva Nussleiten 2021", y:"2026", u:RGU.hen}],
 visit:RG_VISIT,
 x:`Castel Sallegg ist ein Schlossweingut mitten in Kaltern, mit Kellern unter dem alten Ansitz. Bekannt ist es für seinen Merlot Nussleiten, der für 2026 drei Gläser von Gambero Rosso bekam. Ein kleines, feines Haus, ideal für einen Halt bei einem Bummel durch Kaltern.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Henris 2026", RGU.hen],rgW("Castel Sallegg")]},

{k:"w-tramin", n:"Kellerei Tramin", c:["wein"], lat:46.34523, lon:11.25138, km:23, d:1, q:"Kellerei Tramin",
 pt:{min:55, how:[["🚌","Bus von Bozen über Kaltern Richtung Tramin, ca. 50 Min."]]}, car:{min:30, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Chardonnay Riserva Troy 2023", y:"2027", u:RGU.gr27},{s:"hen", l:"100 Punkte", wn:"Gewürztraminer Spätlese Epokale 2017", y:"2026", u:RGU.hen},{s:"fal", l:"97 Punkte", wn:"Chardonnay Riserva Troy 2021", y:"2026", u:RGU.fal},{s:"vin", l:"97 Punkte", wn:"Gewürztraminer Spätlese Epokale 2017", y:"2026", u:RGU.vin}],
 visit:RG_VISIT,
 x:`Die Kellerei Tramin erkennst du schon von der Weinstraße aus: Der Bau des Architekten Werner Tscholl umschließt das Gebäude mit grünen Stahlranken wie mit Weinlaub. Innen probierst du Gewürztraminer aus seinem Heimatdorf. Der Epokale reift jahrelang in einem Bergwerksstollen und bekam von Henris 100 Punkte.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Henris 2026", RGU.hen],["Falstaff 2026", RGU.fal],rgW("Kellerei Tramin")]},

{k:"w-walch", n:"Elena Walch", c:["wein"], lat:46.33863, lon:11.23865, km:25, d:1, q:"Weingut Elena Walch Tramin",
 pt:{min:55, how:[["🚌","Bus von Bozen nach Tramin, ca. 50 Min."]]}, car:{min:30, park:RG_DRIVE},
 w:[{s:"hen", l:"Weingut des Jahres", wn:"", y:"2026", u:RGU.henp},{s:"gr", l:"Tre Bicchieri", wn:"Gewürztraminer Vigna Kastelaz 2024", y:"2027", u:RGU.gr27},{s:"fal", l:"96 Punkte", wn:"Blauburgunder Riserva Aton 2020", y:"2026", u:RGU.fal},{s:"dw", l:"Grande Vino", wn:"Blauburgunder Riserva Aton 2020", y:"2026", u:RGU.all}],
 visit:RG_VISIT,
 x:`Das Weingut Elena Walch liegt mitten in Tramin. Die Familie bewirtschaftet unter anderem die steile Lage Kastelaz oberhalb des Dorfes. Henris hat Elena Walch zum Weingut des Jahres 2026 gewählt, und ihr Gewürztraminer Kastelaz hat drei Gläser. Im Haus gibt es eine Vinothek und im Sommer einen Garten zum Probieren.`,
 src:[["Henris 2026 (Preise)", RGU.henp],["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Falstaff 2026", RGU.fal],rgW("Elena Walch")]},

{k:"w-hofstaetter", n:"J. Hofstätter", c:["wein"], lat:46.34173, lon:11.23958, km:25, d:1, q:"Weingut J. Hofstätter Tramin",
 pt:{min:55, how:[["🚌","Bus von Bozen nach Tramin, ca. 50 Min."]]}, car:{min:30, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Blauburgunder Riserva Vigna Herbsthöfl Barthenau 2023", y:"2027", u:RGU.gr27},{s:"fal", l:"97 Punkte", wn:"Gewürztraminer Vigna Pirchschrait Riserva 2009", y:"2026", u:RGU.fal},{s:"vin", l:"96 Punkte", wn:"Blauburgunder Vigna Roccolo Barthenau 2018", y:"2026", u:RGU.vin}],
 visit:RG_VISIT,
 x:`Das Familienweingut Hofstätter liegt am Dorfplatz von Tramin, gleich bei der Kirche. Es ist bekannt für Gewürztraminer aus Einzellagen und für seinen Blauburgunder vom Gut Barthenau. Mit Kellerei Tramin und Elena Walch kannst du hier drei Spitzenadressen zu Fuß verbinden.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Falstaff 2026", RGU.fal],["Vinum 2026", RGU.vin],rgW("J. Hofstätter Tramin")]},

{k:"w-kurtatsch", n:"Kellerei Kurtatsch", c:["wein"], lat:46.31347, lon:11.2235, km:28, d:1, q:"Kellerei Kurtatsch",
 pt:{min:70, how:[["🚆","Zug von Bozen nach Auer oder Neumarkt, ca. 15 bis 20 Min."],["🚌","Bus nach Kurtatsch, ca. 30 Min."]]}, car:{min:35, park:RG_DRIVE},
 w:[{s:"hen", l:"Kellerei des Jahres", wn:"", y:"2026", u:RGU.henp},{s:"gr", l:"Tre Bicchieri", wn:"Gewürztraminer Riserva Frauenrigl 2024", y:"2027", u:RGU.gr27},{s:"hen", l:"98 Punkte", wn:"Merlot-Cabernet Riserva Tres 2018", y:"2026", u:RGU.hen},{s:"fal", l:"97 Punkte", wn:"Merlot-Cabernet Riserva Tres 2018", y:"2026", u:RGU.fal},{s:"vin", l:"95 Punkte", wn:"Merlot-Cabernet Riserva Tres 2018", y:"2026", u:RGU.vin}],
 visit:RG_VISIT,
 x:`Kurtatsch liegt auf einer Terrasse im Süden der Weinstraße, mit Reben von 220 bis über 900 Metern Höhe. Die Kellerei ist Henris' Kellerei des Jahres 2026 und besonders stark bei Rotweinen wie Cabernet und Merlot. Von hier blickst du weit über das Unterland.`,
 src:[["Henris 2026 (Preise)", RGU.henp],["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Falstaff 2026", RGU.fal],rgW("Kellerei Kurtatsch")]},

{k:"w-tiefenbrunner", n:"Tiefenbrunner (Schlosskellerei Turmhof)", c:["wein","burg"], lat:46.301, lon:11.21342, km:30, d:1, q:"Tiefenbrunner Schlosskellerei Turmhof Entiklar",
 pt:{min:75, how:[["🚆","Zug nach Neumarkt/Auer, ca. 20 Min."],["🚌","Bus nach Entiklar (Kurtatsch), ca. 30 Min."]]}, car:{min:35, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Müller-Thurgau Feldmarschall von Fenner 2023", y:"2027", u:RGU.gr27},{s:"hen", l:"97 Punkte", wn:"Chardonnay Riserva Vigna Au 2022", y:"2026", u:RGU.hen}],
 visit:RG_VISIT,
 x:`Die Schlosskellerei Turmhof in Entiklar ist ein kleines Schloss mit Garten voller Figuren. Bekannt ist sie für den Müller-Thurgau Feldmarschall von Fenner, der auf über 1.000 Metern wächst und zu den höchsten Weinbergen Südtirols gehört. Er hat drei Gläser für 2026.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Henris 2026", RGU.hen],rgW("Tiefenbrunner Turmhof")]},

{k:"w-lageder", n:"Alois Lageder", c:["wein"], lat:46.28813, lon:11.20982, km:32, d:1, q:"Alois Lageder Margreid",
 pt:{min:75, how:[["🚆","Zug nach Salurn oder Neumarkt, ca. 20 bis 25 Min."],["🚌","Bus nach Margreid, ca. 20 bis 30 Min."]]}, car:{min:35, park:RG_DRIVE},
 w:[{s:"hen", l:"96 Punkte", wn:"Merlot MCMLVII Vecchie Viti 2020", y:"2026", u:RGU.hen}],
 visit:RG_VISIT + " Im Ansitz Löwengang gibt es außerdem das Weinbistro Paradeis.",
 x:`Alois Lageder in Margreid ist einer der Pioniere des biodynamischen Weinbaus in Italien. Im Ansitz Löwengang und im Weinbistro Paradeis probierst du die Weine zu kleinen Gerichten aus eigenem Anbau. Ein schöner Endpunkt im Süden der Weinstraße.`,
 src:[["Henris 2026", RGU.hen],rgW("Alois Lageder Paradeis")]},

{k:"w-haas", n:"Franz Haas", c:["wein"], lat:46.32201, lon:11.2881, km:25, d:1, q:"Weingut Franz Haas Montan",
 pt:{min:65, how:[["🚆","Zug nach Auer, ca. 15 Min."],["🚌","Bus nach Montan, ca. 15 Min."]]}, car:{min:30, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Blauburgunder Schweizer 2022", y:"2027", u:RGU.gr27},{s:"fal", l:"98 Punkte", wn:"Blauburgunder Pònkler 2019", y:"2026", u:RGU.fal}],
 visit:RG_VISIT,
 x:`Das Familienweingut Franz Haas in Montan gilt als eine der ersten Adressen für Blauburgunder in Italien. Die Reben wachsen hoch am Hang, wo die kühlen Nächte den Pinot Noir fein machen. Der Schweizer hat drei Gläser von Gambero Rosso, und Wine Enthusiast zählte ihn zu den 100 besten Weinen des Jahres.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Falstaff 2026", RGU.fal],["Übersicht Südtirol Wein", RGU.all],rgW("Franz Haas Montan")]},

{k:"w-gojer", n:"Glögglhof (Franz Gojer)", c:["wein"], lat:46.50183, lon:11.37225, km:3, d:1, q:"Glögglhof Franz Gojer, Rivelaunweg 1, Bozen",
 pt:{min:30, how:[["🚶","Zu Fuß von der Altstadt durch die Weinberge nach St. Magdalena, ca. 30 Min."]]}, car:{min:10, park:"Wenige Plätze, besser zu Fuß"},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"St. Magdalener Classico Vigna Rondell 2024", y:"2026", u:RGU.gr}],
 visit:"Kleiner Familienbetrieb mit Hofverkauf. Am besten vorher anrufen oder eine E-Mail schreiben.",
 x:`Der Glögglhof liegt am Stadtrand von Bozen in St. Magdalena, mitten in den Weinbergen. Die Familie Gojer macht hier seit Generationen St. Magdalener, den typischen Bozner Rotwein aus Vernatsch und etwas Lagrein. Ihr Rondell hat für 2026 drei Gläser bekommen. Ein schöner Spaziergang aus der Stadt.`,
 src:[["Gambero Rosso Tre Bicchieri 2026", RGU.gr],rgW("Glögglhof Gojer")]},

{k:"w-neustift", n:"Stiftskellerei Neustift", c:["wein","burg"], lat:46.7437, lon:11.64838, km:42, d:2, rain:1, q:"Kloster Neustift Brixen",
 pt:{min:60, how:[["🚆","Zug nach Brixen, ca. 30 bis 35 Min."],["🚌","Bus nach Neustift, ca. 10 Min., oder 40 Min. zu Fuß"]]}, car:{min:45, park:"Parkplatz am Kloster"},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Riesling Praepositus 2023", y:"2026", u:RGU.gr}],
 visit:RG_VISIT + " Das Kloster mit Kirche, Bibliothek und Kreuzgang kannst du bei Führungen besichtigen.",
 x:`Das Augustiner-Chorherrenstift Neustift bei Brixen wurde 1142 gegründet und gehört zu den nördlichsten Weingütern Italiens. Im Eisacktal wachsen frische, mineralische Weißweine. Der Riesling Praepositus hat für 2026 drei Gläser von Gambero Rosso. Verbinde die Weinprobe mit einer Führung durch Kirche und Bibliothek.`,
 src:[["Gambero Rosso Tre Bicchieri 2026", RGU.gr],["Wikipedia: Kloster Neustift","https://de.wikipedia.org/wiki/Kloster_Neustift"],rgW("Stiftskellerei Neustift")]},

{k:"w-eisacktal", n:"Kellerei Eisacktal", c:["wein"], lat:46.64787, lon:11.58383, km:30, d:1, q:"Kellerei Eisacktal Klausen",
 pt:{min:40, how:[["🚆","Zug nach Klausen, ca. 25 Min."],["🚶","Vom Bahnhof ca. 10 Min. zur Kellerei"]]}, car:{min:30, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Kerner Aristos 2025", y:"2027", u:RGU.gr27},{s:"vin", l:"95 Punkte", wn:"Cuvée Adamantis 2021", y:"2026", u:RGU.vin},{s:"hen", l:"95 Punkte", wn:"Cuvée Adamantis 2022", y:"2026", u:RGU.hen}],
 visit:RG_VISIT,
 x:`Die Kellerei Eisacktal am Rand von Klausen ist die Kellerei der Bergbauern des Tals. Hier wachsen frische Weißweine wie Kerner, Sylvaner und Grüner Veltliner. Der Kerner Aristos hat für 2026 drei Gläser. Gut zu verbinden mit Klausen und dem Kloster Säben.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Vinum 2026", RGU.vin],rgW("Kellerei Eisacktal")]},

/* ---- Neu mit Tre Bicchieri 2027 (Gambero Rosso Vini d'Italia 2027) ---- */
{k:"w-bozen", n:"Kellerei Bozen", c:["wein"], lat:46.50219, lon:11.31180, km:3, d:1, q:"Kellerei Bozen, Moritzinger Weg 36, Bozen",
 pt:{min:20, how:[["🚌","Stadtbus Richtung Moritzing, ca. 15 Min."],["🚶","Oder mit dem Rad am Talferufer entlang"]]}, car:{min:10, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Lagrein Riserva Taber 2024", y:"2027", u:RGU.gr27}],
 visit:RG_VISIT,
 x:`Die Kellerei Bozen ist die große Genossenschaftskellerei der Stadt, mit einem modernen Bau am Hang in Moritzing. Hier bringen die Weinbauern aus Bozen und Umgebung ihre Trauben hin. Bekannt ist sie für Lagrein und St. Magdalener. Der Lagrein Taber hat für 2027 drei Gläser von Gambero Rosso bekommen. Die Vinothek liegt nur wenige Minuten vom Zentrum.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],rgW("Kellerei Bozen")]},

{k:"w-murigries", n:"Klosterkellerei Muri-Gries", c:["wein"], lat:46.50299, lon:11.33555, km:1, d:1, q:"Klosterkellerei Muri-Gries, Grieser Platz 21, Bozen",
 pt:{min:15, how:[["🚶","Zu Fuß über die Talferbrücke nach Gries, ca. 20 Min."],["🚌","Oder Stadtbus zum Grieser Platz"]]}, car:{min:10, park:"Parkplätze rund um den Grieser Platz"},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Lagrein Riserva Klosteranger 2022", y:"2027", u:RGU.gr27}],
 visit:"Klosterladen mit Weinverkauf und Verkostung am Grieser Platz, meist Montag bis Samstag. Führungen nach Anmeldung.",
 x:`Im Benediktinerkloster Muri-Gries in Bozen wird seit Jahrhunderten Wein gemacht. Die Mönche gelten als Wegbereiter des Lagrein, der roten Bozner Rebsorte. Der Lagrein Klosteranger wächst direkt hinter den Klostermauern und hat für 2027 drei Gläser von Gambero Rosso bekommen. Ein schöner Abstecher von der Altstadt nach Gries.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],["Wikipedia: Kloster Muri-Gries","https://de.wikipedia.org/wiki/Kloster_Muri-Gries"],rgW("Klosterkellerei Muri-Gries")]},

{k:"w-waldgries", n:"Ansitz Waldgries", c:["wein"], lat:46.49786, lon:11.38300, km:3, d:1, q:"Ansitz Waldgries, St. Justina, Bozen",
 pt:{min:40, how:[["🚶","Zu Fuß von der Altstadt über St. Magdalena nach St. Justina, ca. 45 Min."]]}, car:{min:15, park:"Wenige Plätze am Hof"},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Weißburgunder Riserva Itos 2023", y:"2027", u:RGU.gr27}],
 visit:"Familienweingut mit Hofverkauf. Verkostung am besten vorher anmelden.",
 x:`Der Ansitz Waldgries liegt oberhalb von Bozen in St. Justina, mitten in den Weinbergen des St. Magdalener. Die Familie Plattner macht hier Rotweine aus Vernatsch und Lagrein, aber auch einen feinen Weißburgunder. Der Weißburgunder Itos hat für 2027 drei Gläser von Gambero Rosso bekommen. Ein schönes Ziel für einen Spaziergang aus der Stadt.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],rgW("Ansitz Waldgries")]},

{k:"w-pfannenstiel", n:"Pfannenstielhof (Johannes Pfeifer)", c:["wein"], lat:46.49823, lon:11.36943, km:2, d:1, q:"Pfannenstielhof, Pfannenstielweg 9, Bozen",
 pt:{min:25, how:[["🚶","Zu Fuß von der Altstadt Richtung Bozner Boden, ca. 25 Min."]]}, car:{min:10, park:"Wenige Plätze am Hof"},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"St. Magdalener Classico 2025", y:"2027", u:RGU.gr27}],
 visit:"Kleiner Familienbetrieb mit Hofverkauf. Am besten vorher anrufen.",
 x:`Der Pfannenstielhof ist ein kleines Weingut am Stadtrand von Bozen. Johannes Pfeifer macht hier vor allem St. Magdalener und Lagrein. Sein St. Magdalener Classico hat für 2027 drei Gläser von Gambero Rosso bekommen. Das zeigt, wie gut der leichte, fruchtige Bozner Rotwein sein kann.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],rgW("Pfannenstielhof Bozen")]},

{k:"w-kornell", n:"Weingut Kornell", c:["wein"], lat:46.51000, lon:11.28200, km:6, d:1, q:"Weingut Kornell, Bozner Straße 23, Siebeneich",
 pt:{min:25, how:[["🚌","Bus von Bozen Richtung Terlan bis Siebeneich, ca. 20 Min."]]}, car:{min:15, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Bianco Riserva Aichberg 2023", y:"2027", u:RGU.gr27}],
 visit:RG_VISIT,
 x:`Das Weingut Kornell liegt in Siebeneich, gleich westlich von Bozen am Weg nach Terlan. Florian Brigl macht hier Rot- und Weißweine aus eigenen Lagen. Sein weißer Cuvée Aichberg hat für 2027 drei Gläser von Gambero Rosso bekommen. Gut zu verbinden mit einem Besuch der Kellerei Terlan.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],rgW("Weingut Kornell")]},

{k:"w-stpauls", n:"Kellerei St. Pauls", c:["wein"], lat:46.47098, lon:11.26421, km:9, d:1, q:"Kellerei St. Pauls, Schloss-Warth-Weg 21, Eppan",
 pt:{min:35, how:[["🚌","Bus von Bozen nach St. Pauls (Eppan), ca. 30 Min."]]}, car:{min:20, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Weißburgunder Riserva Kalkberg 2024", y:"2027", u:RGU.gr27}],
 visit:RG_VISIT,
 x:`St. Pauls ist ein Weindorf in Eppan mit einer mächtigen Kirche, die man den Dom auf dem Lande nennt. Die Kellerei des Dorfes ist eine Genossenschaft. Ihr Weißburgunder Kalkberg hat für 2027 drei Gläser von Gambero Rosso bekommen. Gut zu verbinden mit Girlan und St. Michael gleich nebenan.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],rgW("Kellerei St. Pauls")]},

{k:"w-gumphof", n:"Gump Hof (Markus Prackwieser)", c:["wein"], lat:46.50327, lon:11.49874, km:12, d:1, q:"Gumphof Prackwieser, Völs am Schlern",
 pt:{min:60, how:[["🚌","Bus von Bozen nach Völs am Schlern, ca. 40 Min."],["🚌","Weiter Richtung Prösels, ca. 10 Min."]]}, car:{min:30, park:"Parkplatz am Hof"},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Blauburgunder Riserva Renaissance 2022", y:"2027", u:RGU.gr27}],
 visit:"Familienweingut mit Hofverkauf. Verkostung bitte vorher anmelden.",
 x:`Der Gump Hof liegt am Eingang des Eisacktals unterhalb von Völs am Schlern, in steilen Weinbergen. Markus Prackwieser macht hier frische Weißweine und einen feinen Blauburgunder. Der Blauburgunder Renaissance hat für 2027 drei Gläser von Gambero Rosso bekommen. Gut zu verbinden mit Schloss Prösels.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],rgW("Gump Hof Prackwieser")]},

{k:"w-ebner", n:"Weingut Ebner (Florian Unterthiner)", c:["wein"], lat:46.51196, lon:11.44208, km:7, d:1, q:"Weingut Ebner, Unterinn, Ritten",
 pt:{min:45, how:[["🚡","Rittner Seilbahn nach Oberbozen, ca. 12 Min."],["🚌","Bus nach Unterinn, ca. 20 Min."]]}, car:{min:25, park:"Parkplatz am Hof"},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Grüner Veltliner 2025", y:"2027", u:RGU.gr27}],
 visit:"Kleiner Familienbetrieb mit Hofverkauf. Verkostung bitte vorher anmelden.",
 x:`Das Weingut Ebner liegt in Unterinn am Ritten, hoch über Bozen. Florian Unterthiner baut hier in steilen Lagen Weißweine an, die frisch und kühl schmecken. Sein Grüner Veltliner hat für 2027 drei Gläser von Gambero Rosso bekommen. Gut zu verbinden mit einem Ausflug auf den Ritten.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],rgW("Weingut Ebner Unterinn")]},

{k:"w-zemmer", n:"Peter Zemmer", c:["wein"], lat:46.26720, lon:11.22419, km:30, d:1, q:"Peter Zemmer, Kurtinig an der Weinstraße",
 pt:{min:60, how:[["🚆","Zug nach Salurn, ca. 30 Min."],["🚌","Bus nach Kurtinig, ca. 15 Min."]]}, car:{min:35, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Pinot Grigio 2025", y:"2027", u:RGU.gr27}],
 visit:RG_VISIT,
 x:`Kurtinig ist das südlichste Weindorf an der Südtiroler Weinstraße, flach im Etschtal. Das Weingut Peter Zemmer ist bekannt für Weißweine, vor allem für Pinot Grigio. Der einfache Pinot Grigio hat für 2027 drei Gläser von Gambero Rosso bekommen. Gleich nebenan liegt das Weingut Castelfeder.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],rgW("Peter Zemmer Kurtinig")]},

{k:"w-castelfeder", n:"Weingut Castelfeder", c:["wein"], lat:46.26779, lon:11.22006, km:30, d:1, q:"Weingut Castelfeder, Franz-Harpf-Straße 15, Kurtinig",
 pt:{min:60, how:[["🚆","Zug nach Salurn, ca. 30 Min."],["🚌","Bus nach Kurtinig, ca. 15 Min."]]}, car:{min:35, park:RG_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Chardonnay Riserva Kreuzweg Family Reserve 2022", y:"2027", u:RGU.gr27}],
 visit:RG_VISIT,
 x:`Castelfeder ist ein Familienweingut in Kurtinig im Süden der Weinstraße. Der Name kommt vom Hügel Castelfeder bei Auer. Die Familie Giovanett macht Weiß- und Rotweine aus Lagen im ganzen Unterland. Ihr Chardonnay Kreuzweg hat für 2027 drei Gläser von Gambero Rosso bekommen.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],rgW("Weingut Castelfeder")]},

{k:"w-koefererhof", n:"Köfererhof (Günther Kerschbaumer)", c:["wein"], lat:46.74463, lon:11.65053, km:43, d:1, q:"Köfererhof, Neustift, Vahrn",
 pt:{min:60, how:[["🚆","Zug nach Brixen, ca. 35 Min."],["🚌","Bus nach Neustift, ca. 10 Min."]]}, car:{min:45, park:"Parkplatz am Hof"},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Riesling R 2024", y:"2027", u:RGU.gr27}],
 visit:"Familienweingut mit Hofverkauf und kleinem Buschenschank. Verkostung bitte vorher anmelden.",
 x:`Der Köfererhof liegt in Neustift bei Brixen, nur wenige Schritte vom Kloster. Günther Kerschbaumer macht hier Eisacktaler Weißweine wie Sylvaner, Kerner und Riesling. Sein Riesling R hat für 2027 drei Gläser von Gambero Rosso bekommen. Gut zu verbinden mit der Stiftskellerei Neustift.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", RGU.gr27],rgW("Köfererhof Neustift")]}

]};

/* ---- Essen & Trinken in der Umgebung (Stand 06.12.2026) ----
   Michelin Italia 2027 (Sterne; Grüner Stern Stand 2026), Gambero Rosso Ristoranti d'Italia 2027 (Due Forchette, Tre Gamberi; über Presseberichte, gamberorosso.it blockt Abrufe),, Slow Food Osterie d'Italia 2027 (Chiocciola),
   Slow-Food-Gastbetriebe Südtirol (Liste von Südtirol Marketing), Bäuerlicher Feinschmecker 2025/26 (Roter Hahn, Südtiroler Bauernbund).
   Koordinaten aus OpenStreetMap (check-bz-umg-food*.json). Lokale ohne eindeutige OSM-Lage (z. B. In Viaggio, Luisl Stube, Röckhof,
   Ebnicherhof, Rielingerhof, Robert Stube) fehlen vorerst. */
const RGF_U = {
  mich: "https://guide.michelin.com/ch/it/trentino-alto-adige/ristoranti/1-stella-michelin",
  michg: "https://www.ildolomiti.it/cronaca/2025/guida-michelin-2026-incetta-di-stelle-per-lalto-adige-premiato-anche-alfio-ghezzi-sul-garda-ecco-la-lista",
  oste: "https://www.dissapore.com/ristoranti/le-migliori-osterie-ditalia-del-2027-secondo-slow-food-regione-per-regione/",
  sfg: "https://www.suedtirol.info/de/de/erlebnisse-und-events/plp-erlebnisse/o/slow-food-restaurants",
  rh: "https://www.suedtirol.info/content/dam/idm/de/pdf/baeuerlicher-feinschmecker_de.pdf",
  mich27: "https://www.ildolomiti.it/societa/2026/guida-michelin-lalto-adige-sul-podio-con-22-ristoranti-stellati-tutti-i-numeri-delledizione-2027-tra-i-grandi-protagonisti-ancora-una-volta-cannavacciuolo-e-bottura",
  gr27: "https://www.ladige.it/cronaca/40-ristoranti-forchettati-tra-trentino-e-alto-adige-niederkofler-quarto-in-italia-wl0jdxte",
  grg27: "https://joinpearl.co/lists/gambero-rosso-ristoranti-ditalia-2027-tre-gamberi"
};
const RGM1 = {s:"mich", l:"Stern", y:"2027", u:RGF_U.mich27}, RGM2 = {s:"mich", l:"2 Sterne", y:"2027", u:RGF_U.mich27},
      RGG2 = {s:"gr", l:"Due Forchette", y:"2027", u:RGF_U.gr27}, RGGG = {s:"gr", l:"Tre Gamberi", y:"2027", u:RGF_U.grg27}, RGOS = {s:"sf", l:"Chiocciola (Osterie d’Italia)", y:"2027", u:RGF_U.oste},
      RGSG = {s:"sf", l:"Slow-Food-Gastbetrieb", y:"2026", u:RGF_U.sfg}, RGRH = {s:"rh", l:"Bäuerlicher Feinschmecker", y:"2025/26", u:RGF_U.rh};
const RG_HOF = "Buschenschänke und Hofschänke öffnen oft nur zu bestimmten Zeiten, vor allem im Herbst zum Törggelen. Vorher anrufen.";
BZ.around.food = [
/* Michelin-Sterne */
{k:"zurrose", n:"Zur Rose", kind:"fein", a:"St. Michael (Eppan)", lat:46.45509, lon:11.25881, near:"w-stmichael", g:[RGM1, RGG2],
 s:"Herbert Hintners Restaurant in einem alten Ansitz mitten in St. Michael. Feine Südtiroler Küche, gut zu verbinden mit einer Weinprobe in der Kellerei nebenan."},
{k:"acquarol", n:"Osteria Acquarol", kind:"fein", a:"St. Michael (Eppan)", lat:46.45565, lon:11.25890, near:"w-stmichael", g:[RGM1, RGG2],
 s:"Kleines Sternelokal in St. Michael mit italienischer Küche und Gerichten aus Fisch und Gemüse."},
{k:"johannesstube", n:"Johannesstube (Hotel Engel)", kind:"fein", a:"Welschnofen", lat:46.42939, lon:11.53323, near:"karersee", add:[-15,-10], g:[RGM1],
 s:"Gourmetstube im Hotel Engel in Welschnofen, am Weg zum Karersee. Gekocht wird mit Zutaten aus den Bergen ringsum."},
{k:"annastuben", n:"Anna Stuben (Hotel Gardena)", kind:"fein", a:"St. Ulrich in Gröden", lat:46.57221, lon:11.67357, near:"groeden", g:[RGM1],
 s:"Sternerestaurant im Hotel Gardena Grödnerhof in St. Ulrich, in einer holzgetäfelten Stube."},
{k:"alpenroyal", n:"Alpenroyal Gourmet", kind:"fein", a:"Wolkenstein in Gröden", lat:46.55873, lon:11.74559, near:"groeden", add:[15,10], g:[RGM1],
 s:"Gourmetrestaurant im Hotel Alpenroyal am Ortseingang von Wolkenstein, hinten im Grödnertal."},
{k:"suinsom", n:"Suinsom", kind:"fein", a:"Wolkenstein in Gröden", lat:46.55700, lon:11.75989, near:"groeden", add:[15,10], g:[RGM1],
 s:"Kleines Sternerestaurant in Wolkenstein mit Blick auf die Dolomiten."},
{k:"sissi", n:"Sissi (Andrea Fenoglio)", kind:"fein", a:"Meran", lat:46.67289, lon:11.16233, near:"meran", g:[RGM1, RGG2],
 s:"Andrea Fenoglios Restaurant in einer Jugendstilvilla nahe dem Tappeinerweg. Italienische Küche mit Leichtigkeit, seit vielen Jahren mit Stern."},
{k:"prezioso", n:"Prezioso (Castel Fragsburg)", kind:"fein", a:"Meran, Labers", lat:46.63850, lon:11.19200, near:"meran", add:[25,10], g:[RGM1, RGG2],
 s:"Sternerestaurant im Schlosshotel Fragsburg hoch über Meran, mit weitem Blick ins Tal."},
{k:"quellenhof", n:"Quellenhof Gourmetstube 1897", kind:"fein", a:"St. Martin in Passeier", lat:46.74507, lon:11.20438, near:"meran", add:[35,25], g:[RGM1, RGG2],
 s:"Neu mit Stern im Michelin 2026: kleine Gourmetstube im Resort Quellenhof im Passeiertal, nördlich von Meran."},
{k:"apostelstube", n:"Apostelstube (Hotel Elephant)", kind:"fein", a:"Brixen", lat:46.71939, lon:11.65351, near:"brixen", g:[RGM1, RGG2],
 s:"Kleine Gourmetstube im traditionsreichen Hotel Elephant in Brixen, nur wenige Tische."},
{k:"einhorn", n:"Gourmetstube Einhorn (Romantik Hotel Stafler)", kind:"fein", a:"Mauls (Freienfeld)", lat:46.85100, lon:11.52075, near:"sterzing", add:[15,-5], g:[RGM1],
 s:"Sternestube im alten Posthotel Stafler in Mauls, an der Brennerstraße kurz vor Sterzing."},
{k:"kuppelrain", n:"Kuppelrain", kind:"fein", a:"Kastelbell (Vinschgau)", lat:46.62659, lon:10.89755, near:"meran", add:[25,20], g:[RGM1, RGG2],
 s:"Familienrestaurant der Familie Trafoier am Bahnhof Kastelbell im Vinschgau, seit vielen Jahren mit Stern."},
{k:"kircherhof", n:"Kircherhof", kind:"gast", a:"Albeins (Brixen)", lat:46.67529, lon:11.63285, near:"brixen", add:[15,5], g:[{s:"mich", l:"Grüner Stern", y:"2026", u:RGF_U.michg}],
 s:"Gasthaus in Albeins südlich von Brixen. Der Michelin hat es 2026 mit dem Grünen Stern für besonders nachhaltige Küche ausgezeichnet."},
/* Slow Food: Chiocciola in den Osterie d'Italia 2027 */
{k:"fausthof", n:"Alter Fausthof", kind:"gast", a:"Völs am Schlern", lat:46.50411, lon:11.46664, near:"proesels", add:[-10,-5], g:[RGOS, RGSG],
 s:"Traditionsgasthaus bei Völs am Schlern. Eine der wenigen Schnecken (Chiocciola) von Slow Food in Südtirol: ehrliche Südtiroler Küche mit Zutaten aus der Umgebung."},
{k:"pitzock", n:"Pitzock", kind:"gast", a:"St. Peter (Villnöss)", lat:46.64064, lon:11.68395, near:"klausen", add:[35,20], g:[RGOS, RGSG, {s:"sf", l:"Alleanza der Slow-Food-Köche", y:"", u:"https://www.slowfoodtrentinoaltoadige.com/"}],
 s:"Oskar Messners Gasthaus im Villnößtal unter den Geislerspitzen. Chiocciola von Slow Food, bekannt für das Fleisch vom Villnösser Brillenschaf."},
{k:"kuerbishof", n:"Kürbishof", kind:"gast", a:"Altrei", lat:46.27442, lon:11.37286, near:"w-haas", add:[35,20], g:[RGOS, RGSG, RGG2],
 s:"Kleines Gasthaus in Altrei, einem Bergdorf hoch über dem Unterland. Chiocciola von Slow Food, mit Gerichten aus der Gegend, etwa dem Altreier Kaffee aus Lupinen."},
{k:"lamm", n:"Gasthaus Lamm – Mitterwirt", kind:"gast", a:"St. Martin in Passeier", lat:46.78461, lon:11.22767, near:"meran", add:[35,25], g:[RGOS, RGSG],
 s:"Altes Dorfgasthaus im Passeiertal nördlich von Meran. Chiocciola von Slow Food, mit bodenständiger Küche aus dem Tal."},
/* Slow-Food-Gastbetriebe Südtirol */
{k:"lanzenschuster", n:"Berggasthof Lanzenschuster", kind:"huette", a:"Flaas (Jenesien)", lat:46.59491, lon:11.29701, near:"jenesien", add:[25,15], g:[RGSG],
 s:"Berggasthof auf dem Tschögglberg oberhalb von Jenesien, ein schönes Ziel bei einer Wanderung über den Salten."},
{k:"steinbock", n:"Ansitz Steinbock", kind:"fein", a:"Villanders", lat:46.63213, lon:11.54025, near:"klausen", add:[20,10], g:[RGSG],
 s:"Restaurant in einem Ansitz aus dem 18. Jahrhundert in Villanders, hoch über Klausen. Gehobene Küche nach Slow-Food-Grundsätzen."},
{k:"fink", n:"Restaurant Fink", kind:"gast", a:"Brixen", lat:46.71630, lon:11.65542, near:"brixen", g:[RGSG],
 s:"Traditionsgasthaus unter den Lauben in der Altstadt von Brixen, Südtiroler und Eisacktaler Küche."},
{k:"kaserill", n:"Kaserill Alm", kind:"huette", a:"Villnöss (Gampenwiesen)", lat:46.63938, lon:11.78901, near:"klausen", add:[55,35], g:[RGSG],
 s:"Almhütte hinten im Villnößtal mit Blick auf die Geislerspitzen. Einkehr bei einer Wanderung, mit Produkten aus eigener Landwirtschaft.",
 sn:"Almhütte mit Saisonbetrieb. Öffnungszeiten vorher prüfen."},
{k:"oberlechner", n:"Gasthof Oberlechner", kind:"gast", a:"Vellau (Algund)", lat:46.69627, lon:11.11752, near:"meran", add:[25,15], g:[RGSG],
 s:"Gasthof in Vellau hoch über Meran, mit Terrasse und Blick über das Etschtal."},
{k:"schaurhof", n:"Schaurhof", kind:"gast", a:"Ried (Sterzing)", lat:46.91866, lon:11.44694, near:"sterzing", add:[10,5], g:[RGSG],
 s:"Familiengasthof am Rand von Sterzing mit Wipptaler Küche."},
{k:"fichtenhof", n:"Fichtenhof", kind:"gast", a:"Gfrill (Salurn)", lat:46.27206, lon:11.28311, near:"w-lageder", add:[25,15], g:[RGSG],
 s:"Bergbauernhof mit Gasthaus in Gfrill hoch über Salurn, im Süden Südtirols."},
{k:"dornach", n:"Ansitz Dornach", kind:"hof", a:"Buchholz (Salurn)", lat:46.24136, lon:11.22787, near:"w-lageder", add:[20,10], g:[RGSG, RGRH], sn:RG_HOF,
 s:"Bio-Buschenschank in einem alten Ansitz bei Salurn. Im Bäuerlichen Feinschmecker und auf der Slow-Food-Liste, mit Wein aus eigenem Anbau."},
/* Roter Hahn: Bäuerlicher Feinschmecker 2025/26 */
{k:"steffele", n:"Luggin Steffelehof", kind:"hof", a:"St. Nikolaus (Kaltern)", lat:46.41840, lon:11.23352, near:"w-kaltern", add:[10,5], g:[RGRH], sn:RG_HOF,
 s:"Buschenschank oberhalb von Kaltern. Der Wein kommt ausschließlich aus eigenem Anbau, dazu Südtiroler Hofküche."},
{k:"planitzer", n:"Planitzer", kind:"hof", a:"Glen (Montan)", lat:46.31723, lon:11.29778, near:"w-haas", add:[10,5], g:[RGRH], sn:RG_HOF,
 s:"Buschenschank in Glen bei Montan, mit Blick über das Unterland und eigenem Wein."},
{k:"fronthof", n:"Fronthof", kind:"hof", a:"Völser Aicha", lat:46.49095, lon:11.48237, near:"proesels", g:[RGRH], sn:RG_HOF,
 s:"Buschenschank in Völser Aicha am Fuß des Schlern, mit eigenem Wein. Gut zu verbinden mit Schloss Prösels."},
{k:"gostnerhof", n:"Gostnerhof", kind:"hof", a:"Barbian", lat:46.60165, lon:11.52801, near:"trostburg", add:[15,10], g:[RGRH], sn:RG_HOF,
 s:"Buschenschank in Barbian, auf der Sonnenseite des Eisacktals gegenüber der Trostburg."},
{k:"oberpartegger", n:"Oberpartegger", kind:"hof", a:"Villanders", lat:46.62658, lon:11.54458, near:"klausen", add:[25,10], g:[RGRH], sn:RG_HOF,
 s:"Buschenschank am Hang von Villanders über Klausen, ein klassisches Ziel zum Törggelen."},
{k:"obermoser", n:"Obermoserhof", kind:"hof", a:"Feldthurns", lat:46.68093, lon:11.59967, near:"toerggelen", add:[10,5], g:[RGRH], sn:RG_HOF,
 s:"Hofschank in Feldthurns. Gekocht wird mit Fleisch aus eigener Landwirtschaft, mitten im Törggele-Gebiet am Keschtnweg."},
{k:"burgerhof", n:"Burgerhof", kind:"hof", a:"Untereben (Brixen)", lat:46.72297, lon:11.64118, near:"brixen", add:[15,5], g:[RGRH], sn:RG_HOF,
 s:"Buschenschank am Weinberg oberhalb von Brixen, mit Eisacktaler Weißwein aus eigenem Anbau."},
{k:"schnalshuber", n:"Schnalshuberhof", kind:"hof", a:"Oberplars (Algund)", lat:46.68612, lon:11.10311, near:"meran", add:[25,15], g:[RGRH], sn:RG_HOF,
 s:"Buschenschank am Algunder Waalweg bei Meran, schön bei einer Wanderung entlang der Waale."},
{k:"zmailer", n:"Zmailer-Hof", kind:"hof", a:"Schenna", lat:46.68820, lon:11.20907, near:"meran", add:[25,15], g:[RGRH], sn:RG_HOF,
 s:"Hofschank in Schenna über Meran, mit Gerichten aus Fleisch vom eigenen Hof."},
/* Gambero Rosso Ristoranti d'Italia 2027 (Due Forchette, Tre Gamberi) und Michelin 2027, neu aufgenommen */
{k:"terra", n:"Terra – The Magic Place", kind:"fein", a:"Auen (Sarntal)", lat:46.64903, lon:11.33620, near:"jenesien", add:[30,15], g:[RGM2, RGG2],
 s:"Heinrich Schneiders Restaurant auf über 1.600 Metern im Sarntal, mit zwei Michelin-Sternen. Gekocht wird mit Kräutern und Pflanzen aus den Bergen ringsum."},
{k:"castel", n:"Castel fine dining (Hotel Castel)", kind:"fein", a:"Dorf Tirol", lat:46.68664, lon:11.15619, near:"meran", add:[15,10], g:[RGM2, RGG2],
 s:"Gourmetrestaurant mit zwei Michelin-Sternen im Hotel Castel in Dorf Tirol, mit Blick über das Meraner Becken."},
{k:"luisl", n:"Luisl Stube (Schlosswirt Forst)", kind:"fein", a:"Forst (Algund)", lat:46.67818, lon:11.11912, near:"meran", add:[10,5], g:[RGM1, RGG2],
 s:"Kleine Gourmetstube im Schlosswirt Forst bei Algund, gleich neben der Brauerei Forst. Mit Michelin-Stern."},
{k:"alpessenz", n:"Alpessenz (Hotel Bad Schörgau)", kind:"fein", a:"Sarntal", lat:46.62406, lon:11.36253, near:"jenesien", add:[5,0], g:[RGG2],
 s:"Gourmetrestaurant im alten Badhaus Bad Schörgau am Eingang des Sarntals. Küche mit Zutaten aus dem Tal."},
{k:"holzner", n:"Restaurant 1908 (Parkhotel Holzner)", kind:"fein", a:"Oberbozen (Ritten)", lat:46.52777, lon:11.40603, near:"ritten", add:[-20,-5], g:[RGG2],
 s:"Feines Restaurant im Jugendstilhotel Holzner in Oberbozen, direkt an der Bergstation der Rittner Seilbahn."},
{k:"miil", n:"Miil (Gut Kränzelhof)", kind:"fein", a:"Tscherms bei Meran", lat:46.62675, lon:11.14772, near:"meran", add:[5,-5], g:[RGG2],
 s:"Restaurant in einer alten Mühle auf dem Weingut Kränzelhof mit Labyrinth-Garten. Gut zu verbinden mit einer Weinprobe."},
{k:"lapassion", n:"La Passion", kind:"fein", a:"Vöran", lat:46.60537, lon:11.22627, near:"meran", add:[5,0], g:[RGG2],
 s:"Kleines Restaurant im Bergdorf Vöran über dem Etschtal, mit nur wenigen Tischen. Unbedingt reservieren."},
{k:"unterwirt", n:"Der Unterwirt", kind:"fein", a:"Gufidaun (Klausen)", lat:46.64846, lon:11.60145, near:"klausen", add:[15,5], g:[RGG2],
 s:"Gasthaus im Dorf Gufidaun über Klausen, mit feiner Küche und Zimmern. Gut zu verbinden mit Kloster Säben."},
{k:"kleineflamme", n:"Kleine Flamme", kind:"fein", a:"Sterzing", lat:46.89746, lon:11.43186, near:"sterzing", g:[RGG2],
 s:"Restaurant in der Sterzinger Neustadt mit Küche, die Südtirol und Asien verbindet."},
{k:"lampl", n:"Lampl Stube (Hotel Lamm)", kind:"fein", a:"Kastelruth", lat:46.56737, lon:11.55926, near:"seiseralm", add:[-30,-15], g:[RGG2],
 s:"Gourmetstube im Hotel Lamm mitten in Kastelruth, am Weg zur Seiser Alm."},
{k:"pretzhof", n:"Pretzhof", kind:"gast", a:"Tulfer (Pfitsch bei Sterzing)", lat:46.90368, lon:11.50788, near:"sterzing", add:[20,10], g:[RGGG],
 s:"Bergbauernhof und Gasthaus über Sterzing. Die Familie Mair kocht mit Fleisch, Käse und Gemüse vom eigenen Hof. Bei Gambero Rosso unter den besten Trattorien Italiens."},
{k:"lerchner", n:"Lerchner's In Runggen", kind:"gast", a:"St. Lorenzen (Pustertal)", lat:46.77842, lon:11.87718, near:"brixen", add:[40,20], g:[RGGG],
 s:"Gasthaus auf einem Hof bei St. Lorenzen im Pustertal, mit Fleisch aus eigener Haltung. Bei Gambero Rosso unter den besten Trattorien Italiens."},
/* Eigener Tipp, nicht in einem Führer */
{k:"gostnerschwaige", n:"Gostner Schwaige", kind:"huette", a:"Seiser Alm (Saltria)", lat:46.53864, lon:11.63478, near:"seiseralm", add:[20,20], nl:1,
 s:"Almhütte auf der Seiser Alm, bekannt für kreative Almküche mit Kräutern und Käse aus der Umgebung. Von Compatsch zu Fuß oder mit dem Almbus erreichbar. Reservieren lohnt sich."}
];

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

;cityDone("bz", BZ);
})();
