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
Du stehst dort, wo München begonnen hat. Hier kreuzte die Salzstraße, die von Salzburg und Reichenhall nach Westen führte, den Weg von Schwabing nach Sendling. Seit der Stadtgründung um 1158 war das der große Marktplatz der Stadt. 1315 verlieh Ludwig der Bayer den Münchnern die Marktfreiheit, mit einer Bedingung: Der Platz sollte für alle Zeiten unbebaut bleiben. Daran hat man sich bis heute gehalten.

Verkauft wurden hier Getreide, Wein, Eier und Fisch. Der Platz war aber auch Bühne: Ritter trugen Turniere aus, und Verurteilte wurden hier hingerichtet. Lange hieß er einfach Markt oder Schrannenplatz, nach der Schranne, dem Getreidemarkt.

Seinen heutigen Namen trägt er seit Oktober 1854. Der Getreidemarkt war gerade in eine eigene Halle umgezogen, und in München wütete die Cholera. Die Stadt stellte sich mit dem neuen Namen unter den Schutz der Muttergottes.

## Die Häuser ringsum
Im Osten steht das Alte Rathaus mit seinem spitzen Turm, im Norden die lange Fassade des Neuen Rathauses. Dahinter ragen die Türme der Frauenkirche auf, und im Süden schaut der Alte Peter über die Dächer. Im Zweiten Weltkrieg wurde die Bebauung am Platz schwer beschädigt, vor allem die Südseite ist deshalb heute modern.

Bis Anfang der 1970er Jahre fuhren hier noch Autos. Mit dem Bau von U-Bahn und S-Bahn für die Olympischen Spiele wurde der Platz zur Fußgängerzone.

## An der Mariensäule
Die Säule in der Mitte ließ Kurfürst Maximilian der Erste aufstellen, eingeweiht wurde sie am 7. November 1638. Er hatte im Dreißigjährigen Krieg gelobt, ein gottgefälliges Werk zu stiften, wenn München und Landshut von der Zerstörung verschont blieben. Die Schweden besetzten München 1632 und verlangten viel Geld, doch sie brannten die Stadt nicht nieder.

Die vergoldete Maria ganz oben ist älter als die Säule. Sie entstand um 1593, wird dem Bildhauer Hubert Gerhard zugeschrieben und stand vorher in der Frauenkirche. Als Schutzherrin Bayerns trägt sie Krone und Zepter.

Schau jetzt nach unten, an die Ecken des Sockels. Dort kämpfen vier Kinderfiguren in Rüstung gegen vier Tiere, die Plagen der Zeit: Der Löwe steht für den Krieg, der Basilisk für die Pest, der Drache für den Hunger und die Schlange für den Unglauben.

Die Säule galt als Mittelpunkt des Landes. Von hier aus wurden die Straßen in Bayern vermessen.

## Der Fischbrunnen
An der Nordostecke, wo früher der Fischmarkt war, steht der Fischbrunnen. Der Bildhauer Josef Henselmann hat ihn 1954 gestaltet und dafür Bronzefiguren aus dem Vorgänger von 1865 verwendet, der im Krieg zerstört worden war. Die drei Burschen mit den Eimern sind Metzgerlehrlinge. Sie erinnern an den Metzgersprung: Wer ausgelernt hatte, sprang zur Freisprechung in den Brunnen. Den Brauch gibt es noch heute, alle drei Jahre.

Am Aschermittwoch wird hier der leere Geldbeutel gewaschen, damit er sich wieder füllt. Ursprünglich wollten Dienstboten ihre Herrschaft damit an eine Lohnerhöhung erinnern. Seit den 1950er Jahren wäscht auch der Oberbürgermeister mit, für die Stadtkasse.`},
{id:2, q:"Neues Rathaus München", n:"Neues Rathaus mit Glockenspiel", c:"kolonial", lat:48.13779, lon:11.57536, m:20, r:3,
 wp:["de:Neues Rathaus (München)"], o:[["muenchen.de: Glockenspiel","https://www.muenchen.de/sehenswuerdigkeiten/glockenspiel"],["muenchen.de: Neues Rathaus","https://www.muenchen.de/sehenswuerdigkeiten/neues-rathaus"]],
 s:"Neugotischer Prachtbau von 1867 bis 1909. Täglich um 11 und 12 Uhr, von März bis Oktober auch um 17 Uhr, spielt das Glockenspiel im Turm mit 43 Glocken und tanzenden Figuren.",
 t:"Für das Glockenspiel 5 Minuten vorher da sein. Der Innenhof ist frei zugänglich und viel ruhiger als der Platz.",
 l:`## Vor der Fassade
Das Neue Rathaus sieht aus wie aus dem Mittelalter, ist aber erst gut hundert Jahre alt. Gebaut wurde es in drei Abschnitten zwischen 1867 und 1909, nach Plänen von Georg von Hauberrisser und im Stil der Neugotik. Die Stadt war im 19. Jahrhundert schnell gewachsen, das Alte Rathaus reichte nicht mehr. Ein Vorbild war das Rathaus von Brüssel.

Fast hundert Meter ist die Front am Marienplatz lang, und sie ist nicht einheitlich. Schau auf das Material: Der ältere Teil rechts ist aus rotem Backstein, der jüngere links mit dem Turm aus hellem Tuffstein. An der Nahtstelle sitzt Prinzregent Luitpold auf seinem Pferd.

Rund 40 Figuren bayerischer Herrscher stehen an der Fassade, von Heinrich dem Löwen bis zu den Wittelsbachern. So eine lange Fürstenreihe hat sonst kein Rathaus in Deutschland.

## Der Drache am Wurmeck
Geh zur linken Ecke, an der Weinstraße. Dort klettert ein Drache aus Kupfer die Wand hinauf, die Münchner nennen die Stelle Wurmeck. Die Sage erzählt von einem Lindwurm, der aus der Erde kroch und der Stadt mit seinem giftigen Atem die Pest brachte, bis mutige Bürger ihn töteten. Die Steinreliefs daneben zeigen die Geschichte.

## Das Glockenspiel
Im Erker des Turms hängt eines der größten Glockenspiele Europas. 43 Glocken wiegen zusammen etwa sieben Tonnen, dazu bewegen sich 32 Figuren. Ein Durchgang dauert rund zwölf Minuten.

Oben wird Hochzeit gefeiert: Herzog Wilhelm der Fünfte heiratete im Februar 1568 Renata von Lothringen, und zu ihren Ehren gab es auf dem Platz unter dir ein Ritterturnier. Achte auf die beiden Reiter: Der bayerische Ritter gewinnt, jeden Tag.

Darunter tanzen die Schäffler, also die Fassmacher. Nach einer Pest sollen sie sich als Erste wieder auf die Straße gewagt und getanzt haben, um den Menschen Mut zu machen. Echte Schäffler tanzen noch immer, alle sieben Jahre im Fasching. Ganz zum Schluss kräht oben ein goldener Hahn dreimal.

Abends um neun gibt es ein kleines Nachtspiel: Ein Nachtwächter dreht seine Runde, und ein Engel bringt das Münchner Kindl zu Bett.

## Im Prunkhof
Geh durch das Tor unter dem Turm in den Innenhof, das kostet nichts. Hier ist es stiller, und die Details sind aus der Nähe zu sehen. Am Treppenturm zeigen Figuren die Lebensalter, vom kleinen Buben bis zum gebeugten Greis. Am Eingang zur ehemaligen Kassenhalle sitzen zwei Hunde aus Stein: Der eine begrüßt freundlich das Geld, das hereinkommt, der andere, ein Mops, knurrt dem Geld hinterher, das hinausgeht.

Das Haus hat rund 400 Räume und sechs Innenhöfe. Der schönste Raum ist die Juristische Bibliothek von 1906, fast zehn Meter hoch, mit vergoldeten Wendeltreppen im Jugendstil.

## Auf dem Turm
Der Turm ist 85 Meter hoch. Ganz oben auf der Spitze steht das Münchner Kindl, für das der Sohn des Bildhauers Anton Schmid Modell stand. Mit dem Aufzug kommst du zur Aussichtsplattform, von der du direkt auf die Frauenkirche und bei Föhn bis zu den Alpen schaust. Dafür brauchst du ein Ticket mit fester Uhrzeit.`},
{id:3, q:"Frauenkirche München", n:"Frauenkirche", c:"tempel", lat:48.13864, lon:11.57349, m:30, r:3,
 wp:["de:Frauenkirche (München)"], o:[["muenchen.de: Frauenkirche","https://www.muenchen.de/sehenswuerdigkeiten/frauenkirche"]],
 s:"Der spätgotische Dom mit den zwei Zwiebeltürmen ist das Wahrzeichen Münchens. Gebaut ab 1468 aus Backstein, Platz für rund 1100 Menschen. In der Vorhalle der berühmte Teufelstritt.",
 t:"Eintritt frei. Der Südturm mit Aussicht hat Mo–Sa 10–17 Uhr, So ab 11.30 Uhr offen, ca. 7,50 €.",
 l:`## Vor dem Dom
Die beiden Türme sind seit über 500 Jahren das Erkennungszeichen Münchens. Sie sehen gleich aus, sind es aber nicht ganz: Der Nordturm ist 98 Meter und 57 Zentimeter hoch, der Südturm zwölf Zentimeter niedriger.

Den Grundstein legte Herzog Sigmund 1468. Baumeister war Jörg von Halsbach, und schon nach rund 20 Jahren stand die Kirche. Das war für die Zeit sehr schnell. Man baute in Backstein, denn einen Steinbruch gab es in der Nähe nicht. 1479 ging das Geld aus. Da half der Papst: Sixtus der Vierte gewährte allen einen Ablass, die nach München pilgerten und für den Bau spendeten.

München hatte damals nur etwa 13000 Einwohner. In die neue Kirche passten stehend rund 20000 Menschen, mehr als die ganze Stadt.

Die runden Hauben kamen erst um 1525 auf die Türme. Man nennt sie welsche Hauben, und ihr Vorbild war vermutlich der Felsendom in Jerusalem, den man damals für den Tempel Salomons hielt. 2004 entschieden die Münchner in einer Abstimmung, dass Hochhäuser die Türme nicht überragen sollen.

## In der Vorhalle: der Teufelstritt
Gleich hinter dem Haupteingang siehst du im Boden einen dunklen Fußabdruck. Stell dich hinein und schau nach vorne.

Die Legende erzählt: Der Teufel schloss mit dem Baumeister eine Wette, dass die Kirche kein einziges Fenster haben dürfe. Als sie fertig war, kam er herein, blieb hier stehen und sah tatsächlich keines. Vor Freude stampfte er auf. Dann ging er einen Schritt weiter, entdeckte die Fenster und tobte vor Wut. Mit einem Sturm wollte er den Bau umwerfen. Deshalb, sagen die Münchner, pfeift der Wind hier so oft um die Türme.

Das Kunststück hat einen echten Kern. Die mächtigen Pfeiler stehen so, dass sie die Seitenfenster verdecken. Das große Fenster ganz vorne siehst du heute trotzdem. Jahrhundertelang war es von einem hohen Barockaltar verstellt.

## Im Kirchenschiff
Der Raum ist 109 Meter lang, 40 Meter breit und 37 Meter hoch, und doch wirkt er schlicht. 22 achteckige Pfeiler tragen das Sterngewölbe. Die Seitenschiffe sind fast so hoch wie die Mitte, deshalb spricht man von einer Hallenkirche.

Die Ruhe hat auch einen traurigen Grund. Bei Luftangriffen zwischen 1943 und 1945 stürzten Teile des Gewölbes ein, und der Innenraum brannte aus. Die Türme blieben stehen. Die wichtigsten Kunstwerke hatte man vorher in Sicherheit gebracht.

Geh ganz nach vorne in den Chor. Die Figuren am Chorgestühl schnitzte Erasmus Grasser um 1500, die Bänke selbst verbrannten im Krieg und wurden erneuert. In der mittleren Kapelle hinter dem Altar leuchtet das Scharfzandtfenster von 1493, ein Meisterwerk der Glasmalerei. Und suche die Automatenuhr aus dem 16. Jahrhundert, mit ihren beweglichen Figuren.

## Das Grabmal des Kaisers
Unübersehbar ist das Denkmal aus schwarzem Marmor für Kaiser Ludwig den Bayern, der 1347 starb. Der Bildhauer Hans Krumpper vollendete es 1622. Schau dir die vier Männer aus Bronze an, die an den Ecken knien und Fahnen halten, und die Kaiserkrone obenauf.

Das Grabmal ist leer. Kaiser Ludwig liegt unter dir in der Gruft, zusammen mit anderen Wittelsbachern und den Münchner Erzbischöfen. Die Kirche ist seit 1821 ihr Dom. Auch Joseph Ratzinger, der spätere Papst Benedikt der Sechzehnte, war hier Erzbischof.

## Auf dem Südturm
Zuerst steigst du rund 90 Stufen einer engen Wendeltreppe hinauf, dann bringt dich ein Aufzug zur verglasten Aussichtsstube. Von oben siehst du die Dächer der Altstadt, das Rathaus und an klaren Tagen die Alpenkette.`},
{id:4, q:"St. Peter München", n:"Alter Peter", c:"aussicht", lat:48.13642, lon:11.57571, m:40, r:3, sc:1,
 wp:["de:St. Peter (München)"], o:[["muenchen.de: St. Peter","https://www.muenchen.de/sehenswuerdigkeiten/kirchen-und-kloester/st-peter"]],
 s:"Münchens älteste Pfarrkirche. Über rund 300 Stufen kommst du auf den Turm und hast in 56 Metern Höhe den schönsten Blick auf Marienplatz, Rathaus und Frauenkirche.",
 t:"Turm ca. 5 €, nur bar und ohne Reservierung. Im Winter wochentags bis 18.30 Uhr. Enge Treppe, Gegenverkehr.",
 l:`## Am Fuß des Turms
Die Münchner nennen ihre älteste Pfarrkirche liebevoll den Alten Peter. Sie steht auf dem Petersbergl, einem kleinen Hügel. Schon im 12. Jahrhundert gab es hier eine Kirche. 1278 begann man einen gotischen Neubau, der 1327 bei einem großen Stadtbrand schwer beschädigt und wieder aufgebaut wurde. Damals hatte die Kirche zwei Türme, erst danach fasste man sie zu einem zusammen. 1607 zerstörte ein Blitz die Spitze, seither trägt der Turm die Haube, die du heute siehst.

Zähl einmal die Zifferblätter am Turm: Es sind acht, zwei auf jeder Seite. Der Komiker Karl Valentin hatte dafür eine Erklärung. So könnten eben acht Leute gleichzeitig auf die Uhr schauen.

Hinten an der Außenwand des Chors steckt noch etwas Kurioses: eine Kanonenkugel. Österreichische Truppen sollen sie in den Kriegen gegen Napoleon vom Gasteig herübergeschossen haben. Man hat sie zur Erinnerung eingemauert.

## Fast für immer verloren
Im Februar 1945 trafen Bomben die Kirche. Übrig blieben ein ausgebrannter Turmstumpf und die Außenmauern des Chors. Die Ruine galt als kaum noch zu retten, der Abriss war schon geplant. Doch die Kirche kämpfte um den Alten Peter, und die Münchner spendeten für den Wiederaufbau.

Der Bayerische Rundfunk spielte damals als Pausenzeichen das Lied vom Alten Peter, aber nur unvollständig, der Schluss fehlte. Erst als der Turm 1951 wieder stand, erklang die Melodie ganz. Das letzte Deckenbild im Inneren wurde sogar erst im Jahr 2000 fertig.

## In der Kirche
Drinnen ist der Alte Peter hell, golden und barock. Der Eintritt ist frei. Der riesige Hochaltar entstand zwischen 1730 und 1734. In der Mitte thront der heilige Petrus. Diese Figur ist viel älter als der Altar, Erasmus Grasser hat sie schon Ende des 15. Jahrhunderts geschnitzt. Die vier Kirchenlehrer zu seinen Füßen sind von Egid Quirin Asam, dem Erbauer der Asamkirche.

Petrus trägt die dreifache Papstkrone. Stirbt ein Papst, nimmt man sie ihm ab, und er bekommt sie erst wieder, wenn ein neuer gewählt ist.

Such auch den Schrenk-Altar, um 1400 aus Stein gehauen und damit der älteste erhaltene Altar Münchens. Die Deckenbilder erzählen das Leben des Petrus, Johann Baptist Zimmermann malte sie um 1755.

## Die heilige Munditia
In einer Seitenkapelle liegt ein Skelett in einem Glasschrein, geschmückt mit Gold und Steinen und mit Augen aus Glas. Das ist die heilige Munditia. Sie soll in der Zeit der Christenverfolgung in Rom gestorben sein. Ihre Gebeine holte man aus den Katakomben, und ein Münchner Kaufmann brachte sie um 1677 als Reliquie hierher. Munditia gilt als Schutzpatronin der alleinstehenden Frauen. An ihrem Gedenktag, dem 17. November, brennen hier viele Kerzen.

## Auf dem Turm
306 Stufen führen hinauf, über enge Treppen und vorbei an den Glocken. Die kleinste heißt Arme-Sünder-Glocke, sie läutete früher bei Hinrichtungen auf dem Marienplatz. Bis 1901 wohnte oben noch ein Türmer, der Alarm schlug, wenn er irgendwo Rauch sah.

In 56 Metern Höhe läufst du auf einem schmalen Umgang rund um den Turm. Direkt unter dir liegt der Marienplatz mit dem Neuen Rathaus, daneben stehen die Türme der Frauenkirche. Auf der anderen Seite schaust du auf den Viktualienmarkt, und bei Föhn scheinen die Alpen zum Greifen nah.`},
{id:5, q:"Viktualienmarkt München", n:"Viktualienmarkt", c:"essen", lat:48.13510, lon:11.57630, m:40, r:3, fk:["street","lokal"],
 wp:["de:Viktualienmarkt"], o:[["muenchen.de: Viktualienmarkt","https://www.muenchen.de/maerkte/viktualienmarkt"]],
 s:"Münchens berühmtester Markt seit 1807, mit über 100 Ständen für Obst, Käse, Fisch, Blumen und Feinkost. In der Mitte ein Biergarten unter Kastanien, der Maibaum und die Brunnen der Volkssänger.",
 t:"Mo bis Sa geöffnet, sonntags zu. Im Biergarten darfst du eigenes Essen vom Markt mitbringen.",
 l:`## Zwischen den Ständen
Am 2. Mai 1807 ordnete König Max der Erste an, einen Teil des Marktes hierher zu verlegen, weil es auf dem heutigen Marienplatz zu eng geworden war. Anfangs hieß er einfach grüner Markt. Viktualien ist ein altes, gelehrtes Wort für Lebensmittel, das im 19. Jahrhundert in Mode kam.

Heute verkaufen hier über hundert Händler Obst, Gemüse, Käse, Fisch, Wurst, Honig und Blumen. Dass der Markt noch da ist, war nicht selbstverständlich. Nach den Bomben des Zweiten Weltkriegs dachte man daran, ihn aufzugeben und auf dem teuren Grund Hochhäuser zu bauen. Die Stadt entschied sich für den Wiederaufbau. Seit 2014 zählt der Markt in Bayern zum immateriellen Kulturerbe.

Die lange Reihe der Metzger oben am Petersbergl ist älter als der Markt selbst. Metzger hatten hier schon vor 1807 ihren Platz.

## Maibaum und Biergarten
Der Maibaum in der Mitte steht hier seit 1962. Er wird alle paar Jahre erneuert, seine Schilder zeigen Bilder aus dem Münchner Leben. Daneben liegt der Biergarten unter Kastanien. Weil keine Brauerei bevorzugt werden soll, schenken die sechs großen Münchner Brauereien abwechselnd aus. Welche gerade dran ist, steht an der Schänke.

Hol dir an einem Stand eine Brotzeit, etwa Leberkäs, Obatzda oder Fisch, und setz dich damit in den Biergarten. Das ist ausdrücklich erlaubt, nur die Getränke kaufst du dort.

## Die Brunnen der Volkssänger
Sechs kleine Brunnen mit Figuren erinnern an Münchner Komiker und Volkssänger. Such zuerst Karl Valentin, lang und dünn, aufgestellt 1953. Für seinen Brunnen wurde Bronze von einem der Löwen des Siegestors verwendet, die im Krieg beschädigt worden waren. Seit 1961 steht auch seine Bühnenpartnerin Liesl Karlstadt hier. Dazu kommen Weiß Ferdl, Ida Schumacher, Elise Aulinger und der Roider Jackl. Oft stecken ihnen Marktleute frische Blumen in die Hände.

Am Faschingsdienstag gehört der Platz den Marktfrauen. Dann tanzen sie in fantasievollen Kostümen vor Tausenden Zuschauern.`},
{id:6, q:"Altes Rathaus München", n:"Altes Rathaus", c:"kolonial", lat:48.13685, lon:11.57735, m:15, r:2,
 wp:["de:Altes Rathaus (München)"], o:[["muenchen.de: Altes Rathaus","https://www.muenchen.de/sehenswuerdigkeiten/altes-rathaus"]],
 s:"Das gotische Rathaus am Ostende des Marienplatzes, um 1470 von Jörg von Halsbach umgebaut. Im Turm ein kleines Spielzeugmuseum.",
 t:"Der Festsaal ist nur bei Veranstaltungen offen. Das Spielzeugmuseum im Turm kostet wenige Euro.",
 l:`## Vor dem Rathaus
Bis 1874 wurde München von hier aus regiert. Erstmals erwähnt wird das Rathaus 1310. Nach einem Blitzschlag brannte es 1460 ab, und ab 1470 baute Jörg von Halsbach es neu. Zur selben Zeit arbeitete er an der Frauenkirche.

Der Turm war ursprünglich ein Stadttor der ersten Stadtmauer, das Talburgtor. Was du siehst, ist allerdings eine Rekonstruktion. 1944 wurde der beschädigte Turm wegen Einsturzgefahr gesprengt. Erst Anfang der 1970er Jahre baute man ihn wieder auf, 56 Meter hoch und so, wie er im 15. Jahrhundert ausgesehen hatte. Durch die Bögen darunter gehst du vom Marienplatz ins Tal.

## Der Saal
Im ersten Stock liegt einer der schönsten gotischen Säle Süddeutschlands, mit einer gewölbten Holzdecke, 31 Meter lang und 17 Meter breit. Der Tischler Hans Wengler hat sie um 1476 gebaut. Nach dem Krieg war sie fast ganz verloren und wurde genau nachgebaut. Hier tanzten die Bürger, hier tagte der Landtag, hier zog man Lotteriezahlen, und 1805 wurde im Saal erstmals gegen die Pocken geimpft.

Berühmt wurden die Moriskentänzer, die Erasmus Grasser 1480 für den Saal schnitzte: kleine Figuren, die sich wild drehen und verrenken. 16 sollen es gewesen sein, zehn sind erhalten. Wohin die anderen sechs verschwunden sind, weiß niemand. Im Saal hängen Kopien, die Originale gehören dem Stadtmuseum.

## Der 9. November 1938
An diesem Abend feierte die Führung der Nationalsozialisten im Saal den Jahrestag des Hitlerputsches. Joseph Goebbels hielt eine Hetzrede gegen die Juden. Sie war das Signal für die Pogrome in der folgenden Nacht, als in ganz Deutschland Synagogen brannten und jüdische Menschen verschleppt und ermordet wurden.

## Im Turm
Heute ist im Turm ein kleines Spielzeugmuseum, seit 1983. Auf vier engen Stockwerken siehst du Puppen, Blechspielzeug und Teddys, die ältesten Stücke sind über 200 Jahre alt.`},
{id:7, q:"Hofbräuhaus München", n:"Hofbräuhaus", c:"essen", lat:48.13764, lon:11.57997, m:45, r:3, fk:["lokal"],
 wp:["de:Hofbräuhaus am Platzl"], o:[["Hofbräuhaus München","https://www.hofbraeuhaus.de"]],
 s:"Das berühmteste Bierhaus der Welt am Platzl, seit 1589 Hofbrauerei der Wittelsbacher. In der Schwemme sitzen Einheimische an ihren Stammtischen neben Gästen aus aller Welt.",
 t:"Täglich ab 9 Uhr. Am Vormittag findest du leichter einen Platz. Stammtische mit Schild bitte frei lassen.",
 l:`## Am Platzl
Das Hofbräuhaus entstand, weil dem Herzog das Bier zu teuer war. Wilhelm der Fünfte ließ für seinen Hof viel Bier aus Einbeck in Norddeutschland kommen. Im September 1589 befahl er, eine eigene Brauerei zu bauen. Sie stand zuerst beim Alten Hof, in einem ehemaligen Hühnerhaus, und zog 1607 hierher ans Platzl.

Gutes Starkbier konnten die Münchner anfangs trotzdem nicht. Also holte Herzog Maximilian einen Braumeister aus Einbeck, Elias Pichler. Sein Bier nach Einbecker Art hieß in der Münchner Mundart bald Bock, und so kam das Bockbier zu seinem Namen.

Für die Herrscher war das ein glänzendes Geschäft. Nur das Hofbräuhaus durfte Weißbier und Bockbier brauen, das Weißbiermonopol fiel erst 1798, das für Bockbier 1810. Das Geld aus dem Bier half sogar, den Dreißigjährigen Krieg zu bezahlen. Als die Schweden 1632 die Stadt besetzten, musste München ihnen neben viel Geld auch über 20000 Liter Bier liefern.

## Das Haus von heute
Erst 1828 erlaubte König Ludwig der Erste, dass hier auch das Volk einkehren durfte. Das heutige Wirtshaus stammt von 1897, der Architekt war Max Littmann. Die Brauerei war kurz zuvor ausgezogen, heute wird am Stadtrand in Riem gebraut. Das Unternehmen gehört dem Freistaat Bayern.

1945 zerstörten Bomben fast alles außer der großen Halle im Erdgeschoss. Der Festsaal wurde 1958 wieder eröffnet, zum 800. Geburtstag der Stadt.

## In der Schwemme
Die Halle im Erdgeschoss heißt Schwemme und hat rund tausend Plätze. Schau zur bemalten Gewölbedecke hinauf und dann auf die Schilder über den Tischen. Über 125 Stammtische treffen sich hier regelmäßig. Such auch den Krugtresor: 616 kleine Fächer mit Schloss, in denen Stammgäste ihre eigenen Maßkrüge aufbewahren. Eine Blaskapelle spielt fast jeden Tag.

Das Lied vom Hofbräuhaus, das hier jeder mitsingt, hat übrigens ein Berliner komponiert, Wilhelm Gabriel, im Jahr 1935.

## Ein Ort der Politik
In großen Wirtshäusern wurde in München immer auch Politik gemacht. Im April 1919 rief man im Hofbräuhaus die kommunistische Räterepublik aus. Und am 24. Februar 1920 verkündete Adolf Hitler im Festsaal vor rund 2000 Menschen das Programm der Partei, die sich bald darauf NSDAP nannte.

Zum Essen noch ein Tipp: Weißwürste bestellt man am Vormittag. Die alte Regel sagt, eine Weißwurst darf das Zwölf-Uhr-Läuten nicht hören.`},
{id:8, q:"Asamkirche München", n:"Asamkirche", c:"tempel", lat:48.13502, lon:11.56963, m:15, r:2, g:1,
 wp:["de:Asamkirche (München)"], o:[["muenchen.de: Asamkirche","https://www.muenchen.de/sehenswuerdigkeiten/asamkirche"]],
 s:"Winzige Kirche voller Gold, Marmor und Licht, die sich die Brüder Asam ab 1733 als private Kirche neben ihr Wohnhaus bauten. Eines der Hauptwerke des Spätbarock.",
 t:"Eintritt frei, sehr klein, bitte leise sein. Am besten am späten Vormittag, wenn Licht durch das obere Fenster fällt.",
 l:`## Vor der Kirche
Zwischen den Häusern der Sendlinger Straße ist diese Kirche nur etwa acht Meter breit, und doch gehört sie zu den Hauptwerken des Spätbarock. Gebaut haben sie zwei Brüder: Cosmas Damian Asam war Maler, Egid Quirin Asam Bildhauer und Stuckateur. Sie hatten in ganz Süddeutschland Kirchen ausgestattet. Hier waren sie ab 1733 zum ersten Mal ihre eigenen Auftraggeber. Niemand redete ihnen hinein.

Geweiht ist die Kirche dem heiligen Johannes Nepomuk, der wenige Jahre zuvor heiliggesprochen worden war. Nach der Legende war er Beichtvater der Königin von Böhmen. Weil er dem König nicht verriet, was sie gebeichtet hatte, ließ der ihn in Prag in die Moldau werfen. Über dem Portal siehst du ihn, von Engeln umgeben. Die rohen Felsen unten sehen aus, als wachse die Kirche aus dem Stein.

Links daneben steht das Wohnhaus von Egid Quirin Asam, mit einer Fassade voller Stuckfiguren.

## Im Innenraum
Bleib hinter dem Eingang kurz stehen, bis sich deine Augen an das Dunkel gewöhnt haben. Der Raum ist nur 22 Meter lang und acht Meter breit. An kaum einer Stelle bleibt die Wand ruhig. Alles schwingt, glänzt und bewegt sich.

Lass den Blick von unten nach oben wandern, denn so ist die Kirche gedacht. Unten, wo die Menschen sitzen, ist es dunkel. Das ist die Welt mit ihrem Leid. In der Mitte wird es heller, dieser Bereich in Weiß und Blau war dem Kaiser zugedacht. Und ganz oben, im Licht, öffnet sich der Himmel: Das Deckenbild erzählt das Leben des heiligen Nepomuk.

## Am Hochaltar
Vier gedrehte Säulen rahmen den Altar. Sie sind ein Gruß nach Rom, an Berninis berühmten Baldachin im Petersdom. Darüber schwebt Gottvater mit der dreifachen Papstkrone und hält den gekreuzigten Christus. Woher das Licht auf diese Gruppe fällt, siehst du nicht, denn das Fenster ist versteckt. Solche Theatereffekte hatten die Brüder in Italien gelernt.

Unter dem Altar liegt in einem gläsernen Schrein eine Reliquie des heiligen Nepomuk.

Beachte auch die Beichtstühle. Nepomuk ist der Patron des Beichtgeheimnisses, darum spielen sie hier eine so große Rolle.

## Ein Fenster zum Altar
Aus dem Schlafzimmer seines Hauses konnte Egid Quirin Asam direkt auf den Hochaltar schauen. Die Kirche war als Privatkirche geplant. Erst auf Drängen der Bürger wurde sie für alle geöffnet.

Fertig gesehen hat sie keiner der beiden Brüder. Cosmas Damian starb 1739. Bei der Weihe 1746 war noch nicht alles vollendet, und 1750 starb auch Egid Quirin. Er hatte sich gewünscht, in der Gruft seiner Kirche zu liegen, begraben wurde er aber in Mannheim.

1944 traf eine Bombe den Chor. Erst 1983 war die große Restaurierung abgeschlossen.`},
{id:9, q:"St. Michael München Neuhauser Straße", n:"Michaelskirche", c:"tempel", lat:48.13893, lon:11.57003, m:20, r:2,
 wp:["de:St. Michael (München)"], o:[["muenchen.de: Michaelskirche","https://www.muenchen.de/sehenswuerdigkeiten/michaelskirche"]],
 s:"Die größte Renaissancekirche nördlich der Alpen, gebaut ab 1583 für die Jesuiten. In der Fürstengruft liegt König Ludwig der Zweite.",
 t:"Kirche frei. Die Fürstengruft kostet wenige Euro und hat kürzere Öffnungszeiten.",
 l:`## An der Fassade
Mitten in der Fußgängerzone steht diese mächtige, helle Kirche. Herzog Wilhelm der Fünfte ließ sie ab 1583 für die Jesuiten bauen. Der Orden sollte Bayern katholisch halten, während sich im Norden die Reformation ausbreitete. Die Kirche wurde größer als ihr Vorbild, die Mutterkirche der Jesuiten in Rom. Der fromme Herzog baute so viel, dass sein Staat am Ende fast pleite war.

Lies die Fassade wie ein Plakat. Ganz oben im Giebel steht Christus. Darunter, in drei Reihen, siehst du 15 Herrscher, die sich um den Glauben verdient gemacht haben sollen. Auch der Bauherr selbst ist dabei. Und unten zwischen den beiden Portalen besiegt der Erzengel Michael den Teufel. Die Bronzefigur schuf Hubert Gerhard 1588. Die Botschaft war damals jedem klar: Der Glaube siegt über die Ketzerei.

## Im Kirchenraum
Geh hinein und schau nach oben. Über dir spannt sich ein Tonnengewölbe, rund 20 Meter breit und 28 Meter hoch, ohne eine einzige Säule im Raum. Nach dem Petersdom in Rom galt es als das größte seiner Art.

Viele zweifelten, ob das halten würde. 1590 stürzte tatsächlich etwas ein, aber nicht das Gewölbe, sondern der neue Turm. Er begrub den gerade fertigen Chor unter sich. Wilhelm gab nicht auf. Er ließ einen noch längeren Chor bauen, 1597 wurde die Kirche geweiht. Das Gewölbe hielt über 350 Jahre, bis es im November 1944 nach Bombentreffern einstürzte. Nach dem Krieg wurde es neu gemauert.

Geh langsam nach vorne. Die Bilder und der Stuck erzählen das Leben Jesu, vom Kind am Eingang bis zur Auferstehung im Chor. Am Hochaltar von 1589 siehst du noch einmal Michael im Kampf mit dem Teufel, gemalt von Christoph Schwarz.

Achte auf den Bronzeengel mit dem Weihwasserbecken, auch er ist ein Werk von Hubert Gerhard. Im rechten Querarm steht ein großes Kreuz von Giovanni da Bologna, einem der berühmtesten Bildhauer seiner Zeit. Und in einem kostbaren Schrein ruhen Reliquien der Ärzteheiligen Cosmas und Damian.

## Ein mutiger Prediger
Auf dieser Kanzel stand in den 1920er und 1930er Jahren der Jesuit Rupert Mayer. Er predigte offen gegen die Nationalsozialisten, wurde verhaftet und kam ins Konzentrationslager Sachsenhausen. Als es ihm dort sehr schlecht ging, brachte man ihn ins Kloster Ettal, wo er bis Kriegsende festgehalten wurde. Danach kehrte er zurück. An Allerheiligen 1945 brach er hier während der Predigt zusammen und starb noch am selben Tag. Sein Grab liegt ein paar Schritte weiter in der Bürgersaalkirche, und es ist fast immer jemand dort.

## In der Fürstengruft
Unter dem Chor liegen mehr als 30 Wittelsbacher in Särgen aus Metall, darunter der Bauherr Wilhelm der Fünfte und Kurfürst Maximilian der Erste, der die Mariensäule aufstellen ließ.

Die meisten Besucher kommen aber wegen eines anderen: Hier ruht König Ludwig der Zweite, der Neuschwanstein bauen ließ. Er starb im Juni 1886 im Starnberger See, und wie genau, ist bis heute umstritten. Wenige Tage später wurde er hier beigesetzt. Auf seinem Sarg liegen fast immer frische Blumen. Sein Herz ist nicht dabei. Es kam, wie es bei den Wittelsbachern Brauch war, in einer silbernen Urne nach Altötting. Ganz in der Nähe steht der Sarg seines Bruders Otto, der nach ihm König wurde, aber wegen einer Geisteskrankheit nie regierte.`},
{id:10, q:"Residenz München", n:"Residenz", c:"kolonial", lat:48.14111, lon:11.57806, m:120, r:3,
 wp:["de:Residenz München","de:Cuvilliés-Theater"], o:[["muenchen.de: Residenz","https://www.muenchen.de/sehenswuerdigkeiten/residenz"],["Bayerische Schlösserverwaltung: Residenz","https://www.residenz-muenchen.de"]],
 s:"Über 400 Jahre lang Stadtschloss der Wittelsbacher und eines der größten Schlossmuseen Europas: Antiquarium, Schatzkammer mit Kronen und Juwelen, dazu das Rokoko-Theater von Cuvilliés.",
 t:"Residenzmuseum oder Schatzkammer je ca. 10 €, Kombi ca. 15 €, unter 18 frei. Mindestens zwei Stunden einplanen.",
 l:`## Am Max-Joseph-Platz
Was von außen wie ein einziges Schloss aussieht, ist über vier Jahrhunderte zusammengewachsen. Am Anfang stand die Neuveste, eine Wasserburg aus dem späten 14. Jahrhundert am Rand der Stadt. 1508 zog der Herzog hierher um. Von da an regierten die Wittelsbacher Bayern von diesem Ort aus, bis zur Revolution im November 1918.

Jeder Herrscher baute an, im Stil seiner Zeit. Die Fassade zum Max-Joseph-Platz ist einer der jüngsten Teile. König Ludwig der Erste liebte Italien und ließ sie nach Palästen in Florenz entwerfen, vor allem nach dem Palazzo Pitti.

## Die Löwen in der Residenzstraße
An den Portalen zur Residenzstraße wachen vier Löwen aus Bronze. Unten an ihren Schilden sitzen kleine Löwenköpfe mit blank geriebenen Nasen. Darüberstreichen soll Glück bringen, und Studenten tun das gern vor Prüfungen.

Dazu erzählt man eine Geschichte. Ein Student soll um 1848 ein Spottgedicht auf Lola Montez, die Geliebte des Königs, an die Residenz geheftet haben. Ludwig setzte eine Belohnung auf den Täter aus. Da stellte sich der Student selbst und verlangte das Geld. Der König musste lachen und ließ ihn gehen, mit der Belohnung. Erleichtert hielt sich der Student draußen an der Löwennase fest.

## Im Antiquarium
Im Museum führt der Weg gleich zum ältesten Raum. Das Antiquarium ließ Herzog Albrecht der Fünfte ab 1568 für seine Sammlung antiker Skulpturen bauen, daher der Name. 66 Meter lang ist der Saal, einer der größten der Renaissance nördlich der Alpen. Seine Nachfolger machten daraus einen Festsaal.

Schau in die Gewölbe über den Fenstern. Dort sind 102 Ansichten von Städten, Märkten und Schlössern gemalt, das Herzogtum Bayern, wie es vor über 400 Jahren aussah. An den Wänden reihen sich die Büsten römischer Herrscher.

Gleich nebenan liegt der Grottenhof, ein kleiner Gartenhof mit einem Brunnen. Seine Wand ist über und über mit Muscheln besetzt.

## Ahnengalerie und Reiche Zimmer
In der Ahnengalerie hängen über hundert Porträts der Wittelsbacher, eingelassen in vergoldetes Schnitzwerk. Das ist Politik in Bildern. Kurfürst Karl Albrecht ließ den Gang ab 1726 einrichten, um zu zeigen, wie alt und bedeutend seine Familie war. Er wollte Kaiser werden, und 1742 gelang ihm das auch.

Dem gleichen Ziel dienten die Reichen Zimmer, ab 1730 von François Cuvilliés entworfen. Sie gehören zum Besten, was das Rokoko in Deutschland geschaffen hat. Es beginnt im Audienzzimmer, wo der Kurfürst unter einem roten Baldachin Gesandte empfing, und steigert sich von Raum zu Raum. Am Ende kommst du in ein winziges Kabinett aus rotem Lack und Gold, mit 129 kleinen Gemälden.

## Die Reiche Kapelle
Übersieh diesen kleinen Raum nicht. Maximilian der Erste ließ ihn 1607 weihen, als private Kapelle für sich und seine Frau. Wände und Boden sehen aus wie Bilder aus buntem Stein. Vieles davon ist Scagliola, eine Masse aus gefärbtem Gips, die so lange poliert wird, bis sie wie Marmor glänzt.

## Zerstört und wieder aufgebaut
Fast alles, was du siehst, stand 1944 in Flammen. Von rund 23500 Quadratmetern Dach blieben nach den Luftangriffen nur etwa 50 unversehrt. Möbel, Bilder, Wandbehänge und sogar Teile der Wandverkleidung hatte man rechtzeitig in Sicherheit gebracht. Nur deshalb konnte man die Räume wieder einrichten. Der Wiederaufbau dauerte Jahrzehnte. Die Gelbe Treppe ist erst seit 2021 wieder zugänglich.

## Schatzkammer und Theater
In der Schatzkammer, für die du ein eigenes Ticket brauchst, liegen über tausend Kostbarkeiten. 1565 legte Albrecht der Fünfte fest, dass der Familienschatz nie mehr verkauft werden darf. Such die Krone der bayerischen Könige und den kleinen Ritter Georg zu Pferd, ganz aus Gold, Email und Edelsteinen.

Auch das Cuvilliés-Theater hat eine Rettungsgeschichte. Im Krieg baute man die geschnitzten Logen aus und brachte sie weg, bevor das Gebäude zerstört wurde. Heute sitzen sie an neuer Stelle in der Residenz. In diesem Theater wurde 1781 Mozarts Oper Idomeneo uraufgeführt.`},
{id:11, q:"Feldherrnhalle München", n:"Odeonsplatz und Feldherrnhalle", c:"kolonial", lat:48.14168, lon:11.57716, m:15, r:3, sc:1,
 wp:["de:Odeonsplatz","de:Feldherrnhalle"], o:[["muenchen.de: Odeonsplatz","https://www.muenchen.de/sehenswuerdigkeiten/odeonsplatz"]],
 s:"Einer der schönsten Plätze Münchens mit italienischem Flair: die Feldherrnhalle nach Florentiner Vorbild, das Reiterdenkmal für Ludwig den Ersten und gleich daneben der Hofgarten.",
 t:"Die Feldherrnhalle ist wegen Sanierung eingerüstet, voraussichtlich bis 2028. Im Hofgarten gleich nebenan findest du Ruhe.",
 l:`## Auf dem Platz
Bis 1817 stand hier das Schwabinger Tor mit Wall und Graben, dahinter begannen Felder. Dann wuchs München nach Norden. Kronprinz Ludwig, der spätere König Ludwig der Erste, beauftragte den Architekten Leo von Klenze mit einer Prachtstraße, und dieser Platz wurde ihr Anfang. Ludwig liebte Italien, und das sieht man.

Seinen Namen hat der Platz vom Odeon, einem Konzert- und Ballsaal von 1828. Du findest es auf der Westseite. Es sieht dem Palais Leuchtenberg daneben zum Verwechseln ähnlich, denn Klenze baute die beiden als Spiegelbilder. Der Konzertsaal wurde im Krieg zerstört, heute arbeitet hier das Innenministerium.

Die leuchtend gelbe Kirche mit den zwei Türmen ist die Theatinerkirche. Sie hat hier eine eigene Führung.

Auf der anderen Seite des Platzes führt das Hofgartentor in den Hofgarten. Es war Klenzes erster Bau in München.

## Das Reiterdenkmal
Weiter nördlich reitet Ludwig der Erste selbst über den Platz, aufgestellt 1862. Zwei Pagen begleiten ihn. Auf ihren Tafeln steht sein Wahlspruch: gerecht und beharrlich. Für das Denkmal mussten zwei Musiker umziehen, die vorher hier standen, Gluck und Orlando di Lasso. Sie stehen jetzt am Promenadeplatz.

## Die Feldherrnhalle
Die offene Halle am Südende baute Friedrich von Gärtner 1841 bis 1844, nach dem Vorbild der Loggia dei Lanzi in Florenz. Ludwig wollte damit das bayerische Heer ehren. In den seitlichen Bögen stehen zwei Feldherren: Tilly führte im Dreißigjährigen Krieg die Truppen der katholischen Seite, Fürst Wrede kämpfte erst für und dann gegen Napoleon. Gegossen wurden sie aus dem Metall alter Kanonen. Das Denkmal in der Mitte kam 1892 dazu und erinnert an den Krieg gegen Frankreich 1870 und 1871. Die beiden Löwen aus Marmor an der Treppe folgten kurz nach 1900.

Seit dem Frühjahr 2025 wird die Halle saniert und ist eingerüstet, voraussichtlich bis 2028.

## Der 9. November 1923
Am Mittag dieses Tages marschierten Adolf Hitler und seine Anhänger durch die Stadt, um die Macht an sich zu reißen. Hier, neben der Feldherrnhalle, stellte sich ihnen die Landespolizei entgegen. Es fielen Schüsse. Vier Polizisten, 13 Putschisten und ein unbeteiligter Zuschauer starben. Der Putsch war gescheitert.

Nach 1933 machten die Nationalsozialisten daraus einen Heldenkult. An der Seite zur Residenzstraße hing eine Gedenktafel, bewacht von der SS, und wer vorbeiging, musste den Arm zum Hitlergruß heben.

Viele Münchner wollten das nicht und bogen vorher in die kleine Viscardigasse ab. Die Leute nannten sie bald Drückebergergassl. Geh die paar Schritte dorthin und schau auf den Boden: Seit 1995 zieht sich eine Spur aus bronzenen Pflastersteinen durch die Gasse, ein Kunstwerk von Bruno Wank. Und gegenüber, an der Residenz, erinnert eine Tafel an die vier getöteten Polizisten.`},
{id:58, q:"Theatinerkirche München", n:"Theatinerkirche", c:"tempel", lat:48.14203, lon:11.57661, m:20, r:3,
 wp:["de:Theatinerkirche (München)"], o:[["muenchen.de: Theatinerkirche","https://www.muenchen.de/sehenswuerdigkeiten/kirchen-und-kloester/theatinerkirche-st-kajetan"],["Süddeutscher Barock: Kloster und Kirche der Theatiner (PDF)","https://www.sueddeutscher-barock.ch/PDF_Bau/Muenchen_Theatiner.pdf"]],
 s:"Außen leuchtend gelb, innen ganz in Weiß: die erste Kirche des italienischen Hochbarock in München, gestiftet zum Dank für die Geburt des Thronfolgers Max Emanuel. In der Gruft ruhen viele Wittelsbacher.",
 t:"Der Eintritt in die Kirche ist frei. Die Fürstengruft ist nur samstags offen und kostet wenige Euro.",
 l:`## Ein Dank für den Thronfolger
Diese Kirche ist ein eingelöstes Versprechen. Kurfürst Ferdinand Maria und seine Frau Henriette Adelaide von Savoyen warteten jahrelang auf einen Erben. Das Paar gelobte, den Orden der Theatiner nach München zu holen und ihm eine Kirche zu bauen, wenn der Kinderwunsch in Erfüllung ginge. 1662 kam Max Emanuel zur Welt, und schon im April 1663 wurde der Grundstein gelegt.

Henriette Adelaide stammte aus Turin, und sie wollte eine Kirche, wie sie sie aus Italien kannte. Sie holte den Architekten Agostino Barelli aus Bologna. Sein Vorbild war die Kirche Sant'Andrea della Valle in Rom. So kam der italienische Hochbarock nach München.

## Vor der Fassade
Barelli zerstritt sich mit dem Bauleiter, einem Pater, und verließ München. Sein Nachfolger Enrico Zuccalli baute die Kuppel und die beiden Türme, fast 65 Meter hoch. Schau dir die großen Spiralen oben an den Turmhelmen an.

Die Fassade dazwischen blieb rund hundert Jahre unvollendet. Erst 1765 entwarf François Cuvilliés der Ältere die geschwungene Front im Stil des Rokoko, sein Sohn stellte sie 1768 fertig. Das leuchtende Gelb ist heute ein Wahrzeichen der Stadt. Im 19. Jahrhundert war die Kirche zeitweise grau.

## Im Innenraum
Geh hinein. Nach all dem Gelb überrascht das Weiß. Hier gibt es kaum Farbe und kaum Gold, dafür Stuck, wohin du schaust. Italienische Künstler haben in den 1670er und 1680er Jahren Ranken, Früchte, Blüten und Engel geformt, darunter Giovanni Nicolò Perti. Weil alles weiß ist, zeichnen nur Licht und Schatten die Formen. Am schönsten ist das, wenn die Sonne durch die Kuppelfenster fällt.

Schau an den mächtigen Halbsäulen entlang nach oben. Das Schiff ist 72 Meter lang, aber nur gut 15 Meter breit, deshalb wirkt es so steil. Stell dich dann unter die Kuppel. Sie ist über 60 Meter hoch, von innen siehst du bis hinauf in die Laterne.

Aus dem Weiß tritt ein dunkles Stück hervor: die Kanzel. Andreas Faistenberger hat sie in den 1680er Jahren aus Holz geschnitzt. Auch die Altarbilder setzen Farbe. Im Querschiff hängt ein über acht Meter hohes Gemälde von Joachim von Sandrart. Es zeigt den heiligen Kajetan, den Gründer des Ordens, wie er während der Pest in Neapel um Hilfe für die Kranken bittet.

## Was der Krieg zerstörte
1944 und 1945 trafen Bomben Kirche und Kloster. Der Hochaltar mit seinem großen Gemälde ging verloren. Es zeigte die kurfürstliche Familie, der die Kirche ihr Entstehen verdankt. Auch die vier Evangelisten wurden beschädigt, fast drei Meter hohe Figuren, die Balthasar Ableithner in den 1670er Jahren schnitzte. Bis 2019 wurde die Kirche innen und außen restauriert.

Die Theatiner selbst sind längst fort, ihr Kloster wurde 1801 aufgelöst. Seit 1954 betreuen Dominikaner die Kirche.

## Die Gräber der Wittelsbacher
Henriette Adelaide hat ihre Kirche nie fertig gesehen, sie starb 1676. Begraben ist sie hier, neben ihrem Mann. In der Fürstengruft unter der Kirche ruhen mehrere Dutzend Mitglieder der Familie, auch das Kind, dem die Kirche ihr Entstehen verdankt: Kurfürst Max Emanuel. Dazu kommen Kaiser Karl der Siebte, Bayerns erster König Max der Erste, König Otto von Griechenland und Prinzregent Luitpold. Die Gruft ist nur zu bestimmten Zeiten offen, zuletzt samstags, und kostet ein paar Euro.

König Max der Zweite und seine Frau Marie, die Eltern von Ludwig dem Zweiten, liegen oben in einer eigenen Seitenkapelle.`},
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
Im August 1789, wenige Wochen nach dem Sturm auf die Bastille in Paris, bestimmte Kurfürst Karl Theodor das sumpfige Land an der Isar zum Park für das Volk. Die Idee stammte von einem Amerikaner in bayerischen Diensten, Benjamin Thompson, dem späteren Grafen Rumford. Er hatte zuerst Gärten für Soldaten anlegen lassen, in denen sie Gemüse anbauten.

Ein Park für alle Bürger war damals etwas Besonderes. Eröffnet wurde er im Frühjahr 1792. Erst hieß er nach dem Kurfürsten Theodors Park, doch bald setzte sich der Name Englischer Garten durch. Denn er sollte nicht aussehen wie ein französischer Barockgarten mit geraden Achsen, sondern wie eine natürliche Landschaft, wie in England.

Das Aussehen prägte der Gartenkünstler Friedrich Ludwig von Sckell. Geschwungene Wege, weite Wiesen, Baumgruppen, Bäche: Alles wirkt zufällig, aber jeder Blick ist geplant.

Mit rund 375 Hektar ist der Park größer als der Central Park in New York. Er hat 78 Kilometer Wege und mehr als hundert Brücken und Stege. Im nördlichen Teil, der Hirschau, weiden im Sommer manchmal sogar Schafe.

## Am Chinesischen Turm
Der Turm ist fast so alt wie der Park. 1790 war er fertig, 25 Meter hoch und ganz aus Holz. China war damals in Europa große Mode. Das Vorbild steht in London, in den Kew Gardens, und ist doppelt so hoch. Unser Turm brannte mehrmals ab, zuletzt 1944 nach Bombenangriffen. Seit 1952 steht er wieder, genau wie vorher.

Oben auf dem Turm spielt oft eine Blaskapelle, und darunter liegt einer der größten Biergärten der Stadt mit rund 7000 Plätzen. Du holst dir dein Bier am Ausschank und an den Buden Brezn, Hendl oder Steckerlfisch.

Gleich daneben dreht sich seit 1913 ein Kinderkarussell mit holzgeschnitzten Tieren.

## Tanz im Morgengrauen
Einmal im Jahr ist hier schon um sechs Uhr früh Hochbetrieb. Um 1880 trafen sich am Chinesischen Turm sonntags im Morgengrauen die Köchinnen, Dienstmädchen und Hausknechte zum Tanzen, manchmal bis zu 5000. Später am Tag hatten sie keine Zeit, da mussten sie arbeiten. 1904 verbot die Polizei den Ball, aus Mangel an Sittlichkeit, wie es hieß.

1989, zum 200. Geburtstag des Parks, hat man ihn wiederbelebt. Seitdem kommen jedes Jahr am dritten Sonntag im Juli Tausende in Tracht zum Kocherlball.

## Wenn du weitergehst
Ein Stück südlich steht auf einem künstlichen Hügel der Monopteros, ein kleiner Rundtempel mit schönem Blick auf die Altstadt. Nach Norden sind es nur ein paar Minuten zum Kleinhesseloher See, dort kannst du im Sommer Boote ausleihen.`},
{id:14, q:"Eisbachwelle München", n:"Eisbachwelle", c:"spaziergang", lat:48.14345, lon:11.58782, m:15, r:3,
 wp:["de:Eisbach (Isar)"], o:[["muenchen.de: Eisbach-Surferwelle","https://www.muenchen.de/sehenswuerdigkeiten/eisbach-surferwelle"],["Stadt München: Eisbachwelle wieder frei","https://stadt.muenchen.de/news/eisbachwelle-wieder-zum-surfen-frei.html"]],
 s:"Mitten in der Stadt surfen Leute auf einer stehenden Welle im Eisbach, gleich neben dem Haus der Kunst. Seit Mai 2026 ist Surfen hier wieder erlaubt.",
 t:"Von der Brücke an der Prinzregentenstraße aus zuschauen. Baden ist verboten, die Strömung ist gefährlich.",
 l:`## An der Brücke
Unter der Brücke an der Prinzregentenstraße schießt der Eisbach aus einem Tunnel und bildet eine stehende Welle. Sie entstand in den 1970er Jahren durch Einbauten im Bachbett. Bald sprangen die Ersten mit dem Brett hinein. Jahrzehntelang war das nicht geregelt. Erst 2010 übernahm die Stadt das Gelände vom Freistaat, und das Surfen wurde offiziell geduldet.

Die Surfer stehen am Ufer Schlange, springen nacheinander aufs Wasser und reiten die Welle, bis sie fallen. Selbst im Winter stehen hier oft welche in dicken Neoprenanzügen. Der Bach wird auch im Sommer kaum wärmer als 15 Grad.

## Eine Welle mit Geschichte
Im Frühjahr 2025 verunglückte hier eine Surferin tödlich, danach wurde das Surfen verboten. Im Herbst 2025 verschwand die Welle nach Arbeiten am Bachbett ganz, und es begann ein langer Streit darüber, wie man sie zurückholt. Seit dem 8. Mai 2026 ist Surfen wieder erlaubt, aber nur für Erfahrene, mit einer Leine, die sich selbst löst, und nicht nach 22 Uhr.

Für alle anderen gilt: bitte nur zuschauen. Die Strömung ist stark, und unter Wasser liegen Steinblöcke.`},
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
Wo du jetzt stehst, war bis 1802 ein Franziskanerkloster mit Friedhof. Bayern löste damals seine Klöster auf, das Gebäude wurde abgerissen, und der Weg war frei für einen königlichen Platz.

In der Mitte sitzt Max der Erste Joseph, seit 1806 Bayerns erster König. Das Denkmal entwarf der Berliner Bildhauer Christian Daniel Rauch. Der König selbst war nicht begeistert. Er wollte nicht im Sitzen dargestellt werden und soll sich sehr derb über den Stuhl geäußert haben. Aufgestellt wurde das Denkmal erst 1835, zehn Jahre nach seinem Tod. So konnte er sich nicht mehr wehren.

## Das Nationaltheater
Der Tempel mit den Säulen und dem doppelten Giebel ist das Nationaltheater, das Haus der Bayerischen Staatsoper. Der junge Architekt Karl von Fischer hat es entworfen, 1818 wurde es eröffnet.

Nur gut vier Jahre später, am 14. Januar 1823, fing während einer Vorstellung die Dekoration Feuer. Es war einer der kältesten Winter des Jahrhunderts, und das Löschwasser war eingefroren. Also, so wird erzählt, schaffte man Bier aus dem nahen Hofbräuhaus heran und löschte damit. Das Theater war trotzdem nicht zu retten. Schon zwei Jahre später war es wieder aufgebaut, diesmal unter Leo von Klenze.

## Die Zeit Richard Wagners
König Ludwig der Zweite verehrte Richard Wagner und gab viel Geld für ihn aus. So wurden hier vier seiner großen Opern uraufgeführt: Tristan und Isolde, Die Meistersinger von Nürnberg, Das Rheingold und Die Walküre.

Im Oktober 1943 zerstörten Bomben das Haus bis auf die Außenmauern. Richard Strauss, der hier in München geboren war, traf das tief. Viele Münchner spendeten für den Wiederaufbau. Im November 1963 öffnete das Theater wieder, nach dem alten Vorbild. Rund 2100 Zuschauer passen hinein, und die Bühne gehört zu den größten der Welt.

## Die Maximilianstraße
Östlich beginnt die Maximilianstraße, die König Max der Zweite ab den 1850er Jahren anlegen ließ. Er wollte einen ganz neuen Baustil dafür, eine Mischung aus Gotik und Renaissance, die man nach ihm Maximilianstil nennt. Sein Vater Ludwig der Erste mochte das gar nicht und soll die Straße gemieden haben. Heute reihen sich hier Luxusgeschäfte. Ganz am Ende siehst du über der Isar das Maximilianeum, den Sitz des Bayerischen Landtags.`},
{id:17, q:"Königsplatz München", n:"Königsplatz", c:"kolonial", lat:48.14595, lon:11.56575, m:20, r:2, sc:1,
 wp:["de:Königsplatz (München)","de:Glyptothek"], o:[["muenchen.de: Königsplatz","https://www.muenchen.de/sehenswuerdigkeiten/koenigsplatz"]],
 s:"König Ludwig der Erste ließ hier ein Stück Athen nachbauen: Propyläen, Glyptothek mit antiken Skulpturen und Antikensammlung, angeordnet um eine große Wiese.",
 t:"Die Glyptothek hat ein schönes Café im Innenhof. Sonntags kosten viele staatliche Museen nur 1 €.",
 l:`## Ein Stück Griechenland
Ludwig der Erste war von der Antike begeistert, und er wollte aus München ein Isar-Athen machen. Hier, damals noch am Rand der Stadt, entstand sein Traum. Die Idee zum Platz stammte von Karl von Fischer, gebaut hat ihn Leo von Klenze, das Vorbild war die Akropolis.

Dreh dich einmal im Kreis. Du siehst die drei klassischen Säulenordnungen nebeneinander. Das Tor im Westen ist dorisch, schwer und schlicht. Die Glyptothek im Norden ist ionisch, mit den Schnecken oben an den Säulen. Und das Gebäude gegenüber ist korinthisch, geschmückt mit Blättern.

## Glyptothek und Antikensammlungen
Die Glyptothek wurde 1830 eröffnet, als erstes öffentliches Museum der Stadt. Schon als Kronprinz schickte Ludwig seine Agenten durch Italien und Griechenland, um die besten Stücke zu kaufen. Darunter ist der Barberinische Faun, ein schlafender Satyr, über 2200 Jahre alt. 1813 kamen die Giebelfiguren des Aphaiatempels von der Insel Ägina dazu. Nach den Bomben des Krieges hat man die bunt ausgemalten Säle nicht rekonstruiert. Die Skulpturen stehen seit 1972 vor schlichtem, hell geschlämmtem Backstein.

Gegenüber zeigen die Staatlichen Antikensammlungen griechische Vasen, Bronzen und Goldschmuck.

## Die Propyläen
Das große Tor im Westen war nie ein Stadttor, sondern ein Denkmal. Ludwigs Sohn Otto war seit 1832 König von Griechenland, und die Reliefs erzählen vom Freiheitskampf der Griechen gegen die Osmanen. In den Durchgängen stehen die Namen von Freiheitskämpfern, auch der des Dichters Lord Byron.

Die Geschichte nahm eine bittere Wendung. Ludwig musste 1848 abdanken und bezahlte das Tor danach aus eigener Tasche. 1862 wurde es fertig, und noch im selben Jahr verlor Otto in Athen seinen Thron.

## Ein dunkles Kapitel
Am 10. Mai 1933 brannten auf diesem Platz Bücher. Studenten warfen Werke von Erich Kästner, Kurt Tucholsky und vielen anderen ins Feuer. Seit 2021 erinnert ein Kunstwerk von Arnold Dreyblatt daran. Du findest es auf der Kiesfläche vor den Antikensammlungen: eine große runde Scheibe, auf der sich die Titel von 310 verbotenen Büchern in einer Spirale aneinanderreihen.

Danach machten die Nationalsozialisten den Platz zu ihrem Aufmarschgelände. Das Gras verschwand unter rund 20000 Granitplatten. An der Ostseite entstanden zwei sogenannte Ehrentempel mit den Särgen der Putschisten von 1923. Die amerikanische Armee sprengte sie im Januar 1947, die überwucherten Sockel sind noch da. Daneben stehen die früheren Parteibauten. In einem davon, dem Führerbau, üben heute Musikstudenten.

Nach dem Krieg war der Königsplatz jahrzehntelang ein Parkplatz. Erst 1988 waren die Platten weg und das Gras wieder da. Mehr über diese Zeit zeigt das NS-Dokumentationszentrum gleich nebenan.`},
{id:18, q:"Alte Pinakothek München", n:"Alte Pinakothek", c:"museum", lat:48.14830, lon:11.56995, m:120, r:3,
 wp:["de:Alte Pinakothek"], o:[["Pinakotheken","https://www.pinakothek.de"],["muenchen.de: Alte Pinakothek","https://www.muenchen.de/sehenswuerdigkeiten/alte-pinakothek"]],
 s:"Eines der bedeutendsten Gemäldemuseen der Welt, eröffnet 1836: Dürer, Rubens, Raffael, Leonardo, Rembrandt. Allein Rubens hat hier einen eigenen riesigen Saal.",
 t:"Montags geschlossen. Sonntags Eintritt nur 1 €. Die Neue Pinakothek nebenan ist wegen Sanierung voraussichtlich noch Jahre zu.",
 l:`## Vor dem Gebäude
Als die Alte Pinakothek 1836 eröffnet wurde, galt sie als größtes Museum der Welt. Leo von Klenze hatte sie für König Ludwig den Ersten gebaut, und sie war ihrer Zeit voraus: Die großen Säle bekommen ihr Licht von oben, die kleinen Kabinette von Norden. Viele Museen machten das nach, auch die Eremitage in Sankt Petersburg.

Schau dir die lange Fassade an. In der Mitte siehst du große Flächen aus schlichtem Backstein, ohne den Schmuck der übrigen Wand. Hier klaffte nach den Bomben des Zweiten Weltkriegs ein Loch von 45 Metern. Der Architekt Hans Döllgast hat es in den 1950er Jahren geschlossen, aber nicht versteckt. Die Narbe sollte sichtbar bleiben. Die Gemälde waren gleich zu Kriegsbeginn in Sicherheit gebracht worden.

Innen führt Döllgasts Treppe an der Südseite nach oben, lang, gerade und hell. Viele halten sie für den schönsten Raum des Hauses.

## Dürer und Altdorfer
Im Obergeschoss schaut dich Albrecht Dürer an. Sein Selbstbildnis im Pelzrock malte er im Jahr 1500, mit 28 Jahren. Frontal, mit langem Haar und dieser Handhaltung stellte man sonst nur Christus dar. Ob das Hochmut war oder Frömmigkeit, darüber streitet man bis heute. Von ihm sind auch die Vier Apostel. Sie gehörten der Stadt Nürnberg, bis Kurfürst Maximilian sie 1627 mit sanftem Druck nach München holte.

Such dann Altdorfers Alexanderschlacht von 1529. Geh ganz nah heran: Tausende winzige Reiter und Soldaten kämpfen um den Sieg über die Perser. Dann tritt zurück, und du siehst, dass der Maler die ganze Welt dahinter gelegt hat, mit Meeren, Bergen und einem gekrümmten Horizont. Napoleon ließ das Bild nach Paris bringen. Es heißt, er habe es in sein Badezimmer gehängt.

## Der Saal des Peter Paul Rubens
Im größten Saal hängt das Jüngste Gericht, über sechs Meter hoch. Es ist das größte Bild des Hauses. Überhaupt ist die Sammlung von Werken des Rubens eine der größten der Welt. Zwölf seiner Bilder kaufte Kurfürst Max Emanuel 1698 auf einen Schlag in Antwerpen.

## Italien, Holland, Frankreich
Die Madonna mit der Nelke gilt als Frühwerk von Leonardo da Vinci, gemalt um 1473, als er gerade Anfang zwanzig war. Von Raffael sind mehrere Bilder da, das früheste ist die Heilige Familie aus dem Hause Canigiani. Rembrandt begegnest du als jungem Mann: Sein Selbstbildnis von 1629 ist ganz klein, das Gesicht liegt halb im Schatten. Und François Boucher malte 1756 Madame de Pompadour, die Geliebte des französischen Königs, in einem Kleid voller Rosen.

Nimm dir lieber wenige Säle in Ruhe vor als alle im Laufschritt.`},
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
Der Ingenieur Oskar von Miller gründete das Deutsche Museum 1903. Seine Idee war damals neu: Technik und Naturwissenschaft nicht nur zeigen, sondern begreifbar machen. Besucher sollten Knöpfe drücken, Maschinen laufen sehen und selbst experimentieren.

Die Stadt stellte dafür die Kohleninsel in der Isar zur Verfügung, und 1906 legte Kaiser Wilhelm der Zweite den Grundstein. Dann kamen der Erste Weltkrieg und die Inflation. Eröffnet wurde das Haus erst am 7. Mai 1925, Millers 70. Geburtstag. Im Zweiten Weltkrieg wurden rund 80 Prozent der Gebäude zerstört oder beschädigt. 1948 ging es wieder los.

## In der Ausstellung
Das Museum wird gründlich modernisiert. Eine Hälfte ist seit Juli 2022 neu eröffnet, mit 19 Dauerausstellungen. Die andere Hälfte ist bis voraussichtlich 2028 geschlossen, darum fehlen zurzeit auch zwei alte Lieblinge, das Bergwerk und die Hochspannungsanlage mit ihren Blitzen.

Offen ist trotzdem mehr, als du an einem Tag schaffst. In der großen Halle für Luftfahrt und Raumfahrt siehst du historische Flugzeuge wie die Ju 52. Bei den Musikinstrumenten und in der Chemie gibt es Vorführungen. Such auch den ersten Dieselmotor.

Ein unscheinbares Stück hat die Welt verändert: ein einfacher Tisch mit Messgeräten. Mit solchen Geräten, damals auf mehrere Räume verteilt, wiesen Otto Hahn und Fritz Straßmann 1938 in Berlin die Spaltung des Atomkerns nach, Lise Meitner lieferte kurz darauf die Erklärung dafür.

Such dir zwei oder drei Bereiche aus, die dich interessieren. Zum Museum gehören auch das Verkehrszentrum auf der Theresienhöhe und die Flugwerft in Schleißheim.`},
{id:24, q:"Schloss Nymphenburg", n:"Schloss Nymphenburg", c:"kolonial", lat:48.15830, lon:11.50330, m:150, r:3, sc:1,
 wp:["de:Schloss Nymphenburg","de:Amalienburg"], o:[["Bayerische Schlösserverwaltung: Nymphenburg","https://www.schloss-nymphenburg.de"],["muenchen.de: Schloss Nymphenburg","https://www.muenchen.de/sehenswuerdigkeiten/schloss-nymphenburg"]],
 s:"Die prächtige Sommerresidenz der Wittelsbacher mit über 600 Metern Fassade, der Schönheitengalerie und einem riesigen Park mit kleinen Lustschlössern wie der Amalienburg.",
 t:"Mit der Tram 17 ab Hauptbahnhof. Der Park ist frei, die Parkburgen sind im Winter geschlossen.",
 l:`## Vor dem Schloss
Nymphenburg ist ein Geschenk zur Geburt. Als 1662 endlich der Thronfolger Max Emanuel zur Welt kam, schenkte Kurfürst Ferdinand Maria seiner Frau Henriette Adelaide von Savoyen das Land vor der Stadt. Ab 1664 baute Agostino Barelli ihr ein Sommerschloss nach italienischem Vorbild. Er hatte auch die Theatinerkirche entworfen, die aus demselben Anlass entstand. Ihr Schloss ist der hohe Block in der Mitte.

Alles andere kam später. Max Emanuel, das Kind von damals, wollte es so groß wie sein Vorbild, der französische König. Er ließ Galerien und Pavillons anbauen. Heute misst die Anlage von einem Ende zum anderen über 600 Meter.

Der Kanal vor dem Schloss führt schnurgerade auf die Stadt zu. Wenn er zufriert, trifft sich hier halb München zum Eisstockschießen und Schlittschuhlaufen.

## Im Steinernen Saal
Drinnen stehst du gleich im prächtigsten Raum. Der Steinerne Saal reicht über drei Stockwerke. Das Deckenbild und den Stuck schuf Johann Baptist Zimmermann in den 1750er Jahren. Oben fährt der Sonnengott Helios in seinem Wagen über den Himmel. Durch die hohen Fenster schaust du auf der einen Seite zur Stadt, auf der anderen weit in den Park.

## Die Schönheitengalerie
König Ludwig der Erste ließ ab 1827 schöne Frauen malen, 36 Porträts, alle von Joseph Stieler. Das Besondere: Es zählte nicht der Stand. Neben Adeligen hängt Helene Sedlmayr, die Tochter eines Schuhmachers, bis heute der Inbegriff der schönen Münchnerin.

Such auch die Dame in Schwarz mit den roten Blumen im Haar. Das ist Lola Montez. Sie gab sich als spanische Tänzerin aus, kam aber aus Irland. Ludwig war über sechzig und verfiel ihr. Er machte sie zur Gräfin, und die Empörung darüber trug dazu bei, dass er 1848 abdanken musste.

Ein paar Räume weiter liegt das Schlafzimmer der Königin. Hier kam am 25. August 1845 Ludwig der Zweite zur Welt, am Geburtstag seines Großvaters.

## Im Park
Hinter dem Schloss beginnt ein Park von rund 180 Hektar. Nah am Schloss ist er streng und französisch, mit geraden Linien und Fontänen. Weiter hinten machte Friedrich Ludwig von Sckell ab 1804 eine englische Landschaft daraus, mit Seen, Wiesen und Wald.

Zwischen den Bäumen verstecken sich vier kleine Schlösser. Das schönste ist die Amalienburg, die François Cuvilliés von 1734 bis 1739 als Jagdschlösschen für die Kurfürstin Maria Amalia baute. Im runden Spiegelsaal schimmert alles in Silber und Blau, und die Spiegel holen den Park herein. Gleich daneben gibt es sogar ein eigenes Zimmer für die Jagdhunde.

Die Badenburg war ein Badehaus, mit einem gekachelten Becken, das groß genug zum Schwimmen ist. Von einer Galerie darüber konnte man zusehen. Die Pagodenburg spielt mit chinesischen Motiven, sie ist voraussichtlich bis April 2027 geschlossen. Und die Magdalenenklause wurde von Anfang an als Ruine gebaut, samt Rissen in der Wand. Hier wollte sich Max Emanuel vom Hofleben zurückziehen und über die Vergänglichkeit nachdenken. Er starb 1726, bevor sie fertig war.

Alle vier Schlösschen sind nur von April bis Mitte Oktober offen. Der Park selbst kostet nichts.`},
{id:25, q:"Olympiaberg München", n:"Olympiapark", c:"aussicht", lat:48.16950, lon:11.55180, m:90, r:3, sc:1,
 wp:["de:Olympiapark München","de:Olympiaturm"], o:[["Olympiapark München","https://www.olympiapark.de"],["muenchen.de: Olympiaturm","https://www.muenchen.de/sehenswuerdigkeiten/olympiaturm"]],
 s:"Der Park der Sommerspiele 1972 mit dem berühmten Zeltdach. Vom Olympiaberg, aus Trümmerschutt aufgeschüttet, hast du einen weiten Blick über die Stadt bis zu den Alpen.",
 t:"U3 bis Olympiazentrum. Der Olympiaturm ist bis voraussichtlich Ende 2027, das Stadion bis mindestens 2027 wegen Sanierung geschlossen, der Olympiaberg ist frei und immer offen.",
 l:`## Im Park
Bevor hier Sportler liefen, landeten Flugzeuge. Das Oberwiesenfeld war der Flughafen der Stadt. 1938 kam hier der britische Premierminister Chamberlain an, um das Münchner Abkommen zu unterschreiben. Nach dem Krieg lud man auf dem Gelände Trümmer ab.

1966 bekam München die Olympischen Spiele für 1972. Es sollten die ersten in Deutschland seit 1936 werden, und alles sollte anders sein als damals unter Hitler: heiter, offen, leicht. Der Architekt Günter Behnisch entwarf mit seinem Büro keine strengen Achsen, sondern eine Landschaft mit Hügeln und einem See. Die Stadien versenkte er in Mulden.

## Das Zeltdach
Darüber spannt sich das berühmte Dach. Es ist rund 75000 Quadratmeter groß, das sind mehr als zehn Fußballfelder. Ein Netz aus Stahlseilen hängt an hohen Masten, darauf liegen durchsichtige Platten aus Acrylglas. Der Ingenieur Frei Otto, der Fachmann für Zelte, half mit, die Form zu finden. So etwas hatte in dieser Größe noch niemand gebaut. Ursprünglich dachte man, das Dach nach den Spielen wieder abzubauen. Heute steht der ganze Park unter Denkmalschutz, und München bewirbt sich damit als Welterbe der UNESCO.

Das Stadion ist seit September 2025 für zwei bis drei Jahre wegen Sanierung geschlossen.

## Der 5. September 1972
Zehn Tage lang waren es die heiteren Spiele. Dann überfielen am frühen Morgen palästinensische Terroristen die israelische Mannschaft im Olympischen Dorf und nahmen Geiseln. Zwei Sportler starben gleich in der Unterkunft. Die Befreiung der anderen auf dem Flugplatz Fürstenfeldbruck scheiterte in der Nacht. Elf Israelis und ein bayerischer Polizist wurden ermordet, fünf der Terroristen kamen um.

Seit 2017 gibt es im Nordosten des Parks einen Erinnerungsort. Er ist wie eine Wunde in einen Hügel geschnitten. Dort lernst du jeden der zwölf Ermordeten kennen, mit Bild und Lebensgeschichte.

## Auf dem Olympiaberg
Der Berg, auf dem du stehst, ist fast 60 Meter hoch und besteht aus dem Schutt der im Krieg zerbombten Häuser. Von oben siehst du das Zeltdach, den See und das BMW-Hochhaus. Im Süden liegt die Innenstadt mit den Frauentürmen, und bei Föhn steht dahinter die Alpenkette. Der Olympiaturm ist 291 Meter hoch, aber bis voraussichtlich Ende 2027 geschlossen.

## Die Kirche des Einsiedlers
Am südlichen Rand des Parks lebte jahrzehntelang der Russe Timofej Prochorow. Er kam 1952 nach München und baute mit seiner Gefährtin Natascha aus Trümmern eine kleine Kirche, ohne jede Genehmigung. Als die Olympiabauten kamen, sollte sie weg. Die Münchner protestierten, und sie durfte bleiben. Timofej starb 2004, mit wohl 110 Jahren. Die Kirche ist 2023 abgebrannt, sie soll neu entstehen. Haus, Kapelle und Garten gibt es noch, und du kannst sie besuchen.`},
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
 l:`## Am Siegestor
König Ludwig der Erste wollte am Ende seiner Prachtstraße einen Triumphbogen, nach dem Vorbild des Konstantinsbogens in Rom. Gewidmet ist er dem bayerischen Heer. Friedrich von Gärtner begann 1843 mit dem Bau. Als das Tor 1850 fertig war, lebte der Architekt nicht mehr, und Ludwig war nicht mehr König.

Oben steht die Bavaria in einem Wagen, den nicht Pferde ziehen, wie es üblich wäre, sondern vier Löwen. Die ganze Gruppe wiegt über 20 Tonnen. Sie schaut nach Norden, den heimkehrenden Soldaten entgegen.

Im Krieg wurde das Tor schwer beschädigt. Beim Wiederaufbau hat man das nicht versteckt. Geh auf die Südseite, zur Stadt hin. Dort blieb die Wand kahl, und statt der alten Inschrift steht ein Satz, der aus dem Siegestor ein Mahnmal macht: Dem Sieg geweiht, vom Krieg zerstört, zum Frieden mahnend. Die Löwen kamen erst 1972 zurück nach oben.

## Die Ludwigstraße
Vom Tor bis zur Feldherrnhalle verläuft die Ludwigstraße einen Kilometer schnurgerade. Im Süden baute Leo von Klenze, im Norden sein Nachfolger Gärtner. Der Stadt war das alles zu teuer und zu lang. Ludwig, damals noch Kronprinz, drohte, seine Residenz nach Ingolstadt oder Regensburg zu verlegen, und setzte sich durch.

Auf dem Weg zum Odeonsplatz kommst du an der Universität vorbei, dann an der Ludwigskirche mit ihren zwei hellen Türmen. Geh dort kurz hinein. Hinter dem Altar malte Peter Cornelius das Jüngste Gericht, eines der größten Altarfresken der Welt. Danach folgt die Bayerische Staatsbibliothek.

Nördlich des Tors beginnt die Leopoldstraße, und du bist in Schwabing, dem früheren Künstlerviertel.`},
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
