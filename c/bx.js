/* Stadtgänger: Stadtdaten Brüssel, aus quelle/cities/bx-1-orte.js, quelle/cities/bx-2-info.js, quelle/cities/bx-3-fuehrer.js, quelle/cities/bx-5-reise.js (build.py, Audit B4) */
(function(){ const PREPARED = {push(){}};
/* ---------- Brüssel: Orte (fertig vorbereitete Stadt, Audio-Präfix "bx-") ----------
   Recherche Dez. 2026 mit dem festen Quellen-Mix: visit.brussels, Brussels Museums (Museumsführer 2026), Betreiber und Museen,
   Wikipedia, Brüsseler Presse (BX1, The Brussels Times, L'Avenir), Reiseführer und Stadtblogs. Koordinaten mit OpenStreetMap (Nominatim)
   und Wikipedia abgeglichen (Workflow „Orte prüfen“, quelle/check-bx.json). Ohne Umgebung (Pez' Wunsch).
   Nicht aufgenommen: Jüdisches Museum (Umbau bis 2028). Preise und Öffnungszeiten nur als Richtwert.
   Feld o = weitere Quellen, daraus wird p.src. */
const BX_VB = ["visit.brussels", "https://www.visit.brussels/en/visitors/what-to-do/top-10-museums-and-attractions.html"];
const BX_BM = ["Brussels Museums – Museumsführer 2026", "https://www.brusselsmuseums.be/assets/files/Brussels-Museums_Guide-des-musees-2026_BAT-web.pdf"];
const BX_LP = ["Lonely Planet – Brüssel", "https://www.lonelyplanet.com/belgium/brussels/attractions"];
const BX_HG = ["brusselstourism.org – Geheimtipps", "https://www.brusselstourism.org/brussels-hidden-gems-secret-spots/"];
const BX = {
  id: "bx", name: "Brüssel", gq: "Bruxelles", region: "Belgien", alias: ["Bruxelles", "Brussel", "Brussels", "Bruessel", "Ville de Bruxelles", "Stad Brussel"],
  center: [50.8467, 4.3525], prep: 1,
  catNames: {tempel: "Kirchen", kolonial: "Paläste & Pracht", museum: "Museen", streetart: "Comics & Figuren", essen: "Bier & Genuss", viertel: "Plätze & Viertel", spaziergang: "Parks & Teiche", aussicht: "Aussicht"},
  transport: [{n: "Metro & Tram (STIB)", min: 1, max: 30, gm: "transit"}, {n: "Bus (STIB)", min: 1, max: 30, gm: "transit"}, {n: "Taxi", min: 1, max: 25, gm: "driving"}],
  intro: "Brüssel ist Hauptstadt Belgiens und Sitz der wichtigsten EU-Einrichtungen. Um die prachtvolle Grand-Place liegen enge Gassen, elegante Passagen und alte Bierlokale. Oben auf dem Hügel warten Magritte, Bruegel und der Königspalast, in den Vierteln rundherum Jugendstilhäuser von Victor Horta, Flohmärkte und Comicbilder an den Hauswänden. Dazu gibt es Waffeln, Pralinen und Fritten.",
  pois: [
{id:1, q:"Grand-Place, 1000 Bruxelles", n:"Grand-Place", c:"viertel", lat:50.84671, lon:4.35252, m:30, r:3, sc:1,
 wp:["en:Grand-Place"], o:[["UNESCO-Welterbe: La Grand-Place","https://whc.unesco.org/en/list/857"], BX_VB],
 s:"Der große Platz im Herzen der Stadt ist von vergoldeten Zunfthäusern und dem gotischen Rathaus umgeben. Seit 1998 gehört er zum UNESCO-Welterbe.",
 t:"Komm zweimal: früh am Morgen, wenn der Platz fast leer ist, und abends, wenn die Fassaden angestrahlt sind. Der Blumenteppich liegt nur in geraden Jahren im August hier, das nächste Mal 2028.",
 l:`## Mitten auf dem Platz
Stell dich in die Mitte und dreh dich einmal langsam im Kreis. Der Platz ist etwa 110 Meter lang und 68 Meter breit. Im Mittelalter war hier der Markt. Daran erinnert auch der niederländische Name Grote Markt.

Was du siehst, wirkt wie aus einem Guss, und das hat einen traurigen Grund. Im August 1695 ließ der französische König Ludwig der Vierzehnte Brüssel beschießen. Rund 4.000 Häuser wurden zerstört, und auf dem Platz blieb kaum mehr als die steinerne Hülle des Rathauses stehen. Die Zünfte bauten ihre Häuser in nur wenigen Jahren wieder auf, schöner als zuvor. Die Stadt prüfte jeden Entwurf, damit alles zusammenpasste.

## Die Zunfthäuser
Jedes Haus hat einen Namen und gehörte meist einer Zunft. Links vom Rathaus steht der Schwan, das Haus der Metzger. Daneben der Goldene Baum der Brauer, auf dessen Giebel ein Reiter sitzt. An der Schmalseite siehst du das Haus der Schiffer, sein Giebel ist geformt wie das Heck eines Schiffes. Ganz an der Ecke steht das Haus der Bäcker, der König von Spanien.

Im Haus der Taube wohnte 1852 der Schriftsteller Victor Hugo, der aus Frankreich geflohen war.

## Dunkle Stunden
Der Platz war auch Richtstätte. 1568 wurden hier die Grafen Egmont und Hoorn enthauptet, weil sie sich gegen die Politik des spanischen Königs gestellt hatten. Ihr Tod heizte den Aufstand der Niederlande gegen Spanien an. Goethe schrieb später ein Drama über Egmont, und Beethoven die Musik dazu.`},
{id:2, q:"Hôtel de Ville, Grand-Place, Bruxelles", n:"Rathaus", c:"kolonial", lat:50.84639, lon:4.35200, m:20, r:3, sc:1,
 wp:["en:Brussels Town Hall"], o:[["grandplace.org – Town Hall","https://grandplace.org/en/town-hall/"], BX_VB],
 s:"Das gotische Rathaus aus dem 15. Jahrhundert überstand als einziges Gebäude am Platz den Beschuss von 1695. Auf dem 96 Meter hohen Turm dreht sich der Erzengel Michael im Wind.",
 t:"Die Säle kannst du an einigen Tagen der Woche besichtigen, zuletzt montags, mittwochs und sonntags von 11 bis 17 Uhr. Prüfe die Tage vorher. Der Innenhof ist oft frei zugänglich.",
 l:`## Vor der Fassade
Such den Fehler. Der Turm steht nicht in der Mitte, der linke Flügel ist länger als der rechte, und das Tor sitzt schief unter dem Turm. Eine Legende erzählt, der Baumeister habe das zu spät bemerkt und sich vom Turm gestürzt. In Wahrheit wurde das Rathaus in Etappen gebaut. Der linke Flügel entstand ab 1401, der rechte ab 1444, und der Turm von Jan van Ruysbroek war 1455 fertig.

An der Fassade stehen rund dreihundert Figuren, vor allem Herzöge, Heilige und Bürger. Die meisten sind Nachbildungen aus dem 19. und 20. Jahrhundert.

## Der Turm
Oben auf der Spitze, in 96 Metern Höhe, steht der Erzengel Michael, der Schutzpatron der Stadt, und besiegt den Teufel. Die Figur ist eine Wetterfahne und dreht sich mit dem Wind. Das Original von 1455 gehört heute dem Stadtmuseum gegenüber.

Ausgerechnet dieser Turm war 1695 das Ziel der französischen Kanonen. Rundherum brannte alles nieder, aber der Turm blieb stehen.

## Im Innenhof und in den Sälen
Geh durch das Tor in den Innenhof. Die beiden Brunnen stellen die Flüsse Maas und Schelde dar. In den Sälen hängen große Wandteppiche und Gemälde, und bis heute heiraten hier die Brüsseler.`},
{id:3, q:"Maison du Roi, Grand-Place, Bruxelles", n:"Stadtmuseum in der Maison du Roi", c:"museum", lat:50.84694, lon:4.35278, m:60, r:2,
 wp:["en:King's House, Brussels","en:Museum of the City of Brussels"], o:[["L'Avenir: Schließung Januar bis März 2027","https://www.lavenir.net/regions/bruxelles/2026/12/03/le-musee-de-la-ville-de-bruxelles-fermera-ses-portes-du-4-janvier-au-1er-mars-2027-M2CTK42ZCVFDZHC2SOMSQDXJPE/"], BX_BM],
 s:"Das neugotische Haus gegenüber dem Rathaus zeigt die Geschichte Brüssels. Hier wird auch das Original des Manneken Pis aufbewahrt.",
 t:"Vom 4. Januar bis 1. März 2027 geschlossen. Danach öffnen wegen der Restaurierung nur Erdgeschoss und erster Stock. Die Fassade bekommt ab Frühjahr 2027 Gerüste.",
 l:`## Vor dem Haus
Maison du Roi heißt Haus des Königs, aber ein König hat hier nie gewohnt. Auf Niederländisch heißt es Broodhuis, Brothaus, denn im Mittelalter stand hier die Halle der Brotverkäufer. Später zogen die Beamten des Herzogs ein, dann die des spanischen Königs, daher der Name. Das heutige Gebäude ist ein Neubau aus dem 19. Jahrhundert im Stil der Gotik.

## Im Museum
Drinnen erfährst du, wie aus einer Siedlung an der Senne eine Hauptstadt wurde. Du siehst alte Stadtansichten, Wandteppiche, Altäre und die beschädigten Originalfiguren vom Rathaus. Ein Modell zeigt die Stadt im Mittelalter, mit Hafen und Mauern.

Der berühmteste Bewohner ist klein und aus Bronze: das Original des Manneken Pis aus dem 17. Jahrhundert. Am Brunnen draußen steht seit 1965 nur eine Kopie. Während der Bauarbeiten sind nicht alle Stücke zu sehen, frag am besten an der Kasse.`},
{id:4, q:"Galerie du Roi, Bruxelles", n:"Galeries Royales Saint-Hubert", c:"kolonial", lat:50.84775, lon:4.35468, m:25, r:3, sc:1, fk:["sweet"],
 wp:["en:Royal Saint-Hubert Galleries"], o:[["brusselstourism.org – Chocolatiers","https://www.brusselstourism.org/best-chocolate-shops-in-brussels/"], BX_VB],
 s:"Eine elegante Einkaufspassage von 1847 mit gewölbtem Glasdach, Chocolatiers, Cafés, Buchläden, Kino und Theater. In der Galerie de la Reine sitzt Neuhaus, wo 1912 die Praline erfunden wurde.",
 t:"Ideal bei Regen. Die Passage ist frei zugänglich, abends ist sie schön beleuchtet und viel leerer.",
 l:`## Unter dem Glasdach
Als König Leopold der Erste die Passage 1847 eröffnete, war sie eine der ersten großen überdachten Einkaufsstraßen Europas. Der Architekt Jean-Pierre Cluysenaer baute eine 213 Meter lange Galerie. Sie besteht aus drei Teilen: Galerie de la Reine, Galerie du Roi und der kleineren Galerie des Princes. Früher war hier ein Gewirr dunkler Gassen, danach flanierte das feine Brüssel im Trockenen.

Schau nach oben: Das Glas liegt auf schlanken Eisenbögen, und an den Seiten stehen Säulen und Figuren wie an einem italienischen Palast. Die Galerien heißen im Volksmund „Regenschirm von Brüssel“.

## Pralinen und Kino
In der Galerie de la Reine eröffnete Jean Neuhaus 1857 eine Apotheke. Er überzog bittere Arznei mit Schokolade, damit sie besser schmeckte. Sein Enkel füllte 1912 die Schokolade mit Creme, und so entstand die Praline.

Auch die Filmgeschichte war hier zu Gast. Am 1. März 1896 zeigten die Brüder Lumière in der Passage zum ersten Mal in Belgien öffentlich ihre bewegten Bilder.`},
{id:5, q:"Manneken Pis, Rue de l'Étuve, Bruxelles", n:"Manneken Pis", c:"streetart", lat:50.84499, lon:4.34999, m:15, r:3, sc:1,
 wp:["en:Manneken Pis"], o:[["pixidia – GardeRobe und Stadtmuseum 2027","https://pixidia.com/en/brussels-city-museum-closed-2027-what-to-see/"], BX_BM],
 s:"Der pinkelnde Junge aus Bronze ist nur 55,5 Zentimeter groß und trotzdem das bekannteste Wahrzeichen der Stadt. Oft trägt er ein Kostüm, mehr als tausend hat er schon bekommen.",
 t:"Der Plan mit den Kostümtagen hängt am Gitter. Die Garderobe, das GardeRobe MannekenPis, liegt ein paar Schritte weiter in der Rue du Chêne 19 und ist montags zu.",
 l:`## Der kleine Kerl
Viele Besucher staunen zuerst, wie klein er ist. Dabei war der Brunnen einmal wichtig: Schon im 15. Jahrhundert holten die Leute hier ihr Trinkwasser. Die Bronzefigur schuf der Bildhauer Jérôme Duquesnoy der Ältere um 1619.

Warum pinkelt er? Dazu gibt es viele Geschichten. In einer löscht ein Junge auf diese Weise die Lunte einer Bombe und rettet die Stadt. In einer anderen findet ein reicher Vater seinen verlorenen Sohn genau in dieser Haltung wieder und stiftet aus Dankbarkeit den Brunnen. Beweisen lässt sich keine.

## Gestohlen und verkleidet
Das Männchen wurde mehrmals gestohlen. 1817 zerbrach es dabei in elf Stücke, und 1965 blieben nur die Füße stehen. Der Rest tauchte 1966 im Kanal wieder auf. Seitdem steht das Original im Museum und hier eine Kopie.

Sein erstes offizielles Kostüm bekam er 1698 vom bayerischen Kurfürsten Max Emanuel, der damals Statthalter in Brüssel war. Heute schenken ihm Vereine, Berufe und Länder aus aller Welt neue Kleider. Mehrmals in der Woche wird er feierlich angezogen. Dafür gibt es sogar einen eigenen Orden, die Freunde des Manneken Pis.`},
{id:6, q:"Jeanneke Pis, Bruxelles", n:"Jeanneke Pis & Rue des Bouchers", c:"streetart", lat:50.84852, lon:4.35411, m:15, r:1, g:1,
 wp:["en:Jeanneke Pis"], o:[BX_HG, ["Wikipedia: Manneken Pis","https://en.wikipedia.org/wiki/Manneken_Pis"]],
 s:"Die kleine Schwester des Manneken Pis hockt seit 1987 in der Sackgasse Impasse de la Fidélité hinter einem Gitter. Die Gasse zweigt von der Rue des Bouchers ab, der alten Fressgasse.",
 t:"Die Lokale mit den Fischauslagen in der Rue des Bouchers sind meist Touristenfallen. Anschauen ja, essen lieber anderswo.",
 l:`Fast jeder kennt das Manneken Pis, aber wenige finden seine kleine Schwester. Jeanneke Pis ist etwa 50 Zentimeter groß und zeigt ein hockendes Mädchen mit Zöpfen. Ein Wirt aus der Nachbarschaft ließ die Figur 1987 aufstellen, als Antwort auf den berühmten Bruder. Zum Schutz vor Dieben sitzt sie hinter einem Gitter.

Die Gasse heißt Impasse de la Fidélité, Sackgasse der Treue. Hier liegt auch das Delirium Café, das mit mehr als 2.000 Biersorten im Guinness-Buch steht.

Rundherum beginnt das Viertel Îlot Sacré, die Heilige Insel. In den schmalen Gassen wohnten im Mittelalter die Metzger. In den 1960er Jahren stellte die Stadt die Häuser unter Schutz, darum sieht es hier noch so alt aus. Es gibt übrigens noch einen Dritten im Bunde: Zinneke Pis, ein pinkelnder Hund ohne Wasser, steht in der Rue des Chartreux.`},
{id:7, q:"Bourse de Bruxelles, Bruxelles", n:"Börse & Belgian Beer World", c:"kolonial", lat:50.84815, lon:4.34985, m:60, r:2, sc:1, fk:["bar"],
 wp:["en:Brussels Stock Exchange"], o:[["VRT NWS – Belgian Beer World","https://www.vrt.be/vrtnws/en/2023/09/12/belgian-beer-world-is-the-new-brussels-beer-experience-boursebe/"], ["travel-to-belgium.com – Bierführer 2026","https://travel-to-belgium.com/2026-05-03-belgian-beer-guide-english-speakers/"]],
 s:"Der prächtige Börsenpalast von 1873 ist seit 2023 renoviert und offen für alle. In den oberen Etagen erzählt die Belgian Beer World vom belgischen Bier, auf dem Dach gibt es eine Bar mit Aussicht.",
 t:"Die Halle im Erdgeschoss kannst du ohne Ticket ansehen. Die Beer World kostet um 21,50 €, Verkostung inklusive.",
 l:`## Vor der Treppe
Der Architekt Léon-Pierre Suys baute die Börse von 1868 bis 1873 wie einen Tempel des Geldes: breite Treppe, hohe Säulen, zwei Löwen und unzählige Figuren. An den Verzierungen arbeitete auch ein junger Franzose mit, der später weltberühmt wurde: Auguste Rodin.

Damals wurde Brüssel gerade umgebaut. Der Fluss Senne, der stinkend durch die Stadt lief, verschwand unter der Erde, und darüber entstanden große Boulevards nach Pariser Vorbild. Der Boulevard Anspach vor dir ist einer davon. Seit einigen Jahren ist er Fußgängerzone, und die Brüsseler sitzen gern auf der Börsentreppe.

## In der Halle
Heute wird hier nicht mehr gehandelt. Nach drei Jahren Umbau öffnete der Palast im September 2023 wieder, und zum ersten Mal können alle hinein. In der großen Halle siehst du Stuck, Säulen und Oberlichter.

Oben beginnt die Belgian Beer World. Belgische Bierkultur ist seit 2016 immaterielles Kulturerbe der UNESCO. Du erfährst, was Lambic, Trappistenbier und Gueuze unterscheidet, und am Ende gibt es ein Glas in der Bar auf dem Dach.

## Unter der Erde
Neben der Börse liegen unter dem Pflaster Reste eines Franziskanerklosters aus dem 13. Jahrhundert. Durch Glasflächen kannst du einen Blick hinunterwerfen.`},
{id:8, q:"Église Saint-Nicolas, Rue au Beurre, Bruxelles", n:"Kirche Saint-Nicolas", c:"tempel", lat:50.84793, lon:4.35158, m:10, r:1, g:1,
 wp:["en:Church of St. Nicholas, Brussels"], o:[["Atlas Obscura – Kanonenkugel","https://atlasobscura.com/places/cannonball-st-nicholas-church"], BX_LP, ["Openchurches","https://openchurches.eu/"]],
 s:"Eine der ältesten Kirchen der Stadt, so klein, dass man sie leicht übersieht. An ihre Mauern sind bis heute kleine Häuser und Läden angebaut.",
 t:"Der Eingang liegt in der Rue au Beurre. Ein stiller Ort, nur zwei Minuten von der Grand-Place.",
 l:`Der heilige Nikolaus ist der Schutzpatron der Händler, und so stand hier schon im Mittelalter die Kirche des Marktes. Gegründet wurde sie um 1125 als eine der ersten vier Kirchen Brüssels. Weil jeder Meter teuer war, klebten die Händler ihre Häuschen direkt an die Kirchenmauer. In vielen Städten hat man solche Anbauten abgerissen, hier sind sie geblieben.

Drinnen fällt dir vielleicht auf, dass der Chor nicht in einer Linie mit dem Kirchenschiff liegt, sondern deutlich versetzt ist.

Such oben an der dritten Säule im nördlichen Seitenschiff nach der Kanonenkugel. Sie steckt dort im Mauerwerk und erinnert an den Beschuss durch französische Truppen im August 1695.`},
{id:9, q:"Théâtre Royal de la Monnaie, Bruxelles", n:"Opernhaus La Monnaie", c:"kolonial", lat:50.84960, lon:4.35424, m:10, r:1, sc:1,
 wp:["en:La Monnaie"], o:[["La Monnaie / De Munt","https://www.lamonnaiedemunt.be/"], BX_LP],
 s:"In diesem Opernhaus begann 1830 die belgische Revolution. Nach einer Vorstellung liefen die Zuschauer auf die Straße, und wenige Wochen später war Belgien unabhängig.",
 t:"La Monnaie zählt zu den angesehenen Opernhäusern Europas. Karten früh buchen.",
 l:`Der Name bedeutet Münze, denn hier stand früher die Münzprägestätte. Am Abend des 25. August 1830 wurde die Oper „Die Stumme von Portici“ gespielt. Sie erzählt von einem Aufstand gegen fremde Herrscher in Neapel. Brüssel gehörte damals zum Königreich der Niederlande, und viele waren unzufrieden. Beim Lied von der heiligen Liebe zum Vaterland hielt es das Publikum nicht mehr auf den Sitzen. Die Unruhen griffen auf die Straßen über, und noch im selben Jahr wurde Belgien unabhängig.

Das Haus brannte 1855 aus. Joseph Poelaert, der auch den Justizpalast entwarf, baute es in gut einem Jahr wieder auf. Die Säulen vorn stammen noch vom älteren Bau.

Von 1959 bis 1987 arbeitete hier der Choreograf Maurice Béjart mit seinem Ballett des 20. Jahrhunderts und machte den modernen Tanz populär.`},
{id:10, q:"Théâtre Royal de Toone, Bruxelles", n:"Marionettentheater Toone", c:"streetart", lat:50.84771, lon:4.35372, m:20, r:2, g:1, fk:["bar"],
 wp:["en:Royal Theatre Toone"], o:[["Théâtre Royal de Toone","https://www.toone.be/"], BX_LP],
 s:"Ein Marionettentheater mit Kneipe in einem alten Haus am Ende einer schmalen Gasse. Seit 1830 geben die Puppenspieler den Namen Toone von einem zum nächsten weiter.",
 t:"Auch ohne Vorstellung lohnt ein Bier in der Kneipe zwischen alten Puppen. Der Durchgang ist leicht zu übersehen, er geht von der Rue du Marché aux Herbes ab.",
 l:`Geh durch die enge Impasse Sainte-Pétronille, bis sich ein kleiner Hof öffnet. Das Haus stammt aus der Zeit kurz nach dem Beschuss von 1695.

Im 19. Jahrhundert gab es in Brüssel Dutzende solcher Puppentheater. Arme Familien konnten sich die Oper nicht leisten, also spielten Marionetten im Keller die großen Stoffe nach: die Drei Musketiere, Faust oder Hamlet, immer mit viel Witz und im Brüsseler Dialekt. Der erste Toone hieß Antoine Genty und begann um 1830 in den Marollen.

Das Besondere: Der Titel wird nicht vererbt, sondern an den Besten weitergegeben. Das Publikum muss den Nachfolger annehmen. So gibt es bis heute einen Toone, und das Theater hat alle Moden überlebt. In der Kneipe hängen ausgediente Puppen an den Wänden.`},
{id:11, q:"Cathédrale Saints-Michel-et-Gudule, Bruxelles", n:"Kathedrale St. Michael und St. Gudula", c:"tempel", lat:50.84784, lon:4.36006, m:30, r:3, sc:1,
 wp:["en:Cathedral of St. Michael and St. Gudula"], o:[["Kathedrale Brüssel","https://www.cathedralisbruxellensis.be/"], BX_VB],
 s:"Die Hauptkirche der Stadt mit zwei 64 Meter hohen Türmen. Rund dreihundert Jahre wurde an ihr gebaut. Hier feiert das Königshaus seine Hochzeiten und nimmt Abschied von seinen Toten.",
 t:"Der Eintritt in die Kirche ist frei. Am schönsten leuchten die Glasfenster an sonnigen Vormittagen.",
 l:`## Vor den Türmen
Die Kathedrale steht am Hang zwischen Unterstadt und Oberstadt. Zwei Heilige teilen sie sich: der Erzengel Michael und Gudula, eine fromme Adlige aus dem frühen Mittelalter. Der Teufel soll ihr nachts immer die Laterne ausgeblasen haben, und ein Engel zündete sie wieder an.

Begonnen wurde der gotische Bau im 13. Jahrhundert, fertig war er erst um 1519. Die Fassade mit ihren zwei Türmen erinnert an Notre-Dame in Paris. Spitzen haben die Türme nie bekommen. Dafür nisten oben seit vielen Jahren Wanderfalken.

## Im Inneren
Geh ein Stück hinein und dreh dich um. Das große Westfenster von 1528 zeigt das Jüngste Gericht. In den Querschiffen siehst du Kaiser Karl den Fünften und seine Familie, entworfen vom Brüsseler Hofmaler Bernard van Orley.

An der Kanzel von 1699 bleibt man fast immer stehen. Hendrik Verbruggen schnitzte sie aus Eiche: Unten werden Adam und Eva aus dem Paradies vertrieben, oben steht Maria und besiegt die Schlange.

Zur Kathedrale wurde die Kirche erst 1962 erhoben. 1999 heirateten hier der heutige König Philippe und Königin Mathilde.

## Unter dem Boden
Bei Ausgrabungen kamen Mauern der ersten, romanischen Kirche aus dem 11. Jahrhundert zum Vorschein, samt einer Krypta unter dem Chor.`},
{id:12, q:"Centre belge de la Bande dessinée, Rue des Sables 20, Bruxelles", n:"Comicmuseum", c:"museum", lat:50.85101, lon:4.36004, m:75, r:3,
 wp:["en:Belgian Comic Strip Center"], o:[["Comics Art Museum","https://www.comicscenter.net/"], BX_BM],
 s:"Tim und Struppi, die Schlümpfe und Spirou in einem Jugendstil-Kaufhaus von Victor Horta. Das Haus ist mindestens so sehenswert wie die Comics.",
 t:"Die Halle mit Buchladen und Restaurant kannst du ohne Ticket betreten. So siehst du die Architektur auch, wenn du wenig Zeit hast.",
 l:`## In der Halle
Victor Horta, der große Meister des Jugendstils, entwarf dieses Gebäude 1905 für den Stoffhändler Charles Waucquez. Ein Kaufhaus brauchte Licht, damit die Kunden die Farben der Stoffe gut sahen. Also ließ Horta das Tageslicht durch ein Glasdach bis nach unten fallen. Geh die breite Treppe hinauf und achte auf die Eisenträger, die sich wie Pflanzen verzweigen.

Es ist das einzige Kaufhaus von Horta, das noch steht. 1970 schloss die Firma, und das Haus verfiel. Zum Glück wurde es unter Schutz gestellt und restauriert. Seit Oktober 1989 ist es Comicmuseum.

## Bei den Comics
Belgien ist ein Land der Comics, der neunten Kunst, wie man hier sagt. Hergé erfand 1929 in Brüssel Tim und Struppi. Von Peyo stammen die Schlümpfe, von Morris Lucky Luke, und auch Spirou und Gaston sind Belgier.

Die Ausstellung zeigt, wie ein Comic entsteht, vom ersten Bleistiftstrich bis zum gedruckten Album. Dazu kommen Originalseiten und wechselnde Ausstellungen.`},
{id:13, q:"Rue de l'Étuve 33, Bruxelles", n:"Comic-Wandbilder", c:"streetart", lat:50.84535, lon:4.35032, m:20, r:2, sc:1,
 wp:["en:Brussels' Comic Book Route"], o:[["Parcours BD Brüssel","https://www.parcoursbd.brussels/"], BX_VB],
 s:"Überall in der Stadt sind Hauswände mit Comichelden bemalt. In der Rue de l'Étuve klettern Tim, Struppi und Kapitän Haddock eine Feuertreppe hinunter.",
 t:"Von hier sind es nur ein paar Schritte zum Manneken Pis. Weitere Bilder findest du rund um die Rue du Marché au Charbon.",
 l:`Anfang der 1990er Jahre hatte die Stadt eine einfache Idee. Kahle Brandmauern, an denen früher große Werbeplakate hingen, sollten schöner werden. Und was passt besser zu Brüssel als Comics? Im Juli 1991 wurde das erste Bild eingeweiht. Es zeigt Broussaille, einen jungen Mann, der mit seiner Freundin durch die Straßen spaziert, in der Rue du Marché au Charbon.

Hier in der Rue de l'Étuve siehst du eine Szene aus „Der Fall Bienlein“ von Hergé. Tim, Struppi und Kapitän Haddock laufen die Feuertreppe hinab.

Inzwischen gibt es mehr als fünfzig Wandbilder, und immer wieder kommt eines dazu. Du kannst eine ganze Route daraus machen oder dich einfach überraschen lassen. Schau in dieser Gegend öfter nach oben, dann entdeckst du sie von selbst.`},
{id:14, q:"Mont des Arts, Bruxelles", n:"Mont des Arts", c:"aussicht", lat:50.84386, lon:4.35677, m:20, r:3, sc:1,
 wp:["en:Mont des Arts"], o:[["KBR – Königliche Bibliothek","https://www.kbr.be/en/"], BX_VB],
 s:"Ein geometrischer Garten verbindet die Unterstadt mit der Oberstadt. Von der Treppe oben hast du den schönsten Blick über die Dächer bis zum Rathausturm.",
 t:"Komm zum Sonnenuntergang, dann steht die Sonne hinter dem Rathausturm. Straßenmusiker gibt es oft gratis dazu.",
 l:`Steig die Treppe hinauf und dreh dich um. Unter dir liegt der Garten mit seinen Hecken, dahinter der Turm des Rathauses, und an klaren Tagen siehst du in der Ferne sogar die Basilika von Koekelberg.

König Leopold der Zweite träumte hier von einem Berg der Künste. Er ließ ein dicht bewohntes Viertel abreißen, doch dann fehlte das Geld. Für die Weltausstellung 1910 wurde deshalb ein Park angelegt, eigentlich nur für kurze Zeit. Die heutige Anlage entstand zwischen 1954 und 1969, mit der Königlichen Bibliothek auf der einen Seite und dem Kongresspalast auf der anderen. Den Garten entwarf René Pechère.

Achte unten am Torbogen auf die große Uhr in Form eines Sterns. Zwölf Figuren aus der Brüsseler Geschichte bewegen sich dort zum Glockenspiel. Lange stand sie still, seit Oktober 2025 läuft sie wieder.`},
{id:15, q:"Musée des Instruments de Musique, Rue Montagne de la Cour 2, Bruxelles", n:"Musikinstrumentenmuseum (MIM)", c:"museum", lat:50.84283, lon:4.35880, m:75, r:2, sc:1,
 wp:["en:Musical Instruments Museum, Brussels"], o:[["brusselstourism.org – MIM","https://www.brusselstourism.org/musical-instruments-museum-brussels/"], BX_BM],
 s:"Im früheren Kaufhaus Old England, einem Jugendstilbau aus schwarzem Eisen und Glas, sind Instrumente aus aller Welt ausgestellt. Viele kannst du über Kopfhörer anhören.",
 t:"Montags geschlossen. Das Dachcafé war zuletzt wegen Renovierung zu. Am ersten Mittwoch im Monat ist der Eintritt ab 13 Uhr frei.",
 l:`## Von außen
Bleib auf der Straße kurz stehen. Der Architekt Paul Saintenoy baute das Kaufhaus Old England 1899 fast nur aus Eisen und Glas. Das schwarze Gitterwerk rankt sich nach oben, und an der Ecke sitzt ein Türmchen. Hier kaufte die feine Gesellschaft englische Mode. Seit dem Jahr 2000 ist das Museum hier zu Hause.

## Bei den Instrumenten
Die Sammlung umfasst mehr als 7.000 Instrumente, ein Teil davon ist ausgestellt. Setz dir die Kopfhörer auf: Dann hörst du den Klang von Dudelsäcken, Cembali, Gongs und Spieluhren.

Ein Ehrenplatz gehört Adolphe Sax. Er wurde 1814 in Dinant in Belgien geboren, lernte sein Handwerk in Brüssel und erfand in Paris das Saxofon. Von ihm stammen auch kuriose Stücke wie eine Posaune mit sieben Schalltrichtern.`},
{id:16, q:"Place Royale, 1000 Bruxelles", n:"Place Royale & Coudenberg-Palast", c:"kolonial", lat:50.84228, lon:4.35910, m:75, r:2, sc:1,
 wp:["en:Place Royale, Brussels","en:Palace of Coudenberg"], o:[["Coudenberg-Palast","https://coudenberg.brussels/en/"], BX_BM],
 s:"Unter dem weißen Königsplatz liegen die Keller und Straßen eines verschwundenen Palasts. Kaiser Karl der Fünfte dankte hier 1555 ab, 1731 brannte alles nieder.",
 t:"Der Eingang zur Unterwelt führt durch das BELvue-Museum, Place des Palais 7. Montags geschlossen. Unten ist es kühl, nimm eine Jacke mit.",
 l:`## Auf dem Platz
Der Platz wirkt streng und ordentlich, mit weißen Fassaden aus dem 18. Jahrhundert. In der Mitte reitet Gottfried von Bouillon, ein Anführer des ersten Kreuzzugs. Dahinter steht die Kirche Saint-Jacques-sur-Coudenberg, die wie ein griechischer Tempel aussieht. Auf ihren Stufen legte Leopold der Erste am 21. Juli 1831 den Eid als erster König der Belgier ab. Darum ist der 21. Juli der Nationalfeiertag.

## Unter der Erde
Bis 1731 stand hier einer der prächtigsten Paläste Europas. Herzöge von Brabant, Burgund und die Habsburger herrschten von diesem Hügel aus. Im großen Festsaal, der Aula Magna, übergab der müde Kaiser Karl der Fünfte 1555 die Niederlande an seinen Sohn Philipp.

In der eiskalten Nacht des 3. Februar 1731 brach in der Küche Feuer aus. Bei dem Frost war kaum Löschwasser heranzuschaffen, und der größte Teil des Palasts ging verloren. Jahrzehnte später schüttete man die Ruine zu und baute den neuen Platz darüber.

Heute gehst du durch die alten Keller und über eine richtige Straße, die Rue Isabelle, die nun unter der Erde liegt. Es ist einer der ungewöhnlichsten Spaziergänge der Stadt.`},
{id:17, q:"Musées royaux des Beaux-Arts de Belgique, Rue de la Régence 3, Bruxelles", n:"Königliche Museen der Schönen Künste", c:"museum", lat:50.84175, lon:4.35800, m:105, r:3,
 wp:["en:Royal Museums of Fine Arts of Belgium"], o:[["Musées royaux des Beaux-Arts","https://fine-arts-museum.be/fr/votre-visite/planifier-sa-visite/acheter-un-ticket/collections"], BX_BM],
 s:"Das wichtigste Kunstmuseum Belgiens: Bruegel, Rubens und Rogier van der Weyden im Old Masters Museum. Es gehört mit dem Magritte-Museum zusammen.",
 t:"Montags geschlossen. Es gibt ein Kombiticket mit dem Magritte-Museum. Am ersten Mittwoch im Monat ist die Sammlung ab 13 Uhr frei.",
 l:`## In der großen Halle
Napoleon gründete das Museum 1801, um die Kunst des Landes zu sammeln. Heute besitzt es mehr als 20.000 Werke. Fang bei den alten Meistern an, dem Schatz des Hauses.

## Bei Bruegel
Pieter Bruegel der Ältere lebte und starb in Brüssel. Nur wenige Museen der Welt haben so viele Bilder von ihm. Schau dir die „Volkszählung zu Bethlehem“ an. Maria und Josef kommen in ein verschneites flämisches Dorf, und kaum jemand beachtet sie. Je länger du hinsiehst, desto mehr entdeckst du: Kinder auf dem Eis, Bauern, ein geschlachtetes Schwein.

Berühmt ist auch die „Landschaft mit dem Sturz des Ikarus“. Der Bauer pflügt einfach weiter, während Ikarus ins Meer fällt. Von ihm siehst du nur noch die Beine. Viele Forscher halten das Bild heute für eine frühe Kopie nach Bruegel.

## Bei Rubens und David
Bei Peter Paul Rubens wird alles groß und bewegt. Mehr als zwanzig seiner Gemälde gehören zur Sammlung. Ganz still ist dagegen „Der Tod des Marat“ von Jacques-Louis David. Der Revolutionär liegt ermordet in der Badewanne. David musste später selbst aus Frankreich fliehen und starb in Brüssel.`},
{id:18, q:"Musée Magritte, Bruxelles", n:"Magritte-Museum", c:"museum", lat:50.84242, lon:4.35880, m:75, r:3,
 wp:["en:Magritte Museum"], o:[["Musées royaux des Beaux-Arts","https://fine-arts-museum.be/fr/votre-visite/planifier-sa-visite/acheter-un-ticket/collections"], BX_BM],
 s:"Rund 200 Werke des Surrealisten René Magritte, der mit Melonenhut, Apfel und Wolkenhimmel weltberühmt wurde. Mehr Magritte findest du an keinem anderen Ort.",
 t:"Der Rundgang beginnt oben im dritten Stock. Mit Online-Ticket kommst du direkt an der Place Royale hinein. Montags geschlossen.",
 l:`## Der Mann mit der Melone
René Magritte sah aus wie ein Bankangestellter. Er trug Anzug und Bowlerhut, lebte brav in einer Brüsseler Wohnung und malte oft im Esszimmer. Auf der Leinwand aber stellte er die Welt auf den Kopf. „Dies ist keine Pfeife“, schrieb er unter eine gemalte Pfeife. Und er hatte recht: Es ist ja nur ein Bild davon.

## Im Museum
Du gehst von oben nach unten durch sein Leben, mit Gemälden, Zeichnungen, Fotos und kurzen Filmen. Eröffnet wurde das Museum 2009. Viele Stücke stammen aus dem Nachlass seiner Frau Georgette, die er schon als Jugendlicher kennengelernt hatte und die ihm immer wieder Modell stand.

Halte Ausschau nach dem „Reich der Lichter“. Unten ist es Nacht, eine Laterne brennt vor dem Haus. Oben aber strahlt der Himmel am helllichten Tag. Erst spürst du nur, dass etwas nicht stimmt, dann siehst du es. Genau das war sein Ziel: das Vertraute wieder rätselhaft machen.`},
{id:19, q:"Palais Royal, Place des Palais, Bruxelles", n:"Königspalast", c:"kolonial", lat:50.84167, lon:4.36205, m:15, r:2, sc:1,
 wp:["en:Royal Palace of Brussels"], o:[["Belgisches Königshaus","https://www.monarchie.be/fr"], BX_VB],
 s:"Der Arbeitssitz des belgischen Königs. Die Fassade ist breiter als die des Buckingham Palace, doch wohnen tut die Königsfamilie im Schloss Laeken.",
 t:"Im Sommer, meist ab Ende Juli bis Ende August, kannst du die Säle besichtigen. Weht die Fahne auf dem Dach, ist der König im Land.",
 l:`## Vor dem Tor
Hier arbeitet der König, empfängt Staatsgäste und unterschreibt Gesetze. Gewohnt wird woanders, im Schloss Laeken im Norden der Stadt. Ist die Fahne gehisst, hält sich der König in Belgien auf. Steht eine Ehrenwache vor dem Tor, ist er im Haus.

Der Palast entstand aus mehreren Stadthäusern des 18. Jahrhunderts, die nach und nach verbunden wurden. Leopold dem Zweiten war das zu bescheiden. Er ließ um 1904 die lange Fassade vorsetzen, die du heute siehst.

## In den Sälen
Im Sommer öffnet der Palast seine Türen. Dann siehst du Kronleuchter, Thronsaal und den Spiegelsaal mit einer grün schillernden Decke. Der Künstler Jan Fabre ließ sie Anfang der 2000er Jahre mit über einer Million Flügeln von Prachtkäfern bekleben.`},
{id:20, q:"Parc de Bruxelles, Bruxelles", n:"Parc de Bruxelles", c:"spaziergang", lat:50.84460, lon:4.36365, m:20, r:1, sc:1,
 wp:["en:Brussels Park"], o:[["Stadt Brüssel","https://www.brussels.be/"], BX_LP],
 s:"Der älteste öffentliche Park der Stadt, schnurgerade angelegt zwischen Königspalast und Parlament. Hier fielen 1830 Schüsse für die Unabhängigkeit.",
 t:"In der warmen Jahreszeit gibt es Kioske mit Getränken, im Sommer oft Konzerte.",
 l:`Früher jagten die Herzöge von Brabant hier Hirsche, denn der Park gehörte zum Palast auf dem Coudenberg. Nach dem Brand entstand zwischen 1776 und 1783 diese strenge Anlage mit langen Alleen, Brunnen und Statuen. Entworfen haben sie der Franzose Barnabé Guimard und der Österreicher Joachim Zinner.

Stell dich an den runden Brunnen und schau die Achsen entlang: auf der einen Seite der Königspalast, auf der anderen das belgische Parlament.

Im September 1830 war es hier alles andere als friedlich. Niederländische Truppen verschanzten sich zwischen den Bäumen, und die Brüsseler schossen von den Barrikaden an den Ecken. Nach vier Tagen zogen die Soldaten in der Nacht ab.

Heute joggen hier in der Mittagspause Beamte, und auf den Bänken wird gelesen. Der eiserne Musikpavillon stammt von 1841.`},
{id:21, q:"Église Notre-Dame du Sablon, Bruxelles", n:"Notre-Dame du Sablon", c:"tempel", lat:50.84033, lon:4.35620, m:20, r:2, sc:1,
 wp:["en:Church of Our Lady of Victories at the Sablon"], o:[BX_LP, ["Ommegang","https://ommegang.be/"]],
 s:"Die Kirche der Armbrustschützen ist ein Glanzstück der späten Gotik. Hohe, schmale Fenster tauchen den Chor in buntes Licht.",
 t:"Abends leuchten die Fenster von innen nach außen, dann sieht man sie am besten von der Straße. Der Eintritt ist frei.",
 l:`## Eine gestohlene Madonna
Im 14. Jahrhundert hatten hier die Armbrustschützen eine kleine Kapelle. Die Legende erzählt von Beatrijs Soetkens, einer einfachen Frau aus Antwerpen. Maria erschien ihr im Traum und trug ihr auf, eine Marienfigur nach Brüssel zu bringen. 1348 nahm sie die Statue mit und fuhr mit dem Boot davon. Die Schützen empfingen sie mit Jubel und versprachen eine jährliche Prozession. Daraus wurde der Ommegang, der bis heute jeden Sommer durch die Stadt zieht.

Bald kamen so viele Pilger, dass die Kapelle zu klein wurde. An der heutigen Kirche baute man ungefähr hundert Jahre lang.

## Im Inneren
Im Chor stehen elf schlanke Fenster dicht an dicht, es bleibt kaum Mauer übrig. Neben dem Chor findest du zwei schwarz-weiße Barockkapellen der Familie Thurn und Taxis. Sie wohnte gleich gegenüber und organisierte von Brüssel aus ab 1516 die erste internationale Post Europas.`},
{id:22, q:"Place du Grand Sablon, Bruxelles", n:"Grand Sablon & Petit Sablon", c:"viertel", lat:50.84065, lon:4.35535, m:25, r:3, sc:1, fk:["sweet"],
 wp:["en:Sablon, Brussels"], o:[["brusselstourism.org – Chocolatiers","https://www.brusselstourism.org/best-chocolate-shops-in-brussels/"], BX_VB],
 s:"Der eleganteste Platz der Stadt mit Chocolatiers, Antiquitäten und Straßencafés. Gegenüber liegt der kleine Garten Petit Sablon mit 48 Bronzefiguren der alten Handwerke.",
 t:"Samstags und sonntags ist Antiquitätenmarkt. Bei Marcolini und Wittamer kannst du Pralinen einzeln kaufen.",
 l:`## Auf dem Grand Sablon
Sablon bedeutet Sand. Hier lag früher eine sandige Fläche vor der Stadtmauer, auf der Pferde gehandelt wurden. Dann zogen Adlige her, weil der Palast nahe war. Vornehm ist der Platz geblieben: In den alten Giebelhäusern sitzen heute Antiquitätenhändler, Galerien und berühmte Chocolatiers.

## Im Petit Sablon
Überquere die Straße zum kleinen Garten. Auf dem Zaun stehen 48 Bronzefiguren, jede für ein Handwerk der alten Zünfte. Such den Bäcker, den Schornsteinfeger oder den Uhrmacher. Jeder hält etwas in der Hand, das seinen Beruf verrät.

In der Mitte stehen die Grafen Egmont und Hoorn, die 1568 auf der Grand-Place hingerichtet wurden. Um sie herum siehst du berühmte Gelehrte und Künstler des 16. Jahrhunderts, unter ihnen der Kartenmacher Gerhard Mercator. Der Architekt Henri Beyaert entwarf den Garten, eröffnet wurde er 1890.`},
{id:23, q:"Palais de Justice, Place Poelaert, Bruxelles", n:"Justizpalast & Place Poelaert", c:"aussicht", lat:50.83763, lon:4.35261, m:25, r:3, sc:1,
 wp:["en:Palace of Justice, Brussels"], o:[["BXL Positive – Gerüste abgebaut (Sept. 2026)","https://bxlpositive.com/articles/palais-justice-bruxelles-fin-echafaudages-facade-devoilee"], ["Wikipédia: Palais de justice de Bruxelles","https://fr.wikipedia.org/wiki/Palais_de_justice_de_Bruxelles"]],
 s:"Ein Koloss von einem Gericht, mit 26.000 Quadratmetern Grundfläche größer als der Petersdom. Von der Terrasse davor schaust du über die ganze Unterstadt bis zum Atomium.",
 t:"Der gläserne Aufzug neben der Terrasse bringt dich gratis hinunter in die Marollen. Seit August 2026 ist die Vorderseite nach Jahrzehnten frei von Gerüsten.",
 l:`## An der Brüstung
Von hier oben siehst du, wie Brüssel aufgebaut ist: unten die Dächer der Marollen und der Altstadt, am Horizont die grüne Kuppel der Basilika von Koekelberg und bei klarer Sicht die Kugeln des Atomiums. Der Platz heißt nach Joseph Poelaert, dem Architekten des Palasts. Früher stand hier der Galgen der Stadt.

## Der Koloss
Als der Palast 1883 eingeweiht wurde, gehörte er zu den größten Gebäuden der Welt. Die Kuppel ragt über hundert Meter auf. Poelaert mischte griechische, römische und assyrische Formen, und die Kosten explodierten. Er selbst starb 1879, vor der Eröffnung.

Für den Bau mussten viele Menschen aus den Marollen ihre Häuser verlassen. Seitdem ist „schieven architek“, schiefer Architekt, dort ein beliebtes Schimpfwort.

1944 steckten deutsche Soldaten beim Abzug das Gebäude in Brand, und die Kuppel stürzte ein. Beim Wiederaufbau machte man sie noch ein wenig höher.

## Die Gerüste
Eine Brüsseler Dauergeschichte: In den 1980er Jahren wurde der Palast eingerüstet, und die Gerüste blieben so lange, dass sie selbst zum Sanierungsfall wurden. Erst im August 2026 verschwanden sie von der Vorderseite. An den anderen Fassaden geht die Arbeit weiter.`},
{id:24, q:"Place du Jeu de Balle, Bruxelles", n:"Marollen & Flohmarkt am Jeu de Balle", c:"viertel", lat:50.83700, lon:4.34584, m:45, r:3, sc:1,
 wp:["en:Marollen"], o:[["CEPAG – Schlacht um die Marollen 1969","https://cepag.be/wp-content/uploads/2024/02/analyse_cepag-ccb_-_septembre_2023_-_marolles_0.pdf"], ["The Brussels Times – Bruegel-Haus","https://brusselstimes.com/515559/hidden-belgium-bruegel-house"], ["Märkte der Stadt Brüssel","https://markets.brussels.be/markets/place-du-jeu-de-balle-market"], ["visit.brussels – Flohmarkt","https://visit.brussels/en/place/Flea-market-on-the-Jeu-de-Balle-Square"]],
 s:"Auf dem Platz im alten Arbeiterviertel ist jeden Tag Flohmarkt, seit 1873. In der Rue Haute und der Rue Blaes reihen sich Trödler, Vintage-Läden und Cafés.",
 t:"Werktags 9 bis 14 Uhr, am Wochenende bis 15 Uhr. Früh kommen die Sammler, kurz vor Schluss wird es billig. Bargeld mitnehmen.",
 l:`## Auf dem Platz
Der Boden ist voll mit Tellern, Lampen, Schallplatten, Fotoalben und Dingen, von denen niemand mehr weiß, wozu sie gut sind. Vieles stammt aus Wohnungsauflösungen und wird einfach auf Decken ausgebreitet. Handeln gehört dazu. Wer Tim und Struppi mag, erkennt den Platz vielleicht: Hier beginnt „Das Geheimnis der Einhorn“, als Tim auf dem Flohmarkt ein Schiffsmodell entdeckt.

## Das Viertel
Die Marollen sind das Herz des alten, frechen Brüssel. Hier wohnten Handwerker, Arbeiter und Einwanderer, unten am Hang, während oben die Reichen lebten. Man sprach Brusseleer, einen niederländischen Dialekt voller französischer und spanischer Wörter. Heute können ihn nur noch wenige.

Die Bewohner galten immer als eigensinnig. 1969 sollte der Justizpalast erweitert werden, und mehr als 1.500 Menschen drohte der Verlust ihrer Wohnung. Angeführt vom Vikar Jacques Van der Biest wehrten sie sich. Im September trugen sie Bauherrn, Bürokratie und Enteignung in einem gespielten Trauerzug zu Grabe, und am Ende gewannen sie.

Heute mischen sich alte Kneipen mit Designläden. In der Rue Haute 132 steht ein Backsteinhaus aus dem 16. Jahrhundert, das nach Pieter Bruegel benannt ist. Bewiesen ist nur, dass später seine Enkelin dort wohnte.`},
{id:25, q:"Église Notre-Dame de la Chapelle, Bruxelles", n:"Kapellenkirche", c:"tempel", lat:50.84153, lon:4.35109, m:15, r:1, g:1,
 wp:["en:Church of Our Lady of the Chapel"], o:[BX_LP, ["Openchurches","https://openchurches.eu/"]],
 s:"Die Kirche der einfachen Leute am Rand der Marollen. Sie war die Pfarrkirche des Malers Pieter Bruegel des Älteren, und hier liegt er begraben.",
 t:"Die Kirche liegt auf dem Weg vom Sablon in die Marollen. Der Eintritt ist frei.",
 l:`Notre-Dame de la Chapelle wurde ab etwa 1210 gebaut, damals noch vor der Stadtmauer. Chor und Querschiff sind im Übergang von der Romanik zur Gotik entstanden. Nach einem Brand im Jahr 1405 bekam die Kirche ein neues, hohes Langhaus.

Für viele Besucher ist sie vor allem die Kirche von Pieter Bruegel dem Älteren. 1563 zog er nach Brüssel und heiratete Mayken Coecke, und dies war seine Pfarrkirche. Sechs Jahre später wurde er hier begraben. In einer Seitenkapelle erinnert ein Denkmal seiner Söhne an ihn.

Bruegel malte Bauern, Kinder und Bettler, die Menschen, die er in dieser Gegend jeden Tag sah. Vor der Kirche sitzt er als Bronzefigur und malt noch immer.`},
{id:26, q:"Porte de Hal, Bruxelles", n:"Hallepoort (Porte de Hal)", c:"aussicht", lat:50.83310, lon:4.34492, m:45, r:1, g:1, sc:1,
 wp:["en:Halle Gate"], o:[["Museum Kunst & Geschichte – Hallepoort","https://www.hallegatemuseum.be/en"], BX_HG],
 s:"Das letzte Stadttor der mittelalterlichen Mauer sieht aus wie eine kleine Ritterburg. Oben gibt es einen Wehrgang mit Rundblick.",
 t:"Montag bis Donnerstag 9.30 bis 17 Uhr, am Wochenende ab 10 Uhr, freitags geschlossen. Prüfe die Zeiten vorher.",
 l:`Im 14. Jahrhundert bekam Brüssel eine zweite, größere Stadtmauer mit sieben Toren. Nur dieses eine, erbaut zwischen 1381 und 1383, ist übrig. Als man die Mauer im 19. Jahrhundert abriss, brauchte man das Tor als Gefängnis. Das hat es gerettet.

Ursprünglich war es ein schlichter, wuchtiger Turm. Die romantischen Türmchen und Zinnen fügte der Architekt Henri Beyaert um 1870 hinzu, weil man sich das Mittelalter damals so vorstellte.

Drinnen erzählt ein kleines Museum von Mauern, Zünften und Rüstungen. Eine prächtige Wendeltreppe führt nach oben auf den Wehrgang. Von dort siehst du auf der einen Seite die Marollen, auf der anderen Saint-Gilles. Wo früher die Mauer stand, verläuft heute der Innenstadtring, der von oben die Form eines Fünfecks hat.`},
{id:27, q:"Église Sainte-Catherine, Place Sainte-Catherine, Bruxelles", n:"Sainte-Catherine & Vismet", c:"viertel", lat:50.85081, lon:4.34853, m:25, r:2, sc:1, fk:["lokal","bar"],
 wp:["en:Church of St. Catherine, Brussels"], o:[["Go Ask A Local – Viertel","https://goaskalocal.com/blog/where-to-stay-in-brussels"], BX_LP],
 s:"Rund um die Katharinenkirche lag früher der Hafen der Stadt. Heute sitzen hier Fischlokale und Weinbars an zwei langen Wasserbecken.",
 t:"An den Fischständen bekommst du ein Glas Weißwein und Austern oder Garnelenkroketten im Stehen. Im Advent steht hier ein Teil des Weihnachtsmarkts.",
 l:`Wo du jetzt stehst, legten früher Schiffe an. Schon im 16. Jahrhundert verband ein Kanal Brüssel mit Antwerpen, und die Hafenbecken reichten bis mitten in die Stadt. Die Straßennamen verraten es noch: Kai der Ziegel, Kai des Brennholzes, Kai des Heus. Im 19. Jahrhundert schüttete man die Becken zu. Auf dem ersten entstand ab 1854 die Kirche Sainte-Catherine, entworfen von Joseph Poelaert.

Neben der Kirche steht ein einzelner Turm. Er gehörte zur alten Barockkirche, die 1893 abgerissen wurde. In den 1950er Jahren wollte man auch die neue Kirche opfern, für einen Parkplatz. Dazu kam es zum Glück nicht.

Der lange Platz dahinter heißt im Volksmund Vismet, Fischmarkt. Die Fischhändler sind verschwunden, aber Austern, Muscheln und Garnelen isst man hier noch immer. Am Abend füllen sich die Terrassen, und du bist weit genug weg vom Trubel der Grand-Place.`},
{id:28, q:"Halles Saint-Géry, Bruxelles", n:"Place Saint-Géry", c:"viertel", lat:50.84797, lon:4.34726, m:20, r:2, sc:1, fk:["bar"],
 wp:["en:Saint-Géry Island"], o:[["Brusselslife – Die Senne","https://www.brusselslife.be/en/article/under-brussels-the-senne"], ["Halles Saint-Géry","https://hallessaintgery.be/"], BX_LP],
 s:"Hier, auf einer Insel im Fluss Senne, soll Brüssel vor über tausend Jahren entstanden sein. Heute ist die alte Markthalle Treffpunkt und der Platz voller Bars.",
 t:"In einem Innenhof hinter dem Platz erinnert ein nachgebildetes Stück Fluss an die Senne. Um die Ecke in der Rue des Chartreux steht Zinneke Pis, der pinkelnde Hund.",
 l:`Der Name Brüssel kommt wohl von Bruocsella und bedeutet Siedlung im Sumpf. Im sumpfigen Tal der Senne lag eine kleine Insel, genau hier. Der Überlieferung nach ließ Herzog Karl von Niederlothringen um 979 auf ihr eine Burg bauen. Das gilt als Gründung der Stadt.

Vom Fluss merkst du heute nichts mehr. Im 19. Jahrhundert war die Senne eine stinkende Kloake, darum legte man sie unter die Erde. In einem Innenhof hinter dem Platz erinnert ein kurzes, nachgebildetes Stück daran, dass sie hier floss.

Die rote Backsteinhalle von 1882 war eine Markthalle. Heute finden darin Ausstellungen, ein Café und am Wochenende manchmal kleine Märkte Platz. Drinnen steht ein Brunnen in Form eines Obelisken. Er ist älter als die Halle und kam 1802 aus der Abtei Grimbergen hierher.

Abends ist rund um den Platz viel los. Hier trinken Studenten, Künstler und EU-Praktikanten ihr Feierabendbier.`},
{id:29, q:"Église Saint-Jean-Baptiste-au-Béguinage, Bruxelles", n:"Beginenkirche", c:"tempel", lat:50.85274, lon:4.35051, m:10, r:1, g:1, sc:1,
 wp:["en:Church of St. John the Baptist at the Béguinage"], o:[["Wikipedia: Great Beguinage, Brussels","https://en.wikipedia.org/wiki/Great_Beguinage,_Brussels"], BX_LP, ["Openchurches","https://openchurches.eu/"]],
 s:"Eine der schönsten Barockfassaden Belgiens an einem stillen, runden Platz. Hier lebten einst über tausend Beginen, unabhängige Frauen mitten in der Stadt.",
 t:"Nur fünf Minuten von Sainte-Catherine und fast immer menschenleer. Innen ist die Kirche nicht jeden Tag offen.",
 l:`Beginen waren Frauen, die fromm zusammenlebten, aber keine Nonnen waren. Sie legten kein ewiges Gelübde ab, durften Besitz haben und jederzeit wieder gehen. Ihr Geld verdienten sie selbst, zuerst mit Wolle, später mit feiner Brüsseler Spitze. Für das Mittelalter war das ein erstaunlich freies Leben. Ende des 13. Jahrhunderts wohnten hier rund 1.200 Frauen, in einer eigenen kleinen Stadt mit Gärten, Mühle und Krankenhaus.

Von dieser Stadt ist nur die Kirche geblieben. Ihr barocker Neubau begann 1657, geweiht wurde sie 1676. Die Fassade mit den drei geschwungenen Giebeln sieht ein bisschen aus wie drei Brüsseler Häuser nebeneinander.

Im November 2000 brannte das Dach ab, danach wurde die Kirche sorgfältig restauriert. Ab Oktober 1998 und auch später besetzten Menschen ohne Papiere die Kirche, um für ein Bleiberecht zu kämpfen.`},
{id:30, q:"Kanal - Centre Pompidou, Bruxelles", n:"KANAL – Centre Pompidou", c:"museum", lat:50.85935, lon:4.34852, m:120, r:3, sc:1,
 wp:["en:Kanal (museum)"], o:[["The Brussels Times (Nov. 2026)","https://www.brusselstimes.com/brussels/2421985/brussels-gears-up-for-the-opening-of-kanal-centre-pompidou"], ["tarifs.org – Preise und Zeiten","https://tarifs.org/en/news/kanal-centre-pompidou-opens-brussels-28-november-2026-ticket-prices-hours-exhibitions"]],
 s:"Brüssels neues Museum für moderne Kunst, eröffnet am 28. November 2026 in einer riesigen Citroën-Werkstatt der 1930er Jahre. Etwa die Hälfte des Hauses ist frei zugänglich, auch die Dachterrasse.",
 t:"Mittwoch bis Sonntag, Ausstellungen ab 11 Uhr, donnerstags bis 22 Uhr. Das Kunstticket kostet 18 €. Für die Architektur und den Blick vom Dach brauchst du keines.",
 l:`## Von außen
In den 1930er Jahren baute André Citroën hier am Kanal einen Palast für Autos. Hinter der gebogenen Glasfront glänzten die neuesten Modelle, dahinter lagen auf vielen tausend Quadratmetern Werkstätten. Abends leuchtete das Gebäude wie eine riesige Laterne.

Vor einigen Jahren kaufte die Region Brüssel den Bau. Nach langem Umbau eröffnete das Königspaar Ende November 2026 das neue Museum. In der Glashalle wurden dafür später eingebaute Decken entfernt, damit der Raum wieder so hoch ist wie 1935.

## Drinnen
Mit rund 40.000 Quadratmetern gehört KANAL zu den größten Kulturhäusern Europas. Wie in einer kleinen Stadt gehst du durch breite Straßen, über Rampen und Plätze. Etwa die Hälfte davon ist öffentlich, ohne Ticket.

Die Kunst kommt zum Teil aus dem Centre Pompidou in Paris, das bis 2030 umgebaut wird. Die erste große Ausstellung heißt „A truly immense journey“ und zeigt mehr als 350 Werke. Dazu gibt es ein eigenes Zentrum für Architektur.

## Auf dem Dach
Zum Schluss lohnt die Dachterrasse. Du siehst den Kanal, der lange als Grenze zwischen dem reichen und dem armen Brüssel galt, und auf der anderen Seite die Altstadt.`},
{id:31, q:"Le Botanique, Rue Royale 236, Bruxelles", n:"Le Botanique", c:"spaziergang", lat:50.85459, lon:4.36585, m:20, r:1, g:1, sc:1,
 wp:["en:Botanical Garden of Brussels"], o:[["Heritage Days – Le Botanique","https://heritagedays.urban.brussels/en/programme/saint-josse-ten-noode/le-botanique/"], ["Le Botanique","https://botanique.be/"], BX_HG],
 s:"Der frühere botanische Garten mit seinem Gewächshaus aus den 1820er Jahren. Heute spielen in der Orangerie und unter der Kuppel Bands, und der Garten ist eine grüne Pause.",
 t:"Das Café im Gewächshaus öffnet meist zu den Konzerten. Der Garten ist frei zugänglich.",
 l:`Belgien war noch kein Land, da bauten Pflanzenfreunde hier schon ein Glashaus. Zwischen 1826 und 1829 entstand die lange Orangerie mit der runden Kuppel in der Mitte, dazu ein Garten mit Terrassen, die zur Unterstadt abfallen.

Als die Bahn ihre Verbindung zwischen Nord- und Südbahnhof quer durch die Stadt baute, wurde es für die Pflanzen zu eng. Ende der 1930er Jahre zog der botanische Garten nach Meise vor die Stadt um. Zurück blieben alte Bäume und das leere Glashaus.

Seit 1984 ist Le Botanique ein Kulturzentrum. Im Garten lohnt der Blick auf die Bronzefiguren. Das Figurenprogramm leitete ab 1894 Constantin Meunier mit, der sonst vor allem Arbeiter und Bergleute darstellte. Dahinter ragen die Bürotürme des Nordviertels auf, ein starker Kontrast.`},
{id:32, q:"Arcades du Cinquantenaire, Bruxelles", n:"Jubelpark (Cinquantenaire)", c:"spaziergang", lat:50.84049, lon:4.39298, m:45, r:3, sc:1,
 wp:["en:Cinquantenaire"], o:[["Art & History Museum","https://en.wikipedia.org/wiki/Art_%26_History_Museum"], BX_BM],
 s:"Ein weiter Park mit einem gewaltigen Triumphbogen und drei großen Museen: Kunst und Geschichte, Autoworld mit alten Autos und das Militärmuseum.",
 t:"Alle drei Museen an einem Tag sind zu viel, such dir eines aus. Mit der Metro bis Schuman oder Merode.",
 l:`## Unter dem Triumphbogen
1880 wurde Belgien fünfzig Jahre alt, und das wollte König Leopold der Zweite groß feiern. Cinquantenaire heißt fünfzigster Jahrestag. Für die Ausstellung im Park sollte es auch einen Triumphbogen geben, doch er wurde nicht fertig. Zur Feier stand nur ein Modell aus Holz und Gips.

Erst zum fünfundsiebzigsten Geburtstag, 1905, konnte der König den Bogen einweihen. Der Architekt Charles Girault machte aus einem Bogen gleich drei. Oben lenkt eine Frau einen Wagen mit vier Pferden, sie steht für Brabant, die Provinz rund um die Hauptstadt.

## Die Museen
In den Flügeln und Hallen links und rechts findest du drei Häuser. Das Museum für Kunst und Geschichte zeigt alles von ägyptischen Mumien bis zu flämischen Wandteppichen. In der Autoworld stehen Oldtimer aus über hundert Jahren. Das Militärmuseum hat eine Halle voller Flugzeuge.

## Ein verbotener Tempel
In einer Ecke des Parks steht ein kleiner Tempel, das erste öffentliche Bauwerk von Victor Horta. Darin verbirgt sich ein Relief von Jef Lambeaux über die menschlichen Leidenschaften. Es zeigt so viele nackte Körper, dass es gleich nach der Eröffnung einen Skandal gab und die Tür verschlossen wurde.`},
{id:33, q:"Parlamentarium, Bruxelles", n:"Europaparlament & Parlamentarium", c:"museum", lat:50.84009, lon:4.37433, m:75, r:2,
 wp:["en:Espace Léopold"], o:[["Europäisches Parlament – Parlamentarium","https://visiting.europarl.europa.eu/en/visitor-offer/brussels/parlamentarium"], BX_BM],
 s:"Hier arbeitet das Europäische Parlament. Das Besucherzentrum Parlamentarium erklärt mit viel Technik und kostenlos, wie Europa entstand und funktioniert.",
 t:"Der Eintritt ist frei, täglich geöffnet, montags erst ab 13 Uhr. Ausweis mitnehmen, es gibt eine Sicherheitskontrolle.",
 l:`Das Glasgebäude mit dem gewölbten Dach nennen die Brüsseler „Caprice des Dieux“, Laune der Götter. So heißt nämlich ein ovaler Käse aus Frankreich, und der hat die gleiche Form.

Mehr als 700 Abgeordnete vertreten hier rund 450 Millionen Menschen. Die meisten Sitzungen der Ausschüsse finden in Brüssel statt, zu den großen Abstimmungen fährt das Parlament jeden Monat nach Straßburg. Das kostet viel Geld und sorgt immer wieder für Streit.

Im Parlamentarium führt dich ein Gerät durch die Ausstellung, auch auf Deutsch. Du gehst über eine riesige Europakarte und hörst Geschichten von ganz normalen Menschen.

Draußen liegt die Place du Luxembourg, von allen nur Plux genannt. Am Donnerstagabend trifft sich hier nach der Arbeit das junge EU-Brüssel zum Bier. Dann hörst du alle Sprachen Europas durcheinander.`},
{id:34, q:"House of European History, Bruxelles", n:"Haus der Europäischen Geschichte", c:"museum", lat:50.83993, lon:4.37859, m:90, r:2, sc:1,
 wp:["de:Haus der Europäischen Geschichte"], o:[["Wikipedia: Leopold Park","https://en.wikipedia.org/wiki/Leopold_Park"], ["Haus der Europäischen Geschichte","https://historia-europa.ep.eu/en"], BX_BM],
 s:"Ein großes, kostenloses Museum über das, was Europa verbindet und trennt. Es liegt im hübschen Parc Léopold mit Teich und alten Bäumen.",
 t:"Eintritt frei, auch mit Tablet auf Deutsch. Danach sind es wenige Schritte zur Place Jourdan mit den berühmten Fritten von Maison Antoine.",
 l:`## Das Haus
Das elegante Gebäude von 1935 war eine Zahnklinik für arme Kinder. Gestiftet hat sie George Eastman, der Gründer von Kodak. Im alten Wartesaal sind noch Wandbilder zu den Fabeln von La Fontaine erhalten.

## Die Ausstellung
2017 zog das Museum ein. Es erzählt nicht die Geschichte einzelner Länder, sondern fragt: Was haben wir gemeinsam erlebt? Es beginnt mit der Sage von Europa auf dem Stier und führt über Revolutionen und Fabriken zu den beiden Weltkriegen und in die Gegenwart. Fast ohne Textschilder, dafür mit einem Tablet, das dir alles erklärt.

## Im Park
Der Parc Léopold war einmal ein Zoo. Später ließ der Industrielle Ernest Solvay hier Institute für die Wissenschaft bauen. In einem davon trafen sich die berühmtesten Forscher der Welt: Bei der Solvay-Konferenz von 1927 kamen Albert Einstein, Marie Curie und Niels Bohr zusammen.`},
{id:35, q:"Museum des Sciences naturelles, Rue Vautier 29, Bruxelles", n:"Museum der Naturwissenschaften", c:"museum", lat:50.83665, lon:4.37640, m:105, r:2,
 wp:["en:Museum of Natural Sciences"], o:[["Museum der Naturwissenschaften","https://www.naturalsciences.be/en"], BX_BM],
 s:"Berühmt für seine Dinosaurier: Dutzende Iguanodons, die Bergleute 1878 tief unter der Erde fanden, stehen in einer der größten Dinosaurierhallen Europas.",
 t:"Montags geschlossen. Ideal mit Kindern und bei Regen. Mit dem Europaparlament gut zu verbinden.",
 l:`## Bei den Iguanodons
1878 gruben Bergleute im belgischen Bernissart nach Kohle. In über 300 Metern Tiefe stießen sie auf etwas, das sie erst für Baumstämme hielten. Es waren Knochen. Nach und nach kamen rund dreißig fast vollständige Skelette ans Licht, ein Fund, wie ihn die Welt noch nicht gesehen hatte.

Im Museum stehen die Tiere aufrecht wie Kängurus. So stellte man sie sich im 19. Jahrhundert vor. Heute weiß man, dass sie meist auf vier Beinen liefen und den Schwanz waagerecht trugen. Die alten Skelette sind aber zu zerbrechlich, um sie umzubauen. Darunter liegen andere so, wie man sie in der Grube fand.

## Der Rest des Hauses
Außer Sauriern zeigt das Museum die Entwicklung des Lebens, eine große Sammlung von Mineralien und Säle über den Menschen. Nimm dir Zeit für die Galerie der Evolution, sie ist auch für Kinder gut verständlich.`},
{id:36, q:"Maison Saint-Cyr, Square Ambiorix, Bruxelles", n:"Maison Saint-Cyr & Square Ambiorix", c:"kolonial", lat:50.84786, lon:4.38392, m:20, r:1, g:1, sc:1,
 wp:["en:Saint-Cyr House"], o:[["visit.brussels – Maison Saint-Cyr","https://visit.brussels/en/place/Saint-Cyr-House"], BX_LP, ["LAB·AN (Brussels Museums)","https://www.brusselsmuseums.be/assets/files/Brussels-Museums_Guide-des-musees-2026_BAT-web.pdf"]],
 s:"Nur vier Meter breit, aber die verspielteste Jugendstilfassade der Stadt. Das Haus steht an einem ruhigen Platz mit Teichen und Gärten nahe der EU-Kommission.",
 t:"Nur von außen zu sehen. In der Avenue Palmerston 2-4 steht das Hôtel van Eetvelde von Victor Horta, Teile davon sind als LAB·AN Samstag bis Montag geöffnet.",
 l:`Der Architekt Gustave Strauven war gerade einmal Anfang zwanzig, als er um 1900 dieses Haus für den Maler und Dekorateur Georges Léonard de Saint-Cyr entwarf. 1903 war es fertig. Der Platz war knapp, also ging er in die Höhe und verzierte jeden Zentimeter. Schau dir die Geländer an: Das Eisen windet sich wie Ranken und Peitschenschnüre, jedes Stockwerk anders. Oben öffnet sich eine kreisrunde Loggia.

Strauven hatte bei Victor Horta gelernt. Dessen Hôtel van Eetvelde steht nur ein paar Schritte entfernt und gehört zum UNESCO-Welterbe.

Die Plätze Ambiorix, Marguerite und Marie-Louise wurden Ende des 19. Jahrhunderts als grüne Treppe angelegt, mit Teichen, Brunnen und Grotte. Wohlhabende Bürger bauten hier um die Wette. Kaum ein Tourist verirrt sich her, dabei liegt das Berlaymont, der Sitz der EU-Kommission, gleich um die Ecke.`},
{id:37, q:"Musée Horta, Rue Américaine, Saint-Gilles", n:"Horta-Museum", c:"museum", lat:50.82410, lon:4.35538, m:60, r:3,
 wp:["en:Horta Museum"], o:[["visit.brussels – Horta Museum","https://www.visit.brussels/en/visitors/venue-details.Horta-Museum.241873"], ["Visitons Bruxelles","https://www.visitonsbruxelles.com/musee-horta"]],
 s:"Wohnhaus und Atelier von Victor Horta, dem Vater des Jugendstils in der Architektur. Das Treppenhaus unter goldenem Glas ist eines der schönsten Europas.",
 t:"Unbedingt vorher online ein Zeitfenster buchen. Wochentags meist erst ab 14 Uhr, am Wochenende ab 11 Uhr, montags geschlossen.",
 l:`## Von außen
Von der Straße wirkt das Haus fast bescheiden. Schau aber auf den Balkon: Das Eisen sieht aus wie Libellenflügel. Victor Horta baute das Doppelhaus zwischen 1898 und 1901, links sein Atelier, rechts die Wohnung.

## Im Haus
Horta plante alles selbst, auch Türklinken, Lampen, Möbel und Kleiderhaken. Nichts sollte zufällig sein. Im Esszimmer sind die Wände mit weißen Kacheln verkleidet, wie man sie sonst aus der Metro kennt, doch hier wirkt das elegant.

Die Treppe ist das Herz des Hauses. Je weiter du nach oben kommst, desto heller wird es. Ganz oben wölbt sich ein Dach aus gelbem und weißem Glas, und Spiegel an beiden Seiten machen den Raum scheinbar endlos.

## Warum das wichtig ist
Vorher waren Brüsseler Häuser schmal und in der Mitte stockdunkel. Horta öffnete sie, holte mit Glasdächern Licht herein und zeigte das Eisen, statt es zu verstecken. Vier seiner Häuser gehören seit 2000 zum UNESCO-Welterbe, auch dieses.`},
{id:38, q:"Place Eugène Flagey, Ixelles", n:"Place Flagey & Teiche von Ixelles", c:"spaziergang", lat:50.82786, lon:4.37215, m:40, r:2, sc:1, fk:["street","bar"],
 wp:["en:Flagey Building"], o:[["Flagey","https://www.flagey.be/en/"], BX_HG],
 s:"Ein Platz, wie ihn die Brüsseler lieben: Café, Frittenbude und das Radiohaus, das wie ein Ozeandampfer aussieht. Dahinter beginnen zwei stille Teiche.",
 t:"Am Wochenende ist Markt. Hol dir Fritten bei Frit'Flagey und setz dich ans Wasser. Montags hat die Bude oft zu.",
 l:`## Der Dampfer
Das gelbe Gebäude mit dem schlanken Turm heißt im Volksmund Paquebot, Ozeandampfer. Joseph Diongre baute es in den 1930er Jahren für den belgischen Rundfunk. Die Studios hatten eine so gute Akustik, dass Musiker aus aller Welt herkamen. In den 1990er Jahren stand das Haus leer und verfiel, dann kämpften die Nachbarn für seine Rettung. Seit 2002 ist es ein Konzerthaus mit Kino. Unten im Café Belga sitzen zu jeder Tageszeit Leute mit Kaffee, Laptop oder Bier.

## An den Teichen
Geh am Wasser entlang nach Süden. Früher lagen hier vier Teiche, in denen Mönche und Nonnen Fische hielten. Zwei sind geblieben. Heute schwimmen darauf Gänse und Enten, und am Ufer stehen prächtige Häuser aus der Zeit des Jugendstils und des Art déco. Viele tragen den Namen des Architekten neben der Tür.

Am Ende der Teiche beginnen die Gärten der Abtei La Cambre. So wird daraus einer der schönsten Spaziergänge der Stadt.`},
{id:39, q:"Abbaye de la Cambre, Ixelles", n:"Abtei La Cambre", c:"spaziergang", lat:50.81920, lon:4.37440, m:30, r:2, g:1, sc:1,
 wp:["en:La Cambre Abbey"], o:[["Go Ask A Local – Viertel","https://goaskalocal.com/blog/where-to-stay-in-brussels"], BX_LP],
 s:"Ein altes Kloster in einer grünen Mulde, mit Kreuzgang und französischen Terrassengärten. Mitten in der Stadt und trotzdem ganz still.",
 t:"Am besten zu Fuß von der Place Flagey an den Teichen entlang. Mit der Tram 8 oder 93 kommst du über die Avenue Louise zurück.",
 l:`Um 1196 gründete die Adlige Gisela hier ein Kloster für Zisterzienserinnen. Das Tal des Maelbeek lag damals weit vor der Stadt und bot, was die Nonnen suchten: Wasser und Ruhe.

Über die Jahrhunderte wurde die Abtei mehrmals geplündert und wieder aufgebaut. Die meisten Gebäude, die du siehst, stammen aus dem 18. Jahrhundert, dazu die schlichte Kirche aus dem 14. Jahrhundert und der Kreuzgang. In der Kirche hängt ein berührendes Bild der Verspottung Christi, das Albrecht Bouts zugeschrieben wird.

Mit der Französischen Revolution mussten die Nonnen gehen. Heute lernen hier junge Leute Kunst und Design, denn die Kunsthochschule La Cambre sitzt in den alten Mauern.

Steig zum Schluss die Terrassen hinauf. Hecken und gestutzte Bäume sind streng geordnet, und von oben schaust du über das Kloster hinweg ins Grüne. An Sommerabenden liegen auf dem Rasen die Leute aus dem Viertel.`},
{id:40, q:"Hôtel Tassel, Rue Paul-Émile Janson 6, Bruxelles", n:"Jugendstil rund um das Hôtel Tassel", c:"kolonial", lat:50.82783, lon:4.36195, m:30, r:2, sc:1,
 wp:["en:Hôtel Tassel"], o:[["UNESCO-Welterbe: Stadthäuser von Victor Horta","https://whc.unesco.org/en/list/1005"], BX_LP],
 s:"Mit diesem Haus von 1893 begann der Jugendstil in der Architektur. In den Straßen zwischen Avenue Louise und Châtelain stehen noch viele weitere.",
 t:"Das Hôtel Tassel siehst du nur von außen. Geh weiter durch die Rue Faider, die Rue Defacqz und die Rue du Bailli. Mittwochnachmittags ist Markt auf der Place du Châtelain.",
 l:`Auf den ersten Blick ist es ein Haus wie viele, mit heller Steinfassade und rundem Erker. Aber als Victor Horta es 1893 für den Wissenschaftler Émile Tassel baute, war es eine Sensation. Er zeigte an einem Privathaus offen die Eisenträger, die man sonst nur an Bahnhöfen sah. Innen ließ er das Treppenhaus in geschwungenen Linien erblühen. Viele nennen es das erste Jugendstilhaus der Welt. Seit 2000 gehört es zum UNESCO-Welterbe.

Ein paar Straßen weiter, in der Avenue Louise 224, steht das Hôtel Solvay, das Horta für die reiche Chemikerfamilie baute, ohne jede Grenze beim Geld.

Auch andere Architekten machten mit. In der Rue Defacqz 71 baute sich Paul Hankar ein Haus mit bunten Kratzbildern, sogenannten Sgraffiti, an der Fassade. Geh langsam und schau dir Türen, Briefkästen und Balkone an. In diesem Viertel lohnt sich fast jede Hausnummer.`},
{id:41, q:"Parvis de Saint-Gilles, Saint-Gilles", n:"Parvis de Saint-Gilles", c:"viertel", lat:50.82983, lon:4.34614, m:30, r:2, g:1, sc:1, fk:["bar","cafe"],
 wp:["en:Saint-Gilles, Belgium"], o:[["Veggie Wayfarer – Viertel","https://veggiewayfarer.com/where-to-stay-in-brussels/"], BX_HG],
 s:"Der Dorfplatz von Saint-Gilles, mit Markt am Vormittag und vollen Terrassen am Abend. Hier wohnen Künstler, Studenten und Familien aus aller Welt.",
 t:"Setz dich in die Brasserie Verschueren mit ihrer Einrichtung aus den 1930er Jahren. Vormittags ist Markt, nur montags nicht.",
 l:`Saint-Gilles war einmal ein Dorf vor den Toren der Stadt, bekannt für seinen Kohl. Bis heute heißen die Leute von hier Kuulkappers, Kohlhacker. Kleine Kohlköpfe, die zwischen anderem Gemüse wuchsen, sollen sogar der Ursprung des Rosenkohls sein, der in vielen Sprachen Brüsseler Kohl heißt.

Im 19. Jahrhundert wurde aus dem Dorf eine dicht bebaute Gemeinde. Unten beim Südbahnhof wohnten die Arbeiter, oben die Bürger in schönen Jugendstilhäusern. Diese Mischung spürst du noch immer: Neben dem portugiesischen Bäcker liegt eine Naturweinbar, daneben ein marokkanischer Teesalon.

Der Parvis ist der gemeinsame Treffpunkt. Das Haus mit der großen Fassade ist die Maison du Peuple, das alte Haus der Arbeiterbewegung. Heute ist unten ein Café. Von hier führt die Straße bergauf zum prächtigen Rathaus von Saint-Gilles aus dem Jahr 1904.`},
{id:42, q:"Brasserie Cantillon, Rue Gheude 56, Anderlecht", n:"Brauerei Cantillon", c:"essen", lat:50.84157, lon:4.33562, m:60, r:2, g:1, fk:["bar"],
 wp:["fr:Musée bruxellois de la gueuze"], o:[["visit.brussels – Cantillon","https://www.visit.brussels/en/visitors/venue-details.Cantillon-Brewery-Brussels-Museum-of-the-Gueuze.235618"], ["travel-to-belgium.com – Bierführer 2026","https://travel-to-belgium.com/2026-05-03-belgian-beer-guide-english-speakers/"]],
 s:"Eine Familienbrauerei von 1900, in der die Zeit stehen geblieben ist. Hier entsteht Lambic, ein saures Bier, das wilde Hefen aus der Luft zum Gären bringen.",
 t:"Rundgang auf eigene Faust Montag, Dienstag, Donnerstag und Freitag 10 bis 16 Uhr, um 9 € mit Kostproben. Samstags nur geführt und mit Buchung. Mittwoch, Sonntag und an Feiertagen zu.",
 l:`## Unter dem Dach
Die meisten Brauer fürchten wilde Hefen. Bei Cantillon werden sie eingeladen. Ganz oben unter dem Dach steht eine flache Wanne aus Kupfer. Dorthin kommt der heiße Sud, und während er über Nacht abkühlt, ziehen Hefen und Bakterien aus der Brüsseler Luft hinein. Das klappt nur in der kühlen Jahreszeit, etwa von Oktober bis April.

Darum wird hier auch nicht übertrieben geputzt. Staub und Spinnweben gehören dazu, denn die Spinnen fressen Fliegen, die dem Bier schaden könnten.

## Bei den Fässern
Danach reift das Bier ein bis drei Jahre in alten Holzfässern. Pur heißt es Lambic, ist sauer und fast ohne Schaum. Mischt man junges und altes Lambic, gärt es in der Flasche weiter. Das ist Gueuze, der Champagner von Brüssel. Mit Sauerkirschen wird daraus Kriek.

## An der Theke
Am Ende bekommst du ein Glas. Der erste Schluck überrascht fast jeden, er schmeckt eher nach Cidre als nach Bier. Früher gab es in Brüssel sehr viele solcher Brauereien. Cantillon hat als einzige der alten Lambic-Brauereien der Stadt überlebt.`},
{id:43, q:"Atomium, Bruxelles", n:"Atomium", c:"aussicht", lat:50.89492, lon:4.34138, m:90, r:3, sc:1,
 wp:["en:Atomium"], o:[["Brussels Tours – Tickets und Zeiten","https://brussels-tours.org/atomium-tickets/"], ["Parkland Voyage – Mini-Europe 2027","https://parklandvoyage.com/en/articles/europe/mini-europe"]],
 s:"Neun silberne Kugeln, 102 Meter hoch: ein Eisenkristall, 165 Milliarden Mal vergrößert. Gebaut für die Weltausstellung 1958 und seitdem das moderne Wahrzeichen der Stadt.",
 t:"Metro bis Heysel oder Heizel, etwa 25 Minuten ab Zentrum. Vom 18. Januar bis 5. Februar 2027 wegen Wartung zu. Nebenan liegt Mini-Europe mit über 350 Modellen, Winterpause bis 5. März 2027.",
 l:`## Unter den Kugeln
1958 war die Welt voller Hoffnung auf Technik und Atomkraft. Für die Weltausstellung dachte sich der Ingenieur André Waterkeyn etwas Verrücktes aus: ein Haus in Form eines Kristalls. Die neun Kugeln zeigen, wie die Atome im Eisen angeordnet sind. Jede hat 18 Meter Durchmesser, und Röhren verbinden sie.

Eigentlich sollte das Atomium nach einem halben Jahr wieder verschwinden. Aber die Brüsseler hatten es liebgewonnen. Von 2004 bis 2006 wurde es gründlich renoviert und bekam eine neue Haut aus Edelstahl.

## In den Kugeln
Ein Aufzug bringt dich in 23 Sekunden nach oben. Von der höchsten Kugel siehst du über die ganze Stadt. Danach fährst du auf Rolltreppen durch die schrägen Röhren, begleitet von Licht und Klang. In den anderen Kugeln gibt es Ausstellungen, auch über die Weltausstellung von 1958.

## Rundherum
Zu Füßen des Atomiums liegt Mini-Europe, mit Eiffelturm, Big Ben und Vesuv im Maßstab eins zu fünfundzwanzig. Schön ist auch der Park von Laeken nebenan.`},
{id:44, q:"Gare Maritime, Tour & Taxis, Bruxelles", n:"Tour & Taxis (Gare Maritime)", c:"essen", lat:50.86417, lon:4.34861, m:45, r:1, g:1, sc:1, fk:["street","lokal"],
 wp:["en:Tour & Taxis"], o:[["Tour & Taxis","https://tour-taxis.com/en/"], ["BXL Positive – Gault&Millau 2027","https://bxlpositive.com/articles/gault-millau-2027-bruxelles-nos-preferes-palmares"]],
 s:"Der alte Güterbahnhof am Kanal ist heute eine überdachte Stadt aus Holz, Eisen und Glas. Unter den riesigen Hallen gibt es Essensstände, Läden und Gärten.",
 t:"Gut mit KANAL zu verbinden, zu Fuß etwa zehn bis fünfzehn Minuten. Dahinter liegt ein neuer, weitläufiger Park.",
 l:`Der Name klingt nach Taxis, meint aber die Familie Thurn und Taxis. Sie organisierte von Brüssel aus die Post für halb Europa, und auf diesen Wiesen weideten ihre Pferde.

Um 1900 entstand hier ein riesiger Güterbahnhof mit Zolllagern, direkt am Kanal. Züge, Schiffe und Lastwagen trafen sich, und alles, was nach Brüssel kam, ging durch diese Hallen. Als die Grenzen in Europa fielen, brauchte niemand mehr einen Zollhof. Das Gelände verfiel.

Heute ist die Gare Maritime wieder voller Leben. Unter den alten Eisenbögen stehen moderne Häuser aus Holz, dazwischen wachsen Bäume. Du findest Essensstände mit Küche aus vielen Ländern, Werkstätten und Platz zum Sitzen. Gerade bei Regen ist das ein guter Ort. In den Lagerhäusern nebenan gibt es Messen und Konzerte.`},
{id:45, q:"Serres Royales, Laeken", n:"Königliche Gewächshäuser & Laeken", c:"kolonial", lat:50.88833, lon:4.36028, m:75, r:2, sc:1,
 wp:["en:Royal Greenhouses of Laeken"], o:[["Belgisches Königshaus – Serres royales","https://www.monarchie.be/fr/patrimoine/serres-royales-de-laeken"], ["VRT NWS (2026)","https://www.vrt.be/vrtnws/fr/2026/03/20/les-serres-royales-de-laeken-ouvrent-leurs-portes-au-public-le-1/"]],
 s:"Ein Palast aus Glas für die Pflanzen des Königs, mit Palmen, Kamelien und langen Gängen voller Fuchsien. Geöffnet ist er nur etwa drei Wochen im Frühling.",
 t:"2026 ging es am 17. April los. Die Termine für 2027 gibt das Königshaus Anfang des Jahres bekannt, Karten nur online und schnell weg. Sonst siehst du die Kuppeln nur aus der Ferne.",
 l:`König Leopold der Zweite liebte exotische Pflanzen. Er beauftragte den Architekten Alphonse Balat mit einer ganzen Stadt aus Glas neben seinem Schloss. Ab 1874 entstand der Wintergarten, eine Kuppel so hoch, dass Palmen darin ausgewachsen Platz finden. Bis 1905 kamen immer neue Häuser dazu, verbunden durch gläserne Gänge.

Im Büro von Balat arbeitete damals ein junger Mann namens Victor Horta. Was er hier über Eisen und Glas lernte, machte ihn später zum Meister des Jugendstils.

Man darf aber nicht vergessen, woher ein großer Teil des Reichtums dieses Königs kam. Der Kongo war sein Privatbesitz, und die Menschen dort wurden für Kautschuk brutal ausgebeutet. In Belgien wird darüber heute offener gesprochen als früher.

Wenn die Gewächshäuser geschlossen sind, lohnt trotzdem der Park von Laeken. In der neugotischen Kirche Notre-Dame de Laeken liegen die belgischen Könige begraben.`},
{id:46, q:"Basilique du Sacré-Cœur, Koekelberg", n:"Basilika von Koekelberg", c:"aussicht", lat:50.86708, lon:4.31694, m:45, r:1, g:1, sc:1,
 wp:["en:Basilica of the Sacred Heart, Brussels"], o:[["The Trip Verdict – Panorama","https://www.thetripverdict.com/basilica-of-the-sacred-heart-brussels"], ["Openchurches","https://openchurches.eu/fr-eu/edifices/basilique-nationale-du-sacre-coeur-de-koekelberg-ganshoren"]],
 s:"Die größte Kirche Belgiens ist ein Riese im Stil des Art déco, mit grüner Kuppel. Von der Plattform in gut 50 Metern Höhe siehst du die ganze Stadt.",
 t:"Metro bis Simonis oder Elisabeth, dann durch den Park. Das Panorama kostet um 8 €, im Winter öffnet es meist bis 16.30 Uhr.",
 l:`## Von außen
1905 legte König Leopold der Zweite den Grundstein. Geplant war eine Kirche wie Sacré-Cœur in Paris. Dann kamen zwei Weltkriege, das Geld wurde knapp, und die Pläne änderten sich. Statt Neugotik baute man nach Entwürfen des Genters Albert Van Huffel in den klaren Formen des Art déco. Fertig war die Basilika erst 1970, nach 65 Jahren.

Sie ist fast 165 Meter lang, und die Kuppel ragt 89 Meter hoch. Damit gehört sie zu den größten Kirchen der Welt.

## Innen und oben
Drinnen überrascht das warme Licht. Wände und Bögen sind mit gelblicher Keramik verkleidet, dazwischen leuchten moderne Glasfenster.

Mit dem Aufzug fährst du zur Plattform unter der Kuppel. Du schaust die lange, gerade Allee hinunter bis ins Zentrum und siehst auf der anderen Seite das Atomium. Weil du nicht im Zentrum stehst, hast du die ganze Stadt vor dir.`},
{id:47, q:"Train World, Schaerbeek", n:"Train World", c:"museum", lat:50.87806, lon:4.37944, m:120, r:2,
 wp:["en:Train World"], o:[["Culture Trip – Train World","https://theculturetrip.com/europe/belgium/articles/a-brief-history-of-train-world-and-schaerbeek-station"], ["Visiter Bruxelles – Train World","https://visiter-bruxelles.fr/musees-bruxelles/train-world/"], ["La souris globe-trotteuse","https://www.lasourisglobe-trotteuse.fr/train-world/"]],
 s:"Das Eisenbahnmuseum im prachtvollen Bahnhof Schaerbeek ist inszeniert wie ein Theaterstück, mit alten Dampfloks, königlichen Wagen und viel Licht und Klang.",
 t:"Dienstag bis Sonntag 10 bis 17 Uhr, letzter Einlass 15.30 Uhr. Der Zug vom Hauptbahnhof hält direkt vor der Tür.",
 l:`## Im Bahnhof
Belgien war Vorreiter der Eisenbahn. 1835 fuhr von Brüssel nach Mechelen der erste öffentliche Zug auf dem europäischen Festland. Der Bahnhof Schaerbeek mit seinen Türmchen, Holzschaltern und Fliesen erzählt vom Stolz dieser Zeit.

## In den Hallen
Ausgedacht hat sich die Ausstellung der Comiczeichner François Schuiten, bekannt für seine fantastischen Städte. Darum fühlst du dich hier wie in einem seiner Alben: Lokomotiven tauchen aus dem Dunkel auf, es zischt und rattert.

Zu sehen ist die „Pays de Waes“ aus den 1840er Jahren, die älteste erhaltene Dampflok auf dem europäischen Festland. Ganz anders wirkt die Typ 12, windschnittig wie eine Rakete. Dazu kommen Wagen der Königsfamilie und ein altes Bahnwärterhaus.

Ein Waggon erinnert an dunkle Zeiten, denn mit Zügen wurden im Zweiten Weltkrieg jüdische Menschen in die Lager gebracht.`},
{id:48, q:"Galerie d'Ixelles, Ixelles", n:"Matongé", c:"viertel", lat:50.83690, lon:4.36490, m:25, r:1, g:1, fk:["street"],
 wp:["fr:Matonge"], o:[["Universität Lüttich – Matonge","https://www.reflexions.uliege.be/cms/c_44052/en/matonge-a-story-of-congolese-immigration?part=2"], ["Médialatitudes – Matonge","https://medialatitudes.be/en/longform/matonge-crossroads-of-afro-descendant-struggles/"], ["Guide Michelin – Le Tournant (Matongé)","https://guide.michelin.com/be/fr/bruxelles-capitale/ixelles/restaurant/le-tournant"], BX_LP],
 s:"Das kongolesische Viertel an der Porte de Namur. In der Galerie d'Ixelles reihen sich Friseure, bunte Stoffe und Lokale mit Gerichten aus Zentralafrika.",
 t:"Am lebendigsten ist es am Samstagnachmittag. Bitte frag, bevor du Menschen fotografierst.",
 l:`Der Name kommt aus Kinshasa. Matongé heißt dort ein Viertel, das für Musik und Nachtleben bekannt ist. Um 1960, als der Kongo unabhängig wurde, trafen sich Kongolesen gern rund um die Porte de Namur. In der Maison Africaine wohnten Studenten aus Afrika. Später öffneten Läden, Friseure und Tanzlokale, und so wuchs ein Stück Afrika mitten in Brüssel.

Geh durch die überdachte Galerie d'Ixelles. Aus den Friseursalons kommt Musik, in den Schaufenstern liegen Stoffe mit großen Mustern. In den Lebensmittelläden gibt es Kochbananen, Maniok und getrockneten Fisch. Probier Poulet Moambe, Huhn in einer Soße aus Palmnüssen.

Das Viertel erinnert auch an eine schwere Geschichte, denn der Kongo war bis 1960 belgische Kolonie. Seit 2018 trägt ganz in der Nähe ein Platz den Namen von Patrice Lumumba, dem ersten Premierminister des unabhängigen Kongo, der 1961 ermordet wurde.`},
{id:49, q:"Maison Cauchie, Rue des Francs 5, Etterbeek", n:"Maison Cauchie", c:"kolonial", lat:50.83843, lon:4.39535, m:20, r:1, g:1, sc:1,
 wp:["en:Cauchie House"], o:[["Maison Cauchie","https://cauchie.be/"], BX_BM],
 s:"Ein Künstlerehepaar machte 1905 sein Wohnhaus zur Visitenkarte. Die ganze Fassade ist mit Frauenfiguren in Kratztechnik geschmückt.",
 t:"Die Fassade siehst du jederzeit, sie liegt gleich hinter dem Jubelpark. Innen zuletzt nur samstags geöffnet, vorher prüfen.",
 l:`Paul Cauchie und seine Frau Lina waren beide Künstler. Ihr Handwerk war das Sgraffito: Man trägt zwei Schichten Putz auf, dunkel und hell, und kratzt das Bild heraus, solange alles noch feucht ist. 1905 bauten sie sich dieses Haus und bedeckten die Fassade mit ihrer Kunst. So sah jeder, der vorbeikam, was er bestellen konnte.

Die Frauen in langen Gewändern stehen für die Künste, etwa Malerei, Musik und Architektur. Über ihnen steht auf Französisch: „Par nous, pour nous“, von uns, für uns.

Nach dem Tod der beiden geriet alles in Vergessenheit. Die Wandbilder im Inneren verschwanden unter Tapete, und das Haus sollte abgerissen werden. Neue Besitzer erkannten den Schatz und restaurierten es über viele Jahre. Die strengen, geraden Linien erinnern übrigens mehr an Wien und Glasgow als an Hortas schwungvolle Ranken.`},
{id:50, q:"Maison Hannon, Avenue de la Jonction 1, Saint-Gilles", n:"Maison Hannon", c:"museum", lat:50.82086, lon:4.35226, m:60, r:1, g:1, sc:1,
 wp:["en:Hôtel Hannon"], o:[["VRT NWS – Eröffnung 2023","https://www.vrt.be/vrtnws/en/2023/06/01/art-nouveau-museum-in-saint-gillis-reopens-after-years-of-renova/"], ["Maison Hannon","https://maisonhannon.be/en/"], BX_BM],
 s:"Ein Jugendstilhaus mit großem Wandgemälde im Treppenhaus, das seit 2023 Museum ist. Viel weniger bekannt als das Horta-Museum und nur wenige Minuten entfernt.",
 t:"Montag bis Mittwoch geschlossen, Donnerstag ab 13 Uhr, Freitag ab 11 Uhr, am Wochenende ab 10 Uhr offen. Gut mit dem Horta-Museum zu verbinden, am besten online buchen.",
 l:`Édouard Hannon war Ingenieur bei der Chemiefirma Solvay und ein leidenschaftlicher Fotograf. Auf seinen Reisen lernte er in Nancy die Glas- und Möbelkünstler des französischen Jugendstils kennen. Zu Hause bat er seinen Freund, den Architekten Jules Brunfaut, um ein Haus im neuen Stil. Es entstand 1903 bis 1904 und blieb Brunfauts einziges Jugendstilhaus.

An der Ecke wölbt sich ein großer Erker mit buntem Glas, darüber sitzt ein Relief mit einer spinnenden Frau. Drinnen zieht das Treppenhaus alle Blicke auf sich. Ein riesiges Gemälde von Paul-Albert Baudouin begleitet dich die Stufen hinauf, mit Figuren wie aus einem Traum.

Bis 1965 wohnte hier die Familie. Nach langer Restaurierung ist das Haus seit Juni 2023 ein Museum.`},
{id:51, q:"Musée Art et Histoire Bruxelles", n:"Museum für Kunst und Geschichte", c:"museum", lat:50.83917, lon:4.39194, m:120, r:2, rain:1,
 wp:["en:Art & History Museum"], o:[["Art & History Museum: Besuch","https://artandhistory.museum/en/practical-information"]],
 s:"Eines der großen Universalmuseen Europas im Jubelpark: Ägypten, Amerika, Asien, Mittelalter und Jugendstil unter einem Dach.",
 t:"Montags geschlossen. 10 €, am ersten Mittwoch im Monat ab 13 Uhr frei. Der Flügel mit der griechischen und römischen Antike ist wegen Sanierung zu. Such dir zwei Abteilungen aus.",
 l:`## Von der Stadtmauer in den Park
Die ältesten Stücke dieser Sammlung gehörten schon den Herzögen von Burgund und den Habsburgern. Im 19. Jahrhundert standen sie in der Hallepoort, dem alten Stadttor. Als es dort zu eng wurde, zog die Sammlung 1889 in den Jubelpark. Bis 2018 hieß das Haus Cinquantenaire-Museum.

## Einmal um die Welt
Besonders stark ist die Abteilung zum alten Ägypten mit über 11.000 Objekten. Such nach dem feinen Relief der Königin Teje. Ganz anders ist die Stimmung in der Amerika-Sammlung, mit Totempfahl und Kunst aus leuchtenden Federn.

Ein Riese wartet aus der Südsee: eine Steinfigur von der Osterinsel. Eine belgische Expedition brachte sie in den 1930er Jahren mit dem Schulschiff Mercator hierher.

## Jugendstil zum Schluss
Zum Finale gibt es ein Stück altes Brüssel. Victor Horta entwarf einst die Einrichtung für den Juwelier Wolfers. Das ganze Ladengeschäft wurde hier wieder aufgebaut, und in den Vitrinen stehen Jugendstil und Art déco statt Ringe und Ketten.`},
{id:52, q:"Autoworld Brussels", n:"Autoworld", c:"museum", lat:50.83946, lon:4.39355, m:75, r:2, rain:1,
 wp:["en:Autoworld (museum)"], o:[["Autoworld: Besuch","https://www.autoworld.be/en/plan-your-visit"]],
 s:"Mehr als 300 Autos, Motorräder und Kutschen in einer riesigen Halle aus Eisen und Glas, von den ersten Motorkutschen bis zu den Limousinen des Königshauses.",
 t:"Täglich ab 10 Uhr, am Wochenende bis 18 Uhr. Für alle drei Museen im Jubelpark gibt es ein Kombiticket zu 30 €.",
 l:`Schau zuerst nach oben. Diese Halle entstand für die großen Ausstellungen zum Jubiläum der belgischen Unabhängigkeit. Gédéon Bordiau hat sie geplant. Das Mittelschiff ist 120 Meter lang und 48 Meter breit, getragen von einem Gerüst aus Metall. Schon von 1902 bis 1936 fanden hier Autosalons statt. Die Wagen stehen also genau dort, wo sie hingehören.

Den Grundstock legte der Sammler Ghislain Mahy. 1944 kaufte er seinen ersten Oldtimer, einen Ford T, und konnte danach nicht mehr aufhören. Seine Sammlung wuchs auf rund tausend Fahrzeuge und stand zuerst in einem alten Zirkusgebäude. Seit 1986 ist ein Teil davon hier zu sehen.

Achte auf die Wagen von Minerva. Die belgische Marke baute einst Luxusautos von Weltruf. Dazu kommen ein Bentley von 1928, ein Bugatti von 1930 und mehrere Limousinen der Könige. Ein eigener Bereich gehört dem gezeichneten Rennfahrer Michel Vaillant, und auch die Autos aus Tim und Struppi haben ihren Platz. Ohne Comics geht es in Brüssel eben nicht.`},
{id:53, q:"Royal Museum of the Armed Forces and Military History Brussels", n:"Armeemuseum", c:"museum", lat:50.84144, lon:4.39406, m:90, r:1, rain:1,
 wp:["en:Royal Museum of the Armed Forces and Military History"], o:[["War Heritage Institute: Öffnungszeiten","https://klm-mra.be/en/plan-your-visit/opening-hours"]],
 s:"Ritterrüstungen, Panzer und eine gewaltige Halle voller Flugzeuge, direkt am Triumphbogen. Besonders eindrucksvoll ist die Sammlung zum Ersten Weltkrieg.",
 t:"Montags geschlossen, sonst 9 bis 17 Uhr, letzter Einlass 16 Uhr. Am eindrucksvollsten ist die Flugzeughalle.",
 l:`## Wie alles begann
1910 zeigte die Weltausstellung in Brüssel eine Abteilung zur Militärgeschichte, und die Menschen strömten hinein. Ein Jahr später wurde das Museum gegründet. Nach dem Ersten Weltkrieg trug der Offizier Louis Leconte zusammen, was die deutschen Truppen 1918 zurückgelassen hatten. 1923 eröffnete König Albert der Erste das Museum hier im Jubelpark.

## Unter den Flugzeugen
Geh auf jeden Fall in die große Flugzeughalle. Unter dem Dach aus Eisen und Glas drängen sich Flugzeuge aus allen Zeiten, vom Dreidecker von 1911 über die Sopwith Camel aus dem Ersten Weltkrieg bis zum Kampfjet F-16.

## Zum Nachdenken
In der Abteilung zum Ersten Weltkrieg stehen frühe Panzer, zwei davon noch in ihrer ursprünglichen Bemalung. Belgien war damals fast vollständig besetzt, und die Front verlief jahrelang durch das Land. Zwischen all dem Gerät geht es hier auch um die Menschen, die es bedienen oder ertragen mussten.`},
{id:54, q:"Bozar Brussels", n:"Bozar – Palast der Schönen Künste", c:"museum", lat:50.84361, lon:4.35972, m:60, r:2, rain:1,
 wp:["en:Centre for Fine Arts, Brussels"], o:[["Bozar: Öffnungszeiten","https://www.bozar.be/en/opening-hours"]],
 s:"Brüssels großes Kunst- und Konzerthaus von Victor Horta aus den 1920er Jahren, mit wechselnden Ausstellungen und einem Konzertsaal von Weltruf.",
 t:"Ausstellungen Dienstag bis Sonntag 10 bis 18 Uhr. Programm vorher online ansehen. Die Eingangshalle lohnt auch ohne Ticket einen Blick.",
 l:`## Ein Bau mit vielen Regeln
Von außen wirkt das Haus fast bescheiden, und das hat Gründe. Victor Horta musste hier gleich mehrere Aufgaben lösen. Das Grundstück ist steil, und der Blick vom Königspalast zum Turm des Rathauses durfte nicht verbaut werden. Außerdem verlangte die Stadt Läden an der Straße. Horta legte große Teile des Gebäudes einfach in den Hang hinein.

Wer Horta vom Jugendstil kennt, wird staunen. Hier gibt es keine Ranken mehr, sondern klare, strenge Formen, die schon zum Art déco gehören. 1928 wurde der noch unfertige Bau eröffnet.

## Der große Saal
Das Herz ist der Henry-Le-Bœuf-Saal mit rund 2200 Plätzen, geformt wie ein Hufeisen. Hier findet das Finale des Königin-Elisabeth-Wettbewerbs statt, eines der wichtigsten Musikwettbewerbe der Welt.

Im Januar 2021 brannte das Dach. Feuer und Löschwasser beschädigten den Saal und die Orgel, doch nach hundert Tagen konnte wieder gespielt werden. Und der Name? Sprich Bozar laut aus, dann hörst du das französische Beaux-Arts, die schönen Künste.`},
{id:55, q:"Mini-Europe Brussels", n:"Mini-Europe", c:"streetart", lat:50.89389, lon:4.33889, m:90, r:2,
 wp:["en:Mini-Europe"], o:[["visit.brussels: Top 10 der Attraktionen","https://www.visit.brussels/en/visitors/what-to-do/top-10-museums-and-attractions"]],
 s:"Europas berühmteste Bauwerke im Maßstab eins zu fünfundzwanzig zu Füßen des Atomiums, vom Eiffelturm bis zum Vesuv, der hier tatsächlich ausbricht.",
 t:"Hat eine Winterpause, aktuell bis 5. März 2027. Gut mit Atomium und Design Museum zu verbinden. Metro Heysel.",
 l:`In anderthalb Stunden durch ganz Europa, und das zu Fuß: Seit 1989 stehen hier Nachbauen aus rund 80 Städten, alle fünfundzwanzigmal kleiner als in Wirklichkeit. Der Eiffelturm ragt trotzdem weit über dich hinaus.

Die Modelle sind erstaunlich genau. An der Kathedrale von Santiago de Compostela wurde mehr als 24.000 Stunden gearbeitet. Der Schiefe Turm von Pisa ist sogar aus echtem Marmor. Auch den Grand-Place kannst du hier noch einmal in klein bestaunen und mit dem Original vergleichen.

Vieles bewegt sich: Gondeln fahren durch Venedig, die Berliner Mauer fällt, und der Vesuv bricht aus.

Schon seit Jahren soll das Gelände am Atomium neu bebaut werden. Mehrfach wurde das Ende des Parks angekündigt, und jedes Mal ging es doch weiter. Seit 2021 ist vereinbart, dass Mini-Europe bleiben darf, bis das neue Viertel wirklich gebaut wird.`},
{id:56, q:"Design Museum Brussels", n:"Design Museum Brussels", c:"museum", lat:50.89766, lon:4.34131, m:60, r:1, rain:1,
 wp:["en:Design Museum Brussels"], o:[["Design Museum: Öffnungszeiten","https://designmuseum.brussels/en/?p=7952"]],
 s:"Knallbunte Stühle, Lampen und Möbel aus Plastik von den 1960er Jahren bis heute, dazu belgisches Design. Nur wenige Schritte vom Atomium.",
 t:"Täglich 11 bis 19 Uhr, 11 €. Vom 18. bis 22. Januar 2027 geschlossen. Am ersten Sonntag im Monat ist die Dauerausstellung frei.",
 l:`Die Geschichte dieses Museums beginnt mit Sperrmüll. 1987 fand Philippe Decelle einen weggeworfenen Stuhl aus Plastik. Andere wären vorbeigegangen. Er erkannte ein Stück des italienischen Designers Joe Colombo, nahm es mit und fing an zu sammeln.

Aus dem einen Stuhl wurden mehr als tausend Objekte. Jahrelang füllten sie drei Stockwerke seines Hauses in der Innenstadt. 2015 kaufte das Atomium die Sammlung und gab ihr hier einen großen Raum.

Plastik war in den 1960er Jahren ein Versprechen: billig, leicht, in jeder Farbe und jeder Form. Du siehst runde Sessel, in denen man fast verschwindet, und geschwungene Stühle, etwa von Verner Panton und Eero Aarnio. Heute sehen wir das Material mit anderen Augen. Genau das macht den Rundgang spannend.

Seit 2020 zeigt ein eigener Bereich, was belgische Gestalter entworfen haben.`},
{id:57, q:"Villa Empain Brussels", n:"Villa Empain", c:"kolonial", lat:50.80748, lon:4.38420, m:60, r:2, g:1, rain:1,
 wp:["en:Villa Empain"], o:[["Boghossian-Stiftung: Villa Empain","https://villaempain.com/en/contact/"]],
 s:"Eine Art-déco-Villa aus Granit, Marmor und Bronze mit Schwimmbecken im Garten, einst Botschaft und Fernsehstudio, heute Kunstzentrum der Boghossian-Stiftung.",
 t:"Dienstag bis Sonntag 11 bis 18 Uhr. Liegt am Rand des Bois de la Cambre, am besten mit Tram oder Bus.",
 l:`## Ein Haus für einen jungen Baron
Louis Empain war der Sohn eines sehr reichen belgischen Industriellen, als er ab 1930 diese Villa bauen ließ. Der Architekt Michel Polak entwarf sie im Stil des Art déco: strenge Linien, polierter Granit, Marmor und Bronze. Doch der Baron wohnte fast nie hier, er lebte lieber in Kanada. 1937 schenkte er das Haus dem belgischen Staat, der ein Museum daraus machen sollte.

## Ein wechselvolles Leben
Es kam anders. Im Krieg beschlagnahmten deutsche Truppen die Villa. Danach zog die Botschaft der Sowjetunion ein. Später gehörte sie einem Tabakunternehmer, und von 1980 bis 1993 saß hier der Fernsehsender RTL. Dann stand sie leer. Bei illegalen Partys wurde der Marmor mit Graffiti besprüht, und manches Stück der Einrichtung verschwand.

## Gerettet
2007 kaufte die Stiftung der Familie Boghossian das Haus und ließ es sorgfältig restaurieren. Dafür gab es einen europäischen Denkmalpreis. Heute zeigt sie hier Ausstellungen, die Ost und West ins Gespräch bringen. Schau auch hinten hinaus zum großen Schwimmbecken.`},
{id:58, q:"Musée Van Buuren Bruxelles", n:"Museum und Gärten van Buuren", c:"museum", lat:50.81005, lon:4.35381, m:75, r:2, g:1,
 wp:["en:Museum van Buuren"], o:[["Museum van Buuren: Besuch","https://www.museumvanbuuren.be/en/visit"]],
 s:"Das vollständig erhaltene Art-déco-Haus eines Bankiers, voller Kunst, mit einem verwunschenen Garten samt Labyrinth. Einer der schönsten ruhigen Orte der Stadt.",
 t:"Vorher reservieren. Dienstags geschlossen, sonst meist erst nachmittags offen, sonntags ab 10 Uhr. 18 €, nur Kartenzahlung. Liegt im Stadtteil Uccle, am besten mit Tram oder Taxi.",
 l:`## Zu Gast bei den van Buurens
Klingeln, eintreten, staunen: Dieses Haus fühlt sich an, als wären die Besitzer nur kurz spazieren. Der Bankier David van Buuren kam aus den Niederlanden. Mit seiner Frau Alice ließ er die Villa zwischen 1924 und 1928 bauen. Außen ist sie im Stil der Amsterdamer Schule gebaut, innen reines Art déco.

Nichts ist hier Zufall. Teppiche, Möbel und Lampen wurden für genau diese Räume entworfen. Der Leuchter in der Eingangshalle wiegt 500 Kilo. Zu den Gästen gehörten der Maler René Magritte, der Komponist Erik Satie und der spätere israelische Staatsgründer David Ben-Gurion.

## Die Bilder
An den Wänden hängen Werke von James Ensor, Vincent van Gogh und Pieter Bruegel dem Älteren. Am stärksten vertreten ist Gustave van de Woestijne, den David van Buuren förderte. 2013 brachen Diebe ein und stahlen mehrere Gemälde.

## Im Garten
Geh unbedingt hinaus. Ein Labyrinth aus Hecken erzählt in sieben Skulpturen vom Hohelied der Liebe aus der Bibel. Auch der Garten der Herzen gehört dazu, den der Gartenarchitekt René Pechère 1970 entwarf.`},
{id:59, q:"Hôtel Solvay Bruxelles", n:"Hôtel Solvay", c:"kolonial", lat:50.82632, lon:4.36528, m:60, r:2, rain:1,
 wp:["en:Hôtel Solvay"], o:[["visit.brussels: Art-Nouveau-Pass","https://www.visit.brussels/en/visitors/what-to-do/art-nouveau-pass"],["Nomado: Hôtel Solvay besuchen","https://www.nomadotravel.app/en/attractions/hotel-solvay"]],
 s:"Victor Hortas prachtvollstes Stadthaus, bis zur Türklingel vom Meister selbst entworfen. UNESCO-Welterbe und erst seit 2021 für Besucher offen.",
 t:"Nur an wenigen Tagen und mit vorher gebuchter Zeit, meist donnerstags und samstags. Kinder unter 10 dürfen nicht mit auf die Führung. Die Fassade siehst du jederzeit.",
 l:`## Vor dem Haus
Geld spielte hier keine Rolle. Armand Solvay, der Sohn des Chemie-Industriellen Ernest Solvay, gab dem jungen Architekten Victor Horta freie Hand. Von 1895 bis 1900 entstand dieses Haus an der vornehmen Avenue Louise. Die Fassade scheint sich zu bewegen: Stein wölbt sich, Eisen wächst wie eine Pflanze an den Balkonen empor. Bis 2024 wurde sie gründlich restauriert.

## Drinnen
Horta entwarf alles selbst: Möbel, Teppiche, Lampen, das Geschirr und sogar die Türklingel. Er verwendete Marmor, Onyx, Bronze und tropische Hölzer. Das Licht fällt von oben in das große Treppenhaus. An dessen Ausmalung arbeitete der Maler Théo van Rysselberghe mit, der sein Bild aus lauter kleinen Farbpunkten zusammensetzte.

## Die Rettung
In den 1950er Jahren, als viele Häuser dieser Art abgerissen wurden, kaufte die Familie Wittamer das Gebäude. Sie pflegte es und bewahrte fast die ganze Einrichtung. Seit 2000 gehört es mit drei weiteren Häusern von Horta zum Welterbe der UNESCO. Im Januar 2021 öffnete es zum ersten Mal regelmäßig seine Türen.`}
  ]
};
// Quellen je Ort: Wikipedia-Artikel aus wp plus weitere Quellen aus o
BX.pois.forEach(p => {
  p.src = [...(p.wp||[]).map(w => { const i = w.indexOf(":"), lang = w.slice(0, i), t = w.slice(i+1); return ["Wikipedia: " + t, "https://" + lang + ".wikipedia.org/wiki/" + encodeURIComponent(t.replace(/ /g, "_"))]; }), ...(p.o||[])];
  p.chk = p.id >= 51 ? "2027-01" : "2026-12"; delete p.o;
});

/* ---------- Brüssel: Stadt-Infos, Viertel, Essen, Termine, Skyline, Anmeldung ---------- */
BX.about = [
{k:"blick", i:"🧭", t:"Auf einen Blick", x:`Brüssel ist die Hauptstadt von Belgien und Sitz der wichtigsten Einrichtungen der Europäischen Union. In der Region Brüssel leben rund 1,25 Millionen Menschen, verteilt auf 19 Gemeinden. Eine davon heißt selbst Stadt Brüssel, andere sind Ixelles, Saint-Gilles oder Schaerbeek. Du merkst beim Spazieren kaum, wo die eine aufhört und die nächste beginnt.

Das alte Zentrum hat von oben die Form eines Fünfecks. Die Stadt teilt sich in zwei Ebenen. Unten, im früheren Tal der Senne, liegen die Grand-Place, die Gassen und die Bierlokale. Oben auf dem Hügel stehen Königspalast, Kunstmuseen und Gerichte. Dazwischen führen Treppen und der Garten am Mont des Arts hinauf.

Brüssel ist keine Stadt, die sich herausputzt. Prachtbauten stehen neben Baulücken, und hinter manchem unscheinbaren Eck wartet eine Jugendstilfassade oder ein Comicbild. Gerade das macht das Entdecken so spannend.`},
{k:"geschichte", i:"📜", t:"Geschichte", x:`Als Gründung gilt das Jahr 979. Damals soll Herzog Karl von Niederlothringen auf einer Insel in der sumpfigen Senne eine Burg gebaut haben. Der Ort lag günstig am Handelsweg zwischen Köln und Flandern und wurde durch Tuch und Wandteppiche reich.

Im 15. Jahrhundert machten die Herzöge von Burgund Brüssel zu ihrer Residenz, danach kamen die Habsburger. Kaiser Karl der Fünfte regierte von hier ein Weltreich. Sein Sohn Philipp ließ Aufstände blutig niederschlagen, 1568 fielen auf der Grand-Place die Köpfe der Grafen Egmont und Hoorn. 1695 beschossen französische Truppen die Stadt und zerstörten rund 4.000 Häuser.

1830 begann in der Oper der Aufstand gegen die Niederlande, und Belgien wurde ein eigenes Königreich. König Leopold der Zweite baute Brüssel prächtig aus. Ein großer Teil des Geldes kam aus dem Kongo, wo die Menschen brutal ausgebeutet wurden.

Mit der Weltausstellung 1958 kam das Atomium, und im selben Jahr nahmen die ersten europäischen Behörden hier ihre Arbeit auf. Seitdem ist Brüssel Stück für Stück zur Hauptstadt Europas geworden.`},
{k:"menschen", i:"🗣️", t:"Menschen und Sprachen", x:`Brüssel hat zwei Amtssprachen, Französisch und Niederländisch. Darum stehen alle Straßennamen doppelt auf den Schildern: Rue Neuve und Nieuwstraat sind dieselbe Straße. Im Alltag hörst du meistens Französisch, und mit Englisch kommst du fast überall durch.

Rundherum liegt das niederländischsprachige Flandern, im Süden das französischsprachige Wallonien. Die beiden Landesteile streiten gern, und Brüssel liegt genau dazwischen.

Mehr als ein Drittel der Einwohner hat keinen belgischen Pass. Viele kommen aus Frankreich, Rumänien, Italien oder Marokko, dazu die Beamten, Dolmetscher und Lobbyisten aus der ganzen EU. In Matongé riecht es nach Küche aus dem Kongo, am Parvis de Saint-Gilles nach portugiesischem Gebäck.

Die Brüsseler nehmen das alles mit Humor. Ihr Wort dafür ist Zwanze, eine freche, selbstironische Art zu scherzen. Eine Stadt, deren Wahrzeichen ein pinkelnder kleiner Junge ist, nimmt sich eben nicht zu ernst.`},
{k:"feste", i:"🎉", t:"Feste und Bräuche", x:`Das größte historische Fest ist der Ommegang. An zwei Abenden um den ersten Juli zieht ein Festzug mit Fahnenschwingern, Reitern und Hofdamen auf die Grand-Place. Er erinnert an den Empfang, den die Stadt 1549 Kaiser Karl dem Fünften bereitete.

Am 21. Juli ist Nationalfeiertag, mit Parade vor dem Königspalast und Feuerwerk. Am 9. August pflanzen die Brüsseler den Meyboom, einen Baum, der jedes Jahr bis fünf Uhr nachmittags stehen muss. Das machen sie schon seit dem Mittelalter.

Alle zwei Jahre im August liegt auf der Grand-Place ein Teppich aus Hunderttausenden Blumen. Das nächste Mal ist das 2028 der Fall. Im Februar leuchten beim Lichterfest Bright Brussels Kunstwerke in der ganzen Stadt.

Im Advent wird es im Zentrum gemütlich. Bei den Plaisirs d'Hiver stehen Holzbuden rund um Börse und Sainte-Catherine, und auf der Grand-Place gibt es eine Show aus Licht und Musik.`},
{k:"bauen", i:"🏛️", t:"Häuser und Jugendstil", x:`Brüssel ist neben Paris, Wien und Barcelona eine der großen Städte des Jugendstils, der hier Art nouveau heißt. 1893 baute Victor Horta das Hôtel Tassel. Er zeigte Eisen und Glas offen, ließ Licht in dunkle Häuser und formte Geländer, Lampen und Böden wie Pflanzen. Vier seiner Stadthäuser gehören zum UNESCO-Welterbe.

Viele Bürger wollten danach auch so ein Haus. Die schönsten Straßen findest du in Ixelles und Saint-Gilles und rund um den Square Ambiorix. Achte auf Sgraffiti, in den Putz gekratzte Bilder, die oft unter dem Dach sitzen.

In den 1920er und 1930er Jahren folgte das Art déco, etwa am Radiohaus an der Place Flagey und bei der Basilika von Koekelberg.

Nicht alles blieb erhalten. In den 1960er Jahren riss man ganze Viertel und sogar Meisterwerke von Horta ab und baute Bürotürme. Das ging so weit, dass Stadtplaner in aller Welt von „Brüsselisierung“ sprechen, wenn eine Stadt sich selbst zerstört. Heute schützt Brüssel sein Erbe viel besser.`},
{k:"essen", i:"🍟", t:"Essen und Trinken", x:`Fritten sind hier eine ernste Sache. Sie werden zweimal gebacken, traditionell in Rinderfett, und kommen mit einer von vielen Soßen in die Tüte. Wer kein Fleisch isst, fragt besser nach dem Fett.

Bei den Waffeln gibt es zwei Sorten. Die Brüsseler Waffel ist rechteckig, leicht und knusprig, die Lütticher rund, dichter und voller Zuckerperlen. Kenner essen sie pur oder nur mit etwas Puderzucker.

Typische Gerichte sind Moules-frites, also Muscheln mit Fritten, Carbonnade, ein Rindsgulasch in Bier, Stoemp aus Kartoffeln und Gemüse, Waterzooi mit Huhn oder Fisch und Kroketten aus Nordseegarnelen. Muscheln schmecken am besten in den Monaten von Spätsommer bis Frühjahr.

Beim Bier lohnt es sich, Lambic und Gueuze zu probieren. Sie gären mit wilden Hefen und schmecken säuerlich. Viele andere belgische Biere sind stark, mit acht Prozent und mehr, also lieber langsam trinken.

Und dann die Pralinen. 1912 wurden sie in Brüssel erfunden. Kauf sie einzeln beim Chocolatier, so kannst du viel mehr Sorten kosten.`},
{k:"praktisch", i:"🧳", t:"Praktische Tipps", x:`Das Zentrum lässt sich gut zu Fuß erkunden, aber es geht bergauf und bergab, und das Pflaster ist holprig. Bequeme Schuhe sind wichtig. Für weitere Wege nimmst du Metro, Tram oder Bus. Bezahlen kannst du direkt am Eingang mit der Bankkarte oder dem Handy.

Pack eine Regenjacke ein. Es regnet nicht viel auf einmal, aber oft, im Winter an mehr als der Hälfte der Tage. Bei schlechtem Wetter helfen die überdachten Galerien, die Museen und die Kneipen.

Viele Museen haben montags geschlossen. Am ersten Mittwoch im Monat sind einige ab 13 Uhr kostenlos, zum Beispiel die Königlichen Museen der Schönen Künste.

Achte im Gedränge auf Taschen und Handy, vor allem rund um den Südbahnhof, in der Metro und bei der Grand-Place. Rund um den Südbahnhof solltest du dich nachts nicht länger aufhalten.

Lokale mit Fotos auf der Karte und Kellnern, die dich hereinwinken, lässt du am besten links liegen. Ein paar Straßen weiter isst du besser und billiger.`}
];

// Viertel für die Stadtteil-Übersicht (Format siehe quelle/viertel.js). Flächen vereinfacht, von Claude gezeichnet.
BX.areas = [
{k:"zentrum", n:"Grand-Place & Altstadt", c:"#D99A12", s:"Grand-Place, Manneken Pis, Galerien, Börse, Comicmuseum", tags:["Erster Tag","Alles zu Fuß"], top:[1,4,5,12,11],
 poly:[[50.8530,4.3515],[50.8540,4.3580],[50.8520,4.3630],[50.8480,4.3622],[50.8455,4.3580],[50.8447,4.3553],[50.8425,4.3510],[50.8418,4.3450],[50.8455,4.3465],[50.8480,4.3490],[50.8500,4.3500]],
 x:`Hier schlägt das alte Herz der Stadt. Die Grand-Place mit ihren goldenen Zunfthäusern ist der schönste Platz Belgiens, und von dort gehen Gassen mit Namen wie Butterstraße und Käsemarkt ab.

Das Manneken Pis, die Galeries Royales, die Börse und die ersten Comicbilder liegen nur wenige Minuten auseinander. Etwas weiter oben stehen die Kathedrale und das Comicmuseum.

Tagsüber ist es oft voll. Früh am Morgen und spät am Abend gehört dir der Platz fast allein. Zum Essen gehst du besser ein paar Straßen weiter, denn direkt am Platz zahlst du die Aussicht mit.`},
{k:"catherine", n:"Sainte-Catherine, Saint-Géry & Kanal", c:"#2E8FA8", s:"Fischlokale, Dansaert-Viertel, Beginenkirche, KANAL", tags:["Abends","Essen","Szene"], top:[30,27,28,29,44],
 poly:[[50.8500,4.3500],[50.8480,4.3490],[50.8455,4.3465],[50.8450,4.3420],[50.8500,4.3390],[50.8580,4.3440],[50.8660,4.3420],[50.8680,4.3500],[50.8600,4.3520],[50.8560,4.3515],[50.8530,4.3515]],
 x:`Wo früher Schiffe im Hafen lagen, sitzen heute Leute vor Austern und Weißwein. Rund um Sainte-Catherine und die langen Wasserbecken gibt es viele gute Restaurants, vor allem in der Rue de Flandre.

Die Rue Antoine Dansaert ist die Straße der belgischen Mode. Gleich daneben, an der Place Saint-Géry, wird es abends laut und lustig. Hier soll Brüssel vor über tausend Jahren entstanden sein.

Weiter nördlich erreichst du den Kanal. In der alten Citroën-Werkstatt hat Ende November 2026 das große Kunstmuseum KANAL eröffnet, und bei Tour und Taxis isst du unter den Dächern eines Güterbahnhofs.`},
{k:"royal", n:"Königsviertel & Sablon", c:"#B24A3A", s:"Museen, Mont des Arts, Königspalast, Chocolatiers am Sablon", tags:["Museen","Elegant"], top:[14,18,17,22,16], ids:[31,54],
 poly:[[50.8455,4.3580],[50.8480,4.3622],[50.8520,4.3630],[50.8552,4.3640],[50.8552,4.3685],[50.8500,4.3690],[50.8420,4.3690],[50.8380,4.3610],[50.8385,4.3560],[50.8412,4.3530],[50.8425,4.3510],[50.8447,4.3553]],
 x:`Oben auf dem Hügel wohnten die Mächtigen. Heute findest du hier den Königspalast, den schnurgeraden Park und die besten Museen der Stadt: Magritte, Bruegel und die Musikinstrumente im schwarzen Jugendstilhaus Old England.

Unter der Place Royale kannst du durch die Keller eines abgebrannten Palasts gehen. Vom Mont des Arts schaust du über die ganze Unterstadt.

Danach ist der Sablon genau richtig. An dem eleganten Platz sitzen berühmte Chocolatiers, am Wochenende gibt es einen Antiquitätenmarkt, und gegenüber liegt ein kleiner Garten mit den Figuren der alten Handwerke.`},
{k:"marollen", n:"Marollen", c:"#8A5AC8", s:"Flohmarkt, Vintage-Läden, Justizpalast, Kapellenkirche", tags:["Flohmarkt","Urig"], top:[24,23,25,26],
 poly:[[50.8425,4.3510],[50.8412,4.3530],[50.8385,4.3560],[50.8355,4.3535],[50.8325,4.3465],[50.8332,4.3435],[50.8375,4.3400],[50.8418,4.3450]],
 x:`Die Marollen sind das alte Viertel der kleinen Leute. Auf der Place du Jeu de Balle ist jeden Tag Flohmarkt, und in der Rue Haute und der Rue Blaes findest du Möbel, Lampen und Kleider aus zweiter Hand.

Über dem Viertel thront der riesige Justizpalast. Für ihn mussten viele Bewohner ihre Häuser verlassen, das hat man hier nie vergessen. Ein gläserner Aufzug bringt dich kostenlos hinauf zur Aussichtsterrasse.

Am besten kommst du am Vormittag, wenn der Markt läuft. Danach trinkst du einen Kaffee am Platz und hörst mit etwas Glück noch ein paar Worte im alten Brüsseler Dialekt.`},
{k:"eu", n:"Europaviertel & Jubelpark", c:"#5B8DD6", s:"EU-Parlament, Museen, Triumphbogen, Jugendstil am Square Ambiorix", tags:["EU","Museen","Parks"], top:[32,34,35,33,36], ids:[51,52,53],
 poly:[[50.8500,4.3690],[50.8500,4.3900],[50.8480,4.4020],[50.8350,4.4020],[50.8340,4.3850],[50.8345,4.3720],[50.8375,4.3690],[50.8420,4.3690]],
 x:`Glas, Beton und viele Menschen mit Ausweis um den Hals: Hier wird Europa gemacht. Das Viertel wirkt am Wochenende etwas leer, hat aber mehr zu bieten, als man denkt.

Das Haus der Europäischen Geschichte und das Parlamentarium kosten keinen Eintritt. Nebenan stehen im Museum der Naturwissenschaften die berühmten Iguanodons. Im Jubelpark erhebt sich ein gewaltiger Triumphbogen mit drei weiteren Museen.

Zwischendurch lohnt der Weg zum Square Ambiorix mit seinen Teichen und der verspielten Maison Saint-Cyr. Und an der Place Jourdan stehen die Leute Schlange für die Fritten von Maison Antoine.`},
{k:"ixelles", n:"Ixelles & Châtelain", c:"#4FA36B", s:"Teiche, Place Flagey, Abtei La Cambre, Matongé, Jugendstil", tags:["Cafés","Jugendstil","Grün"], top:[38,39,40,48], ids:[57,59],
 poly:[[50.8380,4.3610],[50.8420,4.3690],[50.8375,4.3690],[50.8345,4.3720],[50.8340,4.3850],[50.8250,4.3850],[50.8140,4.3780],[50.8160,4.3650],[50.8260,4.3590],[50.8330,4.3565]],
 x:`Ixelles ist das Brüssel zum Wohnen und Ausgehen. An der Place Flagey steht das Radiohaus, das wie ein Schiff aussieht, dahinter ziehen sich zwei Teiche bis zu den stillen Gärten der Abtei La Cambre.

Rund um die Place du Châtelain reihen sich Cafés, Weinbars und kleine Läden. In den Seitenstraßen der Avenue Louise stehen einige der schönsten Jugendstilhäuser, darunter das Hôtel Tassel von Victor Horta.

Im Norden, an der Porte de Namur, liegt Matongé, das kongolesische Viertel mit Friseuren, Stoffläden und afrikanischer Küche.`},
{k:"gilles", n:"Saint-Gilles", c:"#C2527A", s:"Horta-Museum, Maison Hannon, Parvis, Brauerei Cantillon", tags:["Jugendstil","Szene","Bier"], top:[37,41,50,42], ids:[42],
 poly:[[50.8332,4.3435],[50.8325,4.3465],[50.8355,4.3535],[50.8330,4.3565],[50.8260,4.3590],[50.8180,4.3635],[50.8190,4.3480],[50.8240,4.3400],[50.8330,4.3350]],
 x:`Saint-Gilles ist bunt, jung und ein bisschen rau. Auf dem Parvis ist vormittags Markt, und am Abend sitzen Künstler, Studenten und Familien auf den Terrassen.

Weiter oben am Hang wird es vornehmer. Dort steht das Wohnhaus von Victor Horta mit seinem goldenen Treppenhaus, nicht weit davon die Maison Hannon. Fast jede Straße hat hier eine schöne Fassade.

Unten Richtung Südbahnhof, schon in der Gemeinde Anderlecht, braut die Familie von Cantillon ihr saures Lambic wie vor hundert Jahren. Rund um den Bahnhof solltest du abends gut auf deine Sachen achten.`},
{k:"nord", n:"Laeken, Atomium & der Norden", c:"#7C8B2F", far:1, s:"Atomium, Mini-Europe, Gewächshäuser, Basilika, Train World", tags:["Halber Tag","Mit der Metro"], top:[43,45,46,47], ids:[55,56],
 poly:[[50.8680,4.3500],[50.8660,4.3420],[50.8580,4.3300],[50.8600,4.3050],[50.8800,4.3050],[50.9050,4.3250],[50.9050,4.3600],[50.8900,4.3950],[50.8740,4.3950],[50.8720,4.3650]],
 x:`Für den Norden brauchst du Metro, Tram oder Zug, denn die Ziele liegen weit auseinander. Das bekannteste ist das Atomium auf dem Gelände der Weltausstellung von 1958. Direkt daneben zeigt Mini-Europe die Bauwerke des Kontinents im Kleinformat.

In Laeken wohnt die Königsfamilie. Ihre Gewächshäuser öffnen nur im Frühling für etwa drei Wochen, dann aber lohnt sich der Weg sehr.

Im Westen steht die riesige Basilika von Koekelberg mit einer Aussichtsplattform, im Osten das Eisenbahnmuseum Train World. Such dir ein oder zwei Ziele aus, dann bleibt der Tag entspannt.`}
];

// Essen & Trinken: Bar-Viertel und kuratierte Tipps (ohne Führer-Abzeichen; Führer-Lokale stehen in bx-3-fuehrer.js)
BX.food = [
  {chk:"12/2026", n:"Bars rund um Saint-Géry", area:1, lat:50.84780, lon:4.34720, kinds:["bar"], s:"Dicht an dicht liegen hier Bars und Terrassen, vor allem am Wochenende laut und voll. Der beste Ort, wenn du mitten im Trubel sein willst."},
  {chk:"12/2026", n:"Sainte-Catherine & Rue de Flandre", area:1, lat:50.85180, lon:4.34600, kinds:["bar","lokal"], s:"Weinbars, Austern und einige der besten Restaurants der Stadt. Entspannter als Saint-Géry und nur fünf Minuten weiter."},
  {chk:"12/2026", n:"Bars am Parvis de Saint-Gilles", area:1, lat:50.83000, lon:4.34530, kinds:["bar"], s:"Alte Brasserien und junge Weinbars rund um einen Platz, an dem kaum Touristen sitzen. In den Seitenstraßen findest du Naturwein und Craft-Bier."},
  {chk:"12/2026", n:"Flagey & Châtelain am Abend", area:1, lat:50.82620, lon:4.36600, kinds:["bar"], s:"Hier geht Ixelles aus: große Café-Terrassen an der Place Flagey, schicke Weinbars rund um die Place du Châtelain. Mittwochs ist dort zusätzlich Abendmarkt."},
  {chk:"12/2026", n:"Maison Antoine", lat:50.83681, lon:4.38148, kinds:["street","snack"], s:"Die berühmteste Frittenbude der Stadt an der Place Jourdan im Europaviertel. Die Tüte darfst du in mehrere Cafés am Platz mitnehmen."},
  {chk:"12/2026", n:"Frit'Flagey", lat:50.82835, lon:4.37242, kinds:["street","snack"], s:"Kleine Bude am Platz mit langen Schlangen, knusprigen Fritten und großer Soßenauswahl. Danach ans Wasser setzen."},
  {chk:"12/2026", n:"Fritland", lat:50.84741, lon:4.35063, kinds:["street","snack"], s:"Fritten direkt neben der Börse, bis spät in die Nacht. Probier Mitraillette, ein Baguette mit Fleisch, Fritten und Soße."},
  {chk:"12/2026", n:"Mer du Nord (Noordzee)", lat:50.85025, lon:4.34764, kinds:["street","snack"], s:"Fischhändler mit Stehtischen an der Place Sainte-Catherine. Fischsuppe, Garnelenkroketten und ein Glas Weißwein, alles draußen und ohne Reservierung."},
  {chk:"12/2026", n:"Maison Dandoy", lat:50.84741, lon:4.35157, kinds:["cafe","sweet"], s:"Brüsseler Keksbäcker seit 1829. Bekannt für Speculoos in Holzformen, im Teesalon gibt es Waffeln."},
  {chk:"12/2026", n:"Mokafé", lat:50.84804, lon:4.35531, kinds:["cafe","sweet"], s:"Klassisches Café unter dem Glasdach der Galerie du Roi. Gut für Waffel und Kaffee, auch wenn es draußen regnet."},
  {chk:"12/2026", n:"Gaston", lat:50.85330, lon:4.34656, kinds:["sweet"], s:"Handgemachtes Eis an den Wasserbecken von Sainte-Catherine, dazu Waffeln mit frischem Obst."},
  {chk:"12/2026", n:"Pierre Marcolini", lat:50.84133, lon:4.35369, kinds:["sweet"], s:"Berühmter Chocolatier am Sablon, der seine Schokolade selbst aus der Bohne herstellt. Schick, teuer und sehr gut."},
  {chk:"12/2026", n:"Wittamer", lat:50.84123, lon:4.35503, kinds:["cafe","sweet"], s:"Hoflieferant am Grand Sablon, Konditorei und Pralinen. Hier lohnt es sich, ein Stück Torte zu essen."},
  {chk:"12/2026", n:"Laurent Gerbaud", lat:50.84386, lon:4.35846, kinds:["cafe","sweet"], s:"Chocolatier gegenüber vom Kunstzentrum Bozar, mit wenig Zucker und viel Frucht. Im kleinen Café gibt es heiße Schokolade. 2026 unter den zehn besten der Stadt."},
  {chk:"12/2026", n:"À la Mort Subite", lat:50.84862, lon:4.35627, kinds:["bar"], s:"Café mit Spiegeln, Holzbänken und Gueuze, fast unverändert seit den 1920er Jahren. Der Name heißt Plötzlicher Tod und kommt von einem Würfelspiel."},
  {chk:"12/2026", n:"Le Cirio", lat:50.84831, lon:4.35072, kinds:["bar","cafe"], s:"Prächtiges Café von 1886 neben der Börse. Typisch ist der Half en Half, halb Weißwein, halb Schaumwein."},
  {chk:"12/2026", n:"Poechenellekelder", lat:50.84478, lon:4.35002, kinds:["bar"], s:"Urige Bierkneipe direkt gegenüber dem Manneken Pis, vollgehängt mit Puppen. Trotz der Lage beliebt bei Bierkennern."},
  {chk:"12/2026", n:"Moeder Lambic Fontainas", lat:50.84510, lon:4.34697, kinds:["bar"], s:"Moderne Bierbar mit vielen Zapfhähnen, stark bei Lambic und kleinen Brauereien. Das Personal berät gern."},
  {chk:"12/2026", n:"La Fleur en Papier Doré", lat:50.84283, lon:4.35078, kinds:["bar","lokal"], s:"Altes Künstlerlokal, in dem Magritte und die Surrealisten saßen. Die Wände sind voller Bilder und Sprüche."},
  {chk:"12/2026", n:"Delirium Café", lat:50.84845, lon:4.35383, kinds:["bar"], s:"Bierkeller mit mehr als 2.000 Sorten, Rekord im Guinness-Buch. Laut und touristisch, aber die Karte ist einmalig."},
  {chk:"12/2026", n:"Mazette", lat:50.83643, lon:4.34591, kinds:["bar","lokal"], s:"Genossenschaft am Flohmarkt in den Marollen, die ihr Bier selbst braut und Brot backt."},
  {chk:"12/2026", n:"Café Belga", lat:50.82717, lon:4.37276, kinds:["cafe","bar"], s:"Großes Café im Radiohaus an der Place Flagey, mit Terrasse zum Teich. Morgens Kaffee, abends Bier und Musik."},
  {chk:"12/2026", n:"Brasserie Verschueren", lat:50.83021, lon:4.34427, kinds:["bar","cafe"], s:"Art-déco-Brasserie am Parvis de Saint-Gilles, Treffpunkt des ganzen Viertels."},
  {chk:"12/2026", n:"Fin de Siècle", lat:50.84889, lon:4.34711, kinds:["lokal"], s:"Belgische Hausmannskost in großen Portionen: Carbonnade, Stoemp, Kaninchen in Kirschbier. Ohne Reservierung, darum früh kommen."},
  {chk:"12/2026", n:"Nüetnigenough", lat:50.84584, lon:4.34983, kinds:["lokal","bar"], s:"Kleine Brasserie nahe dem Manneken Pis mit Brüsseler Klassikern und rund 50 Bieren. Der Name heißt Nie genug."},
  {chk:"12/2026", n:"In 't Spinnekopke", lat:50.84838, lon:4.34355, kinds:["lokal"], s:"Gasthaus in einem Haus aus dem 18. Jahrhundert, das viel mit Lambic und Kriek kocht."}
];

BX.events = [
  {n:"Plaisirs d'Hiver (Weihnachtsmarkt)", pid:27, w:{from:"2026-11-27", to:"2026-12-23"}, t:"12:00-22:00", s:"Holzbuden rund um Börse, Grand-Place und Sainte-Catherine, abends Licht und Musik auf der Grand-Place.", ok:true},
  {n:"Plaisirs d'Hiver (Weihnachtsmarkt)", pid:27, w:{from:"2026-12-25", to:"2026-12-30"}, t:"12:00-22:00", s:"Der Markt bleibt nach Weihnachten offen, abends Licht und Musik auf der Grand-Place.", ok:true},
  {n:"Plaisirs d'Hiver (Weihnachtsmarkt)", pid:27, w:{from:"2026-12-31", to:"2026-12-31"}, t:"12:00-18:00", s:"An Silvester schließt der Markt voraussichtlich schon um 18 Uhr.", ok:false},
  {n:"Plaisirs d'Hiver (letzte Tage)", pid:27, w:{from:"2027-01-01", to:"2027-01-03"}, t:"12:00-22:00", s:"Letzte Tage des Weihnachtsmarkts. Am 3. Januar endet er voraussichtlich schon um 18 Uhr.", ok:false},
  {n:"BRAFA Kunstmesse", pid:43, w:{from:"2027-01-24", to:"2027-01-31"}, t:"", s:"Große Messe für Kunst und Antiquitäten auf dem Messegelände Brussels Expo beim Atomium.", ok:false},
  {n:"Bright Brussels Lichterfest", pid:14, w:{from:"2027-02-11", to:"2027-02-14"}, t:"", s:"Lichtkunst im Zentrum und rund um den Jubelpark, kostenlos. Genaue Zeiten auf visit.brussels.", ok:true},
  {n:"Ommegang", pid:1, w:{from:"2027-06-30", to:"2027-06-30"}, t:"21:00", s:"Historischer Festzug mit Vorstellung auf der Grand-Place. Der Umzug durch die Straßen ist kostenlos, Tribünenplätze mit Ticket.", ok:true},
  {n:"Ommegang", pid:1, w:{from:"2027-07-02", to:"2027-07-02"}, t:"21:00", s:"Zweiter Abend des historischen Festzugs auf der Grand-Place.", ok:true},
  {n:"Belgischer Nationalfeiertag", pid:19, w:{from:"2027-07-21", to:"2027-07-21"}, t:"", s:"Parade vor dem Königspalast, Fest im Park und abends Feuerwerk.", ok:true},
  {n:"Meyboom", pid:1, w:{from:"2027-08-09", to:"2027-08-09"}, t:"", s:"Die Brüsseler tragen mit Musik und Riesenfiguren einen Baum durch die Stadt und pflanzen ihn bis 17 Uhr.", ok:true}
];

// Linien-Skyline: Atomium, Zunfthausgiebel, Rathaus mit Turm und Erzengel, Kathedrale mit zwei Türmen, Triumphbogen, Kuppel des Justizpalasts
SKY.bx = { name:"Brüssel", c:["#F2C14E","#E98A6B","#8FC7E8"], d:
  "M0 150 L0 112 L14 112 M86 112 L92 112 " +
  "L92 86 L96 86 L96 80 Q104 66 112 80 L112 86 L116 86 L116 78 L120 78 L120 72 L124 72 L124 66 L132 66 L132 72 L136 72 L136 78 L140 78 L140 86 L144 86 L144 112 " +
  "L148 112 L148 84 L152 78 L178 78 L178 56 L181 56 L181 44 L183 44 L187 24 L191 44 L193 44 L193 56 L196 56 L196 78 L216 78 L220 84 L220 112 " +
  "L226 112 L226 62 L238 62 L238 82 L244 74 L250 82 L250 62 L262 62 L262 112 " +
  "L268 112 L268 84 L322 84 L322 112 " +
  "L328 112 L328 92 L342 92 L342 80 L354 80 L354 70 Q364 52 374 70 L374 80 L386 80 L386 92 L400 92 L400 150",
  x:"M50 32 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M50 66 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 M50 100 m-7 0 a7 7 0 1 0 14 0 a7 7 0 1 0 -14 0 " +
    "M24 50 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M76 50 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M24 84 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 M76 84 m-6 0 a6 6 0 1 0 12 0 a6 6 0 1 0 -12 0 " +
    "M50 39 L50 59 M50 73 L50 93 M29 47 L44 36 M71 47 L56 36 M24 56 L24 78 M76 56 L76 78 M29 87 L44 97 M71 87 L56 97 M30 53 L44 63 M70 53 L56 63 M30 81 L44 70 M70 81 L56 70 M14 112 L86 112 M44 104 L38 112 M56 104 L62 112 " +
    "M100 112 L100 92 L108 92 L108 112 M126 112 L126 96 L134 96 L134 112 M122 84 L138 84 M100 84 L108 84 " +
    "M187 24 L187 16 M184 19 L190 19 M187 62 L187 72 M156 84 L156 94 M164 84 L164 94 M172 84 L172 94 M202 84 L202 94 M210 84 L210 94 M154 112 L154 102 Q158 98 162 102 L162 112 M168 112 L168 102 Q172 98 176 102 L176 112 M182 112 L182 100 Q187 94 192 100 L192 112 M200 112 L200 102 Q204 98 208 102 L208 112 " +
    "M232 70 L232 82 M256 70 L256 82 M244 88 m-4 0 a4 4 0 1 0 8 0 a4 4 0 1 0 -8 0 M240 112 L240 102 Q244 97 248 102 L248 112 " +
    "M273 112 L273 98 Q279 91 285 98 L285 112 M289 112 L289 98 Q295 91 301 98 L301 112 M305 112 L305 98 Q311 91 317 98 L317 112 M289 84 L291 78 L299 78 L301 84 M295 78 L295 72 " +
    "M358 80 L358 72 M364 80 L364 72 M370 80 L370 72 M364 61 L364 52 M336 112 L336 98 M348 112 L348 98 M358 112 L358 98 L370 98 L370 112 M380 112 L380 98 M392 112 L392 98" };

PREPARED.push({wp: "Brüssel", c: () => BX, img: "linear-gradient(135deg,#2B2A4C,#8C4A5E 55%,#F2C14E)", tag: "Belgien", info: () => `${BX.pois.length} Orte · Führungen zum Anhören · Geheimtipps`});

/* ---------- Brüssel: Führer-Tipps (Format quelle/guides.js) ----------
   Stand 25.12.2026, recherchiert von Claude. Auswahl für Besucher, keine vollständige Liste.
   - Guide Michelin Belgien/Luxemburg 2026: Sterne und Bib Gourmand aus den offiziellen Listen (guide.michelin.com),
     gegengeprüft mit der Auswahlliste auf eating.be.
   - Gault&Millau Belgien 2027 (Nov. 2026): Punkte nach bxlpositive.com, gegengeprüft mit lavenir.net, bx1.be, que-faire-bruxelles.fr
     und gaultmillau.be, soweit dort genannt.
   - Le Fooding: Einträge auf lefooding.com, ohne Wertung.
   - Slow Food: Es gibt keine öffentliche Restaurantliste für Brüssel. Slow Food nennt nur Ugo Federico (Racines) als Mitglied der Köche-Allianz.
   La Paix ist 2026 von Anderlecht ins Hotel Corinthia umgezogen. Der Guide Michelin 2026 nennt noch die alte Adresse.
   Koordinaten aus OpenStreetMap (Workflow „Orte prüfen“, quelle/check-bx-food.json). */
const MI_BX = slug => "https://guide.michelin.com/be/fr/bruxelles-capitale/" + slug;
const GM_BX = "https://bxlpositive.com/articles/gault-millau-2027-bruxelles-nos-preferes-palmares";
const bxS = (n, slug) => ({s:"mich", l: n === 2 ? "2 Sterne" : "Stern", y:"2026", u:MI_BX(slug)});
const bxB = slug => ({s:"mich", l:"Bib Gourmand", y:"2026", u:MI_BX(slug)});
const bxG = (p, slug) => ({s:"gm", l:`${p} Punkte`, y:"2027", u: slug ? "https://www.gaultmillau.be/en/restaurants/" + slug : GM_BX});
const bxF = path => ({s:"fd", l:"", y:"", u:"https://lefooding.com/" + path});
BX.guides = [
  /* ---- Spitzenküche ---- */
  {n:"Bozar Restaurant", lat:50.84421, lon:4.35991, a:"Rue Baron Horta 3", kinds:["fein"], s:"Das höchstbewertete Restaurant der Stadt, in einem Art-déco-Haus von Victor Horta beim Kunstzentrum Bozar. Berühmt für kunstvolle Pasteten.", g:[bxS(2,"bruxelles/restaurant/bozar-restaurant"), bxG("18")]},
  {n:"Comme chez Soi", lat:50.84237, lon:4.34585, a:"Place Rouppe 23", kinds:["fein"], s:"Die Legende der Brüsseler Küche: ein Familienbetrieb in einem Jugendstilsaal, mit großer französisch-belgischer Tradition.", g:[bxS(1,"bruxelles/restaurant/comme-chez-soi113872"), bxG("17,5","comme-chez-soi-bruxelles")]},
  {n:"Eliane", lat:50.85061, lon:4.36007, a:"Rue Saint-Laurent 36", kinds:["fein"], s:"Eigenständige Autorenküche in kleinem Rahmen, gleich von drei Führern empfohlen.", g:[bxS(1,"bruxelles/restaurant/eliane"), bxG("17,5"), bxF("restaurants/eliane")]},
  {n:"La Paix", lat:50.85127, lon:4.36495, a:"Rue Royale 103 (Corinthia Grand Hotel Astoria)", kinds:["fein"], s:"David Martin kocht nach dem Umzug aus Anderlecht nun im renovierten Grand Hotel Astoria.", g:[bxS(2,"anderlecht/restaurant/la-paix203164"), bxG("17,5")]},
  {n:"Barge", lat:50.85688, lon:4.34696, a:"Boulevard d'Ypres 33", kinds:["fein"], s:"Nachhaltige Marktküche nahe dem alten Hafen: ein Überraschungsmenü mit Produkten aus der Region.", g:[bxS(1,"bruxelles/restaurant/barge"), bxG("15,5","barge-bruxelles")]},
  {n:"Humus x Hortense", lat:50.82952, lon:4.37041, al:["humus × hortense","Hortense"], a:"Rue de Vergnies 2 (bei Flagey)", kinds:["fein"], s:"Rein pflanzliche Sterneküche in einem Jugendstil-Eckhaus, streng nach Saison und ohne Abfall gedacht.", g:[bxS(1,"ixelles/restaurant/humus-x-hortense"), bxG("16,5")]},
  {n:"Kamo", lat:50.81942, lon:4.36154, a:"Chaussée de Waterloo 550a", kinds:["fein"], s:"Japanische Küche wie in Tokio, am schönsten am Tresen. Mittags einfacher und günstiger, abends große Menüs.", g:[bxS(1,"ixelles/restaurant/kamo"), bxG("16")]},
  {n:"La Villa in the Sky", lat:50.81711, lon:4.37208, a:"Avenue Louise 480 (25. Stock)", kinds:["fein"], s:"Sterneküche in einem Glaskasten hoch über der Stadt.", g:[bxS(1,"bruxelles/restaurant/la-villa-in-the-sky")]},
  /* ---- Gut und bezahlbar im Zentrum ---- */
  {n:"Kline", lat:50.85299, lon:4.34357, a:"Rue de Flandre 162", kinds:["lokal"], s:"Unkomplizierte, würzige Teller zum Teilen, viel Gemüse und lokale Zutaten.", g:[bxB("bruxelles/restaurant/kline"), bxG("13,5")]},
  {n:"Selecto", lat:50.85274, lon:4.34595, a:"Rue de Flandre 95", kinds:["lokal"], s:"Lebhaftes Bistro mit moderner französischer Küche und kleinem Menü.", g:[bxB("bruxelles/restaurant/selecto"), bxG("12","selecto-bruxelles")]},
  {n:"Strofilia", lat:50.85298, lon:4.34604, a:"Rue du Marché aux Porcs 11", kinds:["lokal","bar"], s:"Griechische Vorspeisen zum Teilen und eine große Auswahl griechischer Weine.", g:[bxB("bruxelles/restaurant/strofilia"), bxG("13","strofilia-bruxelles")]},
  {n:"Alley Mian", lat:50.84880, lon:4.35452, a:"Rue de l'Écuyer 45 (bei der Oper)", kinds:["lokal"], s:"Handgezogene Nudeln in kräftiger Brühe, schnell, günstig und ohne Reservierung.", g:[bxB("bruxelles/restaurant/alley-mian")]},
  {n:"La Belle Maraîchère", lat:50.85093, lon:4.34793, a:"Place Sainte-Catherine 11", kinds:["fein"], s:"Klassisches Fischrestaurant am alten Fischmarkt, seit Jahrzehnten eine feste Adresse.", g:[bxG("14")]},
  {n:"La Table de Mus", lat:50.84387, lon:4.35205, a:"Place de la Vieille Halle aux Blés", kinds:["fein"], s:"Feine Küche an einem ruhigen Platz zwischen Grand-Place und Sablon.", g:[bxG("13,5")]},
  {n:"Les Brigittines", lat:50.84127, lon:4.35036, al:["Les Brigittines Aux Marches de la Chapelle"], a:"Place de la Chapelle 5", kinds:["lokal","fein"], s:"Belgische Klassiker mit Bier im Jugendstilsaal, berühmt für Vol-au-vent.", g:[bxG("13,5")]},
  {n:"Le Wine Bar des Marolles", lat:50.83761, lon:4.34938, al:["Wine Bar des Marolles","Le Wine Bar"], a:"Rue Haute 198", kinds:["bar","lokal"], s:"Weinbar mit guter Bistroküche und gereiften Flaschen mitten in den Marollen.", g:[bxG("13,5")]},
  {n:"Au Vieux Saint Martin", lat:50.84088, lon:4.35448, al:["Au Vieux Saint-Martin"], a:"Place du Grand Sablon 38", kinds:["lokal"], s:"Brasserie am Sablon mit belgischen Klassikern, bekannt für das Filet américain, ein Tatar.", g:[bxG("13")]},
  {n:"Lola", lat:50.84059, lon:4.35481, a:"Place du Grand Sablon 33", kinds:["lokal"], s:"Elegante Brasserie am Sablon mit durchgehend guter, leichter Küche.", g:[bxG("13")]},
  {n:"Gus", lat:50.85051, lon:4.36807, a:"Rue des Cultes 36", kinds:["lokal","bar"], s:"Küche rund ums Bier, mit eigener kleiner Brauerei, nahe der Rue Royale.", g:[bxG("13,5")]},
  {n:"Nightshop", lat:50.85313, lon:4.34311, a:"Rue de Flandre 167", kinds:["bar","lokal"], s:"Weinbar mit kreativen kleinen Tellern, locker und spät geöffnet.", g:[bxG("13"), bxF("restaurants/nightshop")]},
  {n:"Fish Tank", lat:50.83672, lon:4.34854, a:"Rue Haute 246", kinds:["lokal"], s:"Fisch und Meeresfrüchte in den Marollen.", g:[bxF("restaurants/fish-tank")]},
  {n:"Pois Chiche", lat:50.84100, lon:4.35129, a:"Place de la Chapelle 15", kinds:["street","snack"], s:"Kleines Lokal rund um die Kichererbse, gut für ein schnelles Mittagessen.", g:[bxF("restaurants/pois-chiche")]},
  {n:"La Bonne Chère", lat:50.84029, lon:4.35029, a:"Rue Notre-Seigneur 19", kinds:["lokal","fein"], s:"Autorenküche in einer Seitenstraße zwischen Kapellenkirche und Rue Haute.", g:[bxF("restaurants/la-bonne-chere")]},
  {n:"Drip Cà Phê", lat:50.84922, lon:4.34831, a:"Rue des Poissonniers 13", kinds:["street","cafe"], s:"Vietnamesischer Imbiss nahe der Börse.", g:[bxF("restaurants/drip-ca-phe")]},
  {n:"Era", lat:50.85011, lon:4.35530, a:"Rue du Fossé aux Loups 46", kinds:["fein"], s:"Moderne Autorenküche zwischen Oper und Rue Neuve.", g:[bxF("restaurants/era")]},
  /* ---- Ixelles und Saint-Gilles ---- */
  {n:"Racines", lat:50.82817, lon:4.37106, a:"Chaussée d'Ixelles 353 (bei Flagey)", kinds:["fein","bar"], s:"Italienische Küche mit Naturwein. Chef Ugo Federico gehört zur Köche-Allianz von Slow Food. Auszeichnung 2027 für die besten offenen Weine.", g:[{s:"sf", l:"Köche-Allianz", y:"", u:"https://www.slowfood.com/de/einblicke/slow-food-belgium-cooks-alliance-brussels-earth-market/"}, bxG("14")]},
  {n:"Cosmos", lat:50.83823, lon:4.36832, a:"Rue du Trône 65", kinds:["fein"], s:"Eine der auffälligsten Neueröffnungen, zwischen Europaviertel und Matongé.", g:[bxG("14"), bxF("restaurants/cosmos")]},
  {n:"Le Tournant", lat:50.83566, lon:4.36967, a:"Chaussée de Wavre 168 (Matongé)", kinds:["lokal","bar"], s:"Lebhaftes Bistro mit Naturwein und Hausmannskost mit Pfiff.", g:[bxB("ixelles/restaurant/le-tournant")]},
  {n:"Ôngbà", lat:50.82757, lon:4.36837, a:"Rue Lesbroussart 52", kinds:["lokal"], s:"Vietnamesisches Streetfood zum Teilen, bunt und fröhlich. Besser reservieren.", g:[bxB("ixelles/restaurant/ongba")]},
  {n:"Osteria Bolognese", lat:50.83632, lon:4.36611, a:"Rue de la Paix 49", kinds:["lokal"], s:"Echte Küche aus Bologna, mit frischen Tagliatelle al ragù.", g:[bxB("ixelles/restaurant/osteria-bolognese")]},
  {n:"Car Bon", lat:50.81929, lon:4.36178, a:"Chaussée de Waterloo 552", kinds:["lokal"], s:"Scharfe Küche aus Sichuan, einfach und günstig. Montags geschlossen.", g:[bxB("ixelles/restaurant/car-bon")]},
  {n:"La Charcuterie", lat:50.82625, lon:4.34509, a:"Avenue Paul Dejaer 16", kinds:["lokal","bar"], s:"Bistro in einer alten Metzgerei, kräftige Gerichte zum Teilen und gute Weine.", g:[bxB("be-saint-gilles/restaurant/la-charcuterie")]},
  {n:"Nénu", lat:50.83417, lon:4.35472, a:"Rue Dejoncker 21", kinds:["lokal"], s:"Moderne vietnamesische Teller, die man sich am Tisch teilt.", g:[bxB("be-saint-gilles/restaurant/nenu"), bxG("13,5")]},
  {n:"Anju", lat:50.83100, lon:4.35331, a:"Rue de la Source 73", kinds:["lokal"], s:"Koreanische Küche zum Teilen vom Sternekoch Sang Hoon Degeimbre.", g:[bxB("be-saint-gilles/restaurant/anju-1208921"), bxG("13,5")]},
  /* ---- Bars (Le Fooding) ---- */
  {n:"La Flaque", lat:50.85322, lon:4.34655, a:"Quai aux Briques 84", kinds:["bar"], s:"Naturweinbar an den Wasserbecken von Sainte-Catherine.", g:[bxF("caves/la-flaque")]},
  {n:"Lary Bar", lat:50.85150, lon:4.34873, a:"Quai au Bois à Brûler 9", kinds:["bar"], s:"Bar mit Musik zum Tanzen gegenüber der Katharinenkirche.", g:[bxF("bars/lary-bar")]},
  {n:"Lord Byron", lat:50.84879, lon:4.34712, a:"Rue des Chartreux 8", kinds:["bar"], s:"Kleine Bierbar nahe Saint-Géry.", g:[bxF("bars/lord-byron")]},
  {n:"Kage", lat:50.84931, lon:4.34755, a:"Rue Antoine Dansaert 19", kinds:["bar"], s:"Cocktailbar im Modeviertel Dansaert.", g:[bxF("bars/kage-1")]},
  {n:"Titulus", lat:50.83557, lon:4.37069, a:"Chaussée de Wavre 167A", kinds:["bar"], s:"Weinladen mit ein paar Tischen, Pionier für Naturwein in Brüssel.", g:[bxF("caves/titulus")]},
  {n:"Gamin!", lat:50.82505, lon:4.34436, a:"Avenue Adolphe Demeur 34", kinds:["bar"], s:"Weinbar in Saint-Gilles, nahe dem Rathaus.", g:[bxF("bars/gamin")]},
  {n:"La Bagarre", lat:50.82638, lon:4.34865, a:"Rue de Tamines 2", kinds:["bar"], s:"Bierbar in Saint-Gilles mit Nachbarschaftsgefühl.", g:[bxF("bars/la-bagarre")]}
];

/* ---------- Brüssel: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang und Einträge mit tip:true sind eigene Einschätzung ohne Quelle. */
{
const Q = {
  wikiEn: ["Wikipedia (en) – Brussels, Klimatabelle Uccle 1991–2020", "https://en.wikipedia.org/wiki/Brussels"],
  irm: ["Königliches Meteorologisches Institut – Klimanormale Uccle", "https://www.meteo.be/fr/climat/climat-de-la-belgique/normales-climatiques-a-uccle"],
  bm: BX_BM,
  cardV: ["visit.brussels – Brussels Card, FAQ", "https://www.visit.brussels/en/visitors/what-to-do/brussels-card/faq"],
  cardT: ["brusselstourism.org – Lohnt sich die Brussels Card?", "https://www.brusselstourism.org/brussels-card-museum-pass/"],
  stib: ["travel-to-belgium.com – STIB-Tickets (Nov. 2026)", "https://travel-to-belgium.com/2026-11-06-brussels-public-transport-tickets-stib-metro-tram/"],
  stibO: ["STIB-MIVB", "https://www.stib-mivb.be/"],
  hortaV: ["visit.brussels – Horta-Museum", "https://www.visit.brussels/en/visitors/venue-details.Horta-Museum.241873"],
  hortaB: ["Visitons Bruxelles – Horta-Museum", "https://www.visitonsbruxelles.com/musee-horta"],
  atoT: ["Brussels Tours – Atomium, Tickets und Zeiten", "https://brussels-tours.org/atomium-tickets/"],
  atoP: ["Parkland Voyage – Mini-Europe 2027", "https://parklandvoyage.com/en/articles/europe/mini-europe"],
  kanT: ["tarifs.org – KANAL, Preise und Zeiten", "https://tarifs.org/en/news/kanal-centre-pompidou-opens-brussels-28-november-2026-ticket-prices-hours-exhibitions"],
  kanB: ["The Brussels Times – Eröffnung von KANAL", "https://www.brusselstimes.com/brussels/2421985/brussels-gears-up-for-the-opening-of-kanal-centre-pompidou"],
  serV: ["VRT NWS – Königliche Gewächshäuser 2026", "https://www.vrt.be/vrtnws/fr/2026/03/20/les-serres-royales-de-laeken-ouvrent-leurs-portes-au-public-le-1/"],
  serM: ["Belgisches Königshaus – Serres royales", "https://www.monarchie.be/fr/patrimoine/serres-royales-de-laeken"],
  omm: ["Ommegang", "https://ommegang.be/en"],
  ommB: ["Stadt Brüssel – Ommegang (Ausgabe 2026)", "https://www.brussels.be/ommegang"],
  zugK: ["SNCB International – Köln–Brüssel", "https://www.b-europe.com/DE/Zugverbindungen/Koeln-Bruessel"],
  zugKt: ["Trainline – Köln–Brüssel", "https://www.thetrainline.com/en-us/train-times/koln-hbf-to-brussels"],
  zugF: ["SNCB International – Brüssel–Frankfurt", "https://www.b-europe.com/DE/Zugverbindungen/Bruessel-Frankfurt"],
  zugF2: ["everyrail – Frankfurt–Brüssel", "https://everyrail.com/de/zuege/frankfurt-nach-bruessel/"],
  lezA: ["ADAC – Umweltzonen in Belgien (Okt. 2026)", "https://www.adac.de/der-adac/rechtsberatung/verkehrsvorschriften/ausland/umweltzone-belgien/"],
  lezB: ["The Brussels Times – LEZ-Regeln seit 2026", "https://www.brusselstimes.com/belgium/1896342/euro-5-diesel-and-euro-2-petrol-cars-are-now-banned-in-brussels/"],
  gepV: ["visit.brussels – Gepäckaufbewahrung", "https://www.visit.brussels/en/visitors/plan-your-trip/practical-info/luggage-storage-and-lockers"],
  gepS: ["SNCB – Schließfächer", "https://www.belgiantrain.be/en/station-information/nmbs-stations/luggage-storage"],
  ftA: ["officeholidays – Feiertage Belgien 2027", "https://www.officeholidays.com/countries/belgium/2027"],
  ftB: ["visit.brussels – Feiertage und Öffnungszeiten", "https://www.visit.brussels/de/besucher/praktisches-reiseplanung/praktische-infos/feiertage-und-oeffnungszeiten"],
  tipV: ["visit.brussels – Geld und Trinkgeld", "https://www.visit.brussels/de/besucher/praktisches-reiseplanung/praktische-infos/geld-waehrung-geldwechsel"],
  tipB: ["The Brussels Times – Trinkgeld in Belgien", "https://www.brusselstimes.com/1798390/how-much-are-you-expected-to-tip-in-belgium"],
  wise: ["Wise – Lebenshaltungskosten Brüssel", "https://wise.com/gb/cost-of-living/belgium/brussels"],
  living: ["livingcost.org – Brüssel", "https://livingcost.org/cost/belgium/brussels"],
  roam1: ["Europäisches Parlament – Roam like at home", "https://www.europarl.europa.eu/topics/en/article/20211015STO15005/roam-like-at-home-no-roaming-charges-for-travel-in-eu"],
  roam2: ["Bundeskanzleramt AT – Roaming bis 2032", "https://www.bundeskanzleramt.gv.at/themen/europa-aktuell/2021/roamlikeathome-roaming-regelung-wird-bis-2032-verlaengert-und-verbessert.html"],
  plugA: ["netzwelt – Reiseadapter Belgien", "https://www.netzwelt.de/reiseadapter/belgien.html"],
  plugB: ["Verivox – Steckdosen je nach Land", "https://www.verivox.de/strom/ratgeber/steckdosen-mehrere-stromstecker-je-nach-land-1119021/"],
  water: ["Region Brüssel – Leitungswasser", "https://be.brussels/en/environment-waste/water-quality/tap-water-brussels"],
  waterV: ["VIVAQUA – Wasserqualität", "https://www.vivaqua.be/?p=3688"],
  barV: ["visit.brussels – Unterwegs mit Behinderung", "https://www.visit.brussels/en/visitors/plan-your-trip/practical-info/accessibility-brussels-enriches-your-visit/getting-around"],
  barW: ["Wheelchair Travel – Nahverkehr Brüssel", "https://wheelchairtravel.org/brussels-public-transportation/"],
  ausA: ["ADAC – Einreise Belgien", "https://www.adac.de/reise-freizeit/reiseplanung/reiseziele/belgien/uebersicht/einreise-zoll/"],
  ausE: ["Europäische Union – Reisedokumente", "https://europa.eu/youreurope/citizens/travel/entry-exit/eu-citizen/germany/index_de.htm"],
  notV: ["visit.brussels – Notfall und Sicherheit", "https://www.visit.brussels/en/visitors/plan-your-trip/practical-info/emergency-and-security.html"],
  notR: ["Region Brüssel – Notrufnummern", "https://be.brussels/en/security-prevention/emergency/emergency-numbers"],
  goA: ["Go Ask A Local – Wo in Brüssel übernachten", "https://goaskalocal.com/blog/where-to-stay-in-brussels"],
  vegW: ["Veggie Wayfarer – Wo in Brüssel übernachten", "https://veggiewayfarer.com/where-to-stay-in-brussels/"]
};

BX.trip = {
  chk: "2026-12",
  clim: {
    st: "Brüssel (Uccle), Mittel 1991–2020",
    hi: [6.1, 7.1, 10.9, 15.0, 18.4, 21.2, 23.2, 23.0, 19.5, 14.9, 9.9, 6.6],
    lo: [1.4, 1.5, 3.5, 6.0, 9.2, 12.0, 14.1, 13.9, 11.3, 8.1, 4.6, 2.1],
    rd: [19, 17, 16, 13, 15, 14, 14, 14, 14, 16, 18, 19],
    sun: [59, 73, 126, 171, 198, 199, 203, 192, 155, 113, 66, 49],
    best: [5, 6, 9],
    src: [Q.wikiEn, Q.irm]
  },
  bestX: "Am angenehmsten sind Mai, Juni und September: mild, lange hell und gut zum Laufen. Juli und August sind warm, dann haben manche Restaurants Betriebsferien. Regnen kann es in Brüssel das ganze Jahr, dafür gibt es viele Museen, Passagen und Cafés. Im Dezember lockt der Weihnachtsmarkt Plaisirs d'Hiver, Januar und Februar sind grau, aber ruhig.",
  bestNote: "Einschätzung aus den Klimawerten, keine Quellenangabe",

  book: [
    {k: "horta", i: "museum", n: "Horta-Museum",
      x: "Das Wohnhaus von Victor Horta ist klein, darum brauchst du ein Zeitfenster, das du vorher online buchst. Eintritt 14 €.",
      when: "ein bis zwei Wochen vorher", lead: 14,
      url: "https://www.hortamuseum.be/en/reservation-en", ul: "Zeitfenster buchen",
      also: "Wochentags erst ab 14 Uhr, am Wochenende ab 11 Uhr, montags zu. Nicht in der Brussels Card enthalten.",
      src: [Q.hortaV, Q.hortaB, Q.cardT]},
    {k: "ato", i: "ticket", n: "Atomium", far: "im Norden, Metro 6 bis Heysel",
      x: "Mit Online-Ticket sparst du dir die Kassenschlange. Eintritt rund 17 €, als Zusatz zur Brussels Card 14 €. Vom 18. Januar bis 5. Februar 2027 ist das Atomium geschlossen.",
      when: "ein paar Tage vorher", lead: 3,
      url: "https://atomium.be/tickets", ul: "Tickets online",
      also: "Mini-Europe nebenan macht Winterpause und öffnet laut Parkland Voyage wieder am 6. März 2027.",
      warn: "Quellen nennen 17 € oder 17,95 €.",
      src: [Q.atoT, Q.cardT]},
    {k: "card", i: "ticket", n: "Brussels Card",
      x: "24 Stunden 41 €, 48 Stunden 53 €, 72 Stunden 59 €. Damit sind die meisten großen Museen frei. Nahverkehr (9 €, 16,95 € oder 21,50 €) und Atomium (14 €) kosten extra. Lohnt sich ab etwa drei Museen am Tag.",
      when: "vor Ort oder online",
      url: "https://shop.brusselscard.be/en", ul: "Brussels Card kaufen",
      warn: "Die Zahl der enthaltenen Museen wird mit 40 bis 49 angegeben.",
      src: [Q.cardV, Q.cardT]},
    {k: "kanal", i: "museum", n: "KANAL – Centre Pompidou",
      x: "Das neue Museum für moderne Kunst hat am 28. November 2026 eröffnet. Eintritt 18 €. In den ersten Monaten ist mit Andrang zu rechnen, also besser online buchen.",
      when: "ein paar Tage vorher", lead: 5,
      url: "https://kanal.brussels/en/adults", ul: "Tickets und Preise",
      also: "Montags und dienstags zu, donnerstags bis 22 Uhr.",
      src: [Q.kanT, Q.kanB]},
    {k: "serres", i: "ticket", n: "Königliche Gewächshäuser Laeken", m: [4, 5],
      x: "Sie öffnen nur im Frühling für etwa drei Wochen, 2026 ab dem 17. April. Der Termin für 2027 stand Ende 2026 noch nicht fest. Tickets gibt es online, und sie sind schnell weg.",
      when: "sobald der Verkauf startet, meist im März", lead: 30,
      url: "https://www.monarchie.be/fr/patrimoine/serres-royales-de-laeken", ul: "Termine beim Königshaus",
      src: [Q.serV, Q.serM]},
    {k: "omme", i: "ticket", n: "Ommegang auf der Grand-Place", m: [6, 7],
      x: "Am 30. Juni und 2. Juli 2027 zieht der historische Festzug durch die Stadt. Für die Vorstellung auf der Grand-Place brauchst du ein Tribünenticket, der Umzug auf der Straße ist kostenlos.",
      when: "einige Wochen vorher", lead: 60,
      url: "https://ommegang.be/en", ul: "Zum Ommegang",
      warn: "Die Termine 2027 nennt bisher nur der Veranstalter.",
      src: [Q.omm, Q.ommB]},
    {k: "tisch", i: "fork", n: "Führer-Lokale reservieren", tip: true,
      x: "Die Lokale mit Abzeichen von Michelin, Gault&Millau oder Le Fooding sind abends oft voll. Sterneküche ein paar Wochen vorher buchen, für Bistros reichen meist einige Tage.",
      when: "einige Tage bis Wochen vorher", lead: 14},
    {k: "bett", i: "bed", n: "Unterkunft unter der Woche", tip: true,
      x: "Brüssel ist eine Stadt der Geschäftsreisen. Hotels sind darum unter der Woche oft teurer als am Wochenende und im August. Zur Weihnachtsmarktzeit früh buchen.",
      when: "möglichst früh", lead: 45}
  ],

  stay: [
    {k: "zentrum", n: "Grand-Place & Altstadt", area: "zentrum", fit: "Erster Besuch, kurzer Aufenthalt",
      pro: ["Fast alles Bekannte zu Fuß erreichbar", "Zentralbahnhof um die Ecke"],
      con: ["Sehr touristisch, viele teure Lokale für Durchreisende", "Abends und am Wochenende laut"],
      src: [Q.goA, Q.vegW]},
    {k: "catherine", n: "Sainte-Catherine & Dansaert", area: "catherine", fit: "Gut essen und ausgehen",
      pro: ["Lebendig, viele gute Restaurants und Bars", "Nur wenige Minuten zu Fuß zur Grand-Place"],
      con: ["Rund um die Bars nachts laut", "Im Dezember steht hier der Weihnachtsmarkt"],
      src: [Q.goA, Q.vegW]},
    {k: "sablon", n: "Sablon", area: "royal", fit: "Ruhig und elegant, nahe an den Museen",
      pro: ["Schönes, ruhiges Viertel mit Schokoladenläden und Antiquitäten", "Magritte-Museum und Königspalast zu Fuß"],
      con: ["Teurer als andere Viertel", "Kaum Nachtleben"],
      src: [Q.goA, Q.vegW]},
    {k: "ixelles", n: "Ixelles & Châtelain", area: "ixelles", fit: "Wohnen wie die Brüsseler",
      pro: ["Grüne Straßen mit Jugendstilhäusern", "Viele Cafés, Weinbars und kleine Läden"],
      con: ["35 bis 40 Minuten zu Fuß ins Zentrum, sonst Tram oder Bus"],
      src: [Q.goA, Q.vegW]},
    {k: "gilles", n: "Saint-Gilles", area: "gilles", fit: "Kleineres Budget, junges Viertel",
      pro: ["Günstiger, bunt und voller Bars rund um den Parvis", "Horta-Museum in der Nähe"],
      con: ["Teilweise rau, die Gegend direkt am Bahnhof Midi besser meiden"],
      src: [Q.goA, Q.vegW]},
    {k: "eu", n: "Europaviertel", area: "eu", fit: "Wochenendpreise, ruhige Nächte",
      pro: ["Sicher und gepflegt", "Museen und Jubelpark vor der Tür"],
      con: ["Abends und am Wochenende wie ausgestorben"],
      src: [Q.goA, Q.vegW]}
  ],
  stayNote: "Unsere Empfehlung beim ersten Besuch: Sainte-Catherine oder Sablon. Beide liegen zentral, aber nicht mitten im größten Trubel.",

  sec: [
    {k: "anreise", i: "train", t: "Anreise, Parken, Gepäck", items: [
      {h: "Mit dem Zug aus Köln", x: "Eurostar und ICE fahren von Köln direkt nach Brüssel-Midi, die Fahrt dauert knapp zwei Stunden. Früh gebucht gibt es Tickets ab etwa 19 €.", src: [Q.zugK, Q.zugKt]},
      {h: "Mit dem Zug aus Frankfurt", x: "Direkte ICE brauchen rund drei Stunden, es gibt etwa sieben bis acht am Tag.", src: [Q.zugF, Q.zugF2]},
      {h: "Welcher Bahnhof?", x: "~Fernzüge halten in Brüssel-Midi. Von dort kommst du mit fast jedem Regionalzug in wenigen Minuten zum Zentralbahnhof, der näher an der Grand-Place liegt."},
      {h: "Mit dem Auto: Umweltzone", x: "Ganz Brüssel ist Umweltzone, rund um die Uhr. Seit 2026 brauchen Diesel mindestens Euro 6 und Benziner mindestens Euro 3. Autos mit ausländischem Kennzeichen musst du vorher kostenlos auf lez.brussels anmelden, die deutsche Plakette zählt nicht. Nach dem ersten Verstoß kommt eine Verwarnung, danach kostet es 350 €. Für zu alte Autos gibt es einen Tagespass für 35 €.", warn: "Euro-Normen und Verwarnung bestätigen beide Quellen. Anmeldung, Bußgeldhöhe und Tagespass nennt der ADAC.", src: [Q.lezA, Q.lezB]},
      {h: "Parken", x: "~Im Zentrum ist Parken teuer und eng. Entspannter ist ein Hotel mit Garage oder ein Parkhaus am Stadtrand mit Metro-Anschluss."},
      {h: "Gepäck abgeben", x: "Schließfächer der Bahn gibt es in den Bahnhöfen Central, Midi, Nord und Luxembourg.", src: [Q.gepV, Q.gepS]}
    ]},
    {k: "vorort", i: "ticket", t: "Tickets und Karten", items: [
      {h: "Metro, Tram und Bus", x: "Halt einfach deine Bankkarte oder dein Handy an das Lesegerät. Eine Fahrt kostet 2,40 €, Umsteigen ist 60 Minuten lang frei, und am Tag zahlst du nie mehr als 8,50 €. Bei jedem Einstieg neu anhalten, immer mit derselben Karte.", src: [Q.stib, Q.stibO]},
      {h: "Vom Flughafen", x: "Der Flughafenbus 12 kostet kontaktlos 7,90 €, das zählt nicht zur Tagesgrenze.", src: [Q.stib, Q.stibO]},
      {h: "Brussels Card", x: "41, 53 oder 59 € für 24, 48 oder 72 Stunden. Rechnet sich bei etwa drei Museen am Tag. Nahverkehr und Atomium kosten extra.", src: [Q.cardV, Q.cardT]},
      {h: "Kostenlos", x: "Das Parlamentarium und das Haus der Europäischen Geschichte kosten keinen Eintritt. Am ersten Mittwoch im Monat sind ab 13 Uhr die Königlichen Museen der Schönen Künste und das Magritte-Museum frei.", src: [["be.brussels – Kostenlose Museen", "https://be.brussels/en/leisure-events-sports/leisure-free/free-museums"], Q.bm]},
      {h: "Welche Karte wann?", x: "~Willst du an einem Tag nur ein oder zwei Museen sehen, reichen Einzeltickets und die Bankkarte in der Metro. Bei Regenwetter mit drei Museen am Tag lohnt sich die Brussels Card."}
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten und Feiertage", items: [
      {h: "Museen", x: "Montags haben fast alle Museen zu, darunter die Schönen Künste, Magritte, das Musikinstrumentenmuseum und das Comicmuseum. Offen haben montags das Parlamentarium und das Haus der Europäischen Geschichte, beide ab 13 Uhr.", src: [Q.bm, ["Europäisches Parlament – Parlamentarium", "https://visiting.europarl.europa.eu/en/visitor-offer/brussels/parlamentarium"]]},
      {h: "Läden", x: "~Die meisten Geschäfte öffnen Montag bis Samstag etwa von 10 bis 18 Uhr. Sonntags ist vieles zu, offen haben oft die Galeries Royales und Läden in den Marollen."},
      {h: "Feiertage 2027", x: "1.1., Ostermontag 29.3., 1.5., Christi Himmelfahrt 6.5., Pfingstmontag 17.5., Nationalfeiertag 21.7., 15.8., 1.11., 11.11. und 25.12.", src: [Q.ftA, Q.ftB]}
    ]},
    {k: "essen", i: "fork", t: "Essen gehen und Trinkgeld", items: [
      {h: "Trinkgeld", x: "Die Bedienung ist im Preis enthalten, Trinkgeld ist keine Pflicht. Üblich sind im Restaurant etwa 5 bis 10 %, in Bars rundest du auf.", src: [Q.tipV, Q.tipB]},
      {h: "Küchenzeiten", x: "~Viele Küchen haben nur von 12 bis 14.30 Uhr und ab 18.30 Uhr offen. Dazwischen helfen Frittenbude, Waffel oder Brasserie."}
    ], phrases: [
      ["Guten Tag", "Bonjour", "bohn-schuhr"],
      ["Danke", "Merci", "mär-ssi"],
      ["Bitte (wenn du etwas möchtest)", "S'il vous plaît", "ssil wu plä"],
      ["Ein Bier, bitte", "Une bière, s'il vous plaît", "ün bjähr, ssil wu plä"],
      ["Die Rechnung, bitte", "L'addition, s'il vous plaît", "la-dissjoh, ssil wu plä"],
      ["Sprechen Sie Deutsch oder Englisch?", "Vous parlez allemand ou anglais ?", "wu par-leh all-mah u ang-glä"]
    ], lang: "fr-FR"},
    {k: "geld", i: "coin", t: "Geld und Tagesbudget", items: [
      {h: "Was kostet ein Tag?", x: "Grobe Richtwerte: Cappuccino um 3,80 €, einfaches Essen 18–20 €, Abendessen für zwei im mittleren Restaurant 70–80 €, Bier vom Fass 0,5 l um 5 €, Fahrt mit Metro oder Tram 2,40 €.", warn: "Durchschnittswerte aus Nutzerangaben, keine amtlichen Preise. Die Quellen nennen Pfund und Dollar, umgerechnet.", src: [Q.wise, Q.living]},
      {h: "Bar oder Karte?", x: "~Mit Karte kommst du fast überall durch. Für Flohmarkt, Frittenbude und kleine Kneipen solltest du etwas Bargeld dabeihaben."}
    ]},
    {k: "technik", i: "plug", t: "Handy, Strom, Wasser", items: [
      {h: "Handy und Internet", x: "In der EU telefonierst und surfst du zu deinen Heimatpreisen, mindestens bis 2032.", src: [Q.roam1, Q.roam2]},
      {h: "Steckdosen", x: "Deutsche Stecker passen, die Spannung ist mit 230 Volt gleich. Du brauchst keinen Adapter.", src: [Q.plugA, Q.plugB]},
      {h: "Leitungswasser", x: "Du kannst es bedenkenlos trinken, es wird streng kontrolliert.", src: [Q.water, Q.waterV]}
    ]},
    {k: "barriere", i: "access", t: "Barrierefreiheit", items: [
      {h: "Unterwegs", x: "Etwa die Hälfte der Metro-Stationen hat Aufzüge, zwischen Bahnsteig und Zug bleibt aber oft eine Stufe. Hilfe mit einer Rampe kannst du bei der STIB anmelden. In der Altstadt gibt es viel Kopfsteinpflaster, und zwischen Unter- und Oberstadt geht es steil hinauf.", src: [Q.barV, Q.barW]},
      {h: "Bequem nach oben", x: "~Der kostenlose gläserne Aufzug bringt dich von den Marollen hinauf zur Place Poelaert am Justizpalast."}
    ]},
    {k: "sicher", i: "shield", t: "Einreise und Notfall", items: [
      {h: "Ausweis", x: "Für Deutsche reicht der Personalausweis.", src: [Q.ausA, Q.ausE]},
      {h: "Notrufnummern", x: "112 für Rettung und Feuerwehr, 101 für die Polizei.", src: [Q.notV, Q.notR]},
      {h: "Taschendiebe", x: "~Pass in vollen Metros, rund um die Grand-Place und am Bahnhof Midi gut auf Handy und Tasche auf."}
    ]}
  ],
  pack: ["Personalausweis und Krankenversicherungskarte", "Regenjacke oder Schirm, zu jeder Jahreszeit", "Bequeme Schuhe für Kopfsteinpflaster", "Kontaktlose Bankkarte oder Handy für Metro und Tram"],

  closed: [
    {wd: 1, x: "Fast alle Museen haben zu. Parlamentarium und Haus der Europäischen Geschichte öffnen um 13 Uhr."},
    {m: [1, 2], n: "Stadtmuseum an der Grand-Place", x: "Vom 4. Januar bis 1. März 2027 geschlossen."},
    {m: [1, 2], n: "Atomium", x: "Vom 18. Januar bis 5. Februar 2027 geschlossen."}
  ],
  cal: [],
  hol: [["01-01","Neujahr"],["05-01","Tag der Arbeit"],["07-21","Belgischer Nationalfeiertag"],["08-15","Mariä Himmelfahrt"],["11-01","Allerheiligen"],["11-11","Waffenstillstand 1918"],["12-25","Weihnachten"]],
  holMove: ["osterm", "himmelf", "pfingstm"]
};
}

;cityDone("bx", BX);
})();
