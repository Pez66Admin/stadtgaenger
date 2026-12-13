/* ---------- Innsbruck: Führer-Tipps (Format quelle/guides.js) ----------
   Stand 13.12.2026, recherchiert von Claude. Jede Auszeichnung gegen eine zweite Quelle geprüft.
   - Guide Michelin Österreich 2026: In Innsbruck selbst gibt es keinen Stern und kein Bib Gourmand, fünf Lokale sind als
     Empfehlung gelistet (guide.michelin.com, gegengeprüft mit lotsotravel.com/Tirol Werbung). Sterne gibt es im Umland
     (Hall, Mieming, Telfs, Neustift), siehe ib_umgebung.js.
   - Gault&Millau Österreich 2027 (Nov. 2026): Hauben und Punkte von gaultmillau.at, gegengeprüft mit top.tirol, meinbezirk.at
     und 1000thingsmagazine.com. Wo nur die Ausgabe 2026 abrufbar war, steht 2026.
   - Falstaff Restaurantguide 2026 (Punkte bis 100) und Falstaff Café-Guide (Liste der besten Cafés in Innsbruck).
   Slow Food: Für Innsbruck wurde keine offizielle Slow-Food-Liste für Lokale gefunden (anders als Genussführer in Bayern oder Osterie in Italien).
   Koordinaten aus OpenStreetMap (Workflow „Orte prüfen“, quelle/check-ib2.json). */
const MI_IB = slug => "https://guide.michelin.com/ch/de/tirol/sankt-nikolaus_3259180/restaurant/" + slug;
const GM_IB = slug => "https://www.gaultmillau.at/restaurant/" + slug;
const FA_IB = {
  r: "https://www.falstaff.com/en/listings/the-best-restaurants-in-innsbruck",
  inn: "https://www.falstaff.com/en/listings/the-best-of-falstaff-restaurant-inn-guide-2026-in-innsbruck",
  cafe: "https://www.falstaff.com/en/listings/the-best-cafes-in-innsbruck"
};
const ibM = slug => ({s:"mich", l:"Empfehlung", y:"2026", u:MI_IB(slug)});
const ibG = (h, p, slug, y) => ({s:"gm", l:`${h} ${h===1?"Haube":"Hauben"} · ${p} Punkte`, y:y||"2027", u:GM_IB(slug)});
const ibF = (p, u) => ({s:"fal", l:`${p} Punkte`, y:"2026", u:u||FA_IB.inn});
const ibC = () => ({s:"fal", l:"Café-Guide", y:"", u:FA_IB.cafe});
IB.guides = [
  /* ---- Spitzenküche und Haubenlokale ---- */
  {n:"Oniriq", lat:47.26470, lon:11.39061, a:"Bürgerstraße 13", kinds:["fein"],
   s:"Das beste Restaurant der Stadt: kreative Menüs aus regionalen Zutaten, Signature ist eine ausgehöhlte Zwiebel mit Heuschaum, Eigelb und Trüffel. Nur abends, reservieren.",
   g:[ibM("oniriq"), ibG(4,"18","oniriq"), ibF(95, FA_IB.r)]},
  {n:"Die Wilderin", lat:47.26790, lon:11.39277, al:["Wilderin"], a:"Seilergasse 5 (Altstadt)", kinds:["lokal","fein"],
   s:"Gemütliches Lokal in der Altstadt, das das ganze Tier verwertet: ehrliche, kräftige Küche mit Wild und Fleisch aus der Region. Gault&Millau Future Award Tirol 2027.",
   g:[ibG(2,"13,5","die-wilderin"), ibF(87)]},
  {n:"Das Schindler", lat:47.26550, lon:11.39470, al:["Schindler"], a:"Maria-Theresien-Straße 31", kinds:["fein","bar"],
   s:"Restaurant und Bar im ersten Stock über der Maria-Theresien-Straße, moderne österreichische Küche und große Champagner-Auswahl an der Bar.",
   g:[ibM("das-schindler"), ibG(2,"13","das-schindler"), ibF(86)]},
  {n:"Fischiff", lat:47.27778, lon:11.43500, a:"Josef-Wilberger-Straße 19 (Fruchthof)", kinds:["fein"],
   s:"Fischrestaurant im alten Fruchthof im Osten der Stadt, beim Stadtteil Arzl, mit Fisch aus Tiroler Gewässern und vom Meer.",
   g:[ibG(2,"13","fischiff"), ibF(85)]},
  {n:"Sitzwohl", lat:47.26610, lon:11.39666, al:["Sitzwohl in der Gilmschule"], a:"Stadtforum (Gilmschule)", kinds:["fein","bar"],
   s:"Restaurant in der ehemaligen Gilmschule, mit Weinbar im Erdgeschoss und Terrasse am Stadtforum. Sehr gute Weinauswahl.",
   g:[ibM("sitzwohl"), ibG(1,"12,5","sitzwohl-in-der-gilmschule"), ibF(88)]},
  {n:"Blum", lat:47.26553, lon:11.38258, a:"Fürstenweg 7", kinds:["fein"],
   s:"Junges Team, gemüselastige, kreative Gerichte zum Teilen. 2027 neu mit einer Haube bei Gault&Millau.",
   g:[ibG(1,"12","blum")]},
  {n:"Bistro Gourmand", lat:47.26123, lon:11.39343, al:["Bistro Gourmand de Thierry"], a:"Templstraße 4", kinds:["fein"],
   s:"Französisches Bistro mit klassischer Küche aus Frankreich, ein Stück Paris in Wilten.",
   g:[{s:"gm", l:"12,5 Punkte", y:"2026", u:GM_IB("bistro-gourmand")}, ibF(88)]},
  {n:"Lichtblick", lat:47.26558, lon:11.39308, al:["Restaurant Lichtblick"], a:"Maria-Theresien-Straße 18 (Rathausgalerien, 7. Stock)", kinds:["fein","bar"],
   s:"Im gläsernen Dach der Rathausgalerien, mit Blick über die Stadt auf die Nordkette. Daneben die Bar 360°.",
   g:[ibM("lichtblick"), ibF(88)]},
  {n:"Restaurant Café Arkadenhof", lat:47.26486, lon:11.39398, al:["Arkadenhof"], a:"Maria-Theresien-Straße 34", kinds:["fein","cafe"],
   s:"Restaurant und Café in einem Arkadenhof an der Maria-Theresien-Straße. Neu im Guide Michelin 2026.",
   g:[ibM("arkadenhof"), ibF(84)]},
  {n:"Burkia – Essen bei Freunden", lat:47.26110, lon:11.37143, al:["Burkia"], a:"Exlgasse 24 (Höttinger Au)", kinds:["fein","lokal"],
   s:"Kleines Lokal im Westen der Stadt, wo du wie bei Freunden isst, mit wechselndem Menü.",
   g:[ibF(88)]},
  {n:"Woodfire", lat:47.26906, lon:11.39713, a:"Universitätsstraße 5–7", kinds:["fein"],
   s:"Restaurant mit Küche über offenem Feuer, gegenüber der Jesuitenkirche.",
   g:[ibF(87)]},
  {n:"weitsicht im Hotel aDLERS", lat:47.26594, lon:11.40136, al:["weitsicht","aDLERS"], a:"Brunecker Straße 1", kinds:["fein","bar"],
   s:"Restaurant im 12. Stock eines Hotelturms beim Bahnhof, mit Panoramablick. Die Bar darüber ist ein Platz für den Sonnenuntergang.",
   g:[ibF(87)]},
  /* ---- Wirtshäuser und Bistros ---- */
  {n:"Sailer", lat:47.26346, lon:11.39797, al:["Hotel Sailer"], a:"Adamgasse 8", kinds:["lokal"],
   s:"Traditionsrestaurant beim Bahnhof mit Tiroler Stuben und österreichischen Klassikern.",
   g:[ibF(85)]},
  {n:"Paninothek", lat:47.26491, lon:11.39820, a:"Bozner Platz 4", kinds:["lokal","snack"],
   s:"Italienisches Bistro mit Panini, Antipasti und Wein, beliebt für ein schnelles Mittagessen.",
   g:[ibF(85)]},
  {n:"Leipziger Hof – Defreggerstube", lat:47.26481, lon:11.40822, al:["Defreggerstube","Leipziger Hof"], a:"Defreggerstraße 13", kinds:["lokal"],
   s:"Historische Tiroler Stube aus Zirbenholz in einem Hotel in Pradl, mit Tiroler Küche.",
   g:[ibF(85)]},
  {n:"Restaurant 1809", lat:47.24980, lon:11.40100, al:["1809"], a:"Bergisel 2 (Tirol Panorama)", kinds:["lokal"],
   s:"Restaurant im Tirol Panorama am Bergisel, mit Terrasse und Blick über die Stadt.",
   g:[ibF(84)]},
  {n:"Bergisel Sky", lat:47.24720, lon:11.39977, a:"Bergiselweg 3 (Sprungschanze)", kinds:["cafe"],
   s:"Café und Restaurant oben im Turm der Sprungschanze, mit Rundumblick.",
   g:[ibF(83)]},
  {n:"Le Murge", lat:47.25954, lon:11.39687, a:"Leopoldstraße 27 (Wilten)", kinds:["lokal"],
   s:"Italienisches Restaurant mit apulischer Küche in Wilten.",
   g:[ibF(83)]},
  {n:"Il Convento", lat:47.26792, lon:11.39487, a:"Burggraben 29", kinds:["lokal","fein"],
   s:"Italienisches Restaurant am Rand der Altstadt, in Gewölben des alten Franziskanerklosters.",
   g:[ibF(82)]},
  /* ---- Cafés (Falstaff Café-Guide Innsbruck) ---- */
  {n:"haepinest", lat:47.27108, lon:11.39191, a:"Innstraße 2", kinds:["cafe"],
   s:"Café am Anfang der Innstraße, regional, fair und mit veganen Kuchen.", g:[ibC()]},
  {n:"Brennpunkt", lat:47.27052, lon:11.40382, al:["Brennpunkt Kaffeerösterei"], a:"Viaduktbogen 46–48", kinds:["cafe"],
   s:"Kaffeerösterei und Café in einem Bogen des Bahnviadukts.", g:[ibC()]},
  {n:"Café Central", lat:47.26588, lon:11.39653, a:"Gilmstraße 5", kinds:["cafe"],
   s:"Klassisches Wiener Kaffeehaus mit Zeitungen und Marmortischen.", g:[ibC()]},
  {n:"Munding", lat:47.26721, lon:11.39263, al:["Konditorei Munding","Café Munding"], a:"Kiebachgasse 16 (Altstadt)", kinds:["cafe"],
   s:"Eine der ältesten Konditoreien Tirols, berühmt für die Innsbrucker Torte.", g:[ibC()]},
  {n:"Café Momo", lat:47.26721, lon:11.39503, al:["Momo"], a:"Museumstraße 4 (Wagner'sche Buchhandlung)", kinds:["cafe"],
   s:"Café in einer Buchhandlung, vegetarisch und teils vegan, mit sonniger Terrasse.", g:[ibC()]},
  {n:"coffeekult", lat:47.25663, lon:11.39589, a:"Tschamlerstraße 10", kinds:["cafe"],
   s:"Kleine Kaffeebar für Spezialitätenkaffee.", g:[ibC()]}
];
