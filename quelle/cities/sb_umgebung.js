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
