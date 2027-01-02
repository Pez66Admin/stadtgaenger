/* ---------- Öffnungszeiten (Audit B1 Stufe 2) ----------
   Daten je Stadt und Ort-ID: [Zeiten im OSM-Format, Quelle, geprüft am (sonst gilt OH_AT)]. Nur Orte, deren Besuch wirklich drinnen stattfindet
   (Museen, Kirchen, Türme, Lokale). Plätze, Parks und Fassaden bekommen keine Zeiten.
   Format: Regeln mit „;“ getrennt, spätere Regeln überschreiben frühere für denselben Tag (wie bei OpenStreetMap).
   Eine Regel: [Zeitraum] [Wochentage] Zeiten|off, z. B. „Apr-Oct 09:00-18:00; Nov-Mar 10:00-17:00“ oder „Tu-Su 10:00-18:00; Th 10:00-20:00“.
   Zeitraum: „Apr-Oct“ oder mit Tag „Oct 19-Mar 31“. Feiertage sind nicht erfasst: alle Angaben sind Richtwerte. */
const OH_AT = { rt: "2026-12-30", fr: "2026-12-25", mu: "2026-12-15", ro: "2026-12-15", sb: "2026-12-15", ib: "2026-12-15", bz: "2026-12-15", gt: "2026-12-15", bx: "2026-12-25" };
const OH = {
  rt: {
    // Am Wochenende meist zu, Ausnahmen an Tagen mit Kreuzfahrtschiff
    2:  ["Mo-Fr 08:30-14:30", "https://www.bvibeacon.com/so-many-stories-in-a-dozen-cells/"],
    // BVI Tourism nennt auch Sa 9–13 Uhr, Fodor's ein geschlossenes Wochenende: vorsichtige Angabe
    7:  ["Mo-Fr 09:00-15:00", "https://www.bvitourism.com/about/historic-sites"]
  },
  fr: {
    // Besichtigung des Münsters außerhalb der Gottesdienste
    1:  ["Mo,Tu,Th,Fr 09:00-11:45,12:30-16:45; We 09:00-11:45,13:00-16:45; Sa 09:00-11:00,12:15-18:00; Su 13:30-19:30", "https://visit.freiburg.de/en/freiburg-muenster-cathedral"],
    12: ["Mo off; Tu-Su 10:00-17:00; Fr 10:00-19:00", "https://museen.freiburg.de/your-visit"],
    15: ["Mo off; Tu-Su 10:00-17:00; Tu 10:00-19:00", "https://museen.freiburg.de/your-visit"],
    16: ["Mo off; Tu-Su 10:00-17:00; Th 10:00-19:00", "https://museen.freiburg.de/your-visit"],
    17: ["Mo-Th 08:00-20:00; Fr,Sa 08:00-24:00; Su off", "https://visit.freiburg.de/en/markthalle-freiburg-market-place-freiburg"],
    20: ["Mo off; Tu-Su 10:00-17:00; Tu 10:00-19:00", "https://museen.freiburg.de/your-visit"],
    21: ["Mo off; Tu-Su 10:00-17:00; We 10:00-19:00", "https://museen.freiburg.de/your-visit"],
    39: ["Th-Sa 14:00-18:00; Mo-We,Su off", "https://visit.freiburg.de/en/uniseum-universitys-museum", "2027-01-02"],
    41: ["Tu-Su 11:00-17:00; Mo off", "https://visit.freiburg.de/en/peac-museum", "2027-01-02"],
  },
  mu: {
    3:  ["Mo-Su 08:00-20:00", "https://www.muenchen.de/int/en/sights/churches/cathedral-church-of-our-lady.html"],
    4:  ["Apr-Oct 09:00-19:30; Nov-Mar Mo-Fr 09:00-18:30; Nov-Mar Sa,Su 09:00-19:30", "https://www.muenchen.de/sehenswuerdigkeiten/kirchen-und-kloester/st-peter"],
    5:  ["Mo-Sa 08:00-20:00; Su off", "https://www.muenchen.de/sehenswuerdigkeiten/viktualienmarkt"],
    7:  ["Mo-Su 11:00-24:00", "https://www.muenchen.de/sehenswuerdigkeiten/bauwerke-und-denkmaeler/hofbraeuhaus"],
    9:  ["Mo,Fr 09:30-19:00; Tu-Th,Sa 07:30-19:00; Su 07:30-22:00", "https://www.muenchen.de/sehenswuerdigkeiten/kirchen-und-kloester/st-michael"],
    10: ["Apr 01-Oct 18 09:00-18:00; Oct 19-Mar 31 10:00-17:00", "https://www.muenchen.de/sehenswuerdigkeiten/residenz"],
    18: ["Tu,We 10:00-20:00; Th-Su 10:00-18:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/museen/alte-pinakothek"],
    19: ["Tu-Su 10:00-18:00; Th 10:00-20:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/museen/pinakothek-der-moderne"],
    20: ["Tu-Su 10:00-18:00; Th 10:00-20:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/museen/museum-brandhorst"],
    21: ["Tu-Su 10:00-18:00; Th 10:00-20:00; Mo off", "https://www.lenbachhaus.de/en/visit/plan-your-visit"],
    22: ["Tu-Su 10:00-19:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/ns-dokumentationszentrum"],
    23: ["Mo-Su 09:00-17:00", "https://www.deutsches-museum.de/en/museum-island/visit/opening-hours"],
    24: ["Apr 01-Oct 15 09:00-18:00; Oct 16-Mar 31 10:00-16:00", "https://www.schloss.bayern.de/deutsch/service/infomat/screen-pdf/nymphenburg_dt.pdf"],
    26: ["Tu-Su 10:00-18:00; Mo off", "https://www.bmw-welt.com/en/experience/exhibitions/exhibition_museum.html"],
    34: ["Mo-Fr 10:30-16:30; Sa 11:30-16:00; Su off", "https://www.weisse-rose-stiftung.de/white-rose-memorial-exhibition/directions-and-opening-hours/"],
    36: ["Tu-Su 10:00-18:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/museen/juedisches-museum-muenchen"],
    40: ["Tu-Su 10:00-17:00; Th 10:00-20:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/bayerisches-nationalmuseum"],
    41: ["Tu-Su 11:00-18:00; We 11:00-20:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/villa-stuck"],
    42: ["Mo-Su 11:00-24:00", "https://orte.muenchen.de/121350.html"],
    44: ["Mo-Th,Sa 09:30-19:00; Fr 09:30-19:30; Su off", "https://www.dallmayr.com/deen/opening-hours/delicatessen/"],
    45: ["Tu-Su 09:30-17:30; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/museen/museum-fuenf-kontinente"], // geprüft 2027-01-02
    46: ["Tu 10:00-20:00; We-Su 10:00-18:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/museen/museum-aegyptischer-kunst", "2027-01-02"],
    47: ["Tu-Sa 10:00-17:00; Su 10:00-19:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/museen/archaeologische-staatssammlung", "2027-01-02"],
    48: ["We-Su 10:00-18:00; Mo,Tu off", "https://www.muenchen.de/sehenswuerdigkeiten/museen/sammlung-schack", "2027-01-02"],
    49: ["Mo,We-Su 10:00-20:00; Tu off", "https://www.muenchen.de/sehenswuerdigkeiten/museen/haus-der-kunst", "2027-01-02"],
    50: ["Tu-Su 10:00-17:00; Th 10:00-20:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/top-sehenswuerdigkeiten/glyptothek", "2027-01-02"],
    51: ["Tu-Fr 09:00-17:00; Sa,Su 10:00-18:00; Mo off", "https://www.muenchen.de/sehenswuerdigkeiten/museen/museum-mensch-und-natur", "2027-01-02"],
    52: ["Mo-Su 09:00-17:00", "https://www.muenchen.de/sehenswuerdigkeiten/museen/deutsches-museum-verkehrszentrum", "2027-01-02"],
    53: ["Mo-Su 09:30-17:00", "https://www.muenchen.de/sehenswuerdigkeiten/museen/jagd-und-fischereimuseum", "2027-01-02"],
    54: ["Mo-Su 09:00-17:00", "https://www.muenchen.de/sehenswuerdigkeiten/tierpark-hellabrunn/besucherservice", "2027-01-02"],
    55: ["Mo-Su 10:00-18:00", "https://www.muenchen.de/sehenswuerdigkeiten/museen/fc-bayern-museum", "2027-01-02"],
    58: ["Mo-Su 06:30-19:30", "https://www.in-muenchen.de/locations/theatinerkirche-st-kajetan.html", "2027-01-02"]
  },
  ro: {
    6:  ["Tu-Su 12:00-17:00; Mo off", "https://www.alpen-guide.de/reisefuehrer/poi/holztechnisches-museum-rosenheim"],
    // Ausstellung „Römer – Gesichter eines Weltreiches“ bis 1.8.2027, danach neu prüfen
    8:  ["Mo-Su 10:00-17:00", "https://www.lokschuppen.de/fileadmin/filedownloads/Lok_Downloads/02_Ausstellung/Hauptflyer_Roemer_Internet.pdf"],
    19: ["Mo-Su off; Apr-Oct Sa,Su 10:00-16:00", "https://www.wwa-ro.bayern.de/wir/presse/doc/pm_saisonstartinn-museum2025.pdf"],
  },
  sb: {
    2:  ["Mo-Su 09:00-17:30", "https://salzburg.info/de/sehenswertes/top10/mozarts-geburtshaus"],
    6:  ["Mo,We-Su 10:00-17:00; Tu off; Jul-Aug 10:00-18:00", "https://www.domquartier.at/en/visit/ticket-prices-hours"],
    // Stiftsbäckerei: Mittwoch und Sonntag ohne belastbare Angabe, daher dort keine Regel (= unbekannt)
    10: ["Mo,Tu,Th,Fr 07:00-17:30; Sa 07:00-13:00", "https://www.salzburg-altstadt.at/en/business-directory/stiftsbackerei-st.peter_c_7908"],
    12: ["Jan-Apr 09:30-17:00; May-Sep 08:30-20:00; Oct-Dec 09:30-17:00", "https://salzburg-burgen.at/en/hohensalzburg-castle/plan-visit/openinghours"],
    21: ["Mo-Su 09:00-17:30", "https://salzburg.info/de/sehenswertes/museen/mozart-wohnhaus"],
    26: ["Mo-Fr 15:00-23:00; Sa,Su 14:30-23:00", "https://www.salzburg.info/de/reiseinfos/salzburg-a-z/augustiner-braeu-kloster-muelln_az_10811"],
    27: ["Mo-Su 09:00-17:00", "https://www.salzburg.info/de/reiseinfos/salzburg-a-z/haus-der-natur_az_15117"],
    31: ["Mo-Sa 09:00-22:00; Su 09:00-17:00", "https://www.falter.at/location/4309/red-bull-hangar-7"],
    32: ["Mo-Su 10:00-18:00", "https://www.brauwelt.at/en/oeffnungszeiten-museum/"],
    33: ["Mo-Su 09:00-17:00", "https://www.salzburg.info/de/sehenswertes/museen/orangerie-salzburg-panorama-welterbezentrum", "2027-01-02"],
    34: ["Tu-Su 09:00-17:00; Mo off", "https://salzburgmuseum.at/index.php?id=1833", "2027-01-02"],
    35: ["Tu-Su 10:00-18:00; Mo off", "https://www.salzburg.info/PDF/02_Sehenswertes/Sehenswuerdigkeiten.pdf", "2027-01-02"],
    36: ["Jan-Feb 09:00-16:30; Mar 09:00-17:30; Apr-Sep 09:00-18:00; Oct 09:00-17:30; Nov-Dec 09:00-16:30", "https://www.salzburg.info/PDF/02_Sehenswertes/Sehenswuerdigkeiten.pdf", "2027-01-02"],
  },
  ib: {
    3:  ["Mo-Su 10:00-17:00; Jun-Sep 10:00-20:00; Nov 15-Dec 23 10:00-20:00; Dec 31 10:00-20:00", "https://www.innsbruck.info/sehenswuerdigkeiten/i/stadtturm.html"],
    // Winterschließung 11.1.–7.2.2027
    7:  ["Mo-Su 09:00-17:00; Jan 11-Feb 07 off", "https://burghauptmannschaft.at/en/Businesses/Imperial-Palace-Innsbruck/Museum.html"],
    8:  ["Mo-Sa 09:00-17:00; Su 12:30-17:00", "https://www.innsbruck.info/en/sightseeing/i/court-church.html"],
    9:  ["Mo-Su 09:00-17:00", "https://www.innsbruck.info/sehenswuerdigkeiten/i/tiroler-volkskunstmuseum.html"],
    // Markthalle: Ende wochentags 18:00 oder 18:30 je nach Quelle, hier das frühere
    16: ["Mo-Fr 07:00-18:00; Sa 07:00-13:00; Su off", "https://www.innsbruck.info/shopping/i/markthalle-innsbruck.html"],
    22: ["Mo-Su 10:00-17:00; Nov off", "https://schlossambras-innsbruck.at/en/visit-tickets"],
    23: ["Jun-Oct 09:00-18:00; Nov-May We-Mo 09:00-17:00; Nov-May Tu off", "https://www.innsbruck.info/sehenswuerdigkeiten/i/bergisel-sprungschanze.html"],
    24: ["We-Mo 09:00-17:00; Tu off", "https://www.innsbruck.info/sehenswuerdigkeiten/i/das-tirol-panorama-mit-kaiserjaegermuseum.html"],
    29: ["Tu-Su 09:00-17:00; Mo off", "https://www.innsbruck.info/sehenswuerdigkeiten/i/zeughaus.html"],
    34: ["Tu-Su 10:00-18:00; Mo off", "https://www.audioversum.at/en/besucherinfo", "2027-01-02"],
    35: ["Tu-Su 11:00-18:00; Th 11:00-20:00; Mo off", "https://www.innsbruck.info/sehenswuerdigkeiten/i/taxispalais-kunsthalle-tirol.html", "2027-01-02"],
  },
  bz: {
    5:  ["Tu-Su 10:00-18:00; Mo off; Jul-Aug Mo 10:00-18:00; Dec Mo 10:00-18:00", "https://www.iceman.it/en/opening-times-and-fees-2/"],
    // Merkantilmuseum: Winter 2026/27 laut neuester Angabe nur vormittags; Samstag unklar (= keine Regel)
    8:  ["Mo-Fr 10:00-12:30; Su off", "https://www.suedtirolerland.it/de/highlights/museen-ausstellungen/merkantilmuseum-bozen/"],
    9:  ["Tu-Su 10:00-18:00; Mo off", "https://www.natura.museum/de/museumsbesuch-planen/oeffnungszeiten-preise/"],
    12: ["Tu-Su 10:00-18:00; Th 10:00-22:00; Mo off", "https://www.museion.it/en/pages/5355-visit"],
    14: ["Tu-Su 10:00-18:00; Nov 03-Mar 14 Tu-Su 10:00-17:00; Mo off", "https://www.runkelstein.info/en/runkelstein-castle-hours-and-prices"],
    19: ["Mo-Sa 06:30-22:45; Su 07:10-22:45", "https://maps.adac.de/poi/rittner-seilbahn-bozen"],
    // MMM Firmian: Saison 2026 vom 15.3. bis 8.11., Start 2027 am dritten Sonntag im März (21.3.)
    24: ["Mo-Su off; Mar 21-Nov 08 Fr-We 10:00-18:00", "https://www.messner-mountain-museum.it/en/firmian/visit/"],
    28: ["Dec 01-Jan 08 Tu-Su 10:00-16:00; Mar 01-Jun 02 Tu-Su 10:00-18:00; Mo off", "https://www.suedtirolerland.it/en/highlights/museums-and-exhibitions/bolzano-municipal-museum/", "2027-01-02"],
    30: ["Mo-Su off; Sa 09:30-19:30", "https://www.suedtirolerland.it/de/highlights/museen-ausstellungen/stiftung-antonio-dalle-nogare/", "2027-01-02"],
  },
  bx: {
    // Stadtmuseum: Schließung 4.1. bis 1.3.2027
    3:  ["Tu-Su 10:00-17:00; Mo off; Jan 04-Mar 01 off", "https://www.brusselsmuseums.be/assets/files/Brussels-Museums_Guide-des-musees-2026_BAT-web.pdf"],
    12: ["Tu-Su 10:00-18:00; Mo off", "https://www.brusselsmuseums.be/assets/files/Brussels-Museums_Guide-des-musees-2026_BAT-web.pdf"],
    // MIM: Ende am Wochenende je nach Quelle 17:00 oder 18:00, hier das frühere
    15: ["Tu-Fr 09:30-17:00; Sa,Su 10:00-17:00; Mo off", "https://www.brusselsmuseums.be/assets/files/Brussels-Museums_Guide-des-musees-2026_BAT-web.pdf"],
    16: ["Tu-Fr 09:30-17:00; Sa,Su 10:00-18:00; Mo off", "https://www.brusselsmuseums.be/assets/files/Brussels-Museums_Guide-des-musees-2026_BAT-web.pdf"],
    17: ["Tu-Fr 10:00-17:00; Sa,Su 11:00-18:00; Mo off", "https://www.brusselsmuseums.be/assets/files/Brussels-Museums_Guide-des-musees-2026_BAT-web.pdf"],
    18: ["Tu-Fr 10:00-17:00; Sa,Su 11:00-18:00; Mo off", "https://www.brusselsmuseums.be/assets/files/Brussels-Museums_Guide-des-musees-2026_BAT-web.pdf"],
    // Flohmarkt auf der Place du Jeu de Balle
    24: ["Mo-Fr 09:00-14:00; Sa,Su 09:00-15:00", "https://markets.brussels.be/markets/place-du-jeu-de-balle-market"],
    30: ["We,Fr-Su 11:00-19:00; Th 11:00-22:00; Mo,Tu off", "https://tarifs.org/en/news/kanal-centre-pompidou-opens-brussels-28-november-2026-ticket-prices-hours-exhibitions"],
    33: ["Mo 13:00-18:00; Tu-Fr 09:00-18:00; Sa,Su 10:00-18:00", "https://visiting.europarl.europa.eu/en/visitor-offer/brussels/parlamentarium"],
    34: ["Mo 13:00-18:00; Tu-Fr 09:00-18:00; Sa,Su 10:00-18:00", "https://historia-europa.ep.eu/en"],
    35: ["Tu-Fr 09:30-17:00; Sa,Su 10:00-18:00; Mo off", "https://www.brusselsmuseums.be/assets/files/Brussels-Museums_Guide-des-musees-2026_BAT-web.pdf"],
    37: ["Tu-Fr 14:00-17:30; Sa,Su 11:00-17:30; Mo off", "https://www.visitonsbruxelles.com/musee-horta"],
    // Cantillon: samstags nur Führungen mit Buchung, darum hier nur die freien Besuchstage
    42: ["Mo,Tu,Th,Fr 10:00-16:00; We,Su off", "https://travel-to-belgium.com/2026-05-03-belgian-beer-guide-english-speakers/"],
    // Atomium: Winterschließung 18.1. bis 5.2.2027
    43: ["Mo-Su 10:00-18:00; Jan 18-Feb 05 off", "https://brussels-tours.org/atomium-tickets/"],
    46: ["Apr-Oct 09:00-17:30; Nov-Mar 09:00-16:30", "https://www.thetripverdict.com/basilica-of-the-sacred-heart-brussels"],
    47: ["Tu-Su 10:00-17:00; Mo off", "https://www.brusselsmuseums.be/assets/files/Brussels-Museums_Guide-des-musees-2026_BAT-web.pdf"],
    49: ["Sa 10:00-17:00; Su-Fr off", "https://cauchie.be/"],
    50: ["Mo-We off; Th 13:00-18:00; Fr 11:00-18:00; Sa,Su 10:00-18:00", "https://maisonhannon.be/en/node/34"],
    51: ["Tu-Fr 09:30-17:00; Sa,Su 10:00-17:00; Mo off", "https://artandhistory.museum/en/practical-information", "2027-01-02"],
    52: ["Mo-Fr 10:00-17:00; Sa,Su 10:00-18:00", "https://www.autoworld.be/en/plan-your-visit", "2027-01-02"],
    53: ["Tu-Su 09:00-17:00; Mo off", "https://klm-mra.be/en/plan-your-visit/opening-hours", "2027-01-02"],
    54: ["Tu-Su 10:00-18:00; Mo off", "https://www.bozar.be/en/opening-hours", "2027-01-02"],
    56: ["Mo-Su 11:00-19:00; Jan 18-Jan 22 off", "https://designmuseum.brussels/en/?p=7952", "2027-01-02"],
    57: ["Tu-Su 11:00-18:00; Mo off", "https://villaempain.com/en/contact/", "2027-01-02"],
    58: ["Mo,We-Fr 14:00-17:30; Sa 13:00-17:30; Su 10:00-17:30; Tu off", "https://www.museumvanbuuren.be/en/visit", "2027-01-02"],
  },
  mk: {
    36: ["Mo-Th 09:00-17:00; Fr-Su 09:00-18:30", "https://malaysia-traveller.com/melaka-submarine-museum.html", "2027-01-02"],
  },
  gt: {
    1:  ["Mo-Su 09:00-17:00", "https://www.timeout.com/penang/attractions/khoo-kongsi"],
    // Blaue Villa: Einlass nur mit Buchung, höchstens 10 Gäste pro Stunde
    10: ["Mo-Su 11:00-18:00", "https://www.cheongfatttzemansion.com/discover/daily-tours/"],
    // Quellen nennen 17:00 oder 17:30 als Ende, hier das frühere
    11: ["Mo-Su 09:30-17:00", "https://timeout.com/penang/museums/pinang-peranakan-mansion"],
    37: ["Mo-Su 08:30-17:30", "https://www.malaysia-traveller.com/kek-lok-si.html"],
    52: ["Mo-Su 12:00-22:30", "https://www.suffolkhouse.com.my/blog/suffolk-house-penang-history-georgian-mansion-heritage", "2027-01-02"],
    53: ["Mo-Su 10:00-18:00", "https://newswav.com/article/top-10-museums-in-penang-2026-A2607_mgpAq9", "2027-01-02"],
    54: ["Mo-Su 09:00-18:00", "https://newswav.com/article/top-10-museums-in-penang-2026-A2607_mgpAq9", "2027-01-02"],
  },
};
function ohOf(p, cid){ cid = cid || S.city?.id; const e = p && OH[cid]?.[p.id]; return e ? {oh:e[0], src:e[1], at:e[2] || OH_AT[cid]} : null; }

const OH_DAYS = ["Su","Mo","Tu","We","Th","Fr","Sa"], OH_MON = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];
// Zeitspannen des Tages d als [[von,bis],…] in Minuten (bis kann über 1440 liegen), [] = geschlossen, null = keine Regel passt
function ohSpans(oh, d){
  if (!oh) return null; if (/^\s*24\/7\s*$/.test(oh)) return [[0,1440]];
  const md = d.getMonth()*100 + d.getDate(), day = OH_DAYS[d.getDay()];
  const inRange = (sel) => { // „Apr-Oct“, „Oct 19-Mar 31“, „Dec“
    const m = sel.match(/^([A-Z][a-z]{2})(?: (\d{1,2}))?(?:-([A-Z][a-z]{2})(?: (\d{1,2}))?)?$/); if (!m) return null;
    const a = OH_MON.indexOf(m[1])*100 + (m[2] ? +m[2] : 1), bm = m[3] || m[1], b = OH_MON.indexOf(bm)*100 + (m[4] ? +m[4] : 31);
    return a <= b ? (md >= a && md <= b) : (md >= a || md <= b); };
  const inDays = (spec) => spec.split(",").some(part => { const [a,b] = part.split("-");
    if (!b) return a === day; const ia = OH_DAYS.indexOf(a), ib = OH_DAYS.indexOf(b), id = OH_DAYS.indexOf(day);
    return ia <= ib ? (id >= ia && id <= ib) : (id >= ia || id <= ib); });
  let res = null;
  for (let rule of oh.split(";")){
    rule = rule.trim(); if (!rule) continue;
    const m = rule.match(/^(?:((?:[A-Z][a-z]{2})(?: \d{1,2})?(?:-[A-Z][a-z]{2}(?: \d{1,2})?)?) )?(?:((?:Mo|Tu|We|Th|Fr|Sa|Su)(?:[-,](?:Mo|Tu|We|Th|Fr|Sa|Su))*) )?(off|closed|[\d:,\- ]+)$/);
    if (!m) continue;
    if (m[1] && !inRange(m[1])) continue;
    if (m[2] && !inDays(m[2])) continue;
    if (/off|closed/.test(m[3])){ res = []; continue; }
    res = m[3].split(",").map(s => s.trim().match(/^(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/)).filter(Boolean)
      .map(t => { const a = +t[1]*60 + +t[2]; let b = +t[3]*60 + +t[4]; if (b <= a) b += 1440; return [a,b]; });
  }
  return res;
}
// Datum + Minute eines Tour-Zeitpunkts (Minuten ab Mitternacht des Planungstags, auch über 1440)
function ohAt(min, base){ const d = new Date(base || Date.now()); d.setHours(0,0,0,0); d.setDate(d.getDate() + Math.floor(min/1440)); return [d, ((min%1440)+1440)%1440]; }
// Ist Ort p bei Ankunft arr (Tour-Minute) offen und bleibt es noch mindestens need Minuten? true/false, null = keine Daten
function ohOpenAt(p, arr, need){
  const o = ohOf(p); if (!o) return null;
  const [d, m] = ohAt(arr), sp = ohSpans(o.oh, d); if (sp === null) return null;
  need = need ?? Math.min(visitMin(p), 45);
  return sp.some(([a,b]) => m >= a && m + need <= b);
}
// Ist p irgendwann zwischen t0 und t1 (Tour-Minuten) offen? false = den ganzen Zeitraum zu
function ohOpenBetween(p, t0, t1){
  const o = ohOf(p); if (!o) return null;
  for (let day = Math.floor(t0/1440); day <= Math.floor(t1/1440); day++){
    const [d] = ohAt(day*1440), sp = ohSpans(o.oh, d); if (sp === null) return null;
    if (sp.some(([a,b]) => day*1440 + b > t0 + 30 && day*1440 + a < t1)) return true; }
  return false;
}
// Prüft eine geplante Reihenfolge: keine Station mit bekannten Zeiten darf bei Ankunft geschlossen sein (außer ausgenommene)
function ohFits(start, order, t0, skip){
  if (!order.some(p => ohOf(p))) return true;
  let t = t0, prev = start;
  for (const p of order){ t += leg(prev, p).min; if (!(skip && skip.has(p.id)) && ohOpenAt(p, t) === false) return false; t += visitMin(p); prev = p; }
  return true;
}
// Lesbare Fassung: „Di–So 10–18 Uhr · Do 10–20 Uhr · Mo geschlossen“
function ohText(oh){
  const DE = {Mo:"Mo",Tu:"Di",We:"Mi",Th:"Do",Fr:"Fr",Sa:"Sa",Su:"So"}, MON = {Jan:"Jan.",Feb:"Feb.",Mar:"März",Apr:"Apr.",May:"Mai",Jun:"Juni",Jul:"Juli",Aug:"Aug.",Sep:"Sept.",Oct:"Okt.",Nov:"Nov.",Dec:"Dez."};
  const tm = s => s.replace(/^0(?=\d)/, "").replace(/:00$/, "").replace(":", ".");
  return oh.split(";").map(r => r.trim()).filter(Boolean).map(r => r
    .replace(/\b(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)(?: (\d{1,2})(?![\d:]))?/g, (_, m, d) => d ? `${+d}. ${MON[m]}` : MON[m])
    .replace(/^(.*?)\b(Mo-Su) /, "$1täglich ")
    .replace(/\b(Mo|Tu|We|Th|Fr|Sa|Su)\b/g, d => DE[d]).replace(/(?<!\d)-|-(?!\d)/g, "–")
    .replace(/(\d{1,2}:\d{2})-(\d{1,2}:\d{2})/g, (_, a, b) => `${tm(a)}–${tm(b)}`)
    .replace(/(\d)(,|$)/g, "$1 Uhr$2").replace(/\b(off|closed)\b/, "geschlossen").replace(/,(\S)/g, ", $1")
  ).reduce((acc, t, i, arr) => i===0 && t==="täglich geschlossen" && arr.length>1 ? acc : acc.concat(t), [])
   .join(" · ") + (/^Mo-Su (off|closed)\b/.test(oh.trim()) && oh.includes(";") ? " · sonst geschlossen" : "");
}
// Kasten in der Ortsansicht
function ohHTML(p){
  const o = ohOf(p); if (!o) return "";
  const [d, m] = ohAt(new Date().getHours()*60 + new Date().getMinutes()), sp0 = ohSpans(o.oh, d), sp = sp0 || [];
  const cur = sp.find(([a,b]) => m >= a && m < b), next = sp.find(([a]) => a > m), hh = x => x === 1440 ? "24:00" : fmtClock(x % 1440);
  const now = sp0 === null ? `<b>Für heute keine Angabe</b>` : cur ? `<b style="color:var(--teal)">Jetzt geöffnet</b> bis ${hh(cur[1])} Uhr` : next ? `<b>Jetzt geschlossen</b>, öffnet heute um ${hh(next[0])} Uhr` : `<b>Heute geschlossen</b>`;
  const at = o.at ? new Date(o.at).toLocaleDateString("de-DE", {month:"2-digit", year:"numeric"}) : "";
  let host = ""; try { host = new URL(o.src).hostname.replace(/^www\./, ""); } catch(e){}
  return `<div class="note ohbox" style="margin:0 0 12px;padding:10px 12px;border:1px solid var(--line);border-radius:12px">🕒 ${now}<br>${esc(ohText(o.oh))}
    <br><span style="font-size:.85em">Richtwert, Stand ${at}, Feiertage abweichend · Quelle: <a href="${esc(o.src)}" target="_blank" rel="noopener">${esc(host)}</a></span></div>`;
}
