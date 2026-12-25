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
