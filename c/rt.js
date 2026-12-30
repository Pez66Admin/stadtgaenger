/* Stadtgänger: Stadtdaten Road Town, aus quelle/cities/rt-1-orte.js, quelle/cities/rt-2-info.js, quelle/cities/rt-3-fuehrer.js, quelle/cities/rt-5-reise.js, quelle/cities/rt_umgebung.js (build.py, Audit B4) */
(function(){ const PREPARED = {push(){}};
/* ---------- Road Town (Tortola, Britische Jungferninseln): Orte (fertig vorbereitete Stadt, Audio-Präfix "rt-") ----------
   Recherche 30.12.2026 mit dem festen Quellen-Mix: BVI Tourism, Regierung der Virgin Islands (gov.vg), lokale Zeitungen
   (BVI Beacon, Virgin Islands News Online), Wikipedia, Fodor's, Frommer's, Lonely Planet, Wikivoyage. Koordinaten aus
   OpenStreetMap (Workflows „Orte prüfen“ und „Orte in OSM suchen“, quelle/check-rt*.json, osm-near-rt*.json).
   Nur ungefähr: Crafts Alive Village und Sunny Caribbee (nicht in OpenStreetMap, Lage nach Beschreibung).
   Seit Hurrikan Irma (2017) geschlossen und darum nicht als Ort aufgenommen: Lower Estate Sugar Works Museum; beim
   Folk Museum ist der Stand unklar. Fort George liegt auf Privatgrund. Preise und Zeiten nur als Richtwert.
   Feld o = weitere Quellen, daraus wird p.src. */
const RT_TS = ["BVI Tourism: Historische Orte", "https://www.bvitourism.com/about/historic-sites"];
const RT_FO = ["Fodor's: Sights in Tortola", "https://www.fodors.com/world/caribbean/british-virgin-islands/tortola/things-to-do/sights"];
const RT_WV = ["Wikivoyage: Road Town", "https://de.wikivoyage.org/wiki/Road_Town"];
const RT_IN = ["The BVI Insider: Geschichtspfad auf Tortola", "https://thebviinsider.com/a-day-on-tortolas-history-trail/"];
const RT_GP = name => ["GPSmyCity: " + name[0], "https://www.gpsmycity.com/" + name[1]];
const RT = {
  id: "rt", name: "Road Town", gq: "Road Town, Tortola", region: "Tortola, Britische Jungferninseln",
  alias: ["Roadtown", "Tortola", "Road Town Tortola", "Britische Jungferninseln", "British Virgin Islands", "BVI"],
  center: [18.4214, -64.6180], prep: 1,
  catNames: {tempel: "Kirchen", kolonial: "Forts & Kolonialzeit", museum: "Museen", streetart: "Denkmäler", essen: "Läden & Genuss", viertel: "Straßen & Hafen", spaziergang: "Parks & Gärten", aussicht: "Aussicht"},
  transport: [{n: "Taxi", min: 1, max: 20, gm: "driving"}],
  intro: "Road Town ist die kleine Hauptstadt der Britischen Jungferninseln und liegt an einer tiefen Bucht im Süden von Tortola. An der Main Street stehen bunte Holzhäuser, Kirchen und ein altes Gefängnis, am Wasser liegen Yachten, Fähren und Kreuzfahrtschiffe. Die Sehenswürdigkeiten schaffst du in einem halben Tag. Danach warten Strände, Regenwald und die Nachbarinseln.",
  pois: [
{id:1, q:"Main Street, Road Town, Tortola", n:"Main Street", c:"viertel", lat:18.42153, lon:-64.61933, m:30, r:3, sc:1,
 o:[RT_TS, RT_GP(["Main Street","attractions/main-street-63346.html"]), RT_IN],
 s:"Die alte Hauptstraße ist schmal, bunt und gemütlich. Hier stehen kleine westindische Holzhäuser neben Kirchen, dem Gefängnismuseum und Geschäften. Früher verlief die Küste gleich dahinter.",
 t:"Am schönsten an einem Werktag am Vormittag. Am Wochenende können Läden und Museum zu sein. Achte auf Autos, die Straße ist schmal.",
 l:`## Auf der Straße
Du gehst durch das älteste Stück von Road Town. Die Main Street ist eng, denn sie entstand lange vor dem Auto. Links und rechts stehen kleine Häuser in Pastellfarben, viele aus Holz auf einem Sockel aus Stein. Achte auf die Fensterläden: Sie schützen vor Sonne und, wichtiger noch, vor Hurrikans.

Das Wasser siehst du von hier nicht mehr. Früher war das anders. Das alte Zollhaus, in dem heute ein Café ist, hatte das Meer direkt an der Rückwand. Alles, was dahinter liegt, also Hafenstraße, Banken und Yachthafen, wurde erst im 20. Jahrhundert aufgeschüttet.
## Was du entlang der Straße findest
Auf wenigen hundert Metern liegt fast die ganze Geschichte der Insel beieinander: der frühere Marktplatz, heute Sir Olva Georges Plaza, die anglikanische Kirche St. George's, das alte Gefängnis und die Methodistenkirche. Diese Nachbarschaft ist kein Zufall. Verwaltung, Kirche und Strafe gehörten in der Kolonialzeit eng zusammen.

1853 brannte ein großer Teil der Stadt nieder. Auslöser war ein Protest gegen eine höhere Viehsteuer, der in einen Aufstand umschlug. Darum sind die meisten Häuser jünger, als sie aussehen.`},

{id:2, q:"Her Majesty's Prison Museum, Road Town, Tortola", n:"HM Prison Museum", c:"museum", lat:18.42180, lon:-64.62040, m:45, r:3, sc:1,
 o:[["BVI Beacon: So many stories in a dozen cells","https://www.bvibeacon.com/so-many-stories-in-a-dozen-cells/"], ["Virgin Islands News Online: Eröffnung","https://virginislandsnewsonline.com/en/news/old-hm-prison-museum-opens"], RT_FO],
 s:"Das alte Gefängnis mit seinen dicken Steinmauern gilt als eines der ältesten Gebäude der Stadt. Seit Dezember 2016 ist es ein Museum mit Zellen, Galgen-Geschichte und Führungen.",
 t:"Zuletzt Montag bis Freitag 8.30 bis 14.30 Uhr, Führungen um 9, 11 und 13 Uhr, Eintritt etwa 5 Dollar. Am Wochenende meist zu, außer wenn ein Schiff im Hafen liegt.",
 l:`## Vor der Mauer
Hinter dieser Mauer saßen fast zweihundert Jahre lang Menschen ein, bis in die 1990er Jahre. Lokale Quellen datieren das Gefängnis auf 1774 oder 1775, der Reiseführer Fodor's hält die heutigen Gebäude für jünger. Die Mauern sind etwa einen halben Meter dick. Bei einem Aufstand oder Hurrikan war das der sicherste Bau weit und breit.
## In den Zellen
1887 gab es hier zwölf Zellen. Sie liegen eng um einen Hof, mit kleinen Fenstern und schweren Türen. Die letzte Hinrichtung fand 1974 statt. Später zog das Gefängnis um, und im Dezember 2016 öffnete das Museum. Nimm dir Zeit für eine Führung, denn viele Geschichten stehen nicht auf den Tafeln.
## Der Fall Arthur Hodge
Der bekannteste Name in der Geschichte des Hauses ist Arthur Hodge. Er besaß die Plantage Belle Vue und saß im Rat der Insel. Im April 1811 verurteilte ihn ein Gericht, weil er den versklavten Prosper zu Tode misshandelt hatte. Am 8. Mai wurde er nahe beim Gefängnis gehängt. Er gilt als der erste britische Untertan, der wegen Mordes an einem Sklaven hingerichtet wurde. Die Sklaverei selbst ging danach noch 23 Jahre weiter.`},

{id:3, q:"St. George's Anglican Church, Main Street, Road Town, Tortola", n:"St. George's Anglican Church", c:"tempel", lat:18.42156, lon:-64.62022, m:15, r:2, sc:1,
 o:[RT_GP(["St. Georges Anglican Church","tours/road-town-introduction-walking-tour-7049.html"]), RT_TS, ["Virgin Islands News Online: Verkündung von 1834","https://virginislandsnewsonline.com/en/news/the-proclamation-was-not-first-read-sunday-morning-well-mrs-eileen-parsons-obe"]],
 s:"Die weiße Kirche mit roten Akzenten steht erhöht über der Main Street, dreizehn Stufen führen hinauf. Die Gemeinde stammt aus dem 18. Jahrhundert, der Bau wurde nach einem Hurrikan 1819 erneuert.",
 t:"Willst du sonntags zum Gottesdienst, zieh dich ordentlich an. Strandkleidung passt hier nicht.",
 l:`## Vor der Kirche
Die Kirche St. George's gehört zu den ältesten Gemeinden der Insel. Ein erster Bau stand hier schon im 18. Jahrhundert. 1819 zerstörte ihn ein schwerer Hurrikan, danach bauten die Menschen neu. So ist das mit fast jedem alten Haus in Road Town: Der Wind baut immer mit.
## Ein Ort der Politik
Die Kirche war nicht nur zum Beten da. Zeitweise tagte hier das Parlament der Insel, der Legislative Council, weil es kein eigenes Gebäude hatte.

Und hier wurde wohl auch die wichtigste Nachricht der Inselgeschichte verlesen. Am 1. August 1834 endete die Sklaverei. Die Lehrerin und frühere Ministerin Eileene Parsons sagt, die Verkündung sei zuerst von den Kanzeln der anglikanischen und der methodistischen Kirche gekommen, nicht am Sunday Morning Well, wie es oft heißt.`},

{id:4, q:"Methodist Church, Main Street, Road Town, Tortola", n:"Methodistenkirche", c:"tempel", lat:18.42176, lon:-64.62083, m:10, r:1, sc:0,
 o:[RT_TS, ["Virgin Islands News Online: Verkündung von 1834","https://virginislandsnewsonline.com/en/news/the-proclamation-was-not-first-read-sunday-morning-well-mrs-eileen-parsons-obe"]],
 s:"Die Methodisten prägten die Inseln stark, vor allem unter den versklavten und befreiten Menschen. Nach einem Hurrikan wurde ihre Kirche an der Main Street wieder aufgebaut und 1926 geweiht.",
 t:"Meist nur von außen zu sehen, außer rund um die Gottesdienste am Sonntag.",
 l:`Nur ein paar Schritte vom Gefängnis steht die Kirche der Methodisten. Ihre Missionare predigten in der Karibik früh auch für versklavte Menschen, und so wurde die Kirche für viele Familien auf Tortola zur Heimat. Bis heute gehören die Methodisten zu den großen Kirchen der Inseln.

Nach einem Hurrikan wurde die Kapelle wieder aufgebaut und 1926 geweiht. Zwei Jahre vorher hatte der Hurrikan von 1924 auf Tortola schwere Schäden hinterlassen, auch das Haus des Gouverneurs wurde damals zerstört. Laut der Kulturpolitikerin Eileene Parsons wurde das Ende der Sklaverei 1834 auch von der Kanzel der Methodisten verkündet.`},

{id:5, q:"Sunday Morning Well, Road Town, Tortola", n:"Sunday Morning Well", c:"streetart", lat:18.42471, lon:-64.62291, m:15, r:2, sc:1, g:1,
 o:[RT_TS, ["Virgin Islands News Online: Verkündung von 1834","https://virginislandsnewsonline.com/en/news/the-proclamation-was-not-first-read-sunday-morning-well-mrs-eileen-parsons-obe"], ["BVI Beacon: The truth about emancipation","https://www.bvibeacon.com/the-truth-about-emancipation-part-one/"]],
 s:"Ein alter Brunnen als Symbol der Freiheit: Nach der Überlieferung wurde hier 1834 das Ende der Sklaverei verkündet. Jedes Jahr im August erinnern die Menschen mit einem Gottesdienst daran.",
 t:"Der wichtigste Tag hier ist der Sonntag vor dem ersten Montag im August. Dann beginnt am Brunnen das Fest zur Befreiung.",
 l:`## Am Brunnen
Auf den ersten Blick ist das nur ein kleiner Platz mit einem Brunnen. Für die Menschen der Virgin Islands ist er einer der wichtigsten Orte überhaupt. Der Name erzählt vom Sonntag, dem Tag, an dem sich die Menschen hier versammelten.
## Der 1. August 1834
An diesem Tag trat das Gesetz zur Abschaffung der Sklaverei im britischen Weltreich in Kraft. Auf den Virgin Islands betraf es rund 5.800 Menschen. Die Überlieferung erzählt, dass die Verkündung an diesem Brunnen vorgelesen wurde.

Ob das stimmt, ist umstritten. Die frühere Kulturministerin Eileene Parsons sagt, sie sei zuerst in den Kirchen verlesen worden. Wirklich frei waren die Menschen auch noch nicht: Fast alle mussten weitere Jahre als sogenannte Lehrlinge für ihre alten Herren arbeiten. Trotzdem beginnt das große Fest im August bis heute hier.`},

{id:6, q:"J.R. O'Neal Botanic Gardens, Road Town, Tortola", n:"J.R. O'Neal Botanic Gardens", c:"spaziergang", lat:18.42739, lon:-64.62247, m:60, r:3, sc:1,
 o:[RT_FO, ["Virgin Islands News Online: Neue Eintrittspreise","https://www.virginislandsnewsonline.com/en/news/after-36-years-nptvi-increases-park-entrance-fees/"], RT_WV],
 s:"Der kleine botanische Garten ist die ruhigste Ecke der Stadt: Palmen, Orchideen, Kakteen, Heilpflanzen und ein Seerosenteich. Dazu leben hier Rotfußschildkröten.",
 t:"Eintritt seit November 2026 fünf Dollar, Kinder drei. Komm an einem Werktag am Vormittag, denn beim Wochenende widersprechen sich die Quellen. Mückenschutz hilft.",
 l:`## Im Garten
1986 öffnete dieser botanische Garten. Er trägt den Namen von Joseph Reynold O'Neal, dem Gründer der Nationalparkverwaltung der Inseln. Groß ist er nicht, je nach Quelle zwischen gut einem und knapp zwei Hektar, aber dicht bepflanzt und in Themen aufgeteilt.
## Was du siehst
Such das Orchideenhaus, die Kakteen, den Seerosenteich und das Beet mit Heilkräutern. Mit etwas Glück siehst du auch die Rotfußschildkröten, die im Garten leben.

Hurrikan Irma hat 2017 viele der hohen Palmen gefällt. An manchen Stellen siehst du noch, wo die alten Bäume fehlen.`},

{id:7, q:"Old Government House Museum, Road Town, Tortola", n:"Old Government House Museum", c:"museum", lat:18.41568, lon:-64.61805, m:45, r:3, sc:1,
 wp:["en:Government House, British Virgin Islands"], o:[RT_TS, RT_FO],
 s:"Die weiße Villa am Hang war über Jahrzehnte Wohnsitz der britischen Gouverneure. Heute zeigt das Museum möblierte Räume, Wandmalereien und das Gästebuch mit der Unterschrift der Queen.",
 t:"Montag bis Freitag 9 bis 15 Uhr, BVI Tourism nennt auch Samstag bis 13 Uhr, Fodor's dagegen ein geschlossenes Wochenende. Eintritt etwa 5 Dollar, unter 12 frei.",
 l:`## Vor dem Haus
1924 riss ein Hurrikan das alte Haus des Gouverneurs weg. In den Jahren 1925 und 1926 entstand dieses neue Gebäude, mit schattigen Veranden und Blick über den Hafen. Hier wohnten die Vertreter der britischen Krone bis in die späten 1990er Jahre.
## In den Räumen
Du gehst durch Esszimmer, Salon und Schlafzimmer mit alten Möbeln. Besonders sind die Wandmalereien. Margaret Barwick, die Frau des Gouverneurs der Jahre 1982 bis 1986, malte Pflanzen und Szenen der Inseln direkt auf die Wände.

Im Gästebuch stehen die Unterschriften von Königin Elisabeth II., die 1966 und 1977 zu Besuch war.
## Das neue Haus nebenan
Dann bekam der Gouverneur ein neues Haus gleich daneben. Die alte Villa blieb stehen und wurde 2003 zum Museum. Der Gouverneur vertritt bis heute den König und ist für Verteidigung und Außenpolitik zuständig, alles andere regelt die gewählte Regierung der Inseln.`},

{id:8, q:"Fort Burt Hotel, Road Town, Tortola", n:"Fort Burt", c:"kolonial", lat:18.41338, lon:-64.61483, m:30, r:2, sc:1,
 wp:["en:Fort Burt"], o:[RT_WV, RT_FO],
 s:"Über der Hafeneinfahrt stehen die Reste eines Forts von 1776. Seit den 1950er Jahren ist es in ein Hotel eingebaut. Geblieben sind Mauern, eine Kanone und der weite Blick über Road Harbour.",
 t:"Am schönsten am späten Nachmittag. Unterhalb liegt The Pub direkt am Wasser, gut für ein Getränk danach.",
 l:`## Auf dem Hügel
Von hier überblickst du die ganze Bucht. Genau deshalb steht das Fort an dieser Stelle. Mehrere Reiseführer schreiben, dass schon die Niederländer im 17. Jahrhundert eine Befestigung bauten, belegt ist das kaum. Sicher ist der britische Ausbau von 1776, benannt nach Gouverneur William Mathew Burt.
## Ein Fort ohne Schlacht
Es war die Zeit des amerikanischen Unabhängigkeitskriegs, und in der Karibik kämpften Briten, Franzosen und Spanier um die Zuckerinseln. Geschossen wurde hier im Krieg aber wohl nie. Eine alte Kanone steht noch auf der Veranda.

1953 kaufte der Marineoffizier Christopher Hammersley die Ruine und baute mit seiner Frau das damals einzige Hotel der Insel. Teile der alten Mauern stecken heute in den Gebäuden. Geh höflich an der Rezeption vorbei und frag, ob du dich umsehen darfst.`},

{id:9, q:"Queen Elizabeth II Park, Road Town, Tortola", n:"Queen Elizabeth II Park", c:"spaziergang", lat:18.41519, lon:-64.61680, m:20, r:2, sc:1,
 o:[["Regierung der Virgin Islands: Eröffnung","https://www.bvi.gov.vg/media-centre/queen-elizabeth-ii-park-officially-opens-may-31"], ["Virgin Islands News Online: Park wieder offen","https://virginislandsnewsonline.com/en/news/queen-elizabeth-ii-park-reopened-"], RT_GP(["Queen Elizabeth II Park","attractions/queen-elizabeth-ii-park-63342.html"])],
 s:"Der kleine Park am Wasser hat Bänke, Schatten, einen Spielplatz und den Blick auf die Boote im Hafen. Er wurde im Mai 2016 eröffnet und nach einer Renovierung 2025 wieder geöffnet.",
 t:"Guter Platz für eine Pause zwischen Fährterminal und Old Government House, vor allem mit Kindern.",
 l:`Dieser Park liegt auf halbem Weg zwischen dem Fährhafen und Fort Burt. Am 31. Mai 2016 eröffnete die Regierung hier den neu gestalteten Park, benannt nach Königin Elisabeth II.

Setz dich auf eine Bank und schau auf den Hafen. Draußen vor der Bucht liegt der Sir-Francis-Drake-Kanal, benannt nach dem englischen Seefahrer. Im Hafen siehst du die Segelboote, für die diese Inseln in der ganzen Welt bekannt sind.`},

{id:10, q:"Cyril B. Romney Tortola Pier Park, Road Town", n:"Cyril B. Romney Tortola Pier Park", c:"viertel", lat:18.42336, lon:-64.61475, m:40, r:2, sc:1,
 o:[["Regierung der Virgin Islands: Zehn Jahre Pier Park","https://www.gov.vg/news/cyril-b-romney-tortola-pier-park-celebrates-its-10th-anniversary"], RT_FO, ["Princess Cruises: Hafen von Tortola","https://www.princess.com/blog/tortola-cruise-port"]],
 s:"Am Kreuzfahrthafen liegt ein buntes Einkaufsdorf im karibischen Stil, mit Läden, Lokalen, Bühne und Eis. Hier kommen die meisten Besucher zum ersten Mal an Land.",
 t:"Liegt ein großes Schiff im Hafen, ist es voll und lebendig, sonst sehr ruhig. Prüf den Schiffsplan, wenn du es entspannt magst.",
 l:`## Zwischen den bunten Häusern
Der Pier Park sieht aus wie ein karibisches Dorf, ist aber neu. Die ersten Anleger für Kreuzfahrtschiffe entstanden hier 1994. 2016 eröffnete der große neue Pier mit den Läden. Seit 2019 trägt er den Namen von Cyril B. Romney, der in den 1980er Jahren Regierungschef der Inseln war. Seine Statue steht auf dem Gelände.
## Was die Schiffe bedeuten
Nach Angaben der Regierung kamen 2025 rund 875.000 Kreuzfahrtgäste nach Tortola. Auf den ganzen Britischen Jungferninseln leben nur einige zehntausend Menschen. An einem Tag mit zwei großen Schiffen verdoppelt sich die Zahl der Menschen in Road Town also beinahe.

Am Anleger steht auch das große Willkommensschild, ein beliebtes Fotomotiv mit dem Schiff im Hintergrund.`},

{id:11, q:"Noel Lloyd Positive Action Movement Park, Road Town, Tortola", n:"Noel Lloyd Park", c:"streetart", lat:18.42201, lon:-64.61756, m:15, r:2, sc:1, g:1,
 o:[["Regierung der Virgin Islands: Noel Lloyd Park","https://www.bvi.gov.vg/media-centre/noel-lloyd-positive-action-movement-park-being-restored"], ["Virgin Islands News Online: Noel Lloyd","https://virginislandsnewsonline.com/en/news/noel-lloyd-positive-action-movement"]],
 s:"Der kleine Park ehrt Noel Lloyd. Er führte 1968 den Protest gegen einen Vertrag an, der den ganzen Hafenbereich und den größten Teil von Anegada für 199 Jahre einem Investor überlassen hätte.",
 t:"Such die lebensgroße Statue von Noel Lloyd. Direkt daneben liegt das Crafts Alive Village.",
 l:`## Vor der Statue
Der Mann, der hier in Lebensgröße steht, war kein Politiker und kein General. Noel Lloyd war ein Bürger, der wütend wurde. In den 1960er Jahren hatte die Verwaltung dem britischen Geschäftsmann Ken Bates einen Pachtvertrag gegeben. Er durfte Wickhams Cay, also genau diese Fläche hier, aufschütten und bebauen, dazu vier Fünftel der Insel Anegada. Laufzeit: 199 Jahre.
## Der Protest von 1968
Lloyd und seine Mitstreiter gründeten das Positive Action Movement und gingen auf die Straße. Sie fürchteten, im eigenen Land zu Fremden zu werden. Der Protest hatte Erfolg. Die Regierung kaufte den Vertrag mit einem britischen Kredit zurück.

Ken Bates wurde später in England bekannt, als Besitzer des Fußballclubs Chelsea. Und Wickhams Cay gehört heute der Allgemeinheit. Ohne diesen Protest sähe der Hafen, den du hier siehst, ganz anders aus.`},

{id:12, q:"Crafts Alive Village, Road Town, Tortola", n:"Crafts Alive Village", c:"essen", lat:18.42180, lon:-64.61730, m:25, r:2, sc:1,
 o:[RT_GP(["Spaziergang Road Town","tours/road-town-introduction-walking-tour-7049.html"]), RT_IN],
 s:"Kleine bunte Holzhütten am Hafen, in denen Einheimische Schmuck, Kleidung, Strohtaschen, scharfe Soßen und Andenken verkaufen. Netter als die Läden am Schiffsanleger.",
 t:"Frag nach Dingen, die wirklich auf der Insel gemacht sind, etwa Marmelade, Pfeffersoße oder Muschelschmuck. Nicht immer sind alle Hütten offen.",
 l:`Die Hütten sind den alten westindischen Häuschen nachempfunden: klein, aus Holz und in kräftigen Farben. Hier verkaufen Leute von der Insel direkt an Besucher, ohne große Ladenkette dazwischen.

Im Frühjahr 2025 gab es Streit um rückständige Mieten, und einige Hütten wurden zugesperrt. Es kann also sein, dass nicht alle offen sind. Nicht alles ist auf der Insel hergestellt, also frag nach. Es lohnt sich auch wegen der Gespräche. Beginne sie mit einem freundlichen „Good morning“ oder „Good afternoon“, das ist hier wichtiger als bei uns.`},

{id:13, q:"Village Cay Marina, Road Town, Tortola", n:"Village Cay Marina", c:"aussicht", lat:18.42330, lon:-64.61720, m:25, r:2, sc:1,
 wp:["en:Wickams Cay"], o:[RT_WV],
 s:"Der Yachthafen liegt mitten in der Stadt. Auf den Stegen glänzen Katamarane und Segelyachten, denn Tortola gehört zu den beliebtesten Segelrevieren der Welt.",
 t:"Setz dich zum Sonnenuntergang ins Restaurant am Steg oder in die Bar Watering Hole gleich nebenan.",
 l:`## Am Steg
Wo du jetzt stehst, war früher Wasser mit kleinen Inselchen. Eine davon hieß Wickhams Cay. Ab den 1960er Jahren wurde der Bereich aufgeschüttet, und Road Town wuchs ins Meer hinaus. Banken, Behörden und Yachthafen stehen auf diesem neuen Land.
## Warum hier so viele Boote liegen
Die Britischen Jungferninseln bestehen aus Dutzenden Inseln und Inselchen, die nah beieinander liegen. Meist siehst du schon beim Ablegen dein nächstes Ziel. Dazu weht fast immer ein gleichmäßiger Passatwind. Das macht das Segeln einfach, und so kommen Urlauber aus der ganzen Welt hierher, um ein Boot zu mieten, mit oder ohne Skipper.

2017 traf Hurrikan Irma die Insel mit voller Wucht und zerstörte Häuser, Hotels und Boote. Der Wiederaufbau hat Jahre gedauert.`},

{id:14, q:"Sir Olva Georges Plaza, Road Town, Tortola", n:"Sir Olva Georges Plaza", c:"viertel", lat:18.41928, lon:-64.61866, m:15, r:1, sc:0,
 o:[RT_TS, RT_WV],
 s:"Der alte Marktplatz von Road Town trägt seit 1973 den Namen von Sir Olva Georges. Hier beginnt der schönste Teil der Main Street.",
 t:"Guter Startpunkt für einen Spaziergang, nur wenige Schritte vom Fährterminal entfernt.",
 l:`Bis Anfang der 1970er Jahre war hier der öffentliche Markt. Das Ufer lag damals viel näher, und Waren kamen mit Booten.

1973 wurde der Platz nach Sir Olva Georges benannt, einem Mann, der im öffentlichen Leben der Insel viel bewegt hat. Seit 2010 erinnert ein Denkmal an ihn. Heute sitzt am Platz die Polizei der Virgin Islands. Von hier führt die Main Street nach Norden zu Kirchen und Gefängnis.`},

{id:15, q:"Bougainvillea Clinic, Road Town, Tortola", n:"Road Town Fort (Purple Palace)", c:"kolonial", lat:18.42019, lon:-64.61857, m:10, r:1, sc:0, g:1,
 wp:["en:Road Town Fort"], o:[RT_TS],
 s:"Auf dem kleinen Russell Hill mitten in der Stadt stand einst ein Fort. In den 1960er Jahren baute ein Chirurg darauf eine Klinik, auf der Insel als Purple Palace bekannt.",
 t:"Nur von außen anschauen, es ist kein Museum. Ein Stück der alten Festungsmauer siehst du von der Main Street aus.",
 l:`Road Town hatte in der Kolonialzeit gleich mehrere Forts. Eines stand direkt hier im Zentrum auf einem kleinen Hügel. Es stammt aus dem späten 18. Jahrhundert und schützte die Stadt, als die Küste noch direkt darunter lag.

In den 1960er Jahren errichtete der Arzt Robin Tattersall auf den alten Mauern eine Klinik. Ihr offizieller Name ist Bougainvillea Clinic, nach der Blume. Auf der Insel heißt sie Purple Palace, lila Palast.`},

{id:16, q:"Sunny Caribbee, Waterfront Drive, Road Town, Tortola", n:"Sunny Caribbee Gewürzladen", c:"essen", lat:18.41940, lon:-64.61850, m:20, r:2, sc:1,
 o:[["Sunny Caribbee: Über uns","https://sunnycaribbee.com/service/about/"], RT_GP(["Spaziergang Road Town","tours/road-town-introduction-walking-tour-7049.html"])],
 s:"Seit 1983 mischt die Familie Gunter hier karibische Gewürze, Soßen, Tees und Marmeladen. Der Duft im Laden ist schon den Besuch wert, dazu gibt es Kunst von den Inseln.",
 t:"Der Laden ist umgezogen und liegt jetzt im Arosa House am Waterfront Drive, gegenüber dem Parkplatz am Fährterminal.",
 l:`Wenn du ein Mitbringsel suchst, das wirklich von hier kommt, bist du richtig. 1983 gründete die Familie Gunter den Laden. Es gibt Jerk-Gewürz für Fleisch, scharfe Soßen, Kräutertees und Chutneys.

Viele Reiseführer nennen noch die alte Adresse an der Main Street. Heute findest du es unten am Waterfront Drive, zwischen anderen Geschäften im Arosa House.`},

{id:17, q:"Island Roots Cafe, Main Street, Road Town, Tortola", n:"Altes Zollhaus (Island Roots Café)", c:"essen", lat:18.42059, lon:-64.61817, m:30, r:2, sc:1,
 o:[RT_IN, RT_FO],
 s:"In dem historischen Zollhaus an der Main Street ist heute ein Café. Früher schlugen die Wellen direkt an die Rückwand des Hauses.",
 t:"Perfekt für eine Pause im Schatten. Am Nachmittag und am Wochenende kann zu sein.",
 l:`Hier wurde früher Zoll bezahlt. Es war das ursprüngliche Hafengebäude der Regierung, und das Meer reichte bis an die Rückwand. Heute liegt zwischen dem Haus und dem Wasser eine ganze Straße mit Geschäften, alles auf aufgeschüttetem Land.

Setz dich mit einem Kaffee ans Fenster und stell dir vor, wie hier die Boote anlegten. Besser lässt sich nicht verstehen, wie sehr sich Road Town in den letzten sechzig Jahren verändert hat.`},

{id:18, q:"Pusser's Road Town Pub, Tortola", n:"Pusser's Road Town Pub", c:"essen", lat:18.41989, lon:-64.61815, m:45, r:2, sc:1,
 o:[["Fodor's: Restaurants auf Tortola","https://www.fodors.com/world/caribbean/british-virgin-islands/tortola/restaurants"], ["Wikipedia: Pusser's Rum","https://en.wikipedia.org/wiki/Pusser%27s_Rum"]],
 s:"Der Pub im Stil eines alten Seemannslokals gehört zur Rum-Marke Pusser's, die auf Tortola zu Hause ist. Berühmt ist der Painkiller, ein Cocktail aus Rum, Ananas, Orange, Kokos und Muskat.",
 t:"Der Painkiller kommt in den Stufen 2 bis 4, je nach Menge Rum. Fang mit der 2 an.",
 l:`## Der Rum der Marine
Über dreihundert Jahre lang bekam jeder Matrose der britischen Royal Navy täglich eine Ration Rum. Ausgegeben hat sie der Purser, der Zahlmeister an Bord. Die Matrosen machten daraus Pusser. Am 31. Juli 1970 war Schluss mit dem täglichen Rum. Der Tag heißt bis heute Black Tot Day.

1979 bekam der Unternehmer Charles Tobias die Erlaubnis, den Rum nach der Mischung der Marine zu verkaufen. Seine Firma sitzt bis heute auf den Britischen Jungferninseln.
## Der Painkiller
Der bekannteste Drink der Inseln stammt nicht aus diesem Pub, sondern aus der Soggy Dollar Bar auf der Nachbarinsel Jost Van Dyke. Dort entstand er in den 1970er Jahren. Pusser's hat sich den Namen später als Marke schützen lassen.`},

{id:19, q:"Fort Charlotte, Harrigan's Hill, Tortola", n:"Fort Charlotte", c:"aussicht", lat:18.41350, lon:-64.62330, m:60, r:1, sc:0, g:1,
 wp:["en:Fort Charlotte, Tortola"], o:[RT_WV],
 s:"Hoch über der Stadt, auf rund 280 Metern, liegen die Reste eines Forts von 1794: ein paar Mauern, eine Zisterne und ein Pulvermagazin. Der Blick reicht über Hafen und Nachbarinseln.",
 t:"Nichts für nebenbei: Der Weg ist steil, zugewachsen und führt über Privatland. Frag vorher vor Ort, geh nie allein und nicht in der Mittagshitze.",
 l:`## Auf dem Harrigan's Hill
1794 bauten Ingenieure der britischen Armee hier oben ein Fort, benannt nach Königin Charlotte, der Frau von Georg III. Großbritannien war im Krieg mit dem revolutionären Frankreich, und die Zuckerinseln waren wertvoll.
## Was noch steht
Viel ist es nicht. Du findest einige Mauerreste, eine Zisterne und unterirdische Räume für das Schießpulver. Die Natur hat sich den Rest geholt. Wer es hinauf schafft, versteht aber sofort, warum das Fort hier stand: Kein Schiff konnte sich ungesehen dem Hafen nähern.`},

{id:20, q:"St. Philip's Church ruins, Kingstown, Tortola", n:"St. Phillip's Church, Kingstown", c:"tempel", lat:18.41593, lon:-64.59511, m:25, r:2, sc:0, g:1,
 wp:["en:St. Phillip's Anglican Church (British Virgin Islands)"], o:[RT_TS, RT_IN],
 s:"Die Kirchenruine erinnert an eine besondere Siedlung: Hier lebten ab 1831 freie Afrikaner, die von Sklavenschiffen gerettet worden waren. Um 1840 bauten sie diese Kirche.",
 t:"Liegt etwa drei Kilometer östlich vom Zentrum an der Küstenstraße. Am besten mit dem Taxi auf dem Weg nach Osten anhalten. Das Gelände ist privat, Besucher sind aber willkommen. Die Mauern sind baufällig.",
 l:`## Vor der Ruine
Vier Mauern, leere Fenster, kein Dach. Und doch ist das einer der wichtigsten Orte der Insel. Großbritannien verbot 1807 den Handel mit Sklaven. Danach fing die Marine Sklavenschiffe ab. Die Menschen an Bord brachte sie auch nach Tortola, wo sie zunächst vierzehn Jahre als sogenannte Lehrlinge arbeiten mussten.
## Das Dorf der Befreiten
1831 bekamen sie hier in Kingstown eigenes Land, noch bevor die Sklaverei auf der Insel endete. Sie bauten Häuser, legten Felder an und errichteten um 1840 ihre eigene Kirche.

Auf Tortola heißt es oft, dies sei die älteste erhaltene Kirche freier Schwarzer in ganz Amerika. Das lässt sich schwer beweisen. Sicher ist: Hier bauten sich Menschen, die verschleppt worden waren, ein neues Leben auf. Die Ruine soll Schritt für Schritt gesichert werden.`}
]};
RT.pois.forEach(p => { p.src = [...(p.wp||[]).map(w => { const i = w.indexOf(":"), lang = w.slice(0, i), t = w.slice(i+1); return ["Wikipedia: " + t, "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"))]; }), ...(p.o||[])]; p.chk = "2026-12"; delete p.o; });

/* ---------- Road Town: Stadt-Infos, Viertel, Essen, Termine, Skyline, Anmeldung ---------- */
RT.about = [
{k:"blick", i:"🧭", t:"Auf einen Blick", x:`Road Town ist die Hauptstadt der Britischen Jungferninseln und liegt an einer hufeisenförmigen Bucht im Süden der Insel Tortola. Rund 12.600 Menschen leben hier, gezählt wurde das 2012. Der Name kommt vom Englischen „the roads“, so heißt in der Seefahrt ein geschützter Ankerplatz vor der Küste.

Die Stadt ist kein Postkartenort mit Sandstrand. Sie ist Hafen, Behördensitz und Finanzplatz. Ihr Charme liegt in der alten Main Street, in den kleinen Museen und am Wasser mit seinen Yachten. Dafür reicht ein halber Tag.

Der eigentliche Reiz beginnt gleich hinter den Hügeln: Strände wie Cane Garden Bay, der Regenwald am Sage Mountain und Nachbarinseln, die du mit der Fähre erreichst. Die berühmten Felsen The Baths auf Virgin Gorda sind nur eine gute halbe Stunde Bootsfahrt und eine kurze Taxifahrt entfernt.`},
{k:"geschichte", i:"📜", t:"Geschichte", x:`Vor den Europäern lebten hier indigene Völker, darunter Arawak und Kariben. Christoph Kolumbus sah die Inseln 1493 und benannte sie nach der heiligen Ursula und ihren Jungfrauen. Im 17. Jahrhundert siedelten Niederländer auf Tortola, 1672 übernahmen die Engländer.

Dann kam der Zucker, und mit ihm die Sklaverei. 1756 zählte man auf den Inseln über 6.000 versklavte Menschen. Immer wieder gab es Aufstände. Am 1. August 1834 endete die Sklaverei, sie betraf hier zuletzt rund 5.800 Menschen. 1853 brannte ein großer Teil von Road Town, als ein Protest gegen eine Viehsteuer eskalierte. Danach verließen viele Plantagenbesitzer die Insel, und die Nachkommen der Versklavten bewirtschafteten das Land selbst.

1949 zogen mehr als 1.500 Menschen durch Road Town und forderten politische Mitsprache. Seit 1967 hat das Gebiet eine eigene gewählte Regierung, der erste Regierungschef hieß H. Lavity Stoutt. Im September 2017 traf Hurrikan Irma die Inseln mit voller Wucht. Die Spuren siehst du an manchen Ruinen bis heute.`},
{k:"menschen", i:"🗣️", t:"Menschen und Alltag", x:`Offiziell heißt das Gebiet einfach Virgin Islands, die Einwohner nennen sich Virgin Islanders. Es gehört zu Großbritannien, regiert sich aber weitgehend selbst. Bezahlt wird mit US-Dollar, und das schon seit 1959. Gefahren wird links, aber oft in Autos aus den USA, bei denen auch das Lenkrad links sitzt.

Laut Volkszählung ist nur gut ein Drittel der Einwohner auch auf den Inseln geboren. Viele kommen aus anderen Teilen der Karibik, etwa aus Guyana, St. Vincent und Jamaika. Einen großen Teil der Staatseinnahmen bringt der Finanzplatz, denn hier sind sehr viele Firmen registriert.

Wichtig ist der Gruß. Sag „Good morning“, „Good afternoon“ oder „Good night“, bevor du etwas fragst, im Laden, im Taxi und auf der Straße. Badesachen gehören an den Strand, nicht in die Stadt. Und nimm es mit Humor, wenn etwas länger dauert. Das heißt hier Island Time.`},
{k:"feste", i:"🎉", t:"Feste und Musik", x:`Das größte Fest ist das Emancipation Festival rund um den ersten Montag im August. Es erinnert an das Ende der Sklaverei 1834. Zwei Wochen lang gibt es Konzerte, einen großen Umzug in Road Town und gleich danach Rise and Shine Tramp, ein Fest, das vor Sonnenaufgang beginnt. Montag, Dienstag und Mittwoch sind dann Feiertage.

Die traditionelle Musik heißt Fungi, ausgesprochen etwa Fun-dschi. Gespielt wird mit Banjo, Ukulele, Waschbrett und Kuhglocke. Auf Partys hörst du eher Soca, Reggae und Calypso.

Im Frühjahr kommen Segler aus aller Welt zur BVI Spring Regatta nach Nanny Cay. Jeden Monat steigt an der Trellis Bay eine Vollmondparty mit brennenden Metallkugeln im Wasser. Ende November feiert Anegada seinen Hummer, und an Silvester gehört Foxy's Bar auf Jost Van Dyke zu den bekanntesten Partys der Karibik.`},
{k:"bauen", i:"🏠", t:"Häuser und Hurrikans", x:`Alte westindische Häuser haben meist einen Sockel aus Stein und darüber Wände aus Holz. Dazu kommen steile Dächer, Fensterläden und oft eine Veranda. In der Main Street siehst du sie noch in Rosa, Gelb und Türkis.

Gemauert wurde mit dem, was da war: Feldsteine, Ziegel aus Schiffsballast und Stücke von Korallen. Den Kalk für den Mörtel brannten die Menschen aus Korallen und Muscheln. So entstanden Kirchen, Zuckermühlen und das Gefängnis.

Neue Häuser sind meist aus Beton. Nach Hurrikan Irma von 2017, einem der stärksten Stürme, die je im Atlantik gemessen wurden, wurde vieles neu gebaut. Fast jedes Haus hat eine Zisterne, denn Flüsse gibt es auf Tortola nicht. Das Regenwasser vom Dach ist für viele Familien das Wasser für den Alltag.`},
{k:"essen", i:"🍤", t:"Essen und Trinken", x:`Das Nationalgericht heißt Fish and Fungi: Fisch, oft Schnapper, mit einem Brei aus Maismehl und Okra. Mit Pilzen hat das nichts zu tun. Typisch sind auch Roti, ein gefülltes Fladenbrot mit Curry, Johnny Cakes, das sind frittierte kleine Brote, und Patés, Teigtaschen mit Fleisch oder Fisch. Dazu kommen Conch Fritters aus dem Fleisch der großen Fechterschnecke.

Berühmt ist der Hummer von der Insel Anegada, frisch am Strand gegrillt. Bestell ihn am besten schon am Nachmittag für den Abend vor.

Getrunken wird Rum. Der bekannteste Cocktail ist der Painkiller aus Rum, Ananas, Orange und Kokoscreme mit frischer Muskatnuss. In Cane Garden Bay brennt die Callwood Distillery Rum in alten Kupferkesseln aus Zuckerrohrsaft. Essen gehen ist teuer, denn fast alles kommt mit dem Schiff. Oft stehen schon rund 15 Prozent Bedienung auf der Rechnung.`},
{k:"praktisch", i:"🧳", t:"Praktische Tipps", x:`Das Zentrum von Road Town läufst du zu Fuß ab, vom Fährterminal bis zum Pier Park sind es etwa 15 Minuten. Einen verlässlichen Linienbus gibt es nicht. Für alles andere nimmst du ein Taxi. Es gelten feste Tarife pro Person, und je mehr mitfahren, desto günstiger wird es für jeden. Frag trotzdem vorher nach dem Preis.

Mit dem Mietwagen bist du freier, aber die Straßen sind extrem steil, kurvig und haben Schlaglöcher. Dazu kommt der Linksverkehr. Ein Geländewagen ist sinnvoll.

Die Sonne ist stark. Geh früh los, nimm viel Wasser mit und nutze riffschonende Sonnencreme. Mückenschutz hilft, denn es kommt Denguefieber vor. Von Juni bis November ist Hurrikansaison, im September und Oktober haben viele Hotels und Lokale zu. Schau vor dem Besuch, ob Kreuzfahrtschiffe im Hafen liegen, denn davon hängt ab, wie voll Strände und Taxis sind.`}
];

// Viertel für die Stadtteil-Übersicht (Format siehe quelle/viertel.js). Flächen vereinfacht, von Claude gezeichnet.
RT.areas = [
{k:"main", n:"Main Street & Altstadt", c:"#D9672B", s:"Bunte Häuser, Kirchen, Gefängnismuseum, Sunday Morning Well, Botanischer Garten", tags:["Erster Spaziergang","Geschichte"], top:[1,2,3,6,5],
 poly:[[18.4200,-64.6183],[18.4197,-64.6200],[18.4210,-64.6215],[18.4240,-64.6235],[18.4280,-64.6235],[18.4283,-64.6215],[18.4250,-64.6200],[18.4225,-64.6188],[18.4205,-64.6179]],
 x:`Hier schlägt das alte Herz von Road Town. Die Main Street schlängelt sich vom früheren Markt nach Norden, vorbei an bunten Häusern, Kirchen und dem alten Gefängnis. Bevor das Ufer aufgeschüttet wurde, lag das Meer gleich hinter den Häusern.

Am oberen Ende kommst du zum Sunday Morning Well und zum Botanischen Garten, der ruhigsten Ecke der Stadt.

Am besten gehst du an einem Werktag am Vormittag. Dann sind Museum, Cafés und Läden offen, und es ist noch nicht so heiß.`},
{k:"cay", n:"Wickhams Cay & Pier Park", c:"#1E9AA8", s:"Kreuzfahrthafen, Yachten, Crafts Alive, Noel Lloyd Park, Bars", tags:["Hafen","Einkaufen","Abends"], top:[10,13,11,12],
 poly:[[18.4205,-64.6179],[18.4225,-64.6188],[18.4250,-64.6200],[18.4275,-64.6180],[18.4285,-64.6140],[18.4265,-64.6125],[18.4240,-64.6125],[18.4215,-64.6120],[18.4205,-64.6150],[18.4203,-64.6168]],
 x:`Dieses Viertel gab es vor sechzig Jahren noch nicht. Hier war Wasser mit ein paar kleinen Inseln, dann wurde aufgeschüttet. Heute stehen auf Wickhams Cay Banken, Büros, Yachthäfen und der Pier für die Kreuzfahrtschiffe.

Liegt ein Schiff im Hafen, ist rund um den Pier Park viel los. Ruhiger ist es an der Village Cay Marina, wo du bei einem Getränk den Booten zuschaust.

Vergiss den kleinen Noel Lloyd Park nicht. Ohne die Proteste von 1968 gehörte diese Fläche heute vielleicht einem Investor.`},
{k:"water", n:"Fährterminal & Waterfront Drive", c:"#5B7BD6", s:"Fähren, Pusser's Pub, Gewürzladen, Queen Elizabeth II Park, Old Government House", tags:["Fähren","Museum","Essen"], top:[7,18,9,16,14],
 poly:[[18.4205,-64.6179],[18.4200,-64.6183],[18.4197,-64.6200],[18.4165,-64.6205],[18.4146,-64.6190],[18.4143,-64.6165],[18.4160,-64.6160],[18.4188,-64.6172],[18.4203,-64.6168]],
 x:`Am Waterfront Drive kommst du an, wenn du mit der Fähre von den Nachbarinseln oder aus Saint Thomas anreist. Gegenüber dem Terminal liegen einfache Lokale, Cafés, Pusser's Pub und der Gewürzladen Sunny Caribbee.

Gehst du nach Süden, erreichst du den kleinen Queen Elizabeth II Park am Wasser und am Hang darüber das Old Government House, das schönste Museum der Stadt.

Die Straße ist viel befahren und bietet wenig Schatten. Teil dir die Strecke ein und mach zwischendurch Pause.`},
{k:"fort", n:"Fort Burt & Harrigan's Hill", c:"#7A9A3A", s:"Festungsreste mit Blick, The Pub am Wasser, Yachtclub", tags:["Aussicht","Sonnenuntergang"], top:[8,19],
 poly:[[18.4146,-64.6190],[18.4137,-64.6245],[18.4105,-64.6200],[18.4110,-64.6120],[18.4130,-64.6120],[18.4143,-64.6165]],
 x:`Am südlichen Ende der Bucht steht auf einem Hügel das alte Fort Burt, heute ein Hotel. Von oben siehst du den ganzen Hafen. Unten am Wasser liegen The Pub und der Royal BVI Yacht Club.

Hoch darüber, auf dem Harrigan's Hill, liegen die überwucherten Reste von Fort Charlotte. Der Weg ist steil und führt über Privatland, also nur etwas für Geübte mit Begleitung.

Vom Fährterminal läufst du etwa 15 Minuten an der Straße entlang. Am Abend nimmst du besser ein Taxi.`},
{k:"kings", n:"Baughers Bay & Kingstown", c:"#9A5BB0", far:1, s:"Fähranleger im Osten, Ruine der St. Phillip's Church", tags:["Abseits","Mit dem Taxi"], top:[20],
 poly:[[18.4285,-64.6100],[18.4290,-64.6000],[18.4215,-64.5920],[18.4150,-64.5925],[18.4145,-64.5965],[18.4175,-64.6000],[18.4225,-64.6050],[18.4250,-64.6095]],
 x:`Östlich des Hafens zieht sich die Küstenstraße durch Wohngegenden nach Kingstown. Touristen halten hier selten an. Dabei steht hier einer der bewegendsten Orte der Insel: die Ruine der St. Phillip's Church.

Freie Afrikaner, die von Sklavenschiffen gerettet worden waren, bekamen hier 1831 eigenes Land und bauten um 1840 ihre Kirche.

Verbinde den Halt mit einer Fahrt nach Brandywine Bay, Josiah's Bay oder zum Flughafen.`}
];

// Essen & Trinken: Bar-Viertel und kuratierte Tipps (Fodor's-Choice-Lokale stehen in rt-3-fuehrer.js)
RT.food = [
  {chk:"12/2026", n:"Wickhams Cay am Abend", area:1, lat:18.42290, lon:-64.61745, kinds:["bar"], s:"Rund um die Village Cay Marina liegen das Village Cay Restaurant und die Bar The Watering Hole dicht beieinander, mit Blick auf die Yachten. Der einfachste Platz für einen Abend in Road Town."},
  {chk:"12/2026", n:"Waterfront Drive am Abend", area:1, lat:18.42000, lon:-64.61820, kinds:["bar"], s:"Zwischen Fährterminal und Hafen liegen Pusser's Pub und Bamboushay mit Drinks, Livemusik und Quizabenden. Alles in wenigen Schritten."},
  {chk:"12/2026", n:"Pusser's Road Town Pub", lat:18.41989, lon:-64.61815, kinds:["bar","lokal"], s:"Pub im Seemannsstil mit Fish and Chips, Pizza und dem berühmten Painkiller. Direkt am Waterfront Drive, gut beim Warten auf die Fähre."},
  {chk:"12/2026", n:"Bamboushay", lat:18.42023, lon:-64.61797, kinds:["bar","lokal"], s:"Restaurant und Lounge mit Pub-Küche, Livemusik und Quizabenden. Beliebt bei Leuten, die hier leben und arbeiten."},
  {chk:"12/2026", n:"The Dove", lat:18.42070, lon:-64.61850, kinds:["fein","bar"], s:"In einem alten Häuschen an der Main Street 67: asiatisch angehauchte Küche, gute Weine und Cocktails. Eher für den Abend, vorher reservieren."},
  {chk:"12/2026", n:"Island Roots Cafe", lat:18.42059, lon:-64.61817, kinds:["cafe","snack"], s:"Café, Buchladen und Kunstgalerie im alten Zollhaus an der Main Street. Schöner Platz für Kaffee und eine Kleinigkeit."},
  {chk:"12/2026", n:"Naturally Tasty by RotiMan", lat:18.41917, lon:-64.61860, kinds:["street","snack","lokal"], s:"Roti auf die Hand, gefüllt mit Curry. Gleich beim Fährterminal und günstiger als die Restaurants am Wasser."},
  {chk:"12/2026", n:"Midtown Restaurant", lat:18.42079, lon:-64.61890, kinds:["lokal"], s:"Einfaches Lokal an der Main Street mit karibischer Hausmannskost. Hier essen vor allem Einheimische zu Mittag."},
  {chk:"12/2026", n:"Maria's by the Sea", lat:18.42078, lon:-64.61642, kinds:["lokal","bar"], s:"Restaurant im gleichnamigen Hotel direkt am Hafen, mit Terrasse, karibischer Küche und Fisch."},
  {chk:"12/2026", n:"Village Cay Restaurant", lat:18.42311, lon:-64.61770, kinds:["lokal","bar"], s:"Burger, Pizza und Steaks an den Stegen des Yachthafens. Am schönsten zum Sonnenuntergang."},
  {chk:"12/2026", n:"The Watering Hole", lat:18.42271, lon:-64.61723, kinds:["bar","cafe"], s:"Wein, Espresso und Pizza nahe am Wasser. Treffpunkt nach Feierabend."},
  {chk:"12/2026", n:"The Pub (Fort Burt)", lat:18.41381, lon:-64.61490, kinds:["bar","lokal"], s:"Pub-Klassiker und Meeresfrüchte mit Jerk-Gewürz auf einer Terrasse am Wasser, unterhalb von Fort Burt."},
  {chk:"12/2026", n:"Manjack Creamery", lat:18.42319, lon:-64.61477, kinds:["sweet"], s:"Eis im Tortola Pier Park, zuletzt täglich etwa 12 bis 21 Uhr. Genaue Lage im Pier Park vor Ort erfragen."},
  {chk:"12/2026", n:"The French Deli", lat:18.42828, lon:-64.61357, kinds:["snack","cafe"], s:"Feinkostladen mit Sandwiches, Käse und Wein bei Wickhams Cay II. Gut für ein Picknick am Strand oder auf dem Boot."}
];

RT.events = [
  {n:"Silvester im Tortola Pier Park", pid:10, w:{from:"2026-12-31", to:"2026-12-31"}, t:"", s:"BVI Tourism kündigt eine Silvesterfeier im Tortola Pier Park an. Die genaue Uhrzeit bitte vor Ort erfragen.", ok:false},
  {n:"Vollmondparty Trellis Bay", lat:18.44587, lon:-64.53572, place:"Trellis Bay, Beef Island", w:{from:"2027-01-20", to:"2027-01-22"}, t:"18:00-24:00", s:"Feuerkugeln im Wasser, Musik und Stelzenläufer an der Trellis Bay. Die Quellen nennen im Januar verschiedene Abende zwischen dem 20. und 22., bitte vorher prüfen.", ok:false},
  {n:"Agriculture & Fisheries Exhibition", lat:18.42490, lon:-64.58070, place:"Paraquita Bay", w:{from:"2027-02-26", to:"2027-02-28"}, t:"", s:"Landwirtschafts- und Fischereischau mit Essen, Handwerk und Musik von den Inseln.", ok:false},
  {n:"Taste of the BVI: Virgin Gorda", lat:18.45000, lon:-64.43700, place:"Virgin Gorda", w:{from:"2027-02-27", to:"2027-02-27"}, t:"", s:"Straßenfest mit Köchen und Lokalen von Virgin Gorda. Vorher prüfen, ob abends noch eine Fähre zurückfährt.", ok:true},
  {n:"BVI Spring Regatta", lat:18.39859, lon:-64.63625, place:"Nanny Cay", w:{from:"2027-03-29", to:"2027-04-04"}, t:"", s:"Eine der größten Regatten der Karibik. Abends gibt es im Regattadorf in Nanny Cay Musik, Essen und Drinks.", ok:true},
  {n:"Emancipation Festival: großer Umzug", pid:1, w:{from:"2027-08-02", to:"2027-08-02"}, t:"", s:"Höhepunkt des Fests zum Ende der Sklaverei, mit Umzug, Kostümen und Musik in Road Town. Am 2., 3. und 4. August sind Feiertage.", ok:false},
  {n:"Anegada Lobster Festival", lat:18.72174, lon:-64.38093, place:"Anegada", w:{from:"2027-11-26", to:"2027-11-28"}, t:"", s:"Hummer in allen Varianten an Ständen auf der ganzen Insel. Fähre und Unterkunft weit im Voraus buchen.", ok:true}
];

// Linien-Skyline: Hügel von Tortola, Palme, St. George's Church mit Giebel, westindische Häuser, Zuckermühle, Fort mit Kanone, Kreuzfahrtschiff, Segelyacht, Felsen von The Baths, Wellen
SKY.rt = { name:"Road Town", c:["#5FD3C4","#FFD166","#FF7E5F"], d:
  "M0 150 L0 96 Q16 74 34 70 Q52 64 66 78 Q76 88 82 112 " +
  "L88 112 L88 90 L98 78 L108 90 L108 112 " +
  "L112 112 L112 84 L120 84 L120 70 L126 58 L132 70 L132 84 L146 84 L146 112 " +
  "L150 112 L150 94 L161 82 L172 94 L172 112 " +
  "L178 112 L182 82 L186 76 L198 76 L202 82 L206 112 " +
  "L212 112 L216 104 L222 104 L222 94 L230 94 L230 84 L240 84 L240 76 L246 76 L246 68 L254 68 L254 76 L276 76 L276 84 L284 84 L284 96 L294 96 L288 112 " +
  "L300 116 L314 116 L314 112 L316 48 L340 110 L318 110 L318 116 L344 116 " +
  "L348 112 Q344 92 358 88 Q364 74 380 80 Q396 84 394 100 L400 112 L400 150",
  x:"M126 58 L126 50 M123 53 L129 53 M124 112 L124 100 Q126 96 128 100 L128 112 M136 92 L136 100 M141 92 L141 100 " +
    "M94 112 L94 100 L102 100 L102 112 M157 112 L157 102 L165 102 L165 112 M155 96 L167 96 " +
    "M192 76 L192 66 M180 58 L204 74 M204 58 L180 74 " +
    "M226 100 L284 100 M234 90 L280 90 M246 82 L272 82 " +
    "M313 56 L300 108 L313 108 M302 116 Q318 126 340 116 " +
    "M360 88 Q366 96 362 112 M380 80 Q374 92 382 112 " +
    "M30 70 Q28 52 32 40 M32 40 Q22 34 14 42 M32 40 Q24 30 18 30 M32 40 Q40 28 48 32 M32 40 Q44 36 50 46 M32 40 Q32 48 26 52 " +
    "M0 128 Q20 124 40 128 Q60 132 80 128 Q100 124 120 128 M280 130 Q300 126 320 130 Q340 134 360 130 Q380 126 400 130" };

PREPARED.push({wp: "Road Town", c: () => RT, img: "linear-gradient(135deg,#0E5A6B,#1FA6A0 55%,#FFC46B)", tag: "Tortola, Britische Jungferninseln", info: () => `${RT.pois.length} Orte · Inseln und Strände · Führungen zum Anhören`});

/* ---------- Road Town: Führer-Tipps (Format quelle/guides.js) ----------
   Stand 30.12.2026, recherchiert von Claude. Für die Britischen Jungferninseln gibt es keinen Guide Michelin, keinen
   Gault&Millau und kein Slow-Food-Verzeichnis. Der wichtigste gedruckte Führer mit eigener Auszeichnung ist Fodor's (USA):
   „Fodor's Choice“ kennzeichnet die Empfehlungen der Redaktion. In Road Town selbst trägt nur Capriccio di Mare das
   Zeichen, die anderen Lokale stehen in rt_umgebung.js. */
const RT_FC = {s:"fod", l:"Choice", y:"", u:"https://www.fodors.com/world/caribbean/british-virgin-islands/tortola/restaurants"};
RT.guides = [
  {n:"Capriccio di Mare", lat:18.41953, lon:-64.61835, a:"Waterfront Drive, gegenüber dem Fährterminal", kinds:["cafe","lokal"],
   s:"Kleines italienisches Café mit Pizza, Pasta, Espresso und Gelato. Ideal vor oder nach der Fähre.",
   g:[RT_FC]}
];

/* ---------- Road Town: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand 30.12.2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. */
{
const Q = {
  clA: ["Climates to Travel – Britische Jungferninseln (Road Town 1998–2020)", "https://climatestotravel.com/climate/british-virgin-islands"],
  clB: ["Weather2Travel – Tortola, Klima", "https://weather2travel.com/british-virgin-islands/tortola/climate"],
  vb: ["visum-botschaft.de – Britische Jungferninseln", "https://www.visum-botschaft.de/britische-jungferninseln/"],
  gvE: ["gov.uk – Entry requirements BVI", "https://www.gov.uk/foreign-travel-advice/british-virgin-islands/entry-requirements"],
  gvS: ["gov.uk – Safety and security BVI", "https://gov.uk/foreign-travel-advice/british-virgin-islands/safety-and-security"],
  gvH: ["gov.uk – Health BVI", "https://www.gov.uk/foreign-travel-advice/british-virgin-islands/health"],
  ca: ["Regierung von Kanada – Reisehinweise BVI", "https://travel.gc.ca/destinations/british-virgin-islands"],
  oe: ["ÖAMTC – Länderinfo Britische Jungferninseln", "https://www.oeamtc.at/laenderinfo/jungferninseln-britisch/"],
  wko: ["WKO – Reisen auf die Britischen Jungferninseln", "https://www.wko.at/aussenwirtschaft/britische-jungferninseln-reisen"],
  wv: ["Wikivoyage – British Virgin Islands", "https://en.wikivoyage.org/wiki/British_Virgin_Islands"],
  wvR: ["Wikivoyage – Road Town", "https://de.wikivoyage.org/wiki/Road_Town"],
  frF: ["Frommer's – Tortola, Fast Facts", "https://www.frommers.com/destinations/tortola-bvi/planning-a-trip/fast-facts"],
  tA: ["V.I. Guide – Tortola (Taxitarife)", "https://www.vislandguide.com/islands/tortola"],
  tB: ["V.I. Guide – Taxi Fares USVI & BVI", "https://www.vislandguide.com/taxi"],
  car: ["V.I. Guide – Mietwagen auf Tortola", "https://www.vislandguide.com/car-rentals/tortola"],
  frG: ["Frommer's – Tortola, Getting Around", "https://www.frommers.com/destinations/tortola-bvi/planning-a-trip/getting-around"],
  feA: ["BVI Tourism – Fährpläne", "https://www.bvitourism.com/ferry-schedules"],
  feB: ["V.I. Guide – Fähren", "https://www.vislandguide.com/ferry"],
  feU: ["BVI Tourism – Anreise über die USVI", "https://www.bvitourism.com/travel/traveling-from-the-usvi"],
  air: ["BVI Tourism – Anreise mit dem Flugzeug", "https://www.bvitourism.com/travel/arriving-by-air"],
  wpA: ["Wikipedia – Terrance B. Lettsome International Airport", "https://en.wikipedia.org/wiki/Terrance_B._Lettsome_International_Airport"],
  hoA: ["Regierung der Virgin Islands – Feiertage", "https://www.gov.vg/bvi-public-holidays"],
  hoB: ["Office Holidays – BVI 2027", "https://www.officeholidays.com/countries/british-virgin-islands/2027"],
  bt: ["BVI Tourism – Feiertage", "https://www.bvitourism.com/public-holidays"],
  srA: ["BVI Spring Regatta – Programm 2027", "https://bvispringregatta.org"],
  srB: ["Royal BVI Yacht Club – Spring Regatta 2027", "https://www.royalbviyc.org/event-details/2027-bvi-spring-regatta-sailing-featival"],
  stA: ["Les Deux Pieds Dehors – Where to stay in Tortola", "https://lesdeuxpiedsdehors.com/en/where-to-stay/british-virgin-islands/tortola/"],
  stB: ["MileHacker – Where to stay in Tortola", "https://www.milehacker.com/travel/british-virgin-islands/where-to-stay-in-tortola-hotels-neighborhoods-acco/"],
  crA: ["CruiseMapper – Schiffsplan Tortola", "https://www.cruisemapper.com/ports/tortola-island-bvi-port-35"],
  crB: ["Crew Center – Schiffsplan Road Town", "https://crew-center.com/road-town-tortola-bvi-cruise-ship-schedule"],
  fdR: ["Fodor's – Restaurants auf Tortola", "https://www.fodors.com/world/caribbean/british-virgin-islands/tortola/restaurants"],
  baA: ["BVI Tourism – The Baths", "https://www.bvitourism.com/baths-national-park"],
  baB: ["Virgin Islands News Online – Neue Eintrittspreise der Parks", "https://www.virginislandsnewsonline.com/en/news/after-36-years-nptvi-increases-park-entrance-fees/"],
  visA: ["VISAR – Seenotrettung", "https://visar.org/about"],
  gvG: ["gov.uk – Getting help BVI", "https://www.gov.uk/foreign-travel-advice/british-virgin-islands/getting-help"]
};

RT.trip = {
  chk: "2026-12",
  clim: {
    st: "Road Town, Mittel 1998–2020",
    hi: [28.6, 28.8, 28.8, 29.6, 30.0, 31.1, 31.5, 31.8, 31.5, 31.0, 29.9, 29.1],
    lo: [24.1, 23.9, 24.0, 25.4, 26.0, 27.2, 27.2, 27.3, 27.4, 26.8, 25.7, 24.8],
    rd: [11, 8, 8, 9, 11, 9, 10, 12, 14, 14, 13, 12],
    sun: [250, 225, 280, 270, 250, 240, 280, 280, 240, 250, 210, 215],
    best: [2, 3, 4, 5],
    src: [Q.clA, Q.clB]
  },
  bestX: "Warm ist es immer, tagsüber um 29 bis 32 Grad, und auch das Meer hat das ganze Jahr 26 bis 29 Grad. Am angenehmsten sind Februar bis Mai: wenig Regen, Passatwind und viel Sonne. Von Dezember bis April ist Hochsaison mit hohen Preisen und vielen Kreuzfahrtschiffen. Juni bis November ist Hurrikansaison, am gefährlichsten sind August bis Oktober. Im September und Oktober haben viele Hotels und Lokale geschlossen.",
  bestNote: "Einschätzung aus den Klimawerten. Andere Klimaseiten zählen mehr Regentage, meist sind es kurze Schauer.",

  book: [
    {k: "edcard", i: "ticket", n: "Einreiseformular (ED Card) online ausfüllen",
      x: "Seit 2025 Pflicht für alle. Du füllst sie online auf der Seite der Regierung aus und bekommst einen Code, den du bei der Einreise zeigst.",
      when: "in den letzten 3 Tagen vor der Einreise", lead: 3,
      url: "https://bviedcard.gov.vg/", ul: "Zum offiziellen Formular",
      warn: "Bei der Frist sind die Quellen uneinig: Einige schreiben „innerhalb von 72 Stunden vorher“, der ÖAMTC „mindestens 72 Stunden vorher“. Verlass dich auf die Angabe im Formular. Private Anbieter verlangen unnötig Geld.",
      src: [Q.vb, Q.gvE, Q.oe]},
    {k: "esta", i: "ticket", n: "ESTA, wenn du über die USA reist",
      x: "Die meisten Wege führen über Miami, San Juan oder Saint Thomas, alles US-Gebiet. Auch beim Umsteigen brauchst du dort eine ESTA-Genehmigung oder ein US-Visum.",
      when: "gleich nach der Buchung", lead: 14,
      url: "https://esta.cbp.dhs.gov/", ul: "Offizielle ESTA-Seite",
      src: [Q.vb, Q.feU]},
    {k: "anegada", i: "ticket", n: "Fähre nach Anegada", far: "nur montags, mittwochs und freitags",
      x: "Von Road Town fährt die Schnellfähre nur an drei Tagen pro Woche, rund 90 Minuten mit Halt auf Virgin Gorda. Für einen Tagesausflug nimmst du das Schiff um 7 Uhr und fährst um 17 Uhr zurück. Plätze vorher reservieren und auf der Insel gleich einen Jeep oder Roller dazu.",
      when: "einige Tage vorher", lead: 5,
      url: "https://www.bvitourism.com/ferry-schedules", ul: "Fährpläne ansehen",
      src: [Q.feA, Q.feB, Q.wvR]},
    {k: "wagen", i: "car", n: "Mietwagen reservieren", m: [12, 1, 2, 3, 4],
      x: "Die Flotten sind klein, in der Hochsaison sind Wagen schnell weg. Je nach Größe zahlst du etwa 45 bis 125 Dollar am Tag. Nimm einen mit Allrad, die Straßen sind sehr steil.",
      when: "mehrere Wochen vorher", lead: 30,
      url: "https://www.vislandguide.com/car-rentals/tortola", ul: "Anbieter vergleichen",
      warn: "Wikivoyage nennt ältere, niedrigere Preise von 38 bis 85 Dollar.",
      src: [Q.car, Q.wvR]},
    {k: "tisch", i: "fork", n: "Abendessen reservieren", tip: true,
      x: "Gute Lokale wie das Sugar Mill Restaurant oder Brandywine Estate haben wenige Tische. Ruf ein paar Tage vorher an.",
      when: "einige Tage vorher", lead: 5},
    {k: "schiff", i: "cal", n: "Schiffsplan prüfen",
      x: "Liegen große Kreuzfahrtschiffe im Hafen, sind The Baths, Cane Garden Bay und die Taxis voll. Schau in den Plan und leg Strandtage auf ruhige Tage. In dieser Saison sind Sonntag und Montag am vollsten, freitags ist am wenigsten los.",
      when: "wenn du die Tage planst", lead: 7,
      url: "https://www.cruisemapper.com/ports/tortola-island-bvi-port-35", ul: "Schiffsplan ansehen",
      src: [Q.crA, Q.crB]}
  ],

  stay: [
    {k: "rt", n: "Road Town", area: "cay", fit: "Kurzer Aufenthalt, Inselhüpfen mit der Fähre",
      pro: ["Fährterminal, Restaurants und Läden zu Fuß", "Günstiger als die Strandhotels", "Guter Ausgangspunkt für Ausflüge in alle Richtungen"],
      con: ["Kein Strand in der Stadt", "An Tagen mit Kreuzfahrtschiffen voll und laut"],
      src: [Q.stA, Q.stB]},
    {k: "cgb", n: "Cane Garden Bay", far: "ca. 20 Min. mit dem Taxi", fit: "Strandurlaub mit Bars vor der Tür",
      pro: ["Einer der schönsten Strände der Insel", "Strandbars, Livemusik und Lokale zu Fuß"],
      con: ["An Schiffstagen sehr voll", "Die Straße dorthin ist steil"],
      src: [Q.stA, Q.stB]},
    {k: "west", n: "West End, Long Bay und Soper's Hole", far: "ca. 30–35 Min. mit dem Taxi", fit: "Ruhe, schöne Strände, Ausflüge nach Jost Van Dyke",
      pro: ["Ruhige Strände wie Long Bay und Smuggler's Cove", "Fähre nach Jost Van Dyke in der Nähe", "Auswahl vom kleinen Strandhotel bis zum teuren Resort"],
      con: ["Ohne Mietwagen abgelegen", "Weit zum Flughafen"],
      src: [Q.stA, Q.stB]},
    {k: "east", n: "East End und Beef Island", far: "ca. 25–35 Min. mit dem Taxi", fit: "Früher Flug, Ruhe, Strände im Osten",
      pro: ["Flughafen und Trellis Bay ganz nah", "Ruhige Strände wie Josiah's Bay und Lambert Beach"],
      con: ["Wenig Auswahl an Lokalen", "Weit zu den Stränden im Westen"],
      src: [Q.stA, Q.stB]}
  ],
  stayNote: "Unsere Empfehlung: zwei bis drei Nächte Road Town, wenn du viele Inseln sehen willst, sonst Cane Garden Bay für Strand mit Leben oder das West End für Ruhe.",

  sec: [
    {k: "anreise", i: "train", t: "Anreise", items: [
      {h: "Mit dem Flugzeug", x: "Der Flughafen der Inseln (Kürzel EIS) liegt auf Beef Island, das eine Brücke mit Tortola verbindet. Aus Europa gibt es keinen Direktflug. Du steigst um, zum Beispiel in Miami, San Juan, Sint Maarten oder Antigua.", src: [Q.air, Q.wpA]},
      {h: "Über Saint Thomas mit der Fähre", x: "Oft günstiger: Flug nach Saint Thomas auf den Amerikanischen Jungferninseln, dann mit der Fähre von Charlotte Amalie nach Road Town oder West End, etwa 45 bis 60 Minuten. Plane Zeit für Pass- und Zollkontrolle ein und achte auf die letzte Fähre am Nachmittag.", src: [Q.feU, Q.feB]},
      {h: "Vom Flughafen in die Stadt", x: "Mit dem Taxi nach Road Town. Der feste Tarif liegt bei etwa 40 Dollar für eine Person, 25 pro Person zu zweit und 20 ab drei Personen.", src: [Q.tA, Q.tB]}
    ]},
    {k: "vorort", i: "bus", t: "Unterwegs vor Ort", items: [
      {h: "Taxi", x: "Es gibt feste Tarife pro Person, die sinken, wenn mehr Leute mitfahren. Von Road Town nach Cane Garden Bay sind es etwa 35 Dollar allein, 20 pro Person zu zweit und 15 ab drei Personen. Verabrede gleich die Rückfahrt.", src: [Q.tA, Q.tB]},
      {h: "Mietwagen und Linksverkehr", x: "Gefahren wird links, die meisten Autos haben das Lenkrad aber auch links. Die Straßen sind steil und kurvig. In Orten gelten etwa 32, außerhalb 64 Stundenkilometer. Zum deutschen Führerschein kommt meist eine örtliche Erlaubnis für 10 Dollar, die der Vermieter ausstellt.", warn: "Ob die Erlaubnis bei kurzen Aufenthalten nötig ist, beschreiben die Quellen unterschiedlich. Frag den Vermieter.", src: [Q.oe, Q.wv, Q.car]},
      {h: "Fähren", x: "Nach Virgin Gorda fahren täglich viele Boote ab Road Town, rund 30 Minuten, hin und zurück etwa 35 bis 40 Dollar. Nach Jost Van Dyke geht es ab West End, nach Anegada nur an drei Tagen pro Woche. Abends fährt meist nichts mehr.", src: [Q.feA, Q.feB]},
      {h: "Bus", x: "~Einen Linienbus, auf den du dich als Besucher verlassen kannst, haben wir nicht gefunden. Plan mit Taxi, Mietwagen oder zu Fuß."}
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten und Feiertage", items: [
      {h: "Läden und Ämter", x: "Geschäfte haben meist Montag bis Freitag 9 bis 17 Uhr und Samstag bis 13 Uhr offen. Museen und Ämter sind am Wochenende oft zu.", src: [Q.frF, Q.wv]},
      {h: "Feiertage 2027", x: "1.1., 8.3., Karfreitag 26.3., Ostermontag 29.3., Pfingstmontag 17.5., 11.6., 5.7., 2. bis 4.8., 18.10., 22.11. sowie 27. und 28.12. Vieles ist dann geschlossen.", warn: "Der 11. Juni, der Geburtstag des Königs, war zuletzt noch nicht endgültig bestätigt.", src: [Q.hoA, Q.hoB]}
    ]},
    {k: "essen", i: "fork", t: "Essen gehen und Trinkgeld", items: [
      {h: "Trinkgeld", x: "Schau zuerst auf die Rechnung. In Restaurants stehen oft schon 15 Prozent Bedienung darauf, in Hotels rund 10 Prozent. Dann gibst du nur noch etwas dazu, wenn es besonders gut war.", src: [Q.frF, Q.oe]}
    ]},
    {k: "geld", i: "coin", t: "Geld", items: [
      {h: "Bezahlen", x: "Es gilt der US-Dollar. Kreditkarten nehmen viele Hotels und Restaurants, für Taxi, Strandbars und kleine Läden brauchst du Bargeld. Heb es in Road Town ab, denn auf den kleinen Inseln gibt es meist keinen Geldautomaten. Mit einer Girokarte klappt es oft nicht.", src: [Q.oe, Q.frF]},
      {h: "Gebühren bei Ein- und Ausreise", x: "Bei der Einreise zahlst du 10 Dollar Umwelt- und Tourismusabgabe. Dazu kommt eine Ausreisesteuer, die bei Flügen meist im Ticket steckt und bei der Fähre am Hafen fällig wird.", warn: "Zur Höhe der Ausreisesteuer sind die Quellen uneinig: neuere nennen 20 Dollar für die Fähre und 50 für den Flug, Frommer's 15 und 20.", src: [Q.vb, Q.gvE, Q.frF]},
      {h: "Preisniveau", x: "~Rechne mit Preisen über dem deutschen Niveau, denn fast alles wird importiert. Günstig isst du an Roti-Ständen und in einfachen Lokalen an der Main Street."}
    ]},
    {k: "technik", i: "plug", t: "Handy und Strom", items: [
      {h: "Handy", x: "Die EU-Regeln für Roaming gelten hier nicht. Prüf vorher deinen Tarif oder kauf eine örtliche SIM-Karte, etwa von Flow oder Digicel. Vorwahl: +1 284.", src: [Q.oe, Q.wv]},
      {h: "Strom", x: "110 Volt und amerikanische Stecker. Du brauchst einen Adapter, und dein Gerät muss 110 Volt vertragen. Ladegeräte für Handy und Laptop können das fast immer.", src: [Q.wv, Q.wko]}
    ]},
    {k: "gesund", i: "drop", t: "Sonne, Mücken, Meer", items: [
      {h: "Mücken", x: "Denguefieber kommt vor. Nimm Mückenschutz, trag am Abend lange Kleidung und sprich vor der Reise mit einem Arzt über Impfungen.", src: [Q.gvH, Q.ca]},
      {h: "Krankenversicherung", x: "Schließ eine Auslandskrankenversicherung mit Rücktransport ab. Schwere Fälle werden nach Puerto Rico oder in die USA geflogen, und das ist teuer.", src: [Q.oe, Q.wv]},
      {h: "Baden", x: "~An den Stränden wacht meist niemand. Im Winter kann an der Nordküste hoher Wellengang aufkommen, dann ist auch The Baths gefährlich oder gesperrt. Frag morgens vor Ort nach."}
    ]},
    {k: "sicher", i: "shield", t: "Einreise und Notfall", items: [
      {h: "Reisepass", x: "Du brauchst einen Reisepass, der Personalausweis reicht nicht. Ein Visum ist für Deutsche bei Urlaub nicht nötig. Halt Rückflugticket und Adresse der Unterkunft bereit.", src: [Q.vb, Q.oe]},
      {h: "Sicherheit", x: "Die Kriminalität ist niedriger als in vielen anderen Teilen der Karibik. Lass trotzdem nichts im Auto oder am Strand liegen. Auf Drogen stehen harte Strafen.", src: [Q.gvS, Q.wv]},
      {h: "Notruf", x: "999 oder 911 für Polizei, Feuerwehr und Rettung. Die Seenotrettung VISAR erreichst du unter 767. Das Krankenhaus ist das Peebles Hospital in Road Town.", src: [Q.gvG, Q.visA, Q.frF]},
      {h: "Hurrikansaison", x: "Von Juni bis November können Hurrikans kommen. Buch dann möglichst stornierbar und verfolge die Warnungen.", src: [Q.gvS, Q.ca]}
    ]}
  ],
  pack: ["Reisepass und Code vom Einreiseformular (ED Card)", "ESTA-Genehmigung bei Reise über die USA oder Saint Thomas", "Kreditkarte und etwas Bargeld in US-Dollar", "Adapter für US-Steckdosen (110 Volt)", "Riffschonende Sonnencreme, Hut und langes Shirt zum Schwimmen", "Mückenschutz", "Badeschuhe für The Baths und felsige Strände", "Eigene Schnorchelmaske, wenn du eine hast", "Mittel gegen Seekrankheit für die Fähre"],

  closed: [
    {m: [9, 10], n: "Viele Hotels und Lokale", x: "In der Hurrikansaison machen viele Betriebe Pause, manche schon ab August."}
  ],
  cal: [
    {from: "2027-03-29", to: "2027-04-04", n: "BVI Spring Regatta in Nanny Cay", x: "Große Segelwoche, Unterkünfte im Süden von Tortola sind früh ausgebucht.", src: [Q.srA, Q.srB]},
    {from: "2027-07-25", to: "2027-08-10", n: "Emancipation Festival", x: "Größtes Fest des Jahres, der große Umzug ist am Montag, 2. August. Vom 2. bis 4. August ist vieles geschlossen. Beginn und Ende sind noch nicht genau bekannt.", est: true, src: [Q.hoA, Q.hoB]}
  ],
  hol: [["01-01","Neujahr"],["2027-03-08","Geburtstag von H. Lavity Stoutt"],["2027-06-11","Geburtstag des Königs"],["2027-07-05","Virgin Islands Day"],["2027-08-02","Emancipation Monday"],["2027-08-03","Emancipation Tuesday"],["2027-08-04","Emancipation Wednesday"],["2027-10-18","Heroes and Foreparents Day"],["2027-11-22","Großer Marsch von 1949"],["12-25","Weihnachten"],["2027-12-27","Weihnachten (Ersatztag)"],["2027-12-28","Boxing Day (Ersatztag)"]],
  holMove: [["karfr","Karfreitag (Alkoholverkauf erst ab 18 Uhr)"], "osterm", "pfingstm"]
};
}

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

;cityDone("rt", RT);
})();
