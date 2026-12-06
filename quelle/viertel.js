/* ---------- 20. Stadtteile: Karte mit farbigen Vierteln auf der Stadt-Seite, Viertel-Blatt, Tour und Entdecken nur in gewählten Vierteln ----------
   Daten je fertiger Stadt in city.areas = [{k, n, c, s, x, tags, top, poly:[[lat,lon],…], far?, ids?}].
   Zugehörigkeit eines Orts: Punkt in Fläche (plus optionale ids). Texte werden vorab eingesprochen (Schlüssel <stadt>-area-<k>).
   Kosten: keine. Die Flächen sind feste Daten in der App, die Karte ist OpenStreetMap wie überall. */
{ const st = document.createElement("style"); st.textContent = `
.arsec .armap{position:relative;height:260px;border-radius:14px;overflow:hidden;border:1px solid var(--line);margin:10px 0 0;isolation:isolate;z-index:0;background:var(--surface2)}
.arsec .armap .leaflet-container{position:absolute;inset:0}
.arlist{border:1px solid var(--line);border-radius:14px;background:var(--surface);margin-top:10px;overflow:hidden}
.arlist .sub{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);padding:10px 12px 4px;border-top:1px solid var(--line)}
.arrow{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;border-top:1px solid var(--line);background:none;color:var(--ink);font:inherit;padding:10px 12px;cursor:pointer}
.arlist > .arrow:first-child,.arlist .sub + .arrow{border-top:0}
.arrow .sw{width:12px;height:12px;border-radius:4px;flex:none;background:var(--ac)}
.arrow .tx{flex:1;min-width:0}
.arrow .tx b{display:block;font-size:.97rem}
.arrow .tx span{display:block;font-size:.8rem;color:var(--muted);line-height:1.35;margin-top:1px}
.arrow .n{font-size:.78rem;color:var(--muted);white-space:nowrap}
.arrow .pl{width:32px;height:32px;border-radius:50%;border:1px solid var(--line);display:flex;align-items:center;justify-content:center;flex:none;background:var(--surface);color:var(--ink);font-size:.72rem;padding:0}
.arlabel.leaflet-tooltip{background:var(--surface);color:var(--ink);border:1px solid var(--ac);border-radius:8px;padding:1px 6px;font:700 11px Inter,system-ui,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.2)}
.arlabel.leaflet-tooltip:before{display:none}
#arSheet .ah{display:flex;align-items:center;gap:10px;margin:2px 0 6px}
#arSheet .ah .sw{width:14px;height:14px;border-radius:4px;background:var(--ac);flex:none}
#arSheet .ah h3{flex:1;font-size:1.25rem;margin:0;line-height:1.2}
#arSheet .tags{display:flex;flex-wrap:wrap;align-items:center;gap:5px;margin:0 0 10px}
#arSheet .tags .btn{margin-right:4px}
#arSheet .tags span{font-size:.75rem;padding:3px 8px;border-radius:6px;background:var(--surface2);color:var(--muted)}
#arSheet .armini{position:relative;height:170px;border-radius:12px;overflow:hidden;border:1px solid var(--line);isolation:isolate;z-index:0;background:var(--surface2)}
#arSheet .armini .leaflet-container{position:absolute;inset:0}
#arSheet .prose p{margin:10px 0 0;line-height:1.55}
#arSheet .lbl{font-size:.75rem;letter-spacing:.08em;text-transform:uppercase;color:var(--muted);margin:16px 0 4px}
.artop{display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;border-bottom:1px solid var(--line);background:none;color:var(--ink);font:inherit;padding:8px 0;cursor:pointer}
.artop .nm{width:24px;height:24px;border-radius:50%;background:var(--ac);color:#fff;font-size:.75rem;font-weight:700;display:flex;align-items:center;justify-content:center;flex:none}
.artop b{display:block;font-size:.95rem}.artop span{display:block;font-size:.78rem;color:var(--muted)}
#arSheet .acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:14px}
.arnum{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;border:2px solid #fff;color:#fff;font:700 11px/1 Inter,system-ui,sans-serif;box-shadow:0 1px 3px rgba(0,0,0,.35);box-sizing:border-box}
.wochips{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.wochips button{border:1px solid var(--line);background:var(--surface);color:var(--ink);border-radius:999px;padding:6px 11px;font:inherit;font-size:.85rem;display:inline-flex;align-items:center;gap:6px}
.wochips button i{width:9px;height:9px;border-radius:3px;background:var(--ac)}
.wochips button[aria-pressed="true"]{background:var(--teal);border-color:var(--teal);color:var(--teal-ink);font-weight:600}
.wochips button[aria-pressed="true"] i{outline:1.5px solid var(--teal-ink)}
.fsum .arsum{color:var(--ink)}
.fsum .arsum i{display:inline-block;width:8px;height:8px;border-radius:3px;background:var(--ac);margin-right:2px}
.fsum .arsum button{border:0;background:none;color:var(--teal);font:inherit;font-weight:600;padding:0 0 0 4px}`; document.head.appendChild(st); }

/* ---- Daten: George Town und Malakka ---- */
GT.areas = [
{k:"kolonial", n:"Kolonialviertel & Esplanade", c:"#3B6BAE", s:"Fort Cornwallis, Padang, Blaue Villa, E&O", tags:["Briten","Am Meer","Abends schön"], top:[6,7,8,10,30],
 poly:[[5.4255,100.3312],[5.4255,100.3380],[5.4232,100.3432],[5.4218,100.3462],[5.4178,100.3470],[5.4178,100.3440],[5.4192,100.3430],[5.4194,100.3385],[5.4200,100.3370],[5.4200,100.3312]],
 x:`Hier begann George Town. 1786 ging Francis Light an der Nordostspitze der Insel an Land, dort, wo heute Fort Cornwallis steht. Rund um den Padang, die große Wiese am Meer, bauten die Briten ihr Machtzentrum: das Rathaus von 1880, die City Hall von 1903, Kirchen, Clubs und Ämter.

Weiter westlich stehen die St. George's Church, die Kathedrale und das Staatsmuseum. An der Leith Street leuchtet die indigoblaue Villa des Cheong Fatt Tze, und am Ufer liegt das Eastern & Oriental Hotel von 1885.

Das Viertel ist weitläufiger und grüner als der Rest der Altstadt. Am schönsten ist es am späten Nachmittag, wenn an der Esplanade eine Brise vom Meer weht und Familien am Wasser spazieren gehen.`},
{k:"indien", n:"Little India & Straße der Harmonie", c:"#D25F48", s:"Kapitan-Keling-Moschee, Hindu-Tempel, Kuan Yin, Beach Street", tags:["Tempel","Einkaufen","Vormittags"], top:[2,4,3,19,11],
 poly:[[5.4200,100.3370],[5.4194,100.3385],[5.4192,100.3430],[5.4178,100.3440],[5.4160,100.3440],[5.4160,100.3370]],
 x:`Zwischen der Beach Street und der Jalan Masjid Kapitan Keling schlägt das indische Herz von George Town. Seit über 200 Jahren handeln hier Menschen aus Südindien, vor allem Tamilen. In den Läden rund um die Lebuh Pasar und die Queen Street hängen Saris, es duftet nach Jasmin und Gewürzen, und aus den Musikläden klingen Tamil- und Bollywood-Hits.

Die Jalan Masjid Kapitan Keling nennt man auch Straße der Harmonie. Hier stehen eine Moschee, ein Hindu-Tempel, ein chinesischer Tempel und eine Kirche nur wenige Schritte voneinander entfernt.

An der Beach Street, die früher direkt am Ufer lag, bauten die Banken ihre prächtigen Filialen. Dazwischen liegt das grüne Pinang Peranakan Mansion. Am lebendigsten ist das Viertel am Vormittag, wenn die Läden öffnen.`},
{k:"clan", n:"Armenian Street & Clan-Jetties", c:"#B0447A", s:"Khoo Kongsi, Wandbilder, Sun-Yat-sen-Museum, Chew Jetty", tags:["Clanhäuser","Street Art","Früh kommen"], top:[1,13,14,12,16],
 poly:[[5.4160,100.3355],[5.4160,100.3440],[5.4150,100.3448],[5.4108,100.3440],[5.4108,100.3395],[5.4132,100.3388],[5.4132,100.3355]],
 x:`Dieses Viertel gehört den chinesischen Clans. Die Armenian Street ist nach armenischen Händlern benannt, die hier Anfang des 19. Jahrhunderts lebten. Ab der Mitte des Jahrhunderts zogen chinesische Familien ein. Rundherum bauten die Clans, also Familien mit demselben Nachnamen, ihre prächtigen Tempel und Versammlungshäuser, allen voran die Khoo Kongsi.

1910 sammelte Sun Yat-sen in einem Haus an der Armenian Street Geld für die Revolution in China. Heute ist die Gegend bekannt für ihre Wandbilder, etwa die Kinder auf dem Fahrrad von Ernest Zacharevic.

Ein paar Minuten östlich stehen an der Weld Quay die Clan-Jetties: Holzhäuser auf Stelzen über dem Wasser, gebaut von Einwanderern aus Fujian. Komm früh am Morgen, bevor die Reisegruppen eintreffen.`},
{k:"love", n:"Love Lane & Penang Road", c:"#D99A12", s:"Cafés, Garküchen an der Chulia Street, Chowrasta-Markt", tags:["Cafés & Bars","Streetfood","Abends"], top:[26,20,22,48,44],
 poly:[[5.4200,100.3312],[5.4200,100.3370],[5.4160,100.3370],[5.4160,100.3312]],
 x:`Westlich der Straße der Harmonie wird die Altstadt kleinteiliger und lässiger. In der Love Lane und der Muntri Street stehen restaurierte Ladenhäuser mit Cafés, Bars und Gästehäusern. Woher der Name Love Lane kommt, weiß niemand genau, und gerade das macht die Geschichten darüber so beliebt.

Die Lebuh Chulia ist die Straße der Rucksackreisenden und abends voller Garküchen. In der Rope Walk drehten im 19. Jahrhundert Seilmacher Taue für die Schiffe, heute gibt es dort Trödel und kleine Cafés.

Am westlichen Rand verläuft die Penang Road mit dem Chowrasta-Markt von 1890 und bekannten Imbissen. Am besten kommst du am frühen Abend, wenn die Garküchen öffnen.`},
{k:"komtar", n:"Komtar & Hin Bus Depot", c:"#7657B3", s:"Aussicht von The Top, Sia Boey, Kunst im alten Busdepot", tags:["Modern","Aussicht","Street Art"], top:[31,47,32,46],
 poly:[[5.4175,100.3262],[5.4175,100.3312],[5.4160,100.3312],[5.4160,100.3355],[5.4132,100.3355],[5.4105,100.3355],[5.4105,100.3262]],
 x:`Am Rand der Altstadt beginnt das moderne George Town. Der Komtar-Turm aus den 1980er Jahren ist das höchste Gebäude Penangs. Für seinen Bau mussten viele alte Straßen weichen. Von der Plattform The Top ganz oben überblickst du die ganze Stadt bis zum Festland.

Zu Füßen des Turms liegt Sia Boey, auf Hokkien das Ende der Stadt. Der alte Markt am Prangin-Kanal ist seit 2019 ein archäologischer Park.

Ein paar Straßen weiter zeigt das Hin Bus Depot die junge Seite der Stadt: Im früheren Busdepot von 1947 gibt es heute Wandbilder, Ausstellungen und am Wochenende einen Kreativmarkt. Gut für den Nachmittag oder einen Sonnenuntergang über den Dächern.`},
{k:"tikus", n:"Pulau Tikus & Gurney Drive", c:"#138A66", far:1, s:"Thai- und Burma-Tempel, Hawker-Zentrum am Meer", tags:["Tempel","Streetfood","Grab oder Bus"], top:[34,35,36],
 poly:[[5.4395,100.3070],[5.4395,100.3175],[5.4290,100.3175],[5.4290,100.3070]],
 x:`Nordwestlich der Altstadt liegt Pulau Tikus, ein ruhiges, wohlhabendes Wohnviertel. Der Name bedeutet Ratteninsel und stammt von einer kleinen Felseninsel vor der Küste.

Anfang des 19. Jahrhunderts siedelten sich hier katholische Eurasier, Burmesen und Thais an. Deshalb stehen bis heute zwei buddhistische Tempel direkt gegenüber: der burmesische Dhammikarama-Tempel von 1803 und der thailändische Wat Chaiyamangalaram mit seinem rund 33 Meter langen liegenden Buddha.

Ein paar Minuten weiter liegt Gurney Drive, die Uferpromenade mit Einkaufszentren und einem der bekanntesten Hawker-Zentren der Insel. Von der Altstadt kommst du mit Grab oder Bus in etwa 15 Minuten hin.`},
{k:"huegel", n:"Penang Hill & Air Itam", c:"#5B8A28", far:1, s:"Standseilbahn, Kek Lok Si, Botanischer Garten", tags:["Ausflug","Halber Tag","Grab oder Bus"], top:[37,38,39,49],
 poly:[[5.4420,100.2620],[5.4420,100.3020],[5.4300,100.3020],[5.3960,100.2800],[5.3960,100.2620]],
 x:`Im Inselinneren steigen grüne Hügel auf, ein Ausflug für einen halben Tag. Auf den Penang Hill, malaiisch Bukit Bendera, fährt seit 1923 eine Standseilbahn. Oben ist es einige Grad kühler, und du blickst über die ganze Stadt bis zum Festland.

Am Fuß des Hügels liegt in Air Itam Kek Lok Si, eine der größten buddhistischen Tempelanlagen Südostasiens, mit ihrer siebenstöckigen Pagode. In einem Tal weiter nördlich liegt der Botanische Garten von 1884, und an der Jalan Waterfall der Tempel der Chettiar, das Ziel der großen Thaipusam-Prozession.

Die Orte liegen weit auseinander. Nimm am besten Grab oder den Bus und plane genug Zeit ein.`},
];
MK.areas = [
{k:"hollaendisch", n:"Holländischer Platz & St.-Pauls-Hügel", c:"#D25F48", s:"Christ Church, Stadthuys, A Famosa, Museen", tags:["Kolonial","Museen","Früh kommen"], top:[1,2,3,4,5],
 poly:[[2.1958,102.2495],[2.1950,102.2492],[2.1946,102.2484],[2.1944,102.2478],[2.1930,102.2462],[2.1915,102.2440],[2.1895,102.2450],[2.1895,102.2528],[2.1948,102.2528]],
 x:`Östlich des Flusses liegt das alte Machtzentrum Malakkas. Hier stand der Palast der Sultane. Nach 1511 bauten die Portugiesen ihre Festung A Famosa, und ab 1641 regierten die Niederländer vom Stadthuys aus.

Rund um den Holländischen Platz leuchten Christ Church und das Stadthuys in kräftigem Rot. Dahinter führt eine Treppe auf den St.-Pauls-Hügel, mit der Ruine der portugiesischen Kirche und weitem Blick bis zum Meer.

Am Fuß des Hügels stehen das letzte Tor der Festung, der Nachbau des Sultanspalasts und mehrere Museen, am Fluss das Seefahrtsmuseum mit dem Nachbau der Flor de la Mar. Komm früh am Morgen, bevor die Hitze und die Reisebusse kommen.`},
{k:"jonker", n:"Jonker Street & Chinatown", c:"#D99A12", s:"Nachtmarkt, Peranakan-Häuser, Straße der Harmonie", tags:["Nachtmarkt Fr bis So","Peranakan","Tempel"], top:[8,9,12,10,31],
 poly:[[2.2010,102.2455],[2.2010,102.2492],[2.1958,102.2495],[2.1950,102.2492],[2.1946,102.2484],[2.1944,102.2478],[2.1930,102.2462],[2.1935,102.2450]],
 x:`Westlich des Flusses liegt das alte Wohn- und Handelsviertel mit rund 600 historischen Häusern. Die Jonker Street, offiziell Jalan Hang Jebat, ist seine bekannteste Straße. Freitags bis sonntags wird sie abends zum großen Nachtmarkt.

Parallel dazu verläuft die Heeren Street. Dort lebten reiche Peranakan-Familien in prächtigen Stadthäusern, wie du im Baba-Nyonya-Museum sehen kannst.

An der Jalan Tokong und der Jalan Tukang Emas, der Straße der Goldschmiede, stehen der Cheng-Hoon-Teng-Tempel, die Kampung-Kling-Moschee und ein Hindu-Tempel nur wenige Schritte voneinander entfernt. Darum heißt dieser Abschnitt auch Straße der Harmonie. Tagsüber ist es ruhiger und besser für Fotos, am Wochenende abends voll und laut.`},
{k:"bukit", n:"Little India & Bukit China", c:"#138A66", s:"Indische Läden, Chinesenhügel, St.-Peters-Kirche", tags:["Alltag","Aussicht","Früh oder spät"], top:[18,19,32,17,30],
 poly:[[2.1958,102.2495],[2.1948,102.2528],[2.1945,102.2610],[2.2040,102.2610],[2.2040,102.2510]],
 x:`Nordöstlich des Holländischen Platzes wird Malakka alltäglicher. An der Jalan Bendahara liegt ein kleines, lebendiges Little India mit Stoffläden, Gewürzen und Banana-Leaf-Restaurants.

Dahinter erhebt sich Bukit China, der Chinesenhügel. Der Legende nach schenkte der Sultan ihn im 15. Jahrhundert der chinesischen Prinzessin Hang Li Po. Heute ist er mit über 12.000 Gräbern einer der größten chinesischen Friedhöfe außerhalb Chinas und zugleich ein Park für Jogger. Am Fuß des Hügels liegen der kleine Sam-Po-Kong-Tempel und der Brunnen der Prinzessin.

Weiter nördlich steht die St.-Peters-Kirche von 1710, die älteste noch genutzte katholische Kirche Malaysias. Komm früh am Morgen oder am späten Nachmittag, dann ist es auf dem Hügel angenehm.`},
{k:"morten", n:"Kampung Morten", c:"#3B6BAE", s:"Malaiisches Dorf mit Holzhäusern am Fluss", tags:["Ruhig","Am Fluss","Abends schön"], top:[15],
 poly:[[2.2010,102.2470],[2.2072,102.2470],[2.2072,102.2530],[2.2040,102.2510],[2.2010,102.2492]],
 x:`Flussaufwärts, etwa eine Viertelstunde zu Fuß von der Jonker Street, liegt Kampung Morten, ein malaiisches Dorf mitten in der Stadt. Benannt ist es nach dem britischen Beamten Frederick Morten, der 1920 das Land für die Siedlung bereitstellte.

Die Holzhäuser stehen auf Stelzen, mit steilen Dächern und geschnitzten Giebeln. In der Villa Sentosa zeigt eine Familie ihr fast hundert Jahre altes Haus als privates Museum.

Der schönste Weg hierher führt am Fluss entlang, vorbei an Wandbildern und Cafés. Abends sind die Häuser beleuchtet, und die Ausflugsboote ziehen vorbei. Denk daran, dass hier Menschen wohnen, und sei leise und respektvoll.`},
];

/* ---- Grundfunktionen ---- */
const AREAS = () => S.city?.areas || [];
const areaByK = k => AREAS().find(a => a.k===k);
const arKey = a => S.city.id + "-area-" + a.k;
function inPoly(lat, lon, poly){ let inside = false;
  for (let i = 0, j = poly.length-1; i < poly.length; j = i++){ const [yi, xi] = poly[i], [yj, xj] = poly[j];
    if ((yi > lat) !== (yj > lat) && lon < (xj-xi)*(lat-yi)/(yj-yi) + xi) inside = !inside; }
  return inside; }
const inArea = (p, a) => (a.ids && a.ids.includes(p.id)) || inPoly(p.lat, p.lon, a.poly);
const areaPois = a => S.city.pois.filter(p => inArea(p, a));
const inAreas = (p, set) => [...set].some(k => { const a = areaByK(k); return a && inArea(p, a); });
const arTop = a => (a.top||[]).map(id => S.city.pois.find(p => p.id===id)).filter(Boolean);
const arMin = a => Math.max(1, Math.round(a.x.length/14/60));
S.area = new Set(); S.tourArea = new Set();

function playArea(k){ const a = areaByK(k); if (!a) return;
  if (audioOk(arKey(a), a.x)) playAudio([{key:arKey(a), title:a.n, text:a.x}], a.n);
  else speak([{title:a.n, text:a.n+". "+a.x}], a.n); }

/* ---- Karten ---- */
function arMakeMap(el, opts={}){
  if (!window.LEAF) return null;
  el.innerHTML = ""; const div = document.createElement("div"); div.style.cssText = "position:absolute;inset:0"; el.appendChild(div);
  const map = LEAF.map(div, {zoomControl:false, attributionControl:true, dragging:!!opts.drag, touchZoom:!!opts.drag, scrollWheelZoom:false, doubleClickZoom:!!opts.drag, boxZoom:false, keyboard:false, tap:true});
  LEAF.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>'}).addTo(map);
  map.attributionControl.setPrefix(false);
  return map;
}
let arHomeMap = null;
function arHomeMapDraw(){
  const el = $("#arMap"); if (!el) return;
  if (arHomeMap){ try{ arHomeMap.remove(); }catch(e){} arHomeMap = null; }
  const map = arMakeMap(el); if (!map){ el.hidden = true; return; } arHomeMap = map;
  const near = AREAS().filter(a => !a.far), all = AREAS();
  const pgs = all.map(a => {
    const pg = LEAF.polygon(a.poly, {color:a.c, weight:2, fillColor:a.c, fillOpacity:.22}).addTo(map);
    pg.on("click", () => arOpen(a.k)); return pg; });
  requestAnimationFrame(() => { if (arHomeMap !== map || !el.isConnected) return; map.invalidateSize(); map.fitBounds(LEAF.latLngBounds((near.length ? near : all).flatMap(a => a.poly)), {padding:[8,8]});
    all.forEach((a, i) => { if (a.far) return; pgs[i].bindTooltip(a.n.split(" & ")[0], {permanent:true, direction:"center", className:"arlabel"}).openTooltip();
      pgs[i].getTooltip()?.getElement()?.style.setProperty("--ac", a.c); }); });
}

/* ---- Abschnitt auf der Stadt-Seite ---- */
function areasHTML(){
  const A = AREAS(); if (!A.length) return "";
  const row = a => { const n = areaPois(a).length;
    return `<button class="arrow" type="button" data-area="${a.k}" style="--ac:${a.c}"><span class="sw"></span><span class="tx"><b>${esc(a.n)}</b><span>${esc(a.s)}</span></span><span class="n">${n} ${n===1?"Ort":"Orte"}</span><span class="pl" role="button" data-arplay="${a.k}" aria-label="${esc(a.n)} anhören">▶</span></button>`; };
  const near = A.filter(a => !a.far), far = A.filter(a => a.far);
  return `<div class="homesec arsec"><h2 style="margin:0">Stadtteile</h2>
    <p class="note" style="margin:6px 0 0">${A.length} Viertel, in denen sich ein Besuch lohnt. Tipp auf ein Viertel für Infos, die besten Orte und eine Tour nur dort.</p>
    <div class="armap" id="arMap"></div>
    <div class="arlist">${near.map(row).join("")}${far.length ? `<div class="sub">Weiter draußen</div>` + far.map(row).join("") : ""}</div></div>`;
}
function areasBind(body){
  body.querySelectorAll("[data-arplay]").forEach(b => b.onclick = e => { e.preventDefault(); e.stopPropagation(); playArea(b.dataset.arplay); });
  body.querySelectorAll("[data-area]").forEach(b => b.onclick = () => arOpen(b.dataset.area));
  arHomeMapDraw();
}
{ const baseRH = renderHome;
  renderHome = function(){ baseRH(); const body = $("#homeBody"); if (!body || !AREAS().length) return;
    // Reihenfolge: erst „Über <Stadt>“, dann Stadtteile, dann Entdecken
    const h = areasHTML(), at = [...body.querySelectorAll(".homesec")].find(x => /Entdecken/.test(x.querySelector("h2")?.textContent||""));
    const tmp = document.createElement("div"); tmp.innerHTML = h; const sec = tmp.firstElementChild;
    if (at) at.before(sec); else body.appendChild(sec);
    areasBind(sec); };
}

/* ---- Viertel-Blatt ---- */
let arMini = null;
function arOpen(k){
  const a = areaByK(k); if (!a) return;
  let fs = $("#arSheet");
  if (!fs){ fs = document.createElement("div"); fs.id = "arSheet"; fs.className = "fsheet"; fs.setAttribute("role","dialog"); fs.setAttribute("aria-modal","true");
    document.body.appendChild(fs);
    fs.addEventListener("click", e => {
      if (e.target.classList.contains("dim") || e.target.closest(".done")) return arClose();
      const t = e.target.closest("[data-artop],[data-aract],[data-arplay]"); if (!t) return;
      if (t.dataset.arplay) return playArea(t.dataset.arplay);
      if (t.dataset.artop){ arClose(); openDetail(+t.dataset.artop); return; }
      const ak = fs.dataset.k;
      if (t.dataset.aract==="tour"){ S.tourArea = new Set([ak]); arClose(); woRender(); show("tour","plan"); toast("Tour nur in " + areaByK(ak).n + ". Wähle deine Zeit und plane."); }
      if (t.dataset.aract==="list"){ S.area = new Set([ak]); S.cats = new Set(Object.keys(CATS)); S.gemOnly = false; store.set("cats",[...S.cats]);
        arClose(); renderChips(); renderList(); show("list"); }
    });
    document.addEventListener("keydown", e => { if (e.key==="Escape" && !$("#arSheet").hidden) arClose(); }); }
  const top = arTop(a), n = areaPois(a).length, ps = s => s.split(/\n\n+/).map(y => `<p>${esc(y)}</p>`).join("");
  fs.dataset.k = k; fs.setAttribute("aria-label", a.n); fs.style.setProperty("--ac", a.c);
  fs.innerHTML = `<div class="dim"></div><div class="pan"><div class="grab"></div>
    <div class="ah"><span class="sw"></span><h3>${esc(a.n)}</h3><button class="done" type="button">Fertig</button></div>
    <div class="tags"><button class="btn small primary" type="button" data-arplay="${a.k}">▶ Anhören · ${arMin(a)} Min.</button>${(a.tags||[]).map(t => `<span>${esc(t)}</span>`).join("")}<span>${n} ${n===1?"Ort":"Orte"}</span></div>
    <div class="armini" id="arMini"></div>
    <div class="prose">${ps(a.x)}</div>
    ${top.length ? `<div class="lbl">${top.length===1 ? "Sehenswürdigkeit" : "Top-Sehenswürdigkeiten"}</div>` + top.map((p, i) => `<button class="artop" type="button" data-artop="${p.id}"><span class="nm">${i+1}</span><span><b>${esc(p.n)}</b><span>${esc(catName(p.c))} · ${p.m} Min.${p.g?" · Geheimtipp":""}</span></span></button>`).join("") : ""}
    <div class="acts"><button class="btn primary" type="button" data-aract="tour">Tour nur hier</button><button class="btn" type="button" data-aract="list">Alle ${n} ${n===1?"Ort":"Orte"} zeigen</button></div></div>`;
  fs.hidden = false; fs.classList.add("op"); setTimeout(() => fs.classList.remove("op"), 400);
  if (arMini){ try{ arMini.remove(); }catch(e){} arMini = null; }
  const el = $("#arMini"), map = arMakeMap(el, {drag:true}); if (!map){ el.hidden = true; return; } arMini = map;
  AREAS().forEach(o => { if (o.k!==a.k) LEAF.polygon(o.poly, {color:o.c, weight:1, dashArray:"3 3", fillOpacity:.05, interactive:false}).addTo(map); });
  LEAF.polygon(a.poly, {color:a.c, weight:2.5, fillColor:a.c, fillOpacity:.18, interactive:false}).addTo(map);
  top.forEach((p, i) => LEAF.marker([p.lat, p.lon], {icon: LEAF.divIcon({className:"", iconSize:[22,22], iconAnchor:[11,11], html:`<span class="arnum" style="background:${a.c}">${i+1}</span>`})})
    .on("click", () => { arClose(); openDetail(p.id); }).addTo(map));
  setTimeout(() => { if (arMini !== map) return; map.invalidateSize(); map.fitBounds(LEAF.latLngBounds(a.poly), {padding:[10,10]}); }, 30);
}
function arClose(){ const fs = $("#arSheet"); if (fs) fs.hidden = true; }

/* ---- Tour planen: „Wo?“ als Zeile mit Filter-Blatt, wie „Was kommt in die Tour?“ ---- */
function woRender(){
  const A = AREAS(); let f = $("#woField");
  if (!A.length){ if (f) f.hidden = true; S.tourArea.clear(); return; }
  const what = $("#tsWhatBtn")?.closest(".field"); if (!what) return;
  if (!f){ f = document.createElement("div"); f.className = "field"; f.id = "woField";
    f.innerHTML = `<span>Wo?</span><button class="tsum" type="button" id="tsWoBtn"><span class="tx"></span><span class="go">Filter</span></button>`;
    const sh = tSheet("tsWo", "Wo soll die Tour sein?"), body = sh.querySelector(".tbody");
    body.innerHTML = `<div class="wochips" id="woChips" style="margin-top:6px"></div><p class="note" id="woNote" style="margin:10px 0 0"></p>`;
    body.addEventListener("click", e => { const b = e.target.closest("[data-wo]"); if (!b) return; e.stopPropagation(); const k = b.dataset.wo;
      if (k==="*") S.tourArea.clear(); else S.tourArea.has(k) ? S.tourArea.delete(k) : S.tourArea.add(k); woRender(); });
    f.querySelector("#tsWoBtn").onclick = () => tOpen("tsWo");
    document.addEventListener("keydown", e => { if (e.key==="Escape") sh.hidden = true; }); }
  if (f.nextElementSibling !== what) what.before(f);
  f.hidden = false;
  [...S.tourArea].forEach(k => { if (!areaByK(k)) S.tourArea.delete(k); });
  $("#woChips").innerHTML = `<button type="button" data-wo="*" aria-pressed="${!S.tourArea.size}">Ganze Stadt</button>` +
    A.map(a => `<button type="button" data-wo="${a.k}" style="--ac:${a.c}" aria-pressed="${S.tourArea.has(a.k)}"><i></i>${esc(a.n)}</button>`).join("");
  const as = [...S.tourArea].map(areaByK).filter(Boolean), n = as.length ? S.city.pois.filter(p => inAreas(p, S.tourArea)).length : 0;
  $("#woNote").textContent = as.length ? `Die Tour bleibt in ${as.length===1 ? "diesem Viertel" : "diesen Vierteln"} (${n} Orte). Mehrere Viertel lassen sich kombinieren.` : "Tipp auf ein oder mehrere Viertel, damit die Tour nur dort bleibt.";
  $("#tsWoBtn .tx").innerHTML = as.length ? `<span class="dots">${as.map(a => `<i style="--cc:${a.c}"></i>`).join("")}</span><b>${esc(as.map(a => a.n).join(", "))}</b> · ${n} Orte`
    : `<b>Ganze Stadt</b> · ${A.length} Viertel zur Auswahl`;
}
{ const baseRTC = renderTourCats; renderTourCats = function(){ baseRTC(); woRender(); }; }
{ const basePC = planCore;
  planCore = function(){
    if (!S.tourArea.size || !AREAS().length) return basePC();
    const all = S.city.pois; S.city.pois = all.filter(p => inAreas(p, S.tourArea) || (typeof pflichtSet==="function" && pflichtSet().has(p.id)));
    try { return basePC(); } finally { S.city.pois = all; }
  };
}

/* ---- Entdecken: nur gewählte Viertel ---- */
{ const baseVP = visiblePois;
  visiblePois = function(){ const ps = baseVP(); return S.area.size && AREAS().length ? ps.filter(p => inAreas(p, S.area)) : ps; };
}
function arSumRender(){
  const sum = $("#fSum"); if (!sum) return; sum.querySelector(".arsum")?.remove();
  if (!S.area.size || !AREAS().length) return;
  const as = [...S.area].map(areaByK).filter(Boolean); if (!as.length) return;
  const d = document.createElement("div"); d.className = "arsum";
  d.innerHTML = `<span>${as.map(a => `<i style="--ac:${a.c}"></i>`).join("")} Nur in ${esc(as.map(a => a.n).join(", "))}</span><button type="button" data-arclear>Ganze Stadt</button>`;
  d.querySelector("[data-arclear]").onclick = e => { e.stopPropagation(); S.area.clear(); renderChips(); renderList(); renderMapAll(); };
  sum.prepend(d);
}
{ const baseFR = fbarRender; fbarRender = function(){ baseFR(); arSumRender(); }; }
// Im Filter-Blatt: Gruppe „Viertel“ über den Arten
{ const baseFS = fSheetRender;
  fSheetRender = function(){ baseFS(); const fs = $("#fSheet"); if (!fs || fs.hidden || !AREAS().length || (typeof FSO!=="undefined" && FSO.only==="f")) return;
    const top = fs.querySelector(".top"); if (!top) return;
    const box = document.createElement("div");
    box.innerHTML = `<div class="gh">📍 Viertel <span>${S.area.size ? S.area.size + " gewählt" : "ganze Stadt"}</span></div><div class="wochips">` +
      `<button type="button" data-fa="*" aria-pressed="${!S.area.size}">Ganze Stadt</button>` +
      AREAS().map(a => `<button type="button" data-fa="${a.k}" style="--ac:${a.c}" aria-pressed="${S.area.has(a.k)}"><i></i>${esc(a.n)}</button>`).join("") + `</div>`;
    box.onclick = e => { const b = e.target.closest("[data-fa]"); if (!b) return; e.stopPropagation(); const k = b.dataset.fa;
      if (k==="*") S.area.clear(); else S.area.has(k) ? S.area.delete(k) : S.area.add(k);
      renderChips(); renderList(); renderMapAll(); fSheetRender(); };
    top.after(box); };
}

/* ---- Stadtwechsel und Seitenwechsel ---- */
{ const baseSC = setCity; setCity = function(city, keepHash){ S.area = new Set(); S.tourArea = new Set(); arClose(); return baseSC(city, keepHash); }; }
{ const baseShow = show; show = function(v, page){ arClose(); return baseShow(v, page); }; }
