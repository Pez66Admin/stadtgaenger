/* ---------- Road Town: Umgebung (Tab „Umgebung“, Format quelle/umgebung.js) ----------
   Stand 30.12.2026, recherchiert von Claude: BVI Tourism, V.I. Guide (Taxitarife und Fähren), Fodor's, Frommer's, Princess Cruises
   (Hafeninfos), Wikipedia, Lonely Planet. Auf den Inseln gibt es keinen verlässlichen Linienbus, darum steht statt „Bus & Bahn“
   hier „Taxi & Fähre“ (R.pt). Inseln ohne Straßenverbindung haben kein Feld car. Zeiten ab Fährterminal Road Town, ca.-Werte,
   bei Inseln mit Überfahrt und Weiterfahrt, aber ohne Wartezeit. km = Luftlinie (R.kmL).
   Koordinaten aus OpenStreetMap (quelle/check-rt*.json, osm-near-rt*.json). */
const RTU = {
  bt: ["BVI Tourism", "https://www.bvitourism.com/"],
  fe: ["BVI Tourism: Fährpläne", "https://www.bvitourism.com/ferry-schedules"],
  tx: ["V.I. Guide: Tortola und Taxitarife", "https://www.vislandguide.com/islands/tortola"],
  fo: ["Fodor's: Sights in Tortola", "https://www.fodors.com/world/caribbean/british-virgin-islands/tortola/things-to-do/sights"],
  fr: ["Frommer's: Strände auf Tortola", "https://www.frommers.com/destinations/tortola-bvi/active-pursuits/beaches/"],
  pr: ["Princess Cruises: Strände auf Tortola", "https://www.princess.com/en-sg/blog/tortola-beaches"],
  vg: ["V.I. Guide: Virgin Gorda", "https://www.vislandguide.com/islands/virgin-gorda"],
  jv: ["V.I. Guide: Jost Van Dyke", "https://www.vislandguide.com/islands/jost-van-dyke"],
  fvg: ["Fodor's: Restaurants auf Virgin Gorda", "https://www.fodors.com/world/caribbean/british-virgin-islands/virgin-gorda/restaurants"],
  fst: ["Frommer's: Ausflüge ab Tortola", "https://www.frommers.com/destinations/tortola-bvi/side-trips"],
  w: t => ["Wikipedia: " + t, "https://en.wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"))]
};
const RTF = [["🚶","Zum Fährterminal Road Town am Waterfront Drive"],["⛴️","Fähre nach Spanish Town auf Virgin Gorda, ca. 30 Min., viele Abfahrten am Tag, hin und zurück etwa 35–40 $"]];
const RTJ = [["🚕","Taxi zum West End Ferry Terminal, ca. 30–35 Min., 40 $ allein, 20 $ pro Person ab drei"],["⛴️","Fähre nach Great Harbour, ca. 10–25 Min., etwa 30 $ einfach, 40 $ hin und zurück. Letzte Rückfahrt zuletzt um 17 Uhr"]];
const RTFC = {s:"fod", l:"Choice", y:"", u:"https://www.fodors.com/world/caribbean/british-virgin-islands/tortola/restaurants"};
const RTFV = {s:"fod", l:"Choice", y:"", u:"https://www.fodors.com/world/caribbean/british-virgin-islands/virgin-gorda/restaurants"};

RT.around = { max: 90, kmL: 1,
 from: "Road Town",
 pt: {i:"⛴️", n:"Taxi & Fähre", mit:"mit Taxi & Fähre", gm:"driving", btn:"Weg in Google Maps", foot:"Fähren fahren nach festem Plan, prüf ihn am Tag vorher."},
 catN: {alm:"Wandern & Regenwald", dorf:"Orte & Häfen", burg:"Alte Forts", bahn:"Aussicht", natur:"Felsen & Unterwasser"},
 catI: {bahn:"🌄", natur:"🪨"},
 foodNote: "Öffnungszeiten bitte vorher prüfen, von August bis Oktober machen viele Lokale Pause. Für das Abendessen lohnt sich eine Reservierung.",
 ptNote: "Taxis haben feste Tarife pro Person. Verabrede die Rückfahrt gleich mit und achte auf die letzte Fähre, abends fährt meist keine mehr.",
 trips: [
/* ---- Tortola: Nordküste ---- */
{k:"cgb", n:"Cane Garden Bay", c:["strand"], lat:18.42605, lon:-64.65744, d:2, q:"Cane Garden Bay Beach, Tortola",
 pt:{min:20, how:[["🚕","Taxi über den Bergrücken, 35 $ allein, 20 $ pro Person zu zweit, 15 $ ab drei"]]},
 car:{min:20, park:"Parkplätze hinter dem Strand. Die Straße ist sehr steil, fahr im niedrigen Gang."},
 x:`Cane Garden Bay ist der bekannteste Strand von Tortola: ein weiter Bogen mit hellem Sand, Palmen, ruhigem Wasser und grünen Hügeln dahinter. Strandbars, Liegen und Musik gibt es direkt am Sand. Liegt ein großes Kreuzfahrtschiff im Hafen, ist es hier tagsüber sehr voll.`,
 l:`Noch vor einigen Jahrzehnten war das ein verschlafenes Fischerdorf. Der Name erzählt von der Zeit davor, denn im Tal hinter dem Strand wuchs Zuckerrohr, auf Englisch sugar cane. Eine Rumbrennerei aus dieser Zeit steht noch, nur wenige Schritte vom südlichen Ende des Strands entfernt.

Das Wasser ist die meiste Zeit ruhig, denn die Bucht ist gut geschützt. Zwischen Dezember und März kann aber Dünung aus dem Norden kommen. Dann freuen sich die Surfer, und Schwimmer bleiben besser am Rand.

Am Strand reihen sich die Lokale aneinander, von Myett's bis Paradise Club. Die Ecke von Quito's ist nach dem Musiker Quito Rymer benannt, der hier zu Hause ist.

Am schönsten ist es am späten Nachmittag. Dann sind die Gruppen weg, das Licht wird golden, und über Jost Van Dyke geht die Sonne unter.`,
 vor:["Sonnenuntergang mit Blick auf Jost Van Dyke","Strandbars mit Livemusik","Callwood Rum Distillery gleich um die Ecke"],
 src:[RTU.fo, RTU.pr, RTU.tx]},

{k:"callwood", n:"Callwood Rum Distillery", c:["rum"], lat:18.42250, lon:-64.65815, d:1, rain:1, q:"Callwood Rum Distillery, Tortola",
 pt:{min:20, how:[["🚕","Taxi nach Cane Garden Bay, 35 $ allein, 15 $ pro Person ab drei"],["🚶","Vom Strand wenige Minuten zu Fuß"]]},
 car:{min:20, park:"Kleiner Parkplatz am Haus. Wer probiert, fährt nicht selbst."},
 x:`In einem alten Steingebäude brennt die Familie Callwood Rum wie vor Generationen: direkt aus frischem Zuckerrohrsaft, in einem Kessel aus Kupfer. Eine kurze Führung kostet rund fünf Dollar, die Probe nur etwa einen. Bring Bargeld mit.`,
 l:`Früher hatte fast jede Plantage auf Tortola ihre eigene Brennerei. Diese hier ist die letzte, die noch arbeitet. Wie alt sie ist, sagt dir jeder etwas anders: Mal heißt es über zweihundert, mal über dreihundert Jahre. Sicher ist, dass du in einem der ältesten Betriebe der Region stehst.

Die meisten Rumsorten der Welt entstehen aus Melasse, einem Abfall der Zuckerherstellung. Hier wird frisches Zuckerrohr gepresst und der Saft vergoren. Dann kommt er in einen Kupferkessel, unter dem ein Feuer brennt. Ein Teil reift danach in Holzfässern.

Der Rum heißt Arundel. Rechne nicht mit einem glatten Getränk für den Cocktail. Er ist kräftig und schmeckt nach Rohr, Holz und Rauch. Gerade das macht ihn zu einem ehrlichen Mitbringsel.

Sonntags ist meist zu, außer wenn ein Kreuzfahrtschiff im Hafen liegt.`,
 vor:["Kurze Führung und Probe, Bargeld mitnehmen","Kupferkessel und alte Fässer","Kleiner Laden mit Arundel Rum"],
 src:[RTU.fo, ["Lonely Planet: Callwood Rum Distillery","https://www.lonelyplanet.com/points-of-interest/callwood-rum-distillery/1394227"], ["Caribbean Journal: Tortola's Legendary Rum Distillery","https://www.caribjournal.com/2018/09/06/rum-journal-tortolas-legendary-rum-distillery/"]]},

{k:"brewers", n:"Brewers Bay & Mount Healthy", c:["strand","alm"], lat:18.44251, lon:-64.65019, d:2, q:"Brewers Bay Beach, Tortola",
 pt:{min:30, how:[["🚕","Taxi über eine steile, enge Straße, 35 $ allein, 15 $ pro Person ab drei. Rückfahrt fest verabreden"]]},
 car:{min:30, park:"Einfache Plätze am Strand. Allrad ist sinnvoll."},
 x:`Brewers Bay ist das ruhige Gegenstück zu Cane Garden Bay: feiner Sand, viel Schatten und kaum Häuser. Das Riff liegt nah am Ufer und ist gut zum Schnorcheln. Oberhalb steht am Mount Healthy der Rest einer Windmühle aus der Zuckerzeit.`,
 l:`Die Straße hinunter zur Bucht ist steil und kurvig, und genau das hält die großen Gruppen fern. Unten wartet ein langer Strand mit Bäumen, die bis ans Wasser reichen. Es gibt nur ein einfaches Strandlokal, also nimm Wasser und einen Snack mit.

Für Schnorchler ist das einer der einfachsten Plätze der Insel. Das Riff beginnt ein paar Schwimmzüge vom Sand entfernt.

Auf dem Weg lohnt ein Halt im Mount Healthy National Park. Hier siehst du die Ruine einer Windmühle und Reste einer Zuckerplantage aus dem 18. Jahrhundert. Der Wind drehte die Walzen, die das Rohr auspressten. Die Arbeit machten versklavte Menschen. Der Eintritt ist frei.`,
 vor:["Schnorcheln am Riff nah am Ufer","Windmühlenruine im Mount Healthy National Park","Nicole's, einfaches Lokal am Strand"],
 src:[RTU.pr, RTU.fo, RTU.tx]},

{k:"sage", n:"Sage Mountain National Park", c:["alm","bahn"], lat:18.40983, lon:-64.65579, d:2, q:"Sage Mountain National Park, Tortola",
 pt:{min:20, how:[["🚕","Taxi zum Parkeingang, Preis und Wartezeit vorher vereinbaren"]]},
 car:{min:20, park:"Parkplatz am Eingang."},
 x:`Der Mount Sage ist mit 523 Metern der höchste Berg aller Jungferninseln, auch der amerikanischen. Rund um den Gipfel wächst dichter, feuchter Wald mit Farnen, Lianen und Mahagoni. Mehrere kurze Wege führen hindurch. Der Eintritt kostet fünf Dollar, für Kinder drei.`,
 l:`Oben ist es ein paar Grad kühler als am Strand, und oft hängen Wolken in den Bäumen. Echter Regenwald ist es streng genommen nicht, dafür regnet es zu wenig. Aber es fühlt sich so an: große Blätter, Moos, Luftwurzeln und überall das Pfeifen kleiner Frösche.

Zur Zeit der Plantagen wurden fast alle Hänge der Insel gerodet. Nur in den höchsten Lagen blieb etwas vom alten Wald stehen. 1964 wurde das Gebiet geschützt, das Land dafür kam mit Hilfe von Laurance Rockefeller zusammen. Gründer der Parkverwaltung war Joseph Reynold O'Neal, nach dem auch der Botanische Garten in Road Town heißt.

Rund ein Dutzend kurze Wege gibt es im Park. Für eine schöne Runde reichen ein bis zwei Stunden. Trag feste Schuhe, denn nach Regen ist es rutschig. Die beste Aussicht hast du vom Aussichtspunkt über der Nordküste, der Gipfel selbst ist zugewachsen.`,
 vor:["Rundwege durch den feuchten Wald","Blicke auf Jost Van Dyke und die Nordküste","Feste Schuhe und Mückenschutz mitnehmen"],
 src:[RTU.w("Mount Sage National Park"), ["BVI Tourism: Nationalparks","https://www.bvitourism.com/activities/national-parks"], ["Virgin Islands News Online: Eintrittspreise","https://www.virginislandsnewsonline.com/en/news/after-36-years-nptvi-increases-park-entrance-fees/"]]},

{k:"ridge", n:"Ridge Road & Wandbilder von Fahie Hill", c:["bahn"], lat:18.42223, lon:-64.64403, d:1, q:"Fahie Hill Mural, Ridge Road, Tortola",
 pt:{min:15, how:[["🚕","Als Fotostopp auf der Taxifahrt nach Cane Garden Bay oder Brewers Bay einplanen"]]},
 car:{min:15, park:"Kleine Haltebuchten an der Straße. Achtung in den Kurven."},
 x:`Die Ridge Road läuft oben auf dem Rücken der Insel und zeigt dir beide Küsten auf einmal. Am Fahie Hill haben einheimische Künstler eine lange Mauer bemalt. Die Bilder erzählen vom alten Leben auf Tortola.`,
 l:`Ein Meer links, ein Meer rechts: Auf der einen Seite liegt der Atlantik mit Jost Van Dyke, auf der anderen der Sir-Francis-Drake-Kanal mit Norman Island und Peter Island. Diese Straße ist eng und kurvig, aber eine der schönsten der Insel.

Am Fahie Hill folgt eine lange Reihe bunter Wandbilder den Kurven der Straße. Verschiedene Künstler von der Insel haben sie gemalt, darunter Reuben Vanterpool. Du siehst, wie Menschen Terrassen in den steilen Hang bauten, Zuckerrohr schnitten und abends im Schein der Laterne Geistergeschichten erzählten.

Alte Fotos vom Alltag der einfachen Leute gibt es kaum. Darum sind diese Bilder für viele Familien auf der Insel eine Art Fotoalbum.`,
 vor:["Bunte Wandbilder entlang der Straße","Blick auf Nord- und Südküste","Aussichtsbar Stoutt's Lookout über Cane Garden Bay"],
 src:[["Frommer's: Fahie Hill Murals","https://www.frommers.com/destinations/tortola-bvi/attractions/fahie-hill-murals"], ["Regierung der Virgin Islands: Ridge Road Murals","https://bvi.gov.vg/media-centre/ridge-road-murals-book-extension-paintings"]]},

{k:"carrot", n:"Carrot Bay & Apple Bay", c:["dorf","strand"], lat:18.40919, lon:-64.67182, d:1, q:"North Shore Shell Museum, Carrot Bay, Tortola",
 pt:{min:30, how:[["🚕","Taxi entlang der Nordküste, am besten auf dem Weg nach Long Bay anhalten"]]},
 car:{min:30, park:"Am Straßenrand."},
 x:`An der Nordküste wird Tortola ländlich. In Carrot Bay hat Egbert Donovan ein ganzes Haus voller Muscheln gesammelt, das North Shore Shell Museum. Ein Stück weiter liegt Apple Bay, der bekannteste Surfstrand der Insel.`,
 l:`Das Muschelmuseum ist eher ein Gesamtkunstwerk als ein Museum. Muscheln liegen auf dem Boden, hängen von der Decke und bilden Boote und Figuren. Dazwischen stehen handgemalte Tafeln mit Sprüchen. Egbert Donovan hat über Jahrzehnte gesammelt. Oft ist niemand da, dann schaust du dich einfach selbst um. Ein kleiner Beitrag freut ihn.

In Apple Bay rollen im Januar und Februar die besten Wellen. An der Straße liegt Bomba's Shack, eine Strandbar aus Treibholz, Blech und Fundstücken, berühmt für ihre Vollmondpartys. Ob gerade offen ist, siehst du nur vor Ort.

In dieser Gegend liegt auch das Sugar Mill, ein kleines Hotel. Sein Restaurant ist in einer alten Zuckermühle untergebracht und gehört zu den besten der Insel.`,
 vor:["North Shore Shell Museum, kleiner Beitrag erwünscht","Surfer in Apple Bay, vor allem Januar und Februar","Sugar Mill Restaurant für ein besonderes Abendessen"],
 src:[RTU.fo, ["Frommer's: North Shore Shell Museum","https://www.frommers.com/destinations/tortola-bvi/attractions/north-shore-shell-museum"], RTU.tx]},

/* ---- Tortola: Westen ---- */
{k:"longbay", n:"Long Bay West", c:["strand"], lat:18.39743, lon:-64.69076, d:2, q:"Long Bay Beach Resort, Tortola",
 pt:{min:35, how:[["🚕","Taxi, 40 $ allein, 25 $ pro Person zu zweit, 20 $ ab drei"]]},
 car:{min:35, park:"Am Resort oder an der Straße."},
 x:`Long Bay ist gut anderthalb Kilometer lang, fast weiß und meist erstaunlich leer. Perfekt für einen langen Spaziergang am Wasser. An einem Ende liegt ein Resort mit Restaurant, sonst gibt es wenig.`,
 vor:["Langer Spaziergang bei Sonnenaufgang oder am Abend","Im Winter kann es hohe Wellen geben"],
 src:[RTU.fo, RTU.fr, RTU.tx]},

{k:"smugglers", n:"Smuggler's Cove", c:["strand"], lat:18.39394, lon:-64.70126, d:2, q:"Smugglers Cove Beach, Tortola",
 pt:{min:40, how:[["🚕","Taxi über eine Schotterstraße, 60 $ allein, 40 $ pro Person zu zweit, 25 $ ab drei. Rückfahrt fest verabreden"]]},
 car:{min:40, park:"Unter Bäumen am Strand. Die letzte Strecke ist holprig, Allrad ist besser."},
 x:`Ganz im Westen endet die Straße, und nach einer holprigen Fahrt stehst du an einer kleinen Bucht mit Palmen und Blick auf Jost Van Dyke. Das Wasser ist meist ruhig und gut zum Schnorcheln. Es gibt eine kleine Strandbar, sonst nichts.`,
 l:`Der Name passt: Smuggler's Cove, die Bucht der Schmuggler. Zwischen all den Inseln war es früher leicht, Waren am Zoll vorbei an Land zu bringen. Ob das genau hier geschah, ist nicht belegt. Versteckt genug liegt die Bucht jedenfalls.

Bis heute steht direkt am Strand kein großes Hotel. Du findest Schatten unter Bäumen und Palmen statt Liegen in Reihen.

Schnorcheln geht am besten an den Seiten der Bucht, wo Felsen und Riff beginnen. Komm früh oder an einem Tag ohne Kreuzfahrtschiff.`,
 vor:["Schnorcheln an den Rändern der Bucht","Nigel's, einfache Strandbar","Wasser, Snack und Bargeld mitnehmen"],
 src:[RTU.fo, RTU.pr, RTU.tx]},

{k:"sopers", n:"Soper's Hole & West End", c:["dorf"], lat:18.38515, lon:-64.70206, d:1, rain:1, q:"Soper's Hole Marina, Tortola",
 pt:{min:32, how:[["🚕","Taxi an der Südküste entlang, 40 $ allein, 25 $ pro Person zu zweit, 20 $ ab drei"]]},
 car:{min:32, park:"Parkplatz an der Marina."},
 x:`Soper's Hole ist ein geschützter Naturhafen mit pastellfarbenen Häusern, Cafés, kleinen Läden und vielen Segelbooten. Hier gründeten Niederländer um 1615 eine der ersten europäischen Siedlungen der Insel. Gleich nebenan legen die Fähren nach Jost Van Dyke ab.`,
 l:`Wo heute Yachten schaukeln, soll um 1615 der Niederländer Joost van Dyk gelebt haben, halb Händler, halb Freibeuter. Er baute Tabak und Baumwolle an und versorgte Schiffe. Den Spaniern gefiel das nicht. 1625 überfielen sie die Siedlung. Van Dyk soll auf die Insel geflohen sein, die bis heute seinen Namen trägt: Jost Van Dyke.

Die bunten Häuser am Hafen sind jünger, im Stil alter westindischer Holzhäuser gebaut. Hurrikan Irma hat hier 2017 schwer gewütet, vieles wurde danach neu aufgebaut.

Setz dich ins Café am Wasser und schau den Seglern beim Anlegen zu. Mit der Fähre kannst du den Besuch gut mit einem Ausflug nach Jost Van Dyke verbinden.`,
 vor:["Bunte Häuser am Hafen","Omar's Coffee House zum Frühstück","Fähre nach Jost Van Dyke vom Terminal gegenüber"],
 src:[RTU.fo, ["Regierung der Virgin Islands: Geschichte","https://bvi.gov.vg/content/our-history"], RTU.tx]},

{k:"recovery", n:"Fort Recovery", c:["burg"], lat:18.38650, lon:-64.67600, d:1, q:"Fort Recovery, Tortola",
 pt:{min:25, how:[["🚕","Taxi Richtung West End, als kurzer Halt unterwegs"]]},
 car:{min:25, park:"An der Küstenstraße. Der Turm steht auf dem Gelände eines Hotels, frag an der Rezeption."},
 x:`Der runde Turm mit den dicken Mauern gehört zu den ältesten Bauwerken der Insel. Er geht auf die Niederländer im 17. Jahrhundert zurück und ist erstaunlich gut erhalten. Heute steht er im Garten einer Hotelanlage.`,
 vor:["Runder Festungsturm von außen","Nur als kurzer Halt, höflich an der Rezeption fragen"],
 src:[RTU.fo, RTU.w("Fort Recovery, Tortola")]},

/* ---- Tortola: Süden und Osten ---- */
{k:"nanny", n:"Nanny Cay", c:["dorf","strand"], lat:18.39859, lon:-64.63625, d:1, q:"Nanny Cay Marina, Tortola",
 pt:{min:12, how:[["🚕","Taxi an der Südküste entlang, 20 $ allein, 15 $ pro Person zu zweit, 12 $ ab drei"]]},
 car:{min:12, park:"Großer Parkplatz an der Marina."},
 x:`Nanny Cay ist ein eigenes kleines Dorf rund um einen Yachthafen, mit Läden, Cafés und einem künstlich angelegten Strand samt Bar. Ende März und Anfang April ist hier das Zentrum der BVI Spring Regatta. Praktisch, wenn du nahe an Road Town ein paar Stunden ans Wasser willst.`,
 vor:["Peg Legs, Strandbar mit Blick auf den Kanal","Kleiner Strand zum Baden","Spring Regatta Ende März bis Anfang April"],
 src:[["Nanny Cay","https://nannycay.com/"], RTU.tx, ["BVI Spring Regatta","https://bvispringregatta.org"]]},

{k:"brandywine", n:"Brandywine Bay", c:["strand"], lat:18.41620, lon:-64.58538, d:1, q:"Brandywine Bay Beach, Tortola",
 pt:{min:12, how:[["🚕","Taxi nach Osten an der Küste entlang, Preis vorher erfragen"]]},
 car:{min:12, park:"Parkplatz am Strand."},
 x:`Der nächste ordentliche Strand von Road Town aus: eine kleine, geschützte Bucht mit flachem, ruhigem Wasser. Gut für Kinder und für ein schnelles Bad. Oberhalb liegt Brandywine Estate, eines der besten Restaurants der Insel mit Blick aufs Meer.`,
 vor:["Kurzer Badestopp nahe der Stadt","Brandywine Estate für ein Abendessen mit Aussicht","Auf dem Weg: Kirchenruine St. Phillip's in Kingstown"],
 src:[["Fodor's: Restaurants auf Tortola","https://www.fodors.com/world/caribbean/british-virgin-islands/tortola/restaurants"], RTU.tx]},

{k:"josiahs", n:"Josiah's Bay & Lambert Beach", c:["strand"], lat:18.45065, lon:-64.58085, d:2, q:"Lambert Beach, Tortola",
 pt:{min:30, how:[["🚕","Taxi ans östliche Ende der Nordküste, Preis und Rückfahrt vorher vereinbaren"]]},
 car:{min:30, park:"An beiden Stränden möglich, die Zufahrten sind steil."},
 x:`Zwei weite Strände im Nordosten, an denen du oft fast allein bist. Josiah's Bay ist wild und bei Surfern beliebt, hier gibt es Strömungen. Lambert Beach liegt vor einem Hotel und ist breiter und ruhiger.`,
 vor:["Josiah's Bay: Wellen und Strömung, nur für gute Schwimmer","Lambert Beach: öffentlich zugänglich, auch wenn das Hotel Pause macht","Schatten und Wasser selbst mitbringen"],
 src:[RTU.fo, RTU.fr, RTU.tx]},

{k:"trellis", n:"Trellis Bay & Beef Island", c:["dorf","strand"], lat:18.44587, lon:-64.53572, d:2, q:"Trellis Bay Market, Beef Island",
 pt:{min:30, how:[["🚕","Taxi Richtung Flughafen, 40 $ allein, 25 $ pro Person zu zweit, 20 $ ab drei"]]},
 car:{min:30, park:"Am Strand oder am Flughafen. Eine kleine Brücke führt nach Beef Island."},
 x:`Trellis Bay liegt direkt neben dem Flughafen und ist trotzdem gemütlich: ein Strand mit Cafés, Booten und der Werkstatt des Künstlers Aragorn. Einmal im Monat steigt hier die berühmte Vollmondparty. Gleich um die Ecke liegt Long Bay, ein schöner Badestrand.`,
 l:`Beef Island soll so heißen, weil hier früher Rinder gehalten wurden. Eine kurze Brücke verbindet die Insel mit Tortola.

An der Trellis Bay arbeitet Aragorn Dick-Read, ein Bildhauer und Metallkünstler. Bekannt sind seine großen Feuerkugeln aus Stahl. In das Metall sind Figuren geschnitten, die im Feuerschein zu tanzen beginnen.

Bei der Vollmondparty stehen die Kugeln im flachen Wasser und brennen, dazu gibt es Musik, Grillstände und Moko Jumbies, die traditionellen Tänzer auf Stelzen. Los geht es am frühen Abend, und Familien sind genauso dabei wie Segler. Der Termin liegt nicht immer genau auf dem Vollmond, frag also vorher nach.

Hurrikan Irma zerstörte 2017 fast die ganze Bucht. Manches ist bis heute nicht wieder aufgebaut, etwa das Restaurant auf der kleinen Insel Bellamy Cay in der Mitte der Bucht.`,
 vor:["Werkstatt von Aragorn mit Kunst und Töpferei","Vollmondparty einmal im Monat, ab etwa 18 Uhr","Long Bay auf Beef Island zum Baden und Schnorcheln","Fähre nach Virgin Gorda, ca. 20–30 Min."],
 src:[["BVI Tourism: Full Moon Party","https://www.bvitourism.com/EVENTS/full-moon-party-trellis-bay-market"], ["Cruising World: Full Moon Bash at Trellis Bay","https://www.cruisingworld.com/full-moon-bash-trellis-bay/"], RTU.fo, RTU.w("Beef Island")]},

/* ---- Virgin Gorda ---- */
{k:"baths", n:"The Baths (Virgin Gorda)", c:["natur","strand","insel"], lat:18.43055, lon:-64.44538, d:3, q:"The Baths National Park, Virgin Gorda",
 sn:"Im Winter kann hohe Dünung das Baden unmöglich machen. Dann können Strand und Höhlen gesperrt sein.",
 pt:{min:45, u:["Fährplan ansehen","https://www.bvitourism.com/ferry-schedules"], how:[...RTF, ["🚕","Taxi zu The Baths, ca. 10 Min., 10 $ allein, 8 $ pro Person ab zwei"]]},
 x:`Das Wahrzeichen der Britischen Jungferninseln: haushohe Granitfelsen liegen am Strand übereinander und bilden Höhlen, Grotten und Becken mit klarem Wasser. Ein Weg führt mitten hindurch bis zur Devil's Bay. Der Eintritt kostet zehn Dollar, für Kinder fünf.`,
 l:`Diese Felsen sind nicht vom Himmel gefallen, auch wenn es so aussieht. Geschmolzenes Gestein kühlte tief unter der Erde ganz langsam ab und wurde zu Granit. Erst als das Gestein darüber verwittert war, kam er ans Licht. Die Erosion spaltete ihn in Blöcke und rundete sie ab. Die größten sind etwa zwölf Meter lang.

Vom Eingang gehst du etwa zehn Minuten durch Kakteen und Büsche hinunter zum Strand. Dort beginnt der Weg durch die Höhlen. Du kletterst über Holzleitern, hältst dich an Seilen fest, watest durch knietiefes Wasser und stehst plötzlich in einer Grotte, in die das Licht von oben fällt.

Nach etwa 15 bis 20 Minuten öffnen sich die Felsen, und du stehst an der Devil's Bay, einem kleinen Strand wie aus dem Prospekt.

Der wichtigste Tipp: Nimm eine der ersten Fähren. Ab dem späten Vormittag kommen die Gruppen von den Kreuzfahrtschiffen, dann staut es sich in den Höhlen. Am Nachmittag wird es wieder ruhiger.`,
 vor:["Weg durch die Höhlen zur Devil's Bay, 15 bis 20 Min.","Badeschuhe mit gutem Halt und eine wasserdichte Tasche","Zuletzt 8.30 bis 16.30 Uhr geöffnet","Top of the Baths: Lokal mit Aussicht am Eingang"],
 src:[RTU.w("The Baths"), ["BVI Tourism: The Baths National Park","https://www.bvitourism.com/baths-national-park"], RTU.vg]},

{k:"springbay", n:"Spring Bay (Virgin Gorda)", c:["strand","insel"], lat:18.43264, lon:-64.44527, d:3, q:"Spring Bay National Park, Virgin Gorda",
 pt:{min:45, u:["Fährplan ansehen","https://www.bvitourism.com/ferry-schedules"], how:[...RTF, ["🚕","Taxi zur Spring Bay, ca. 10 Min., 10 $ allein, 8 $ pro Person ab zwei"]]},
 x:`Gleich neben The Baths liegen die gleichen Riesenfelsen, aber mit viel weniger Menschen. Zwischen den Blöcken gibt es ein natürliches Becken, das die Einheimischen The Crawl nennen. Sehr gut zum Schnorcheln und für Kinder.`,
 vor:["Schnorcheln zwischen den Felsen","Gut mit The Baths am selben Tag zu verbinden","Schatten und Wiese für ein Picknick"],
 src:[RTU.vg, RTU.w("Virgin Gorda")]},

{k:"copper", n:"Copper Mine & Spanish Town", c:["dorf","insel"], lat:18.43282, lon:-64.42428, d:3, q:"Copper Mine National Park, Virgin Gorda",
 pt:{min:45, u:["Fährplan ansehen","https://www.bvitourism.com/ferry-schedules"], how:[...RTF, ["🚕","Taxi zur Copper Mine, ca. 10 Min., 10 $ allein, 8 $ pro Person ab zwei"]]},
 x:`An der wilden Südostküste von Virgin Gorda stehen Schornstein und Mauern einer Kupfermine aus dem 19. Jahrhundert. Bergleute aus Cornwall förderten hier das Erz. Der Blick auf die Brandung ist großartig.`,
 l:`Eine Mine in der Karibik, das wirkt fast unwirklich. Um 1838 kamen Bergleute aus Cornwall im Südwesten Englands hierher, weil sie Erfahrung mit Kupfer hatten. Eine Dampfmaschine half ihnen bei der Arbeit, ihr Maschinenhaus steht noch als Ruine.

Bis 1862 wurde gefördert. Dann lohnte es sich nicht mehr, und die Männer zogen weiter. Zurück blieben Schornstein, Zisterne und Mauern. Seit 2003 ist das Gelände ein Nationalpark.

Der Wind weht hier kräftig, und unten schlagen die Wellen an die Klippen. Halt Abstand von der Kante und von den Mauern. In Spanish Town, dem Hauptort der Insel, findest du danach Cafés, Läden und den Hafen.`,
 vor:["Ruinen von Schornstein und Maschinenhaus","Blick über die Klippen","Cafés und Läden am Yachthafen in Spanish Town"],
 src:[RTU.w("Copper Mine, Virgin Gorda"), RTU.vg]},

{k:"savannah", n:"Savannah Bay (Virgin Gorda)", c:["strand","insel"], lat:18.46839, lon:-64.41998, d:3, q:"Savannah Bay, Virgin Gorda",
 pt:{min:45, u:["Fährplan ansehen","https://www.bvitourism.com/ferry-schedules"], how:[...RTF, ["🚕","Taxi zur Savannah Bay, ca. 10 Min., 10 $ allein, 8 $ pro Person ab zwei"]]},
 x:`Ein langer, unverbauter Strand mit türkisfarbenem Wasser, und oft sind nur wenige Menschen da. Es gibt keine Bar, keine Toiletten und kaum Schatten. Ein Riff vor der Küste lockt Schnorchler an.`,
 vor:["Wasser, Essen und Sonnenschutz mitbringen","Taxi für die Rückfahrt fest verabreden"],
 src:[RTU.vg, RTU.w("Virgin Gorda")]},

{k:"gordapeak", n:"Gorda Peak & North Sound", c:["alm","bahn","insel"], lat:18.48688, lon:-64.40217, d:3, q:"Gorda Peak National Park, Virgin Gorda",
 pt:{min:60, u:["Fährplan ansehen","https://www.bvitourism.com/ferry-schedules"], how:[...RTF, ["🚕","Taxi Richtung North Sound, bis Gun Creek oder Leverick Bay 35 $ allein, 20 $ pro Person zu zweit, 15 $ ab drei. Halt am Weg zum Gipfel vereinbaren"]]},
 x:`Der höchste Berg von Virgin Gorda ist rund 418 Meter hoch. Ein kurzer, steiler Weg führt durch Trockenwald zu einem Aussichtspunkt. Unten liegt der North Sound, eine große, geschützte Bucht mit Yachthäfen und den Privatinseln Necker und Moskito.`,
 l:`Der Weg zum Gipfel ist nicht lang, aber steil. Nimm Wasser und feste Schuhe mit und geh nicht in der Mittagshitze.

Oben blickst du über den North Sound. Die flachen Inseln darin sind teuer: Necker Island gehört dem britischen Unternehmer Richard Branson, ebenso ein großer Teil von Moskito Island.

Vom Gun Creek fahren Boote hinüber zum Bitter End Yacht Club und nach Saba Rock, einer winzigen Insel mit Restaurant und Bar. Frag nach dem Fahrplan, bevor du die letzte Fähre nach Tortola verpasst.`,
 vor:["Kurzer, steiler Weg zum Aussichtspunkt","Saba Rock, kleine Insel mit Bar, per Boot","Hog Heaven, Grill mit weitem Blick über die Bucht"],
 src:[["BVI Tourism: Gorda Peak National Park","https://www.bvitourism.com/gorda-peak-national-park"], RTU.vg]},

/* ---- Jost Van Dyke ---- */
{k:"jvd", n:"Jost Van Dyke: Great Harbour", c:["insel","dorf"], lat:18.44340, lon:-64.75331, d:3, q:"Great Harbour, Jost Van Dyke",
 pt:{min:60, u:["Fährplan ansehen","https://www.bvitourism.com/ferry-schedules"], how:RTJ},
 x:`Jost Van Dyke hat nur rund 300 Einwohner, aber mehr berühmte Bars als manche Großstadt. In Great Harbour kommst du an: eine Sandstraße, eine kleine Kirche, Strandlokale und Foxy's Bar, in der seit 1968 gesungen und gefeiert wird.`,
 l:`Die Hauptstraße von Great Harbour ist der Strand. Hier legen die Fähren an, hier stehen Zoll, Kirche und die Lokale nebeneinander.

Foxy Callwood, ein Sohn der Insel, eröffnete seine Bar 1968. Die Segler liebten den Ort, und so wurde daraus eine Legende. An Silvester ist die Bucht voller Boote, denn die Party bei Foxy's ist in der ganzen Karibik bekannt.

Der Name der Insel geht vermutlich auf den Niederländer Joost van Dyk zurück, einen Freibeuter des 17. Jahrhunderts, der die Buchten als Versteck genutzt haben soll. Beweise dafür gibt es kaum. Nach Hurrikan Irma 2017 wurde Foxy's Bar zur Einsatzzentrale der Insel, denn hier gab es noch Strom vom Generator und den einzigen großen Kühlschrank.`,
 vor:["Foxy's Tamarind Bar","Ali Baba's und Corsairs für Fisch und Hummer","Spaziergang über den Hügel zur White Bay, 15 bis 20 Min."],
 src:[RTU.jv, RTU.w("Jost Van Dyke"), RTU.fe]},

{k:"whitebay", n:"Jost Van Dyke: White Bay", c:["strand","insel"], lat:18.44282, lon:-64.76396, d:3, q:"White Bay, Jost Van Dyke",
 pt:{min:70, u:["Fährplan ansehen","https://www.bvitourism.com/ferry-schedules"], how:[...RTJ, ["🚕","Taxi zur White Bay, 20 $ allein, 10 $ pro Person zu zweit, 7 $ ab drei, oder 15–20 Min. zu Fuß über den Hügel"]]},
 x:`Weißer Sand, türkisfarbenes Wasser und eine Reihe von Strandbars: White Bay ist für viele der schönste Strand der Inseln. Hier wurde in der Soggy Dollar Bar der Painkiller erfunden. Einen Steg gibt es nicht, wer mit dem Boot kommt, schwimmt an Land.`,
 l:`Soggy Dollar bedeutet nasser Dollar. Der Name ist wörtlich gemeint. Weil es keinen Anleger gibt, springen die Segler vom Boot und schwimmen zum Strand. Den Drink bezahlen sie mit nassen Scheinen, die dann an einer Leine trocknen.

In den 1970er Jahren mischte man hier zum ersten Mal den Painkiller: Rum, Ananassaft, Orangensaft und Kokoscreme, darüber frisch geriebene Muskatnuss. Heute steht er in Bars auf der ganzen Welt auf der Karte.

Mittags kann es sehr voll und laut werden, vor allem an Tagen mit Kreuzfahrtschiffen. Früh am Morgen oder am späten Nachmittag verstehst du, warum alle hierher wollen.`,
 vor:["Painkiller in der Soggy Dollar Bar","Hendo's Hideout mit Tischen im Schatten","Ivan's Stress Free Bar am ruhigeren Ende"],
 src:[RTU.jv, RTU.pr, RTU.w("Jost Van Dyke")]},

{k:"bubbly", n:"Bubbly Pool & Sandy Spit", c:["natur","insel"], lat:18.45417, lon:-64.73025, d:3, q:"Bubbly Pool, Jost Van Dyke",
 sn:"Bei starkem Wellengang aus Norden gefährlich. Bei ruhigem Meer blubbert es dafür kaum.",
 pt:{min:80, u:["Fährplan ansehen","https://www.bvitourism.com/ferry-schedules"], how:[...RTJ, ["🚕","Taxi in den Osten der Insel, 26 $ allein, 11 $ pro Person ab zwei"],["🚶","Vom Lokal Foxy's Taboo ca. 15 Min. zu Fuß"]]},
 x:`Im Osten von Jost Van Dyke drückt das Meer seine Wellen durch einen Spalt in ein rundes Felsbecken. Dann schäumt und sprudelt es wie in einem Whirlpool. Gleich davor liegt die winzige Sandinsel Sandy Spit, die du nur mit dem Boot erreichst.`,
 vor:["Natürlicher Whirlpool, je nach Wellen","Foxy's Taboo für Mittagessen mit Blick auf Diamond Cay","Sandy Spit und Sandy Cay: Bilderbuchinseln, nur mit dem Boot"],
 src:[RTU.jv, RTU.w("Jost Van Dyke")]},

/* ---- Anegada ---- */
{k:"anegada", n:"Anegada: Hummer, Flamingos, Riff", c:["insel","strand"], lat:18.72174, lon:-64.38093, d:3, q:"Setting Point, Anegada",
 sn:"Die Fähre ab Road Town fährt nur montags, mittwochs und freitags. Plätze vorher reservieren.",
 pt:{min:90, u:["Fährplan ansehen","https://www.bvitourism.com/ferry-schedules"], how:[["⛴️","Schnellfähre ab Road Town über Virgin Gorda, ca. 90 Min., Mo/Mi/Fr um 7 und 15.30 Uhr, zurück um 8.30 und 17 Uhr, etwa 55 $ einfach"],["🛵","Auf der Insel Jeep (75–110 $ am Tag), Roller (50–70 $) oder Taxi"]]},
 x:`Anegada ist anders als alle anderen Inseln hier: flach wie ein Brett, aus Korallenkalk und von einem riesigen Riff umgeben. Dich erwarten endlose leere Strände, wilde Flamingos, seltene Leguane und der berühmte Hummer vom Holzkohlegrill.`,
 l:`Der höchste Punkt liegt nur gut acht Meter über dem Meer. Der spanische Name bedeutet überflutetes Land. Seefahrer sahen die Insel oft erst, wenn es zu spät war. Vor der Küste liegt das Horseshoe Reef, mit rund 29 Kilometern eines der größten Riffe der Karibik, und hunderte Schiffe sind daran zerbrochen.

Rund 450 Menschen leben hier, die meisten im Dorf The Settlement. Dort werden junge Felsenleguane aufgezogen. Diese Art lebt von Natur aus nur auf Anegada und ist vor allem durch verwilderte Katzen bedroht.

In den Salzseen im Westen stehen Flamingos. Bis 1950 waren sie durch Jagd verschwunden, später wurden sie wieder angesiedelt. Vom Aussichtspunkt siehst du sie meist nur als rosa Punkte, also nimm ein Fernglas mit.

Dann fahr an die Nordküste. Loblolly Bay ist gut zum Schnorcheln, Cow Wreck Beach hat eine der entspanntesten Bars der Inseln. Willst du abends Hummer essen, bestell ihn bis etwa 16 Uhr vor.`,
 vor:["Loblolly Bay zum Schnorcheln","Cow Wreck Beach mit Strandbar","Flamingos vom Aussichtspunkt, Fernglas mitnehmen","Aufzuchtstation der Leguane in The Settlement","Hummer am Setting Point, vorher bestellen"],
 src:[RTU.w("Anegada"), ["Fodor's: 11 Gründe für Anegada","https://www.fodors.com/world/caribbean/british-virgin-islands/anegada/experiences/news/photos/11-reasons-to-visit-anegada-in-the-british-virgin-islands"], ["Culture Trip: Ein Tag auf Anegada","https://theculturetrip.com/caribbean/british-virgin-islands/articles/how-to-spend-a-day-on-anegada-in-the-british-virgin-islands"], RTU.fe]},

/* ---- Inseln im Süden ---- */
{k:"norman", n:"Norman Island & The Indians", c:["insel","natur"], lat:18.31797, lon:-64.61312, d:3, q:"Norman Island, British Virgin Islands",
 pt:{min:50, u:["Fährplan ansehen","https://www.bvitourism.com/ferry-schedules"], how:[["🚕","Taxi zur Hannah Bay bei Nanny Cay, ca. 15 Min."],["⛴️","Boot zum Lokal Pirates Bight, ca. 20–30 Min., etwa 20 $. Vorher telefonisch reservieren: +1 284 443 1305"]]},
 x:`Norman Island gilt als Vorbild für die Schatzinsel im Roman von Robert Louis Stevenson. Bewohnt ist sie nicht, aber in der Bucht The Bight liegen Boote, ein Strandlokal und das Partyschiff Willy T. Berühmt sind die Höhlen am Wasser und die Felsnadeln The Indians, beides Traumplätze zum Schnorcheln.`,
 l:`Auf dieser Insel lag wirklich ein Schatz. 1750 rettete sich das spanische Schiff Nuestra Señora de Guadalupe vor einem Sturm an die Küste von North Carolina. Ein Mann namens Owen Lloyd machte sich mit einem Teil der Silbermünzen davon und vergrub sie auf Norman Island. Die Leute von Tortola hörten davon und gruben das Silber wieder aus. Ob Stevenson das wusste, als er seine Schatzinsel schrieb, ist nicht sicher. Auf den Inseln glaubt man gern daran.

An der Westseite öffnen sich drei Höhlen direkt am Wasser. Du kannst mit Maske und Schnorchel ein Stück hineinschwimmen. Draußen im Sonnenlicht wimmelt es von Fischen.

Ein paar Bootsminuten entfernt ragen vier spitze Felsen aus dem Meer. Sie heißen The Indians, weil sie manche an Federschmuck erinnerten. Unter Wasser setzen sie sich als Wände voller Korallen fort. Die Felsen erreichst du nur mit einem Boot, am einfachsten bei einer geführten Schnorcheltour.`,
 vor:["Schnorcheln an den Höhlen und bei The Indians, am besten mit Tour","Pirates Bight, Strandlokal","Willy T, schwimmende Bar in der Bucht"],
 src:[RTU.w("Norman Island"), RTU.fst, ["Fodor's: Norman Island","https://www.fodors.com/world/caribbean/british-virgin-islands/norman-island/things-to-do/sights"], RTU.fe]},

{k:"peter", n:"Peter Island: Deadman's Bay", c:["strand","insel"], lat:18.35787, lon:-64.57076, d:3, q:"Peter Island Resort, British Virgin Islands",
 sn:"Privatinsel mit Luxusresort. Klär vor der Fahrt, ob Tagesgäste willkommen sind und was der Tag kostet, die Angaben dazu widersprechen sich.",
 pt:{min:45, u:["Anreise bei Peter Island","https://www.peterisland.com/about/getting-here"], how:[["🚕","Taxi zum Anleger der Peter-Island-Fähre östlich der Stadt, wenige Minuten"],["⛴️","Fähre des Resorts, ca. 30 Min., nur mit Anmeldung"]]},
 x:`Die private Insel gegenüber von Road Town hat einen der meistfotografierten Strände der Karibik: Deadman's Bay, ein Halbmond mit Palmen und ruhigem Wasser. Nach Hurrikan Irma war das Resort jahrelang geschlossen und wurde neu aufgebaut.`,
 vor:["Deadman's Bay mit Palmen","Vorher anrufen und Tagesbesuch bestätigen lassen"],
 src:[["Peter Island: Anreise","https://www.peterisland.com/about/getting-here"], RTU.w("Peter Island")]},

{k:"cooper", n:"Cooper Island", c:["insel","rum"], lat:18.38576, lon:-64.51257, d:3, m:[1,2,3,4,5,6,7,11,12], q:"Cooper Island Beach Club, British Virgin Islands",
 sn:"Keine öffentliche Fähre. Der Beach Club macht von August bis Oktober Pause.",
 pt:{min:60, u:["Cooper Island Beach Club","https://cooperislandbeachclub.com/"], how:[["⛵","Nur mit Tagestour, Mietboot oder Wassertaxi, je nach Boot ca. 45–60 Min."]]},
 x:`Eine kleine Insel mit einem einzigen Ziel: dem Cooper Island Beach Club in der Manchioneel Bay. Er hat ein Restaurant, eine eigene kleine Brauerei und eine Rumbar mit über 280 Sorten. In der Bucht siehst du beim Schnorcheln oft Schildkröten.`,
 vor:["Rumbar mit über 280 Sorten und eigenes Bier","Schnorcheln in der Manchioneel Bay","Ein beliebter Halt bei Segeltouren"],
 src:[["Caribbean Journal: Cooper Island (2026)","https://www.caribjournal.com/2026/09/20/british-virgin-islands-cooper-island/"], ["Cooper Island Beach Club","https://cooperislandbeachclub.com/"], RTU.w("Cooper Island (British Virgin Islands)")]},

{k:"rhone", n:"Wrack der RMS Rhone & Salt Island", c:["natur","insel"], lat:18.36891, lon:-64.53456, d:3, q:"RMS Rhone, Salt Island, British Virgin Islands",
 pt:{min:60, u:["Mehr zum Wrack (Wikipedia, englisch)","https://en.wikipedia.org/wiki/RMS_Rhone"], how:[["🤿","Nur mit Tauch- oder Schnorcheltour ab Road Town, Nanny Cay oder Soper's Hole"]]},
 x:`1867 zerbrach der britische Postdampfer RMS Rhone in einem Hurrikan an den Felsen von Salt Island. Nur 25 Menschen überlebten. Heute gilt das bewachsene Wrack als einer der besten Tauchplätze der Karibik. Teile siehst du schon beim Schnorcheln.`,
 l:`Die Rhone war ein modernes Schiff, schnell und elegant, mit Dampfmaschine und Segeln. Am 29. Oktober 1867 lag sie vor Peter Island, als das Barometer fiel. Die Hurrikansaison galt eigentlich schon als vorbei.

Der Kapitän wartete die erste Hälfte des Sturms vor Anker ab. In der Ruhe des Auges versuchte er, das offene Meer zu erreichen. Doch dann kam der Wind aus der anderen Richtung zurück und drückte das Schiff auf die Felsen von Salt Island. Der Rumpf zerbrach, und die Rhone sank in kürzester Zeit. Von rund 145 Menschen an Bord überlebten nur etwa 25. Viele Opfer liegen in einem Massengrab auf Salt Island.

Der Bug liegt heute in etwa 24 Metern Tiefe, das Heck in rund neun Metern. Seit 1980 ist das Wrack ein geschützter Meerespark.

Auf Salt Island selbst wurde lange Meersalz geerntet. Als symbolische Pacht ging jedes Jahr ein Pfund davon an die britische Krone. 2015 brachte der Gouverneur es Königin Elisabeth II. persönlich nach London.`,
 vor:["Tauchen am Bug (24 m) und am Heck (9 m)","Schnorchler sehen den flachen Teil am Heck","Nichts anfassen und nichts mitnehmen, das ist ein Schutzgebiet"],
 src:[RTU.w("RMS Rhone"), RTU.w("Salt Island, British Virgin Islands")]}
 ],

 /* ---- Essen & Trinken: Fodor's Choice und unsere Tipps ---- */
 food: [
  {k:"bananakeet", n:"Bananakeet Café", kind:"gast", a:"Carrot Bay", lat:18.41664, lon:-64.67023, near:"carrot", g:[RTFC], s:"Karibische Fusionsküche am Pool eines kleinen Hotels hoch über der Nordküste. Der Platz für den Sonnenuntergang."},
  {k:"sugarmill", n:"Sugar Mill Restaurant", kind:"fein", a:"Apple Bay", lat:18.40182, lon:-64.67668, near:"carrot", g:[RTFC], s:"Romantisches Abendessen in den Steinmauern einer alten Zuckermühle, französisch inspirierte Küche. Reservieren unter +1 284 344 8612."},
  {k:"brandywineestate", n:"Brandywine Estate", kind:"fein", a:"Brandywine Bay", lat:18.41700, lon:-64.58430, near:"brandywine", g:[RTFC], s:"Mediterranes Bistro mit Tapas bei Kerzenlicht und Blick auf den Kanal, nur wenige Minuten östlich von Road Town."},
  {k:"omars", n:"Omar's Coffee House", kind:"cafe", a:"Soper's Hole", lat:18.38515, lon:-64.70206, near:"sopers", g:[RTFC], s:"Kaffee, Frühstück und Brunch am Hafen von Soper's Hole, manchmal mit Livemusik. Gut vor der Fähre nach Jost Van Dyke."},
  {k:"cocomaya", n:"CocoMaya", kind:"fein", a:"Spanish Town, Virgin Gorda", lat:18.44363, lon:-64.43989, near:"springbay", g:[RTFV], s:"Asiatische Küche mit Sushi und kleinen Tellern direkt am Strand, mit Feuerstellen und Spielen im Sand."},
  {k:"hogheaven", n:"Hog Heaven", kind:"gast", a:"North Sound, Virgin Gorda", lat:18.49445, lon:-64.40012, near:"gordapeak", g:[RTFV], s:"Einfacher Holzbau am Hang mit gegrilltem Schweinefleisch, Fisch und Conch. Dazu einer der besten Ausblicke der Inseln."},

  {k:"myetts", n:"Myett's", kind:"strand", a:"Cane Garden Bay", lat:18.42582, lon:-64.65721, near:"cgb", tip:1, s:"Strandbar mit Garten, karibischer Küche und oft Livemusik am Nachmittag."},
  {k:"quitos", n:"Quito's", kind:"strand", a:"Cane Garden Bay", lat:18.42755, lon:-64.65732, near:"cgb", tip:1, s:"Das Lokal des Reggaesängers Quito Rymer am nördlichen Ende des Strands. Frag, an welchem Abend live gespielt wird."},
  {k:"paradise", n:"Paradise Club", kind:"strand", a:"Cane Garden Bay", lat:18.42737, lon:-64.65719, near:"cgb", tip:1, s:"Karibisches Frühstück, Pizza und Partys am Strand."},
  {k:"indigo", n:"Indigo Beach House", kind:"strand", a:"Cane Garden Bay", lat:18.42336, lon:-64.65841, near:"cgb", tip:1, s:"Kleine Teller und Tacos am ruhigeren Südende der Bucht, etwas moderner als die anderen."},
  {k:"stoutts", n:"Stoutt's Lookout", kind:"gast", a:"Windy Hill, über Cane Garden Bay", lat:18.41633, lon:-64.66808, near:"cgb", add:[5,5], tip:1, s:"Bar und Grill an der Straße hoch über der Bucht. Der Blick auf Cane Garden Bay ist der eigentliche Grund für den Stopp."},
  {k:"nicoles", n:"Nicole's Beach Bar", kind:"strand", a:"Brewers Bay", lat:18.43952, lon:-64.64876, near:"brewers", tip:1, s:"Einfache Strandbar, praktisch das einzige Lokal in der Bucht. Bargeld mitnehmen."},
  {k:"sebastians", n:"Sebastian's Seaside Grill", kind:"strand", a:"Apple Bay", lat:18.39859, lon:-64.68239, near:"carrot", tip:1, s:"Meeresfrüchte und Burger auf einer Terrasse direkt an den Wellen, am Wochenende Brunch."},
  {k:"nigels", n:"Nigel's Boom Boom Beach Bar", kind:"strand", a:"Smuggler's Cove", lat:18.39387, lon:-64.70099, near:"smugglers", tip:1, s:"Kleine Bude unter Bäumen mit kalten Getränken und einfachem Essen vom Grill."},
  {k:"pussersland", n:"Pusser's Landing", kind:"gast", a:"Soper's Hole", lat:18.38486, lon:-64.70130, near:"sopers", tip:1, s:"Pub-Küche auf einer großen Terrasse am Hafen, dazu der Painkiller."},
  {k:"peglegs", n:"Peg Legs", kind:"strand", a:"Nanny Cay", lat:18.40026, lon:-64.63466, near:"nanny", tip:1, s:"Strandlokal auf Stelzen mit Burgern, Pasta und Meeresfrüchten, nur rund 12 Minuten von Road Town."},
  {k:"mongoose", n:"Loose Mongoose", kind:"strand", a:"Trellis Bay", lat:18.44437, lon:-64.53315, near:"trellis", tip:1, s:"Strandlokal am Ende der Trellis Bay mit Brunch und Meeresfrüchten. Gut, um auf den Flug zu warten."},
  {k:"redrock", n:"Red Rock", kind:"gast", a:"East End", lat:18.44036, lon:-64.56010, near:"trellis", tip:1, s:"Restaurant am Wasser im Osten der Insel, beliebt bei Seglern und Einheimischen."},
  {k:"topbaths", n:"Top of the Baths", kind:"gast", a:"The Baths, Virgin Gorda", lat:18.42946, lon:-64.44246, near:"baths", tip:1, s:"Restaurant mit kleinem Pool und Blick über die Inseln, direkt am Eingang zu The Baths."},
  {k:"maddog", n:"Mad Dog", kind:"cafe", a:"The Baths, Virgin Gorda", lat:18.42935, lon:-64.44196, near:"baths", tip:1, s:"Luftige kleine Bar an der Straße zu The Baths, bekannt für Piña Colada und Sandwiches."},
  {k:"fischers", n:"The Reef at Fischer's Cove", kind:"strand", a:"Spanish Town, Virgin Gorda", lat:18.44515, lon:-64.43935, near:"copper", tip:1, s:"Offenes Lokal am Meer mit Fisch, Burgern und Pizza, zu Fuß vom Fährhafen."},
  {k:"sabarock", n:"Saba Rock", kind:"gast", a:"North Sound, Virgin Gorda", lat:18.50337, lon:-64.35782, near:"gordapeak", add:[20,0], tip:1, s:"Restaurant und Bar auf einer winzigen Felseninsel im North Sound, nur mit dem Boot erreichbar."},
  {k:"foxys", n:"Foxy's Tamarind Bar", kind:"strand", a:"Great Harbour, Jost Van Dyke", lat:18.44455, lon:-64.74865, near:"jvd", tip:1, s:"Legendäre Strandbar seit 1968, mit eigenem Bier und Livemusik. Am Wochenende oft Grillabend."},
  {k:"alibabas", n:"Ali Baba's", kind:"strand", a:"Great Harbour, Jost Van Dyke", lat:18.44529, lon:-64.75045, near:"jvd", tip:1, s:"Hummer und ganzer Fisch vom Grill, direkt am Strand. Hummer früh am Tag bestellen."},
  {k:"soggy", n:"Soggy Dollar Bar", kind:"strand", a:"White Bay, Jost Van Dyke", lat:18.44319, lon:-64.76382, near:"whitebay", tip:1, s:"Hier wurde der Painkiller erfunden. Mittags voll, am späten Nachmittag schöner."},
  {k:"hendos", n:"Hendo's Hideout", kind:"strand", a:"White Bay, Jost Van Dyke", lat:18.44314, lon:-64.76359, near:"whitebay", tip:1, s:"Etwas gepflegter als die Nachbarn, mit guter Küche und Tischen im Schatten."},
  {k:"taboo", n:"Foxy's Taboo", kind:"strand", a:"Diamond Cay, Jost Van Dyke", lat:18.44968, lon:-64.72672, near:"bubbly", tip:1, s:"Ruhiger Ableger von Foxy's im Osten der Insel, idealer Start für den Weg zum Bubbly Pool."},
  {k:"potters", n:"Potter's by the Sea", kind:"strand", a:"Setting Point, Anegada", lat:18.72348, lon:-64.38182, near:"anegada", tip:1, s:"Hummer vom Holzkohlegrill mit den Füßen im Sand. Bis zum Nachmittag vorbestellen."},
  {k:"cowwreck", n:"Cow Wreck Beach Bar", kind:"strand", a:"Cow Wreck Beach, Anegada", lat:18.74545, lon:-64.40187, near:"anegada", add:[20,0], tip:1, s:"Strandbar an einem kilometerlangen, fast leeren Strand, mit Conch Fritters und Hummer."},
  {k:"piratesbight", n:"Pirates Bight", kind:"strand", a:"The Bight, Norman Island", lat:18.31797, lon:-64.61312, near:"norman", tip:1, s:"Strandlokal in der Ankerbucht, mit eigenem Boot ab Hannah Bay. Reservieren, dann fährt das Boot auch."},
  {k:"coopercl", n:"Cooper Island Beach Club", kind:"gast", a:"Cooper Island", lat:18.38576, lon:-64.51257, near:"cooper", m:[1,2,3,4,5,6,7,11,12], tip:1, s:"Restaurant, Rumbar und kleine Brauerei am Wasser. Reservieren, wenn du mit dem Boot kommst."}
 ]
};
RT.around.trips.forEach(t => { const r = Math.PI/180, a = (t.lat-18.4189)*r, b = (t.lon+64.6181)*r*Math.cos(18.42*r); t.km = Math.max(1, Math.round(6371*Math.hypot(a, b))); });
