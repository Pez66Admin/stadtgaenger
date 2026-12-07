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
