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
