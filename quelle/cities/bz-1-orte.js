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
