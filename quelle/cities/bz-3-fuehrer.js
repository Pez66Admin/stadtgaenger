/* ---------- Bozen: Führer-Tipps (Format quelle/guides.js) ---------- */
// Führer-Tipps für Bozen (Stand 06.12.2026, recherchiert von Claude). Schema: city.guides aus quelle/guides.js (PR #6).
// Koordinaten aus OpenStreetMap (Nominatim, Workflow „Orte prüfen“). Il Corso und Walter & Michi ohne Koordinaten: nur Abgleich per Name.
// Slow Food: Osterie d'Italia 2026 führt keine Chiocciola in der Stadt Bozen; die nächsten (z. B. Alter Fausthof, Völs am Schlern) liegen außerhalb.
// Gambero Rosso: Empfehlungen aus dem Artikel „Dove mangiare a Bolzano“ (20.02.2024), keine Wertung aus dem Jahresführer.
const GR_BZ = "https://www.gamberorosso.it/ristoranti/dove-mangiare-a-bolzano-migliori-ristoranti-trattorie-e-pause-gourmet/";
// Slow Food: Liste der Slow-Food-Gastbetriebe von Südtirol Marketing (suedtirol.info), Stand Dez. 2026; in Bozen-Stadt nur Gasthof Kohlern, dazu Geyrerhof am Ritten.
const SF_ST = "https://www.suedtirol.info/de/de/erlebnisse-und-events/plp-erlebnisse/o/slow-food-restaurants";
const MI_BZ = slug => "https://guide.michelin.com/us/en/trentino-alto-adige/bolzano/restaurant/" + slug;
BZ.guides = [
  {n:"Gasthof Kohlern", lat:46.47620, lon:11.36923, al:["Kohlern"], a:"Kohlern 11 (Bergstation Kohlerer Bahn)", kinds:["lokal"],
   s:"Traditionsgasthof oben in Kohlern, mit der Kohlerer Bahn in wenigen Minuten aus der Stadt. Regionale Küche mit Zutaten aus der Umgebung.",
   g:[{s:"sf", l:"Slow-Food-Lokal", y:"2026", u:SF_ST}]},
  {n:"Geyrerhof", lat:46.53450, lon:11.40917, al:["Hotel Naturidylle Geyrerhof","Naturidylle Geyrerhof"], a:"Geirerweg, Oberbozen (Ritten)", kinds:["lokal"],
   s:"Gasthof in Oberbozen am Ritten, ein Ausflug mit der Rittner Seilbahn. Südtiroler Küche nach Slow-Food-Grundsätzen.",
   g:[{s:"sf", l:"Slow-Food-Lokal", y:"2026", u:SF_ST}]},
  {n:"Vögele", lat:46.49903, lon:11.3525, al:["Wirtshaus Vögele","Gasthaus Vögele"], a:"Goethestraße 3", kinds:["lokal"],
   s:"Holzgetäfeltes Traditionswirtshaus nahe dem Obstplatz, Südtiroler Hausmannskost mit Knödeln und Strudel.",
   g:[{s:"mich", l:"Bib Gourmand", y:"2026", u:MI_BZ("vogele")},
      {s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ},
      {s:"fal", l:"88 Punkte", y:"2027", u:"https://www.falstaff.com/en/restaurants/voegele-bozen"}]},
  {n:"Löwengrube", lat:46.50035, lon:11.36062, al:["Loewengrube"], a:"Zollstange 3 / Piazza della Dogana 3", kinds:["fein","lokal"],
   s:"Moderne italienische Küche in der Altstadt, mittlere Preise.",
   g:[{s:"mich", l:"Empfehlung", y:"2027", u:MI_BZ("loewengrube")}]},
  {n:"Zur Kaiserkron", lat:46.49835, lon:11.3535, al:["Kaiserkron"], a:"Musterplatz 1 / Piazza della Mostra 1", kinds:["fein"],
   s:"Gehobene Mittelmeerküche im Palais Pock, mit großem Weinkeller.",
   g:[{s:"mich", l:"Empfehlung", y:"2026", u:MI_BZ("zur-kaiserkron")},
      {s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Laurin", lat:46.49797, lon:11.35693, al:["ConTanima","Parkhotel Laurin","Restaurant Laurin"], a:"Laurinstraße 4 (Parkhotel Laurin)", kinds:["fein"],
   s:"Restaurant im Parkhotel Laurin; im Glashaus im Garten das ConTanima mit Zutaten aus der Region.",
   g:[{s:"mich", l:"Empfehlung", y:"2026", u:MI_BZ("laurin")},
      {s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Marechiaro", lat:46.49398, lon:11.34154, a:"Bozen", kinds:["fein"],
   s:"Fisch und Meeresfrüchte, gehobene Preise.",
   g:[{s:"mich", l:"Empfehlung", y:"2026", u:MI_BZ("marechiaro")}]},
  {n:"Gries 13", lat:46.50331, lon:11.33406, a:"Gries, Bozen", kinds:["lokal"],
   s:"Neu im Michelin: italienische Küche im Stadtteil Gries.",
   g:[{s:"mich", l:"Empfehlung", y:"2026", u:MI_BZ("gries-13")}]},
  {n:"Weißes Rössl", lat:46.50092, lon:11.3568, al:["Cavallino Bianco","Weisses Rössl"], a:"Bindergasse 6", kinds:["lokal"],
   s:"Familiengeführtes Gasthaus mit Südtiroler Klassikern wie Speckknödeln und Tafelspitz, faire Preise.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Gasthaus Fink", lat:46.4985, lon:11.35291, al:["Fink"], a:"Mustergasse 9", kinds:["lokal"],
   s:"Einfache traditionelle Küche in einem historischen Haus der Fußgängerzone, abends auch Pizza.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Batzen Häusl", lat:46.50136, lon:11.35744, al:["Batzenhäusl"], a:"Andreas-Hofer-Straße 30", kinds:["bar","lokal"],
   s:"Brauhaus mit eigenem Bier, durchgehend Suppen, Pasta und Batzen-Fleck.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Il Corso", al:["Pizzeria Il Corso"], a:"Siegesplatz 44", kinds:["lokal"],
   s:"Neapolitanische Pizza mit langer Teigführung, gute Desserts.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Walter & Michi", al:["Walter & Michi Würstelstand","Würstelstand Walter & Michi"], a:"Goethestraße 7", kinds:["street"],
   s:"Würstelstand, bekannt für Currywurst.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]},
  {n:"Franziskaner Bäckerei", lat:46.5005, lon:11.35366, al:["Franziskanerbäckerei","Panificio Franziskaner"], a:"Franziskanergasse 3", kinds:["sweet","snack"],
   s:"Bäckerei mit herzhaftem Gebäck, Krapfen und Kuchen.",
   g:[{s:"gr", l:"Empfehlung", y:"2024", u:GR_BZ}]}
];
