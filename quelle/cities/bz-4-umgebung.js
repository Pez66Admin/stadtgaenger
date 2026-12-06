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
