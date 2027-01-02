/* ---------- München: Orte (fertig vorbereitete Stadt, Audio-Präfix "mu-") ----------
   Recherche Dez. 2026: Fakten gegen mindestens zwei Quellen (Wikipedia + offizielle Seite der Stadt bzw. des Betreibers).
   Preise und Öffnungszeiten ändern sich, darum nur als Richtwert. Feld o = weitere Quellen, daraus wird p.src. */
const MU = {
  id: "mu", name: "München", gq: "München", region: "Bayern, Deutschland", alias: ["Munich", "Muenchen", "Monaco di Baviera"],
  center: [48.1395, 11.5760], prep: 1,
  catNames: {tempel: "Kirchen", kolonial: "Schlösser & Bauwerke", streetart: "Kunst & Architektur", essen: "Märkte, Bier & Biergärten", spaziergang: "Parks & Isar", aussicht: "Aussicht"},
  transport: [{n: "U-Bahn / S-Bahn", min: 1, max: 30, gm: "transit"}, {n: "Tram & Bus", min: 0.8, max: 15, gm: "transit"}, {n: "Taxi", min: 1, max: 30, gm: "driving"}],
  intro: "München ist Bayerns Hauptstadt und war 700 Jahre lang Residenz der Wittelsbacher. Kirchen, Schlösser und Museen von Weltrang liegen nah beieinander, dazu kommen Biergärten, die Isar und der Englische Garten. Die Altstadt erkundest du bequem zu Fuß.",
  pois: [
{id:1, q:"Marienplatz München", n:"Marienplatz und Mariensäule", c:"viertel", lat:48.13719, lon:11.57549, m:15, r:3, sc:1,
 wp:["de:Marienplatz (München)","de:Mariensäule (München)"], o:[["muenchen.de: Marienplatz","https://www.muenchen.de/sehenswuerdigkeiten/marienplatz"]],
 s:"Das Herz der Stadt seit der Gründung: Hier kreuzten sich die alten Handelswege, hier stehen Neues und Altes Rathaus. In der Mitte die Mariensäule von 1638.",
 t:"Morgens vor 10 Uhr ist der Platz noch ruhig. Unter dem Platz liegt der wichtigste Umsteigebahnhof von U- und S-Bahn.",
 l:`## Auf dem Platz
Du stehst dort, wo München begonnen hat. Hier kreuzte die Salzstraße von Reichenhall nach Augsburg den Weg nach Norden, und genau hier ließ Herzog Heinrich der Löwe 1158 eine Brücke und einen Markt anlegen. Jahrhundertelang hieß der Platz einfach Schrannenplatz, nach der Schranne, dem Getreidemarkt, der hier stattfand. Erst 1854 bekam er seinen heutigen Namen.

Rundherum siehst du die ganze Geschichte der Stadt: im Osten das Alte Rathaus mit seinem spätgotischen Turm, im Norden die lange, dunkle Fassade des Neuen Rathauses, dahinter die Türme der Frauenkirche, und im Süden der Alte Peter.

## An der Mariensäule
Die Säule in der Mitte ließ Kurfürst Maximilian der Erste 1638 aufstellen. Er hatte gelobt, ein Denkmal zu errichten, wenn München und Landshut im Dreißigjährigen Krieg von der Zerstörung verschont blieben. Die Schweden besetzten München 1632 zwar, plünderten die Stadt aber nicht völlig.

Ganz oben steht die vergoldete Muttergottes als Schutzpatronin Bayerns. Unten an den Ecken kämpfen vier Engel, sogenannte Putten, gegen vier Tiere. Sie stehen für die Plagen der Zeit: Der Löwe ist der Krieg, der Basilisk die Pest, der Drache der Hunger und die Schlange der Unglaube. Von dieser Säule aus wurden früher alle Entfernungen in Bayern gemessen.

## Der Fischbrunnen
An der Nordostecke steht der Fischbrunnen. Am Aschermittwoch waschen hier der Oberbürgermeister und die Stadträte traditionell den leeren Geldbeutel der Stadt, damit er sich wieder füllt. Viele Münchner tun es ihnen gleich.`},
{id:2, q:"Neues Rathaus München", n:"Neues Rathaus mit Glockenspiel", c:"kolonial", lat:48.13779, lon:11.57536, m:20, r:3,
 wp:["de:Neues Rathaus (München)"], o:[["muenchen.de: Glockenspiel","https://www.muenchen.de/sehenswuerdigkeiten/glockenspiel"],["muenchen.de: Neues Rathaus","https://www.muenchen.de/sehenswuerdigkeiten/neues-rathaus"]],
 s:"Neugotischer Prachtbau von 1867 bis 1909. Täglich um 11 und 12 Uhr, von März bis Oktober auch um 17 Uhr, spielt das Glockenspiel im Turm mit 43 Glocken und tanzenden Figuren.",
 t:"Für das Glockenspiel 5 Minuten vorher da sein. Der Innenhof ist frei zugänglich und viel ruhiger als der Platz.",
 l:`## Vor der Fassade
Das Neue Rathaus sieht aus wie aus dem Mittelalter, ist aber gerade einmal gut hundert Jahre alt. Gebaut wurde es in drei Abschnitten zwischen 1867 und 1909 nach Plänen des Architekten Georg von Hauberrisser, im Stil der Neugotik. Die Stadt war im 19. Jahrhundert schnell gewachsen, und die Bürger wollten ein Rathaus, das so stolz wirkt wie die Paläste der Könige.

Schau dir die Fassade genau an: Sie ist übersät mit Figuren von Herzögen, Königen, Heiligen und Fabelwesen. An der Ecke zur Weinstraße klettert ein kleiner Drache die Wand hinauf, ein Lindwurm, der an die Pest erinnern soll. Ganz oben auf dem Turm steht das Münchner Kindl, das Wappenfigur der Stadt ist.

## Das Glockenspiel
Im Erker des Turms spielt seit 1908 das Glockenspiel mit 43 Glocken. Im oberen Teil siehst du die Hochzeit von Herzog Wilhelm dem Fünften mit Renata von Lothringen im Jahr 1568, mit einem Ritterturnier, bei dem der bayerische Ritter jedes Mal gewinnt. Darunter tanzen die Schäffler, die Fassmacher. Ihr Tanz erinnert an die Zeit nach einer Pest, als sie die Menschen wieder auf die Straße locken wollten. Am Ende kräht ein kleiner goldener Hahn dreimal.

## Im Innenhof
Geh durch das große Tor in den Prunkhof. Hier ist es still, und du siehst die Türmchen und Erker von innen. Im Turm fährt ein Aufzug auf etwa 85 Meter Höhe, von wo du direkt auf die Frauenkirche und bei Föhn bis zu den Alpen blickst. Öffnungszeiten und Tickets für den Turm bitte vorher prüfen.`},
{id:3, q:"Frauenkirche München", n:"Frauenkirche", c:"tempel", lat:48.13864, lon:11.57349, m:30, r:3,
 wp:["de:Frauenkirche (München)"], o:[["muenchen.de: Frauenkirche","https://www.muenchen.de/sehenswuerdigkeiten/frauenkirche"]],
 s:"Der spätgotische Dom mit den zwei Zwiebeltürmen ist das Wahrzeichen Münchens. Gebaut ab 1468 aus Backstein, Platz für rund 1100 Menschen. In der Vorhalle der berühmte Teufelstritt.",
 t:"Eintritt frei. Der Südturm mit Aussicht hat Mo–Sa 10–17 Uhr, So ab 11.30 Uhr offen, ca. 7,50 €.",
 l:`## Vor dem Dom
Die beiden Türme sind knapp 99 Meter hoch und seit über 500 Jahren das Erkennungszeichen Münchens. Den Grundstein legte Herzog Sigmund 1468, und schon nach rund 20 Jahren stand die Kirche. Das war nur möglich, weil man in Backstein baute, nicht in teurem Naturstein. Baumeister war Jörg von Halsbach. Die runden Hauben kamen erst um 1525 dazu. Man nennt sie welsche Hauben, und sie sollen vom Felsendom in Jerusalem inspiriert sein, den man damals für den Tempel Salomons hielt.

Lange durfte in der Innenstadt kein Gebäude höher sein als die Frauentürme. Nach einem Bürgerentscheid 2004 gilt für Hochhäuser in der Stadt bis heute eine Grenze von etwa 99 Metern, an die sich viele Bauherren halten.

## In der Vorhalle: der Teufelstritt
Gleich hinter dem Eingang siehst du im Boden einen schwarzen Fußabdruck. Die Legende sagt: Der Teufel wettete mit dem Baumeister, dass er eine Kirche ohne Fenster bauen solle. Von genau dieser Stelle aus sieht man tatsächlich kein einziges Fenster, weil die Säulen sie verdecken. Der Teufel stampfte triumphierend auf, ging weiter, sah die Fenster und tobte vor Wut. Er verwandelte sich in einen Sturm, der seitdem um die Kirche fegt.

## Im Kirchenschiff
Der Innenraum ist eine Hallenkirche, alle drei Schiffe sind gleich hoch, getragen von 22 schlanken Achteckpfeilern. Im Krieg wurde das Gewölbe zerstört, darum wirkt der Raum heute hell und schlicht. Im Kirchenschiff steht das prunkvolle Kenotaph, ein Scheingrab für Kaiser Ludwig den Bayern aus dem frühen 17. Jahrhundert. In der Gruft darunter ruhen Wittelsbacher und Münchner Erzbischöfe.

## Auf dem Südturm
Wenn er offen ist, steigst du rund 90 Stufen und fährst dann mit dem Aufzug zur verglasten Aussichtsstube. Von oben siehst du die Dächer der Altstadt, das Rathaus und an klaren Tagen die Alpenkette.`},
{id:4, q:"St. Peter München", n:"Alter Peter", c:"aussicht", lat:48.13642, lon:11.57571, m:40, r:3, sc:1,
 wp:["de:St. Peter (München)"], o:[["muenchen.de: St. Peter","https://www.muenchen.de/sehenswuerdigkeiten/kirchen-und-kloester/st-peter"]],
 s:"Münchens älteste Pfarrkirche. Über rund 300 Stufen kommst du auf den Turm und hast in 56 Metern Höhe den schönsten Blick auf Marienplatz, Rathaus und Frauenkirche.",
 t:"Turm ca. 5 €, nur bar und ohne Reservierung. Im Winter wochentags bis 18.30 Uhr. Enge Treppe, Gegenverkehr.",
 l:`## Am Fuß des Turms
Die Münchner nennen ihre älteste Pfarrkirche liebevoll den Alten Peter. Schon bevor München 1158 gegründet wurde, stand hier auf dem kleinen Petersbergl eine Kirche. Der heutige Bau geht auf eine gotische Kirche von 1278 zurück, die nach einem Stadtbrand im 14. Jahrhundert wieder aufgebaut und später barock umgestaltet wurde.

Im Zweiten Weltkrieg blieb vom Alten Peter kaum mehr als ein Turmstumpf. Die Münchner haben ihn in Jahrzehnten Stück für Stück wieder aufgebaut, fertig wurde das erst im Jahr 2000. Daher kommt das Lied vom Alten Peter, das in München jedes Kind kennt: Solange der Alte Peter steht, geht die Gemütlichkeit nicht unter.

## Auf dem Turm
Etwa 300 Stufen führen hinauf, über enge Holztreppen, vorbei an den Glocken. Oben läufst du auf einem schmalen Umgang einmal rund um den Turm. Direkt unter dir liegt der Marienplatz mit dem Neuen Rathaus, dahinter die Frauenkirche. Im Süden siehst du den Viktualienmarkt, und an Föhntagen scheinen die Alpen zum Greifen nah.

## In der Kirche
Der Eintritt in die Kirche ist frei. Der goldene Hochaltar entstand in den 1730er Jahren, in der Mitte sitzt eine Figur des heiligen Petrus, die Erasmus Grasser um 1492 geschnitzt hat. Stirbt ein Papst, nimmt man Petrus die Tiara ab, bis ein neuer gewählt ist. In einer Seitenkapelle liegt das reich geschmückte Skelett der heiligen Munditia in einem Glasschrein, ein Geschenk aus Rom aus dem 17. Jahrhundert.`},
{id:5, q:"Viktualienmarkt München", n:"Viktualienmarkt", c:"essen", lat:48.13510, lon:11.57630, m:40, r:3, fk:["street","lokal"],
 wp:["de:Viktualienmarkt"], o:[["muenchen.de: Viktualienmarkt","https://www.muenchen.de/maerkte/viktualienmarkt"]],
 s:"Münchens berühmtester Markt seit 1807, mit über 100 Ständen für Obst, Käse, Fisch, Blumen und Feinkost. In der Mitte ein Biergarten unter Kastanien, der Maibaum und die Brunnen der Volkssänger.",
 t:"Mo bis Sa geöffnet, sonntags zu. Im Biergarten darfst du eigenes Essen vom Markt mitbringen.",
 l:`Der Viktualienmarkt entstand 1807, als der Bauernmarkt auf dem Marienplatz zu eng wurde. König Max der Erste ließ ihn hierher verlegen. Viktualien ist ein altes Wort für Lebensmittel. Heute gibt es hier über hundert Stände, viele seit Generationen in Familienbesitz, und die Stadt sorgt dafür, dass es ein echter Markt für Lebensmittel bleibt und kein Souvenirmarkt.

Schlendere zwischen den Ständen: Obst und Gemüse, Kräuter, Käse aus dem Allgäu, Fisch, Wurst, Honig, Blumen. In der Mitte steht der Maibaum mit den Zunftzeichen der Händler, Metzger und Brauer. Daneben liegt der Biergarten unter Kastanien. Dort wird das Bier der sechs großen Münchner Brauereien abwechselnd ausgeschenkt.

Achte auf die kleinen Brunnen mit Bronzefiguren. Sie erinnern an Münchner Volkssänger und Komiker, darunter Karl Valentin und Liesl Karlstadt. Oft stecken frische Blumen in ihren Händen, die Marktleute bringen sie mit.

Ein Tipp: Hol dir an einem Stand eine Brotzeit, etwa Leberkäs, Obatzda oder Fisch, und setz dich damit in den Biergarten. Das ist hier ausdrücklich erlaubt, nur Getränke kaufst du vor Ort.`},
{id:6, q:"Altes Rathaus München", n:"Altes Rathaus", c:"kolonial", lat:48.13685, lon:11.57735, m:15, r:2,
 wp:["de:Altes Rathaus (München)"], o:[["muenchen.de: Altes Rathaus","https://www.muenchen.de/sehenswuerdigkeiten/altes-rathaus"]],
 s:"Das gotische Rathaus am Ostende des Marienplatzes, um 1470 von Jörg von Halsbach umgebaut. Im Turm ein kleines Spielzeugmuseum.",
 t:"Der Festsaal ist nur bei Veranstaltungen offen. Das Spielzeugmuseum im Turm kostet wenige Euro.",
 l:`## Vor dem Rathaus
Bis ins 19. Jahrhundert regierte die Stadt von hier aus. Das Gebäude geht auf das 14. Jahrhundert zurück und wurde nach einem Blitzschlag um 1470 von Jörg von Halsbach neu gestaltet, demselben Baumeister, der auch die Frauenkirche plante. Der Turm war ursprünglich ein Stadttor der ersten Stadtmauer, das Talburgtor. Durch den Bogen fahren heute die Autos ins Tal.

Im Krieg wurde das Alte Rathaus schwer beschädigt. Den Turm baute man erst 1975 wieder auf, nach alten Ansichten. Darum sieht er heute wieder so aus wie im späten Mittelalter.

## Im Inneren
Im großen Saal im ersten Stock hingen einst die berühmten Moriskentänzer von Erasmus Grasser, geschnitzte Figuren, die sich wild verrenken. Die Originale stehen heute im Stadtmuseum. Der Saal wird für Empfänge genutzt. Am 9. November 1938 hielt Joseph Goebbels hier die Hetzrede, die das Signal zu den Novemberpogromen gab. Daran erinnert eine Tafel.

Im Turm zeigt ein kleines Spielzeugmuseum Puppen, Blechspielzeug und Teddys aus zwei Jahrhunderten, ein schöner Abstecher mit Kindern.`},
{id:7, q:"Hofbräuhaus München", n:"Hofbräuhaus", c:"essen", lat:48.13764, lon:11.57997, m:45, r:3, fk:["lokal"],
 wp:["de:Hofbräuhaus am Platzl"], o:[["Hofbräuhaus München","https://www.hofbraeuhaus.de"]],
 s:"Das berühmteste Bierhaus der Welt am Platzl, seit 1589 Hofbrauerei der Wittelsbacher. In der Schwemme sitzen Einheimische an ihren Stammtischen neben Gästen aus aller Welt.",
 t:"Täglich ab 9 Uhr. Am Vormittag findest du leichter einen Platz. Stammtische mit Schild bitte frei lassen.",
 l:`## Am Platzl
Herzog Wilhelm der Fünfte gründete 1589 ein eigenes Hofbräuhaus, weil ihm das Bier aus Einbeck in Niedersachsen, das der Hof teuer importierte, zu viel kostete. Zuerst wurde Braunbier gebraut, später auch Weißbier, auf das der Herzog jahrhundertelang ein Monopol hatte. Das heutige Gebäude am Platzl stammt von 1897. Gebraut wird seit Langem nicht mehr hier, sondern in einer modernen Brauerei am Stadtrand. Die Brauerei gehört bis heute dem Freistaat Bayern.

## In der Schwemme
Die große Halle im Erdgeschoss heißt Schwemme. Schau an die gewölbte Decke: Sie ist bemalt mit Hopfenranken, weiß-blauen Rauten und Sprüchen. An vielen Tischen hängen Schilder, das sind Stammtische, an denen seit Jahrzehnten dieselben Runden sitzen. Manche Stammgäste haben sogar ein eigenes Schließfach für ihren Maßkrug. Eine Blaskapelle spielt fast den ganzen Tag.

Es lohnt sich, auch einen Blick in den Festsaal im ersten Stock und den Innenhof mit dem Kastanienbiergarten zu werfen. Das Hofbräuhaus hat auch dunkle Kapitel: 1920 verkündete Adolf Hitler im Festsaal das Parteiprogramm der NSDAP.

Probier eine Maß Helles und dazu Weißwürste, aber nur am Vormittag. Die alte Regel sagt, eine Weißwurst darf das Zwölf-Uhr-Läuten nicht hören.`},
{id:8, q:"Asamkirche München", n:"Asamkirche", c:"tempel", lat:48.13502, lon:11.56963, m:15, r:2, g:1,
 wp:["de:Asamkirche (München)"], o:[["muenchen.de: Asamkirche","https://www.muenchen.de/sehenswuerdigkeiten/asamkirche"]],
 s:"Winzige Kirche voller Gold, Marmor und Licht, die sich die Brüder Asam ab 1733 als private Kirche neben ihr Wohnhaus bauten. Eines der Hauptwerke des Spätbarock.",
 t:"Eintritt frei, sehr klein, bitte leise sein. Am besten am späten Vormittag, wenn Licht durch das obere Fenster fällt.",
 l:`## Vor der Kirche
Zwischen den Ladenfassaden der Sendlinger Straße fällt die Fassade kaum auf, sie ist nur etwa acht Meter breit. Gebaut haben die Kirche die Brüder Cosmas Damian Asam, ein Maler, und Egid Quirin Asam, ein Bildhauer und Stuckateur. Sie waren die gefragtesten Kirchenkünstler ihrer Zeit. Hier, neben dem eigenen Wohnhaus, bauten sie ab 1733 eine Kirche ganz nach ihrem eigenen Geschmack und auf eigene Kosten. Geweiht ist sie dem heiligen Johann Nepomuk, der als Brückenheiliger gilt.

Über dem Portal siehst du Nepomuk, wie er von der Prager Karlsbrücke in die Moldau gestürzt wird. Unten am Fels sind Engel und die Felsen fast wie Theaterkulisse gestaltet.

## Im Innenraum
Drinnen ist der Raum nur etwa 30 Meter lang, aber er wirkt wie ein ganzer Himmel. Der Blick wird von unten nach oben geführt: Unten ist es dunkel und schwer, das steht für die Erde. In der Mitte wird es heller, und ganz oben strahlt Licht durch ein verborgenes Fenster auf die Gnadenstuhl-Gruppe mit Gottvater und Christus am Kreuz. Fast alles schimmert in Gold, Rot und Marmor, vieles davon ist aber bemalter Stuck.

Vom Wohnhaus aus konnte Egid Quirin Asam durch ein Fenster direkt auf den Altar schauen. Die Kirche war zuerst also eine Hauskapelle, die Bürger setzten aber durch, dass sie öffentlich zugänglich wurde.`},
{id:9, q:"St. Michael München Neuhauser Straße", n:"Michaelskirche", c:"tempel", lat:48.13893, lon:11.57003, m:20, r:2,
 wp:["de:St. Michael (München)"], o:[["muenchen.de: Michaelskirche","https://www.muenchen.de/sehenswuerdigkeiten/michaelskirche"]],
 s:"Die größte Renaissancekirche nördlich der Alpen, gebaut ab 1583 für die Jesuiten. In der Fürstengruft liegt König Ludwig der Zweite.",
 t:"Kirche frei. Die Fürstengruft kostet wenige Euro und hat kürzere Öffnungszeiten.",
 l:`## An der Fassade
Mitten in der Fußgängerzone steht diese mächtige, helle Kirche. Herzog Wilhelm der Fünfte ließ sie ab 1583 für die Jesuiten bauen. Sie war ein Zeichen der Gegenreformation: Bayern blieb katholisch, und das sollte jeder sehen. Die Fassade ist wie ein großes Schaubild aufgebaut. Ganz oben thront Christus, darunter stehen in Nischen bayerische Herrscher, vom Agilolfinger Herzog bis zu Wilhelm selbst. In der Mitte zwischen den beiden Portalen kämpft der Erzengel Michael in Bronze gegen den Teufel, ein Werk von Hubert Gerhard.

## Im Kirchenraum
Drinnen überrascht das riesige Tonnengewölbe. Es war nach dem Petersdom in Rom lange das zweitgrößte freitragende Gewölbe der Welt, über 20 Meter weit. Damals glaubten viele nicht, dass es halten würde, und tatsächlich stürzte der erste Turm 1590 ein. Das Gewölbe aber hielt, bis es 1944 von Bomben zerstört wurde.

## In der Fürstengruft
Unter dem Chor liegen über 40 Wittelsbacher. Die meisten Besucher kommen wegen eines Sarges: Hier ruht König Ludwig der Zweite, der Märchenkönig, der Neuschwanstein bauen ließ und 1886 im Starnberger See unter nie ganz geklärten Umständen starb. Sein Sarg ist fast immer mit frischen Blumen geschmückt. Sein Herz wurde, wie es Brauch war, getrennt in Altötting beigesetzt.`},
{id:10, q:"Residenz München", n:"Residenz", c:"kolonial", lat:48.14111, lon:11.57806, m:120, r:3,
 wp:["de:Residenz München","de:Cuvilliés-Theater"], o:[["muenchen.de: Residenz","https://www.muenchen.de/sehenswuerdigkeiten/residenz"],["Bayerische Schlösserverwaltung: Residenz","https://www.residenz-muenchen.de"]],
 s:"Über 400 Jahre lang Stadtschloss der Wittelsbacher und eines der größten Schlossmuseen Europas: Antiquarium, Schatzkammer mit Kronen und Juwelen, dazu das Rokoko-Theater von Cuvilliés.",
 t:"Residenzmuseum oder Schatzkammer je ca. 10 €, Kombi ca. 15 €, unter 18 frei. Mindestens zwei Stunden einplanen.",
 l:`## Am Max-Joseph-Platz
Was von außen wie ein einziges Schloss aussieht, ist in Wahrheit ein Labyrinth aus zehn Höfen und rund 130 Schauräumen, gewachsen über vier Jahrhunderte. Angefangen hat alles 1385 mit einer kleinen Burg, der Neuveste, am Rand der Stadt. Jeder Herrscher baute an, im Stil seiner Zeit: Renaissance, Barock, Rokoko und Klassizismus. Die Fassade zum Max-Joseph-Platz ließ König Ludwig der Erste nach dem Vorbild des Palazzo Pitti in Florenz bauen.

Am Eingang zur Residenzstraße wachen vier Bronzelöwen mit Schilden. Viele Münchner reiben im Vorbeigehen die Nasen auf den Schilden, das soll Glück bringen. Darum glänzen sie so.

## Im Antiquarium
Der älteste und eindrucksvollste Raum ist das Antiquarium, ein rund 66 Meter langer Saal mit bemaltem Tonnengewölbe, gebaut ab 1568 für die Antikensammlung von Herzog Albrecht dem Fünften. Es ist der größte Renaissancesaal nördlich der Alpen. An der Decke siehst du Ansichten bayerischer Orte, wie sie um 1590 aussahen.

## Weitere Höhepunkte
In der Ahnengalerie hängen über hundert Porträts der Wittelsbacher in goldenen Rahmen. Die Reichen Zimmer zeigen Rokoko in Gold und Spiegeln. Der Grottenhof mit seiner Muschelwand wirkt wie ein italienischer Garten.

In der Schatzkammer liegen Kronen, Schwerter und Juwelen, darunter die bayerische Königskrone und eine kleine Statue des heiligen Georg aus Gold, Perlen und Edelsteinen. Wenn du noch Zeit hast, schau ins Cuvilliés-Theater. Der Saal aus vergoldetem Holz wurde im Krieg ausgebaut und gerettet. Hier wurde 1781 Mozarts Oper Idomeneo uraufgeführt.`},
{id:11, q:"Feldherrnhalle München", n:"Odeonsplatz mit Feldherrnhalle und Theatinerkirche", c:"kolonial", lat:48.14168, lon:11.57716, m:20, r:3, sc:1,
 wp:["de:Odeonsplatz","de:Feldherrnhalle","de:Theatinerkirche"], o:[["muenchen.de: Odeonsplatz","https://www.muenchen.de/sehenswuerdigkeiten/odeonsplatz"]],
 s:"Einer der schönsten Plätze Münchens mit italienischem Flair: die Feldherrnhalle nach Florentiner Vorbild und die leuchtend gelbe Theatinerkirche, in der viele Wittelsbacher ruhen.",
 t:"Die Theatinerkirche ist frei zugänglich. Im Hofgarten gleich nebenan findest du Ruhe.",
 l:`## Auf dem Platz
Hier beginnt die Ludwigstraße, die König Ludwig der Erste im 19. Jahrhundert als Prachtstraße nach Norden bauen ließ. Der Odeonsplatz war sein Tor zur Stadt. Wenn du dich umschaust, fühlst du dich ein bisschen wie in Italien, und genau das war gewollt.

## Die Feldherrnhalle
Die offene Halle entstand 1841 bis 1844 nach dem Vorbild der Loggia dei Lanzi in Florenz. Sie ehrt das bayerische Heer, darum stehen hier die Feldherren Tilly und Wrede. Die beiden Löwen vorne kamen später dazu. Ein Löwe blickt grimmig zur Residenz, der andere scheint gelassener zur Kirche zu schauen.

1923 endete hier der Hitlerputsch im Feuer der Landespolizei. Später machten die Nationalsozialisten die Halle zu einer Gedenkstätte, an der jeder Passant mit Hitlergruß grüßen musste. Viele Münchner wichen deshalb durch die kleine Viscardigasse dahinter aus. Bronzene Spuren im Pflaster dieser Gasse erinnern heute daran, dass man sie Drückebergergasse nannte.

## Die Theatinerkirche
Die gelbe Kirche ließen Kurfürst Ferdinand Maria und seine Frau Henriette Adelaide von Savoyen ab 1663 bauen, aus Dank für die Geburt des lang ersehnten Thronfolgers Max Emanuel. Italienische Baumeister brachten den römischen Hochbarock nach München. Die Fassade mit den beiden Türmen gestaltete später François Cuvilliés. Innen ist die Kirche fast ganz weiß, mit üppigem Stuck. In der Fürstengruft ruhen unter anderem Kurfürst Max Emanuel und König Max der Erste.`},
{id:12, q:"Hofgarten München", n:"Hofgarten", c:"spaziergang", lat:48.14283, lon:11.58010, m:20, r:2, sc:1,
 wp:["de:Hofgarten (München)"], o:[["Bayerische Schlösserverwaltung: Hofgarten","https://www.schloesser.bayern.de/deutsch/garten/objekte/mu_hofg.htm"]],
 s:"Der Renaissancegarten der Residenz von 1613 mit dem Dianatempel in der Mitte. Unter den Arkaden spielen oft Straßenmusiker, abends wird im Pavillon getanzt.",
 t:"Eintritt frei, immer offen. An warmen Abenden tanzen hier Leute Tango und Salsa am Dianatempel.",
 l:`Der Hofgarten wurde ab 1613 unter Kurfürst Maximilian dem Ersten im italienischen Stil angelegt. Mit seinen geraden Wegen, Hecken und Brunnen ist er ein ruhiger Gegenpol zur Stadt, obwohl er mitten im Zentrum liegt.

In der Mitte steht der Dianatempel, ein zwölfeckiger Pavillon. Oben auf der Kuppel sitzt eine Bronzefigur, die man meist Diana nennt, die eigentlich aber Tellus Bavarica darstellt, die Verkörperung Bayerns mit Hirschfell, Ähren und Salz. Unter dem Pavillon ist die Akustik besonders gut. Oft spielt hier jemand Cello oder Geige, und an Sommerabenden wird getanzt.

An der Nordseite laufen die Hofgartenarkaden entlang, mit Wandbildern zur bayerischen Geschichte. Im Osten siehst du die Bayerische Staatskanzlei mit ihrer Glaskuppel. Der Mittelteil ist der Rest des alten Armeemuseums, das im Krieg zerstört wurde. Davor liegt das Kriegerdenkmal, eine Gruft mit einem liegenden Soldaten.

Ein guter Ort für eine Pause auf einer der Bänke unter den Linden.`},
{id:13, q:"Chinesischer Turm München", n:"Englischer Garten und Chinesischer Turm", c:"spaziergang", lat:48.15270, lon:11.59200, m:60, r:3, sc:1, fk:["lokal"],
 wp:["de:Englischer Garten","de:Chinesischer Turm (München)"], o:[["Bayerische Schlösserverwaltung: Englischer Garten","https://www.schloesser.bayern.de/deutsch/garten/objekte/mu_engl.htm"],["muenchen.de: Englischer Garten","https://www.muenchen.de/sehenswuerdigkeiten/englischer-garten"]],
 s:"Einer der größten Stadtparks der Welt, größer als der Central Park. Mitten drin der hölzerne Chinesische Turm mit einem Biergarten für rund 7000 Gäste.",
 t:"Der Biergarten öffnet bei schönem Wetter, im Winter steht hier ein kleiner Weihnachtsmarkt. Zu Fuß vom Odeonsplatz ca. 20 Minuten.",
 l:`## Der Park
Der Englische Garten entstand ab 1789. Die Idee hatte Benjamin Thompson, ein Amerikaner in bayerischen Diensten, später Graf Rumford. Er wollte einen Park, der nicht nur dem Hof, sondern allen Bürgern gehört. Das war damals revolutionär. Der Gartenkünstler Friedrich Ludwig von Sckell gestaltete ihn im Stil englischer Landschaftsgärten: geschwungene Wege, Wiesen, Baumgruppen, Bäche. Mit über 370 Hektar ist er größer als der Central Park in New York.

Hier trifft sich ganz München: Jogger, Familien, Radfahrer und Leute, die im Sommer am Eisbach in der Sonne liegen. Am Schwabinger Bach und am Kleinhesseloher See kannst du stundenlang spazieren.

## Am Chinesischen Turm
Der hölzerne Turm wurde 1789 bis 1790 gebaut, als chinesische Motive in Europa große Mode waren. Vorbild war die Pagode im Londoner Kew Garden. Das Original brannte 1944 ab, und 1952 wurde er originalgetreu wieder aufgebaut. Auf der ersten Etage spielt an Wochenenden oft eine Blaskapelle.

Rund um den Turm liegt einer der größten Biergärten der Stadt mit rund 7000 Plätzen. Hier holst du dir am Ausschank eine Maß und an den Buden Brezn, Hendl oder Steckerlfisch und setzt dich an die langen Holztische. Eigenes Essen mitzubringen ist in Münchner Biergärten erlaubt, das ist eine alte Tradition.`},
{id:14, q:"Eisbachwelle München", n:"Eisbachwelle", c:"spaziergang", lat:48.14345, lon:11.58782, m:15, r:3,
 wp:["de:Eisbach (Isar)"], o:[["muenchen.de: Eisbach-Surferwelle","https://www.muenchen.de/sehenswuerdigkeiten/eisbach-surferwelle"],["Stadt München: Eisbachwelle wieder frei","https://stadt.muenchen.de/news/eisbachwelle-wieder-zum-surfen-frei.html"]],
 s:"Mitten in der Stadt surfen Leute auf einer stehenden Welle im Eisbach, gleich neben dem Haus der Kunst. Seit Mai 2026 ist Surfen hier wieder erlaubt.",
 t:"Von der Brücke an der Prinzregentenstraße aus zuschauen. Baden ist verboten, die Strömung ist gefährlich.",
 l:`Unter der Brücke an der Prinzregentenstraße schießt der Eisbach aus einem Tunnel und bildet eine stehende Welle, die fast einen Meter hoch werden kann. Seit den 1970er Jahren surfen hier Münchner, erst heimlich, inzwischen ist es eine Attraktion, die Menschen aus der ganzen Welt anlockt. Die Surfer stehen am Ufer Schlange, springen nacheinander aufs Wasser und reiten die Welle, bis sie fallen.

Die Welle hat eine bewegte Geschichte. Im Frühjahr 2025 verunglückte hier eine Surferin tödlich, danach wurde das Surfen verboten. Im Herbst 2025 verschwand die Welle nach Arbeiten am Bachbett ganz. Nach langem Streit zwischen Stadt, Freistaat und der Surfergemeinde hat sich wieder eine stabile Welle gebildet. Seit dem 8. Mai 2026 ist Surfen erlaubt, aber nur für Erfahrene, mit einer Leine, die sich selbst löst, und nicht nach 22 Uhr.

Selbst im Winter, wenn das Wasser kaum wärmer als 5 Grad ist, stehen hier oft Surfer in dicken Neoprenanzügen. Schau eine Weile zu, es ist erstaunlich, wie lange die Guten auf der Welle bleiben.`},
{id:15, q:"Monopteros München", n:"Monopteros", c:"aussicht", lat:48.14988, lon:11.59092, m:15, r:2, sc:1,
 wp:["de:Monopteros (München)"], o:[["Bayerische Schlösserverwaltung: Englischer Garten","https://www.schloesser.bayern.de/deutsch/garten/objekte/mu_engl.htm"]],
 s:"Ein kleiner griechischer Rundtempel von Leo von Klenze auf einem künstlichen Hügel im Englischen Garten. Von hier siehst du die Türme der Altstadt über den Bäumen.",
 t:"Zum Sonnenuntergang am schönsten. Von der Wiese darunter kommen die besten Fotos.",
 l:`Der Monopteros steht auf einem Hügel, der von Menschen gemacht ist. Man schüttete ihn im 19. Jahrhundert auf, aus dem Bauschutt der Stadt. König Ludwig der Erste ließ darauf 1836 einen Rundtempel nach griechischem Vorbild errichten, entworfen von seinem Hofarchitekten Leo von Klenze. Monopteros heißt ein Tempel mit nur einem Ring aus Säulen, ohne Wände. Hier sind es zehn ionische Säulen.

Steig hinauf und dreh dich nach Südwesten. Über den Baumwipfeln siehst du die Silhouette der Altstadt: die Frauentürme, den Alten Peter, das Rathaus und die Theatinerkirche. Gerade abends, wenn die Sonne hinter der Stadt untergeht, sitzen hier viele auf den Stufen.

In den 1960er Jahren war der Monopteros ein Treffpunkt der Hippies und Studenten aus dem nahen Schwabing. Bis heute ist der Hügel ein Ort zum Musikmachen, Picknicken und Plaudern.`},
{id:16, q:"Nationaltheater München", n:"Max-Joseph-Platz und Nationaltheater", c:"kolonial", lat:48.13933, lon:11.57837, m:10, r:2,
 wp:["de:Nationaltheater München","de:Max-Joseph-Platz"], o:[["Bayerische Staatsoper","https://www.staatsoper.de"]],
 s:"Die Bayerische Staatsoper residiert im klassizistischen Nationaltheater von 1818. Davor sitzt König Max der Erste auf seinem Thron, und gleich hinter der Oper beginnt die Maximilianstraße.",
 t:"Restkarten und Stehplätze für die Oper gibt es oft günstig an der Tageskasse in der Maximilianstraße.",
 l:`## Auf dem Platz
Der Max-Joseph-Platz ist nach dem ersten bayerischen König benannt, der hier in Bronze auf seinem Thron sitzt. Er wurde 1806 König, als Napoleon Bayern zum Königreich machte.

## Das Nationaltheater
Der Tempel mit den acht Säulen und dem doppelten Giebel ist das Nationaltheater. Es wurde 1818 eröffnet, brannte schon 1823 ab und wurde sofort wieder aufgebaut. Im Krieg wurde es zerstört und erst 1963 wiedereröffnet. Hier wurden mehrere Opern von Richard Wagner uraufgeführt, darunter Tristan und Isolde und Die Meistersinger von Nürnberg, gefördert von König Ludwig dem Zweiten.

Heute spielt hier die Bayerische Staatsoper, eines der bekanntesten Opernhäuser der Welt. Mit über 2000 Plätzen gehört der Saal zu den größten Opernhäusern Deutschlands.

## Die Maximilianstraße
Östlich beginnt die Maximilianstraße, die König Max der Zweite ab 1852 bauen ließ, in einem eigenen Stil, den man Maximilianstil nennt, eine Mischung aus Gotik und Renaissance. Heute reihen sich hier Luxusgeschäfte. Am Ende der Straße siehst du über der Isar das Maximilianeum.`},
{id:17, q:"Königsplatz München", n:"Königsplatz", c:"kolonial", lat:48.14595, lon:11.56575, m:20, r:2, sc:1,
 wp:["de:Königsplatz (München)","de:Glyptothek"], o:[["muenchen.de: Königsplatz","https://www.muenchen.de/sehenswuerdigkeiten/koenigsplatz"]],
 s:"König Ludwig der Erste ließ hier ein Stück Athen nachbauen: Propyläen, Glyptothek mit antiken Skulpturen und Antikensammlung, angeordnet um eine große Wiese.",
 t:"Die Glyptothek hat ein schönes Café im Innenhof. Sonntags kosten viele staatliche Museen nur 1 €.",
 l:`## Auf der Wiese
Ludwig der Erste war von Griechenland begeistert. Er wollte München zu einem Isar-Athen machen. Hier, am Rand der damaligen Stadt, ließ er seinen Architekten Leo von Klenze einen Platz bauen, auf dem die drei klassischen Säulenordnungen der Antike vorkommen: dorisch, ionisch und korinthisch.

Im Norden steht die Glyptothek mit ionischen Säulen, das erste öffentliche Museum der Stadt, eröffnet 1830. Darin stehen antike Skulpturen, darunter der berühmte Barberinische Faun, ein schlafender Satyr. Gegenüber liegt die Antikensammlung mit korinthischen Säulen, voller griechischer Vasen und Schmuck.

## Die Propyläen
Im Westen steht das Stadttor, die Propyläen, mit dorischen Säulen, nach dem Vorbild des Eingangstors zur Akropolis. Die Reliefs zeigen den griechischen Unabhängigkeitskrieg. Ludwigs Sohn Otto wurde 1832 König von Griechenland, und dieses Tor feiert ihn.

## Ein dunkles Kapitel
Die Nationalsozialisten machten den Platz zu ihrem Aufmarschplatz und pflasterten die Wiese mit Granitplatten. Hier wurden 1933 auch Bücher verbrannt. An der Ostseite standen zwei Ehrentempel, deren Sockel man noch erahnen kann. Erst 1988 wurde der Platz wieder begrünt. Das NS-Dokumentationszentrum gleich nebenan erklärt diese Geschichte.`},
{id:18, q:"Alte Pinakothek München", n:"Alte Pinakothek", c:"museum", lat:48.14830, lon:11.56995, m:120, r:3,
 wp:["de:Alte Pinakothek"], o:[["Pinakotheken","https://www.pinakothek.de"],["muenchen.de: Alte Pinakothek","https://www.muenchen.de/sehenswuerdigkeiten/alte-pinakothek"]],
 s:"Eines der bedeutendsten Gemäldemuseen der Welt, eröffnet 1836: Dürer, Rubens, Raffael, Leonardo, Rembrandt. Allein Rubens hat hier einen eigenen riesigen Saal.",
 t:"Montags geschlossen. Sonntags Eintritt nur 1 €. Die Neue Pinakothek nebenan ist wegen Sanierung voraussichtlich noch Jahre zu.",
 l:`## Vor dem Gebäude
Die Alte Pinakothek wurde 1836 eröffnet, gebaut von Leo von Klenze im Auftrag von Ludwig dem Ersten. Sie war damals eines der größten Museen der Welt und Vorbild für viele andere. Schau dir die Südfassade an: Dort siehst du große Flächen aus hellem Backstein, die nicht zur alten Fassade passen. Das sind Bombenschäden aus dem Krieg, die der Architekt Hans Döllgast bewusst sichtbar ließ. Er flickte die Lücken mit schlichten Ziegeln statt sie zu verstecken.

## In den Sälen
Die Sammlung der Wittelsbacher umfasst Malerei vom Mittelalter bis zum Rokoko. Höhepunkte im Obergeschoss: Albrecht Dürers Selbstbildnis im Pelzrock von 1500, in dem er sich fast wie Christus darstellt, und seine Vier Apostel. Dann Leonardos Madonna mit der Nelke, eines der wenigen Leonardo-Gemälde in Deutschland, und mehrere Bilder von Raffael.

Im großen Rubenssaal hängt das Jüngste Gericht, das mit über sechs Metern Höhe so riesig ist, dass man das Museum um dieses Bild herum geplant hat. Dazu kommen Werke von Rembrandt, Tizian, El Greco, Murillo und Boucher.

Nimm dir lieber wenige Säle in Ruhe vor als alle im Laufschritt. Die Bänke in der Mitte sind ideal, um ein Bild länger anzuschauen.`},
{id:19, q:"Pinakothek der Moderne", n:"Pinakothek der Moderne", c:"museum", lat:48.14700, lon:11.57200, m:90, r:2,
 wp:["de:Pinakothek der Moderne"], o:[["Pinakotheken","https://www.pinakothek.de"]],
 s:"Vier Museen unter einem Dach: Kunst des 20. und 21. Jahrhunderts, Design, Architektur und Grafik. Schon die große Rotunde unter der Glaskuppel lohnt einen Blick.",
 t:"Montags geschlossen, sonntags 1 €. Die Rotunde im Eingang kannst du auch ohne Ticket betreten.",
 l:`Der helle Bau von Stephan Braunfels wurde 2002 eröffnet. Herzstück ist die Rotunde unter der großen Glaskuppel, von der aus du in alle vier Museen kommst. Licht fällt von oben herein, und der Raum wirkt wie ein moderner Dorfplatz.

Die Sammlung Moderne Kunst zeigt Werke von Picasso, Max Beckmann, Paul Klee, Kandinsky, Warhol, Joseph Beuys und vielen mehr. Beckmann ist mit einer der größten Sammlungen weltweit vertreten.

Im Untergeschoss liegt Die Neue Sammlung, eines der ältesten Designmuseen der Welt. Besonders beeindruckend ist die Designwand mit Autos und Motorrädern, die übereinander zu schweben scheinen. Dazu kommen Möbel, Computer und Alltagsgegenstände, die Designgeschichte geschrieben haben. Außerdem gibt es das Architekturmuseum der TU München und die Staatliche Graphische Sammlung mit wechselnden Ausstellungen.`},
{id:20, q:"Museum Brandhorst", n:"Museum Brandhorst", c:"museum", lat:48.14836, lon:11.57430, m:60, r:1, g:1,
 wp:["de:Museum Brandhorst"], o:[["Pinakotheken: Museum Brandhorst","https://www.museum-brandhorst.de"]],
 s:"Das Museum mit der bunten Fassade aus 36000 Keramikstäben in 23 Farben. Innen Gegenwartskunst, mit einem eigenen Saal für Cy Twombly und vielen Werken von Andy Warhol.",
 t:"Montags geschlossen, sonntags 1 €. Die Fassade aus der Nähe ansehen, sie wirkt bei jedem Schritt anders.",
 l:`Schon die Fassade ist ein Kunstwerk. Die Architekten Sauerbruch Hutton verkleideten das Gebäude mit rund 36000 senkrechten Keramikstäben in 23 Farben. Von weitem verschmelzen sie zu großen Farbflächen, aus der Nähe wirkt alles in Bewegung, wie ein abstraktes Gemälde.

Das Museum wurde 2009 eröffnet und zeigt die Sammlung von Udo und Anette Brandhorst, Erben aus der Henkel-Familie. Die Sammlung umfasst Kunst ab den 1960er Jahren: Andy Warhol, Damien Hirst, Joseph Beuys und Gerhard Richter.

Besonders ist der obere Saal für Cy Twombly. Hier hängt sein zwölfteiliger Zyklus zur Schlacht von Lepanto in einem Raum, der eigens dafür gestaltet wurde. Das Tageslicht fällt durch die Decke, und die großen Leinwände mit Schiffen, Rot und Gold wirken fast wie ein Meer.`},
{id:21, q:"Lenbachhaus München", n:"Lenbachhaus", c:"museum", lat:48.14690, lon:11.56390, m:75, r:2,
 wp:["de:Städtische Galerie im Lenbachhaus"], o:[["Lenbachhaus","https://www.lenbachhaus.de"]],
 s:"Die italienische Künstlervilla von Franz von Lenbach mit der weltweit größten Sammlung des Blauen Reiters: Kandinsky, Franz Marc, Gabriele Münter. Hinten ein schöner Garten.",
 t:"Montags geschlossen. Der Garten und das Café sind auch ohne Ticket zugänglich.",
 l:`## Die Villa
Franz von Lenbach war im späten 19. Jahrhundert der Malerfürst Münchens. Er porträtierte Bismarck, Kaiser, Päpste und reiche Bürger und wurde damit sehr wohlhabend. Ab 1887 ließ er sich diese Villa im Stil der italienischen Renaissance bauen, mit Garten und Brunnen, wie ein toskanischer Landsitz. Nach seinem Tod kaufte die Stadt das Haus und machte es zum Museum. Ein moderner Anbau von Norman Foster mit goldener Fassade kam 2013 dazu.

## Der Blaue Reiter
Weltberühmt ist das Lenbachhaus wegen einer einzigen Schenkung. 1957 übergab die Malerin Gabriele Münter dem Museum zu ihrem 80. Geburtstag hunderte Werke von sich und ihrem früheren Lebensgefährten Wassily Kandinsky. Sie hatte die Bilder im Zweiten Weltkrieg im Keller ihres Hauses in Murnau vor den Nationalsozialisten versteckt, die sie als entartete Kunst verfolgten.

So kam die größte Sammlung zum Blauen Reiter zusammen, der Künstlergruppe, die 1911 in München die Malerei revolutionierte. Hier siehst du Franz Marcs leuchtende Pferde, darunter das Blaue Pferd, Kandinskys Weg zur Abstraktion und Münters Bilder aus Murnau. In der Eingangshalle hängt über dir eine große Lichtinstallation von Olafur Eliasson.`},
{id:22, q:"NS-Dokumentationszentrum München", n:"NS-Dokumentationszentrum", c:"museum", lat:48.14520, lon:11.56750, m:90, r:2,
 wp:["de:NS-Dokumentationszentrum München"], o:[["NS-Dokumentationszentrum","https://www.nsdoku.de"]],
 s:"Der weiße Würfel steht dort, wo die Parteizentrale der NSDAP stand, das Braune Haus. Die Ausstellung erklärt, warum München die Hauptstadt der Bewegung wurde. Eintritt frei.",
 t:"Eintritt frei, montags geschlossen. Die Ausstellung ist eindrücklich, plane mindestens eine Stunde ein.",
 l:`Der schlichte weiße Würfel wurde 2015 eröffnet, genau 70 Jahre nach Kriegsende. Er steht auf dem Grundstück des sogenannten Braunen Hauses, der früheren Parteizentrale der NSDAP. Rund um den Königsplatz lagen damals viele Parteigebäude. Einige stehen noch, zum Beispiel der Führerbau, in dem 1938 das Münchner Abkommen unterzeichnet wurde. Heute ist darin eine Musikhochschule.

München nannte sich im Nationalsozialismus Hauptstadt der Bewegung. Hier wurde die Partei gegründet, hier fand 1923 der Hitlerputsch statt. Die Ausstellung auf vier Etagen erzählt chronologisch, wie das geschah, wer mitmachte, wer Opfer wurde und wer Widerstand leistete. Sie zeigt auch, wie schwer sich die Stadt nach 1945 mit der Erinnerung tat.

Achte auf die großen Fenster: Sie sind so gesetzt, dass du immer wieder auf die historischen Orte draußen blickst. Die Ausstellung verbindet also das, was du drinnen liest, mit dem, was du draußen siehst.`},
{id:23, q:"Deutsches Museum München", n:"Deutsches Museum", c:"museum", lat:48.12990, lon:11.58340, m:180, r:3,
 wp:["de:Deutsches Museum"], o:[["Deutsches Museum","https://www.deutsches-museum.de"],["muenchen.de: Deutsches Museum","https://www.muenchen.de/sehenswuerdigkeiten/museen/deutsches-museum-muenchen"]],
 s:"Eines der größten Technikmuseen der Welt auf einer Insel in der Isar: Flugzeuge, Schiffe, Bergwerk, Musikinstrumente und Experimente. Bis 2028 wird es modernisiert, darum ist nicht alles offen.",
 t:"Täglich 9–17 Uhr, Eintritt ca. 18 €. Vorher auf der Website schauen, welche Bereiche gerade offen sind.",
 l:`## Auf der Museumsinsel
Der Ingenieur Oskar von Miller gründete das Deutsche Museum 1903. Seine Idee: Technik und Naturwissenschaft nicht nur zeigen, sondern begreifbar machen. Besucher sollten Knöpfe drücken, Maschinen laufen sehen und selbst experimentieren. Das heutige Gebäude auf der Insel in der Isar wurde 1925 eröffnet. Der Turm trägt Instrumente, an denen du Uhrzeit, Luftdruck, Temperatur und Luftfeuchtigkeit ablesen kannst.

## In der Ausstellung
Seit einigen Jahren wird das Museum grundlegend modernisiert. Die erste Hälfte ist seit 2022 neu eröffnet, der Rest folgt bis etwa 2028. Darum sind manche Bereiche zeitweise geschlossen. Zu den Höhepunkten gehören die Chemie mit Experimentierfeld, die Musikinstrumente mit Vorführungen, die Raumfahrt, die Luftfahrt mit historischen Flugzeugen und die Elektronik mit dem Schrotttornado.

Fast jede Stunde gibt es kostenlose Vorführungen. Besonders spektakulär ist die Hochspannungsanlage, bei der Blitze durch die Halle zucken. Die genauen Zeiten stehen am Eingang.

Wer alles sehen will, braucht mehrere Tage. Such dir lieber zwei oder drei Bereiche aus, die dich interessieren. Zum Museum gehören auch das Verkehrszentrum auf der Theresienhöhe und die Flugwerft in Schleißheim.`},
{id:24, q:"Schloss Nymphenburg", n:"Schloss Nymphenburg", c:"kolonial", lat:48.15830, lon:11.50330, m:150, r:3, sc:1,
 wp:["de:Schloss Nymphenburg","de:Amalienburg"], o:[["Bayerische Schlösserverwaltung: Nymphenburg","https://www.schloss-nymphenburg.de"],["muenchen.de: Schloss Nymphenburg","https://www.muenchen.de/sehenswuerdigkeiten/schloss-nymphenburg"]],
 s:"Die prächtige Sommerresidenz der Wittelsbacher mit über 600 Metern Fassade, der Schönheitengalerie und einem riesigen Park mit kleinen Lustschlössern wie der Amalienburg.",
 t:"Mit der Tram 17 ab Hauptbahnhof. Der Park ist frei, die Parkburgen sind im Winter geschlossen.",
 l:`## Vor dem Schloss
Als der lang ersehnte Thronfolger Max Emanuel 1662 geboren wurde, schenkte Kurfürst Ferdinand Maria seiner Frau Henriette Adelaide von Savoyen dieses Gelände. Sie ließ eine kleine italienische Villa bauen, das heutige Mittelgebäude. Ihre Nachfolger erweiterten das Schloss immer mehr, bis die Fassade über 600 Meter lang war. Vor dir liegt der lange Kanal, auf dem im Winter oft Eisstockschützen spielen und im Sommer Schwäne ziehen.

## Im Schloss
Im Steinernen Saal mit seinen Deckenfresken von Johann Baptist Zimmermann gaben die Kurfürsten ihre Feste. Berühmt ist die Schönheitengalerie, die König Ludwig der Erste anlegen ließ: 36 Porträts schöner Frauen aus allen Ständen, darunter die Tänzerin Lola Montez, die Ludwig am Ende den Thron kostete, und die Schuhmacherstochter Helene Sedlmayr. Im Südflügel wurde 1845 König Ludwig der Zweite geboren, sein Geburtszimmer kann man sehen.

## Im Park
Der riesige Park mit Kanälen, Wiesen und Wald ist frei zugänglich. Darin verstecken sich kleine Schlösser. Die Amalienburg ist ein Jagdschlösschen von François Cuvilliés und eines der schönsten Werke des Rokoko. Im runden Spiegelsaal schimmert alles in Silber und Hellblau. Dazu kommen die Badenburg mit einem frühen beheizten Hallenbad und die Pagodenburg mit chinesischen Motiven. Gleich nördlich liegt der Botanische Garten.`},
{id:25, q:"Olympiaberg München", n:"Olympiapark", c:"aussicht", lat:48.16950, lon:11.55180, m:90, r:3, sc:1,
 wp:["de:Olympiapark München","de:Olympiaturm"], o:[["Olympiapark München","https://www.olympiapark.de"],["muenchen.de: Olympiaturm","https://www.muenchen.de/sehenswuerdigkeiten/olympiaturm"]],
 s:"Der Park der Sommerspiele 1972 mit dem berühmten Zeltdach. Vom Olympiaberg, aus Trümmerschutt aufgeschüttet, hast du einen weiten Blick über die Stadt bis zu den Alpen.",
 t:"U3 bis Olympiazentrum. Der Olympiaturm ist bis 2027 wegen Sanierung geschlossen, der Olympiaberg ist frei und immer offen.",
 l:`## Im Park
1972 fanden in München die Olympischen Sommerspiele statt, die ersten in Deutschland seit 1936. Sie sollten heiter und offen sein, das Gegenteil der Spiele unter Hitler. Darum entwarfen die Architekten Günter Behnisch und Frei Otto keinen Monumentalbau, sondern eine Landschaft mit Hügeln, einem See und einem leichten, durchsichtigen Zeltdach aus Acrylglas, das über Stadion, Halle und Schwimmhalle schwebt.

Der fröhliche Plan endete tragisch. Am 5. September 1972 überfielen palästinensische Terroristen die israelische Mannschaft im Olympischen Dorf. Elf Sportler und ein Polizist starben. Am Hügel nördlich des Stadions erinnert ein Erinnerungsort an die Opfer.

## Auf dem Olympiaberg
Der Berg, auf dem du stehst, ist fast 60 Meter hoch und besteht aus dem Trümmerschutt der im Krieg zerbombten Stadt. Von oben siehst du das Zeltdach, das Stadion, den Olympiaturm und das BMW-Hochhaus. Im Süden liegt die Innenstadt mit den Frauentürmen, und bei Föhn steht dahinter die Alpenkette.

Der Olympiaturm ist 291 Meter hoch, aber bis voraussichtlich 2027 wegen Sanierung geschlossen. Im Sommer gibt es im Park Konzerte am See, im Winter rodeln Kinder den Berg hinunter.`},
{id:26, q:"BMW Welt München", n:"BMW Welt und BMW Museum", c:"museum", lat:48.17722, lon:11.55638, m:90, r:2,
 wp:["de:BMW Welt","de:BMW Museum"], o:[["BMW Welt","https://www.bmw-welt.com"]],
 s:"Die geschwungene BMW Welt mit ihrem Doppelkegel ist frei zugänglich. Gegenüber steht das schüsselförmige BMW Museum, daneben das Hochhaus in Form von vier Zylindern.",
 t:"BMW Welt kostenlos, das Museum kostet Eintritt und ist montags meist zu.",
 l:`## Die BMW Welt
Das Gebäude mit dem wolkenartigen Dach und dem gläsernen Doppelkegel wurde 2007 eröffnet, entworfen vom Wiener Büro Coop Himmelb(l)au. Hier holen Kunden ihre neuen Autos ab, fast wie bei einer Zeremonie: Das Auto dreht sich auf einer Bühne, dann fährt der neue Besitzer eine Rampe hinunter. Für Besucher ist die BMW Welt frei, du kannst dich in die neuesten Modelle setzen und Motorräder ansehen.

## Das Hochhaus und das Museum
Gegenüber steht die Konzernzentrale, der BMW-Vierzylinder von 1973. Die vier runden Türme hängen an einem Mittelkern und sollen an die Zylinder eines Motors erinnern. Davor liegt das BMW Museum, eine flache silberne Schale. Darin zeigt BMW über 100 Jahre Firmengeschichte, die mit Flugzeugmotoren begann, daher das weiß-blaue Logo, das oft als Propeller gedeutet wird. Du siehst Motorräder, legendäre Sportwagen, die Isetta und Rennwagen. Über eine Brücke kommst du direkt in den Olympiapark.`},
{id:27, q:"Gärtnerplatz München", n:"Gärtnerplatz und Glockenbachviertel", c:"viertel", lat:48.13150, lon:11.57570, m:45, r:2, sc:1, g:1,
 wp:["de:Gärtnerplatz","de:Glockenbachviertel"], o:[["muenchen.de: Glockenbachviertel","https://www.muenchen.de/stadtteile/glockenbachviertel"]],
 s:"Münchens lebendigstes Viertel: ein runder Platz mit Blumenbeet und Theater, rundherum Cafés, kleine Läden, Bars und der Mühlbach. Abends sitzen hier alle auf den Stufen.",
 t:"An Sommerabenden wird der Platz zum Wohnzimmer. Die Bars in der Klenze- und Hans-Sachs-Straße sind ein guter Abschluss.",
 l:`## Am Gärtnerplatz
Der Gärtnerplatz ist ein runder Sternplatz, von dem sechs Straßen abgehen. Er entstand ab 1860 und ist nach dem Architekten Friedrich von Gärtner benannt. Im Süden steht das Staatstheater am Gärtnerplatz, ein Haus für Operette, Musical und Oper. In der Mitte blüht von Frühling bis Herbst ein großes Blumenbeet. An warmen Abenden sitzen hier Hunderte auf der Wiese und den Stufen, mit einem Getränk aus dem Späti.

## Im Glockenbachviertel
Südwestlich schließt das Glockenbachviertel an. Benannt ist es nach einer Glockengießerei, die hier einst stand, und nach den Stadtbächen, die früher offen durch die Straßen flossen und Mühlen und Gerbereien antrieben. Lange war es ein Viertel der Handwerker und kleinen Leute. Ab den 1970er Jahren wurde es zum Zentrum der schwulen Szene in München, Freddie Mercury lebte und feierte hier in den 1980er Jahren.

Heute findest du hier unabhängige Läden, Cafés, kleine Restaurants und viele Bars. Schlendere durch die Reichenbachstraße, die Klenzestraße und die Hans-Sachs-Straße. Am Westermühlbach kannst du den Bach noch sehen, der sonst meist unter der Erde verläuft.`},
{id:28, q:"Wiener Platz München", n:"Haidhausen: Wiener Platz und Kriechbaumhof", c:"viertel", lat:48.13436, lon:11.59607, m:40, r:1, g:1,
 wp:["de:Wiener Platz (München)","de:Haidhausen"], o:[["muenchen.de: Wiener Platz","https://www.muenchen.de/sehenswuerdigkeiten/top-sehenswuerdigkeiten/wiener-platz"]],
 s:"Das Herz von Haidhausen mit Maibaum, Marktständen und dem Hofbräukeller. In den Gassen dahinter stehen noch kleine Herbergshäuser aus dem 19. Jahrhundert.",
 t:"Die Marktstände am Wiener Platz werden bis 2027 saniert. Der Kriechbaumhof liegt in der Preysingstraße 71, ein paar Gehminuten entfernt.",
 l:`Haidhausen liegt am rechten, also östlichen Hochufer der Isar und war lange ein Dorf vor der Stadt. Hier wohnten Tagelöhner, Ziegelarbeiter und Handwerker, die in der Stadt arbeiteten, sich dort aber keine Wohnung leisten konnten. 1854 wurde Haidhausen eingemeindet.

Am Wiener Platz steht ein Maibaum, darunter kleine Marktstände, die seit über hundert Jahren hier sind und gerade behutsam erneuert werden. Gegenüber liegt der Hofbräukeller mit Biergarten unter Kastanien, ein guter Ort für eine Pause.

Geh ein paar Minuten nach Süden in die Preysingstraße. Dort steht der Kriechbaumhof, eines der letzten Herbergshäuser. Das sind kleine, meist hölzerne Häuser, in denen sich mehrere arme Familien je ein Zimmer oder eine Etage teilten. Er wurde in den 1970er Jahren abgebaut, eingelagert und später an anderer Stelle wieder aufgebaut. Heute nutzt ihn der Alpenverein.

Haidhausen hat sich viel von seiner dörflichen Stimmung bewahrt. In den Seitenstraßen rund um die Pariser Straße, im sogenannten Franzosenviertel, findest du schöne Gründerzeithäuser, kleine Kneipen und Cafés. Die Straßen hier sind nach Orten französischer Schlachten von 1870 benannt.`},
{id:29, q:"Müller'sches Volksbad München", n:"Müllersches Volksbad", c:"kolonial", lat:48.13226, lon:11.58843, m:20, r:1, g:1,
 wp:["de:Müller'sches Volksbad"], o:[["Stadtwerke München: Müller'sches Volksbad","https://www.swm.de/baeder/mueller-sches-volksbad"]],
 s:"Eines der schönsten Jugendstil-Hallenbäder Europas, eröffnet 1901 direkt an der Isar. Unter Kuppeln und Stuck kannst du bis heute schwimmen oder in die römisch-irische Sauna gehen.",
 t:"Zum Schwimmen einige Euro Eintritt, Badesachen mitbringen. Von außen sieht man es gut von der Ludwigsbrücke.",
 l:`Der Ingenieur Karl Müller stiftete der Stadt dieses Bad, damit auch Menschen ohne eigenes Badezimmer sich waschen und schwimmen konnten. Damals hatten nur wenige Wohnungen Bad oder Dusche. Es wurde 1901 eröffnet und war damals das größte und teuerste Hallenbad der Welt.

Von außen wirkt das Gebäude mit seinem Turm und den geschwungenen Dächern fast wie eine Kirche oder ein Palast. Innen ist es noch prächtiger. Die große Männerschwimmhalle hat ein Tonnengewölbe wie eine Kirche, mit Stuck, Wasserspeiern und Jugendstilmalerei. Die kleinere Halle war früher den Frauen vorbehalten. Heute schwimmen alle gemeinsam.

Besonders schön ist das römisch-irische Schwitzbad mit Dampfbad, Warmluftraum und kleinen Becken, so wie es um 1900 Mode war. Wenn du Zeit hast, nimm Badesachen mit, ein Bad hier ist eine Zeitreise. Gleich daneben führt eine Brücke zur Museumsinsel mit dem Deutschen Museum.`},
{id:30, q:"Maximilianeum München", n:"Maximilianeum und Isarufer", c:"aussicht", lat:48.13639, lon:11.59417, m:20, r:2, sc:1,
 wp:["de:Maximilianeum","de:Praterinsel"], o:[["Bayerischer Landtag","https://www.bayern.landtag.de"]],
 s:"Der Prachtbau hoch über der Isar ist seit 1949 Sitz des Bayerischen Landtags. Von der Maximiliansbrücke und den Isarauen darunter siehst du ihn am schönsten, besonders abends.",
 t:"Am Abend leuchtet die Fassade golden. Ein schöner Spaziergang führt am Isarufer entlang zur Praterinsel.",
 l:`Der Bau thront am Ende der Maximilianstraße auf dem Hochufer der Isar. König Max der Zweite ließ ihn ab 1857 errichten, als krönenden Abschluss seiner neuen Prachtstraße. Fertig wurde er 1874, da war der König schon tot. Die Fassade mit ihren Bögen und den goldenen Mosaiken leuchtet besonders im Abendlicht.

Das Maximilianeum war ursprünglich für eine Stiftung gedacht, die bis heute existiert. Sie fördert besonders begabte Schülerinnen und Schüler aus Bayern, die hier kostenlos wohnen, während sie studieren. Seit 1949 sitzt hier auch der Bayerische Landtag, das Parlament des Freistaats.

Der schönste Blick ist von der Maximiliansbrücke oder vom Isarufer unterhalb. Davor liegt die Praterinsel, eine kleine Insel mit Kulturzentrum. Hier im Isarbett siehst du, wie grün München direkt neben dem Zentrum ist.`},
{id:31, q:"Friedensengel München", n:"Friedensengel", c:"aussicht", lat:48.14134, lon:11.59699, m:15, r:1, g:1, sc:1,
 wp:["de:Friedensengel (München)"], o:[["muenchen.de: Friedensengel","https://www.muenchen.de/sehenswuerdigkeiten/friedensengel"]],
 s:"Ein goldener Engel auf einer hohen Säule über dem Isarhang, errichtet zum 25. Jahrestag des Friedens nach dem Krieg von 1870/71. Von der Terrasse blickst du die Prinzregentenstraße entlang.",
 t:"Im Sommer sitzen die Leute abends auf den Stufen. Dahinter beginnen die Maximiliansanlagen, ein schöner Park am Hang.",
 l:`Der Friedensengel steht über den Maximiliansanlagen am Isarhang. Er wurde 1896 bis 1899 errichtet, zum 25. Jahrestag des Friedens von Frankfurt, mit dem der Deutsch-Französische Krieg von 1870 und 1871 endete. Die vergoldete Figur ist sechs Meter hoch und einer griechischen Siegesgöttin aus Olympia nachempfunden.

Unter der Säule liegt eine Terrasse mit Mosaiken, die Krieg und Frieden darstellen, und Porträts der deutschen Herrscher dieser Zeit. Von hier blickst du über die Luitpoldbrücke und die lange Prinzregentenstraße bis zum Haus der Kunst.

Viele Münchner kommen an Sommerabenden hierher, setzen sich auf die Stufen und Brüstungen und schauen in den Sonnenuntergang. Gleich darunter laden die Wiesen an der Isar zum Spaziergang ein.`},
{id:32, q:"Alter Südfriedhof München", n:"Alter Südfriedhof", c:"spaziergang", lat:48.12750, lon:11.56500, m:40, r:1, g:1,
 wp:["de:Alter Südfriedhof"], o:[["muenchen.de: Alter Südfriedhof","https://www.muenchen.de/sehenswuerdigkeiten/alter-suedfriedhof"]],
 s:"Ein verwunschener, stiller Friedhof mit alten Bäumen und verwitterten Grabmälern. Hier liegen viele berühmte Münchner wie Spitzweg, Klenze und Fraunhofer. Seit 1944 finden keine Bestattungen mehr statt.",
 t:"Eintritt frei, tagsüber offen. Bitte ruhig verhalten, es bleibt ein Friedhof.",
 l:`Der Alte Südfriedhof entstand 1563 als Pestfriedhof weit vor den Toren der Stadt. Später wurde er der zentrale Friedhof Münchens, und fast alle wichtigen Persönlichkeiten des 19. Jahrhunderts wurden hier beerdigt. 1944 fand die letzte Bestattung statt, seitdem ist er ein Park und ein Denkmal.

Zwischen hohen Bäumen stehen Grabmäler aus Marmor, Eisen und Bronze, viele davon verwittert, mit Moos bewachsen oder im Krieg beschädigt. Die Stimmung ist fast romantisch. Hier ruhen der Maler Carl Spitzweg, der Architekt Leo von Klenze, der Physiker Joseph von Fraunhofer und der Chemiker Justus von Liebig.

Der Friedhof ist in einen alten Teil und einen neuen Teil mit Arkaden gegliedert, entworfen von Friedrich von Gärtner. Wenn du eine Weile über die Wege gehst, hörst du nur noch Vögel, obwohl der Sendlinger Tor nur wenige Minuten entfernt ist.`},
{id:33, q:"Siegestor München", n:"Siegestor und Ludwigstraße", c:"kolonial", lat:48.15250, lon:11.58200, m:20, r:2,
 wp:["de:Siegestor","de:Ludwigstraße (München)"], o:[["muenchen.de: Siegestor","https://www.muenchen.de/sehenswuerdigkeiten/siegestor"]],
 s:"Der Triumphbogen am Ende der Ludwigstraße, gekrönt von der Bavaria mit vier Löwen. Auf der Rückseite die Inschrift: Dem Sieg geweiht, vom Krieg zerstört, zum Frieden mahnend.",
 t:"Von hier sind es nur ein paar Schritte in die Leopoldstraße und nach Schwabing.",
 l:`König Ludwig der Erste ließ das Siegestor 1843 bis 1852 nach dem Vorbild des Konstantinsbogens in Rom bauen. Es sollte das bayerische Heer ehren und den Abschluss der Ludwigstraße bilden. Oben steht die Bavaria in einem Wagen, gezogen von vier Löwen.

Im Krieg wurde das Tor schwer beschädigt. Man baute es nur teilweise wieder auf und ließ die Rückseite bewusst schlicht. Dort steht seit 1958 der Satz: Dem Sieg geweiht, vom Krieg zerstört, zum Frieden mahnend. Damit ist das Siegestor ein Mahnmal geworden.

Die Ludwigstraße vom Odeonsplatz bis hierher ist einen Kilometer lang und schnurgerade. Links und rechts stehen die Bayerische Staatsbibliothek, die Ludwigskirche und die Universität. Nördlich des Tors wird die Straße zur Leopoldstraße, und du bist in Schwabing, dem früheren Künstlerviertel.`},
{id:34, q:"DenkStätte Weiße Rose", n:"Universität und DenkStätte Weiße Rose", c:"museum", lat:48.15094, lon:11.57984, m:30, r:1, g:1,
 wp:["de:Ludwig-Maximilians-Universität München","de:Weiße Rose"], o:[["Weiße Rose Stiftung","https://www.weisse-rose-stiftung.de"]],
 s:"Im Lichthof der Universität warfen Sophie und Hans Scholl 1943 Flugblätter gegen Hitler. Die kleine Ausstellung erinnert an die Widerstandsgruppe Weiße Rose. Eintritt frei.",
 t:"Achte vor dem Haupteingang auf die Flugblätter aus Bronze im Pflaster.",
 l:`## Vor dem Hauptgebäude
Schau auf den Boden vor dem Eingang. Dort liegen Flugblätter aus Bronze im Pflaster, als wären sie gerade jemandem aus der Hand gefallen. Sie erinnern an die Weiße Rose, eine kleine Gruppe von Studierenden und einem Professor, die 1942 und 1943 Flugblätter gegen das NS-Regime verfassten und verteilten.

## Im Lichthof
Geh durch das Portal in den großen Lichthof. Am 18. Februar 1943 legten Hans und Sophie Scholl hier Stapel des sechsten Flugblatts aus. Den Rest warf Sophie von der oberen Galerie in den Hof. Ein Hausmeister sah sie und hielt sie fest. Vier Tage später wurden die Geschwister und Christoph Probst zum Tode verurteilt und am selben Tag hingerichtet. Später folgten weitere Mitglieder der Gruppe.

In einem Raum neben dem Lichthof erklärt die kleine DenkStätte Weiße Rose, wer die jungen Leute waren, was sie schrieben und was mit ihnen geschah. Der Platz vor der Universität heißt heute Geschwister-Scholl-Platz.`},
{id:35, q:"Bavaria Statue München", n:"Ruhmeshalle und Bavaria", c:"aussicht", lat:48.13040, lon:11.54620, m:30, r:2,
 wp:["de:Bavaria (Statue)","de:Ruhmeshalle (München)","de:Theresienwiese"], o:[["muenchen.de: Ruhmeshalle mit Bavaria","https://www.muenchen.de/sehenswuerdigkeiten/ruhmeshalle-mit-bavaria"],["Bayerische Schlösserverwaltung: Bavaria","https://www.schloesser.bayern.de/deutsch/schloss/objekte/mu_ruhm.htm"]],
 s:"Die 18 Meter hohe Bronzefrau wacht über die Theresienwiese, wo das Oktoberfest stattfindet. Im Inneren kannst du bis in ihren Kopf steigen und durch die Augen schauen.",
 t:"Das Innere ist nur von April bis Mitte Oktober offen und kostet wenige Euro. Die Wiese davor ist frei zugänglich.",
 l:`Die Bavaria ist die Verkörperung Bayerns, eine Frau mit Löwe, Schwert und Eichenkranz. Ludwig von Schwanthaler entwarf sie, gegossen wurde sie von Ferdinand von Miller in den 1840er Jahren. Mit rund 18 Metern war sie damals die größte Bronzefigur seit der Antike. Weil sie so groß ist, goss man sie in Teilen und setzte sie hier zusammen. 1850 wurde sie enthüllt.

Hinter ihr steht die Ruhmeshalle von Leo von Klenze, eine offene Säulenhalle mit Büsten berühmter Bayern, vom Maler bis zum Erfinder.

Das Besondere: Die Bavaria ist innen hohl. Über eine enge Wendeltreppe mit über 60 Stufen kommst du bis in ihren Kopf. Durch kleine Öffnungen in den Augen blickst du auf die Theresienwiese und die Stadt. Oben kann es im Sommer sehr warm werden.

Die Theresienwiese vor dir ist benannt nach Prinzessin Therese, die 1810 hier den späteren König Ludwig den Ersten heiratete. Zu ihrer Hochzeit gab es ein Pferderennen, und daraus wurde das Oktoberfest. Außerhalb der Wiesn ist die Wiese eine riesige, leere Fläche.`},
{id:36, q:"Ohel Jakob Synagoge München", n:"Jüdisches Zentrum am Jakobsplatz", c:"museum", lat:48.13470, lon:11.57230, m:45, r:2,
 wp:["de:Jüdisches Zentrum München","de:Jüdisches Museum München"], o:[["Jüdisches Museum München","https://www.juedisches-museum-muenchen.de"]],
 s:"Die neue Hauptsynagoge Ohel Jakob von 2006 mit dem Steinsockel und dem gläsernen Würfel darüber, dazu das Jüdische Museum. Ein moderner Ort jüdischen Lebens mitten in der Altstadt.",
 t:"Das Museum ist montags geschlossen. Synagogenführungen nur nach Anmeldung bei der Gemeinde.",
 l:`Am Sankt-Jakobs-Platz steht seit 2006 wieder eine Hauptsynagoge mitten in München. Die alte Hauptsynagoge war schon im Juni 1938 auf Befehl Hitlers abgerissen worden, noch vor den Novemberpogromen. Mit dem Neubau ist das jüdische Leben sichtbar in die Stadtmitte zurückgekehrt.

Die Synagoge Ohel Jakob, das Zelt Jakobs, hat einen schweren Sockel aus hellem Stein, der an die Klagemauer in Jerusalem erinnert. Darüber sitzt ein Würfel aus Glas und einem Bronzenetz, wie ein Zelt. Das verbindet zwei Bilder: den festen Tempel und das Zelt der Wanderung durch die Wüste.

Daneben liegt das Gemeindezentrum mit Schule und koscherem Restaurant, und gegenüber das Jüdische Museum. Es zeigt auf drei Etagen jüdische Geschichte und Gegenwart in München, oft mit überraschenden Wechselausstellungen. Ein unterirdischer Gang der Erinnerung verbindet Synagoge und Gemeindezentrum und nennt die Namen der ermordeten Münchner Jüdinnen und Juden.`},
{id:37, q:"Fünf Höfe München", n:"Fünf Höfe", c:"streetart", lat:48.14010, lon:11.57530, m:20, r:1, g:1,
 wp:["de:Fünf Höfe"], o:[["Fünf Höfe","https://www.fuenfhoefe.de"]],
 s:"Eine Passage durch fünf Innenhöfe zwischen Theatiner- und Kardinal-Faulhaber-Straße, mit Hängegarten, Kunsthalle und moderner Architektur von Herzog & de Meuron.",
 t:"Die Kunsthalle zeigt wechselnde große Ausstellungen. Bei Regen ein angenehmer Weg durch die Altstadt.",
 l:`Hinter den Fassaden zwischen Theatinerstraße und Kardinal-Faulhaber-Straße verbirgt sich ein Labyrinth aus fünf Höfen, das um 2001 entstand. Das Schweizer Büro Herzog und de Meuron, bekannt für die Allianz Arena und die Elbphilharmonie, hat die Höfe gestaltet.

Jeder Hof hat seinen eigenen Charakter. In einem Hof hängen Pflanzen von der Decke wie ein schwebender Garten. Im Salvatorhof wachsen Kletterpflanzen an den Wänden. Im Portiahof schaust du auf das frühere Stadtpalais der Gräfin Portia. Dazwischen liegen Geschäfte, Cafés und die Kunsthalle München, in der große Wechselausstellungen gezeigt werden.

Die Fünf Höfe sind ein guter Weg zwischen Marienplatz und Odeonsplatz, ruhiger als die Theatinerstraße.`},
{id:38, q:"Paläontologisches Museum München", n:"Paläontologisches Museum", c:"museum", lat:48.14754, lon:11.56358, m:45, r:1, g:1,
 wp:["de:Paläontologisches Museum München"], o:[["muenchen.de: Paläontologisches Museum","https://www.muenchen.de/sehenswuerdigkeiten/museen/palaeontologisches-museum"]],
 s:"Ein kleines Museum mit großem Lichthof voller Saurierskelette, Mammut und einem echten Urvogel Archaeopteryx. Eintritt frei, kaum bekannt bei Touristen.",
 t:"Nur werktags geöffnet, am Wochenende meist zu. Eintritt frei.",
 l:`Hinter einer schlichten Fassade in der Richard-Wagner-Straße verbirgt sich ein Lichthof aus dem frühen 20. Jahrhundert, voller Skelette aus der Urzeit. Das Museum gehört zur Bayerischen Staatssammlung für Paläontologie und Geologie.

Im Lichthof stehen Skelette von Urelefanten, eines Riesenhirschs und einer Säbelzahnkatze. In den Vitrinen findest du Ammoniten, versteinerte Fische und Pflanzen. Das wertvollste Stück ist ein Exemplar des Urvogels Archaeopteryx aus dem Altmühltal, ein Tier, das halb Dinosaurier und halb Vogel ist. Davon gibt es weltweit nur eine Handvoll.

Auf den Galerien erzählt das Museum die Geschichte des Lebens auf der Erde. Eine traurige Geschichte gehört auch dazu: Die ersten Funde des Dinosauriers Spinosaurus lagen hier und verbrannten 1944 bei einem Bombenangriff. Der Eintritt ist frei, und meist ist es hier angenehm leer.`},
{id:39, q:"Flaucher München", n:"Isar am Flaucher", c:"spaziergang", lat:48.10937, lon:11.55897, m:60, r:1, g:1, sc:1,
 wp:["de:Flaucher"], o:[["muenchen.de: Isar","https://www.muenchen.de/freizeit/isar"]],
 s:"Die renaturierte Isar mit Kiesbänken, Stegen und Auwald. Im Sommer grillen und baden hier die Münchner, im Biergarten Zum Flaucher gibt es eine Brotzeit unter Bäumen.",
 t:"U3 bis Brudermühlstraße, dann zehn Minuten zu Fuß. Baden nur bei ruhigem Wasser, die Strömung kann stark sein.",
 l:`Lange war die Isar in München ein gerader, betonierter Kanal. Zwischen 2000 und 2011 hat die Stadt sie auf acht Kilometern wieder in einen naturnahen Fluss verwandelt. Seitdem gibt es breite Kiesbänke, flache Ufer und kleine Inseln, und die Isar ist zum Lieblingsort vieler Münchner geworden.

Am Flaucher ist das am schönsten zu erleben. Über lange Holzstege, die Flauchersteg heißen, kommst du von einem Ufer zum anderen, mitten durch die Auen. Im Sommer liegen hier Familien, Studierende und Hunde auf den Kiesbänken, man grillt, liest und kühlt die Füße im kalten Gebirgswasser.

Im Wald liegt der Biergarten Zum Flaucher, ein uriger Ort unter alten Kastanien. Von hier kannst du an der Isar entlang flussabwärts zurück in die Stadt spazieren, über die Wittelsbacherbrücke bis zum Deutschen Museum.`},
{id:40, q:"Bayerisches Nationalmuseum", n:"Bayerisches Nationalmuseum", c:"museum", lat:48.14320, lon:11.59100, m:90, r:1, g:1,
 wp:["de:Bayerisches Nationalmuseum"], o:[["Bayerisches Nationalmuseum","https://www.bayerisches-nationalmuseum.de"]],
 s:"Eines der großen Kunst- und Kulturgeschichtsmuseen Europas: Riemenschneider-Figuren, Waffen, Elfenbein und die weltgrößte Sammlung von Weihnachtskrippen.",
 t:"Montags geschlossen, sonntags 1 €. Die Krippensammlung im Untergeschoss ist besonders im Advent schön.",
 l:`König Max der Zweite gründete das Museum 1855, um die Kunst und Geschichte Bayerns zu bewahren. Das heutige Gebäude an der Prinzregentenstraße wurde 1900 eröffnet. Gabriel von Seidl gestaltete es so, dass jeder Flügel im Stil der Epoche gebaut ist, deren Kunst er zeigt, romanisch, gotisch, Renaissance und Barock.

Im Inneren erwarten dich mittelalterliche Holzfiguren von Tilman Riemenschneider, Elfenbeinschnitzereien, Rüstungen, Porzellan aus Nymphenburg und ganze Raumausstattungen.

Weltberühmt ist die Krippensammlung im Untergeschoss. Hunderte Weihnachtskrippen aus Bayern, Tirol, Neapel und Sizilien zeigen die Geburt Christi mit Hunderten Figuren, Tieren und ganzen Dörfern. Die neapolitanischen Krippen sind voller Händler, Musikanten und Alltagsszenen. Es ist eines der Lieblingsziele der Münchner im Advent.`},
{id:41, q:"Villa Stuck München", n:"Villa Stuck", c:"museum", lat:48.14049, lon:11.59966, m:45, r:1, g:1,
 wp:["de:Villa Stuck"], o:[["Museum Villa Stuck","https://www.villastuck.de"],["muenchen.de: Wiedereröffnung Villa Stuck","https://www.muenchen.de/aktuell/museen/villa-stuck-feiert-am-14-mai-wiedereroeffnung"]],
 s:"Das Künstlerhaus des Malerfürsten Franz von Stuck von 1898, ein Gesamtkunstwerk mit dunklen, goldenen Räumen, eigenem Atelier und Garten. Nach Sanierung wieder offen.",
 t:"Montags geschlossen. Die Künstlerwohnung und das Atelier im ersten Stock unbedingt ansehen.",
 l:`Franz von Stuck war um 1900 einer der berühmtesten Künstler Münchens. Er war Maler, Bildhauer und Architekt in einer Person. 1897 bis 1898 baute er sich diese Villa am Isarhang, und er entwarf alles selbst: das Haus, die Möbel, die Wandmalereien, sogar die Türgriffe.

Von außen wirkt die Villa wie ein antiker Tempel. Drinnen ist es dunkel und geheimnisvoll, mit Wänden in tiefem Rot, Schwarz und Gold, mit Mosaiken und Bronzefiguren. Im Musiksalon empfing Stuck seine Gäste, darunter Künstler und Adelige. Im Atelier entstanden seine berühmten Gemälde wie Die Sünde, eine Frau mit einer Schlange.

Nach mehrjähriger Sanierung ist das Haus wieder offen. Es zeigt die historischen Räume und Wechselausstellungen zu Kunst und Design. Hinter dem Haus liegt ein kleiner Garten.`},
{id:42, q:"Augustiner-Keller München", n:"Augustiner-Keller", c:"essen", lat:48.14350, lon:11.55157, m:60, r:2, g:1, fk:["lokal"],
 wp:["de:Augustiner-Keller"], o:[["Augustiner-Keller","https://www.augustinerkeller.de"]],
 s:"Einer der ältesten und schönsten Biergärten der Stadt, unter 100 Kastanien, nahe dem Hauptbahnhof. Das Bier kommt aus Holzfässern, den Hirschen.",
 t:"Biergarten bei schönem Wetter, das Wirtshaus ganzjährig. Im Selbstbedienungsbereich darfst du deine Brotzeit mitbringen.",
 l:`Der Augustiner-Keller liegt an der Arnulfstraße, nur wenige Minuten vom Hauptbahnhof. Früher lagerten die Brauereien ihr Bier in tiefen Kellern außerhalb der Stadt. Damit es kühl blieb, pflanzten sie Kastanien über die Keller, deren dichte Blätter Schatten spendeten. Bald schenkten die Brauer das Bier gleich vor Ort aus, und die Biergärten waren geboren. Diesen Keller gibt es seit dem 19. Jahrhundert.

Heute stehen hier rund hundert Kastanien und Tische für Tausende Gäste. Augustiner ist die älteste noch bestehende Brauerei Münchens, gegründet 1328 von Augustinermönchen. Das Helle aus dem Holzfass, dem sogenannten Hirschen, gilt bei vielen Münchnern als das beste der Stadt.

Hol dir am Ausschank eine Maß und dazu eine Brezn, Radi oder ein Hendl. Wenn es zu kalt ist, geh ins Wirtshaus oder hinunter in die alten Gewölbe.`},
{id:43, q:"Elisabethmarkt München", n:"Schwabing und Elisabethmarkt", c:"viertel", lat:48.15677, lon:11.57436, m:40, r:1, g:1, fk:["street","lokal"],
 wp:["de:Elisabethmarkt","de:Schwabing"], o:[["muenchen.de: Elisabethmarkt","https://www.muenchen.de/maerkte/elisabethmarkt"]],
 s:"Schwabing war um 1900 das Künstlerviertel Münchens. Am kleinen Elisabethmarkt kaufen die Einheimischen ein, rundherum stehen schöne Jugendstilhäuser.",
 t:"Markt Mo bis Sa. In der Ainmillerstraße und Franz-Joseph-Straße findest du prächtige Jugendstil-Fassaden.",
 l:`Um 1900 war Schwabing der Treffpunkt der Bohème. Hier lebten und arbeiteten Kandinsky und Paul Klee, Thomas Mann schrieb hier, und in den Kneipen trafen sich Dichter, Maler und Revolutionäre. Die Künstler nannten es Wahnmoching. Bis heute ist Schwabing ein beliebtes Wohnviertel mit vielen Altbauten.

Der Elisabethmarkt ist einer der kleinen Viktualienmärkte der Stadtteile. Hier kaufen die Schwabinger Obst, Käse und Brot, und an einigen Ständen gibt es eine kleine Brotzeit. Es geht deutlich ruhiger zu als am Viktualienmarkt.

Rund um den Markt lohnt ein Spaziergang durch die Seitenstraßen. In der Ainmillerstraße stehen einige der schönsten Jugendstilhäuser Münchens mit geschwungenen Fassaden, Blumenornamenten und Frauenköpfen. Kandinsky wohnte im Haus Nummer 36. Nicht weit ist auch die Leopoldstraße mit ihren Cafés.`},
{id:44, q:"Dallmayr München Dienerstraße", n:"Dallmayr", c:"essen", lat:48.13832, lon:11.57731, m:20, r:1, fk:["cafe","sweet","fein"],
 wp:["de:Alois Dallmayr"], o:[["Dallmayr","https://www.dallmayr.com"]],
 s:"Das traditionsreiche Feinkosthaus hinter dem Rathaus, früher Hoflieferant der Könige. In den Hallen glänzen Kaffeedosen, Pralinen und Delikatessen, im Obergeschoss liegt ein Sterne-Restaurant.",
 t:"Schöner Ort für ein Stück Torte im Café. Kaffee kannst du dir frisch aus den großen Porzellangefäßen abfüllen lassen.",
 l:`Dallmayr ist seit dem 18. Jahrhundert ein Begriff in München. Alois Dallmayr übernahm das Geschäft 1870, und unter ihm wurde es zum königlich-bayerischen Hoflieferanten. Bis heute hat das Haus seinen Sitz in der Dienerstraße hinter dem Neuen Rathaus.

Wenn du eintrittst, siehst du die prächtige Halle mit Marmorsäulen, einem Brunnen und Theken voller Pralinen, Käse, Wurst, Fisch und Wein. Bekannt ist Dallmayr vor allem für Kaffee. In der Kaffeeabteilung stehen große Porzellangefäße, aus denen die Bohnen frisch abgewogen werden.

Im ersten Stock gibt es ein Café und das Restaurant Alois, das zu den besten Restaurants der Stadt gehört. Auch wenn du nichts kaufst: Ein Rundgang durch die Hallen ist ein Stück altes, feines München.`},
{id:45, q:"Museum Fünf Kontinente München", n:"Museum Fünf Kontinente", c:"museum", lat:48.13765, lon:11.58560, m:90, r:2,
 wp:["de:Museum Fünf Kontinente"], o:[["muenchen.de: Museum Fünf Kontinente","https://www.muenchen.de/sehenswuerdigkeiten/museen/museum-fuenf-kontinente"],["LMU Kunstgeschichte: Stadtführer Völkerkundemuseum","https://www.projekte.kunstgeschichte.uni-muenchen.de/stadtfuehrer/maximiliansstrasse/voelkerundemuseum.html"],["Bayerisches Nationalmuseum: Geschichte","https://bayerisches-nationalmuseum.de/en/museum/history"],["Goethe-Institut: Der Blaue-Reiter-Pfosten","https://www.goethe.de/prj/zei/de/art/22656808.html"],["Zentrum Kulturgutverluste: Sammlung Max von Stetten","https://kulturgutverluste.de/en/projects/blue-rider-post-and-max-von-stetten-collection-1893-1896-cameroon-museum-funf-kontinente"],["Restauro: Kolonialismus in den Dingen","https://www.restauro.de/museum-fuenf-kontinente/"],["MUCBOOK: München und die Dekolonialisierung","https://www.mucbook.de/probleme-im-stadtbild-warum-sich-muenchen-mit-der-dekolonialisierung-so-schwertut/"]],
 s:"Kunst und Alltag aus Afrika, Amerika, Asien, Ozeanien und dem Orient in einem Prachtbau an der Maximilianstraße. 1862 gegründet, das erste ethnologische Museum Deutschlands.",
 t:"Montags geschlossen, sonntags 1 € (sonst 5 €, Sonderausstellungen extra). Am Faschingsdienstag und an einigen Feiertagen zu. U-Bahn Lehel oder Tram Maxmonument.",
 l:`## Vor der Fassade
Du stehst an der Maximilianstraße vor einem langen Bau, der ein wenig an englische Gotik erinnert. König Max der Zweite ließ ihn ab Ende der 1850er Jahre nach Plänen von Eduard Riedel errichten. Gedacht war er nicht für Schätze aus aller Welt, sondern für bayerische Kunst: Hier eröffnete 1867 das Bayerische Nationalmuseum.

Schau auf den mittleren Teil. Die Figuren im Hauptgeschoss verkörpern Tugenden, die man dem bayerischen Volk zuschrieb, darunter Vaterlandsliebe, Fleiß und Tapferkeit. Dazu gehört die Inschrift: Meinem Volk zu Ehr und Vorbild.

Dem Nationalmuseum wurde das Haus bald zu klein. Es zog an die Prinzregentenstraße. Seit Mitte der 1920er Jahre ist hier die völkerkundliche Sammlung zu Hause.

## Die Sammlung
Gegründet wurde das Museum 1862, als erstes ethnologisches Museum in Deutschland. Lange hieß es Museum für Völkerkunde, seit 2014 trägt es seinen heutigen Namen. Es besitzt rund 160.000 Objekte und 135.000 Fotografien. Zu sehen ist davon immer nur ein kleiner Teil.

Die Dauerausstellungen führen dich nach Myanmar, Ozeanien und Nordamerika, nach Mittel- und Südamerika, in das Afrika südlich der Sahara und in die islamisch geprägten Länder von Nordafrika bis Südwestasien. Nimm dir lieber zwei oder drei Abteilungen in Ruhe vor als alle auf einmal.

## Der Blaue Reiter und Kamerun
Franz Marc und Wassily Kandinsky fanden in diesem Museum Anregungen für ihre eigene Kunst. In ihrem berühmten Almanach Der Blaue Reiter von 1912 bildeten sie einen geschnitzten Holzpfosten aus Kamerun ab. Er gehört bis heute zur Sammlung und heißt seitdem Blauer-Reiter-Pfosten.

Nach München brachte ihn der Kolonialoffizier Max von Stetten in den 1890er Jahren. Forschende aus Kamerun und Deutschland haben untersucht, wie er an seine Sammlung kam. Der kamerunische Wissenschaftler Albert Gouaffo geht davon aus, dass der Pfosten bei einem Militärzug geraubt wurde.

Umstritten ist auch der Tangué, ein geschnitzter und bemalter Schiffsschnabel aus Duala. Max Buchner, der spätere Direktor des Museums, nahm ihn 1884 bei einem gewaltsamen Angriff an sich. Das Museum spricht sich inzwischen selbst für die Rückgabe aus. Anfang 2026 war sie noch nicht erfolgt.`},
{id:46, q:"Staatliches Museum Ägyptischer Kunst München", n:"Ägyptisches Museum", c:"museum", lat:48.14725, lon:11.56850, m:75, r:2, rain:1,
 wp:["de:Staatliches Museum Ägyptischer Kunst"], o:[["muenchen.de: Museum Ägyptischer Kunst","https://www.muenchen.de/sehenswuerdigkeiten/museen/museum-aegyptischer-kunst"]],
 s:"Rund 5000 Jahre Kunst vom Nil in einem Museum, das komplett unter der Erde liegt. Schon der Weg hinunter erinnert an den Gang in eine Grabkammer.",
 t:"Montags geschlossen, dienstags bis 20 Uhr offen. Sonntags nur 1 € Eintritt, sonst 7 €. Liegt gegenüber der Alten Pinakothek.",
 l:`## Der Abstieg
Du stehst vor einer hohen Betonwand mit einem schmalen Portal, und vom Museum ist fast nichts zu sehen. Das ist Absicht. Der Architekt Peter Böhm hat alle Ausstellungsräume unter die Erde gelegt. 2013 wurde der Neubau eröffnet, das Haus teilt sich das Museum mit der Hochschule für Fernsehen und Film. Vorher war die Sammlung in der Residenz untergebracht.

Die Ursprünge reichen weit zurück. Schon Herzog Albrecht der Fünfte besaß im 16. Jahrhundert Stücke aus Ägypten. Später kaufte Kronprinz Ludwig in Paris Kunstwerke, die Napoleon aus Rom mitgenommen hatte.

## Die Höhepunkte
Such nach dem kleinen Glaskelch von Pharao Thutmosis dem Dritten. Er entstand um 1450 vor Christus und gilt als das älteste sicher datierbare Glasgefäß der Welt.

Ungewöhnlich ist auch die Doppelstatue des Königs Niuserre: Sie zeigt denselben Herrscher zweimal nebeneinander, einmal jung und einmal alt. Und aus Babylon stammt ein schreitender Löwe aus glasierten Ziegeln, von der Prozessionsstraße am berühmten Ischtar-Tor.

## Achte auf die Wände
Die Einführungstexte stehen hier direkt auf dem nackten Beton. Licht, Stein und Stille machen viel vom Zauber aus. Nimm dir Zeit und geh nah an die Figuren heran.`},
{id:47, q:"Archäologische Staatssammlung München", n:"Archäologische Staatssammlung", c:"museum", lat:48.14389, lon:11.59111, m:75, r:1, rain:1,
 wp:["de:Archäologische Staatssammlung"], o:[["muenchen.de: Archäologische Staatssammlung","https://www.muenchen.de/sehenswuerdigkeiten/museen/archaeologische-staatssammlung"]],
 s:"Bayerns Geschichte aus dem Boden: Steinzeit, Kelten, Römer und frühes Mittelalter. Seit der Wiedereröffnung 2024 modern und spannend inszeniert, direkt am Englischen Garten.",
 t:"Montags geschlossen, sonntags 1 € Eintritt, sonst 7 €. Oben gibt es eine Dachterrasse mit Bar.",
 l:`## Das rostige Haus
Keine Sorge, das Gebäude verfällt nicht. Die Fassade besteht aus Stahl, der absichtlich rostet und dadurch eine schützende Schicht bekommt. Der Bau stammt von 1976. Ab 2016 war er geschlossen und wurde für 66 Millionen Euro saniert. Seit April 2024 ist er wieder offen, mit einer neuen Ausstellungshalle unter der Erde.

## Aus dem Boden Bayerns
Rund 20 Millionen Funde gehören zur Sammlung, zu sehen sind etwa 15.000. Die Reise beginnt in der Altsteinzeit. Achte auf die Rote von Mauern, eine rund 27.000 Jahre alte Figur aus Kalkstein, und auf eine Flöte aus Rehknochen, rund 15.000 Jahre alt.

Dann kommen die Kelten mit ihren kleinen gewölbten Goldmünzen. Im Volksmund heißen sie Regenbogenschüsselchen, weil man glaubte, sie lägen dort, wo ein Regenbogen die Erde berührt. Es folgen die Römer mit ihren Lagern und Göttern und die reichen Gräber des frühen Mittelalters.

## Ein Irrtum im Museum
Eine Mumie galt hier lange als Mädchen aus dem Dachauer Moos. Erst 2007 stellte sich heraus: Sie ist eine Inka und kommt aus Südamerika.`},
{id:48, q:"Sammlung Schack München", n:"Sammlung Schack", c:"museum", lat:48.14228, lon:11.59342, m:50, r:1, g:1, rain:1,
 wp:["de:Sammlung Schack"], o:[["muenchen.de: Sammlung Schack","https://www.muenchen.de/sehenswuerdigkeiten/museen/sammlung-schack"]],
 s:"Die private Galerie des Grafen Schack mit deutscher Malerei der Romantik und des 19. Jahrhunderts: Böcklin, Feuerbach, Schwind, Lenbach. Ruhig und stimmungsvoll.",
 t:"Offen Mittwoch bis Sonntag. 4 €, sonntags 1 €. Während der Sanierung der Neuen Pinakothek hängen auch von dort Bilder hier. Nicht rollstuhlgerecht.",
 l:`## Der Graf und seine Maler
Adolf Friedrich von Schack war Dichter und Sammler. 1856 kam er nach München. Originale kaufte er bewusst nur von deutschen Malern, und mit dem Realismus seiner Zeit konnte er wenig anfangen. Bei ihm hängen Sagen, Sehnsucht und Italien.

Als Schack 1894 starb, erbte Kaiser Wilhelm der Zweite die Sammlung. Er ließ sie in München und gab ihr dieses Haus, das 1909 eröffnet wurde. Der Architekt war Max Littmann. Nebenan, im selben Gebäudekomplex, saß die preußische Gesandtschaft.

## In den Räumen
Such nach der Villa am Meer von Arnold Böcklin, einem der geheimnisvollsten Bilder des Hauses, und nach dem Hirtenknaben von Franz von Lenbach, der rücklings im Gras liegt und in den Himmel blinzelt. Moritz von Schwind führt dich in eine Welt aus Märchen und stillen Abschieden.

Schack ließ außerdem berühmte italienische Gemälde kopieren, etwa von Tizian. So konnten die Münchner Meisterwerke aus Venedig und Florenz sehen, ohne über die Alpen zu reisen.`},
{id:49, q:"Haus der Kunst München", n:"Haus der Kunst", c:"museum", lat:48.14417, lon:11.58583, m:75, r:2, rain:1,
 wp:["de:Haus der Kunst"], o:[["muenchen.de: Haus der Kunst","https://www.muenchen.de/sehenswuerdigkeiten/museen/haus-der-kunst"]],
 s:"Große Ausstellungen zeitgenössischer Kunst in einem Bau mit schwerer Vergangenheit: 1937 eröffnete ihn Hitler als Vorzeigemuseum. Gleich daneben liegt die Eisbachwelle.",
 t:"Dienstags geschlossen, sonst 10 bis 20 Uhr. Am letzten Freitag im Monat ab 16 Uhr freier Eintritt. Die Archiv-Galerie zur Geschichte des Hauses ist kostenlos.",
 l:`## Vor den Säulen
Lang, schwer und einschüchternd: So sollte dieses Haus wirken. Hitler beauftragte den Architekten Paul Ludwig Troost, legte 1933 den Grundstein und eröffnete es im Juli 1937 mit der Großen Deutschen Kunstausstellung. Gezeigt wurde, was dem Regime gefiel.

Nur einen Tag später begann wenige Schritte entfernt, am Hofgarten, die Ausstellung Entartete Kunst. Dort wurden Künstler der Moderne öffentlich verhöhnt.

## Die Wende
Den Krieg überstand das Gebäude fast unbeschädigt, danach nutzten es amerikanische Soldaten als Offizierskasino. Dann kehrte die verfemte Kunst zurück. 1955 war hier sogar Picassos Guernica zu sehen, sein großes Bild gegen den Krieg.

Heute hat das Haus keine eigene Sammlung. Es zeigt wechselnde Ausstellungen, Musik und Performances aus aller Welt. Das ist vielleicht die beste Antwort auf seine Geschichte.

## Die Goldene Bar
Wirf einen Blick in die Goldene Bar am östlichen Ende der Nordseite. Die Landkarten auf Blattgold malte Karl Heinz Dallinger. Sie erzählen, woher Getränke und Genussmittel kommen. Im Untergeschoss des Westflügels liegt der bekannte Club P1.`},
{id:50, q:"Glyptothek München", n:"Glyptothek und Antikensammlungen", c:"museum", lat:48.14631, lon:11.56564, m:90, r:2, rain:1,
 wp:["de:Glyptothek (München)","de:Staatliche Antikensammlungen"], o:[["muenchen.de: Glyptothek","https://www.muenchen.de/sehenswuerdigkeiten/top-sehenswuerdigkeiten/glyptothek"],["muenchen.de: Staatliche Antikensammlungen","https://www.muenchen.de/sehenswuerdigkeiten/museen/staatliche-antikensammlungen"]],
 s:"Griechische und römische Skulpturen von Weltrang in stillen Backsteinräumen, dazu gegenüber Vasen, Gold und Glas der Antike. Zwei Tempel am Königsplatz.",
 t:"Beide montags geschlossen. Die Glyptothek hat donnerstags bis 20 Uhr offen, die Antikensammlungen mittwochs. Je 6 €, sonntags je 1 €.",
 l:`## Ludwigs teure Leidenschaft
Kronprinz Ludwig wollte München zur Kunststadt machen und kaufte in ganz Europa antike Skulpturen. Sein Vater, König Max Joseph, schimpfte über den verrückten Sohn, der sein Geld für alten Plunder ausgebe. Ludwig ließ sich nicht beirren. Von 1816 bis 1830 baute Leo von Klenze für die Sammlung dieses Haus.

Im Krieg wurde es schwer getroffen, die Fresken wurden beschädigt und nicht wiederhergestellt. Seit der Wiedereröffnung 1972 stehen die Figuren vor schlichtem, hellem Mauerwerk.

## In der Glyptothek
Der Star ist der Barberinische Faun, ein schlafender Satyr, der sich ohne jede Scham auf einem Felsen räkelt. Er ist über 2200 Jahre alt. Ludwig erwarb ihn 1813, doch der Vatikan hielt ihn jahrelang fest. Erst 1820 kam er in München an.

Sieh dir auch die Giebelfiguren vom Tempel der Insel Ägina an, kämpfende und sterbende Krieger, und die Trunkene Alte, die selig ihre Weinflasche umklammert.

## Gegenüber
Im Tempel auf der anderen Seite des Platzes zeigen die Antikensammlungen kleinere Schätze. Berühmt ist die Trinkschale des Malers Exekias: Der Weingott Dionysos segelt in einem Boot, aus dem Weinreben wachsen, umringt von Delfinen. Auf einem römischen Glas aus Köln steht ein guter Rat: Trinke noch viele Jahre.`},
{id:51, q:"Museum Mensch und Natur München", n:"Museum Mensch und Natur", c:"museum", lat:48.16028, lon:11.50384, m:75, r:1, rain:1,
 wp:["de:Museum Mensch und Natur"], o:[["muenchen.de: Museum Mensch und Natur","https://www.muenchen.de/sehenswuerdigkeiten/museen/museum-mensch-und-natur"]],
 s:"Naturkunde zum Anfassen im Nordflügel von Schloss Nymphenburg, von der Entstehung der Erde bis zum menschlichen Gehirn. Hier steht auch der berühmte Bär Bruno.",
 t:"Montags geschlossen. 3,50 €, unter 18 frei. Ein großer Umbau ist geplant, dann schließt das Haus länger. Ideal mit Kindern und bei Regen.",
 l:`Im Nordflügel von Schloss Nymphenburg wird es überraschend bunt. Seit 1990 erzählt das Museum hier, wie die Erde entstand, wie sich das Leben entwickelte und wie der Mensch funktioniert. Bei den Mineralien funkelt ein 760 Kilo schwerer Bergkristall aus Arkansas, und für Kinder gibt es eine eigene Abteilung zum spielerischen Entdecken.

Der bekannteste Bewohner steht ausgestopft in einer Szene: der Braunbär mit dem amtlichen Namen JJ1, den alle nur Bruno nennen. 2006 wanderte er aus den Alpen nach Bayern ein, als erster wilder Bär seit rund 170 Jahren. Er riss Schafe und plünderte Bienenstöcke, wurde zum Medienstar und schließlich erschossen. Darüber wurde im ganzen Land gestritten. Seit 2008 ist er hier zu sehen.

Für die Zukunft plant der Freistaat ein viel größeres Naturkundemuseum an diesem Ort. Wann der Umbau beginnt, steht noch nicht fest. Das Museum lässt sich wunderbar mit dem Schlosspark und dem nahen Botanischen Garten verbinden.`},
{id:52, q:"Deutsches Museum Verkehrszentrum München", n:"Verkehrszentrum des Deutschen Museums", c:"museum", lat:48.13253, lon:11.54297, m:90, r:2, rain:1,
 wp:["de:Deutsches Museum Verkehrszentrum"], o:[["muenchen.de: Verkehrszentrum","https://www.muenchen.de/sehenswuerdigkeiten/museen/deutsches-museum-verkehrszentrum"]],
 s:"Lokomotiven, Straßenbahnen, Kutschen, Fahrräder und Autos in drei großen alten Messehallen, darunter der erste Motorwagen von Carl Benz.",
 t:"Täglich 9 bis 17 Uhr, auch montags. Kein Restaurant, nur Automaten und Tische. U-Bahn Schwanthalerhöhe, gleich bei der Bavaria.",
 l:`## Die Hallen
Diese drei Hallen sind selbst ein Denkmal. Sie wurden 1908 für das neue Münchner Messegelände eröffnet und gehören zu den frühen großen Bauten aus Stahlbeton. In Halle eins gab es auch Konzerte: Am 12. September 1910 erklang hier zum ersten Mal die achte Sinfonie von Gustav Mahler. 1936 saßen in derselben Halle Schachspieler aus vielen Ländern an den Brettern.

## Was du siehst
Seit 2003 zeigt das Deutsche Museum hier seine Fahrzeuge, rund 275 Stück. Jede Halle hat ihr Thema: Stadtverkehr, Reisen sowie Mobilität und Technik. Du gehst zwischen Dampflokomotiven, Straßenbahnen, Kutschen und Rennwagen umher.

Der wichtigste Schatz steht in Halle drei: der Motorwagen von Carl Benz aus dem Jahr 1886. Das zarte Gefährt mit drei Rädern gilt als das erste moderne Auto der Welt.

## Mit Kindern
Es gibt eine Röhrenrutsche und einen Simulator, an dem du selbst eine S-Bahn steuern kannst. Draußen lädt der Bavariapark zu einer Pause ein.`},
{id:53, q:"Deutsches Jagd- und Fischereimuseum München", n:"Jagd- und Fischereimuseum", c:"museum", lat:48.13842, lon:11.57108, m:60, r:1, rain:1,
 wp:["de:Deutsches Jagd- und Fischereimuseum"], o:[["muenchen.de: Jagd- und Fischereimuseum","https://www.muenchen.de/sehenswuerdigkeiten/museen/jagd-und-fischereimuseum"]],
 s:"Tiere, Jagdschlitten, Angeln und echte Wolpertinger in der ehemaligen Augustinerkirche, mitten in der Fußgängerzone. Vor der Tür wartet ein Wildschwein aus Bronze.",
 t:"Täglich 9.30 bis 17 Uhr, letzter Einlass 16.15 Uhr. 7 €. Nur über Treppen erreichbar, kein Aufzug.",
 l:`Vor dir steht eine Kirche, in der niemand mehr betet. Die Augustinerkirche gehörte einst zu einem Kloster. Heute wohnen hier Hirsche, Bären und Fische. Das Museum begann 1938 in Schloss Nymphenburg, unter der Schirmherrschaft von Hermann Göring. Im Krieg wurde vieles ausgelagert, und was in München blieb, wurde geplündert. Seit dem Hubertustag 1966 ist es in der alten Kirche zu Hause. Die Fischerei kam erst 1982 in den Namen.

Drinnen findest du rund 1000 präparierte Tiere, manche darfst du anfassen. Dazu kommen alte Jagdwaffen, prunkvolle Schlitten und ein Riesenhirsch, eine Art, die längst ausgestorben ist. Ein Waldpfad mit Bildschirmen führt dich ohne lange Texttafeln durch die Natur.

Und dann sind da die Wolpertinger: bayerische Fabelwesen, zusammengesetzt aus Hase, Ente, Reh und allem, was dem Präparator gerade einfiel. Einheimische erzählen Gästen gern mit ernster Miene, man könne sie nachts bei Vollmond fangen. Hier ist der Beweis, dass es sie gibt. Oder eben nicht.`},
{id:54, q:"Tierpark Hellabrunn München", n:"Tierpark Hellabrunn", c:"spaziergang", lat:48.09722, lon:11.55417, m:180, r:2,
 wp:["de:Tierpark Hellabrunn"], o:[["muenchen.de: Tierpark Hellabrunn","https://www.muenchen.de/sehenswuerdigkeiten/tierpark-hellabrunn/besucherservice"]],
 s:"Münchens Zoo in den grünen Isarauen, mit Elefanten, Eisbären und einer riesigen begehbaren Vogelvoliere. Er gilt als erster Zoo der Welt, der Tiere nach Erdteilen ordnete.",
 t:"Ganzjährig täglich ab 9 Uhr, im Winter bis 17 Uhr. U-Bahn Thalkirchen, dann über die Isarbrücke. Plane mindestens drei Stunden ein.",
 l:`## Ein Zoo am Fluss
Du bist in den Isarauen, und das merkst du überall: Bäche und Kanäle ziehen sich durch das Gelände, rund 25 Brücken führen darüber. Manche nennen Hellabrunn deshalb das Venedig unter den Zoos. Oft trennt dich nur ein Wassergraben von den Tieren.

Eröffnet wurde der Tierpark 1911. Nach dem Ersten Weltkrieg ging ihm das Geld aus, 1922 musste er schließen. Sechs Jahre später startete Direktor Heinz Heck neu, mit einer neuen Idee: Die Tiere sollten nach ihrer Heimat geordnet sein, Asien bei Asien, Afrika bei Afrika. So wurde Hellabrunn zum ersten Geozoo der Welt.

## Darauf solltest du achten
Das Elefantenhaus von 1914 sieht mit seiner Kuppel aus wie eine byzantinische Kirche. Entworfen hat es Emanuel von Seidl. Die Kuppel musste erneuert werden: Die alte wurde 2014 gesprengt.

An der Großvoliere von 1980 hat Frei Otto mitgeplant, der auch am Zeltdach des Olympiastadions beteiligt war. Ein feines Netz aus Edelstahl spannt sich bis 18 Meter hoch über Bäume und Wasser, und du gehst mitten zwischen den Vögeln hindurch.

In der Polarwelt leben Eisbären und Pinguine, im Urwaldhaus Gorillas und Schimpansen.`},
{id:55, q:"Allianz Arena München", n:"Allianz Arena und FC Bayern Museum", c:"streetart", lat:48.21879, lon:11.62363, m:120, r:2,
 wp:["de:Allianz Arena"], o:[["muenchen.de: FC Bayern Museum","https://www.muenchen.de/sehenswuerdigkeiten/museen/fc-bayern-museum"]],
 s:"Das Stadion des FC Bayern mit seiner leuchtenden Hülle aus Luftkissen, entworfen von Herzog & de Meuron. Drinnen das große Vereinsmuseum und Führungen durch die Arena.",
 t:"Museum täglich 10 bis 18 Uhr, an Spieltagen andere Zeiten. Arena-Touren vorher online buchen. U-Bahn U6 bis Fröttmaning, dann ein Stück zu Fuß.",
 l:`## Das Schlauchboot
Schlauchboot, Autoreifen, Luftkissen: Die Münchner haben viele Spitznamen für dieses Stadion. Das Schweizer Büro Herzog und de Meuron hat es entworfen, 2005 wurde es eröffnet. Der Bau kostete rund 340 Millionen Euro, wenn man die Finanzierung mitrechnet.

Die Hülle besteht aus 2784 Kissen aus Folie, nur 0,2 Millimeter dick und mit Luft gefüllt. Gut tausend davon können leuchten. Spielt der FC Bayern, strahlt die Arena rot. An klaren Abenden soll man sie sogar von österreichischen Berggipfeln aus sehen.

## Drinnen
Bei Spielen der Bundesliga passen rund 75.000 Menschen hinein. Die Ränge sind steil, damit alle nah am Rasen sitzen. Seit 2022 wird hier sogar American Football gespielt, mit Partien der nordamerikanischen Profiliga NFL.

Im Museum des FC Bayern siehst du die Pokale und Geschichten aus über 120 Jahren Verein. Auf der Arena-Tour kommst du an Orte, die sonst den Spielern vorbehalten sind.`},
{id:56, q:"Botanischer Garten München-Nymphenburg", n:"Botanischer Garten", c:"spaziergang", lat:48.16250, lon:11.50167, m:90, r:2,
 wp:["de:Botanischer Garten München-Nymphenburg"], o:[["muenchen.de: Botanischer Garten","https://www.muenchen.de/en/sights/museums/botanical-garden"]],
 s:"Ein 21 Hektar großer Garten neben dem Nymphenburger Schlosspark, mit historischen Gewächshäusern, Alpinum und Rhododendronhain. Im Winter fliegen hier tropische Schmetterlinge.",
 t:"Täglich ab 9 Uhr, im Sommer bis 18, im Winter bis 16.30 Uhr. Die Gewächshäuser schließen eine halbe Stunde früher. 5,50 €, unter 18 frei. Tram 17.",
 l:`## Warum gerade hier?
Münchens erster Botanischer Garten lag seit 1812 mitten in der Stadt, am heutigen Stachus. Doch die Stadt wuchs, und die Luft wurde schlechter. Darum plante man draußen in Nymphenburg einen neuen Garten. Im Mai 1914 wurde er eröffnet.

## Draußen
Hinter dem Hauptgebäude liegt der Schmuckhof mit seinen Blumenbeeten. Von dort kannst du dich treiben lassen: im Mai und Juni zum Rhododendronhain, im Sommer in den Rosengarten mit seinem Café, und jederzeit ins Alpinum am großen Teich, wo Bergpflanzen aus aller Welt zwischen Felsen wachsen.

## Im Glashaus
Die Gewächshäuser aus Eisen, Holz und Glas sind über hundert Jahre alt und rund 4500 Quadratmeter groß. Du gehst durch feuchten Regenwald, kühlen Bergwald und trockene Wüste. In den Wintermonaten flattern tropische Schmetterlinge frei um dich herum. Wer eine Brille trägt, sieht an kalten Tagen beim Eintreten erst einmal gar nichts.`},
{id:57, q:"Karlsplatz Stachus München", n:"Karlsplatz (Stachus) und Karlstor", c:"viertel", lat:48.13920, lon:11.56580, m:15, r:2,
 wp:["de:Stachus","de:Karlstor (München)"], o:[["muenchen.de: Karlsplatz (Stachus)","https://www.muenchen.de/sehenswuerdigkeiten/sehenswerte-plaetze/karlsplatz-stachus"],["Wikipedia (englisch): Karlsplatz (Stachus)","https://en.wikipedia.org/wiki/Karlsplatz_(Stachus)"]],
 s:"Das westliche Tor zur Altstadt, mit dem gotischen Karlstor, einem halbrunden Platz und einem großen Brunnen. Im Winter wird hier Schlittschuh gelaufen.",
 t:"Im Sommer kühlt dich der Brunnen, im Winter steht hier eine Eisbahn. Unter dem Platz liegen Läden und der Knoten von S-Bahn und U-Bahn.",
 l:`Offiziell heißt dieser Platz seit 1797 Karlsplatz, nach Kurfürst Karl Theodor. Nur sagt das kaum ein Münchner. Der Kurfürst war unbeliebt, und so blieb man beim Stachus. Das war der Wirt Eustachius Föderl, der hier eine Gaststätte mit Garten hatte. Sogar in der U-Bahn wird der Platz so angesagt.

Das Karlstor vor dir ist viel älter als sein Name. Schon 1301 wird es erwähnt, damals als Neuhauser Tor in der Stadtmauer. Die halbrunden Häuser links und rechts baute Gabriel von Seidl um 1900. Zusammen mit dem Isartor und dem Sendlinger Tor ist es eines der drei großen Stadttore, die noch stehen.

Der Brunnen davor stammt aus dem Jahr 1972. Rund 200 Düsen formen eine Glocke aus Wasser und übertönen den Verkehr. Dreh dich einmal um: Auf der anderen Straßenseite steht der mächtige neubarocke Justizpalast. Und unter deinen Füßen liegt ein Bauwerk, das bei der Eröffnung 1970 als größtes unterirdisches Gebäude Europas galt.`}
  ]
};
// Quellen je Ort: deutsche Wikipedia-Artikel aus wp plus weitere Quellen aus o
MU.pois.forEach(p => {
  p.src = [...(p.wp||[]).filter(w => w.startsWith("de:")).map(w => { const t = w.slice(3); return ["Wikipedia: " + t, "https://de.wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"))]; }), ...(p.o||[])];
  p.chk = p.id >= 45 ? "2027-01" : "2026-12"; delete p.o;
});
