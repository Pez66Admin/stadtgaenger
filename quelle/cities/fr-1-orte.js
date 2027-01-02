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
