/* ---------- Freiburg: Führer-Tipps (Format quelle/guides.js) ----------
   Stand 25.12.2026, recherchiert von Claude.
   - Guide Michelin Deutschland 2026: fünf Sterne-Lokale in der Stadt (guide.michelin.com, gegengeprüft mit Schwarzwald Tourismus und
     Schwarzwälder Bote), dazu die im Guide gelisteten Empfehlungen. Kuro Mori steht im November 2026 nicht mehr in der Liste und fehlt darum.
   - Slow Food Genussführer, Convivium Freiburg (slowfood.de, Liste zuletzt geändert September 2026).
   - Falstaff: Restaurantguide 2027 (nur Punkte, die einzeln abrufbar waren) und „Top 3 Weinbars in Freiburg“.
   Gault&Millau Deutschland erscheint nicht mehr. Koordinaten aus OpenStreetMap (quelle/check-fr-food.json). */
const FR_G = {
  mi: slug => "https://guide.michelin.com/de/de/baden-wurttemberg/freiburg-im-breisgau/restaurant/" + slug,
  sf: slug => "https://www.slowfood.de/netzwerk/vor-ort/freiburg/genussfuehrer/" + slug,
  fw: "https://www.falstaff.com/de/news/top-3-weinbars-in-freiburg"
};
const frM = (slug, l) => ({s:"mich", l:l||"Empfehlung", y:"2026", u:FR_G.mi(slug)});
const frS = slug => ({s:"sf", l:"Genussführer", y:"", u:FR_G.sf(slug)});
const frW = () => ({s:"fal", l:"Top-Weinbar", y:"", u:FR_G.fw});
FR.guides = [
  /* ---- Michelin-Sterne ---- */
  {n:"Zur Wolfshöhle", lat:47.99451, lon:7.85483, al:["Wolfshöhle"], a:"Konviktstraße 8 (Altstadt)", kinds:["fein"],
   s:"Martin Fauster kocht in einer der schönsten Gassen der Altstadt, klar und mit Anklängen an seine steirische Heimat. Im Sommer Tische in der Gasse.", g:[frM("wolfshohle-1198858","Stern")]},
  {n:"Jacobi", lat:47.99445, lon:7.85395, a:"Herrenstraße 43 (Altstadt)", kinds:["fein"],
   s:"Christoph Kaiser serviert ein langes Menü fast nur mit Zutaten aus der Region. Wenige Plätze, darum früh reservieren.", g:[frM("jacobi","Stern")]},
  {n:"Colombi Restaurant Zirbelstube", lat:47.99700, lon:7.84798, al:["Zirbelstube","Colombi Restaurant","Colombi"], a:"Rotteckring 16 (Colombi Hotel)", kinds:["fein"],
   s:"Klassische französische Küche in einer holzgetäfelten Stube im Colombi Hotel, der feinen Adresse der Stadt. Auch ein veganes Menü.", g:[frM("colombi-restaurant","Stern")]},
  {n:"Hawara", lat:47.98946, lon:7.85685, a:"Dreikönigstraße 8 (Wiehre)", kinds:["fein"],
   s:"Junges Team in der Wiehre mit japanischen Ideen und Gemüse aus dem eigenen Garten. Stern seit 2025.", g:[frM("hawara","Stern")]},
  {n:"Eichhalde", lat:48.00669, lon:7.86482, a:"Stadtstraße 91 (Herdern)", kinds:["fein"],
   s:"Federico Campolattano kocht in Herdern moderne italienische Menüs, seine Frau Valentina Tito führt den Service.", g:[frM("eichhalde","Stern")]},
  /* ---- Empfehlungen im Guide Michelin ---- */
  {n:"Drexlers", lat:47.99812, lon:7.84637, al:["Drexler's"], a:"Rosastraße 9 (beim Colombipark)", kinds:["fein","lokal"],
   s:"Lässiges Bistro zwischen Bahnhof und Altstadt, badisch und mediterran, mit sehr großer Weinkarte.", g:[frM("drexlers"), {s:"fal", l:"88 Punkte", y:"2027", u:"https://www.falstaff.com/en/restaurants/drexlers"}]},
  {n:"Löwengrube", lat:47.99403, lon:7.85445, a:"Konviktstraße 12 (Altstadt)", kinds:["fein"],
   s:"Gemütliches Restaurant mit kleiner Terrasse in der Konviktstraße, saisonale Küche mit kreativen Einfällen.", g:[frM("lowengrube")]},
  {n:"Basho-An", lat:47.99766, lon:7.84971, al:["Basho An"], a:"Merianstraße 10 (Altstadt)", kinds:["lokal","fein"],
   s:"Japanisches Restaurant mit Sushi-Theke, wo du den Köchen auf die Hände schaust.", g:[frM("basho-an")]},
  {n:"Hirschen", lat:48.01537, lon:7.80155, al:["Hirschen Lehen","Hotel Hirschen"], a:"Breisgauer Straße 47 (Lehen)", kinds:["lokal","fein"],
   s:"Alteingesessenes Gasthaus im Stadtteil Lehen, badische Klassiker sehr sorgfältig gekocht.", g:[frM("hirschen72909")]},
  {n:"Cross-over", lat:47.96847, lon:7.69788, a:"St.-Erentrudis-Straße 12 (Schloss Reinach, Munzingen)", kinds:["lokal","fein"],
   s:"Modernes Restaurant unter alter Holzdecke im Schloss Reinach am Tuniberg. Schöne Terrasse im Hof. 2026 neu im Guide Michelin.", g:[frM("cross-over")]},
  /* ---- Slow Food Genussführer ---- */
  {n:"Kartoffelhaus", lat:47.98808, lon:7.84635, a:"Basler Straße 10 (Wiehre)", kinds:["lokal"],
   s:"Alles rund um die Kartoffel, vom Ofen bis zu Brägele, mit viel Bio und auch für Vegetarier. Preiswert und familienfreundlich.", g:[frS("kartoffelhaus")]},
  {n:"Das Blümchen", lat:48.00065, lon:7.71645, al:["Gasthaus Blume","Blümchen"], a:"Unterdorf 2 (Opfingen)", kinds:["lokal"],
   s:"Gasthaus im Winzerdorf Opfingen am Tuniberg, regionale Küche mit Zutaten von Höfen in der Nachbarschaft.", g:[frS("gasthaus-blume")]},
  {n:"Scheunenstrauße Waltershofen", lat:48.02399, lon:7.72086, al:["Scheunenstrauße"], a:"Umkircher Straße 11 (Waltershofen)", kinds:["lokal"],
   s:"Straußwirtschaft in einer alten Scheune: eigener Wein und einfache badische Gerichte. Nur zu bestimmten Zeiten im Jahr offen, vorher nachsehen.", g:[frS("scheunenstrausse")]},
  /* ---- Weinbars (Falstaff) ---- */
  {n:"Alte Wache – Haus der badischen Weine", lat:47.99529, lon:7.85342, al:["Alte Wache"], a:"Münsterplatz 38", kinds:["bar"],
   s:"Weinbar und Vinothek in der alten Wache von 1733. Ein Glas badischer Wein mit Blick auf das Münster, besser geht es kaum.", g:[frW()]},
  {n:"Trotte Weinbar", lat:47.99314, lon:7.85027, al:["Trotte"], a:"Fischerau 28 (Altstadt)", kinds:["bar"],
   s:"Junge Weinbar in der Fischerau mit mehreren hundert Weinen und kleinen, guten Gerichten.", g:[frW()]},
  {n:"Webers Weinstube", lat:47.98849, lon:7.85461, al:["Weber's Weinstube"], a:"Hildastraße 35 (Wiehre)", kinds:["bar","lokal"],
   s:"Klassiker in der Wiehre, ausgeschenkt werden die eigenen Weine der Familie Weber aus Ettenheim. Hier wird es oft spät.", g:[frW()]}
];
