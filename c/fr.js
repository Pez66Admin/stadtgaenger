/* Stadtgänger: Stadtdaten Freiburg, aus quelle/cities/fr-1-orte.js, quelle/cities/fr-2-info.js, quelle/cities/fr-3-fuehrer.js, quelle/cities/fr-5-reise.js, quelle/cities/fr_umgebung.js (build.py, Audit B4) */
(function(){ const PREPARED = {push(){}};
/* ---------- Freiburg im Breisgau: Orte (fertig vorbereitete Stadt, Audio-Präfix "fr-") ----------
   Recherche Dez. 2026 mit dem festen Quellen-Mix: Freiburg Tourismus (visit.freiburg.de), Museen Freiburg, Schwarzwald Tourismus,
   Betreiber, Wikipedia, Reiseführer und Stadtblogs. Koordinaten mit OpenStreetMap (Nominatim) und Wikipedia abgeglichen
   (Workflow „Orte prüfen“, quelle/check-fr.json). Das Museum für Stadtgeschichte im Wentzingerhaus ist geschlossen, seine Sammlung
   ist ins Augustinermuseum gezogen, das seit 28.2.2026 wieder ganz geöffnet ist. Preise und Öffnungszeiten nur als Richtwert.
   Feld o = weitere Quellen, daraus wird p.src. */
const FR_VF = ["Freiburg Tourismus", "https://visit.freiburg.de/"];
const FR_ST = ["Schwarzwald Tourismus", "https://www.schwarzwald-tourismus.info/"];
const FR_MU = ["Museen Freiburg", "https://museen.freiburg.de/your-visit"];
const FR_HB = ["Home is where your bag is: Freiburg-Tipps", "https://homeiswhereyourbagis.com/freiburg-breisgau-tipps/"];
const FR_WV = ["Wikivoyage: Freiburg im Breisgau", "https://de.wikivoyage.org/wiki/Freiburg_im_Breisgau"];
const FR = {
  id: "fr", name: "Freiburg", gq: "Freiburg im Breisgau", region: "Baden-Württemberg, Deutschland", alias: ["Freiburg im Breisgau", "Freiburg i. Br.", "Freiburg Breisgau"],
  center: [47.9953, 7.8522], prep: 1,
  catNames: {tempel: "Kirchen & Klöster", kolonial: "Tore & alte Häuser", museum: "Museen", streetart: "Erinnerung & Architektur", essen: "Märkte & Genuss", viertel: "Plätze & Gassen", spaziergang: "Parks, Wasser & Natur", aussicht: "Aussicht"},
  transport: [{n: "Tram & Stadtbus (VAG)", min: 1, max: 15, gm: "transit"}, {n: "Fahrrad", min: 1, max: 12, gm: "bicycling"}, {n: "Taxi", min: 1, max: 20, gm: "driving"}],
  intro: "Freiburg liegt zwischen Schwarzwald und Rhein, ganz im Südwesten von Deutschland. In den Gassen der Altstadt fließen kleine Wasserläufe, die Bächle, und über allem steht der Turm des Münsters. Die Stadt ist jung, sonnig und gemütlich: Studenten sitzen am Augustinerplatz, auf dem Münsterplatz ist fast jeden Morgen Markt, und vom Schlossberg schaust du über die Dächer bis zu den Vogesen. Dazu gibt es badische Küche und Wein aus der Umgebung.",
  pois: [
{id:1, q:"Freiburger Münster", n:"Freiburger Münster", c:"tempel", lat:47.99555, lon:7.85250, m:45, r:3,
 wp:["de:Freiburger Münster"], o:[["Freiburg Tourismus: Münster","https://visit.freiburg.de/en/freiburg-muenster-cathedral"], FR_ST],
 s:"Das Wahrzeichen der Stadt. Um 1200 begann der Bau, und der 116 Meter hohe Turm mit seiner durchbrochenen Spitze aus Stein war schon um 1330 fertig. Innen leuchten mittelalterliche Fenster, die von den Handwerkern der Stadt gestiftet wurden.",
 t:"Während der Gottesdienste kannst du nicht herumgehen, mittags ist oft kurz zu. Für den Turm steigst du 209 Stufen zur Türmerstube hinauf, mittwochs ist er meist geschlossen.",
 l:`## Vor dem Turm
Geh ein paar Schritte zurück und schau nach oben. Der Turm ist 116 Meter hoch, und seine Spitze besteht aus steinernem Maßwerk, durch das du den Himmel siehst. Um 1330 war er fertig. Viele andere große Kirchen bekamen ihre Türme erst im 19. Jahrhundert, die Freiburger hatten ihren schon im Mittelalter. Der Kunsthistoriker Jacob Burckhardt nannte ihn den schönsten Turm auf Erden.

Der Bau begann um 1200, noch unter den Herzögen von Zähringen, die Freiburg gegründet hatten. Zuerst baute man romanisch, mit runden Bögen, dann kam aus Frankreich die Gotik. Über 300 Jahre dauerte es, bis 1513 auch der neue Chor geweiht wurde.

## Die Vorhalle
Schau in der Vorhalle unter dem Turm auf die Wände. Links vom Eingang sind alte Maße in den Stein geritzt: die Länge einer Elle, die Größe eines Brotlaibs, Maße für Getreide. Wer auf dem Markt glaubte, betrogen zu werden, konnte hier nachmessen. Über dem Portal erzählen bemalte Figuren die biblische Geschichte.

## Im Inneren
Drinnen ist es dunkel, und die Fenster leuchten umso mehr. Viele stammen aus der Zeit um 1330. Die Zünfte der Handwerker haben sie bezahlt und ihr Zeichen hinterlassen. Such nach einer Brezel für die Bäcker und nach einem Stiefel für die Schuhmacher.

Den Hochaltar malte Hans Baldung Grien, ein Schüler Albrecht Dürers, von 1512 bis 1516. In der Mitte siehst du die Krönung Marias. In der Weihnachtszeit wird der Altar umgeklappt und zeigt Bilder von der Geburt Jesu.

## Das Wunder von 1944
Am 27. November 1944 zerstörte ein britischer Luftangriff große Teile der Altstadt. Rund um das Münster lagen die Häuser in Trümmern, doch die Kirche blieb fast unversehrt stehen. Die alten Fenster hatte man vorher ausgebaut und in Sicherheit gebracht.

Vergiss nicht, außen die Wasserspeier anzuschauen. Einer an der Südseite streckt dir den nackten Hintern entgegen. Man erzählt, ein Steinmetz habe sich so über seine Auftraggeber geärgert.`},
{id:2, q:"Münsterplatz, Freiburg", n:"Münsterplatz und Münstermarkt", c:"essen", lat:47.99560, lon:7.85310, m:35, r:3, sc:1, fk:["street","snack"], open:"morgens",
 wp:["de:Münsterplatz (Freiburg im Breisgau)"], o:[["Freiburg Tourismus: Münsterplatz","https://visit.freiburg.de/en/muensterplatz-freiburg"], FR_HB],
 s:"Rund um das Münster ist Montag bis Samstag am Vormittag Markt. Auf der Nordseite verkaufen Bauern aus der Region Gemüse, Obst und Käse, auf der Südseite gibt es Blumen, Gewürze und Holzwaren.",
 t:"Probier die „Lange Rote“, eine lange Bratwurst im Brötchen, mit oder ohne Zwiebeln. Der Markt läuft etwa von 7.30 bis 13.30 Uhr, samstags etwas länger.",
 l:`## Der Markt
Der Münsterplatz ist das Wohnzimmer der Freiburger. An jedem Werktag bauen hier am Morgen bis zu hundert Händler ihre Stände auf. Auf der Nordseite stehen vor allem die Bauern aus dem Umland mit dem, was gerade reif ist: Spargel im Frühling, Kirschen vom Kaiserstuhl im Sommer, Kürbisse und Trauben im Herbst.

Dazwischen duftet es nach gebratenen Zwiebeln. Die Lange Rote ist eine Bratwurst ohne Haut, so lang, dass sie weit aus dem Brötchen ragt. Seit etwa 1949 wird sie hier verkauft. Die Verkäufer fragen dich „mit oder ohne?“ und meinen die Zwiebeln.

## Rund um den Platz
Schau dich um: Auf der Südseite steht das rote Historische Kaufhaus, links daneben das Wentzingerhaus und rechts das Palais des Erzbischofs. An der Ecke liegt die Alte Wache von 1733, heute ein Weinhaus, in dem du badischen Wein mit Blick auf das Münster trinkst.

Auf der Nordseite wurden fast alle Häuser 1944 zerstört. Man hat sie nach dem Krieg wieder aufgebaut, schlicht, aber in den alten Maßen. Der Boden ist mit Kieselsteinen aus dem Rhein gepflastert. Hübsch, aber nichts für hohe Absätze.

Anfang Juli wird der Platz zum größten Weinlokal der Stadt, dann ist hier das Freiburger Weinfest.`},
{id:3, q:"Historisches Kaufhaus, Freiburg", n:"Historisches Kaufhaus", c:"kolonial", lat:47.99497, lon:7.85270, m:10, r:3, sc:1,
 wp:["de:Historisches Kaufhaus (Freiburg im Breisgau)"], o:[FR_VF, FR_HB],
 s:"Das tiefrote Haus mit den bunten Dächern auf den Erkern steht gegenüber dem Münster. Um 1530 wurde es fertig. Hier mussten Händler ihre Waren wiegen und verzollen.",
 t:"Am Nachmittag scheint die Sonne auf die Fassade. Wenn das Tor offen ist, wirf einen Blick in den Innenhof.",
 l:`Ein Kaufhaus im heutigen Sinn war das nie. Wer im Mittelalter mit Waren nach Freiburg kam, musste sie zuerst hierher bringen. Die Stadt ließ wiegen, prüfen und kassierte Zoll. Das heutige Haus wurde ab 1520 gebaut und trägt die Jahreszahl 1532.

Schau auf die vier Figuren zwischen den Fenstern. Der Bildhauer Hans Sixt von Staufen schuf sie um 1530. Es sind Habsburger: Kaiser Maximilian I., sein Sohn Philipp der Schöne und dessen Söhne Karl V. und Ferdinand I. Freiburg gehörte über 400 Jahre zu Österreich, und mit diesen Figuren zeigte die Stadt, auf wessen Seite sie stand.

An den Ecken sitzen zwei Erker mit spitzen Dächern aus bunt glasierten Ziegeln. Das Haus überstand den Krieg. Von 1946 bis 1951 tagte hier sogar das Parlament des Landes Baden, das es damals noch gab. Heute finden im Kaisersaal Konzerte und Empfänge statt.`},
{id:4, q:"Wentzingerhaus, Freiburg", n:"Wentzingerhaus", c:"kolonial", lat:47.99488, lon:7.85322, m:8, r:1, sc:1,
 wp:["de:Wentzingerhaus"], o:[FR_VF, ["Schwarzwälder Bote: Ausstellung zieht ins Augustinermuseum","https://www.schwarzwaelder-bote.de/inhalt.ausstellung-zieht-zurueck-ins-augustinermuseum-wentzingerhaus-in-freiburg-ist-noch-bis-ende-dezember-geoeffnet.65daffdf-5a7c-4d50-a0d0-2e6ed397a6f8.html"]],
 s:"Der Künstler Johann Christian Wentzinger baute sich 1761 dieses vornehme Haus direkt am Münsterplatz. Er war Maler, Bildhauer und Architekt, und das Haus war auch Werbung für sein Können.",
 t:"Das Stadtmuseum im Haus ist geschlossen, seine Sammlung ist im Augustinermuseum zu sehen. Die Fassade lohnt trotzdem einen Blick.",
 l:`Johann Christian Wentzinger war der große Barockkünstler im Breisgau. Er konnte alles: malen, Figuren formen, Häuser entwerfen. Und er war geschäftstüchtig. Mit seinem Verdienst baute er sich 1761 ein Haus an der besten Stelle der Stadt, gegenüber dem Münster.

Er heiratete nie und hinterließ sein Vermögen den Armen und Kranken der Stadt. Sein Grabstein vom Alten Friedhof wurde später hierher gebracht.

Viele Jahre erzählte hier das Museum für Stadtgeschichte von Freiburg. Inzwischen ist es geschlossen, und die Stücke sind ins sanierte Augustinermuseum umgezogen. Von außen kannst du das Haus weiter bewundern: die helle Fassade, die geschwungenen Gitter an den Balkonen und das elegante Portal.`},
{id:5, q:"Bertoldsbrunnen, Freiburg", n:"Bertoldsbrunnen und die Bächle", c:"viertel", lat:47.99478, lon:7.84998, m:15, r:3, sc:1,
 wp:["de:Freiburger Bächle"], o:[FR_VF, FR_HB],
 s:"In fast jeder Gasse der Altstadt fließt ein Bächle, ein schmaler Wasserlauf in einer Rinne aus Stein. Am Bertoldsbrunnen, wo sich die Hauptstraßen kreuzen, treffen sich alle Straßenbahnlinien.",
 t:"Pass auf deine Füße auf: Wer aus Versehen ins Bächle tritt, heiratet eine Freiburgerin oder einen Freiburger, so sagt man. Im Sommer kaufen Kinder kleine Holzboote und lassen sie schwimmen.",
 l:`## Das Kreuz der Zähringer
Du stehst an der wichtigsten Kreuzung der Stadt. Seit der Gründung um 1120 treffen sich hier die beiden Hauptstraßen. Der Reiter auf dem Brunnen steht für die Herzöge von Zähringen, die Freiburg gegründet haben. Den alten Brunnen zerstörten die Bomben 1944, der heutige stammt aus den 1960er-Jahren.

## Die Bächle
Etwa 1220 werden die Bächle zum ersten Mal erwähnt, vermutlich sind sie so alt wie die Stadt. Das Wasser kommt aus der Dreisam. Zusammen sind die Bächle fast 16 Kilometer lang, davon laufen gut 6 Kilometer unter der Erde.

Früher waren sie sehr nützlich: Man tränkte damit die Tiere, bewässerte Wiesen und löschte Brände. Heute sind sie vor allem schön, und an heißen Tagen kühlen Menschen ihre Füße darin. Die Stadt beschäftigt eigene Bächleputzer, die sie täglich von Laub und Abfall befreien.

Manchmal sind die Bächle trocken. Im Frühling und im Herbst wird das Wasser für etwa zwei Wochen abgelassen, um sauber zu machen, außerdem bei Frost, bei großer Trockenheit und beim Umzug an der Fasnet.`},
{id:6, q:"Rathausplatz, Freiburg", n:"Rathausplatz mit St. Martin", c:"viertel", lat:47.99616, lon:7.84959, m:20, r:3, sc:1,
 wp:[], o:[FR_VF, FR_HB],
 s:"Ein ruhiger Platz mit Kastanien, Cafés und zwei Rathäusern nebeneinander: dem roten Alten und dem hellen Neuen Rathaus. Gegenüber steht die Kirche St. Martin mit einem Rest ihres Kreuzgangs.",
 t:"Kurz nach zwölf Uhr mittags spielt das Glockenspiel am Neuen Rathaus. Im Alten Rathaus ist die Tourist-Information. Im Advent ist hier das Herz des Weihnachtsmarkts.",
 l:`## Zwei Rathäuser
Das rote Haus ist das Alte Rathaus aus dem 16. Jahrhundert. Daneben steht das Neue Rathaus. Es besteht aus zwei Häusern der Renaissance, in denen früher die Universität untergebracht war. Um 1900 verband man sie mit einem Mittelbau und machte daraus ein Rathaus. Ein Relief zeigt eine Dame mit einem Einhorn.

## Der Mönch und das Schießpulver
Auf dem Brunnen steht ein Mönch mit nachdenklichem Gesicht. Er heißt Berthold Schwarz. Der Legende nach experimentierte er im 14. Jahrhundert als Alchemist und erfand dabei aus Versehen das Schwarzpulver. Heute weiß man, dass das Pulver viel früher in China bekannt war. Ob es Berthold überhaupt gab, ist nicht sicher.

## St. Martin
Die schlichte Kirche gehörte den Franziskanern, einem Orden, der arm leben wollte. Darum hat sie keinen großen Turm wie das Münster. 1944 brannte sie aus und wurde wieder aufgebaut. Geh durch den kleinen Durchgang neben der Kirche, dort ist ein Flügel des alten Kreuzgangs erhalten.`},
{id:7, q:"Haus zum Walfisch, Freiburg", n:"Haus zum Walfisch", c:"kolonial", lat:47.99648, lon:7.85070, m:8, r:2, sc:1,
 wp:["de:Haus zum Walfisch"], o:[FR_VF, FR_ST],
 s:"Ein spätgotisches Bürgerhaus mit rotem Anstrich und einem prächtigen, goldverzierten Portal. Es entstand ab 1514 für den Schatzmeister von Kaiser Maximilian. Später wohnte hier der Gelehrte Erasmus von Rotterdam.",
 t:"Das Haus gehört heute einer Bank und ist nur von außen zu sehen. Filmfans kennen es als Vorbild für die Ballettschule im Horrorfilm „Suspiria“.",
 l:`Jakob Villinger verwaltete das Geld von Kaiser Maximilian I. Das war kein leichter Beruf, denn der Kaiser gab immer mehr aus, als er hatte. Villinger selbst ging es gut. Zwischen 1514 und 1516 ließ er sich dieses Haus bauen. Der Erker über dem Portal gehört zu den schönsten Arbeiten der späten Gotik in der Stadt.

1529 zog ein berühmter Flüchtling ein: Erasmus von Rotterdam, der bekannteste Gelehrte seiner Zeit. In Basel hatte die Reformation gesiegt, und der vorsichtige Erasmus wollte mit dem Streit nichts zu tun haben. Freiburg war katholisch und ruhig. Ganz zufrieden war er nicht. Um die Miete gab es Ärger, und nach zwei Jahren zog er aus.

1944 brannte das Haus völlig aus, nur die Fassade blieb stehen. Dahinter wurde es nach dem Krieg neu gebaut. 1977 machte der Regisseur Dario Argento es berühmt: Für seinen Film „Suspiria“ ließ er die Fassade als Tanzschule voller Hexen nachbauen.`},
{id:8, q:"Martinstor, Freiburg", n:"Martinstor", c:"kolonial", lat:47.99368, lon:7.84893, m:8, r:3, sc:1,
 wp:["de:Martinstor"], o:[["Freiburg Tourismus: Martinstor","https://visit.freiburg.de/en/martinstor-martins-gate"], ["Wikipedia (en): Martinstor","https://en.wikipedia.org/wiki/Martinstor"]],
 s:"Das ältere der beiden erhaltenen Stadttore. Seine Balken stammen aus dem Jahr 1202. Damals war der Turm nur 22 Meter hoch, erst 1901 wurde er auf rund 60 Meter aufgestockt.",
 t:"Lies auf der Stadtseite die Tafel für drei Frauen, die 1599 als Hexen verurteilt wurden. Hinter dem Tor beginnt das Kneipenviertel, das „Bermudadreieck“.",
 l:`## Der Turm, der gewachsen ist
Am Holz kann man das Alter ablesen: Die Balken im Martinstor wurden 1202 gefällt. 1238 taucht der Name zum ersten Mal in einer Urkunde auf. Im Mittelalter war es eines von mehreren Toren in der Stadtmauer, gedrungen und wehrhaft.

Um 1900 wuchs Freiburg schnell. Rundum entstanden hohe Häuser, und die alten Tore wirkten plötzlich klein. Manche wollten sie abreißen. Der Oberbürgermeister Otto Winterer entschied anders. Man sagt, er habe erklärt: Das Dorf hat Dächer, die Stadt hat Türme. 1901 wurde das Tor fast auf das Dreifache erhöht. Gleichzeitig brach man daneben einen zweiten Bogen für die neue Straßenbahn.

## Die Tafel
Auf der Seite zur Innenstadt erinnert eine Tafel an Margarethe Mößmer, Catharina Stadelmenin und Anna Wolffart. Sie wurden 1599 der Hexerei beschuldigt, enthauptet und verbrannt. Alle drei waren Witwen von angesehenen Bürgern.

Und dann ist da noch der Schriftzug eines Schnellrestaurants direkt neben dem Bogen. Die Stadt konnte ihn nicht verhindern, aber sie setzte durch, dass er sich in der Farbe zurückhält.`},
{id:9, q:"Schwabentor, Freiburg", n:"Schwabentor", c:"kolonial", lat:47.99290, lon:7.85412, m:10, r:3, sc:1,
 wp:["de:Schwabentor (Freiburg im Breisgau)"], o:[FR_VF, FR_HB],
 s:"Das Stadttor am Rand des Schlossbergs wurde um 1250 gebaut. Ein großes Bild zeigt einen Kaufmann mit Fuhrwerk. Der Sage nach wollte er mit zwei Fässern voller Geld die ganze Stadt kaufen.",
 t:"Im Turm zeigt ein kleines privates Museum rund 9000 Zinnfiguren, geöffnet nur in der warmen Jahreszeit. Über die Fußgängerbrücke daneben kommst du direkt auf den Schlossberg.",
 l:`## Der Schwabe mit den Fässern
Durch dieses Tor verließ man die Stadt in Richtung Schwarzwald und Schwaben. Auf der Stadtseite siehst du einen Kaufmann mit seinem Wagen. Dazu erzählt man sich eine Geschichte: Ein reicher Schwabe hörte, wie schön Freiburg sei, und reiste mit zwei Fässern voll Gold an, um die Stadt zu kaufen. Die Freiburger lachten ihn aus. Zum Beweis öffnete er die Fässer, und darin waren nur Sand und Kies. Seine kluge Frau hatte das Geld vorher herausgenommen.

## Der kleine Mann am Bogen
Schau auf den Schlussstein im Torbogen. Dort sitzt eine kleine Figur, die sich einen Dorn aus dem Fuß zieht. Sie war als Mahnung an die Reisenden gedacht, nicht vom rechten Weg abzukommen.

Auf der anderen Seite des Turms ist der heilige Georg gemalt, der Schutzpatron der Stadt, wie er den Drachen tötet. 1901 wurde auch dieses Tor umgebaut und bekam einen Treppengiebel. Der ist später wieder verschwunden, heute trägt der Turm eine schlichtere Haube.`},
{id:10, q:"Oberlinden, Freiburg", n:"Oberlinden und der Rote Bär", c:"viertel", lat:47.99335, lon:7.85402, m:12, r:2, sc:1, fk:["lokal"],
 wp:[], o:[FR_VF, FR_WV],
 s:"Ein kleiner Platz mit einer alten Linde und einem Brunnen, kurz vor dem Schwabentor. Hier steht der Rote Bär, der als eines der ältesten Gasthäuser Deutschlands gilt.",
 t:"Setz dich an den Brunnen unter die Linde. Von hier gehen drei der schönsten Gassen ab: Salzstraße, Herrenstraße und Konviktstraße.",
 l:`Unter der Linde treffen sich zwei alte Straßen, die Salzstraße und die Herrenstraße. Auf der einen kam das Salz in die Stadt, in der anderen wohnten die Herren vom Münster, also die Geistlichen.

Das rote Haus gegenüber ist der Rote Bär. Seine Wirte lassen sich bis ins Jahr 1311 zurückverfolgen, die Mauern im Keller sind noch älter. Darum nennt er sich das älteste Gasthaus Deutschlands. Diesen Titel beanspruchen auch andere, aber über 700 Jahre Gastfreundschaft sind auf jeden Fall beachtlich.

In der Mitte des Platzes plätschert ein Brunnen mit einer Marienfigur. An warmen Abenden sitzen hier Leute mit einem Eis, während die Straßenbahn vorsichtig durch das Schwabentor fährt.`},
{id:11, q:"Konviktstraße, Freiburg", n:"Konviktstraße", c:"viertel", lat:47.99415, lon:7.85460, m:15, r:2, sc:1,
 wp:["de:Konviktstraße (Freiburg im Breisgau)"], o:[["Freiburg Tourismus: Freiburg zu Fuß","https://visit.freiburg.de/en/discover/outdoor-activities/exploring-freiburg-on-foot"], FR_HB],
 s:"Die vielleicht schönste Gasse der Altstadt, leicht gebogen und voller kleiner Läden, Galerien und Weinstuben. Im Frühling hängen die blauen Blüten der Glyzinien quer über die Straße.",
 t:"Die Glyzinien, hier Blauregen genannt, blühen meist ab Ende April oder im Mai. Am schönsten ist die Gasse am frühen Abend.",
 l:`So alt, wie sie aussieht, ist die Konviktstraße nicht überall. Früher wohnten hier Handwerker in engen Häusern. Nach dem Krieg war vieles kaputt oder verfallen, und man dachte an Abriss. In den 1970er-Jahren entschied sich die Stadt für einen anderen Weg. Alte Häuser wurden gerettet, und in die Lücken kamen neue, die sich anpassen: schmal, mit steilen Dächern, jedes ein bisschen anders.

Das Parkhaus der Schlossberggarage liegt versteckt gleich dahinter. Kaum jemand bemerkt es. Die Straße wurde zum Vorbild dafür, wie man eine Altstadt behutsam erneuert.

Über der Gasse sind Seile gespannt, an denen die Glyzinien wachsen. Wenn sie blühen, gehst du unter einem duftenden blauen Dach. In der Gasse liegt auch die Wolfshöhle, eines der Sternerestaurants der Stadt.`},
{id:12, q:"Augustinermuseum, Freiburg", n:"Augustinermuseum", c:"museum", lat:47.99385, lon:7.85290, m:90, r:3, rain:1,
 wp:["de:Augustinermuseum"], o:[FR_MU, ["artline: Augustinermuseum wieder ganz geöffnet","https://artline.org/2026/02/26/nach-20-jaehriger-sanierung-wird-das-freiburger-augustinermuseum-wieder-ganz-geoeffnet/"]],
 s:"Das wichtigste Museum der Stadt liegt in einem alten Kloster. Hier stehst du Auge in Auge mit den originalen Steinfiguren vom Münsterturm. Seit Februar 2026 ist das Haus nach über 20 Jahren Umbau wieder ganz geöffnet.",
 t:"Dienstag bis Sonntag 10 bis 17 Uhr, freitags bis 19 Uhr. Das Ticket gilt am selben Tag auch in den anderen städtischen Museen. Unter 27 Jahren ist der Eintritt frei.",
 l:`## Die Kirche als Saal
Wo heute Kunst steht, beteten früher die Augustinermönche. Die ehemalige Klosterkirche wurde so umgebaut, dass du in einem hohen, hellen Saal stehst. An den Seiten ragen riesige Propheten aus Sandstein auf. Sie standen viele Jahrhunderte hoch oben am Münsterturm. Dort sind heute Kopien, weil Regen und Abgase den Stein zerfressen. Hier unten siehst du die Gesichter so nah, wie sie nur die Steinmetze kannten.

Eine Treppe höher schauen dich die Wasserspeier an: Fratzen, Tiere und Fabelwesen.

## Bilder aus dem Mittelalter
Zur Sammlung gehören Werke von Hans Baldung Grien, der auch den Hochaltar im Münster malte, dazu von Lucas Cranach und Matthias Grünewald. Alte Glasfenster aus dem Münster leuchten hier auf Augenhöhe. Unter dem Dach hängen Gemälde aus dem 19. Jahrhundert, viele mit Landschaften und Menschen aus dem Schwarzwald.

## Im Kloster
Am 28. Februar 2026 wurde auch das frühere Wohngebäude der Mönche eröffnet. Hier erzählt das Museum jetzt die Geschichte der Stadt, dazu kommen die Schwarzwaldsammlung und die Welte-Orgel. Die Freiburger Firma Welte baute um 1900 Orgeln und Klaviere, die ganz von allein spielten. Das war damals eine Weltsensation.

Ein Raum fragt nach Umbrüchen, von der Badischen Revolution 1848 bis zum Widerstand gegen das Atomkraftwerk Wyhl in den 1970er-Jahren. Dieser Protest hat Freiburg zur grünen Stadt gemacht.`},
{id:13, q:"Augustinerplatz, Freiburg", n:"Augustinerplatz", c:"viertel", lat:47.99376, lon:7.85215, m:15, r:2, sc:1,
 wp:[], o:[["Freiburg Tourismus: Schneckenvorstadt","https://visit.freiburg.de/en/discover/shopping/shopping-highlights/shopping-in-the-district-schneckenvorstadt"], FR_HB],
 s:"An warmen Abenden sitzt hier halb Freiburg auf den Stufen, mit einem Eis oder einer Flasche Wein. Der abfallende Platz zwischen Museum und Gerberau wirkt fast wie in Italien.",
 t:"Komm zum Sonnenuntergang. Spät am Abend leuchtet die „Säule der Toleranz“ rot, dann bitte leise sein, denn rundum schlafen Menschen.",
 l:`Der Augustinerplatz ist eine Bühne ohne Programm. Studenten, Familien und Touristen setzen sich auf die Stufen, jemand spielt Gitarre, Kinder springen über das Bächle. Hinter dir liegt das Augustinermuseum, unten siehst du ein Stück der alten Stadtmauer und die Dächer der Gerberau.

Der Platz ist so beliebt, dass es Streit gab. Die Anwohner wollten schlafen, die anderen feiern. Die Stadt fand eine ungewöhnliche Lösung: die Säule der Toleranz. Am Abend leuchtet sie grün. Später wechselt sie die Farbe, und wenn sie nach 23 Uhr rot ist, soll es ruhig werden. Ganz gelöst hat das den Streit nicht, aber die Säule gehört längst zum Platz.

Von hier gehst du in wenigen Schritten hinunter in die Gerberau, zum Biergarten Feierling oder weiter zum Schwabentor.`},
{id:14, q:"Fischerau, Freiburg", n:"Gerberau, Fischerau und Insel", c:"viertel", lat:47.99294, lon:7.85328, m:25, r:3, sc:1,
 wp:[], o:[["Freiburg Tourismus: Schneckenvorstadt","https://visit.freiburg.de/en/discover/shopping/shopping-highlights/shopping-in-the-district-schneckenvorstadt"], FR_HB],
 s:"Das alte Viertel der Gerber, Fischer und Müller. Zwischen schmalen Häusern fließt der Gewerbekanal, darum heißt die Ecke auch Klein-Venedig. Heute gibt es hier Antiquitäten, Cafés und kleine Läden.",
 t:"Such im Kanal das steinerne Krokodil, das den Kopf aus dem Wasser streckt. Auf der „Insel“ hinter der Gerberau ist es besonders still.",
 l:`## Handwerk am Wasser
Die Straßennamen verraten, wer hier lebte. In der Gerberau verarbeiteten Gerber Tierhäute zu Leder. In der Fischerau wohnten Fischer, die in Dreisam und Rhein fischten. Beide brauchten Wasser. Der Gewerbekanal, ein Seitenarm der Dreisam, trieb außerdem Mühlen und Schleifen an. Beim Gerben stank es fürchterlich, darum lag das Viertel vor der eigentlichen Stadt, in der Schneckenvorstadt.

In Freiburg wurden früher auch Edelsteine geschliffen, vor allem Granat und Bergkristall. Viele Schleifmühlen standen an diesem Kanal.

## Das Krokodil
Beugst du dich über das Geländer, entdeckst du vielleicht ein Krokodil. Keine Angst, es ist aus Stein. Kinder werfen ihm gern Blumen oder Blätter zu.

## Die Insel
Geh über eine der kleinen Brücken auf die Insel. Rund um die alte Ölmühle stehen Häuser mit Blumen vor den Fenstern, und du hörst fast nur das Wasser rauschen.`},
{id:15, q:"Museum Natur und Mensch, Freiburg", n:"Museum Natur und Mensch", c:"museum", lat:47.99333, lon:7.85160, m:60, r:1, rain:1,
 wp:[], o:[FR_MU, FR_VF],
 s:"Im früheren Kloster Adelhausen geht es um Steine, Tiere und Kulturen aus aller Welt. Besonders beliebt ist es bei Familien, im Frühling schlüpfen hier echte Küken.",
 t:"Dienstag bis Sonntag 10 bis 17 Uhr, dienstags bis 19 Uhr. Schau auch auf den Adelhauser Platz mit seinem Brunnen und den alten Bäumen.",
 l:`Im Kloster Adelhausen lebten bis ins 19. Jahrhundert Dominikanerinnen. Nach ihnen kamen eine Schule und schließlich das Museum. Die Räume sind noch immer ruhig und klar.

Du findest Edelsteine und Mineralien aus dem Schwarzwald, ausgestopfte Tiere, die hier leben, und ein ganzes Bienenvolk hinter Glas, wenn die Jahreszeit passt. Rund um Ostern sitzen Kinder mit großen Augen vor dem Brutkasten und warten, dass ein Küken schlüpft.

Zum Museum gehört auch eine Sammlung mit Gegenständen aus Afrika, Asien, Amerika und Ozeanien. Viele kamen in der Kolonialzeit nach Freiburg. Das Museum erforscht heute, wie sie hierher gelangt sind, und hat menschliche Überreste an die Herkunftsländer zurückgegeben.`},
{id:16, q:"Museum für Neue Kunst, Freiburg", n:"Museum für Neue Kunst", c:"museum", lat:47.99277, lon:7.85232, m:50, r:1, rain:1, g:1,
 wp:["de:Museum für Neue Kunst (Freiburg im Breisgau)"], o:[FR_MU, FR_VF],
 s:"In einer alten Mädchenschule hängt Kunst vom Expressionismus bis heute. Ein kleines, feines Haus mit Bildern der Neuen Sachlichkeit und Werken des Freiburgers Julius Bissier.",
 t:"Dienstag bis Sonntag 10 bis 17 Uhr, donnerstags bis 19 Uhr. Mit dem Tagesticket vom Augustinermuseum schon bezahlt.",
 l:`Das Haus sieht noch immer aus wie eine Schule aus der Zeit um 1900, mit breiten Treppen und hohen Fenstern. In den ehemaligen Klassenzimmern hängen Bilder aus der ersten Hälfte des 20. Jahrhunderts, einer Zeit voller Umbrüche.

Ein Schwerpunkt liegt auf dem Expressionismus mit seinen kräftigen Farben und auf der Neuen Sachlichkeit der 1920er-Jahre, die die Welt kühl und genau malte. Ein eigener Platz gehört Julius Bissier, der 1893 in Freiburg geboren wurde. Seine zarten Tuschebilder erinnern an japanische Schriftzeichen.

Dazu kommen wechselnde Ausstellungen mit Kunst von heute. Es ist selten voll. Du kannst dir also in Ruhe ein einziges Bild aussuchen und lange davor stehen bleiben.`},
{id:17, q:"Markthalle, Grünwälderstraße, Freiburg", n:"Markthalle", c:"essen", lat:47.99375, lon:7.84969, m:45, r:2, rain:1, fk:["snack","street","lokal"],
 wp:[], o:[FR_VF, FR_HB],
 s:"Unter einem Glasdach kochen rund zwanzig Stände Gerichte aus aller Welt: indisch, afghanisch, italienisch, brasilianisch und natürlich badisch. Man isst im Stehen an hohen Tischen, laut, eng und gesellig.",
 t:"Mittags ist es am lebhaftesten. Freitag und Samstag hat die Halle bis Mitternacht offen, sonntags ist zu. Der Eingang liegt versteckt, einer in der Grünwälderstraße, einer nahe beim Martinstor.",
 l:`Von außen siehst du kaum mehr als einen Durchgang. Drinnen öffnet sich eine Halle voller Düfte. An einem Stand brutzelt Fisch, am nächsten dampft ein Curry, daneben werden Oliven und Käse verkauft. Du holst dir etwas, suchst dir einen Platz am Stehtisch und kommst mit den Nachbarn ins Gespräch.

In dem Gebäude hatte früher eine Zeitung ihren Betrieb. Heute treffen sich hier mittags Verkäuferinnen, Studenten und Professoren. Am Freitag- und Samstagabend wird die Halle zum Treffpunkt für ein Glas Wein oder Sekt, bevor es weitergeht.

Ein guter Ort, wenn sich die Gruppe nicht einig wird, worauf sie Lust hat, oder wenn es draußen regnet.`},
{id:18, q:"Platz der Alten Synagoge, Freiburg", n:"Platz der Alten Synagoge", c:"streetart", lat:47.99470, lon:7.84610, m:15, r:2, sc:1,
 wp:["de:Platz der Alten Synagoge"], o:[FR_VF, FR_HB],
 s:"Der große Platz zwischen Theater und Universität. Ein flaches Wasserbecken zeigt den Grundriss der Synagoge, die hier stand, bis SS und SA sie in der Nacht zum 10. November 1938 niederbrannten.",
 t:"Das Becken ist ein Mahnmal, kein Planschbecken. Ein kleines Modell aus Bronze zeigt, wie die Synagoge aussah.",
 l:`Hier stand seit 1870 die Synagoge der Freiburger Juden. In der Nacht vom 9. auf den 10. November 1938 legten Männer der SS und SA Feuer. Noch am selben Tag wurde die Ruine gesprengt. Knapp zwei Jahre später, am 22. Oktober 1940, wurden die Juden aus Freiburg und ganz Baden in das Lager Gurs in Südfrankreich verschleppt. Viele starben dort oder wurden später in Auschwitz ermordet.

Lange fuhr der Verkehr über die Stelle. 2017 wurde der Platz neu gestaltet. Seither zeichnet das dunkle Wasserbecken die Umrisse der Synagoge nach. Beim Bau stieß man auf Reste der alten Fundamente. Es gab heftige Diskussionen, ob man sie sichtbar lassen soll. Sie liegen heute geschützt unter der Erde.

Auch das Becken selbst wird diskutiert. An heißen Tagen laufen Kinder hindurch, manche finden das unpassend, andere sehen darin Leben an einem Ort des Todes. Bleib einen Moment stehen und mach dir selbst ein Bild.`},
{id:19, q:"Universitätsbibliothek, Freiburg", n:"Universität und Bibliothek", c:"streetart", lat:47.99400, lon:7.84510, m:15, r:2, sc:1,
 wp:["de:Universitätsbibliothek Freiburg"], o:[FR_VF, FR_WV],
 s:"Die Bibliothek sieht aus wie ein geschliffener schwarzer Diamant. In den schrägen Wänden aus Glas und Stahl spiegeln sich Theater, Wolken und alte Universität. Architekt war das Büro Degelo aus Basel.",
 t:"Auch Gäste dürfen hinein, das Café im Erdgeschoss ist für alle da. Gegenüber lohnt das Kollegiengebäude I mit seinem Jugendstil-Turm.",
 l:`Freiburg ist seit 1457 Universitätsstadt. Gegründet wurde die Hochschule von einem Habsburger, Erzherzog Albrecht VI. Über 20.000 Menschen studieren hier, und ohne sie wäre die Stadt eine andere.

2015 bekam die Bibliothek ihr neues Gebäude. Es ist mutig und hat gleich Ärger gemacht: Bei tiefer Sonne blendete die Fassade die Autofahrer, und ab und zu lösten sich Teile. Viele Freiburger lieben sie trotzdem, denn sie zeigt je nach Licht ein anderes Gesicht.

Gegenüber steht das Kollegiengebäude I aus rotem Sandstein, um 1910 gebaut. Vor dem Eingang sitzen Homer und Aristoteles aus Bronze. Über der Wand liest du den Satz „Die Wahrheit wird euch frei machen“. Er bekam nach der Zeit des Nationalsozialismus einen bitteren Beigeschmack. Im Haus erinnert die Universität an die Weiße Rose: Hans Scholls Freund und Mitstreiter Willi Graf war mehrmals hier, um Verbündete zu suchen.`},
{id:20, q:"Dokumentationszentrum Nationalsozialismus, Freiburg", n:"Dokumentationszentrum Nationalsozialismus", c:"museum", lat:47.99679, lon:7.84735, m:75, r:2, rain:1,
 wp:[], o:[FR_MU, ["Freiburg Tourismus: Dokumentationszentrum","https://visit.freiburg.de/en/dokumentationszentrum-nationalsozialismus"], ["Jüdische Allgemeine: NS-Dokumentationszentrum öffnet","https://www.juedische-allgemeine.de/politik/bundesweit-einzigartig-ns-dokumentationszentrum-oeffnet"]],
 s:"Wie wurde aus einer gemütlichen Stadt eine nationalsozialistische? Das Zentrum erzählt es auf drei Ebenen, von 1918 bis heute. Im Keller ist ein alter Luftschutzraum erhalten, ein stiller Raum erinnert an die Opfer.",
 t:"Der Eintritt ist frei. Dienstag bis Sonntag 10 bis 17 Uhr, dienstags bis 19 Uhr. Nimm dir mindestens eine Stunde und mach danach eine Pause an der frischen Luft.",
 l:`Das Haus am Rotteckring wurde in der NS-Zeit als Verkehrsamt gebaut. Hier warb die Stadt um Touristen, während sie gleichzeitig Menschen ausgrenzte und verfolgte. Heute ist genau das sein Thema.

Die Ausstellung geht der Zeit nach. Sie beginnt nach dem Ersten Weltkrieg, zeigt, wie die Nationalsozialisten in Freiburg an die Macht kamen, wer mitmachte und wer sich wehrte. Du lernst einzelne Menschen kennen, Nachbarn, Lehrer, Geschäftsleute. So wird aus großer Geschichte etwas, das hier vor der Haustür geschah.

Im Untergeschoss liegt ein erhaltener Luftschutzraum. Dort denkt man an die Nacht des 27. November 1944, als in Freiburg fast 3000 Menschen durch Bomben starben. Der Gedenkraum nennt die Menschen, die verfolgt und ermordet wurden.

Am Ende steht die Frage, was das alles mit uns heute zu tun hat. Ein wichtiger, gut gemachter Ort.`},
{id:21, q:"Colombischlössle, Freiburg", n:"Colombischlössle", c:"museum", lat:47.99773, lon:7.84616, m:45, r:1, rain:1,
 wp:["de:Colombischlössle"], o:[FR_MU, FR_VF],
 s:"Eine verspielte Villa im Stil englischer Schlösser, umgeben von einem kleinen Park mit Weinreben. Drinnen zeigt das Archäologische Museum Schätze der Kelten, Römer und Alemannen aus der Region.",
 t:"Dienstag bis Sonntag 10 bis 17 Uhr, mittwochs bis 19 Uhr. Auch ohne Museum lohnt das Treppenhaus unter der Glaskuppel. Der Park liegt auf dem Weg vom Bahnhof in die Altstadt.",
 l:`Um 1860 ließ sich eine Gräfin mit spanischen Wurzeln, Antonia Gertrudis de Zea Bermúdez y Colombi, diese Villa bauen. Von ihr hat das Schlösschen seinen Namen. Spitze Bögen, Zinnen und Erker waren damals große Mode, man träumte vom Mittelalter.

Der Hügel, auf dem es steht, ist ein Rest der Festung, die der französische Baumeister Vauban im 17. Jahrhundert rund um Freiburg anlegte. Heute wachsen hier Weinreben, mitten in der Stadt.

Im Inneren führt eine gusseiserne Treppe unter einer Glaskuppel nach oben. Das Museum erzählt von den Menschen, die lange vor der Stadt hier lebten: Steinzeitjäger, keltische Fürsten mit goldenem Schmuck, Römer, die im Markgräflerland Wein und Thermen liebten, und schließlich die Alemannen.`},
{id:22, q:"Schlossbergturm, Freiburg", n:"Schlossbergturm", c:"aussicht", lat:47.99505, lon:7.86197, m:50, r:2, sc:1,
 wp:["de:Schlossbergturm"], o:[["Wikipedia: Schlossberg","https://de.wikipedia.org/wiki/Schlossberg_(Freiburg_im_Breisgau)"], FR_HB],
 s:"Der luftige Turm aus langen Holzstämmen und Stahl steht auf der Kuppe des Schlossbergs. Oben schaust du rundum: auf die Altstadt, den Schwarzwald, den Kaiserstuhl und bei klarer Sicht bis zu den Vogesen.",
 t:"Von der Bergstation der Schlossbergbahn sind es etwa 15 Minuten durch den Wald. Der Turm ist offen gebaut und schwankt ein wenig, nichts bei starkem Wind oder Höhenangst.",
 l:`Seit 2002 steht der Turm auf dem Salzbüchsle, dem höchsten Teil des Schlossbergs. Schlanke Stämme aus Holz stützen eine Wendeltreppe aus Stahl. Auf vielen Stufen liest du Namen, denn Bürger haben den Turm mit Spenden mitfinanziert.

Unter dir im Wald liegen die Reste einer riesigen Festung. Schon um 1091 bauten die Zähringer hier eine Burg, bevor es die Stadt gab. Im 17. Jahrhundert eroberten die Franzosen Freiburg, und ihr Baumeister Vauban verwandelte den ganzen Berg in eine Festung. Als sie 1745 abzogen, sprengten sie alles so gründlich, dass kaum etwas übrig blieb. Achte unterwegs auf Gräben und Mauerreste zwischen den Bäumen.

Oben auf der Plattform verstehst du die Lage der Stadt. Im Osten beginnt gleich hinter den letzten Häusern der Schwarzwald, im Westen öffnet sich die Rheinebene mit dem Kaiserstuhl, einem alten Vulkan, und dahinter liegt schon Frankreich.`},
{id:23, q:"Kanonenplatz, Freiburg", n:"Kanonenplatz", c:"aussicht", lat:47.99330, lon:7.85720, m:30, r:3, sc:1,
 wp:["de:Schlossberg (Freiburg im Breisgau)"], o:[FR_VF, FR_HB],
 s:"Der beste Platz für den Sonnenuntergang. Von der alten Kanonenstellung am Schlossberg siehst du das Münster fast zum Greifen nah, dahinter die Rheinebene und die Vogesen.",
 t:"Vom Schwabentor in etwa 15 Minuten zu Fuß. An Sommerabenden wird es voll, ruhiger ist es etwas weiter oben an der Ludwigshöhe. Der Biergarten Kastaniengarten liegt auf dem Weg.",
 l:`Wo heute Paare auf der Mauer sitzen, standen früher Kanonen. Der Platz war Teil der Festung, die Vauban von 1677 an für König Ludwig XIV. von Frankreich bauen ließ. Die Geschütze zielten nicht nur auf Feinde von außen, sie hielten auch die Stadt in Schach.

Heute ist die Aussicht friedlich. Vor dir steht das Münster, und du schaust auf halber Höhe zum Turm hinüber. Links siehst du das Schwabentor, die Dächer der Wiehre und die beiden Türme der Johanneskirche. Am Horizont liegen die Vogesen, und davor hebt sich der Kaiserstuhl aus der Ebene.

Bleib, bis die Lichter angehen. Der Rückweg führt am Kastaniengarten vorbei, wo du unter alten Bäumen ein Bier oder einen Wein mit Blick auf die Stadt trinkst.`},
{id:24, q:"Stadtgarten, Freiburg", n:"Stadtgarten und Schlossbergbahn", c:"spaziergang", lat:47.99800, lon:7.85750, m:25, r:2, sc:1,
 wp:["de:Stadtgarten (Freiburg im Breisgau)"], o:[FR_VF, FR_HB],
 s:"Ein kleiner Park mit Rosen, Teich und alten Bäumen, nur ein paar Schritte vom Münster. Von hier fährt die Schlossbergbahn in drei Minuten auf den Schlossberg.",
 t:"Eine Fußgängerbrücke verbindet die Altstadt mit dem Park. Die Bahn fährt bis in den Abend, dienstags meist kürzer. Wer gut zu Fuß ist, geht hinauf und fährt hinunter oder umgekehrt.",
 l:`Der Stadtgarten entstand Ende des 19. Jahrhunderts, als Freiburg eine beliebte Stadt für wohlhabende Ruheständler wurde. Man spazierte, hörte Konzerte und bewunderte die Blumen. Nach den Zerstörungen des Krieges wurde er neu angelegt.

Heute liegen im Sommer Studenten auf der Wiese, Kinder füttern Enten, und in der Konzertmuschel wird Musik gemacht. Eine Plastik im Park erinnert an einen Erpel. Am Abend des Bombenangriffs im November 1944 soll er so laut geschnattert haben, dass Menschen gewarnt wurden und in die Keller liefen. Die Freiburger haben ihm ein Denkmal gesetzt.

Am Rand des Parks startet die Schlossbergbahn, ein Schrägaufzug, der 2008 die alte Seilbahn ersetzt hat. Sie überwindet auf 262 Metern Strecke gut 70 Höhenmeter. Oben bist du gleich am Restaurant, und zum Turm sind es noch etwa 15 Minuten.`},
{id:25, q:"Alter Friedhof, Freiburg", n:"Alter Friedhof", c:"spaziergang", lat:48.00080, lon:7.85710, m:35, r:2, sc:1, g:1,
 wp:["de:Alter Friedhof (Freiburg im Breisgau)"], o:[FR_VF, FR_WV],
 s:"Ein verwunschener Park mit moosigen Grabsteinen unter alten Bäumen. Bestattet wird hier seit 1872 niemand mehr. Berühmt ist das Grab der schlafenden Caroline Walter, auf dem fast jeden Tag frische Blumen liegen.",
 t:"Das Grab von Caroline Walter findest du an der Mauer. Zehn Minuten vom Münster und doch fast immer still. Bitte respektvoll bleiben, es ist noch immer ein Friedhof.",
 l:`## Ein Garten der Erinnerung
1683 legten die Freiburger hier einen Friedhof an, weil die Franzosen den alten für ihre Festung brauchten. Fast 200 Jahre lang wurden die Bürger der Stadt hier begraben. Seit 1872 ist er geschlossen, und die Natur hat sich vieles zurückgeholt. Efeu rankt über Engel und Säulen, Vögel singen, Nachbarn lesen auf den Bänken.

Du findest Gräber von Professoren, Handwerkern und Adeligen, darunter ein Bruder des französischen Revolutionärs Mirabeau, der vor der Revolution hierher geflohen war.

## Die Schlafende
Das bekannteste Grab gehört Caroline Walter. Sie starb 1867 mit nur 17 Jahren. Der Bildhauer zeigte sie so, wie man sie gefunden haben soll: auf dem Bett liegend, beim Lesen eingeschlafen, das Buch rutscht ihr aus der Hand. Seit damals liegen fast täglich frische Blumen bei ihr. Wer sie bringt, weiß niemand. Man erzählt von einem Lehrer, der in sie verliebt war und nach seinem Tod Geld für die Blumen hinterließ. Vielleicht sind es auch einfach Menschen, denen die Geschichte ans Herz geht.

In der Vorhalle der kleinen Michaelskapelle ist ein Totentanz gemalt. Der Tod holt sie alle, Kinder und Kaiser.`},
{id:26, q:"Wiwilíbrücke, Freiburg", n:"Wiwilíbrücke (Blaue Brücke)", c:"streetart", lat:47.99601, lon:7.84000, m:12, r:1, sc:1, g:1,
 wp:["de:Wiwilíbrücke"], o:[FR_VF, FR_WV],
 s:"Die leuchtend blaue Eisenbrücke über den Gleisen gehört nur Radfahrern und Fußgängern. Sie führt vom Bahnhof ins Viertel Stühlinger, und im Abendlicht siehst du die Türme der Herz-Jesu-Kirche.",
 t:"Junge Leute klettern abends gern auf die Bögen. Mach das nicht nach, es ist gefährlich. Der Blick vom Weg aus ist genauso schön.",
 l:`Seit über 130 Jahren verbindet die Brücke die Innenstadt mit dem Stühlinger. Früher rollten hier Autos, seit den 1990er-Jahren dürfen nur noch Räder und Fußgänger hinüber. Täglich sind es viele Tausend. Kaum ein Ort zeigt besser, dass Freiburg eine Fahrradstadt ist.

Ihren Namen hat sie von Wiwilí, der Partnerstadt in Nicaragua. In den 1980er-Jahren halfen dort Freiburger beim Aufbau, und einige verloren im Bürgerkrieg ihr Leben.

Schau genau auf das Geländer. Dort liegt ein Mantel aus Bronze, als hätte ihn jemand vergessen. Er erinnert an den 22. Oktober 1940, als die Freiburger Juden zum Bahnhof gebracht und von hier in das Lager Gurs verschleppt wurden.`},
{id:27, q:"Herz-Jesu-Kirche, Freiburg", n:"Herz-Jesu-Kirche und Stühlinger", c:"tempel", lat:47.99705, lon:7.83700, m:20, r:1, g:1,
 wp:["de:Herz-Jesu-Kirche (Freiburg im Breisgau)"], o:[["Freiburg Tourismus: Bummel durch den Stühlinger","https://visit.freiburg.de/en/sauntering-through-stuehlinger/cool-neighbourhood-with-artistic-flair"], FR_WV],
 s:"Die Kirche mit den zwei ungleich wirkenden, spitzen Türmen steht im bunten Viertel Stühlinger. Auf dem Platz davor ist Markt, und in den Straßen rundum findest du Cafés, Ateliers und kleine Bars.",
 t:"Geh über die Blaue Brücke hin und durch die Klarastraße weiter. Am Nachmittag und am frühen Abend ist das Viertel am schönsten.",
 l:`Der Stühlinger entstand im 19. Jahrhundert auf der falschen Seite der Gleise, wie man damals sagte. Hier wohnten Eisenbahner und Arbeiter. In den 1890er-Jahren bekamen sie eine eigene große Kirche, gebaut vom Architekten Max Meckel. Mit ihren zwei hohen Türmen wirkt sie fast wie ein kleiner Dom vom Rhein.

Heute wohnen im Stühlinger Studenten, Familien und Künstler. In den Seitenstraßen haben Ateliers und Werkstätten geöffnet, es gibt Lastenräder vor den Türen und Cafés, in denen man den halben Tag sitzen kann.

Der Kirchplatz mit seinen großen Bäumen ist das Zentrum des Viertels. Hier wird Boule gespielt, und an Markttagen verkaufen Bauern Gemüse, Brot und Blumen.`},
{id:28, q:"Johanneskirche, Freiburg", n:"Johanneskirche und Wiehre", c:"tempel", lat:47.98893, lon:7.84697, m:25, r:1, sc:1,
 wp:["de:Johanneskirche (Freiburg im Breisgau)"], o:[FR_VF, FR_WV],
 s:"Zwei mächtige Türme an der Dreisam markieren den Eingang zur Wiehre, dem Viertel der schönen Altbauten. Die Kirche wurde Ende des 19. Jahrhunderts im Stil der Romanik gebaut.",
 t:"Spazier danach durch die Straßen südlich der Kirche, etwa Goethestraße und Lorettostraße. Dort stehen die prächtigsten Häuser mit Erkern, Türmchen und Vorgärten.",
 l:`Die Wiehre war ein Dorf, bevor sie Stadtteil wurde. Ende des 19. Jahrhunderts wuchs hier ein Wohnviertel für Beamte, Professoren und reiche Pensionäre, die das milde Klima schätzten. Sie wollten eine passende Kirche, und der Architekt Josef Durm entwarf sie mit rundem Bogen, rotem und hellem Stein und zwei hohen Türmen.

Weil in der Wiehre wenige Bomben fielen, siehst du hier, wie Freiburg um 1900 aussah. In den Straßen reihen sich Villen und Mietshäuser aneinander, jedes mit eigenem Schmuck: Köpfe über der Tür, geschnitzte Balkone, bunte Fenster.

Unter der Brücke vor der Kirche fließt die Dreisam. An warmen Tagen sitzen hier Leute auf den Ufersteinen und halten die Füße ins Wasser. Der Weg am Fluss entlang führt nach Osten bis in den Schwarzwald.`},
{id:29, q:"Alter Wiehrebahnhof, Freiburg", n:"Alter Wiehrebahnhof", c:"viertel", lat:47.98481, lon:7.85357, m:30, r:1, sc:1, g:1, fk:["cafe"],
 wp:[], o:[["Freiburg Tourismus: Alter Wiehrebahnhof","https://visit.freiburg.de/en/alter-wiehrebahnhof"], FR_WV],
 s:"Hier hielten bis 1934 die Züge in den Schwarzwald. Heute ist der alte Bahnhof ein Treffpunkt der Nachbarschaft, mit Café, Programmkino und Literaturveranstaltungen unter Kastanien.",
 t:"Mittwochs und samstags ist auf dem Platz Bauernmarkt mit Obst, Käse und Brot. Schau vorher ins Programm des Kommunalen Kinos, es zeigt Filme oft in Originalsprache.",
 l:`Die Bahn in den Schwarzwald fuhr früher mitten durch die Wiehre. Das störte, und 1934 bekam sie eine neue Strecke weiter südlich. Der alte Bahnhof hatte plötzlich keine Züge mehr.

Zum Glück riss man ihn nicht ab. Heute gehört er der Kultur. In den Räumen, wo früher Fahrkarten verkauft wurden, zeigt das Kommunale Kino besondere Filme, und das Café füllt sich mit Eltern, Studenten und älteren Damen aus dem Viertel.

Der Platz davor ist einer der freundlichsten der Stadt. Unter den Kastanien wird Boule gespielt, an Markttagen kaufen die Leute ein und bleiben zum Reden stehen. Hier bekommst du ein Gefühl dafür, warum so viele nach dem Studium nicht mehr aus Freiburg wegziehen wollen.`},
{id:30, q:"Botanischer Garten, Freiburg", n:"Botanischer Garten", c:"spaziergang", lat:48.00960, lon:7.85800, m:50, r:1, sc:1, g:1,
 wp:["de:Botanischer Garten Freiburg"], o:[FR_VF, FR_WV],
 s:"Der Garten der Universität im Stadtteil Herdern ist eine grüne Oase mit Pflanzen aus aller Welt. Du spazierst durch einen kleinen Farnwald, zwischen Alpenblumen hindurch und in warme Gewächshäuser.",
 t:"Der Eintritt ist frei. Das Freiland ist täglich offen, die Schauhäuser nur zu bestimmten Zeiten, meist nachmittags. Gut zu verbinden mit dem Alten Friedhof.",
 l:`Schon im 17. Jahrhundert hatte die Universität einen Garten, damals vor allem mit Heilpflanzen für die Medizinstudenten. Der heutige Garten in Herdern ist über hundert Jahre alt.

Er ist angelegt wie eine kleine Weltreise. Es gibt Steppe und Moor, Mittelmeer und Hochgebirge. Eine Ecke zeigt, wie sich Pflanzen in der Geschichte der Erde entwickelt haben, von Farnen bis zu blühenden Bäumen. In den Gewächshäusern wachsen Kakteen, Palmen und tropische Seerosen.

Forscher schauen sich hier auch Tricks von den Pflanzen ab. Wie dreht sich eine Ranke? Warum bricht ein Baum im Sturm nicht? Daraus entstehen Ideen für Technik und Architektur. Freiburg ist bekannt für diese Bionik.`},
{id:31, q:"Seepark, Freiburg", n:"Seepark", c:"spaziergang", lat:48.01057, lon:7.81950, m:60, r:1, sc:1,
 wp:["de:Flückigersee"], o:[FR_VF, FR_WV],
 s:"Rund um den Flückigersee liegt der beliebteste Park im Westen der Stadt. 1986 war hier die Landesgartenschau. Es gibt Liegewiesen, einen Aussichtsturm und einen japanischen Garten.",
 t:"Mit der Straßenbahn Richtung Landwasser bis Betzenhausen. Eine Runde um den See dauert etwa 30 Minuten. Im Sommer sind die Wiesen abends voll.",
 l:`Der See ist eine alte Kiesgrube. Hier holte man Kies für den Bau der Stadt, bis sich das Loch mit Grundwasser füllte. Zur Landesgartenschau 1986 wurde daraus ein Park.

Am Ostufer steigst du auf einen hölzernen Aussichtsturm und siehst den See, das Münster und die Berge dahinter. Ein Stück weiter liegt der japanische Garten, ein Geschenk der Partnerstadt Matsuyama. Mit Steinen, Moos und einem kleinen Wasserfall ist er eine Insel der Ruhe.

Im Sommer grillen hier Familien, Studenten spielen Volleyball, andere schwimmen auf die andere Seite. In der Ökostation, einem Haus mit Gras auf dem Dach, lernen Kinder, wie man Kräuter zieht. Gebaut wurde sie, als solche Ideen anderswo noch belächelt wurden.`},
{id:32, q:"Sonnenschiff, Vauban, Freiburg", n:"Vauban und Solarsiedlung", c:"streetart", lat:47.97496, lon:7.82700, m:60, r:2, sc:1,
 wp:["de:Vauban (Freiburg im Breisgau)"], o:[FR_VF, ["Goethe-Institut: Stadtkonturen Freiburg","https://www.goethe.de/ins/tw/de/kul/dos/sta/21865865.html"]],
 s:"Aus einer alten Kaserne wurde ab 1998 ein Stadtteil fast ohne Autos, der in der ganzen Welt bekannt ist. In der Solarsiedlung stehen bunte Häuser, die mehr Strom erzeugen, als sie verbrauchen.",
 t:"Mit der Straßenbahn Richtung Vauban etwa 15 Minuten ab Bertoldsbrunnen. Hier wohnen Menschen, darum bitte nicht in Gärten und Fenster fotografieren.",
 l:`## Von der Kaserne zum Vorbild
Das Gelände war lange Militärland. Die Wehrmacht baute hier 1937 eine Kaserne, nach dem Krieg zog die französische Armee ein und benannte sie nach dem Festungsbauer Vauban. 1992 gingen die Soldaten. Zuerst zogen Hausbesetzer und Studenten ein, dann begann ein Experiment.

Bürger planten mit. Statt großer Investoren bauten viele kleine Gruppen von Familien gemeinsam ihre Häuser. Darum sieht jedes anders aus.

## Leben ohne Auto
In den Wohnstraßen spielen Kinder, wo anderswo Autos parken. Wer ein Auto hat, stellt es in eines der Parkhäuser am Rand und zahlt viel Geld für den Platz. Die Straßenbahn hält vor der Tür, alles andere geht mit dem Rad.

## Häuser wie Sonnenblumen
An der Merzhauser Straße steht das Sonnenschiff, ein langes, buntes Gebäude mit Solardächern, und dahinter die Solarsiedlung des Architekten Rolf Disch. Die Häuser erzeugen übers Jahr mehr Energie, als ihre Bewohner brauchen. Etwas oberhalb steht auch Dischs eigenes Haus, das Heliotrop. Es sieht aus wie ein Zylinder und dreht sich mit der Sonne.`},
{id:33, q:"Hildaturm, Lorettoberg, Freiburg", n:"Lorettoberg", c:"aussicht", lat:47.97947, lon:7.83790, m:50, r:1, sc:1, g:1,
 wp:["de:Hildaturm"], o:[FR_VF, FR_WV],
 s:"Ein grüner Rücken über der Wiehre mit Weinreben, Villen und stillen Wegen. Oben stehen eine alte Wallfahrtskapelle und der Hildaturm, der aussieht wie aus einem Märchen.",
 t:"Der Hildaturm ist nur an manchen Tagen im Sommerhalbjahr offen. Unten am Berg liegt das Lorettobad mit dem alten Damenbad, in dem im Sommer nur Frauen baden.",
 l:`Der Lorettoberg war Schauplatz eines blutigen Kampfes. Im August 1644, im Dreißigjährigen Krieg, trafen hier bayerische und französische Truppen aufeinander, Tausende starben. Zum Dank, dass die Stadt überlebt hatte, bauten die Freiburger danach die Lorettokapelle. In ihrer Wand steckt eine Kanonenkugel. Man erzählt, sie habe 1744 den französischen König Ludwig XV. nur knapp verfehlt, als er von hier die Belagerung von Freiburg beobachtete.

Weiter oben steht der Hildaturm von 1886, benannt nach einer badischen Prinzessin. Mit Zinnen und Türmchen wirkt er viel älter, als er ist.

Am Fuß des Berges liegt das Lorettobad, von den Freiburgern „Lollo“ genannt. Es stammt aus dem Jahr 1841. Ein Teil ist bis heute nur für Frauen, das gibt es in Deutschland bei einem Freibad sonst nirgends mehr.`},
{id:34, q:"Waldsee, Freiburg", n:"Waldsee", c:"spaziergang", lat:47.98277, lon:7.87695, m:50, r:1, sc:1, g:1, fk:["cafe"],
 wp:["de:Waldsee (Freiburg im Breisgau)"], o:[FR_VF, FR_WV],
 s:"Ein kleiner See am Waldrand, den die Freiburger im 19. Jahrhundert angelegt haben. Du gehst einmal herum, fährst Ruderboot oder sitzt auf der Terrasse des Restaurants am Wasser.",
 t:"Mit der Straßenbahn Richtung Littenweiler, dann ein paar Minuten zu Fuß. Baden ist nicht erlaubt. Von hier starten schöne Wege in den Stadtwald.",
 l:`Um 1880 wollten die Freiburger einen See zum Spazieren, Bootfahren und im Winter zum Schlittschuhlaufen. Also staute man einen Bach auf. Rundherum pflanzte man Bäume aus fernen Ländern, die heute riesig sind.

Der Weg um den See ist kurz und auch mit Kinderwagen zu schaffen. An ruhigen Tagen spiegeln sich die Bäume im Wasser, und Schildkröten sonnen sich auf Ästen.

Fast die Hälfte der Fläche von Freiburg ist Wald. Wer weitergehen will, folgt den Schildern in das Arboretum am Günterstal. Dort wachsen seltene Bäume aus der ganzen Welt, und die höchste Douglasie Deutschlands steht auch hier: Sie heißt Waldtraut vom Mühlwald und ist über 65 Meter hoch.`},
{id:35, q:"Mundenhof, Freiburg", n:"Mundenhof", c:"spaziergang", lat:48.01640, lon:7.77731, m:90, r:1, sc:1,
 wp:["de:Mundenhof"], o:[FR_VF, FR_WV],
 s:"Ein großes Tiergehege am westlichen Stadtrand mit Haustieren aus aller Welt: Kamele, Yaks, Esel, Affen und Erdmännchen. Der Eintritt ist frei, Spenden sind willkommen.",
 t:"Ideal mit Kindern. Am schönsten kommst du mit dem Fahrrad hin. In der Hofwirtschaft gibt es badische Küche. Im Juli findet nebenan das Zelt-Musik-Festival statt.",
 l:`Der Mundenhof ist ein altes Hofgut. Seit den 1960er-Jahren leben hier Tiere aus allen Erdteilen, und die Stadt hat sich entschieden, keinen Eintritt zu verlangen. So kann jeder kommen, so oft er will.

Das Gelände ist weit, die Tiere haben viel Platz. Du siehst Lamas und Alpakas aus Südamerika, Wasserbüffel aus Asien und alte Rassen aus Europa, die es kaum noch gibt. Lieblinge der Kinder sind die Erdmännchen und die Affen.

Jeden Sommer, meist im Juli, stehen nebenan die Zelte des ZMF, des Zelt-Musik-Festivals. Dann mischen sich Musik und Eselsrufe, und halb Freiburg radelt am Abend hier heraus.`},
{id:36, q:"Universitätskirche, Freiburg", n:"Universitätskirche", c:"tempel", lat:47.99550, lon:7.84780, m:15, r:1, g:1,
 wp:["de:Universitätskirche (Freiburg im Breisgau)"], o:[FR_VF, FR_WV],
 s:"Die alte Jesuitenkirche in der Bertoldstraße, gebaut Ende des 17. Jahrhunderts. Innen ist sie hell und fast leer, und über dem Altar hängt eine riesige, moderne Christusfigur, die viele beeindruckt.",
 t:"Schau auch in den Innenhof der Alten Universität gleich daneben, dort ist es angenehm ruhig.",
 l:`Die Jesuiten kamen 1620 nach Freiburg und übernahmen Teile der Universität. Mit dieser Kirche brachten sie den Barock in die Stadt, mit viel weißem Stuck an der Decke.

Der Bombenangriff von 1944 traf die Kirche schwer. Beim Wiederaufbau hat man den Stuck erneuert, die alte Pracht der Altäre aber nicht nachgemacht. So blieb der Raum weit und hell.

Vorn hängt seit den 1980er-Jahren ein großer Christus am Kreuz, geschaffen vom Bildhauer Franz Gutmann aus dem Münstertal. Der Körper ist wuchtig und einfach. Als er neu war, gab es heftigen Streit. Heute kommen viele gerade seinetwegen. Setz dich in eine der Bänke, nur ein paar Schritte vom Trubel der Einkaufsstraße.`},
{id:37, q:"Kloster Günterstal, Freiburg", n:"Günterstal", c:"viertel", lat:47.96639, lon:7.85650, m:45, r:1, sc:1, g:1,
 wp:["de:Kloster Günterstal"], o:[FR_VF, FR_WV],
 s:"Die Straßenbahn fährt durch ein altes Klostertor, und dahinter beginnt ein Dorf in der Stadt. Früher lebten hier Nonnen, heute stehen am Wiesenrand schöne Villen.",
 t:"Mit der Straßenbahn Richtung Günterstal, die Fahrt über die Wiesen ist schon ein kleiner Ausflug. Von der Endhaltestelle geht der Bus weiter zur Schauinslandbahn.",
 l:`Im 13. Jahrhundert gründeten fromme Frauen in diesem Tal ein Kloster der Zisterzienserinnen. Fast 600 Jahre lang lebten und beteten sie hier. 1806 wurde das Kloster aufgelöst. Später war darin eine Fabrik, dann brannte es, und danach baute man es wieder auf.

Durch das alte Torhaus fährt heute die Straßenbahn, das ist ein hübsches Fotomotiv. Davor liegen die Wiesen, die Freiburg nie bebaut hat. Sie bringen am Abend frische Luft vom Schwarzwald in die Stadt.

Von Günterstal führen viele Wanderwege in den Wald, hinauf zum Kybfelsen, wo einst eine Burg stand, oder ins Arboretum mit seinen exotischen Bäumen. Und wer höher will, nimmt den Bus zur Schauinslandbahn.`},
{id:38, q:"St. Ottilien, Freiburg", n:"St. Ottilien", c:"tempel", lat:48.00322, lon:7.89945, m:75, r:1, sc:1, g:1, fk:["lokal"],
 wp:["de:St. Ottilien (Freiburg im Breisgau)"], o:[["Freiburg Tourismus: Biergärten","https://visit.freiburg.de/en/discover/culinary/beer-gardens-and-beer"], FR_WV],
 s:"Eine kleine Wallfahrtskapelle mitten im Wald, gebaut über einer Quelle, die gegen Augenleiden helfen soll. Daneben liegt ein altes Waldgasthaus mit Terrasse.",
 t:"Vom Schwabentor über den Schlossberg wanderst du in gut einer Stunde hierher, meist im Schatten. Das Gasthaus hat Ruhetage, schau vorher nach.",
 l:`Die heilige Ottilie, auf Französisch Odile, ist die Schutzpatronin des Elsass. Der Legende nach kam sie blind zur Welt und konnte nach der Taufe sehen. Als ihr Vater sie verheiraten wollte, floh sie über den Rhein. Hier im Wald soll sich ein Felsen geöffnet haben, um sie zu verstecken, und an der Stelle entsprang eine Quelle.

Seit dem Mittelalter kommen Pilger her, um sich mit dem Wasser die Augen zu waschen. Die heutige Kapelle stammt aus dem frühen 16. Jahrhundert. Innen führt eine Treppe hinunter in die Grotte mit der Quelle.

Draußen sitzt du unter Bäumen vor dem Gasthaus und hörst nur den Wald. Für viele Freiburger ist das der klassische Sonntagsspaziergang: hin über den Schlossberg, einkehren, und hinunter ins Dreisamtal.`},
{id:39, q:"Uniseum Freiburg", n:"Uniseum", c:"museum", lat:47.99541, lon:7.84862, m:45, r:1, rain:1, g:1,
 wp:["de:Uniseum"], o:[["visit.freiburg.de: Uniseum","https://visit.freiburg.de/en/uniseum-universitys-museum"],["visit.freiburg.de: Karzer der Universität","https://visit.freiburg.de/en/musste-man-mal-gemacht-haben-die-karzer-der-albert-ludwigs-universitaet-freiburg"]],
 s:"Das Museum der Freiburger Universität in der Alten Universität. Es erzählt von über 560 Jahren Forschung, Lehre und Studentenleben.",
 t:"Nur Donnerstag bis Samstag 14 bis 18 Uhr. Die Karzer sind nur mit Führung zu sehen, meist am zweiten Sonntag im Monat um 11 Uhr, kostenlos mit Anmeldung.",
 l:`Freiburg ohne seine Universität ist kaum vorstellbar. 1457 wurde sie gegründet, und seitdem prägen Studenten die Stadt. Hier in der Alten Universität saß fast 150 Jahre lang die Verwaltung. Heute zeigt das Uniseum im ersten Stock, wie sich Forschung und Lehre seit der Gründung verändert haben.

Eine wichtige Jahreszahl ist 1900. Da ließ die Universität zum ersten Mal Frauen zum Studium zu. Und zehn Nobelpreisträger haben hier studiert oder gelehrt.

Die schönste Geschichte erzählen aber die Karzer, die Arrestzellen der Universität. In den frühen Jahrhunderten sperrte sie Studenten, die sich danebenbenommen hatten, hier selbst ein. Mit der Zeit wurde aus der Strafe eine Auszeichnung. Wer etwas auf sich hielt, musste um 1900 wenigstens einmal eingesessen und sich auf der Wand verewigt haben. Das Gästebuch aus Farbe und Übermut ist bis heute erhalten. Einmal im Monat kannst du es bei einer Führung ansehen.`},
{id:40, q:"Planetarium Freiburg", n:"Planetarium", c:"museum", lat:47.99933, lon:7.84314, m:70, r:1, rain:1,
 wp:["de:Planetarium Freiburg"], o:[["visit.freiburg.de: Planetarium","https://visit.freiburg.de/en/planetarium-freiburg"]],
 s:"Sternenhimmel und Reisen durchs All unter einer 13 Meter großen Kuppel, direkt am Hauptbahnhof. Mit eigenen Programmen für Kinder.",
 t:"Nur zu den Vorstellungen offen. Programm und Karten vorher online ansehen. Der Eingang liegt direkt beim Hauptbahnhof.",
 l:`Zurücklehnen und nach oben schauen, mehr musst du hier nicht tun. Über dir wölbt sich eine Kuppel mit 13 Metern Durchmesser. Wenn das Licht ausgeht, erscheint darauf der Nachthimmel, so klar, wie du ihn in keiner Stadt zu sehen bekommst. Ein Projektor von Zeiss zaubert die Sterne an die Decke, und mit weiteren Projektoren fliegst du zu Planeten und fernen Galaxien.

Das Planetarium gibt es seit 1975. An seinem heutigen Platz am Hauptbahnhof ist es seit Dezember 2002, in einem ehemaligen Kino. 2013 wurde es modernisiert. 140 Besucher finden Platz.

Ein guter Tipp ist dieser Ort bei Regen, mit Kindern oder wenn dein Zug erst in zwei Stunden fährt. Und wenn du danach an einem klaren Abend auf den Schlossberg steigst, erkennst du vielleicht ein paar der Sternbilder wieder.`},
{id:41, q:"PEAC Museum Freiburg", n:"PEAC Museum", c:"museum", lat:48.02965, lon:7.85043, m:60, r:1, g:1, rain:1,
 o:[["visit.freiburg.de: PEAC Museum","https://visit.freiburg.de/en/peac-museum"],["e-flux: PEAC Museum","https://www.e-flux.com/directory/598315/peac-museum"]],
 s:"Zeitgenössische Kunst in neun hellen Hallen, mitten im Gewerbegebiet. Gezeigt werden Farbmalerei, Minimal Art und wechselnde Ausstellungen aus der Sammlung Paul Ege.",
 t:"Dienstag bis Sonntag 11 bis 17 Uhr. Liegt im Industriegebiet Nord. Es gibt kostenlose Führungen.",
 l:`Ein Kunstmuseum auf einem Firmengelände: Das erwartet man hier nicht. Das PEAC Museum liegt bei der Firma Alexander Bürkle im Freiburger Norden. 2004 eröffneten die Räume als Kunstraum Alexander Bürkle. Seit Herbst 2019 heißt das Haus PEAC Museum. Die vier Buchstaben stehen für Paul Ege Art Collection.

Neun Hallen, rund tausend Quadratmeter, viel Weiß und viel Ruhe. Im Mittelpunkt steht die Farbe selbst. Viele Bilder der Sammlung zeigen keinen Gegenstand und erzählen keine Geschichte. Auf den ersten Blick siehst du vielleicht nur eine rote oder blaue Fläche. Bleib trotzdem einen Moment stehen. Geh näher heran, dann wieder zurück, und beobachte, wie sich der Ton im Licht verändert. Genau darum geht es bei dieser Malerei.

Dazu kommen Werke der Minimal Art und der Konzeptkunst sowie wechselnde Ausstellungen mit Künstlerinnen und Künstlern von heute. Wenn du Kunst lieber erklärt bekommst, nimm an einer der kostenlosen Führungen teil.`},
{id:42, q:"Basler Hof Freiburg", n:"Basler Hof", c:"kolonial", lat:47.99641, lon:7.85240, m:10, r:1,
 wp:["de:Basler Hof"], o:[["visit.freiburg.de: Basler Hof","https://visit.freiburg.de/en/attractions/basler-hof-regional-council"],["Wikipedia (englisch): Konrad Stürtzel","https://en.wikipedia.org/wiki/Konrad_St%C3%BCrtzel"]],
 s:"Das prächtige Stadtpalais eines kaiserlichen Kanzlers aus dem späten 15. Jahrhundert. Später residierten hier das Basler Domkapitel und die Regierung Vorderösterreichs.",
 t:"Heute Sitz des Regierungspräsidiums, darum meist nur von außen zu sehen. Liegt an der Einkaufsstraße, ein kurzer Stopp genügt.",
 l:`Zwischen den Schaufenstern der Kaiser-Joseph-Straße übersieht man dieses Haus leicht. Dabei hat hier fast jede Epoche der Stadt ihre Spuren hinterlassen.

Ende des 15. Jahrhunderts kaufte Konrad Stürtzel sieben Häuser und ließ daraus ein einziges großes Palais machen, damals das größte Privathaus Freiburgs. Stürtzel hatte an der Universität gelehrt und war zum Kanzler Kaiser Maximilians des Ersten aufgestiegen.

Der Name kam erst später. Als in Basel die Reformation siegte, zog das katholische Domkapitel nach Freiburg. 1587 übernahm es dieses Haus, und seitdem heißt es Basler Hof. In der Zeit der französischen Herrschaft übernachtete 1681 sogar König Ludwig der Vierzehnte hier. Nach dem Abzug der Franzosen zog die Regierung der vorderösterreichischen Lande ein.

Es gibt auch ein dunkles Kapitel. Von 1933 bis 1941 nutzte die Gestapo das Gebäude. Hier wurden Gegner des Regimes misshandelt und gefoltert. Beim Bombenangriff am 27. November 1944 wurde der Basler Hof zerstört und danach originalgetreu wieder aufgebaut. Heute arbeitet hier das Regierungspräsidium.`}
  ]
};
// Quellen je Ort: Wikipedia-Artikel aus wp plus weitere Quellen aus o
FR.pois.forEach(p => {
  p.src = [...(p.wp||[]).map(w => { const i = w.indexOf(":"), lang = w.slice(0, i), t = w.slice(i+1); return ["Wikipedia: " + t, "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"))]; }), ...(p.o||[])];
  p.chk = p.id >= 39 ? "2027-01" : "2026-12"; delete p.o;
});

/* ---------- Freiburg: Stadt-Infos, Viertel, Essen, Termine, Skyline, Anmeldung ---------- */
FR.about = [
{k:"blick", i:"🧭", t:"Auf einen Blick", x:`Freiburg im Breisgau liegt ganz im Südwesten von Deutschland, zwischen Schwarzwald und Rhein. Frankreich ist etwa 20 Kilometer entfernt, die Schweiz knapp 60. Rund 238.000 Menschen leben hier. Die Stadt gehört zu Baden-Württemberg, aber die Freiburger sagen lieber, sie sind Badener.

Der Breisgau ist eine der wärmsten Gegenden Deutschlands. In der Rheinebene wachsen Wein, Spargel und Kirschen, und schon im März sitzen die Leute draußen. Gleichzeitig bist du in einer halben Stunde auf über 1200 Metern im Schwarzwald.

Die Altstadt ist klein, fast alles erreichst du zu Fuß. Über 20.000 Studierende halten die Stadt jung. Bekannt ist Freiburg für sein Münster, die Bächle in den Gassen, den Wein und dafür, dass hier Umweltschutz und Fahrradfahren früher wichtig waren als anderswo.`},
{k:"geschichte", i:"📜", t:"Geschichte", x:`Um 1120 gründeten die Herzöge von Zähringen am Fuß ihrer Burg einen Markt mit besonderen Rechten für Händler. „Freie Burg“ steckt im Namen. Reich wurde die Stadt durch Silber aus dem Schwarzwald. Mit diesem Geld konnten sich die Bürger ihr Münster leisten.

1368 kauften sich die Freiburger von ihrem Grafen los und stellten sich unter den Schutz der Habsburger. So blieb die Stadt mit Unterbrechungen über 400 Jahre österreichisch. 1457 wurde die Universität gegründet. Im 17. Jahrhundert kam Freiburg für zwanzig Jahre zu Frankreich, und der Baumeister Vauban machte daraus eine Festung. Seit Anfang des 19. Jahrhunderts gehört die Stadt zu Baden.

Am 22. Oktober 1940 wurden die Freiburger Juden nach Gurs verschleppt. Am 27. November 1944 zerstörte ein Luftangriff große Teile der Altstadt. Die Stadt wurde auf dem alten Grundriss wieder aufgebaut. In den 1970er-Jahren verhinderten Bauern, Winzer und Studenten das Atomkraftwerk in Wyhl am Kaiserstuhl. Aus diesem Protest wuchs die Umweltbewegung, die Freiburg bis heute prägt.`},
{k:"menschen", i:"🌞", t:"Grüne Stadt", x:`In Freiburg fahren mehr Menschen Rad als Auto, wenn sie in der Stadt unterwegs sind. Schon Anfang der 1970er-Jahre wurde die Altstadt weitgehend zur Fußgängerzone, als andere Städte noch breite Straßen bauten. Statt die Straßenbahn abzuschaffen, baute man sie aus.

Aus dem Widerstand gegen das Atomkraftwerk Wyhl entstanden Forschung und Firmen. Das Fraunhofer-Institut für Solare Energiesysteme gehört zu den wichtigsten in Europa. Im Stadtteil Vauban stehen Häuser, die mehr Strom erzeugen, als sie brauchen.

Und dann ist da der Fußball. Der SC Freiburg gilt als sympathischer, bodenständiger Verein, der mit wenig Geld viel erreicht hat. An Spieltagen siehst du überall rote Schals, und die Straßenbahnen zum Stadion sind voll. Die Freiburger mögen es gemütlich, reden gern über gutes Essen und sind stolz auf ihre Stadt, ohne laut zu werden.`},
{k:"feste", i:"🎭", t:"Feste und Fasnet", x:`Im Februar wird die Stadt närrisch. Die alemannische Fasnet ist älter und wilder als der Karneval am Rhein: Narren tragen geschnitzte Masken aus Holz und bunte Kostüme aus Stoffstreifen. Am Montag vor Aschermittwoch zieht ein großer Umzug durch die Altstadt.

Im Mai und im Oktober kommt die Freiburger Mess mit Riesenrad und Buden. Anfang Juli feiert man sechs Tage lang das Weinfest auf dem Münsterplatz. Winzer vom Kaiserstuhl, Tuniberg und Markgräflerland schenken aus, direkt unter dem Turm. Gleich danach beginnt das Zelt-Musik-Festival am Mundenhof, kurz ZMF, mit Konzerten unter dem Zirkusdach.

Ab Mitte November leuchtet der Weihnachtsmarkt rund um den Rathausplatz, den Kartoffelmarkt und den Colombipark. Er ist eng, duftet nach Zimt und Glühwein und schließt am 23. Dezember.`},
{k:"bauen", i:"🏛️", t:"Häuser und Architektur", x:`Das Münster aus rotem Sandstein ist das große Kunstwerk der Stadt. Sein Turm wurde schon um 1330 fertig. Rund um den Münsterplatz stehen schöne Bürgerhäuser, das rote Kaufhaus und das barocke Wentzingerhaus. Zwei Stadttore haben überlebt, das Martinstor und das Schwabentor.

Vieles, was alt aussieht, ist nach 1944 neu gebaut. Der Architekt Joseph Schlippe setzte durch, dass die Altstadt ihre schmalen Grundstücke, die krummen Straßen und die Dächer behielt. Darum fühlt sie sich noch immer mittelalterlich an.

Schau auch nach unten: Das Pflaster besteht aus Kieseln vom Rhein, und vor vielen Läden zeigen Mosaike, was es dort gibt oder gab, eine Brezel, eine Schere, ein Fisch.

Modern wird es an der Universitätsbibliothek mit ihrer schwarzen Glasfassade und im Vauban mit den Solarhäusern von Rolf Disch. In der Wiehre und in Herdern findest du die schönsten Villen aus der Zeit um 1900.`},
{k:"essen", i:"🍷", t:"Essen und Trinken", x:`In Baden isst man gut, das weiß ganz Deutschland. Die Nähe zum Elsass schmeckst du überall. Typisch sind Schäufele, eine geräucherte Schweineschulter mit Kartoffelsalat, Brägele, also knusprige Bratkartoffeln, dazu Bibiliskäs, ein Kräuterquark. Im Frühling dreht sich alles um Spargel mit Kratzete, einem zerrupften Pfannkuchen. Zum Wein gibt es Flammkuchen oder Zwiebelkuchen.

Auf dem Münstermarkt isst du die Lange Rote im Brötchen und danach ein Stück Käsekuchen. Und natürlich die Schwarzwälder Kirschtorte mit echtem Kirschwasser.

Getrunken wird Wein aus der Umgebung: Spätburgunder, Grauburgunder, Weißburgunder und Gutedel, die leichte Spezialität aus dem Markgräflerland. Wer Bier mag, bekommt Ganter aus der Stadt, Rothaus aus dem Schwarzwald und naturtrübes Feierling im Biergarten.

Eine schöne Tradition sind die Straußwirtschaften. Winzer öffnen für ein paar Monate im Jahr ihren Hof, hängen einen Strauß oder Besen vor die Tür und servieren ihren Wein mit einfachen Gerichten.`},
{k:"praktisch", i:"🧳", t:"Praktische Tipps", x:`Vom Hauptbahnhof bist du in zehn Minuten zu Fuß in der Altstadt. Für weitere Wege fahren fünf Straßenbahnlinien, alle treffen sich in der Stadtmitte am Bertoldsbrunnen. Fahrkarten sind in der App billiger als am Automaten. Bleibst du drei Tage, lohnt sich die WelcomeKarte: Sie gilt für Bus und Bahn in der Region, und Schauinslandbahn und städtische Museen sind dabei.

Die Museen haben montags geschlossen, die Läden sonntags. Der Markt am Münster ist am Vormittag, außer am Sonntag. Eine Umweltplakette fürs Auto brauchst du in Freiburg seit Mai 2025 nicht mehr.

Das Pflaster ist holprig, also trag bequeme Schuhe und achte auf die Bächle, besonders beim Rückwärtsgehen mit der Kamera. An heißen Sommertagen weht am Abend der „Höllentäler“, ein kühler Wind aus dem Schwarzwald, der die ganze Stadt aufatmen lässt. Wenn du nach Colmar, Straßburg oder Basel fährst, nimm deinen Ausweis mit.`}
];

// Viertel für die Stadtteil-Übersicht (Format siehe quelle/viertel.js). Flächen vereinfacht, von Claude gezeichnet.
FR.areas = [
{k:"muenster", n:"Münster & nördliche Altstadt", c:"#B5483A", s:"Münster, Markt, Rathausplatz, Haus zum Walfisch, Colombipark", tags:["Erster Tag","Alles zu Fuß"], top:[1,2,3,6,7], ids:[1,2,3,4,6,7,21,42],
 poly:[[47.9990,7.8470],[47.9992,7.8520],[47.9975,7.8550],[47.9950,7.8558],[47.9942,7.8540],[47.9945,7.8510],[47.9953,7.8497],[47.9958,7.8480],[47.9970,7.8478],[47.9972,7.8455],[47.9985,7.8452]],
 x:`Hier schlägt das Herz der Stadt. Am Vormittag ist Markt rund um das Münster, es duftet nach Bratwurst und Blumen. Ein paar Schritte weiter liegen der Rathausplatz mit seinen Kastanien und das rote Haus zum Walfisch.

Nimm dir Zeit für das Münster und steig, wenn du kannst, auf den Turm. Danach trinkst du an der Alten Wache ein Glas badischen Wein.

Tagsüber ist es voll, am Abend werden die Gassen schnell ruhig. Richtung Bahnhof kommst du durch den kleinen Colombipark mit seinen Weinreben.`},
{k:"schnecken", n:"Schneckenvorstadt & Oberlinden", c:"#D99A12", s:"Augustinerplatz, Gerberau, Schwabentor, Martinstor, Konviktstraße", tags:["Schönste Gassen","Abends"], top:[14,13,9,11,12], ids:[5,8,9,10,11,12,13,14,15,16,17],
 poly:[[47.9942,7.8540],[47.9950,7.8558],[47.9930,7.8560],[47.9915,7.8545],[47.9912,7.8500],[47.9925,7.8480],[47.9945,7.8485],[47.9953,7.8497],[47.9945,7.8510]],
 x:`Zwischen den beiden Stadttoren liegt der gemütlichste Teil der Altstadt. Früher lebten hier Gerber, Fischer und Müller am Kanal. Heute bummelst du an Antiquitäten, Buchläden und Cafés vorbei.

Am Augustinerplatz sitzen an warmen Abenden alle auf den Stufen. Gleich daneben zeigt das Augustinermuseum die Figuren vom Münsterturm, und im Biergarten Feierling trinkst du unter Kastanien.

Geh unbedingt durch die Konviktstraße und über die kleine Insel hinter der Gerberau. Beides liegt nur ein paar Schritte abseits, und schon wird es still.`},
{k:"uni", n:"Universitätsviertel", c:"#5B6DB5", s:"Universitätsbibliothek, Platz der Alten Synagoge, NS-Dokumentationszentrum", tags:["Jung","Architektur"], top:[19,18,20,36], ids:[18,19,20,36,39,40],
 poly:[[47.9972,7.8455],[47.9970,7.8478],[47.9958,7.8480],[47.9953,7.8497],[47.9945,7.8485],[47.9925,7.8480],[47.9912,7.8460],[47.9915,7.8400],[47.9950,7.8415]],
 x:`Westlich der Kaiser-Joseph-Straße gehört die Stadt den Studenten. Rund um den Platz der Alten Synagoge stehen Theater, alte Universität und die Bibliothek, die wie ein schwarzer Kristall aussieht.

Der Platz erinnert mit einem Wasserbecken an die zerstörte Synagoge. Ein Stück weiter erzählt das Dokumentationszentrum, wie der Nationalsozialismus in die Stadt kam.

Zum Ausruhen gibt es viele Cafés in der Sedanstraße und der Belfortstraße. Am Abend wird es im „Bermudadreieck“ beim Martinstor laut und lustig.`},
{k:"schlossberg", n:"Schlossberg & Stadtgarten", c:"#3F8F5A", s:"Kanonenplatz, Schlossbergturm, Stadtgarten, St. Ottilien", tags:["Aussicht","Natur"], top:[23,22,24,38], ids:[22,23,24,38],
 poly:[[47.9992,7.8520],[47.9996,7.8560],[48.0002,7.8620],[48.0045,7.8700],[48.0060,7.9020],[47.9990,7.9030],[47.9935,7.8750],[47.9915,7.8600],[47.9930,7.8560],[47.9950,7.8558],[47.9975,7.8550]],
 x:`Gleich hinter dem Schwabentor beginnt der Wald. Der Schlossberg ist der Hausberg mitten in der Stadt. In einer Viertelstunde bist du oben am Kanonenplatz und schaust auf das Münster, bequemer geht es mit der Schlossbergbahn ab dem Stadtgarten.

Zwischen den Bäumen liegen Reste einer großen Festung. Ganz oben steht der hölzerne Aussichtsturm mit Blick bis zu den Vogesen.

Wer Lust auf mehr hat, wandert weiter nach St. Ottilien, einer Kapelle mit Quelle und Waldgasthaus. Zurück geht es an der Dreisam entlang.`},
{k:"wiehre", n:"Wiehre & Lorettoberg", c:"#8A5AA8", s:"Johanneskirche, Alter Wiehrebahnhof, Hildaturm, Villen", tags:["Altbauten","Wie Einheimische"], top:[29,28,33], ids:[28,29,33],
 poly:[[47.9912,7.8460],[47.9912,7.8500],[47.9915,7.8545],[47.9915,7.8600],[47.9900,7.8680],[47.9840,7.8680],[47.9790,7.8600],[47.9720,7.8480],[47.9740,7.8350],[47.9850,7.8350]],
 x:`Südlich der Dreisam liegt die Wiehre, für viele das schönste Wohnviertel. Hier fielen im Krieg wenige Bomben, und so stehen noch ganze Straßen mit prächtigen Häusern aus der Zeit um 1900.

Am Alten Wiehrebahnhof trifft sich das Viertel: im Café, im kleinen Kino und auf dem Bauernmarkt. In den Seitenstraßen findest du Röstereien und Weinstuben.

Im Süden steigt der Lorettoberg an, mit Weinreben, Kapelle und dem märchenhaften Hildaturm. Unten liegt das alte Lorettobad.`},
{k:"stuehlinger", n:"Stühlinger", c:"#2E8FA8", s:"Blaue Brücke, Herz-Jesu-Kirche, Ateliers und Bars", tags:["Bunt","Studentisch"], top:[27,26], ids:[26,27],
 poly:[[47.9915,7.8400],[47.9950,7.8415],[47.9990,7.8430],[48.0040,7.8420],[48.0050,7.8320],[47.9980,7.8290],[47.9920,7.8330]],
 x:`Hinter dem Bahnhof beginnt der Stühlinger. Du kommst über die Blaue Brücke, auf der nur Räder und Fußgänger unterwegs sind. Früher war das ein Viertel der Eisenbahner, heute wohnen hier Studenten, Künstler und Familien.

Die Herz-Jesu-Kirche mit ihren zwei Türmen steht an einem großen Platz mit alten Bäumen. Rundherum gibt es kleine Läden, Ateliers und Kneipen, in denen kaum Touristen sitzen.

Komm am späten Nachmittag und bleib zum Abendessen.`},
{k:"herdern", n:"Neuburg & Herdern", c:"#C46A9B", s:"Alter Friedhof, Botanischer Garten, Villen am Hang", tags:["Ruhig","Grün"], top:[25,30], ids:[25,30],
 poly:[[47.9992,7.8520],[47.9990,7.8470],[48.0040,7.8420],[48.0130,7.8480],[48.0140,7.8640],[48.0060,7.8720],[48.0045,7.8700],[48.0002,7.8620],[47.9996,7.8560]],
 x:`Nördlich der Altstadt wird es schnell grün und still. Der Alte Friedhof ist ein verwunschener Park, in dem auf einem Grab jeden Tag frische Blumen liegen.

Weiter nördlich, in Herdern, stehen Villen in großen Gärten am Hang. Hier hat die Universität ihren Botanischen Garten, mit Pflanzen aus aller Welt und freiem Eintritt.

Ein schöner Spaziergang für alle, die genug vom Trubel haben. Zurück gehst du in einer Viertelstunde in die Altstadt.`},
{k:"aussen", n:"Grüner Ring: Vauban, Seepark & mehr", c:"#6E8B3D", far:1, s:"Vauban, Seepark, Mundenhof, Waldsee, Günterstal", tags:["Mit der Tram","Halber Tag","Familie"], top:[32,31,35,34,37], ids:[31,32,34,35,37,41],
 poly:[[47.9790,7.8600],[47.9840,7.8680],[47.9900,7.8680],[47.9915,7.8830],[47.9780,7.8870],[47.9600,7.8700],[47.9580,7.8500],[47.9680,7.8180],[47.9850,7.7700],[48.0190,7.7650],[48.0190,7.7950],[48.0110,7.8290],[47.9980,7.8290],[47.9920,7.8330],[47.9850,7.8350],[47.9740,7.8350],[47.9720,7.8480]],
 x:`Rund um die Innenstadt liegen Ziele, die du leicht mit der Straßenbahn erreichst. Im Vauban siehst du, wie ein Stadtteil fast ohne Autos funktioniert, mit bunten Solarhäusern und spielenden Kindern auf der Straße.

Im Westen locken der Seepark mit dem japanischen Garten und der Mundenhof mit seinen Tieren, beide ohne Eintritt. Im Osten kannst du am Waldsee rudern, und im Süden fährt die Straßenbahn durch ein altes Klostertor nach Günterstal.

Such dir ein oder zwei Ziele aus und nimm dir dafür einen halben Tag.`}
];

// Essen & Trinken: Bar-Viertel und kuratierte Tipps (ohne Führer-Abzeichen; Führer-Lokale stehen in fr-3-fuehrer.js)
FR.food = [
  {chk:"12/2026", n:"Bermudadreieck", area:1, lat:47.99400, lon:7.84790, kinds:["bar"], s:"So heißt die Gegend zwischen Martinstor und Universität, weil hier abends angeblich viele verloren gehen. Kneipen, Bars und Imbisse dicht an dicht, vor allem für Studenten."},
  {chk:"12/2026", n:"Bars rund um den Augustinerplatz", area:1, lat:47.99330, lon:7.85230, kinds:["bar"], s:"In Gerberau, Salzstraße und Grünwälderstraße findest du Weinbars, Cocktailbars und Biergärten. Bei Wärme sitzt man auf den Stufen des Platzes."},
  {chk:"12/2026", n:"Kneipen im Stühlinger", area:1, lat:47.99700, lon:7.83700, kinds:["bar"], s:"Rund um den Stühlinger Kirchplatz liegen gemütliche Eckkneipen und kleine Bars, in denen vor allem Leute aus dem Viertel sitzen."},
  {chk:"12/2026", n:"Lange Rote auf dem Münstermarkt", lat:47.99590, lon:7.85270, kinds:["street","snack"], s:"Die lange Bratwurst im Brötchen gehört zu Freiburg wie die Bächle. Montag bis Samstag am Vormittag an den Ständen auf der Nordseite des Münsters."},
  {chk:"12/2026", n:"Markthalle", lat:47.99375, lon:7.84969, kinds:["snack","street","lokal"], s:"Rund 20 Stände mit Küche aus der Region und aus aller Welt unter einem Dach. Freitag und Samstag bis Mitternacht, sonntags geschlossen."},
  {chk:"12/2026", n:"Hausbrauerei Feierling", lat:47.99348, lon:7.85280, kinds:["lokal","bar"], s:"Naturtrübes Bier aus eigener Brauerei und gegenüber ein schattiger Biergarten."},
  {chk:"12/2026", n:"Kastaniengarten", lat:47.99275, lon:7.85589, kinds:["lokal","bar"], s:"Biergarten am Schlossberg mit Blick über die Dächer bis zum Kaiserstuhl. Badische Vesper, Bier und Wein, zu Fuß in wenigen Minuten vom Schwabentor."},
  {chk:"12/2026", n:"Harmonie", lat:47.99395, lon:7.85084, kinds:["lokal"], s:"Lebhaftes Lokal in der Grünwälderstraße mit Flammkuchen in vielen Varianten und viel Auswahl für Vegetarier."},
  {chk:"12/2026", n:"Goldener Sternen", lat:48.00619, lon:7.84759, kinds:["lokal"], s:"Alteingesessenes Wirtshaus nördlich der Altstadt mit badischer und schwäbischer Küche und schattigem Biergarten."},
  {chk:"12/2026", n:"Enoteca", lat:47.99292, lon:7.85345, kinds:["lokal","bar"], s:"Klassische italienische Küche in der Gerberau, seit über 30 Jahren. Auf der Weinkarte stehen mehr als 400 Weine."},
  {chk:"12/2026", n:"Skajo", lat:47.99599, lon:7.85085, kinds:["bar","lokal"], s:"Restaurant und Bar über den Dächern der Kaiser-Joseph-Straße, mit Blick direkt auf das Münster. Für den Sonnenuntergang früh kommen."},
  {chk:"12/2026", n:"One Trick Pony", lat:47.99356, lon:7.85367, kinds:["bar"], s:"Cocktailbar in einem alten Gewölbekeller an Oberlinden, mit eigenen Drinks und Klassikern."},
  {chk:"12/2026", n:"Waldrestaurant St. Ottilien", lat:48.00293, lon:7.89965, kinds:["lokal"], s:"Altes Ausflugsgasthaus im Wald neben der Wallfahrtskapelle, mit Terrasse. Schöner Abschluss für die Wanderung über den Schlossberg."},
  {chk:"12/2026", n:"Restaurant Waldsee", lat:47.98286, lon:7.87556, kinds:["lokal","cafe"], s:"Terrasse direkt am kleinen Waldsee, mit Biergarten und Frühstück am Wochenende."},
  {chk:"12/2026", n:"Eiscafé Lazzarin", lat:47.99536, lon:7.85162, kinds:["cafe","sweet"], s:"Italienisches Eis direkt am Münsterplatz. In der kalten Jahreszeit vorher prüfen, ob geöffnet ist."},
  {chk:"12/2026", n:"Kolben-Kaffee-Akademie", lat:47.99369, lon:7.84911, kinds:["cafe","sweet"], s:"1983 als erstes Stehcafé der Stadt eröffnet, gleich beim Martinstor. Bekannt für Kaffee, Kuchen und Torten aus der eigenen Pâtisserie."},
  {chk:"12/2026", n:"Kohi", lat:47.99192, lon:7.84736, kinds:["cafe"], s:"Café mit Kaffee und Gebäck, nur ein paar Schritte vom Martinstor."},
  {chk:"12/2026", n:"Café Norso", lat:48.00476, lon:7.85704, kinds:["cafe","sweet"], s:"Café in einer Jugendstilvilla in Herdern mit gutem Kaffee und hausgemachten Kuchen und Croissants. Passt gut zum Spaziergang über den Alten Friedhof."},
  {chk:"12/2026", n:"Café Alma", lat:47.98993, lon:7.84441, kinds:["cafe","lokal"], s:"Gemütliches Café nahe der Dreisam. Vieles ist hausgemacht, oft mit Zutaten von kleinen Betrieben aus der Region. Am Wochenende besser reservieren."},
  {chk:"12/2026", n:"Elephant Beans", lat:47.98803, lon:7.84594, kinds:["cafe"], s:"Kleine Rösterei mit Café in der Wiehre, eine der ersten der neuen Kaffeekultur in Deutschland. Sonntags geschlossen."},
  {chk:"12/2026", n:"Biene Fritz", lat:47.98828, lon:7.86152, kinds:["cafe","sweet"], s:"Café mit eigener Imkerei in der Oberwiehre. Zu den hausgemachten Kuchen gibt es Honig aus dem Sternwald."},
  {chk:"12/2026", n:"Café POW", lat:47.99411, lon:7.83989, kinds:["cafe","lokal"], s:"Café mit Biergarten in einem ruhigen Hof beim Bahnhof, mit Mittagstisch, Kuchen und Flammkuchen. Seit 2025 läuft es unter dem Namen La Cornerie weiter, vorher prüfen, ob es geöffnet ist."}
];

FR.events = [
  {n:"Münstermarkt", pid:2, w:{days:[1,2,3,4,5]}, t:"07:30-13:30", s:"Bauern aus der Region auf der Nordseite, Blumen und Handwerk auf der Südseite. Dazu die Lange Rote im Brötchen. An Feiertagen kein Markt.", ok:true},
  {n:"Münstermarkt am Samstag", pid:2, w:{days:[6]}, t:"07:30-14:00", s:"Am Samstag ist der Markt am größten und am lebendigsten. An Feiertagen kein Markt.", ok:true},
  {n:"Großer Fasnetmendig-Umzug", pid:5, w:{from:"2027-02-08", to:"2027-02-08"}, t:"14:00-17:00", s:"Narren mit Holzmasken ziehen durch die Altstadt. Beginn ist um 14 Uhr, der Eintritt ist frei. Die Bächle sind dann trocken.", ok:true},
  {n:"Freiburger Frühjahrsmess", pid:35, w:{from:"2027-05-14", to:"2027-05-24"}, t:"", s:"Volksfest mit Riesenrad, Fahrgeschäften und Buden auf dem Messegelände im Nordwesten der Stadt. Genaue Zeiten auf freiburgermess.freiburg.de.", ok:false},
  {n:"Münsterplatz-Konzerte", pid:2, w:{from:"2027-06-01", to:"2027-06-06"}, t:"", s:"Große Konzerte unter freiem Himmel vor dem Münster, mit Eintritt. Programm vorher prüfen.", ok:false},
  {n:"Freiburger Weinfest", pid:2, w:{from:"2027-07-01", to:"2027-07-06"}, t:"17:00-24:00", s:"Winzer aus der Umgebung schenken rund um das Münster aus, mit Musik und badischem Essen. Freitag und Samstag bis 1 Uhr.", ok:true},
  {n:"Zelt-Musik-Festival (ZMF)", pid:35, w:{from:"2027-07-14", to:"2027-08-01"}, t:"", s:"Konzerte in Zirkuszelten am Mundenhof. Das Gelände ist frei zugänglich, für die Konzerte brauchst du Karten. Die meisten beginnen gegen 20 Uhr.", ok:false},
  {n:"Freiburger Herbstmess", pid:35, w:{from:"2027-10-15", to:"2027-10-25"}, t:"", s:"Das Volksfest im Herbst, mit Fahrgeschäften, Buden und Markt auf dem Messegelände.", ok:false},
  {n:"Freiburger Weihnachtsmarkt", pid:6, w:{from:"2027-11-18", to:"2027-12-23"}, t:"", s:"Rund um Rathausplatz, Kartoffelmarkt, Unterlinden und Colombipark. Die Zeiten für 2027 stehen noch nicht fest, 2026 war meist von 10 bis 20.30 Uhr geöffnet, am Totensonntag zu.", ok:false}
];

// Linien-Skyline: Schwarzwald, Martinstor, Rathausgiebel, Münster mit Maßwerkturm und Hahnentürmen, Kaufhaus mit Eckerkern, Schwabentor, Schlossbergturm, Weinberg, Bächle
SKY.fr = { name:"Freiburg", c:["#8FD3A6","#F2C14E","#E27D60"], d:
  "M0 150 L0 104 Q18 90 36 98 L44 112 " +
  "L48 112 L48 66 L46 66 L46 60 L50 60 L50 52 L54 52 L62 34 L70 52 L74 52 L74 60 L78 60 L78 66 L76 66 L76 112 " +
  "L84 112 L84 90 L88 90 L88 84 L92 84 L92 78 L97 72 L102 78 L102 84 L106 84 L106 90 L110 90 L110 112 " +
  "L118 112 L118 62 L122 60 L124 56 L133 30 L142 56 L144 60 L148 62 L148 78 L196 78 L198 66 L198 54 L202 40 L206 54 L206 66 L208 78 L216 82 L222 92 L222 112 " +
  "L228 112 L228 82 L226 82 L231 66 L236 82 L238 78 L264 78 L266 82 L271 66 L276 82 L274 82 L274 112 " +
  "L282 112 L282 70 L280 70 L290 54 L300 54 L310 70 L308 70 L308 112 " +
  "Q322 96 338 84 L346 80 L348 36 L344 36 L344 30 L364 30 L364 36 L360 36 L362 78 Q384 84 400 100 L400 150",
  x:"M133 30 L133 25 M126 55 L138 45 M140 55 L128 45 M125 56 L141 56 M124 62 L142 62 M133 66 Q127 74 127 84 L139 84 Q139 74 133 66 M126 112 L126 98 Q133 88 140 98 L140 112 " +
    "M152 78 L152 112 M162 78 L162 112 M172 78 L172 112 M182 78 L182 112 M192 78 L192 112 M155 104 L155 92 Q157 87 159 92 L159 104 M165 104 L165 92 Q167 87 169 92 L169 104 M175 104 L175 92 Q177 87 179 92 L179 104 M185 104 L185 92 Q187 87 189 92 L189 104 M202 40 L202 35 " +
    "M55 112 L55 96 Q62 86 69 96 L69 112 M59 66 L59 74 M65 66 L65 74 M62 34 L62 28 " +
    "M93 96 L101 96 M97 72 L97 67 " +
    "M236 112 L236 100 Q240 94 244 100 L244 112 M248 112 L248 100 Q252 94 256 100 L256 112 M260 112 L260 100 Q264 94 268 100 L268 112 M240 84 L240 90 M250 84 L250 90 M260 84 L260 90 M229 74 L233 74 M269 74 L273 74 " +
    "M288 112 L288 96 Q295 86 302 96 L302 112 M291 74 L291 80 M299 74 L299 80 M295 54 L295 47 " +
    "M348 74 L360 62 M348 60 L360 48 M349 46 L359 40 M354 30 L354 20 M354 21 L361 23 L354 26 " +
    "M376 98 L396 110 M368 98 L390 112 M322 104 L334 96 " +
    "M0 124 Q20 120 40 124 Q60 128 80 124 Q100 120 120 124 Q140 128 160 124 M10 132 Q30 128 50 132 Q70 136 90 132" };

PREPARED.push({wp: "Freiburg im Breisgau", c: () => FR, img: "linear-gradient(135deg,#7A2E28,#B5533C 50%,#E9C46A)", tag: "Baden-Württemberg, Deutschland", info: () => `${FR.pois.length} Orte · Führungen zum Anhören · Geheimtipps`});

/* ---------- Freiburg: Führer-Tipps (Format quelle/guides.js) ----------
   Stand 25.12.2026, recherchiert von Claude.
   - Guide Michelin Deutschland 2026: fünf Sterne-Lokale in der Stadt (guide.michelin.com, gegengeprüft mit Schwarzwald Tourismus und
     Schwarzwälder Bote), dazu die im Guide gelisteten Empfehlungen. Kuro Mori steht im November 2026 nicht mehr in der Liste und fehlt darum.
   - Slow Food Genussführer, Convivium Freiburg (slowfood.de, Liste zuletzt geändert September 2026).
   - Falstaff: Restaurantguide 2027 (nur Punkte, die einzeln abrufbar waren) und „Top 3 Weinbars in Freiburg“.
   Gault&Millau Deutschland erscheint nicht mehr. Koordinaten aus OpenStreetMap (quelle/check-fr-food.json). */
const FR_G = {
  mi: slug => "https://guide.michelin.com/de/de/baden-wurttemberg/freiburg-im-breisgau/restaurant/" + slug,
  sf: slug => "https://www.slowfood.de/netzwerk/vor-ort/freiburg/genussfuehrer/" + slug,
  fw: "https://www.falstaff.com/de/news/top-3-weinbars-in-freiburg"
};
const frM = (slug, l) => ({s:"mich", l:l||"Empfehlung", y:"2026", u:FR_G.mi(slug)});
const frS = slug => ({s:"sf", l:"Genussführer", y:"", u:FR_G.sf(slug)});
const frW = () => ({s:"fal", l:"Top-Weinbar", y:"", u:FR_G.fw});
FR.guides = [
  /* ---- Michelin-Sterne ---- */
  {n:"Zur Wolfshöhle", lat:47.99451, lon:7.85483, al:["Wolfshöhle"], a:"Konviktstraße 8 (Altstadt)", kinds:["fein"],
   s:"Martin Fauster kocht in einer der schönsten Gassen der Altstadt, klassisch und mit Anklängen an seine österreichische Heimat. Im Sommer Tische in der Gasse.", g:[frM("wolfshohle-1198858","Stern")]},
  {n:"Jacobi", lat:47.99445, lon:7.85395, a:"Herrenstraße 43 (Altstadt)", kinds:["fein"],
   s:"Christoph Kaiser serviert ein langes Menü mit vielen Zutaten aus der Region. Früh reservieren.", g:[frM("jacobi","Stern")]},
  {n:"Colombi Restaurant Zirbelstube", lat:47.99700, lon:7.84798, al:["Zirbelstube","Colombi Restaurant","Colombi"], a:"Rotteckring 16 (Colombi Hotel)", kinds:["fein"],
   s:"Klassische französische Küche mit Anklängen ans Mittelmeer in einer holzgetäfelten Stube im Colombi Hotel, der feinen Adresse der Stadt.", g:[frM("colombi-restaurant","Stern")]},
  {n:"Hawara", lat:47.98946, lon:7.85685, a:"Dreikönigstraße 8 (Wiehre)", kinds:["fein"],
   s:"Moderne Küche mit Stern. Früh reservieren.", g:[frM("hawara","Stern")]},
  {n:"Eichhalde", lat:48.00669, lon:7.86482, a:"Stadtstraße 91 (Herdern)", kinds:["fein"],
   s:"Italienische Küche mit Stern im Stadtteil Herdern.", g:[frM("eichhalde","Stern")]},
  /* ---- Empfehlungen im Guide Michelin ---- */
  {n:"Drexlers", lat:47.99812, lon:7.84637, al:["Drexler's"], a:"Rosastraße 9 (beim Colombipark)", kinds:["fein","lokal"],
   s:"Lässiges Bistro zwischen Bahnhof und Altstadt, saisonal mit französischen und italienischen Ideen. Spannende, fair kalkulierte Weinkarte.", g:[frM("drexlers"), {s:"fal", l:"88 Punkte", y:"2027", u:"https://www.falstaff.com/en/restaurants/drexlers"}]},
  {n:"Löwengrube", lat:47.99403, lon:7.85445, a:"Konviktstraße 12 (Altstadt)", kinds:["fein"],
   s:"Frühere Weinstube in der Konviktstraße mit geschützter Terrasse. Amadeus Kura kocht modern und meist regional.", g:[frM("lowengrube")]},
  {n:"Basho-An", lat:47.99766, lon:7.84971, al:["Basho An"], a:"Merianstraße 10 (Altstadt)", kinds:["lokal","fein"],
   s:"Japanische Küche in Freiburg, empfohlen im Guide Michelin.", g:[frM("basho-an")]},
  {n:"Hirschen", lat:48.01537, lon:7.80155, al:["Hirschen Lehen","Hotel Hirschen"], a:"Breisgauer Straße 47 (Lehen)", kinds:["lokal","fein"],
   s:"Gasthaus im Stadtteil Lehen, die Küche setzt auf frische Produkte direkt vom Erzeuger.", g:[frM("hirschen72909")]},
  {n:"Cross-over", lat:47.96847, lon:7.69788, a:"St.-Erentrudis-Straße 12 (Schloss Reinach, Munzingen)", kinds:["lokal","fein"],
   s:"Modernes Restaurant unter alter Holzdecke im Schloss Reinach am Tuniberg. Schöne Terrasse im Hof. 2026 neu im Guide Michelin.", g:[frM("cross-over")]},
  /* ---- Slow Food Genussführer ---- */
  {n:"Kartoffelhaus", lat:47.98808, lon:7.84635, a:"Basler Straße 10 (Wiehre)", kinds:["lokal"],
   s:"Hier dreht sich vieles um die Kartoffel. Von Slow Food empfohlen.", g:[frS("kartoffelhaus")]},
  {n:"Das Blümchen", lat:48.00065, lon:7.71645, al:["Gasthaus Blume","Blümchen"], a:"Unterdorf 2 (Opfingen)", kinds:["lokal"],
   s:"Gasthaus im Winzerdorf Opfingen am Tuniberg, von Slow Food empfohlen.", g:[frS("gasthaus-blume")]},
  {n:"Scheunenstrauße Waltershofen", lat:48.02399, lon:7.72086, al:["Scheunenstrauße"], a:"Umkircher Straße 11 (Waltershofen)", kinds:["lokal"],
   s:"Straußwirtschaft mit eigenem Wein und einfachen Gerichten, von Slow Food empfohlen. Straußen öffnen nur zu bestimmten Zeiten im Jahr, vorher nachsehen.", g:[frS("scheunenstrausse")]},
  /* ---- Weinbars (Falstaff) ---- */
  {n:"Alte Wache – Haus der badischen Weine", lat:47.99529, lon:7.85342, al:["Alte Wache"], a:"Münsterplatz 38", kinds:["bar"],
   s:"Weinbar und Vinothek in der alten Wache von 1733. Ein Glas badischer Wein mit Blick auf das Münster, besser geht es kaum.", g:[frW()]},
  {n:"Trotte Weinbar", lat:47.99314, lon:7.85027, al:["Trotte"], a:"Fischerau 28 (Altstadt)", kinds:["bar"],
   s:"Junge Weinbar in der Fischerau mit mehreren hundert Weinen und kleinen, guten Gerichten.", g:[frW()]},
  {n:"Webers Weinstube", lat:47.98849, lon:7.85461, al:["Weber's Weinstube"], a:"Hildastraße 35 (Wiehre)", kinds:["bar","lokal"],
   s:"Klassiker in der Wiehre, ausgeschenkt werden die eigenen Weine der Familie Weber aus Ettenheim. Hier wird es oft spät.", g:[frW()]}
];

/* ---------- Freiburg: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. Inlandsreise, darum ohne Roaming und Stecker. */
{
const VF = "https://visit.freiburg.de/en/";
const Q = {
  wikiEn: ["Wikipedia (en) – Freiburg, Klimatabelle 1991–2020", "https://en.wikipedia.org/wiki/Freiburg_im_Breisgau"],
  wdienst: ["wetterdienst.de – Klima Freiburg", "https://www.wetterdienst.de/Deutschlandwetter/Freiburg_im_Breisgau/Klima/"],
  rvf: ["RVF – Tarifanpassung zum 1.1.2027", "https://www.rvf.de/aktuelles/tarifanpassung"],
  wel: ["RVF – WelcomeKarte", "https://www.rvf.de/en/fahrkarten-tarife/einzel-tageskarten/3-day-welcomekarte"],
  mus: ["Museen Freiburg – Besuch planen", "https://museen.freiburg.de/your-visit"],
  sil: ["Schauinslandbahn – Betriebszeiten", "https://www.schauinslandbahn.de/de/informationen/betriebszeiten"],
  silA: ["alpinaloewen.de – Schauinsland", "https://alpinaloewen.de/en/things-to-do/schauinsland-freiburg/"],
  uz: ["vignetdirect – Umweltzone Freiburg", "https://www.vignetdirect.com/de/umweltzonen/umweltzone-freiburg"],
  uzL: ["Bekanntmachung: neuer Luftreinhalteplan Freiburg (2025)", "https://www.simonswald.de/fileadmin/Dateien/Dateien/Verwaltung/Oeffentliche_Bekanntmachungen/2025-04-22_Bekanntmachung_Luftreinhalteplan__Freiburg_Inkrafttreten.pdf"],
  pr: ["Stadt Freiburg – Park and Ride", "https://www.freiburg.de/pb/2072928.html"],
  gepB: ["DB – Schließfächer Freiburg Hbf", "https://www.bahnhof.de/freiburg-breisgau-hbf/schliessfaecher"],
  gepS: ["Stasher – Gepäckaufbewahrung Freiburg", "https://stasher.com/de/gepackaufbewahrung/germany/freiburg-im-breisgau"],
  ihkK: ["IHK Konstanz – Ladenschluss", "https://www.ihk.de/konstanz/recht-und-steuern/handel-wettbewerb/ladenschlusszeiten/ladenschlussgesetz15882-1672062"],
  ihkS: ["IHK Stuttgart – Ladenschluss", "https://www.ihk.de/stuttgart/fuer-unternehmen/recht-und-steuern/gewerberecht/ladenschluss1-676906"],
  ft: ["kalenderpedia – Feiertage Baden-Württemberg 2027", "https://www.kalenderpedia.de/feiertage/feiertage-baden-wuerttemberg-2027.html"],
  ftS: ["schnelle-online – Kalender 2027 Baden-Württemberg", "https://www.schnelle-online.info/BW-Baden-Wuerttemberg/Kalender-2027.html"],
  numbeo: ["Numbeo – Lebenshaltungskosten Freiburg (Dez. 2026)", "https://www.numbeo.com/cost-of-living/in/Freiburg-im-Breisgau"],
  living: ["livingcost.org – Freiburg", "https://livingcost.org/cost/germany/freiburg-im-breisgau"],
  tb1: ["Freiburg Tourismus – Trinkwasserbrunnen Rathausplatz", VF + "trinkwasserbrunnen-rathausplatz"],
  tb2: ["Freiburg Tourismus – Trinkwasserbrunnen Oberlinden", VF + "trinkwasserbrunnen-oberlinden"],
  acc: ["Freiburg Tourismus – Barrierefrei unterwegs", VF + "info/service/accessibility"],
  st1: ["My Germany Vacation – Where to stay in Freiburg", "https://mygermanyvacation.com/where-to-stay-in-freiburg-im-breisgau/"],
  st2: ["wheretostayin.city – Freiburg", "https://www.wheretostayin.city/where-to-stay-in-freiburg"],
  ep: ["park-hirsch.de – Europa-Park Öffnungszeiten", "https://www.park-hirsch.de/europa-park/oeffnungszeiten/"],
  epO: ["Europa-Park – Pre-Opening und Saison", "https://www.europapark.de/en/theme-park/europa-park-pre-opening"],
  wf: ["Freiburger Weinfest", "https://weinfest.freiburg.de/"],
  bl: ["breisgau.live – Große Events 2027", "https://breisgau.live/breisgaunews/freiburg-diese-grossen-konzert-und-messe-events-steigen-2027"],
  fas: ["Freiburg Tourismus – Fasnetmendig-Umzug", VF + "grosser-fasnetmendigumzug"],
  muen: ["Freiburg Tourismus – Freiburger Münster", VF + "freiburg-muenster-cathedral"],
  muenH: ["Freiburger Münster", "https://www.freiburgermuenster.info/"],
  ihkR: ["IHK Karlsruhe – Rastatter Tunnel und neuer Fahrplan", "https://www.ihk.de/karlsruhe/fachthemen/verkehr/verkehr-aktuelles/inbetriebnahme-rastatter-tunnel-7259230"],
  db27: ["Deutsche Bahn – Update Fahrplan 2027", "https://www.deutschebahn.com/de/presse/presse-regional/pr-stuttgart-de/aktuell/presseinformationen/Update-Fahrplan-2027--14109164"]
};

FR.trip = {
  chk: "2026-12",
  clim: {
    st: "Freiburg, Mittel 1991–2020",
    hi: [5.6, 8.1, 12.3, 16.7, 20.7, 24.8, 26.4, 26.1, 21.6, 16.5, 9.8, 6.5],
    lo: [0.2, 1.1, 2.9, 5.7, 10.0, 13.7, 15.2, 14.9, 11.2, 8.1, 3.9, 1.3],
    rd: [15, 14, 14, 14, 16, 14, 14, 14, 12, 15, 15, 17],
    sun: [65, 92, 147, 181, 207, 233, 251, 234, 177, 115, 67, 56],
    best: [5, 6, 9, 10],
    src: [Q.wikiEn, Q.wdienst]
  },
  bestX: "Im Mai und Juni ist es warm und grün, im September und Oktober reifen die Trauben und die Straußwirtschaften sind offen. Juli und August können in der Stadt sehr heiß werden, dann hilft ein Ausflug auf den Schauinsland, dort ist es deutlich kühler. Ab Mitte November lockt der Weihnachtsmarkt. Im Schwarzwald liegt im Winter oft Schnee, während in der Stadt keiner fällt.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  book: [
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Die Sterne-Restaurants und kleinen Lokale mit Abzeichen in „Pause machen“ sind am Wochenende oft Wochen vorher voll. Reservier früh, Weinstuben ein paar Tage vorher.",
      when: "Sterne-Lokale einige Wochen vorher", lead: 28},
    {k: "epark", i: "ticket", n: "Europa-Park (wenn du hinwillst)", far: 1,
      x: "Tickets sind an ein Datum gebunden und an vollen Tagen ausverkauft, kauf sie vorher online. 2027 ist der Park vom 10. Januar bis 6. März zu, die Sommersaison läuft vom 20. März bis 24. September.",
      when: "sobald dein Tag feststeht", lead: 21,
      url: "https://www.europapark.de/", ul: "Tickets und Kalender",
      src: [Q.ep, Q.epO]},
    {k: "bett", i: "bed", n: "Unterkunft zu Weinfest, ZMF und Advent", tip: true, m: [7, 11, 12],
      x: "Anfang Juli zum Weinfest, zum Zelt-Musik-Festival und an den Adventswochenenden ist die Stadt voll. Dann früh buchen oder in Orten an der Bahn schlafen, etwa in Kirchzarten oder Breisach.",
      when: "möglichst früh", lead: 90}
  ],

  stay: [
    {k: "alt", n: "Altstadt", area: "muenster", fit: "Erster Besuch, kurzer Aufenthalt",
      pro: ["Münster, Gassen und Lokale direkt vor der Tür", "Fast alles zu Fuß"],
      con: ["Am Wochenende kann es nachts laut sein", "Wenige Parkplätze"],
      src: [Q.st1, Q.st2]},
    {k: "hbf", n: "Rund um den Hauptbahnhof", fit: "Anreise mit Zug, Ausflüge in die Umgebung",
      pro: ["Züge und Straßenbahnen vor der Tür", "Trotzdem nur ein kurzer Fußweg in die Altstadt"],
      con: ["Eher nüchterne Gegend mit Büros"],
      src: [Q.st1, Q.st2]},
    {k: "wiehre", n: "Wiehre", area: "wiehre", fit: "Ruhig und schön wohnen",
      pro: ["Ruhiges Viertel mit prächtigen Häusern aus dem 19. Jahrhundert", "Nah an Dreisam und Altstadt"],
      con: ["Weniger Restaurants als in der Altstadt", "Eher teuer"],
      src: [Q.st1, Q.st2]},
    {k: "stuehl", n: "Stühlinger", area: "stuehlinger", fit: "Junges Viertel, kleineres Budget",
      pro: ["Hinter dem Bahnhof, gut angebunden", "Echtes Alltagsleben mit Kneipen und Cafés"],
      con: ["Keine mittelalterlichen Gassen"],
      src: [Q.st1, Q.st2]},
    {k: "vauban", n: "Vauban", area: "aussen", far: 1, fit: "Familien, Interesse an grüner Stadt",
      pro: ["Ruhig und fast autofrei", "Mit der Straßenbahn direkt in die Stadt"],
      con: ["Ein Stück außerhalb"],
      src: [Q.st1, Q.st2]}
  ],
  stayNote: "Unsere Empfehlung beim ersten Besuch: Altstadt oder Bahnhofsnähe, für Ruhe die Wiehre.",

  sec: [
    {k: "anreise", i: "train", t: "Anreise, Parken, Gepäck", items: [
      {h: "Mit dem Zug", x: "Freiburg liegt an der Strecke Karlsruhe–Basel und hat ICE-Halte. Seit dem Fahrplanwechsel am 13. Dezember 2026 fahren die Fernzüge durch den neuen Rastatter Tunnel, und in Offenburg halten wieder stündlich ICE. Auf der Rheintalbahn wird aber weiter gebaut. Prüf deine Verbindung kurz vor der Fahrt, besonders von Mitte Mai bis Anfang Juli 2027.", src: [Q.ihkR, Q.db27]},
      {h: "Umweltplakette", x: "Die Umweltzone ist seit Mai 2025 aufgehoben. Du brauchst in Freiburg keine grüne Plakette mehr.", warn: "Manche älteren Seiten nennen die Umweltzone noch.", src: [Q.uz, Q.uzL]},
      {h: "Parken", x: "~Am entspanntesten parkst du auf einem Park-and-Ride-Platz am Stadtrand, etwa Paduaallee, Bissierstraße oder Munzinger Straße, und fährst mit der Straßenbahn hinein. In der Altstadt gibt es Parkhäuser, die Gassen selbst sind Fußgängerzone.", src: [Q.pr]},
      {h: "Gepäck abgeben", x: "Schließfächer gibt es im Hauptbahnhof an Gleis 1, in zwei Größen. Das große Fach fasst etwa einen großen Koffer.", src: [Q.gepB, Q.gepS]}
    ]},
    {k: "vorort", i: "ticket", t: "Tickets und Gästekarten", items: [
      {h: "Einzelfahrt und Tageskarte", x: "Ab 1. Januar 2027 kostet eine Einzelfahrt in der Stadt 3,20 € am Automaten und 2,70 € in der App, die Kurzstrecke 2,00 €. Die Tageskarte für die Stadt (Solo+) kostet 7,50 €. Das Deutschlandticket gilt in allen Bussen, Straßenbahnen und Regionalzügen.", warn: "Preise vom Verkehrsverbund selbst, ohne zweite Quelle.", src: [Q.rvf]},
      {h: "WelcomeKarte", x: "Drei Tage Bus und Bahn in der ganzen Region, dazu eine Berg- und Talfahrt mit der Schauinslandbahn und freier Eintritt in die städtischen Museen. Erwachsene zahlen 27 €, Kinder unter 15 Jahren 16 €.", src: [Q.wel, Q.mus]},
      {h: "Lohnt sich die Karte?", x: "~Ja, sobald du auf den Schauinsland willst: Allein die Seilbahn kostet hin und zurück 15 €. Schläfst du in einem Ferienort im Schwarzwald, frag den Gastgeber nach der KONUS-Karte, damit sind Bus und Regionalzug kostenlos."}
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten, Feiertage, Museen", items: [
      {h: "Läden", x: "Montag bis Samstag dürfen Geschäfte öffnen, wie sie wollen, die meisten schließen am frühen Abend. Sonntags und an Feiertagen ist zu. Am 24. Dezember ist um 14 Uhr Schluss.", src: [Q.ihkK, Q.ihkS]},
      {h: "Museen", x: "Die städtischen Museen sind Dienstag bis Sonntag von 10 bis 17 Uhr offen, an einem Abend pro Woche bis 19 Uhr. Montags ist zu. Unter 27 Jahren ist der Eintritt frei, auch mit der WelcomeKarte.", src: [Q.mus, Q.wel]},
      {h: "Schauinslandbahn", x: "Sie fährt täglich von 9 bis 17 Uhr, in den Sommerferien bis 18 Uhr. Vom 15. Februar bis 19. März 2027 ist sie wegen Revision geschlossen.", warn: "Die Revision steht nur beim Betreiber, bei Wind kann die Bahn auch sonst stehen.", src: [Q.sil, Q.silA]},
      {h: "Feiertage", x: "1.1., 6.1., Karfreitag, Ostermontag, 1.5., Christi Himmelfahrt, Pfingstmontag, Fronleichnam, 3.10., 1.11., 25. und 26.12.", src: [Q.ft, Q.ftS]}
    ]},
    {k: "geld", i: "coin", t: "Geld und Tagesbudget", items: [
      {h: "Was kostet ein Tag?", x: "Grobe Richtwerte: Cappuccino um 3,60 €, einfaches Essen um 15 €, Abendessen für zwei im mittleren Restaurant um 70 €, Bier um 4,75 €.", warn: "Durchschnittswerte aus Nutzerangaben (Numbeo Dez. 2026, livingcost in Dollar umgerechnet), keine amtlichen Preise.", src: [Q.numbeo, Q.living]}
    ]},
    {k: "technik", i: "plug", t: "Wasser", items: [
      {h: "Leitungswasser", x: "In der Altstadt stehen öffentliche Trinkbrunnen, etwa am Rathausplatz und in Oberlinden. Füll dort deine Flasche auf. Das Wasser aus den Bächle ist kein Trinkwasser.", src: [Q.tb1, Q.tb2]}
    ]},
    {k: "barriere", i: "access", t: "Barrierefreiheit", items: [
      {h: "Stufenlos durch die Stadt", x: "Freiburg Tourismus beschreibt einen 2,5 Kilometer langen, weitgehend stufenlosen Weg vom Hauptbahnhof über Rathausplatz und Münsterplatz zum Platz der Alten Synagoge. Straßenbahnen und Schauinslandbahn sind barrierefrei. Das Pflaster ist stellenweise holprig.", src: [Q.acc, ["Freiburg Tourismus – Barrierefreie Sehenswürdigkeiten", VF + "accessible-sights"]]}
    ]},
    {k: "sicher", i: "shield", t: "Ausflüge ins Ausland", items: [
      {h: "Ausweis nicht vergessen", x: "~Nach Colmar, Straßburg oder Basel nimmst du Personalausweis und Krankenversicherungskarte mit. In der Schweiz zahlst du mit Franken oder Karte, auf Schweizer Autobahnen brauchst du eine Vignette. Dort gelten auch die EU-Handytarife nicht automatisch, schalte Datenroaming im Zweifel aus."}
    ]}
  ],
  pack: ["Bequeme Schuhe, das Pflaster aus Rheinkieseln ist holprig", "Trinkflasche, Trinkbrunnen gibt es in der Altstadt", "Warme Schicht und Regenjacke für den Schwarzwald", "Personalausweis für Elsass und Schweiz"],

  closed: [{wd: [1], n: "Städtische Museen", x: "Montags geschlossen."}],
  cal: [
    {from: "2027-02-08", to: "2027-02-08", n: "Fasnetmendig", x: "Großer Narrenumzug durch die Altstadt ab 14 Uhr. Straßenbahnen fahren dann nur eingeschränkt durch die Innenstadt.", src: [Q.fas, Q.bl]},
    {from: "2027-07-01", to: "2027-07-06", n: "Weinfest auf dem Münsterplatz", x: "Jeden Abend voll und fröhlich, Hotels früh buchen.", src: [Q.wf, Q.bl]},
    {from: "2027-11-18", to: "2027-12-23", n: "Weihnachtsmarkt", x: "Am schönsten unter der Woche am Nachmittag.", src: [Q.bl]}
  ],
  hol: [["01-01","Neujahr"],["01-06","Heilige Drei Könige"],["05-01","Tag der Arbeit"],["10-03","Tag der Deutschen Einheit"],["11-01","Allerheiligen"],["12-25","1. Weihnachtstag"],["12-26","2. Weihnachtstag"]],
  holMove: ["karfr", "osterm", "himmelf", "pfingstm", "fronl"]
};
}

/* ---------- Freiburg: Umgebung (Tab „Umgebung“, Format quelle/umgebung.js) ----------
   Stand 25.12.2026, recherchiert von Claude mit dem festen Quellen-Mix (Schwarzwald Tourismus, Hochschwarzwald Tourismus,
   Betreiber von Bahnen, Museen und Parks, VDP, Wikipedia).
   Fahrzeiten sind ca.-Werte ab der Altstadt, die Knöpfe öffnen Google Maps live. Koordinaten aus OpenStreetMap
   (Workflow „Orte prüfen“, quelle/check-fr-umg.json, check-fr2.json, check-fr3.json).
   Weinführer: Eichelmann 2027 (höchste Klasse, 5 Sterne), Vinum Weinguide 2026 (bis 5 Sterne), Falstaff-Sterne für Weingüter (bis 5). */
if (typeof WSRC !== "undefined"){
  if (!WSRC.eich) WSRC.eich = {n:"Eichelmann", c:"#7A3B1D", d:"Eichelmann Deutschlands Weine, Sterne für das ganze Weingut (5 = Weltklasse)"};
  if (!WSRC.fad) WSRC.fad = {n:"Falstaff", c:"#8C1D40", d:"Falstaff Weinguide Deutschland, Sterne für das ganze Weingut (bis 5)"};
  ["eich","fad"].forEach(k => { if (!WORDER.includes(k)) WORDER.push(k); });
}
const FRU = {
  eich: "https://www.nikos-weinwelten.de/beitrag/weinguide-eichelmann-2027-alle-auszeichnungen",
  eich2: "https://schiller-wine.blogspot.com/2026/12/germanys-50-best-winemakers-with-55.html",
  vin: "http://schiller-wine.blogspot.com/2025/12/baden-top-winemakers-vinum-weinguide.html",
  fad: "https://www.falstaff.com/en/listings/the-best-wineries-in-baden",
  gl: "https://gleichenstein.com/vinum-weinguide-deutschland-2026-ausgezeichnet-von-der-redaktion-des-vinum-weinguide-deutschland-als-winzer-des-jahres-der-region-baden/"
};
const frE = () => ({s:"eich", l:"5 Sterne", y:"2027", u:FRU.eich});
const frV = l => ({s:"vin", l:`${l} von 5 Sternen`, y:"2026", u:FRU.vin});
const frF = n => ({s:"fad", l:`${n} Sterne`, y:"", u:FRU.fad});
const FRQ = {
  st: ["Schwarzwald Tourismus", "https://www.schwarzwald-tourismus.info/"],
  hs: ["Hochschwarzwald Tourismus", "https://www.hochschwarzwald.de/"],
  e27: ["Eichelmann 2027: 5-Sterne-Weingüter", FRU.eich2],
  v26: ["Vinum Weinguide 2026: Spitzenbetriebe in Baden", FRU.vin],
  fa: ["Falstaff: Die besten Weingüter in Baden", FRU.fad],
  w: (n, t) => ["Wikipedia: " + n, "https://de.wikipedia.org/wiki/" + (t || n).replace(/ /g, "_")]
};
const FR_WINE = "Weinprobe und Verkauf am besten vorher anmelden. Öffnungszeiten stehen auf der Seite des Weinguts.";
const FR_DRIVE = "Wenn du Wein oder Bier probierst, fahr nicht selbst. Mit Zug und Bus bist du entspannter unterwegs.";
const FR_CH = "In die Schweiz und nach Frankreich nimmst du deinen Ausweis mit. ";

FR.around = { max: 90,
 wl: {n:"Weingüter & Brauerei", sub:"🍷🍺 Weingüter und Brauerei", rated:"🍷 Nur mit Bewertung", sum:"nur Weingüter mit Bewertung", lbl:"Bewertungen der Weinführer"},
 ptNote: "In Freiburg und den Nachbarkreisen gelten die Tickets des Regio-Verkehrsverbunds (RVF), weiter weg braucht es andere Fahrkarten. Mit der WelcomeKarte ist auch die Schauinslandbahn dabei. In vielen Ferienorten im Schwarzwald bekommst du vom Gastgeber die KONUS-Gästekarte und fährst damit kostenlos Bus und Regionalzug. Andere Bergbahnen, Schiffe und Eintritte kosten extra.",
 trips: [
/* ---- Berge und Schluchten ---- */
{k:"schauinsland", n:"Schauinsland", c:["bahn","alm","natur"], lat:47.90962, lon:7.89152, km:12, d:2, q:"Schauinslandbahn Talstation, Horben",
 pt:{min:55, how:[["🚊","Tram 2 bis Günterstal, ca. 15 Min."],["🚌","Bus 21 bis zur Talstation der Schauinslandbahn, ca. 7 Min."],["🚡","Seilbahn zum Gipfel, ca. 20 Min."]]},
 car:{min:30, park:"Parkplätze an der Talstation in Horben und oben auf der Passhöhe."},
 sn:"Die Seilbahn fährt fast das ganze Jahr, 2027 ist sie vom 15. Februar bis 19. März wegen Revision zu.",
 x:`Freiburgs Hausberg heißt zu Recht so: Von 1284 Metern schaust du weit ins Land, über die Rheinebene bis zu den Vogesen und an klaren Tagen zu den Alpen. Hinauf schwebst du in 20 Minuten mit der Schauinslandbahn. Oben stehen die Windbuchen, vom Sturm zu schiefen Gestalten geformt.`,
 l:`Früher hieß der Berg Erzkasten. Rund 800 Jahre lang holten Bergleute hier Silber, Blei und Zink aus der Tiefe. Mit dem Silber wurde Freiburg reich, und ohne diesen Berg gäbe es das Münster wohl nicht so, wie du es kennst. Erst 1954 war Schluss.

Die Seilbahn wurde 1930 eröffnet. Sie war die erste Seilbahn der Welt für Personen, bei der die Kabinen im Kreis umlaufen. Seitdem schwebst du 3,6 Kilometer weit und fast 750 Meter hoch, erst über den Wald und am Ende über die Weiden.

Von der Bergstation gehst du in etwa zehn Minuten zum Aussichtsturm auf dem Gipfel. Danach lohnt sich der Weg zu den Windbuchen. Der Westwind drückt die Bäume so stark, dass sie nur zu einer Seite wachsen. Sie sehen aus, als würden sie weglaufen.

Wer tiefer in die Geschichte will, besucht in der warmen Jahreszeit das Museumsbergwerk mit seinen alten Stollen oder den Schniederlihof. Dieser Bauernhof steht seit 1593 am Hang und wurde bis 1966 bewirtschaftet.`,
 vor:["Aussichtsturm auf dem Gipfel","Windbuchen auf der Hochfläche","Museumsbergwerk und Schniederlihof (nur in der Saison)"],
 src:[["Schauinslandbahn","https://www.schauinslandbahn.de/de/informationen/betriebszeiten"],FRQ.w("Schauinsland"),["alpinaloewen.de: Schauinsland","https://alpinaloewen.de/en/things-to-do/schauinsland-freiburg/"]]},

{k:"feldberg", n:"Feldberg und Feldsee", c:["alm","natur","bahn"], lat:47.86378, lon:8.03076, km:40, d:3, q:"Feldbergbahn, Feldberg (Schwarzwald)",
 pt:{min:80, how:[["🚆","Zug durch das Höllental bis Feldberg-Bärental, ca. 45 Min."],["🚌","Bus nach Feldberg-Ort, ca. 15 Min."]]},
 car:{min:50, park:"Großes Parkhaus in Feldberg-Ort, kostenpflichtig."},
 sn:"Im Winter Skigebiet, im Frühling kann oben bis in den Mai Schnee liegen.",
 x:`Der Feldberg ist mit fast 1500 Metern der höchste Berg Deutschlands außerhalb der Alpen. Oben ist er kahl und weit, mit Weiden, Wind und Blick bis zu den Alpen. Eine Kabinenbahn bringt dich auf den Vorgipfel Seebuck, und tief unter der Felswand liegt dunkel der Feldsee.`,
 l:`Auf dem Feldberg fühlst du dich nicht wie im Schwarzwald, sondern fast wie im Norden Europas. Der Gipfel hat keine Bäume, das Wetter wechselt schnell, und hier wachsen Pflanzen, die sonst nur in den Alpen zu Hause sind. Das Naturschutzgebiet gilt als das älteste und größte in Baden-Württemberg. Bleib darum bitte auf den Wegen.

Am einfachsten fährst du mit der Kabinenbahn auf den Seebuck. Dort steht der Feldbergturm mit einer Aussichtsplattform und, sehr badisch, einem kleinen Museum über Schwarzwälder Schinken. Von hier gehst du über den Rücken zum eigentlichen Gipfel.

Unter dem Seebuck fällt der Berg steil ab. Unten liegt der Feldsee, ein kreisrunder See, den ein Gletscher in der Eiszeit ausgeschürft hat. Baden ist verboten, aber der Weg rund ums Ufer ist wunderschön.

Zwischendurch kehrst du in einer Hütte ein. Die St. Wilhelmer Hütte, die Zastler Hütte und die Baldenweger Hütte liegen alle an den Wegen rund um den Gipfel. Für Kinder gibt es beim Haus der Natur den Wichtelpfad.`,
 vor:["Mit der Kabinenbahn auf den Seebuck","Rundweg um den Feldsee","Haus der Natur mit Wichtelpfad"],
 src:[FRQ.w("Feldberg","Feldberg_(Berg_im_Schwarzwald)"),["Liftverbund Feldberg","https://www.liftverbund-feldberg.de/"],FRQ.hs]},

{k:"belchen", n:"Belchen", c:["bahn","alm","natur"], lat:47.82104, lon:7.84314, km:35, d:3, q:"Belchen-Seilbahn, Multen, Aitern",
 pt:{min:90, how:[["🚆","Zug über Bad Krozingen nach Münstertal, ca. 45 Min."],["🚌","Bus 430 zur Haltestelle „Multen, Belchenbahn Talstation“. Er fährt selten, vorher den Fahrplan prüfen."]]},
 car:{min:55, park:"Parkplatz an der Talstation in Multen. Die Gipfelstraße ist für Autos gesperrt."},
 x:`Viele Einheimische finden den Belchen schöner als den Feldberg. Er ist 1414 Meter hoch, hat eine kahle, runde Kuppe und einen Rundweg, der dich einmal um den Gipfel führt. An klaren Herbsttagen siehst du die Alpenkette von der Zugspitze bis zum Mont Blanc.`,
 l:`Der Belchen steht frei über dem Rheintal, darum ist die Aussicht hier so gewaltig. Unter dir liegt das Münstertal, dahinter die Rheinebene, und auf der anderen Seite die Vogesen. An klaren Tagen im Herbst und Winter reihen sich im Süden die Alpen auf, von der Zugspitze bis zum Mont Blanc.

Seit 2001 fährt eine Kabinenbahn hinauf. Seitdem ist die Straße zum Gipfel für private Autos gesperrt, und es ist ruhig geworden. Von der Bergstation läufst du bequem rund um die Kuppe, das dauert ungefähr eine halbe Stunde. Das Belchenhaus daneben ist das höchstgelegene Gasthaus in Baden-Württemberg.

Der Name ist ein kleines Rätsel. Rund um das Rheinknie gibt es mehrere Berge, die Belchen heißen: im Schwarzwald, im Elsass und in der Schweiz. Von hier aus geht die Sonne an den Tagen, wenn Tag und Nacht gleich lang sind, hinter dem Elsässer Belchen unter. Manche glauben, dass schon die Kelten die Berge als Kalender benutzt haben. Bewiesen ist das nicht, aber es passt zur Stimmung hier oben.`,
 vor:["Gipfelrundweg, ca. 30 Min.","Belchenhaus mit Terrasse","Auf dem Rückweg Kloster St. Trudpert im Münstertal"],
 src:[["Schwarzwald Tourismus: Belchen-Seilbahn","https://www.schwarzwald-tourismus.info/attraktionen/belchen-seilbahn-b9487f9c25"],FRQ.w("Belchen (Schwarzwald)"),FRQ.w("Belchen-System")]},

{k:"todtnau", n:"Todtnauer Wasserfall und Hängebrücke", c:["natur"], lat:47.84362, lon:7.93938, km:30, d:2, q:"Blackforestline, Todtnau",
 pt:{min:90, how:[["🚆","Zug nach Kirchzarten, ca. 15 Min."],["🚌","Bus über den Notschrei nach Todtnau, ca. 50 Min."],["🚌","Bus 140 Richtung Todtnauberg bis zum Wasserfall"]]},
 car:{min:45, park:"Parkplätze am oberen und unteren Eingang."},
 sn:"Brücke von November bis März etwa 9 bis 16.30 Uhr, im Sommer bis 20.30 Uhr. Bei Sturm und Eis geschlossen.",
 x:`Das Wasser stürzt hier in mehreren Stufen fast 100 Meter in die Tiefe. Seit 2023 schwebt darüber die Blackforestline, eine 450 Meter lange Hängebrücke, an der höchsten Stelle etwa 120 Meter über dem Tal. Du gehst frei durch die Luft.`,
 l:`Der Todtnauer Wasserfall ist einer der höchsten Naturwasserfälle in Deutschland. In fünf Stufen fällt der Stübenbächle 97 Meter tief, allein die höchste Stufe misst 60 Meter. Am eindrucksvollsten ist er im Frühling, wenn der Schnee schmilzt, und in kalten Wintern, wenn er zu Eis erstarrt.

Seit Pfingsten 2023 hat das Tal eine zweite Attraktion. Die Blackforestline ist eine Hängebrücke, 450 Meter lang und an der höchsten Stelle rund 120 Meter über dem Grund. Wer nicht schwindelfrei ist, schaut lieber geradeaus auf den Wald.

Das Ticket gilt für Brücke und Wasserfall, ein Rundweg verbindet beides. Plane etwa anderthalb bis zwei Stunden ein, und zieh feste Schuhe an, denn der Weg neben dem Wasser ist steil und oft nass.

Auf der Hinfahrt über den Notschrei kommst du nah am Schauinsland vorbei. Mit dem Auto lässt sich beides gut an einem Tag verbinden.`,
 vor:["Hängebrücke Blackforestline","Rundweg am Wasserfall","Todtnauberg mit weitem Blick"],
 src:[["Blackforestline","https://blackforestline.info/"],FRQ.w("Todtnauer Wasserfall"),FRQ.st]},

{k:"ravenna", n:"Höllental und Ravennaschlucht", c:["natur"], lat:47.91660, lon:8.07351, km:25, d:2, q:"Hofgut Sternen, Breitnau",
 pt:{min:55, how:[["🚆","Zug durch das Höllental nach Hinterzarten, ca. 35 Min."],["🚌","Bus hinunter zur Haltestelle Höllsteig, ca. 10 Min., oder ca. 1 Std. zu Fuß bergab durch das Löffeltal"]]},
 car:{min:30, park:"Großer Parkplatz am Hofgut Sternen."},
 sn:"Im Winter können die Stege in der Schlucht vereist oder gesperrt sein.",
 x:`Das Höllental ist eng und dunkel, und an seinem oberen Ende öffnet sich die Ravennaschlucht mit Stegen, Wasserfällen und einer alten Mühle. Über dir spannt sich ein 37 Meter hohes Viadukt, über das die Züge nach Titisee rollen. Im Advent steht darunter einer der schönsten Weihnachtsmärkte Deutschlands.`,
 l:`Schon die Anfahrt ist ein Erlebnis. Hinter Himmelreich rücken die Felsen immer näher zusammen, das Tal heißt nicht umsonst Höllental. An der engsten Stelle steht oben auf dem Fels ein Hirsch aus Bronze. Der Sage nach sprang hier ein Hirsch in Todesangst über die Schlucht und entkam seinem Jäger.

Am Ende des Tals liegt das Hofgut Sternen. Hier wechselten die Kutschen ihre Pferde, bevor es steil hinaufging. 1770 soll Marie-Antoinette auf dem Weg zu ihrer Hochzeit nach Frankreich hier Halt gemacht haben, und 1779 übernachtete Goethe. Ein paar Schritte entfernt steht die kleine Kapelle St. Oswald von 1148.

Hinter dem Gasthof beginnt der Weg in die Ravennaschlucht. Er führt unter dem Viadukt hindurch und über Holzstege am Bach entlang, vorbei an zwei Wasserfällen. An der Großjockenmühle von 1883 floss das Wasser früher durch das Dach auf das Mühlrad.

Im Advent leuchtet unter dem Viadukt der Weihnachtsmarkt, 2026 war er von Donnerstag bis Sonntag geöffnet. Du brauchst eine Karte, und die sind schnell weg. Kauf sie im Vorverkauf.`,
 vor:["Hofgut Sternen mit Glasbläserei","Stege und Wasserfälle in der Ravennaschlucht","Kapelle St. Oswald von 1148"],
 src:[FRQ.w("Ravennaschlucht"),["Hofgut Sternen","https://www.hofgut-sternen.de/"],FRQ.hs]},

{k:"wutach", n:"Wutachschlucht", c:["natur"], lat:47.84265, lon:8.32064, km:55, d:3, m:[4,5,6,7,8,9,10], q:"Schattenmühle, Löffingen",
 pt:{min:85, how:[["🚆","Zug nach Löffingen, ca. 1 Std."],["🚌","Wanderbus zur Schattenmühle, ca. 15 Min. Er fährt nur in der Saison, vorher den Fahrplan prüfen."]]},
 car:{min:50, park:"Wanderparkplätze an der Schattenmühle und der Wutachmühle."},
 sn:"Beste Zeit April bis Oktober. Nach Unwettern sind Wege manchmal gesperrt.",
 x:`Wild und fast ohne Straßen: Die Wutach hat sich 60 bis 170 Meter tief in den Fels gegraben. Der Weg führt über schmale Pfade, Stege und an Felswänden entlang, vorbei an Orchideen und mit etwas Glück an einem Eisvogel. Eine Wanderung für einen ganzen Tag, mit guten Schuhen.`,
 l:`Die Wutach kommt vom Feldberg herunter und hat eine der wildesten Schluchten Deutschlands geschaffen. Auf dem Weg wechselt das Gestein: oben Granit, dann roter Buntsandstein, dann heller Muschelkalk mit steilen Wänden. Wer hier wandert, läuft durch viele Millionen Jahre Erdgeschichte.

Seit 1939 steht die Schlucht unter Naturschutz. Hier wachsen rund 1200 Pflanzenarten, darunter etwa 40 Orchideen. Am Wasser jagen Wasseramseln und Eisvögel, und über den Felsen kreisen Wanderfalken.

Das schönste Stück liegt zwischen der Schattenmühle und der Wutachmühle. Plane mit Pausen vier bis fünf Stunden ein. An manchen Stellen ist der Pfad schmal und mit Seilen gesichert, du solltest also trittsicher sein. An einer Stelle verschwindet ein Teil des Flusses einfach im Boden und kommt weiter unten wieder heraus.

Nimm genug zu essen und zu trinken mit, unterwegs gibt es kaum Einkehr. In der Saison bringt dich der Wanderbus am Ende zurück zum Start.`,
 vor:["Weg von der Schattenmühle zur Wutachmühle","Ruinen von Bad Boll","Wutachversickerung"],
 src:[FRQ.w("Wutachschlucht"),["Hochschwarzwald: Wutachschlucht","https://www.hochschwarzwald.de/Wandern/Wutachschlucht"]]},

{k:"triberg", n:"Triberger Wasserfälle", c:["natur","dorf"], lat:48.12636, lon:8.22765, km:60, d:3, q:"Triberger Wasserfälle",
 pt:{min:100, how:[["🚆","Zug nach Offenburg, ca. 30 bis 45 Min."],["🚆","Schwarzwaldbahn nach Triberg, ca. 45 Min."],["🚶","Vom Bahnhof ca. 20 Min. bergauf oder Bus"]]},
 car:{min:60, park:"Parkhäuser und Parkplätze im Ort."},
 x:`Über sieben Stufen rauscht die Gutach hier 163 Meter ins Tal, bis 22 Uhr werden die Wasserfälle beleuchtet. Triberg lebt außerdem von der Kuckucksuhr, in der Hauptstraße rufen Hunderte davon. Das ist sehr touristisch, macht aber Spaß. Schon die Fahrt mit der Schwarzwaldbahn und ihren vielen Tunneln ist die Reise wert.`,
 src:[FRQ.w("Triberger Wasserfälle"),["Triberg Tourismus","https://www.triberg.de/"],FRQ.st]},

/* ---- Seen ---- */
{k:"titisee", n:"Titisee", c:["see"], lat:47.90335, lon:8.15557, km:32, d:2, q:"Seestraße, Titisee",
 pt:{min:45, how:[["🚆","S-Bahn durch das Höllental nach Titisee, ca. 40 Min."],["🚶","Vom Bahnhof ca. 5 Min. zum Ufer"]]},
 car:{min:40, park:"Mehrere große, kostenpflichtige Parkplätze im Ort."},
 x:`Der bekannteste See im Schwarzwald liegt auf rund 840 Metern zwischen dunklen Tannen. An der Uferstraße drängen sich Kuckucksuhren und Reisebusse. Aber schon zehn Minuten weiter auf dem Uferweg wird es ruhig. Leih dir ein Ruderboot oder geh in knapp zwei Stunden einmal um den See.`,
 l:`Ein Gletscher vom Feldberg hat in der Eiszeit die Mulde für diesen See geschaffen. Das Geröll, das er vor sich herschob, staut bis heute das Wasser. Der See ist gut einen Quadratkilometer groß und im Schnitt 20 Meter tief.

Woher der lustige Name kommt, weiß niemand genau. Manche erzählen vom römischen Feldherrn Titus, andere von einem alten Wort für kleine Kinder. Es gibt auch Sagen: Auf dem Grund soll eine versunkene Stadt liegen, deren Bewohner so reich und so dumm waren, dass sie Brotlaibe als Schuhe trugen.

Der Ort am Nordufer ist seit über hundert Jahren ein Ferienziel. An der Seestraße reihen sich Souvenirläden, Cafés und Bootsverleihe. Wenn es dir zu voll ist, geh los. Der Rundweg ist ungefähr sechs Kilometer lang und fast eben.

Bei Regen ist das Badeparadies Schwarzwald eine gute Idee, ein großes Spaßbad. Und die Fahrt mit dem Zug durch das Höllental ist schon für sich ein Ausflug.`,
 vor:["Rundweg um den See, ca. 6 km","Ruder- und Tretboote am Nordufer","Badeparadies Schwarzwald bei Regen"],
 src:[FRQ.w("Titisee"),FRQ.hs,["Badeparadies Schwarzwald","https://www.badeparadies-schwarzwald.de/"]]},

{k:"schluchsee", n:"Schluchsee", c:["see","natur"], lat:47.81859, lon:8.17704, km:48, d:3, q:"Schluchsee, Strandbad",
 pt:{min:65, how:[["🚆","S-Bahn durch das Höllental weiter über Titisee nach Schluchsee, ca. 1 Std."],["🚶","Vom Bahnhof bist du sofort am Ufer"]]},
 car:{min:50, park:"Parkplätze am Bahnhof, in Aha und an der Staumauer."},
 x:`Der größte See im Schwarzwald ist gut sieben Kilometer lang und liegt auf 930 Metern. Er ist ruhiger als der Titisee und besser zum Schwimmen, Segeln und Radeln. Die Dreiseenbahn fährt direkt am Ufer entlang, und im Sommer bringt dich ein Schiff zur nächsten Bucht.`,
 l:`Bis vor hundert Jahren lag hier ein kleiner Gletschersee. Dann baute man von 1929 bis 1932 eine Staumauer, 63 Meter hoch, und das Wasser stieg. Seitdem ist der Schluchsee der größte See im Schwarzwald, und er hilft, Strom zu speichern: Bei Bedarf rauscht das Wasser durch Rohre ins Tal, später wird es wieder hinaufgepumpt.

Davon merkst du am Ufer wenig. Du kannst hier baden, das Wasser wird regelmäßig geprüft. In manchen Sommern gibt es Blaualgen, achte dann auf die Hinweise am Ufer. Warm wird der See allerdings nie so richtig, er liegt immerhin 930 Meter hoch. Am windigen Nachmittag ziehen Segelboote und Surfer übers Wasser.

Der Weg rund um den See ist etwa 18 Kilometer lang und eignet sich gut zum Radfahren. Einfacher ist es so: Du gehst ein Stück am Westufer entlang bis zum Unterkrummenhof, einem Bauernhof von 1788 mit Vesperstube, und fährst mit dem Schiff zurück, das von Mai bis Oktober unterwegs ist.

Die Bahnstrecke hierher gehört zu den schönsten im Schwarzwald. In Feldberg-Bärental hältst du am höchsten Bahnhof der Deutschen Bahn mit normaler Spurweite, auf 967 Metern.`,
 vor:["Baden und Bootsverleih in Schluchsee","Unterkrummenhof am Westufer","Staumauer bei Seebrugg"],
 src:[FRQ.w("Schluchsee"),FRQ.hs,FRQ.w("Bahnhof Feldberg-Bärental")]},

/* ---- Klöster und Städtchen im Schwarzwald ---- */
{k:"stpeter", n:"St. Peter und St. Märgen", c:["kloster","alm"], lat:48.01661, lon:8.03250, km:20, d:2, rain:1, q:"Klosterkirche St. Peter, Schwarzwald",
 pt:{min:45, how:[["🚆","S-Bahn nach Kirchzarten, ca. 15 Min."],["🚌","Bus 7216 nach St. Peter, ca. 25 Min., weiter nach St. Märgen"]]},
 car:{min:30, park:"Parkplätze am Kloster und im Ort."},
 x:`Oben auf den Wiesen des Schwarzwalds liegt ein Kloster, das innen vor Gold und Farben leuchtet. Die Herzöge von Zähringen, die Freiburg gründeten, sind hier begraben. Das Schönste ist die Bibliothek im Stil des Rokoko, die du nur bei einer Führung siehst. Danach wartet eine Wanderung mit weitem Blick.`,
 l:`Um 1093 ließ Herzog Berthold der Zweite von Zähringen das Kloster hierher verlegen. Es wurde das Hauskloster seiner Familie. In der Kirche erinnern Figuren an den Pfeilern an die Herzöge, und auch ihre Gräber sind hier.

Die heutige Kirche entstand in den 1720er-Jahren. Der Baumeister Peter Thumb schuf einen hellen Raum, Franz Joseph Spiegler malte die Decke, und Joseph Anton Feuchtmayer formte die Figuren. Für eine Kirche in einem Dorf ist das eine unglaubliche Pracht.

Noch schöner ist die Bibliothek. Eine geschwungene Galerie, weiße und goldene Verzierungen, und oben stehen Figuren, die für die Künste und Wissenschaften stehen. Einst lagen hier rund 20.000 Bücher. Führungen gibt es an mehreren Tagen der Woche, schau vorher auf die Zeiten.

Eine Viertelstunde mit dem Bus weiter liegt St. Märgen mit den zwei Türmen seiner Klosterkirche. Zwischen beiden Orten führt der Panoramaweg über die Höhen, knapp neun Kilometer lang. Und am Ziel gibt es im Café Goldene Krone Kuchen, gebacken von den Landfrauen aus dem Dorf.`,
 vor:["Klosterkirche und Bibliothek in St. Peter (Führung)","Panoramaweg nach St. Märgen","Café Goldene Krone in St. Märgen"],
 src:[FRQ.w("Kloster St. Peter auf dem Schwarzwald"),["Gemeinde St. Peter","https://www.st-peter.eu/"],FRQ.hs]},

{k:"stblasien", n:"Dom St. Blasien", c:["kloster"], lat:47.75988, lon:8.13003, km:60, d:3, rain:1, q:"Dom St. Blasien",
 pt:{min:95, how:[["🚆","S-Bahn über Titisee nach Seebrugg, ca. 1 Std. 10 Min."],["🚌","Bus nach St. Blasien, ca. 20 Min."]]},
 car:{min:60, park:"Parkplätze am Rand des kleinen Zentrums."},
 x:`Mitten im Wald steht plötzlich eine riesige Kuppel. Der Dom von St. Blasien ist außen 62 Meter hoch, innen ganz weiß und so weit, dass du unwillkürlich leise wirst. Die Kuppel misst 36 Meter und war bei der Weihe 1783 eine der größten in Europa.`,
 l:`Wer durch die Wälder nach St. Blasien fährt, rechnet nicht mit so etwas. Eine Kuppel wie in Rom, in einem Städtchen mit nicht einmal 4000 Einwohnern.

Hier lag eines der reichsten Klöster im Schwarzwald. Nach einem Brand wollte der Fürstabt Martin Gerbert zeigen, was möglich ist. Er holte den französischen Baumeister Pierre Michel d’Ixnard. 1783 wurde die Kirche geweiht, damals die drittgrößte Kuppelkirche Europas.

Das Glück hielt nicht lange. Schon 1806 kam das Kloster an Baden, die Mönche zogen später nach Österreich. In die Gebäude kam eine Fabrik, und 1874 brannte es wieder: Die Kuppel stürzte ein. Erst 1913 war innen alles fertig aufgebaut.

Geh hinein und stell dich genau in die Mitte. Zwanzig hohe Säulen tragen die Kuppel, alles ist weiß, und das Licht kommt von oben. Klatsch lieber nicht, aber sprich einmal leise und hör, wie der Raum antwortet. Auf dem Weg liegen der Schluchsee und die Brauerei Rothaus.`,
 vor:["Kuppelraum mit 20 Säulen","Klosterhof und Kurgarten","Unterwegs Schluchsee und Brauerei Rothaus"],
 src:[FRQ.w("Dom St. Blasien"),["St. Blasien","https://www.stblasien.de/"],FRQ.hs]},

{k:"gengenbach", n:"Gengenbach", c:["dorf"], lat:48.40402, lon:8.01570, km:65, d:3, q:"Marktplatz, Gengenbach",
 pt:{min:65, how:[["🚆","Zug nach Offenburg, ca. 30 bis 45 Min."],["🚆","Regionalbahn nach Gengenbach, ca. 10 Min."],["🚶","Vom Bahnhof ca. 5 Min. zum Marktplatz"]]},
 car:{min:55, park:"Parkplätze am Rand der Altstadt."},
 x:`Drei Tore, viel Fachwerk und Geranien an jedem Fenster: Gengenbach sieht aus wie ein Bilderbuch. Im Advent wird das Rathaus zum riesigen Adventskalender, und jeden Abend um 18 Uhr geht eines der 24 Fenster auf. Geh unbedingt durch die krumme Engelgasse.`,
 l:`Gengenbach war klein, aber stolz. 1366 wurde es Reichsstadt und hatte nur noch den Kaiser über sich. 1689 brannten französische Truppen fast alles nieder, darum stammen die meisten Häuser aus der Zeit danach.

Vom Marktplatz führen die Straßen in drei Richtungen, an ihren Enden stehen noch Türme und Tore. Der Niggelturm ist 36 Meter hoch, oben hast du eine Galerie mit Blick über die Dächer, und drinnen zeigt ein Museum auf sieben Stockwerken Masken und Kostüme der Fasnacht.

Die schönste Ecke ist die Engelgasse. Die kleinen Fachwerkhäuser stehen in einer Kurve und lehnen sich mit dem Rücken an die alte Stadtmauer. Bis 1877 hieß sie Judengasse, weil hier die jüdischen Familien wohnten.

Das Rathaus von 1784 hat genau 24 Fenster auf der Marktseite. So kam die Stadt auf ihre Idee: Vom 30. November bis zum 23. Dezember öffnet sich jeden Abend um 18 Uhr ein Fenster mit einem großen Bild. Hier waren schon Bilder von Marc Chagall und Andy Warhol zu sehen. Filmteams lieben die Stadt auch ohne Advent, sie war Kulisse für die „Schwarzwaldklinik“.`,
 vor:["Marktplatz mit Rathaus von 1784","Engelgasse","Niggelturm mit Narrenmuseum"],
 src:[FRQ.w("Gengenbach"),["Schwarzwald Tourismus: Adventskalenderhaus","https://www.schwarzwald-tourismus.info/erleben/winterurlaub/weihnachtsmaerkte/weltgroesstes-adventskalenderhaus"]]},

{k:"vogtsbauernhof", n:"Vogtsbauernhof Gutach", c:["dorf","natur"], lat:48.27200, lon:8.19718, km:65, d:3, m:[3,4,5,6,7,8,9,10,11], q:"Schwarzwälder Freilichtmuseum Vogtsbauernhof",
 pt:{min:100, how:[["🚆","Zug nach Offenburg, ca. 30 bis 45 Min."],["🚆","Regionalbahn nach Hausach oder zum Halt Gutach Freilichtmuseum, ca. 35 Min."]]},
 car:{min:55, park:"Großer Parkplatz am Museum."},
 sn:"2027 geöffnet vom 21. März bis 7. November, 9 bis 18 Uhr.",
 x:`Wie lebte man früher im Schwarzwald? Hier gehst du durch echte alte Höfe mit riesigen Dächern, schwarzen Küchen und Ställen. Der Vogtsbauernhof steht seit 1612 an genau dieser Stelle. Dazu gibt es Handwerker, alte Tierrassen und im Sommer viel zum Mitmachen.`,
 src:[["Vogtsbauernhof","https://www.vogtsbauernhof.de/"],FRQ.w("Schwarzwälder Freilichtmuseum Vogtsbauernhof"),FRQ.st]},

{k:"waldkirch", n:"Waldkirch und Baumkronenweg", c:["dorf","burg","natur"], lat:48.09335, lon:7.96175, km:17, d:2, q:"Marktplatz, Waldkirch",
 pt:{min:30, how:[["🚆","S-Bahn nach Waldkirch, ca. 20 Min."],["🚶","Vom Bahnhof ca. 10 Min. zum Marktplatz"]]},
 car:{min:20, park:"Parkplätze in der Stadt und am Baumkronenweg."},
 sn:"Der Baumkronenweg ist nur in der warmen Jahreszeit offen, vorher die Zeiten prüfen.",
 x:`Aus Waldkirch kamen die Drehorgeln für Jahrmärkte in aller Welt. Im Elztalmuseum hörst du sie spielen. Über dem hübschen Marktplatz steht die Ruine der Kastelburg, und am Waldrand spazierst du 23 Meter hoch durch die Baumkronen. Zurück nach unten geht es auf einer 190 Meter langen Röhrenrutsche.`,
 l:`1799 begann Matthias Martin in Waldkirch, Orgeln zu bauen. Bald kamen Drehorgeln und große Jahrmarktsorgeln dazu, und das kleine Städtchen lieferte Musik in die ganze Welt. Bis heute gibt es hier Werkstätten, in denen Orgeln gebaut und repariert werden. Alle drei Jahre feiert Waldkirch ein Orgelfest, dann klingt es an jeder Ecke.

Im Elztalmuseum, einem barocken Haus neben der Kirche, stehen die schönsten Instrumente. Bei Führungen werden sie gespielt, und manche ersetzen ein ganzes Orchester.

Vom Marktplatz gehst du zu Fuß hinauf zur Ruine der Kastelburg. Sie liegt über der Stadt und dem Elztal. Der Hausberg gegenüber heißt Kandel und ist 1241 Meter hoch.

Auf der anderen Seite, oberhalb vom Stadtrainsee, liegt der Baumkronenweg. Du läufst 200 Meter weit auf einem Steg zwischen den Wipfeln, 23 Meter über dem Boden. Kinder ab acht und mutige Erwachsene nehmen danach die Röhrenrutsche ins Tal, 190 Meter lang.`,
 vor:["Marktplatz und Elztalmuseum mit Orgeln","Aufstieg zur Kastelburg","Baumkronenweg mit Röhrenrutsche"],
 src:[FRQ.w("Waldkirch"),["Hochschwarzwald: Baumkronenweg Waldkirch","https://www.hochschwarzwald.de/erleben/ausflugsziele/ausflugsziele-schwarzwald/baumkronenweg-waldkirch"],["Stadt Waldkirch","https://www.stadt-waldkirch.de/"]]},

{k:"hochburg", n:"Ruine Hochburg", c:["burg"], lat:48.11686, lon:7.90039, km:18, d:2, q:"Hochburg, Emmendingen",
 pt:{min:55, how:[["🚆","Zug nach Emmendingen, ca. 15 Min."],["🚶","Zu Fuß ca. 45 Min. durch Felder und Wald oder Bus Richtung Sexau"]]},
 car:{min:25, park:"Parkplatz unterhalb der Burg."},
 x:`Die Hochburg bei Emmendingen ist nach dem Heidelberger Schloss und der Burg Rötteln die drittgrößte Burganlage in Baden. Du kletterst durch Tore, Keller und Bastionen und hast oft alles für dich allein. 1689 sprengten französische Soldaten die Mauern. Von oben siehst du über Weinberge bis zu den Vogesen.`,
 src:[FRQ.w("Hochburg","Hochburg_(Emmendingen)"),["Verein zur Erhaltung der Ruine Hochburg","https://www.hochburg.de/"]]},

/* ---- Kaiserstuhl ---- */
{k:"breisach", n:"Breisach am Rhein", c:["dorf","wein"], lat:48.02917, lon:7.57972, km:25, d:2, q:"Stephansmünster, Breisach am Rhein",
 pt:{min:40, how:[["🚆","S-Bahn nach Breisach, ca. 30 Min."],["🚶","Vom Bahnhof ca. 10 Min. hinauf zum Münster"]]},
 car:{min:30, park:"Parkplätze am Rheinufer und am Fuß des Münsterbergs."},
 x:`Auf einem Felsen über dem Rhein steht das Breisacher Münster. Innen wartet ein riesiges Bild vom Jüngsten Gericht, gemalt von Martin Schongauer, und ein Altar, der aus Lindenholz geschnitzt ist, als wäre es Wachs. Vom Münsterplatz siehst du hinüber nach Frankreich.`,
 l:`Breisach liegt auf einem Felsen, und wer diesen Felsen hatte, kontrollierte den Rhein. Darum wurde die Stadt immer wieder belagert und zerstört, zuletzt am Ende des Zweiten Weltkriegs. Danach lag fast alles in Trümmern. 1950 stimmten die Bürger bei einer Abstimmung mit großer Mehrheit für ein vereintes Europa.

Oben steht das Stephansmünster. An drei Wänden im Westen hat Martin Schongauer am Ende des 15. Jahrhunderts das Jüngste Gericht gemalt, zusammen etwa 145 Quadratmeter. Die Farben sind verblasst, aber wenn du dich an das Licht gewöhnst, treten die Figuren langsam hervor: links die Seligen, rechts die Hölle.

Vorne im Chor steht der Hochaltar, geschnitzt zwischen 1523 und 1526. Vom Künstler kennt man nur die Buchstaben H L. Haare, Gewänder und Wolken wirbeln, als würde ein Sturm durch das Holz gehen.

Danach spazierst du über den Münsterberg und hinunter zum Rhein. Dort fahren Ausflugsschiffe, und über die Brücke bist du in Frankreich. Breisach ist auch ein guter Start für Ausflüge in den Kaiserstuhl und mit dem Bus nach Colmar.`,
 vor:["Wandbild von Schongauer und Hochaltar im Münster","Blick vom Münsterberg nach Frankreich","Rheinufer mit Ausflugsschiffen"],
 src:[FRQ.w("Breisacher Stephansmünster"),["Breisach Tourismus","https://tourismus.breisach.de/"],FRQ.w("Breisach am Rhein")]},

{k:"badberg", n:"Kaiserstuhl: Badberg und Weinterrassen", c:["natur","wein"], lat:48.09593, lon:7.67718, km:25, d:2, m:[3,4,5,6,7,8,9,10,11], q:"Badberg, Vogtsburg im Kaiserstuhl",
 pt:{min:70, how:[["🚆","S-Bahn über Gottenheim oder Breisach zum Kaiserstuhl, ca. 40 Min."],["🚌","Bus nach Oberbergen oder Alt-Vogtsburg, ca. 20 Min."]]},
 car:{min:35, park:"Wanderparkplatz an der Straße zwischen Alt-Vogtsburg und Oberbergen."},
 sn:"Am schönsten im Frühling zur Kirsch- und Orchideenblüte und im Oktober, wenn die Reben gelb sind.",
 x:`Der Kaiserstuhl war einmal ein Vulkan, und heute ist er einer der wärmsten Flecken Deutschlands. Auf den Trockenwiesen am Badberg blühen im Mai wilde Orchideen, in den Lösswänden brüten bunte Bienenfresser, und in der Sonne liegen grüne Smaragdeidechsen. Rundherum ziehen sich Weinterrassen wie Treppen über die Hügel.`,
 l:`Vor 19 bis 16 Millionen Jahren spuckte hier ein Vulkan Feuer. Übrig blieb ein kleines Gebirge mitten in der Ebene, sein höchster Punkt heißt Totenkopf und ist 557 Meter hoch. In der Eiszeit wehte der Wind feinen Staub vom Rhein herüber, den Löss. Er liegt an manchen Stellen bis zu 40 Meter dick und macht den Boden so fruchtbar.

Durch den weichen Löss haben Wagen und Regen über Jahrhunderte tiefe Hohlwege gegraben. In die senkrechten Wände bauen Bienenfresser ihre Höhlen, Vögel so bunt, dass man sie in Afrika vermutet.

Der Badberg in der Mitte ist seit 1969 geschützt. Hier wird kein Wein angebaut, stattdessen blühen auf mageren Wiesen seltene Pflanzen. Über 30 Orchideenarten wachsen im Kaiserstuhl. Bitte bleib auf den Wegen und pflück nichts.

Über den Berg führen markierte Wege, zum Beispiel der Badbergpfad. Danach sitzt du in Oberbergen oder Oberrotweil in einer Weinstube. Hier wachsen vor allem Grauburgunder und Spätburgunder, und nirgends schmecken sie so gut wie mit Blick auf ihren Hang.`,
 vor:["Badbergpfad über die Trockenwiesen","Lösshohlwege rund um Bickensohl","Weinterrassen bei Oberbergen"],
 src:[FRQ.w("Kaiserstuhl","Kaiserstuhl_(Gebirge)"),["Naturgarten Kaiserstuhl","https://www.naturgarten-kaiserstuhl.de/"],FRQ.st]},

{k:"burkheim", n:"Burkheim", c:["dorf","wein"], lat:48.10113, lon:7.59821, km:30, d:1, q:"Mittelstadt, Burkheim, Vogtsburg",
 pt:{min:65, how:[["🚆","S-Bahn nach Breisach, ca. 30 Min."],["🚆","Kaiserstuhlbahn bis Burkheim-Bischoffingen, ca. 15 Min."],["🚶","ca. 15 Min. in den Ort"]]},
 car:{min:35, park:"Parkplatz unterhalb des Stadttors."},
 x:`Burkheim besteht fast nur aus einer einzigen Straße, und die ist wunderschön. Hinter dem alten Stadttor reihen sich Fachwerkhäuser, Weinstuben und kleine Läden. Das Rathaus stammt von 1604, und in einem Haus dreht sich alles um Korkenzieher. In der Saison zieht einmal pro Woche ein Nachtwächter durch die Gasse.`,
 src:[FRQ.w("Burkheim","Burkheim_(Vogtsburg)"),["Stadt Vogtsburg","https://www.vogtsburg.de/"],FRQ.st]},

{k:"endingen", n:"Endingen am Kaiserstuhl", c:["dorf","wein"], lat:48.14108, lon:7.70311, km:25, d:2, q:"Marktplatz, Endingen am Kaiserstuhl",
 pt:{min:45, how:[["🚆","S-Bahn über Riegel oder Gottenheim nach Endingen, ca. 35 bis 40 Min."],["🚶","Vom Bahnhof ca. 5 Min. in die Altstadt"]]},
 car:{min:30, park:"Parkplätze am Rand der Altstadt."},
 x:`Ein lebendiges Weinstädtchen mit Brunnen, Fachwerk und einem Stadttor, das hier alle Torli nennen. Das Rathaus war 1617 ein Kornhaus. Endingen ist auch zum Essen eine gute Adresse. Oben auf dem Katharinenberg steigst du auf einen 22 Meter hohen Turm und siehst Schwarzwald und Vogesen zugleich.`,
 src:[FRQ.w("Endingen am Kaiserstuhl"),["Stadt Endingen","https://www.endingen.de/"],["Naturgarten Kaiserstuhl","https://www.naturgarten-kaiserstuhl.de/"]]},

/* ---- Markgräflerland ---- */
{k:"staufen", n:"Staufen und Münstertal", c:["dorf","burg","kloster","wein"], lat:47.88156, lon:7.73154, km:20, d:2, q:"Marktplatz, Staufen im Breisgau",
 pt:{min:40, how:[["🚆","Zug nach Bad Krozingen, ca. 10 bis 15 Min."],["🚆","Münstertalbahn nach Staufen, ca. 7 Min."],["🚶","Vom Bahnhof ca. 5 Min. in die Altstadt"]]},
 car:{min:25, park:"Parkplätze am Rand der Altstadt."},
 x:`In Staufen soll um 1539 der echte Doktor Faust gestorben sein, geholt vom Teufel. Über dem Städtchen steht eine Burgruine mitten im Weinberg, unten fließt ein Bach durch die Gassen. Achte auf die Risse an den Häusern: Seit einer missglückten Bohrung hebt sich die Altstadt.`,
 l:`Am Gasthaus Löwen am Marktplatz steht es an der Wand: Hier, in Zimmer Nummer fünf, sei 1539 der Doktor Faust gestorben. Der Teufel habe ihm das Genick gebrochen. Wahrscheinlicher ist, dass dem Alchemisten ein Versuch um die Ohren flog. Der echte Faust wurde später zur berühmtesten Figur von Goethe.

Schau dir danach die Häuser genauer an. 2007 bohrte man hinter dem Rathaus nach Erdwärme, um umweltfreundlich zu heizen. Wasser drang in eine Gipsschicht, die aufquoll, und seitdem hob sich die Altstadt. Über 260 Häuser bekamen Risse. „Staufen darf nicht zerbrechen“ stand auf Plakaten an den Fassaden. Inzwischen hebt sich der Boden viel langsamer.

Durch die Reben steigst du zur Burg hinauf. Im Dreißigjährigen Krieg brannten schwedische Soldaten sie 1632 nieder. Von oben siehst du ins Markgräflerland und ins Münstertal.

Wenn du noch Zeit hast, fahr mit der kleinen Bahn weiter ins Münstertal. Dort liegt das Kloster St. Trudpert mit seiner großen Barockkirche, umgeben von Wiesen. In Staufen selbst ist auch die Brennerei Schladerer zu Hause, bekannt für ihr Kirschwasser.`,
 vor:["Marktplatz mit Gasthaus Löwen und Rathaus","Aufstieg durch die Reben zur Burgruine","Kloster St. Trudpert im Münstertal"],
 src:[FRQ.w("Staufen im Breisgau"),["Ferienregion Münstertal Staufen","https://www.muenstertal-staufen.de/"],FRQ.w("Kloster St. Trudpert")]},

{k:"sulzburg", n:"Sulzburg", c:["dorf","kloster"], lat:47.84129, lon:7.71052, km:27, d:2, q:"St. Cyriak, Sulzburg",
 pt:{min:55, how:[["🚆","Zug nach Heitersheim, ca. 15 bis 20 Min."],["🚌","Bus nach Sulzburg, ca. 15 Min."]]},
 car:{min:30, park:"Parkplätze am Ortseingang."},
 x:`Ein stilles Städtchen am Waldrand mit großer Vergangenheit. Die Kirche St. Cyriak wurde 993 geweiht und ist eine der ältesten in Deutschland. Sie wirkt mit ihren dicken Mauern und kleinen Fenstern ganz schlicht. In der Nähe erinnern eine restaurierte Synagoge und ein jüdischer Friedhof im Wald an die Gemeinde, die hier lebte.`,
 src:[["Stadt Sulzburg","https://www.sulzburg.de/"],FRQ.w("Sulzburg"),FRQ.w("St. Cyriak","St._Cyriak_(Sulzburg)")]},

{k:"badenweiler", n:"Badenweiler", c:["therme","burg","dorf"], lat:47.80234, lon:7.67215, km:35, d:2, rain:1, q:"Cassiopeia Therme, Badenweiler",
 pt:{min:55, how:[["🚆","Zug nach Müllheim, ca. 20 bis 30 Min."],["🚌","Bus nach Badenweiler, ca. 15 Min."]]},
 car:{min:40, park:"Parkhäuser am Ortsrand, das Zentrum ist weitgehend autofrei."},
 x:`Schon die Römer badeten hier. Ihre Thermen liegen unter einem Glasdach mitten im Kurpark und gelten als größte Thermenruine nördlich der Alpen. Gleich daneben schwimmst du in der Cassiopeia Therme in warmem Wasser. Der Park mit seinen riesigen alten Bäumen und der Burgruine ist ein Ausflug für sich.`,
 l:`Vor fast zweitausend Jahren fanden die Römer hier eine warme Quelle und bauten ein großes Bad. Es ist genau symmetrisch angelegt, mit heißen, warmen und kalten Becken und einer Heizung unter dem Boden. Dann geriet es in Vergessenheit, bis man es 1783 wieder ausgrub. Heute schützt ein Glasdach die Mauern, und du gehst auf Stegen darüber.

Gleich nebenan liegt die Cassiopeia Therme. Du schwimmst unter einer Kuppel oder im alten Marmorbad, bei 32 bis 36 Grad, und draußen siehst du über die Rheinebene.

Der Kurpark steigt den Hang hinauf bis zur Burgruine. Weil es hier so mild ist, wachsen Zedern, Mammutbäume und sogar Pflanzen vom Mittelmeer. Ein kleiner Garten zeigt alte Sorten vom Gutedel, dem typischen Wein der Gegend.

Badenweiler hat auch einen traurigen Platz in der Literatur. Im Sommer 1904 kam der russische Dichter Anton Tschechow schwer krank hierher. Er starb im Juli in einem Hotel im Ort. Seine Frau Olga Knipper erzählte, dass er vorher noch ein Glas Champagner trank. Im Ort erinnert ein Museum an ihn.`,
 vor:["Römische Badruine unter dem Glasdach","Kurpark und Burgruine","Cassiopeia Therme"],
 src:[FRQ.w("Badenweiler"),["Badenweiler Tourismus","https://www.badenweiler.de/"],["Cassiopeia Therme","https://www.cassiopeiatherme.de/"]]},

{k:"keidel", n:"Keidel Therme", c:["therme"], lat:47.98359, lon:7.76769, km:8, d:2, rain:1, q:"Keidel Mineral-Thermalbad, Freiburg",
 pt:{min:30, how:[["🚊","Straßenbahn Richtung Westen, dann Bus bis zum Thermalbad, zusammen ca. 30 Min."]]},
 car:{min:15, park:"Parkplatz am Bad."},
 sn:"Täglich 9 bis 21 Uhr, Sauna ab 10 Uhr.",
 x:`Das Thermalbad der Stadt liegt im Mooswald, umgeben von Bäumen. Das Wasser ist 34 Grad warm, in der heißen Quelle sogar 38, und im Winter dampft draußen das Becken. Der Eintritt kostet seit Dezember 2026 unter der Woche 21,20 Euro, am Wochenende etwas mehr. Genau richtig für einen Regentag.`,
 src:[["Freiburg Tourismus: Keidel Mineral-Thermalbad","https://visit.freiburg.de/en/keidel-mineral-thermalbad"],["Keidel Therme","https://www.keideltherme.de/"]]},

/* ---- Rheinebene ---- */
{k:"europapark", n:"Europa-Park Rust", c:["feste"], lat:48.26499, lon:7.72073, km:40, d:3, q:"Europa-Park, Rust",
 pt:{min:55, how:[["🚆","Zug nach Ringsheim/Europa-Park, ca. 25 bis 30 Min."],["🚌","Shuttlebus zum Park, ca. 10 Min."]]},
 car:{min:35, park:"Großer, kostenpflichtiger Parkplatz am Park."},
 sn:"2027: Winter bis 9. Januar, vom 10. Januar bis 6. März geschlossen, Sommer ab 20. März.",
 x:`Der meistbesuchte Freizeitpark im deutschsprachigen Raum, in Europa liegt nur Disneyland Paris davor. Über 100 Attraktionen verteilen sich auf 20 Themenbereiche, die meisten sehen aus wie Länder in Europa. 14 Achterbahnen sind dabei, aber auch viel Ruhiges für Kinder. Kauf dein Ticket vorher online und komm früh.`,
 l:`1975 suchte Franz Mack einen Ort, um seine Fahrgeschäfte zu zeigen. Seine Familie baut in Waldkirch schon seit den 1920er-Jahren Technik für Jahrmärkte. In Rust fand er einen alten Schlosspark, und daraus wurde der Europa-Park. Bis heute gehört er der Familie Mack, und die Achterbahnen kommen oft aus dem eigenen Werk.

Der Park ist in 20 Themenbereiche geteilt, die meisten sind Ländern in Europa nachgebaut. Du gehst durch eine griechische Gasse, ein Schweizer Bergdorf und einen englischen Platz. Über 100 Attraktionen gibt es, darunter 14 Achterbahnen. 2023 kamen mehr als sechs Millionen Gäste.

An einem Tag schaffst du nicht alles. Fang morgens ganz hinten an, dort sind die Schlangen zuerst kurz, und nutz die Wartezeiten in der App. Am Wochenende und in den Ferien ist es sehr voll.

Im Advent und im Herbst ist der Park besonders schön geschmückt, mit Tausenden Lichtern oder Kürbissen. Gleich nebenan liegt die Wasserwelt Rulantica, für die du eine eigene Karte brauchst. Sie ist auch bei schlechtem Wetter eine gute Idee.`,
 vor:["Ticket vorher online kaufen","Alter Schlosspark mit Schloss Balthasar","Wasserwelt Rulantica (eigenes Ticket)"],
 src:[["Europa-Park","https://www.europapark.de/"],FRQ.w("Europa-Park"),["park-hirsch.de: Öffnungszeiten","https://www.park-hirsch.de/europa-park/oeffnungszeiten/"]]},

{k:"taubergiessen", n:"Taubergießen", c:["natur"], lat:48.27292, lon:7.71923, km:42, d:2, m:[4,5,6,7,8,9,10], q:"Naturzentrum Rheinauen, Rust",
 pt:{min:65, how:[["🚆","Zug nach Ringsheim/Europa-Park, ca. 25 bis 30 Min."],["🚌","Bus nach Rust, ca. 10 bis 15 Min."],["🚶","zu Fuß weiter zu den Wegen"]]},
 car:{min:40, park:"Wanderparkplätze bei Rust und Kappel."},
 sn:"Kahnfahrten von Frühling bis Herbst und nur mit Anmeldung. Nimm Mückenschutz mit.",
 x:`So sah der Rhein aus, bevor man ihn begradigt hat: stille Seitenarme, Auwald, Libellen und Eisvögel. Am schönsten erlebst du das Schutzgebiet bei einer geführten Fahrt im flachen Fischerkahn, den ein Bootsführer mit der Stange schiebt. Das Wasser ist an manchen Stellen glasklar bis auf den Grund.`,
 src:[FRQ.w("Taubergießen"),["Naturzentrum Rheinauen Rust","https://www.naturzentrum-rheinauen.de/"]]},

/* ---- Elsass ---- */
{k:"colmar", n:"Colmar", c:["dorf"], lat:48.07399, lon:7.35730, km:45, d:3, q:"Petite Venise, Colmar",
 pt:{min:80, how:[["🚆","S-Bahn nach Breisach, ca. 30 Min."],["🚌","Bus über Neuf-Brisach nach Colmar, ca. 40 Min. Am Wochenende fährt er selten, vorher den Fahrplan prüfen."]]},
 car:{min:50, park:"Parkhäuser rund um die Altstadt. "+FR_CH},
 x:`Fachwerk in allen Farben, Kanäle mit Blumenkästen und eines der berühmtesten Kunstwerke Europas. Colmar ist wie gemacht für einen Tag zum Schlendern. Im Unterlinden-Museum steht der Isenheimer Altar von Matthias Grünewald, so eindringlich, dass viele nur deswegen kommen.`,
 l:`Colmars Altstadt ist gut erhalten, du gehst durch Gassen aus sechs Jahrhunderten. Das Pfisterhaus von 1537 hat einen Erker und bemalte Wände. An der Maison des Têtes von 1609 schauen dich über hundert kleine Köpfe an.

Am Fluss Lauch liegt Petite Venise, Klein-Venedig. Früher wohnten hier Gemüsebauern und Fischer, gleich daneben die Gerber. Heute ist es der Platz für das schönste Foto des Tages, am besten morgens oder am Abend, wenn die Reisebusse weg sind.

Nimm dir Zeit für das Museum Unterlinden in einem alten Kloster. Dort steht der Isenheimer Altar, gemalt Anfang des 16. Jahrhunderts von Matthias Grünewald. Er war für ein Spital gemacht, in dem Menschen mit einer schrecklichen Krankheit lagen. Sie sollten sehen, dass auch Christus gelitten hat. Dreh dich danach zur Auferstehung um, sie leuchtet wie ein Sonnenaufgang.

In der Dominikanerkirche hängt noch ein Schatz: die Maria im Rosenhag von Martin Schongauer aus dem Jahr 1473. Und Colmar ist die Heimat von Bartholdi, dem Schöpfer der Freiheitsstatue in New York.`,
 vor:["Unterlinden-Museum mit Isenheimer Altar","Petite Venise und Gerberviertel","Pfisterhaus und Maison des Têtes"],
 src:[FRQ.w("Colmar"),["Tourisme Colmar","https://www.tourisme-colmar.com/"],["Musée Unterlinden","https://www.musee-unterlinden.com/"]]},

{k:"neufbrisach", n:"Neuf-Brisach", c:["burg","dorf"], lat:48.01778, lon:7.52836, km:30, d:1, q:"Place d'Armes, Neuf-Brisach",
 pt:{min:60, how:[["🚆","S-Bahn nach Breisach, ca. 30 Min."],["🚌","Bus Richtung Colmar bis Neuf-Brisach, ca. 10 bis 15 Min. Am Wochenende selten."]]},
 car:{min:35, park:"Parken am großen Platz in der Mitte. "+FR_CH},
 x:`Von oben sieht diese Stadt aus wie ein Stern. Der Festungsbaumeister Vauban plante sie um 1700 auf dem Reißbrett, als Achteck mit geraden Straßen und einem großen Platz in der Mitte. Heute gehört sie zum Welterbe der UNESCO. In den breiten Gräben gehst du einmal um die ganze Stadt herum.`,
 src:[FRQ.w("Neuf-Brisach"),["UNESCO: Festungsanlagen von Vauban","https://whc.unesco.org/en/list/1283/"]]},

{k:"riquewihr", n:"Riquewihr und Kaysersberg", c:["dorf","wein","burg"], lat:48.16720, lon:7.29563, km:60, d:3, q:"Riquewihr",
 pt:null,
 car:{min:65, park:"Kostenpflichtige Parkplätze am Ortsrand. "+FR_CH+FR_DRIVE},
 x:`Zwei der schönsten Weindörfer im Elsass, nur gut zehn Minuten voneinander entfernt. Riquewihr liegt mit seinen bunten Fachwerkhäusern mitten in den Reben. In Kaysersberg führt eine befestigte Brücke über den Bach, darüber steht eine Burgruine. Hier wurde Albert Schweitzer geboren.`,
 l:`Die Elsässer Weinstraße zieht sich am Fuß der Vogesen von Dorf zu Dorf. Wenn du nur Zeit für zwei hast, nimm diese.

Riquewihr sieht noch fast so aus wie im 16. Jahrhundert. Du gehst die Hauptstraße hinauf bis zum Dolder, einem 25 Meter hohen Torturm von 1291. Rechts und links stehen Häuser in Gelb, Blau und Rosa, viele gehören seit Generationen Winzern. Über dem Dorf liegt der Schoenenbourg, ein berühmter Hang für Riesling.

Komm früh am Morgen oder am späten Nachmittag. Mittags schieben sich große Gruppen durch die Straße, im Advent ist es am vollsten.

Kaysersberg ist etwas größer und wirkt lebendiger. Am Bach steht das Fachwerk dicht an dicht, und die alte Brücke ist befestigt wie eine kleine Burg. Darüber liegt die Burgruine. Im Ort steht das Geburtshaus von Albert Schweitzer, dem Arzt und Friedensnobelpreisträger.

Probier dazu einen Flammkuchen und einen Gugelhupf, beides gehört hier einfach dazu.`,
 vor:["Hauptstraße und Dolder in Riquewihr","Befestigte Brücke und Burg in Kaysersberg","Weinprobe bei einem Winzer im Dorf"],
 src:[FRQ.w("Riquewihr"),FRQ.w("Kaysersberg"),["Pays de Ribeauvillé et Riquewihr","https://www.ribeauville-riquewihr.com/"]]},

{k:"koenigsburg", n:"Hohkönigsburg (Haut-Kœnigsbourg)", c:["burg"], lat:48.24938, lon:7.34394, km:70, d:3, rain:1, q:"Château du Haut-Koenigsbourg, Orschwiller",
 pt:null,
 car:{min:70, park:"Parken am Straßenrand unterhalb der Burg. "+FR_CH},
 x:`Eine Ritterburg wie aus dem Film, auf 757 Metern hoch über der Rheinebene. Kaiser Wilhelm der Zweite ließ die Ruine von 1901 bis 1908 wieder aufbauen, mit Zugbrücke, Rittersaal und Kanonen. Rund 500.000 Menschen kommen im Jahr. Von den Mauern siehst du bis zum Schwarzwald.`,
 l:`Schon 1147 wird hier oben eine Burg erwähnt. Sie wurde zweimal zerstört: 1462, weil Raubritter darin saßen, und 1633, als schwedische Soldaten sie nach 52 Tagen Belagerung in Brand steckten. Danach war sie über 250 Jahre lang eine Ruine.

Um 1900 gehörte das Elsass zum Deutschen Reich. Die Stadt Schlettstadt schenkte die Ruine Kaiser Wilhelm dem Zweiten, und der hatte große Pläne. Der Architekt Bodo Ebhardt baute sie von 1901 bis 1908 wieder auf, so wie er sich eine Burg um 1500 vorstellte. Manche Fachleute spotteten damals über das Ergebnis. Heute weiß man, dass vieles gut getroffen ist.

Für den Kaiser war die Burg auch ein Zeichen: Seht her, das Elsass ist deutsch. Zehn Jahre später war der Krieg verloren, und die Burg gehörte Frankreich.

Du gehst über die Zugbrücke, durch enge Treppen und in den großen Saal mit bemalter Decke. Auf der großen Bastion stehen Kanonen, und bei klarer Sicht reicht der Blick bis zum Schwarzwald und manchmal zu den Alpen. Gut lässt sich das mit Riquewihr oder Ribeauvillé verbinden.`,
 vor:["Kaisersaal mit bemalter Decke","Große Bastion mit Kanonen","Weinstraße mit Ribeauvillé und Riquewihr"],
 src:[FRQ.w("Hohkönigsburg"),["Château du Haut-Kœnigsbourg","https://www.haut-koenigsbourg.fr/de/"]]},

{k:"strassburg", n:"Straßburg", c:["dorf","kloster"], lat:48.58189, lon:7.75105, km:85, d:3, rain:1, q:"Cathédrale Notre-Dame, Strasbourg",
 pt:{min:85, how:[["🚆","Zug nach Offenburg, ca. 30 bis 45 Min."],["🚆","Ortenau-S-Bahn über Kehl nach Straßburg, ca. 30 Min."],["🚶","Vom Bahnhof ca. 15 Min. in die Altstadt"]]},
 car:{min:75, park:"Am besten Park and Ride am Stadtrand, dann Tram. In der Stadt gilt eine Umweltzone mit Crit’Air-Plakette. "+FR_CH},
 x:`Das Straßburger Münster war über 200 Jahre lang das höchste Bauwerk der Welt. Sein Turm misst 142 Meter und wirkt trotzdem leicht wie Spitze. Rundherum liegt eine Altstadt auf einer Insel mit Fachwerk, Kanälen und dem Gerberviertel Petite France. Für einen Tag fast zu viel, also fang früh an.`,
 l:`Straßburg war mal deutsch, mal französisch, und beides schmeckst und siehst du bis heute. Die Altstadt liegt auf einer Insel in der Ill und gehört zum Welterbe der UNESCO.

In der Mitte steht das Münster. An ihm wurde von 1176 bis 1439 gebaut, und weil der zweite Turm nie fertig wurde, sieht es schief und doch vollkommen aus. Bis 1874 war es das höchste Bauwerk der Welt. Der junge Goethe war so begeistert, dass er eine Schrift darüber verfasste, und er ritzte sogar seinen Namen in den Stein.

Innen wartet die astronomische Uhr. Die heutige stammt aus den Jahren um 1840 und zeigt Planeten, Mondphasen und Feiertage. Einmal am Tag, zur Mittagszeit, ziehen die Apostel an Christus vorbei, und ein Hahn kräht. Schau vorher auf die Zeiten und Preise des Münsters.

Danach gehst du nach Petite France, wo früher Gerber und Müller lebten. Die Häuser haben offene Dachböden, in denen Häute trockneten. Von der Terrasse des Barrage Vauban siehst du über die gedeckten Brücken bis zum Münster. Wenn du müde bist, nimm ein Schiff, es fährt einmal um die Altstadt und bis zum Europaparlament.`,
 vor:["Münster mit astronomischer Uhr","Petite France und gedeckte Brücken","Schifffahrt rund um die Altstadt"],
 src:[FRQ.w("Straßburger Münster"),["Visit Strasbourg","https://www.visitstrasbourg.fr/"],["UNESCO: Strasbourg","https://whc.unesco.org/en/list/495/"]]},

{k:"mulhouse", n:"Automuseum Mülhausen", c:["feste"], lat:47.76083, lon:7.32861, km:60, d:3, rain:1, q:"Cité de l'Automobile, Mulhouse",
 pt:{min:85, how:[["🚆","Zug nach Mulhouse, direkt oder mit Umstieg in Müllheim, ca. 45 bis 65 Min."],["🚊","Tram bis zum Automuseum, ca. 15 Min."]]},
 car:{min:50, park:"Parkplatz am Museum. "+FR_CH},
 x:`Eine der größten Automobilsammlungen der Welt, in einer alten Textilfabrik. Die Brüder Schlumpf kauften heimlich Hunderte Oldtimer, vor allem Bugattis, bis ihre Firma pleite war. Heute gehört die Sammlung der Öffentlichkeit, und du gehst durch lange Reihen glänzender Autos. Auch für Leute, die sonst nichts mit Autos anfangen.`,
 src:[FRQ.w("Cité de l’Automobile"),["Musée National de l'Automobile","https://www.musee-automobile.fr/"]]},

/* ---- Dreiländereck ---- */
{k:"basel", n:"Basel", c:["dorf"], lat:47.55642, lon:7.59224, km:70, d:3, rain:1, q:"Basler Münster",
 pt:{min:65, how:[["🚆","ICE oder Regionalzug nach Basel Bad Bf oder SBB, ca. 40 bis 65 Min."],["🚊","Tram in die Altstadt, ca. 10 Min."]]},
 car:{min:60, park:"Parkhäuser am Rand der Altstadt, teuer. Auf Schweizer Autobahnen brauchst du die Vignette. "+FR_CH},
 x:`Eine Stadt am Rheinknie, voller Museen und trotzdem gemütlich. Vom Platz hinter dem roten Münster siehst du auf den Fluss, und kleine Fähren treiben ohne Motor hinüber, nur an einem Seil und mit der Strömung. Kunstmuseum und Fondation Beyeler gehören zu den besten in Europa.`,
 l:`Basel liegt da, wo der Rhein nach Norden abbiegt und drei Länder aufeinandertreffen. Die Altstadt steigt links und rechts vom Fluss den Hügel hinauf.

Oben steht das Münster aus rotem Sandstein. 1019 wurde es in Gegenwart von Kaiser Heinrich dem Zweiten geweiht. 1356 zerstörte ein schweres Erdbeben Türme und Gewölbe, danach baute man es neu auf. An der Nordseite findest du die Galluspforte, ein Portal voller Figuren aus dem 12. Jahrhundert. In der Kirche ist der Gelehrte Erasmus von Rotterdam begraben.

Hinter dem Münster liegt die Pfalz, eine Terrasse fast zwanzig Meter über dem Rhein. Von hier gehst du die Treppe hinunter zur Fähre. Sie hat keinen Motor, sondern hängt an einem Seil, und die Strömung schiebt sie hinüber.

Dann musst du dich entscheiden: Kunstmuseum mit Holbein und Picasso, das Museum Tinguely mit seinen klappernden Maschinen oder die Fondation Beyeler draußen in Riehen mit ihrem Garten. Im Sommer machst du es wie die Basler: Kleider in den wasserdichten Schwimmsack packen und den Rhein hinuntertreiben. Und denk daran, die Schweiz ist teuer.`,
 vor:["Münster, Kreuzgang und Pfalz","Mit der Seilfähre über den Rhein","Kunstmuseum oder Fondation Beyeler"],
 src:[FRQ.w("Basler Münster"),["Basel Tourismus","https://www.basel.com/de"],FRQ.w("Basel")]},

{k:"vitra", n:"Vitra Campus, Weil am Rhein", c:["feste"], lat:47.60167, lon:7.61886, km:60, d:2, rain:1, q:"Vitra Design Museum, Weil am Rhein",
 pt:{min:75, how:[["🚆","Zug nach Weil am Rhein oder Basel Bad Bf, ca. 45 bis 60 Min."],["🚌","Bus 55 bis Vitra, ca. 10 Min."]]},
 car:{min:50, park:"Kostenloser Parkplatz am Campus."},
 x:`Auf einem Werksgelände in den Feldern haben die berühmtesten Architekten der Welt gebaut: Frank Gehry das weiße Museum von 1989, Zaha Hadid die spitze Feuerwache, Herzog und de Meuron das VitraHaus aus gestapelten Giebelhäusern. Dazu gibt es Ausstellungen über Möbel und Design und einen Garten voller Stauden.`,
 l:`1981 brannte ein großer Teil der Möbelfabrik Vitra ab. Statt einfach neue Hallen hinzustellen, lud der Chef Rolf Fehlbaum besondere Architekten ein. So entstand ein Freilichtmuseum der modernen Architektur.

1989 baute Frank Gehry hier das weiße Vitra Design Museum, verdreht und verschachtelt wie eine Skulptur. Die Feuerwache war das erste große Gebäude, das von Zaha Hadid wirklich gebaut wurde. Alles ist spitz und schräg, als würde der Beton losrennen. Ganz still ist dagegen der Pavillon von Tadao Ando.

Am bekanntesten ist das VitraHaus von 2010. Herzog und de Meuron haben lange Häuser mit Giebeldach wie Bauklötze übereinandergestapelt. Innen gehst du durch eingerichtete Räume.

Im Schaudepot stehen über 400 Möbel, die ältesten vom Anfang des 19. Jahrhunderts. Die Feuerwache und andere Gebäude siehst du von innen nur bei einer Architekturführung. Buch sie vorher.`,
 vor:["VitraHaus mit Blick ins Rheintal","Vitra Design Museum und Schaudepot","Architekturführung zur Feuerwache"],
 src:[FRQ.w("Vitra Design Museum"),["Vitra Design Museum","https://www.design-museum.de/"],["Vitra Campus","https://www.vitra.com/de-de/campus"]]},

/* ---- Weingüter ---- */
{k:"w-heger", n:"Weingut Dr. Heger, Ihringen", c:["wein"], lat:48.04447, lon:7.64707, km:20, d:1, q:"Weingut Dr. Heger, Bachenstraße 19, Ihringen",
 pt:{min:40, how:[["🚆","S-Bahn Richtung Breisach bis Ihringen, ca. 25 Min."],["🚶","ca. 10 Min. in den Ort"]]}, car:{min:30, park:FR_DRIVE},
 w:[frE(), frV("4,5"), frF(5)], visit:FR_WINE,
 x:`Der Landarzt Max Heger gründete das Weingut 1935 aus Leidenschaft, heute führt es die Familie in dritter und vierter Generation. Der Ihringer Winklerberg ist steil, steinig und einer der heißesten Weinberge Deutschlands. Von hier kommen kraftvolle Spätburgunder und Grauburgunder.`,
 src:[["Schwarzwald Tourismus: Weingut Dr. Heger","https://www.schwarzwald-tourismus.info/attraktionen/weingut-dr.-heger-weinhaus-heger-5d16567e3d"],["VDP: Dr. Heger","https://www.vdp.de/en/die-winzer/baden/dr-heger"],FRQ.e27,FRQ.v26]},

{k:"w-keller", n:"Weingut Franz Keller, Oberbergen", c:["wein"], lat:48.09471, lon:7.66251, km:27, d:1, q:"Weingut Franz Keller, Badbergstraße 44, Oberbergen",
 pt:{min:70, how:[["🚆","S-Bahn über Gottenheim oder Breisach zum Kaiserstuhl, ca. 40 Min."],["🚌","Bus nach Oberbergen, ca. 20 Min."]]}, car:{min:35, park:FR_DRIVE},
 w:[frE(), frV("4,5")], visit:FR_WINE,
 x:`Der Keller ist auf drei Etagen in den Weinberg gebaut, mit Reben auf dem Dach. So fließt der Wein von allein nach unten und muss nicht gepumpt werden. Friedrich Keller macht feine, trockene Burgunder. Zur Familie gehört auch der Schwarze Adler im Dorf, der seit 1969 einen Michelin-Stern hat.`,
 src:[["VDP: Franz Keller","https://www.vdp.de/en/die-winzer/baden/franz-keller"],["Baunetz Wissen: Weingut Keller","https://www.baunetzwissen.de/stadt--und-dachbegruenung/objekte/gewerbe-industrie/weingut-keller-in-oberbergen-8231640"],FRQ.e27,FRQ.v26]},

{k:"w-salwey", n:"Weingut Salwey, Oberrotweil", c:["wein"], lat:48.08903, lon:7.62953, km:28, d:1, q:"Weingut Salwey, Hauptstraße 2, Oberrotweil",
 pt:{min:65, how:[["🚆","S-Bahn nach Breisach, dann Kaiserstuhlbahn bis Oberrotweil, zusammen ca. 50 Min."],["🚶","ca. 10 Min. in den Ort"]]}, car:{min:35, park:FR_DRIVE},
 w:[frE(), frV("4,5"), frF(5)], visit:FR_WINE,
 x:`Konrad Salwey ist einer der eigenwilligsten Winzer am Kaiserstuhl. Sein Motto ist Zeit: Die Weine reifen lange in einem Keller, der bis zu zwölf Meter tief im Berg liegt. Fast alles dreht sich um Spätburgunder und Grauburgunder, die besten kommen vom Kirchberg, Eichberg und Henkenberg.`,
 src:[["VDP: Weingut Salwey","https://www.vdp.de/en/die-winzer/baden/vdpweingut-salwey"],FRQ.e27,FRQ.v26,FRQ.fa]},

{k:"w-bercher", n:"Weingut Bercher, Burkheim", c:["wein"], lat:48.10088, lon:7.59825, km:30, d:1, q:"Weingut Bercher, Mittelstadt 13, Burkheim",
 pt:{min:65, how:[["🚆","S-Bahn nach Breisach, dann Kaiserstuhlbahn bis Burkheim-Bischoffingen, zusammen ca. 50 Min."],["🚶","ca. 15 Min. in die Mittelstadt"]]}, car:{min:35, park:"Parkplatz unterhalb des Stadttors. "+FR_DRIVE},
 w:[frE(), frF(4)], visit:FR_WINE,
 x:`Mitten in der schönen Altstadt von Burkheim steht das Haus der Familie Bercher von 1756. Seit zehn Generationen macht sie Wein, heute führen Arne und Martin Bercher den Betrieb. Die besten Reben wachsen am Feuerberg auf Vulkanboden. Verbinde den Besuch mit einem Bummel durch das Städtchen.`,
 src:[["VDP: Bercher","https://www.vdp.de/en/die-winzer/baden/bercher"],["Schwarzwald Tourismus: Weingut Bercher","https://www.schwarzwald-tourismus.info/attraktionen/weingut-bercher-1cb5a11a4e"],FRQ.e27,FRQ.fa]},

{k:"w-michel", n:"Weingut Michel, Achkarren", c:["wein"], lat:48.06480, lon:7.62061, km:26, d:1, q:"Weingut Michel, Winzerweg 24, Achkarren",
 pt:{min:55, how:[["🚆","S-Bahn nach Breisach, dann Kaiserstuhlbahn bis Achkarren, zusammen ca. 45 Min."],["🚶","ca. 10 Min. in den Ort"]]}, car:{min:30, park:FR_DRIVE},
 w:[frE(), frF(4)], visit:FR_WINE,
 x:`Achkarren liegt in einem kleinen Tal, darüber steigt der steile Schlossberg auf, dunkel vom Vulkangestein. Die Familie Michel macht hier vor allem Burgunder, und ihr Grauburgunder gehört zu den besten in Deutschland. Im Eichelmann 2027 hat das Weingut die höchste Klasse.`,
 src:[["VDP: Michel","https://www.vdp.de/en/die-winzer/baden/michel"],FRQ.e27,FRQ.fa]},

{k:"w-gleichenstein", n:"Freiherr von Gleichenstein, Oberrotweil", c:["wein"], lat:48.09004, lon:7.62911, km:28, d:1, q:"Weingut Freiherr von Gleichenstein, Bahnhofstraße 12, Oberrotweil",
 pt:{min:65, how:[["🚆","S-Bahn nach Breisach, dann Kaiserstuhlbahn bis Oberrotweil, zusammen ca. 50 Min."],["🚶","ca. 5 Min. vom Bahnhof"]]}, car:{min:35, park:FR_DRIVE},
 w:[{s:"vin", l:"Winzer des Jahres Baden", y:"2026", u:FRU.gl}], visit:FR_WINE,
 x:`Ein altes Familiengut mit schönem Hof mitten in Oberrotweil. Der Vinum Weinguide 2026 kürte die Familie von Gleichenstein zum Winzer des Jahres in Baden. Typisch sind Weißburgunder, Grauburgunder und Spätburgunder von den Vulkanhängen rund um den Ort.`,
 src:[["Weingut Freiherr von Gleichenstein: Winzer des Jahres Baden", FRU.gl],["Meininger: Weingut Freiherr von Gleichenstein","https://www.meininger.de/firmenprofil/5379"]]},

{k:"w-schneider", n:"Weingut Schneider, Endingen", c:["wein"], lat:48.14278, lon:7.70037, km:25, d:1, q:"Weingut Reinhold und Cornelia Schneider, Königschaffhauser Straße 2, Endingen",
 pt:{min:45, how:[["🚆","S-Bahn nach Endingen, ca. 35 bis 40 Min."],["🚶","ca. 10 Min. zu Fuß"]]}, car:{min:30, park:FR_DRIVE},
 w:[frF(4)], visit:FR_WINE,
 x:`Ein kleiner Familienbetrieb am Rand der Endinger Altstadt. Die Schneiders lassen ihren Weinen Zeit und machen trockene Burgunder mit viel Charakter. Danach sind es nur ein paar Schritte zum Marktplatz und zu den guten Lokalen der Stadt.`,
 src:[["wein.plus: Weingut Reinhold & Cornelia Schneider","https://wineguide.wein-plus.eu/weingut-reinhold-cornelia-schneider"],FRQ.fa]},

{k:"w-hoefflin", n:"Weingut Höfflin, Bötzingen", c:["wein"], lat:48.08125, lon:7.71045, km:18, d:1, q:"Weingut Höfflin, Schambachhof, Bötzingen",
 pt:{min:50, how:[["🚆","S-Bahn über Gottenheim nach Bötzingen, ca. 20 Min."],["🚶","ca. 25 Min. zu Fuß zum Schambachhof"]]}, car:{min:25, park:"Parkplatz am Hof. "+FR_DRIVE},
 w:[frF(4)], visit:FR_WINE + " Von März bis Dezember öffnet der Hof am ersten Freitag im Monat ab 17 Uhr, mit Reservierung.",
 x:`Der Schambachhof liegt allein in den Reben am Ostrand des Kaiserstuhls. Die Familie Höfflin arbeitet seit Jahrzehnten nach den strengen Bio-Regeln von Bioland, auf Terrassen aus Löss. Die Weine sind lebendig und oft wenig bearbeitet, genau richtig, wenn du Naturweine magst.`,
 src:[["Schwarzwald Tourismus: Bio-Weingut Höfflin","https://www.schwarzwald-tourismus.info/attraktionen/bio-weingut-hoefflin-c4f175dfff"],FRQ.fa]},

{k:"w-huber", n:"Weingut Bernhard Huber, Malterdingen", c:["wein"], lat:48.16036, lon:7.81268, km:23, d:1, q:"Weingut Bernhard Huber, Heimbacher Weg 19, Malterdingen",
 pt:{min:45, how:[["🚆","Regionalzug nach Riegel-Malterdingen, ca. 15 Min."],["🚶","ca. 25 Min. zu Fuß oder kurz mit dem Bus"]]}, car:{min:25, park:FR_DRIVE},
 w:[frE(), frV("5")], visit:FR_WINE,
 x:`Für viele der beste Spätburgunder Deutschlands. Bernhard Huber machte das Dorf Malterdingen berühmt, heute führt sein Sohn Julian das Weingut. Rund 70 Prozent der Fläche sind Spätburgunder auf Muschelkalk. Eichelmann und Vinum geben die Höchstnote. Die Spitzenweine sind schnell ausverkauft und teuer, aber schon der einfache Malterdinger zeigt, worum es geht.`,
 src:[["VDP: Bernhard Huber","https://www.vdp.de/en/die-winzer/baden/bernhard-huber"],FRQ.e27,FRQ.v26]},

{k:"w-mwassmer", n:"Weingut Martin Waßmer, Schlatt", c:["wein"], lat:47.92202, lon:7.66977, km:20, d:1, q:"Weingut Martin Waßmer, Am Sportplatz 3, Bad Krozingen-Schlatt",
 pt:{min:45, how:[["🚆","Zug nach Bad Krozingen, ca. 10 bis 15 Min."],["🚌","Bus nach Schlatt, ca. 10 Min., oder ca. 45 Min. zu Fuß"]]}, car:{min:25, park:FR_DRIVE},
 w:[frE(), frV("5"), frF(4)], visit:FR_WINE,
 x:`Schlatt ist ein kleines Dorf mit gleich zwei Spitzenweingütern. Martin Waßmer füllt seit 1997 eigene Weine ab, seine Reben sind zum Teil über 40 Jahre alt. Bekannt ist er vor allem für Spätburgunder aus dem Markgräflerland. Beide großen Führer geben ihm die Höchstnote.`,
 src:[["Schwarzwald Tourismus: Weingut Martin Waßmer","https://www.schwarzwald-tourismus.info/attraktionen/weingut-martin-wassmer-5625d289e8"],FRQ.e27,FRQ.v26]},

{k:"w-fwassmer", n:"Weingut Fritz Waßmer, Schlatt", c:["wein"], lat:47.92310, lon:7.67643, km:20, d:1, q:"Weingut Fritz Waßmer, Lazariterstraße 2, Bad Krozingen-Schlatt",
 pt:{min:45, how:[["🚆","Zug nach Bad Krozingen, ca. 10 bis 15 Min."],["🚌","Bus nach Schlatt, ca. 10 Min., oder ca. 45 Min. zu Fuß"]]}, car:{min:25, park:FR_DRIVE},
 w:[frE(), {s:"eich", l:"Beste Rotweinkollektion", y:"2027", u:FRU.eich}, frF(4)], visit:FR_WINE,
 x:`Nur ein paar Straßen vom Weingut Martin Waßmer entfernt macht Fritz Waßmer ebenso großartigen Rotwein. Gelernt hat er auch in Burgund, seine ersten Weine kamen 1999 auf den Markt. Der Eichelmann zeichnete ihn 2027 für die beste Rotweinkollektion in Deutschland aus. Vor allem die Spätburgunder von alten Reben lohnen die Fahrt.`,
 src:[["Schwarzwald Tourismus: Weingut Fritz Waßmer","https://www.schwarzwald-tourismus.info/attraktionen/weingut-fritz-wassmer-e679e90233"],["Eichelmann 2027: alle Auszeichnungen", FRU.eich],FRQ.fa]},

{k:"w-ziereisen", n:"Weingut Ziereisen, Efringen-Kirchen", c:["wein"], lat:47.65479, lon:7.55914, km:55, d:1, q:"Weingut Ziereisen, Markgrafenstraße 17, Efringen-Kirchen",
 pt:{min:70, how:[["🚆","Regionalzug nach Efringen-Kirchen, ca. 45 bis 50 Min."],["🚶","ca. 20 Min. zu Fuß"]]}, car:{min:45, park:FR_DRIVE},
 w:[frV("4,5"), frF(5)], visit:FR_WINE,
 x:`Hanspeter Ziereisen hat gezeigt, dass aus dem einfachen Gutedel ein großer Wein werden kann. Seine Reben stehen auf Kalkboden kurz vor der Schweizer Grenze, und er lässt die Weine lange auf der Hefe liegen. Gut zu verbinden mit dem Vitra Campus oder Basel.`,
 src:[["Skurnik: Weingut Ziereisen","https://www.skurnik.com/producer/weingut-ziereisen/"],FRQ.v26,FRQ.fa]},

/* ---- Brauerei ---- */
{k:"b-rothaus", n:"Brauerei Rothaus", c:["bier"], lat:47.79639, lon:8.24556, km:57, d:2, rain:1, q:"Badische Staatsbrauerei Rothaus, Grafenhausen",
 pt:{min:90, how:[["🚆","S-Bahn über Titisee nach Schluchsee oder Seebrugg, ca. 1 Std. 5 Min."],["🚌","Bus nach Rothaus, ca. 15 Min."]]},
 car:{min:55, park:"Großer Parkplatz an der Brauerei. "+FR_DRIVE},
 visit:"Besichtigungen dauern 90 Minuten und kosten 15 Euro mit Bier und Brezel. Vorher anmelden.",
 x:`Das Tannenzäpfle kennt in Deutschland fast jeder. Es kommt aus einer Brauerei auf 1000 Metern Höhe, der höchstgelegenen im Land, und sie gehört dem Land Baden-Württemberg. Mönche aus St. Blasien haben sie am Ende des 18. Jahrhunderts gegründet. Die Frau auf dem Etikett heißt scherzhaft Biergit Kraft, denn Bier git Kraft.`,
 src:[["Schwarzwald Tourismus: Rothaus GenussWelt","https://www.schwarzwald-tourismus.info/attraktionen/die-rothaus-genusswelt-87702df999"],FRQ.w("Badische Staatsbrauerei Rothaus")]}
]};

/* ---- Essen & Trinken in der Umgebung (Stand 25.12.2026) ----
   Guide Michelin Deutschland und Frankreich 2026, Slow Food Genussführer (Convivium Freiburg).
   Quellen: schwarzwald-tourismus.info (Pressemitteilung Michelin 2026), guide.michelin.com, slowfood.de, jds.fr (Palmarès 2026). */
const FRF_U = {
  sw: "https://www.schwarzwald-tourismus.info/_Resources/Persistent/9808fc02a15bc50a0b98372d069df36cfb0f5c17/PM%20Michelin-Sterne%20und%20Spitzengastronomie%202026%20im%20Schwarzwald.pdf",
  sf: "https://www.slowfood.de/netzwerk/vor-ort/freiburg/genussfuehrer",
  fr: "https://www.jds.fr/actu/palmares-guide-michelin-france-2026-1430020_A"
};
const fruM = (l, u) => ({s:"mich", l, y:"2026", u:u||FRF_U.sw});
const fruS = slug => ({s:"sf", l:"Genussführer", y:"", u:FRF_U.sf + (slug ? "/" + slug : "")});
FR.around.food = [
/* Kaiserstuhl, Breisgau, Rheinebene */
{k:"schwarzer-adler", n:"Schwarzer Adler", kind:"fein", a:"Oberbergen", lat:48.09529, lon:7.65609, near:"badberg", g:[fruM("Stern")],
 s:"Klassische französische Küche im Gasthaus der Winzerfamilie Keller in Oberbergen. Seit 1969 mit Stern."},
{k:"merkles", n:"Merkles Restaurant", kind:"fein", a:"Endingen", lat:48.14161, lon:7.70732, near:"endingen", g:[fruM("Stern")],
 s:"Moderne Küche mit Stern in der Altstadt von Endingen. Früh reservieren."},
{k:"pfarrwirtschaft", n:"Die Pfarrwirtschaft", kind:"gast", a:"Endingen", lat:48.14161, lon:7.70732, near:"endingen", g:[fruM("Bib Gourmand"), fruS("pfarrwirtschaft")],
 s:"Bodenständige Landküche zu fairen Preisen, ausgezeichnet mit dem Bib Gourmand."},
{k:"dutters", n:"Dutters Stube", kind:"gast", a:"Kiechlinsbergen", lat:48.12305, lon:7.65524, near:"endingen", add:[25,10], g:[fruM("Bib Gourmand")],
 s:"Gasthaus aus dem 16. Jahrhundert im Winzerdorf Kiechlinsbergen, geführt von der vierten Generation der Familie Dutter."},
{k:"goldener-engel-ihringen", n:"Goldener Engel", kind:"gast", a:"Ihringen", lat:48.04395, lon:7.64727, near:"w-heger", g:[fruM("Empfehlung")],
 s:"Regionale Küche mitten im Weindorf Ihringen, gut nach einer Weinprobe am Winklerberg."},
{k:"zum-kaiserstuhl", n:"Gasthaus zum Kaiserstuhl", kind:"gast", a:"Niederrotweil", lat:48.08514, lon:7.61319, near:"w-salwey", add:[10,5], g:[fruS("gasthaus-zum-kaiserstuhl")],
 s:"Gasthaus im Weindorf Niederrotweil, von Slow Food für seine regionale Küche empfohlen."},
{k:"sonne-wasenweiler", n:"Gasthaus Sonne", kind:"gast", a:"Wasenweiler", lat:48.05154, lon:7.68140, near:"w-heger", add:[-5,-5], g:[fruS()],
 s:"Dorfgasthaus zwischen Freiburg und Breisach, von Slow Food empfohlen."},
{k:"sonne-amoltern", n:"Gasthof Sonne", kind:"gast", a:"Amoltern", lat:48.12729, lon:7.67870, near:"endingen", add:[20,10], g:[fruS()],
 s:"Gasthof in einem kleinen Winzerdorf bei Endingen, von Slow Food empfohlen."},
{k:"krone-gottenheim", n:"Zur Krone", kind:"gast", a:"Gottenheim", lat:48.04840, lon:7.72498, near:"badberg", add:[-40,-15], g:[fruM("Empfehlung")],
 s:"Landküche zwischen Freiburg und Kaiserstuhl, empfohlen im Guide Michelin."},
{k:"scheidels", n:"Scheidels Restaurant zum Kranz", kind:"gast", a:"Kenzingen", lat:48.19518, lon:7.77329, near:"europapark", add:[-10,-5], g:[fruM("Bib Gourmand"), fruS("scheidels-restaurant-zum-kranz")],
 s:"Klassische Küche zu fairen Preisen, empfohlen von Michelin und Slow Food. Passt gut zu einem Tag im Europa-Park."},
{k:"ammolite", n:"Ammolite – The Lighthouse Restaurant", kind:"fein", a:"Rust", lat:48.25971, lon:7.72518, near:"europapark", g:[fruM("2 Sterne")],
 s:"Zwei Sterne in einem Leuchtturm im Europa-Park-Resort. Unbedingt reservieren."},
{k:"eatrenalin", n:"Eatrenalin", kind:"fein", a:"Rust", lat:48.26116, lon:7.73771, near:"europapark", g:[fruM("Stern")],
 s:"Rund zwei Stunden Menü auf schwebenden Stühlen, die dich von Raum zu Raum fahren. Seit 2026 mit Stern."},
/* Markgräflerland und Münstertal */
{k:"storchen-schmidhofen", n:"Storchen", kind:"fein", a:"Schmidhofen, Bad Krozingen", lat:47.89254, lon:7.69259, near:"staufen", add:[10,-5], g:[fruM("Stern")],
 s:"Klassische Küche mit Stern in einem Dorf bei Bad Krozingen."},
{k:"krone-staufen", n:"Die Krone", kind:"gast", a:"Staufen", lat:47.88250, lon:7.73097, near:"staufen", g:[fruM("Bib Gourmand")],
 s:"Landküche zu fairen Preisen mitten in Staufen, ausgezeichnet mit dem Bib Gourmand."},
{k:"ambiente", n:"Ambiente", kind:"fein", a:"Staufen", lat:47.87190, lon:7.71389, near:"staufen", add:[10,5], g:[fruM("Empfehlung")],
 s:"Küche mit frischen Produkten in Staufen, empfohlen im Guide Michelin."},
{k:"cafe-decker", n:"Café Decker", kind:"cafe", a:"Staufen", lat:47.88129, lon:7.73029, near:"staufen", nl:1, tip:1,
 s:"Café und Konditorei in der Altstadt von Staufen, gut für ein Stück Torte nach dem Aufstieg zur Burg."},
{k:"spielweg", n:"Romantik Hotel Spielweg", kind:"gast", a:"Obermünstertal", lat:47.87762, lon:7.83738, near:"staufen", add:[25,15], g:[fruM("Empfehlung"), fruS("restaurant-spielweg-im-muenstertal")],
 s:"Hotel mit Restaurant hinten im Münstertal, empfohlen von Michelin und Slow Food."},
{k:"hirschen-sulzburg", n:"Hirschen", kind:"fein", a:"Sulzburg", lat:47.84058, lon:7.70893, near:"sulzburg", g:[fruM("2 Sterne")],
 s:"Douce Steiner und Udo Weiler führen dieses Haus mit zwei Sternen. Es ist über 500 Jahre alt und hat einen schönen Innenhof."},
{k:"rebstock-sulzburg", n:"Landgasthof Rebstock", kind:"gast", a:"Sulzburg", lat:47.84024, lon:7.70989, near:"sulzburg", g:[fruM("Bib Gourmand"), fruS("landgasthof-rebstock")],
 s:"Landküche zu fairen Preisen, ausgezeichnet mit dem Bib Gourmand und von Slow Food empfohlen."},
{k:"riehles", n:"Riehles Rebstock-Stube", kind:"gast", a:"Scherzingen, Ehrenkirchen", lat:47.94532, lon:7.73440, near:"staufen", add:[10,-10], g:[fruS("riehles-rebstock-stube")],
 s:"Kleines Lokal mit nur 30 Plätzen und Tischen im Hinterhof, von Slow Food empfohlen."},
{k:"traube-blansingen", n:"Traube", kind:"fein", a:"Blansingen, Efringen-Kirchen", lat:47.69091, lon:7.53986, near:"w-ziereisen", add:[15,5], g:[fruM("Stern")],
 s:"Restaurant mit Stern in einem Dorf im Rebland zwischen Freiburg und Basel."},
/* Schauinsland und Dreisamtal */
{k:"luise", n:"LUISE", kind:"fein", a:"Horben", lat:47.94624, lon:7.85554, near:"schauinsland", add:[-15,-10], g:[fruM("Empfehlung")],
 s:"Modernes Restaurant im Hotel Luisenhöhe mit Fenstern bis zum Boden und Blick auf den Schauinsland. Das Menü ist vegetarisch, Fisch oder Fleisch gibt es dazu."},
{k:"raben-horben", n:"Gasthaus zum Raben", kind:"fein", a:"Horben", lat:47.93400, lon:7.85867, near:"schauinsland", add:[-5,-5], g:[fruM("Empfehlung")],
 s:"Klassische französische Küche in Horben. Empfohlen im Guide Michelin."},
{k:"halde", n:"Die Halde", kind:"hof", a:"Oberried-Hofsgrund", lat:47.89125, lon:7.89274, near:"schauinsland", add:[20,10], g:[fruM("Empfehlung")],
 s:"Berghotel in Hofsgrund hinter dem Schauinsland, empfohlen im Guide Michelin."},
{k:"zaehringer-hof", n:"Gasthaus Zähringer Hof", kind:"gast", a:"Münstertal-Stohren", lat:47.89067, lon:7.88441, near:"schauinsland", add:[20,10], g:[fruS("gasthaus-zaehringer-hof")],
 s:"Gasthaus in Stohren, mitten im Wandergebiet, von Slow Food empfohlen. Mit Terrasse."},
{k:"roessle-ulrich", n:"Gasthaus Rössle", kind:"gast", a:"St. Ulrich, Bollschweil", lat:47.90822, lon:7.83900, near:"schauinsland", add:[25,5], g:[fruS()],
 s:"Gasthaus im kleinen Klosterort St. Ulrich, von Slow Food empfohlen."},
{k:"schlegelhof", n:"Schlegelhof", kind:"fein", a:"Kirchzarten", lat:47.96136, lon:7.97505, near:"stpeter", add:[-15,-15], g:[fruM("Empfehlung")],
 s:"Restaurant im Dreisamtal bei Kirchzarten, empfohlen im Guide Michelin."},
/* Hochschwarzwald */
{k:"kreuz-thurner", n:"Zum Kreuz", kind:"gast", a:"St. Märgen", lat:47.97980, lon:8.13386, near:"stpeter", add:[25,15], g:[fruM("Bib Gourmand")],
 s:"Gasthof bei St. Märgen mit guter Küche zu fairen Preisen, ausgezeichnet mit dem Bib Gourmand."},
{k:"goldene-krone", n:"Café Goldene Krone", kind:"cafe", a:"St. Märgen", lat:48.00732, lon:8.09173, near:"stpeter", add:[15,10], nl:1, tip:1,
 s:"Landfrauencafé in einer früheren Klosterherberge. Die hausgemachten Torten sind weit über den Ort hinaus bekannt. Nur Barzahlung."},
{k:"adler-stuben", n:"Adler Stuben im Parkhotel Adler", kind:"gast", a:"Hinterzarten", lat:47.90291, lon:8.10791, near:"ravenna", add:[-10,10], g:[fruM("Empfehlung"), fruS("adler-stuben")],
 s:"Restaurant im Parkhotel Adler in Hinterzarten, empfohlen von Michelin und Slow Food."},
{k:"raimartihof", n:"Raimartihof", kind:"huette", a:"am Feldsee", lat:47.87292, lon:8.04092, near:"feldberg", nl:1, tip:1,
 s:"Gasthaus nahe beim Feldsee, guter Stopp auf der Wanderung um den See."},
{k:"wilhelmer", n:"St. Wilhelmer Hütte", kind:"huette", a:"Feldberg", lat:47.87240, lon:7.99788, near:"feldberg", nl:1, tip:1,
 s:"Hütte am Feldberg, gute Rast auf dem Weg rund um den Gipfel."},
{k:"zastler", n:"Zastler Hütte", kind:"huette", a:"Feldberg", lat:47.87971, lon:8.00743, near:"feldberg", nl:1, tip:1,
 s:"Hütte unterhalb des Feldberggipfels, gute Rast beim Wandern."},
{k:"baldenweger", n:"Baldenweger Hütte", kind:"huette", a:"Feldberg", lat:47.88050, lon:8.01786, near:"feldberg", nl:1, tip:1,
 s:"Hütte an den Wanderwegen am Feldberg."},
{k:"muehle-schluchsee", n:"Mühle", kind:"fein", a:"Schluchsee", lat:47.82108, lon:8.18981, near:"schluchsee", g:[fruM("2 Sterne")],
 s:"Fabian Obergfell kocht ein modernes Menü mit sieben Gängen in einem Haus von 1603. Seit 2026 zwei Sterne."},
{k:"waldfrieden", n:"derWaldfrieden", kind:"gast", a:"Herrenschwand, Todtnau", lat:47.76766, lon:7.95270, near:"todtnau", add:[40,20], g:[fruM("Bib Gourmand")],
 s:"Hotel und Restaurant im Bergdorf Herrenschwand, ausgezeichnet mit dem Bib Gourmand."},
{k:"belchenhaus", n:"Belchenhaus", kind:"huette", a:"Belchen", lat:47.82008, lon:7.83542, near:"belchen", nl:1, tip:1,
 s:"Gasthaus nahe der Bergstation, offen passend zu den Zeiten der Seilbahn."},
/* Glottertal, Elztal, Freiamt */
{k:"engel-glottertal", n:"Zum Goldenen Engel", kind:"gast", a:"Glottertal", lat:48.04959, lon:7.94059, near:"waldkirch", add:[10,5], g:[fruM("Empfehlung")],
 s:"Landküche im Glottertal, empfohlen im Guide Michelin."},
{k:"hirschen-glottertal", n:"Hirschen", kind:"gast", a:"Glottertal", lat:48.04903, lon:7.94043, near:"waldkirch", add:[10,5], g:[fruM("Empfehlung")],
 s:"Klassische Küche im Glottertal, empfohlen im Guide Michelin."},
{k:"storchen-waldkirch", n:"Zum Storchen", kind:"fein", a:"Waldkirch", lat:48.09351, lon:7.96016, near:"waldkirch", g:[fruM("Empfehlung")],
 s:"Restaurant in Waldkirch, empfohlen im Guide Michelin."},
{k:"krone-freiamt", n:"Zur Krone", kind:"gast", a:"Freiamt-Mußbach", lat:48.17083, lon:7.89128, near:"hochburg", add:[35,15], g:[fruM("Bib Gourmand")],
 s:"Landküche zu fairen Preisen in den Hügeln von Freiamt, ausgezeichnet mit dem Bib Gourmand."},
{k:"roessle-elzach", n:"Rössle", kind:"gast", a:"Elzach", lat:48.17304, lon:8.07198, near:"waldkirch", add:[20,15], g:[fruM("Bib Gourmand")],
 s:"Familienbetrieb mit frischer Küche, Terrasse und Tagesgerichten auf der Tafel."},
{k:"schaecks-adler", n:"Schäck's Adler", kind:"gast", a:"Oberprechtal", lat:48.21333, lon:8.14194, near:"waldkirch", add:[45,25], g:[fruM("Bib Gourmand")],
 s:"Gasthof im Elztal mit Bib Gourmand, gut auf dem Weg nach Triberg."},
/* Elsass */
{k:"jys", n:"JY'S", kind:"fein", a:"Colmar", lat:48.07553, lon:7.35343, near:"colmar", g:[fruM("2 Sterne", FRF_U.fr)],
 s:"Kreative Küche mit zwei Sternen in Colmar. Früh reservieren."},
{k:"atelier-peintre", n:"L'Atelier du Peintre", kind:"fein", a:"Colmar", lat:48.07632, lon:7.35796, near:"colmar", g:[fruM("Stern", FRF_U.fr)],
 s:"Moderne französische Küche mit Stern mitten in Colmar."},
{k:"nasti", n:"La Table d'Olivier Nasti", kind:"fein", a:"Kaysersberg", lat:48.13880, lon:7.26554, near:"riquewihr", g:[fruM("2 Sterne", FRF_U.fr)],
 s:"Restaurant im Hotel Le Chambard in Kaysersberg, zwei Sterne im Guide Michelin 2026."},
{k:"gourmet-riquewihr", n:"La Table du Gourmet", kind:"fein", a:"Riquewihr", lat:48.16634, lon:7.29711, near:"riquewihr", g:[fruM("Stern", FRF_U.fr)],
 s:"Restaurant mit Stern in den Gassen von Riquewihr."},
{k:"auberge-ill", n:"Auberge de l'Ill", kind:"fein", a:"Illhaeusern", lat:48.18429, lon:7.43296, near:"koenigsburg", add:[0,-10], g:[fruM("2 Sterne", FRF_U.fr)],
 s:"Klassische Küche mit zwei Sternen im Dorf Illhaeusern am Fluss Ill."}
];

;cityDone("fr", FR);
})();
