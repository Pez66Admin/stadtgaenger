/* ---------- Freiburg: Umgebung (Tab „Umgebung“, Format quelle/umgebung.js) ----------
   Stand 25.12.2026, recherchiert von Claude mit dem festen Quellen-Mix (Schwarzwald Tourismus, Hochschwarzwald Tourismus,
   Betreiber von Bahnen, Museen und Parks, VDP, Wikipedia).
   Fahrzeiten sind ca.-Werte ab der Altstadt, die Knöpfe öffnen Google Maps live. Koordinaten aus OpenStreetMap
   (Workflow „Orte prüfen“, quelle/check-fr-umg.json, check-fr2.json, check-fr3.json).
   Weinführer: Eichelmann 2027 (höchste Klasse, 5 Sterne), Vinum Weinguide 2026 (bis 5 Sterne), Falstaff-Sterne für Weingüter (bis 5). */
if (typeof WSRC !== "undefined"){
  if (!WSRC.eich) WSRC.eich = {n:"Eichelmann", c:"#7A3B1D", d:"Eichelmann Deutschlands Weine, Sterne für das ganze Weingut (5 = Weltklasse)"};
  if (!WSRC.fad) WSRC.fad = {n:"Falstaff", c:"#8C1D40", d:"Falstaff Weinguide Deutschland, Sterne für das ganze Weingut (bis 5)"};
  ["eich","fad"].forEach(k => { if (!WORDER.includes(k)) WORDER.push(k); });
}
const FRU = {
  eich: "https://www.nikos-weinwelten.de/beitrag/weinguide-eichelmann-2027-alle-auszeichnungen",
  eich2: "https://schiller-wine.blogspot.com/2026/12/germanys-50-best-winemakers-with-55.html",
  vin: "http://schiller-wine.blogspot.com/2025/12/baden-top-winemakers-vinum-weinguide.html",
  fad: "https://www.falstaff.com/en/listings/the-best-wineries-in-baden",
  gl: "https://gleichenstein.com/vinum-weinguide-deutschland-2026-ausgezeichnet-von-der-redaktion-des-vinum-weinguide-deutschland-als-winzer-des-jahres-der-region-baden/"
};
const frE = () => ({s:"eich", l:"5 Sterne", y:"2027", u:FRU.eich});
const frV = l => ({s:"vin", l:`${l} von 5 Sternen`, y:"2026", u:FRU.vin});
const frF = n => ({s:"fad", l:`${n} Sterne`, y:"", u:FRU.fad});
const FRQ = {
  st: ["Schwarzwald Tourismus", "https://www.schwarzwald-tourismus.info/"],
  hs: ["Hochschwarzwald Tourismus", "https://www.hochschwarzwald.de/"],
  e27: ["Eichelmann 2027: 5-Sterne-Weingüter", FRU.eich2],
  v26: ["Vinum Weinguide 2026: Spitzenbetriebe in Baden", FRU.vin],
  fa: ["Falstaff: Die besten Weingüter in Baden", FRU.fad],
  w: (n, t) => ["Wikipedia: " + n, "https://de.wikipedia.org/wiki/" + (t || n).replace(/ /g, "_")]
};
const FR_WINE = "Weinprobe und Verkauf am besten vorher anmelden. Öffnungszeiten stehen auf der Seite des Weinguts.";
const FR_DRIVE = "Wenn du Wein oder Bier probierst, fahr nicht selbst. Mit Zug und Bus bist du entspannter unterwegs.";
const FR_CH = "In die Schweiz und nach Frankreich nimmst du deinen Ausweis mit. ";

FR.around = { max: 90,
 wl: {n:"Weingüter & Brauerei", sub:"🍷🍺 Weingüter und Brauerei", rated:"🍷 Nur mit Bewertung", sum:"nur Weingüter mit Bewertung", lbl:"Bewertungen der Weinführer"},
 ptNote: "In Freiburg und den Nachbarkreisen gelten die Tickets des Regio-Verkehrsverbunds (RVF), weiter weg braucht es andere Fahrkarten. Mit der WelcomeKarte ist auch die Schauinslandbahn dabei. In vielen Ferienorten im Schwarzwald bekommst du vom Gastgeber die KONUS-Gästekarte und fährst damit kostenlos Bus und Regionalzug. Andere Bergbahnen, Schiffe und Eintritte kosten extra.",
 trips: [
/* ---- Berge und Schluchten ---- */
{k:"schauinsland", n:"Schauinsland", c:["bahn","alm","natur"], lat:47.90962, lon:7.89152, km:12, d:2, q:"Schauinslandbahn Talstation, Horben",
 pt:{min:55, how:[["🚊","Tram 2 bis Günterstal, ca. 15 Min."],["🚌","Bus 21 bis zur Talstation der Schauinslandbahn, ca. 7 Min."],["🚡","Seilbahn zum Gipfel, ca. 20 Min."]]},
 car:{min:30, park:"Parkplätze an der Talstation in Horben und oben auf der Passhöhe."},
 sn:"Die Seilbahn fährt fast das ganze Jahr, 2027 ist sie vom 15. Februar bis 19. März wegen Revision zu.",
 x:`Freiburgs Hausberg heißt zu Recht so: Von 1284 Metern schaust du weit ins Land, über die Rheinebene bis zu den Vogesen und an klaren Tagen zu den Alpen. Hinauf schwebst du in 20 Minuten mit der Schauinslandbahn. Oben stehen die Windbuchen, vom Sturm zu schiefen Gestalten geformt.`,
 l:`Früher hieß der Berg Erzkasten. Über 700 Jahre lang holten Bergleute hier Silber, Blei und Zink aus der Tiefe. Mit dem Silber wurde Freiburg reich, und ohne diesen Berg gäbe es das Münster wohl nicht so, wie du es kennst. Erst 1954 war Schluss.

Die Seilbahn wurde 1930 eröffnet. Sie war die erste Seilbahn der Welt für Personen, bei der die Kabinen im Kreis umlaufen. Seitdem schwebst du 3,6 Kilometer weit und fast 750 Meter hoch, erst über den Wald und am Ende über die Weiden.

Von der Bergstation gehst du in etwa zehn Minuten zum Aussichtsturm auf dem Gipfel. Danach lohnt sich der Weg zu den Windbuchen. Der Westwind drückt die Bäume so stark, dass sie nur zu einer Seite wachsen. Sie sehen aus, als würden sie weglaufen.

Wer tiefer in die Geschichte will, besucht im Sommer das Museumsbergwerk mit seinen alten Stollen oder den Schniederlihof. Dieser Bauernhof steht seit 1593 am Hang, und bis 1966 lebten die Leute dort ohne Strom.`,
 vor:["Aussichtsturm auf dem Gipfel","Windbuchen auf der Hochfläche","Museumsbergwerk und Schniederlihof (nur in der Saison)"],
 src:[["Schauinslandbahn","https://www.schauinslandbahn.de/de/informationen/betriebszeiten"],FRQ.w("Schauinsland"),["alpinaloewen.de: Schauinsland","https://alpinaloewen.de/en/things-to-do/schauinsland-freiburg/"]]},

{k:"feldberg", n:"Feldberg und Feldsee", c:["alm","natur","bahn"], lat:47.86378, lon:8.03076, km:40, d:3, q:"Feldbergbahn, Feldberg (Schwarzwald)",
 pt:{min:80, how:[["🚆","Zug durch das Höllental bis Feldberg-Bärental, ca. 45 Min."],["🚌","Bus nach Feldberg-Ort, ca. 15 Min."]]},
 car:{min:50, park:"Großes Parkhaus in Feldberg-Ort, kostenpflichtig."},
 sn:"Im Winter Skigebiet, im Frühling kann oben bis in den Mai Schnee liegen.",
 x:`Der Feldberg ist mit fast 1500 Metern der höchste Berg Deutschlands außerhalb der Alpen. Oben ist er kahl und weit, mit Weiden, Wind und Blick bis zu den Alpen. Eine Kabinenbahn bringt dich auf den Vorgipfel Seebuck, und tief unter der Felswand liegt dunkel der Feldsee.`,
 l:`Auf dem Feldberg fühlst du dich nicht wie im Schwarzwald, sondern fast wie im Norden Europas. Der Gipfel hat keine Bäume, das Wetter wechselt schnell, und hier wachsen Pflanzen, die sonst nur in den Alpen zu Hause sind. Das Naturschutzgebiet gilt als das älteste und größte in Baden-Württemberg. Bleib darum bitte auf den Wegen.

Am einfachsten fährst du mit der Kabinenbahn auf den Seebuck. Dort steht der Feldbergturm mit einer Aussichtsplattform und, sehr badisch, einem kleinen Museum über Schwarzwälder Schinken. Von hier gehst du in etwa 45 Minuten über den Rücken zum eigentlichen Gipfel.

Unter dem Seebuck fällt der Berg steil ab. Unten liegt der Feldsee, ein kreisrunder See, den ein Gletscher in der Eiszeit ausgeschürft hat. Baden ist verboten, aber der Weg rund ums Ufer ist wunderschön.

Zwischendurch kehrst du in einer Hütte ein. Die St. Wilhelmer Hütte, die Zastler Hütte und die Baldenweger Hütte liegen alle an den Wegen rund um den Gipfel. Für Kinder gibt es beim Haus der Natur den Wichtelpfad.`,
 vor:["Mit der Kabinenbahn auf den Seebuck","Rundweg um den Feldsee","Haus der Natur mit Wichtelpfad"],
 src:[FRQ.w("Feldberg","Feldberg_(Berg_im_Schwarzwald)"),["Liftverbund Feldberg","https://www.liftverbund-feldberg.de/"],FRQ.hs]},

{k:"belchen", n:"Belchen", c:["bahn","alm","natur"], lat:47.82104, lon:7.84314, km:35, d:3, q:"Belchen-Seilbahn, Multen, Aitern",
 pt:{min:90, how:[["🚆","Zug über Bad Krozingen nach Münstertal, ca. 45 Min."],["🚌","Bus 430 zur Haltestelle „Multen, Belchenbahn Talstation“. Er fährt selten, vorher den Fahrplan prüfen."]]},
 car:{min:55, park:"Parkplatz an der Talstation in Multen. Die Gipfelstraße ist für Autos gesperrt."},
 x:`Viele Einheimische finden den Belchen schöner als den Feldberg. Er ist 1414 Meter hoch, hat eine kahle, runde Kuppe und einen Rundweg, der dich einmal um den Gipfel führt. An klaren Herbsttagen siehst du die Alpenkette von der Zugspitze bis zum Mont Blanc.`,
 l:`Der Belchen steht frei über dem Rheintal, darum ist die Aussicht hier so gewaltig. Unter dir liegt das Münstertal, dahinter die Rheinebene, und auf der anderen Seite die Vogesen. An klaren Tagen im Herbst und Winter reihen sich im Süden die Alpen auf, von der Zugspitze bis zum Mont Blanc.

Seit 2001 fährt eine Kabinenbahn hinauf. Seitdem ist die Straße zum Gipfel für private Autos gesperrt, und es ist ruhig geworden. Von der Bergstation läufst du bequem in etwa einer Stunde rund um die Kuppe. Das Belchenhaus daneben ist das höchstgelegene Gasthaus in Baden-Württemberg.

Der Name ist ein kleines Rätsel. Rund um das Rheinknie gibt es mehrere Berge, die Belchen heißen: im Schwarzwald, im Elsass und in der Schweiz. Von hier aus geht die Sonne an den Tagen, wenn Tag und Nacht gleich lang sind, hinter dem Elsässer Belchen unter. Manche glauben, dass schon die Kelten die Berge als Kalender benutzt haben. Bewiesen ist das nicht, aber es passt zur Stimmung hier oben.`,
 vor:["Gipfelrundweg, ca. 1 Std.","Belchenhaus mit Terrasse","Auf dem Rückweg Kloster St. Trudpert im Münstertal"],
 src:[["Schwarzwald Tourismus: Belchen-Seilbahn","https://www.schwarzwald-tourismus.info/attraktionen/belchen-seilbahn-b9487f9c25"],FRQ.w("Belchen (Schwarzwald)"),FRQ.w("Belchen-System")]},

{k:"todtnau", n:"Todtnauer Wasserfall und Hängebrücke", c:["natur"], lat:47.84362, lon:7.93938, km:30, d:2, q:"Blackforestline, Todtnau",
 pt:{min:90, how:[["🚆","Zug nach Kirchzarten, ca. 15 Min."],["🚌","Bus über den Notschrei nach Todtnau, ca. 50 Min."],["🚌","Bus 140 Richtung Todtnauberg bis zum Wasserfall"]]},
 car:{min:45, park:"Parkplätze am oberen und unteren Eingang."},
 sn:"Brücke von November bis März etwa 9 bis 16.30 Uhr, im Sommer bis 20.30 Uhr. Bei Sturm und Eis geschlossen.",
 x:`Das Wasser stürzt hier in mehreren Stufen fast 100 Meter in die Tiefe. Seit 2023 schwebt darüber die Blackforestline, eine 450 Meter lange Hängebrücke, an der höchsten Stelle etwa 120 Meter über dem Tal. Sie schwankt ein wenig, und durch den Gitterboden siehst du nach unten.`,
 l:`Der Todtnauer Wasserfall ist einer der höchsten Naturwasserfälle in Deutschland. In fünf Stufen fällt der Stübenbach 97 Meter tief, allein die höchste Stufe misst 60 Meter. Am eindrucksvollsten ist er im Frühling, wenn der Schnee schmilzt, und in kalten Wintern, wenn er zu Eis erstarrt.

Seit Pfingsten 2023 hat das Tal eine zweite Attraktion. Die Blackforestline ist eine Hängebrücke aus Stahlseilen, 450 Meter lang und an der höchsten Stelle rund 120 Meter über dem Grund. Es gibt keine Stützen, du gehst frei durch die Luft. Wer nicht schwindelfrei ist, schaut lieber geradeaus auf den Wald.

Das Ticket gilt für Brücke und Wasserfall, ein Rundweg verbindet beides. Plane etwa anderthalb bis zwei Stunden ein, und zieh feste Schuhe an, denn der Weg neben dem Wasser ist steil und oft nass.

Auf der Hinfahrt über den Notschrei kommst du nah am Schauinsland vorbei. Mit dem Auto lässt sich beides gut an einem Tag verbinden.`,
 vor:["Hängebrücke Blackforestline","Rundweg am Wasserfall","Todtnauberg mit weitem Blick"],
 src:[["Blackforestline","https://blackforestline.info/"],FRQ.w("Todtnauer Wasserfall"),FRQ.st]},

{k:"ravenna", n:"Höllental und Ravennaschlucht", c:["natur"], lat:47.91660, lon:8.07351, km:25, d:2, q:"Hofgut Sternen, Breitnau",
 pt:{min:55, how:[["🚆","Zug durch das Höllental nach Hinterzarten, ca. 35 Min."],["🚌","Bus hinunter zur Haltestelle Höllsteig, ca. 10 Min., oder ca. 1 Std. zu Fuß bergab durch das Löffeltal"]]},
 car:{min:30, park:"Großer Parkplatz am Hofgut Sternen."},
 sn:"Im Winter können die Stege in der Schlucht vereist oder gesperrt sein.",
 x:`Das Höllental ist eng und dunkel, und an seinem oberen Ende öffnet sich die Ravennaschlucht mit Stegen, Wasserfällen und einer alten Mühle. Über dir spannt sich ein 37 Meter hohes Viadukt, über das die Züge nach Titisee rollen. Im Advent steht darunter einer der schönsten Weihnachtsmärkte Deutschlands.`,
 l:`Schon die Anfahrt ist ein Erlebnis. Hinter Himmelreich rücken die Felsen immer näher zusammen, das Tal heißt nicht umsonst Höllental. An der engsten Stelle steht oben auf dem Fels ein Hirsch aus Bronze. Der Sage nach sprang hier ein Hirsch in Todesangst über die Schlucht und entkam seinem Jäger.

Am Ende des Tals liegt das Hofgut Sternen. Hier wechselten die Kutschen ihre Pferde, bevor es steil hinaufging. 1770 soll Marie-Antoinette auf dem Weg zu ihrer Hochzeit nach Frankreich hier Halt gemacht haben, und 1779 übernachtete Goethe. Ein paar Schritte entfernt steht die kleine Kapelle St. Oswald von 1148.

Hinter dem Gasthof beginnt der Weg in die Ravennaschlucht. Er führt unter dem Viadukt hindurch und über Holzstege am Bach entlang, vorbei an zwei Wasserfällen. An der Großjockenmühle von 1883 floss das Wasser früher durch das Dach auf das Mühlrad.

Im Advent leuchtet unter dem Viadukt an den Wochenenden der Weihnachtsmarkt. Karten dafür gibt es nur im Vorverkauf, und sie sind früh weg.`,
 vor:["Hofgut Sternen mit Glasbläserei","Stege und Wasserfälle in der Ravennaschlucht","Kapelle St. Oswald von 1148"],
 src:[FRQ.w("Ravennaschlucht"),["Hofgut Sternen","https://www.hofgut-sternen.de/"],FRQ.hs]},

{k:"wutach", n:"Wutachschlucht", c:["natur"], lat:47.84265, lon:8.32064, km:55, d:3, m:[4,5,6,7,8,9,10], q:"Schattenmühle, Löffingen",
 pt:{min:85, how:[["🚆","Zug nach Löffingen, ca. 1 Std."],["🚌","Wanderbus zur Schattenmühle, ca. 15 Min. Er fährt nur in der Saison, vorher den Fahrplan prüfen."]]},
 car:{min:50, park:"Wanderparkplätze an der Schattenmühle und der Wutachmühle."},
 sn:"Beste Zeit April bis Oktober. Nach Unwettern sind Wege manchmal gesperrt.",
 x:`Wild und fast ohne Straßen: Die Wutach hat sich 60 bis 170 Meter tief in den Fels gegraben. Der Weg führt über schmale Pfade, Stege und an Felswänden entlang, vorbei an Orchideen und mit etwas Glück an einem Eisvogel. Eine Wanderung für einen ganzen Tag, mit guten Schuhen.`,
 l:`Die Wutach kommt vom Feldberg herunter und hat eine der wildesten Schluchten Deutschlands geschaffen. Auf dem Weg wechselt das Gestein: oben Granit, dann roter Buntsandstein, dann heller Muschelkalk mit steilen Wänden. Wer hier wandert, läuft durch viele Millionen Jahre Erdgeschichte.

Seit 1939 steht die Schlucht unter Naturschutz. Hier wachsen rund 1200 Pflanzenarten, darunter etwa 40 Orchideen. Am Wasser jagen Wasseramseln und Eisvögel, und über den Felsen kreisen Wanderfalken.

Das schönste Stück liegt zwischen der Schattenmühle und der Wutachmühle. Plane mit Pausen vier bis fünf Stunden ein. An manchen Stellen ist der Pfad schmal und mit Seilen gesichert, du solltest also trittsicher sein. An einer Stelle verschwindet ein Teil des Flusses einfach im Boden und kommt weiter unten wieder heraus.

Nimm genug zu essen und zu trinken mit, unterwegs gibt es kaum Einkehr. In der Saison bringt dich der Wanderbus am Ende zurück zum Start.`,
 vor:["Weg von der Schattenmühle zur Wutachmühle","Ruinen von Bad Boll","Wutachversickerung"],
 src:[FRQ.w("Wutachschlucht"),["Hochschwarzwald: Wutachschlucht","https://www.hochschwarzwald.de/Wandern/Wutachschlucht"]]},

{k:"triberg", n:"Triberger Wasserfälle", c:["natur","dorf"], lat:48.12636, lon:8.22765, km:60, d:3, q:"Triberger Wasserfälle",
 pt:{min:100, how:[["🚆","Zug nach Offenburg, ca. 30 bis 45 Min."],["🚆","Schwarzwaldbahn nach Triberg, ca. 45 Min."],["🚶","Vom Bahnhof ca. 20 Min. bergauf oder Bus"]]},
 car:{min:60, park:"Parkhäuser und Parkplätze im Ort."},
 x:`Über sieben Stufen rauscht die Gutach hier 163 Meter ins Tal, bis 22 Uhr werden die Wasserfälle beleuchtet. Triberg lebt außerdem von der Kuckucksuhr, in der Hauptstraße rufen Hunderte davon. Das ist sehr touristisch, macht aber Spaß. Schon die Fahrt mit der Schwarzwaldbahn und ihren vielen Tunneln ist die Reise wert.`,
 src:[FRQ.w("Triberger Wasserfälle"),["Triberg Tourismus","https://www.triberg.de/"],FRQ.st]},

/* ---- Seen ---- */
{k:"titisee", n:"Titisee", c:["see"], lat:47.90335, lon:8.15557, km:32, d:2, q:"Seestraße, Titisee",
 pt:{min:45, how:[["🚆","S-Bahn durch das Höllental nach Titisee, ca. 40 Min."],["🚶","Vom Bahnhof ca. 5 Min. zum Ufer"]]},
 car:{min:40, park:"Mehrere große, kostenpflichtige Parkplätze im Ort."},
 x:`Der bekannteste See im Schwarzwald liegt auf rund 840 Metern zwischen dunklen Tannen. An der Uferstraße drängen sich Kuckucksuhren und Reisebusse. Aber schon zehn Minuten weiter auf dem Uferweg wird es ruhig. Leih dir ein Ruderboot oder geh in etwa anderthalb Stunden einmal um den See.`,
 l:`Ein Gletscher vom Feldberg hat in der Eiszeit die Mulde für diesen See geschaffen. Das Geröll, das er vor sich herschob, staut bis heute das Wasser. Der See ist gut einen Quadratkilometer groß und im Schnitt 20 Meter tief.

Woher der lustige Name kommt, weiß niemand genau. Manche erzählen vom römischen Feldherrn Titus, andere von einem alten Wort für kleine Kinder. Es gibt auch Sagen: Auf dem Grund soll eine versunkene Stadt liegen, deren Bewohner so reich und so dumm waren, dass sie Brotlaibe als Schuhe trugen.

Der Ort am Nordufer ist seit über hundert Jahren ein Ferienziel. An der Seestraße reihen sich Souvenirläden, Cafés und Bootsverleihe. Wenn es dir zu voll ist, geh los. Der Rundweg ist ungefähr sechs Kilometer lang und fast eben.

Bei Regen ist das Badeparadies Schwarzwald eine gute Idee, ein großes Spaßbad mit echten Palmen. Und die Fahrt mit dem Zug durch das Höllental ist schon für sich ein Ausflug.`,
 vor:["Rundweg um den See, ca. 6 km","Ruder- und Tretboote am Nordufer","Badeparadies Schwarzwald bei Regen"],
 src:[FRQ.w("Titisee"),FRQ.hs,["Badeparadies Schwarzwald","https://www.badeparadies-schwarzwald.de/"]]},

{k:"schluchsee", n:"Schluchsee", c:["see","natur"], lat:47.81859, lon:8.17704, km:48, d:3, q:"Schluchsee, Strandbad",
 pt:{min:65, how:[["🚆","S-Bahn durch das Höllental weiter über Titisee nach Schluchsee, ca. 1 Std."],["🚶","Vom Bahnhof bist du sofort am Ufer"]]},
 car:{min:50, park:"Parkplätze am Bahnhof, in Aha und an der Staumauer."},
 x:`Der größte See im Schwarzwald ist gut sieben Kilometer lang und liegt auf 930 Metern. Er ist ruhiger als der Titisee und besser zum Schwimmen, Segeln und Radeln. Die Dreiseenbahn fährt direkt am Ufer entlang, und im Sommer bringt dich ein Schiff zur nächsten Bucht.`,
 l:`Bis vor hundert Jahren lag hier ein kleiner Gletschersee. Dann baute man von 1929 bis 1932 eine Staumauer, 63 Meter hoch, und das Wasser stieg. Seitdem ist der Schluchsee der größte See im Schwarzwald, und er hilft, Strom zu speichern: Bei Bedarf rauscht das Wasser durch Rohre ins Tal, später wird es wieder hinaufgepumpt.

Davon merkst du am Ufer wenig. Die Wasserqualität ist gut, an vielen Stellen kannst du einfach baden. Warm wird der See allerdings nie so richtig, er liegt immerhin 930 Meter hoch. Am windigen Nachmittag ziehen Segelboote und Surfer übers Wasser.

Der Weg rund um den See ist etwa 18 Kilometer lang und eignet sich gut zum Radfahren. Einfacher ist es so: Du gehst ein Stück am Westufer entlang bis zur Unterkrummenhütte, einem alten Bauernhof mit Vesperstube, und fährst mit dem Schiff zurück.

Die Bahnstrecke hierher gehört zu den schönsten im Schwarzwald. In Feldberg-Bärental hältst du am höchsten Bahnhof der Deutschen Bahn mit normaler Spurweite, auf 967 Metern.`,
 vor:["Baden und Bootsverleih in Schluchsee","Unterkrummenhütte am Westufer","Staumauer bei Seebrugg"],
 src:[FRQ.w("Schluchsee"),FRQ.hs,FRQ.w("Bahnhof Feldberg-Bärental")]},

/* ---- Klöster und Städtchen im Schwarzwald ---- */
{k:"stpeter", n:"St. Peter und St. Märgen", c:["kloster","alm"], lat:48.01661, lon:8.03250, km:20, d:2, rain:1, q:"Klosterkirche St. Peter, Schwarzwald",
 pt:{min:45, how:[["🚆","S-Bahn nach Kirchzarten, ca. 15 Min."],["🚌","Bus 7216 nach St. Peter, ca. 25 Min., weiter nach St. Märgen"]]},
 car:{min:30, park:"Parkplätze am Kloster und im Ort."},
 x:`Oben auf den Wiesen des Schwarzwalds liegt ein Kloster, das innen vor Gold und Farben leuchtet. Die Herzöge von Zähringen, die Freiburg gründeten, sind hier begraben. Das Schönste ist die Bibliothek im Stil des Rokoko, die du nur bei einer Führung siehst. Danach wartet eine Wanderung mit weitem Blick.`,
 l:`Um 1093 ließ Herzog Berthold der Zweite von Zähringen das Kloster hierher verlegen. Es wurde das Hauskloster seiner Familie. In der Kirche erinnern Figuren an den Pfeilern an die Herzöge, und auch ihre Gräber sind hier.

Die heutige Kirche entstand in den 1720er-Jahren. Der Baumeister Peter Thumb schuf einen hellen Raum, Franz Joseph Spiegler malte die Decke, und Joseph Anton Feuchtmayer formte die Figuren. Für eine Kirche in einem Dorf ist das eine unglaubliche Pracht.

Noch schöner ist die Bibliothek. Eine geschwungene Galerie, weiße und goldene Verzierungen, und oben stehen Figuren, die für die Künste und Wissenschaften stehen. Einst lagen hier rund 20.000 Bücher. Führungen gibt es an mehreren Tagen der Woche, schau vorher auf die Zeiten.

Eine Viertelstunde mit dem Bus weiter liegt St. Märgen mit den zwei Türmen seiner Klosterkirche. Zwischen beiden Orten führt der Panoramaweg über die Höhen, etwa acht Kilometer lang. Und am Ziel gibt es im Café Goldene Krone Kuchen, gebacken von den Landfrauen aus dem Dorf.`,
 vor:["Klosterkirche und Bibliothek in St. Peter (Führung)","Panoramaweg nach St. Märgen","Café Goldene Krone in St. Märgen"],
 src:[FRQ.w("Kloster St. Peter auf dem Schwarzwald"),["Gemeinde St. Peter","https://www.st-peter.eu/"],FRQ.hs]},

{k:"stblasien", n:"Dom St. Blasien", c:["kloster"], lat:47.75988, lon:8.13003, km:60, d:3, rain:1, q:"Dom St. Blasien",
 pt:{min:95, how:[["🚆","S-Bahn über Titisee nach Seebrugg, ca. 1 Std. 10 Min."],["🚌","Bus nach St. Blasien, ca. 20 Min."]]},
 car:{min:60, park:"Parkplätze am Rand des kleinen Zentrums."},
 x:`Mitten im Wald steht plötzlich eine riesige Kuppel. Der Dom von St. Blasien ist außen 62 Meter hoch, innen ganz weiß und so weit, dass du unwillkürlich leise wirst. Die Kuppel misst 36 Meter und war bei der Weihe 1783 eine der größten in Europa.`,
 l:`Wer durch die Wälder nach St. Blasien fährt, rechnet nicht mit so etwas. Eine Kuppel wie in Rom, in einem Städtchen mit nicht einmal 4000 Einwohnern.

Hier lag eines der reichsten Klöster im Schwarzwald. Nach einem Brand wollte der Fürstabt Martin Gerbert zeigen, was möglich ist. Er holte den französischen Baumeister Pierre Michel d’Ixnard. 1783 wurde die Kirche geweiht, damals die drittgrößte Kuppelkirche Europas.

Das Glück hielt nicht lange. Schon 1806 kam das Kloster an Baden, die Mönche zogen später nach Österreich. In die Gebäude kam eine Fabrik, und 1874 brannte es wieder: Die Kuppel stürzte ein. Erst 1913 war innen alles fertig aufgebaut.

Geh hinein und stell dich genau in die Mitte. Zwanzig hohe Säulen tragen die Kuppel, alles ist weiß, und das Licht kommt von oben. Klatsch lieber nicht, aber sprich einmal leise und hör, wie der Raum antwortet. Im Sommer gibt es hier Orgelkonzerte. Auf dem Weg liegen der Schluchsee und die Brauerei Rothaus.`,
 vor:["Kuppelraum mit 20 Säulen","Klosterhof und Kurgarten","Unterwegs Schluchsee und Brauerei Rothaus"],
 src:[FRQ.w("Dom St. Blasien"),["St. Blasien","https://www.stblasien.de/"],FRQ.hs]},

{k:"gengenbach", n:"Gengenbach", c:["dorf"], lat:48.40402, lon:8.01570, km:65, d:3, q:"Marktplatz, Gengenbach",
 pt:{min:65, how:[["🚆","Zug nach Offenburg, ca. 30 bis 45 Min."],["🚆","Regionalbahn nach Gengenbach, ca. 10 Min."],["🚶","Vom Bahnhof ca. 5 Min. zum Marktplatz"]]},
 car:{min:55, park:"Parkplätze am Rand der Altstadt."},
 x:`Drei Tore, viel Fachwerk und Geranien an jedem Fenster: Gengenbach sieht aus wie ein Bilderbuch. Im Advent wird das Rathaus zum riesigen Adventskalender, und jeden Abend um 18 Uhr geht eines der 24 Fenster auf. Geh unbedingt durch die krumme Engelgasse.`,
 l:`Gengenbach war klein, aber stolz. 1366 wurde es Reichsstadt und hatte nur noch den Kaiser über sich. 1689 brannten französische Truppen fast alles nieder, darum stammen die meisten Häuser aus der Zeit danach.

Vom Marktplatz führen die Straßen in drei Richtungen, an ihren Enden stehen noch Türme und Tore. Der Niggelturm ist 36 Meter hoch, oben hast du eine Galerie mit Blick über die Dächer, und drinnen zeigt ein Museum auf sieben Stockwerken Masken und Kostüme der Fasnacht.

Die schönste Ecke ist die Engelgasse. Die kleinen Fachwerkhäuser stehen in einer Kurve und lehnen sich mit dem Rücken an die alte Stadtmauer. Bis 1877 hieß sie Judengasse, weil hier die jüdischen Familien wohnten.

Das Rathaus von 1784 hat genau 24 Fenster auf der Marktseite. So kam die Stadt auf ihre Idee: Vom 30. November bis zum 23. Dezember öffnet sich jeden Abend um 18 Uhr ein Fenster mit einem großen Bild. Hier waren schon Bilder von Marc Chagall und Andy Warhol zu sehen. Filmteams lieben die Stadt auch ohne Advent, sie war Kulisse für die „Schwarzwaldklinik“.`,
 vor:["Marktplatz mit Rathaus von 1784","Engelgasse","Niggelturm mit Narrenmuseum"],
 src:[FRQ.w("Gengenbach"),["Schwarzwald Tourismus: Adventskalenderhaus","https://www.schwarzwald-tourismus.info/erleben/winterurlaub/weihnachtsmaerkte/weltgroesstes-adventskalenderhaus"]]},

{k:"vogtsbauernhof", n:"Vogtsbauernhof Gutach", c:["dorf","natur"], lat:48.27200, lon:8.19718, km:65, d:3, m:[3,4,5,6,7,8,9,10,11], q:"Schwarzwälder Freilichtmuseum Vogtsbauernhof",
 pt:{min:100, how:[["🚆","Zug nach Offenburg, ca. 30 bis 45 Min."],["🚆","Regionalbahn nach Hausach oder zum Halt Gutach Freilichtmuseum, ca. 35 Min."]]},
 car:{min:55, park:"Großer Parkplatz am Museum."},
 sn:"2027 geöffnet vom 21. März bis 7. November, 9 bis 18 Uhr.",
 x:`Wie lebte man früher im Schwarzwald? Hier gehst du durch echte alte Höfe mit riesigen Dächern, schwarzen Küchen und Ställen. Der Vogtsbauernhof steht seit 1612 an genau dieser Stelle. Dazu gibt es Handwerker, alte Tierrassen und im Sommer viel zum Mitmachen.`,
 src:[["Vogtsbauernhof","https://www.vogtsbauernhof.de/"],FRQ.w("Schwarzwälder Freilichtmuseum Vogtsbauernhof"),FRQ.st]},

{k:"waldkirch", n:"Waldkirch und Baumkronenweg", c:["dorf","burg","natur"], lat:48.09335, lon:7.96175, km:17, d:2, q:"Marktplatz, Waldkirch",
 pt:{min:30, how:[["🚆","S-Bahn nach Waldkirch, ca. 20 Min."],["🚶","Vom Bahnhof ca. 10 Min. zum Marktplatz"]]},
 car:{min:20, park:"Parkplätze in der Stadt und am Baumkronenweg."},
 sn:"Der Baumkronenweg ist nur in der warmen Jahreszeit offen, vorher die Zeiten prüfen.",
 x:`Aus Waldkirch kamen die Drehorgeln für Jahrmärkte in aller Welt. Im Elztalmuseum hörst du sie spielen. Über dem hübschen Marktplatz steht die Ruine der Kastelburg, und am Waldrand spazierst du 23 Meter hoch durch die Baumkronen. Zurück nach unten geht es auf einer 190 Meter langen Röhrenrutsche.`,
 l:`1799 begann Matthias Martin in Waldkirch, Orgeln zu bauen. Bald kamen Drehorgeln und große Jahrmarktsorgeln dazu, und das kleine Städtchen lieferte Musik in die ganze Welt. Bis heute gibt es hier Werkstätten, in denen Orgeln gebaut und repariert werden. Alle drei Jahre feiert Waldkirch ein Orgelfest, dann klingt es an jeder Ecke.

Im Elztalmuseum, einem barocken Haus neben der Kirche, stehen die schönsten Instrumente. Bei Führungen werden sie gespielt, und manche ersetzen ein ganzes Orchester.

Vom Marktplatz gehst du in einer guten halben Stunde hinauf zur Kastelburg. Vom Turm der Ruine siehst du über die Stadt und das Elztal bis zum Kandel, dem 1241 Meter hohen Hausberg.

Auf der anderen Seite, oberhalb vom Stadtrainsee, liegt der Baumkronenweg. Du läufst 200 Meter weit auf einem Steg zwischen den Wipfeln, 23 Meter über dem Boden. Kinder ab acht und mutige Erwachsene nehmen danach die Röhrenrutsche ins Tal, 190 Meter lang.`,
 vor:["Marktplatz und Elztalmuseum mit Orgeln","Aufstieg zur Kastelburg","Baumkronenweg mit Röhrenrutsche"],
 src:[FRQ.w("Waldkirch"),["Hochschwarzwald: Baumkronenweg Waldkirch","https://www.hochschwarzwald.de/erleben/ausflugsziele/ausflugsziele-schwarzwald/baumkronenweg-waldkirch"],["Stadt Waldkirch","https://www.stadt-waldkirch.de/"]]},

{k:"hochburg", n:"Ruine Hochburg", c:["burg"], lat:48.11686, lon:7.90039, km:18, d:2, q:"Hochburg, Emmendingen",
 pt:{min:55, how:[["🚆","Zug nach Emmendingen, ca. 15 Min."],["🚶","Zu Fuß ca. 45 Min. durch Felder und Wald oder Bus Richtung Sexau"]]},
 car:{min:25, park:"Parkplatz unterhalb der Burg."},
 x:`Die Hochburg bei Emmendingen ist nach dem Heidelberger Schloss und der Burg Rötteln die drittgrößte Burganlage in Baden. Du kletterst durch Tore, Keller und Bastionen und hast oft alles für dich allein. 1689 sprengten französische Soldaten die Mauern. Von oben siehst du über Weinberge bis zu den Vogesen.`,
 src:[FRQ.w("Hochburg","Hochburg_(Emmendingen)"),["Verein zur Erhaltung der Ruine Hochburg","https://www.hochburg.de/"]]},

/* ---- Kaiserstuhl ---- */
{k:"breisach", n:"Breisach am Rhein", c:["dorf","wein"], lat:48.02917, lon:7.57972, km:25, d:2, q:"Stephansmünster, Breisach am Rhein",
 pt:{min:40, how:[["🚆","S-Bahn nach Breisach, ca. 30 Min."],["🚶","Vom Bahnhof ca. 10 Min. hinauf zum Münster"]]},
 car:{min:30, park:"Parkplätze am Rheinufer und am Fuß des Münsterbergs."},
 x:`Auf einem Felsen über dem Rhein steht das Breisacher Münster. Innen wartet ein riesiges Bild vom Jüngsten Gericht, gemalt von Martin Schongauer, und ein Altar, der aus Lindenholz geschnitzt ist, als wäre es Wachs. Vom Münsterplatz siehst du hinüber nach Frankreich.`,
 l:`Breisach liegt auf einem Felsen, und wer diesen Felsen hatte, kontrollierte den Rhein. Darum wurde die Stadt immer wieder belagert und zerstört, zuletzt am Ende des Zweiten Weltkriegs. Danach lag fast alles in Trümmern. 1950 stimmten die Bürger bei einer Abstimmung mit großer Mehrheit für ein vereintes Europa.

Oben steht das Stephansmünster. An drei Wänden im Westen hat Martin Schongauer am Ende des 15. Jahrhunderts das Jüngste Gericht gemalt, zusammen etwa 145 Quadratmeter. Die Farben sind verblasst, aber wenn du dich an das Licht gewöhnst, treten die Figuren langsam hervor: links die Seligen, rechts die Hölle.

Vorne im Chor steht der Hochaltar, geschnitzt zwischen 1523 und 1526. Vom Künstler kennt man nur die Buchstaben H L. Haare, Gewänder und Wolken wirbeln, als würde ein Sturm durch das Holz gehen.

Danach spazierst du über den Münsterberg und hinunter zum Rhein. Dort fahren Ausflugsschiffe, und über die Brücke bist du in Frankreich. Breisach ist auch ein guter Start für Ausflüge in den Kaiserstuhl und mit dem Bus nach Colmar.`,
 vor:["Wandbild von Schongauer und Hochaltar im Münster","Blick vom Münsterberg nach Frankreich","Rheinufer mit Ausflugsschiffen"],
 src:[FRQ.w("Breisacher Stephansmünster"),["Breisach Tourismus","https://tourismus.breisach.de/"],FRQ.w("Breisach am Rhein")]},

{k:"badberg", n:"Kaiserstuhl: Badberg und Weinterrassen", c:["natur","wein"], lat:48.09593, lon:7.67718, km:25, d:2, m:[3,4,5,6,7,8,9,10,11], q:"Badberg, Vogtsburg im Kaiserstuhl",
 pt:{min:70, how:[["🚆","S-Bahn über Gottenheim oder Breisach zum Kaiserstuhl, ca. 40 Min."],["🚌","Bus nach Oberbergen oder Alt-Vogtsburg, ca. 20 Min."]]},
 car:{min:35, park:"Wanderparkplatz an der Straße zwischen Alt-Vogtsburg und Oberbergen."},
 sn:"Am schönsten im Frühling zur Kirsch- und Orchideenblüte und im Oktober, wenn die Reben gelb sind.",
 x:`Der Kaiserstuhl war einmal ein Vulkan, und heute ist er einer der wärmsten Flecken Deutschlands. Auf den Trockenwiesen am Badberg blühen im Mai wilde Orchideen, in den Lösswänden brüten bunte Bienenfresser, und in der Sonne liegen grüne Smaragdeidechsen. Rundherum ziehen sich Weinterrassen wie Treppen über die Hügel.`,
 l:`Vor 19 bis 16 Millionen Jahren spuckte hier ein Vulkan Feuer. Übrig blieb ein kleines Gebirge mitten in der Ebene, sein höchster Punkt heißt Totenkopf und ist 557 Meter hoch. In der Eiszeit wehte der Wind feinen Staub vom Rhein herüber, den Löss. Er liegt an manchen Stellen bis zu 40 Meter dick und macht den Boden so fruchtbar.

Durch den weichen Löss haben Wagen und Regen über Jahrhunderte tiefe Hohlwege gegraben. In die senkrechten Wände bauen Bienenfresser ihre Höhlen, Vögel so bunt, dass man sie in Afrika vermutet.

Der Badberg in der Mitte ist seit 1969 geschützt. Hier wird kein Wein angebaut, stattdessen blühen auf mageren Wiesen seltene Pflanzen. Über 30 Orchideenarten wachsen im Kaiserstuhl. Bitte bleib auf den Wegen und pflück nichts.

Eine schöne Runde führt von Alt-Vogtsburg über den Badberg nach Oberbergen und zurück, etwa zwei bis drei Stunden. Danach sitzt du in Oberbergen oder Oberrotweil in einer Weinstube. Hier wachsen vor allem Grauburgunder und Spätburgunder, und nirgends schmecken sie so gut wie mit Blick auf ihren Hang.`,
 vor:["Rundweg über den Badberg","Lösshohlwege rund um Bickensohl","Weinterrassen bei Oberbergen"],
 src:[FRQ.w("Kaiserstuhl","Kaiserstuhl_(Gebirge)"),["Naturgarten Kaiserstuhl","https://www.naturgarten-kaiserstuhl.de/"],FRQ.st]},

{k:"burkheim", n:"Burkheim", c:["dorf","wein"], lat:48.10113, lon:7.59821, km:30, d:1, q:"Mittelstadt, Burkheim, Vogtsburg",
 pt:{min:65, how:[["🚆","S-Bahn nach Breisach, ca. 30 Min."],["🚆","Kaiserstuhlbahn bis Burkheim-Bischoffingen, ca. 15 Min."],["🚶","ca. 15 Min. in den Ort"]]},
 car:{min:35, park:"Parkplatz unterhalb des Stadttors."},
 x:`Burkheim besteht fast nur aus einer einzigen Straße, und die ist wunderschön. Hinter dem alten Stadttor reihen sich Fachwerkhäuser, Weinstuben und kleine Läden. Das Rathaus stammt von 1604, und in einem Haus dreht sich alles um Korkenzieher. In der Saison zieht einmal pro Woche ein Nachtwächter durch die Gasse.`,
 src:[FRQ.w("Burkheim","Burkheim_(Vogtsburg)"),["Stadt Vogtsburg","https://www.vogtsburg.de/"],FRQ.st]},

{k:"endingen", n:"Endingen am Kaiserstuhl", c:["dorf","wein"], lat:48.14108, lon:7.70311, km:25, d:2, q:"Marktplatz, Endingen am Kaiserstuhl",
 pt:{min:45, how:[["🚆","S-Bahn über Riegel oder Gottenheim nach Endingen, ca. 35 bis 40 Min."],["🚶","Vom Bahnhof ca. 5 Min. in die Altstadt"]]},
 car:{min:30, park:"Parkplätze am Rand der Altstadt."},
 x:`Ein lebendiges Weinstädtchen mit Brunnen, Fachwerk und einem Stadttor, das hier alle Torli nennen. Das Rathaus war 1617 ein Kornhaus. Endingen ist auch zum Essen eine gute Adresse. Oben auf dem Katharinenberg steigst du auf einen 22 Meter hohen Turm und siehst Schwarzwald und Vogesen zugleich.`,
 src:[FRQ.w("Endingen am Kaiserstuhl"),["Stadt Endingen","https://www.endingen.de/"],["Naturgarten Kaiserstuhl","https://www.naturgarten-kaiserstuhl.de/"]]},

/* ---- Markgräflerland ---- */
{k:"staufen", n:"Staufen und Münstertal", c:["dorf","burg","kloster","wein"], lat:47.88156, lon:7.73154, km:20, d:2, q:"Marktplatz, Staufen im Breisgau",
 pt:{min:40, how:[["🚆","Zug nach Bad Krozingen, ca. 10 bis 15 Min."],["🚆","Münstertalbahn nach Staufen, ca. 7 Min."],["🚶","Vom Bahnhof ca. 5 Min. in die Altstadt"]]},
 car:{min:25, park:"Parkplätze am Rand der Altstadt."},
 x:`In Staufen soll um 1539 der echte Doktor Faust gestorben sein, geholt vom Teufel. Über dem Städtchen steht eine Burgruine mitten im Weinberg, unten fließt ein Bach durch die Gassen. Achte auf die Risse an den Häusern: Seit einer missglückten Bohrung hebt sich die Altstadt.`,
 l:`Am Gasthaus Löwen am Marktplatz steht es an der Wand: Hier, in Zimmer Nummer fünf, sei 1539 der Doktor Faust gestorben. Der Teufel habe ihm das Genick gebrochen. Wahrscheinlicher ist, dass dem Alchemisten ein Versuch um die Ohren flog. Der echte Faust wurde später zur berühmtesten Figur von Goethe.

Schau dir danach die Häuser genauer an. 2007 bohrte man hinter dem Rathaus nach Erdwärme, um umweltfreundlich zu heizen. Wasser drang in eine Gipsschicht, die aufquoll, und seitdem hob sich die Altstadt. Über 260 Häuser bekamen Risse. „Staufen darf nicht zerbrechen“ stand auf Plakaten an den Fassaden. Inzwischen hebt sich der Boden viel langsamer.

Durch die Reben steigst du in etwa zwanzig Minuten zur Burg hinauf. Im Dreißigjährigen Krieg brannten schwedische Soldaten sie 1632 nieder. Von oben siehst du ins Markgräflerland und ins Münstertal.

Wenn du noch Zeit hast, fahr mit der kleinen Bahn weiter ins Münstertal. Dort liegt das Kloster St. Trudpert mit seiner großen Barockkirche, umgeben von Wiesen. In Staufen selbst ist auch die Brennerei Schladerer zu Hause, bekannt für ihr Kirschwasser.`,
 vor:["Marktplatz mit Gasthaus Löwen und Rathaus","Aufstieg durch die Reben zur Burgruine","Kloster St. Trudpert im Münstertal"],
 src:[FRQ.w("Staufen im Breisgau"),["Ferienregion Münstertal Staufen","https://www.muenstertal-staufen.de/"],FRQ.w("Kloster St. Trudpert")]},

{k:"sulzburg", n:"Sulzburg", c:["dorf","kloster"], lat:47.84129, lon:7.71052, km:27, d:2, q:"St. Cyriak, Sulzburg",
 pt:{min:55, how:[["🚆","Zug nach Heitersheim, ca. 15 bis 20 Min."],["🚌","Bus nach Sulzburg, ca. 15 Min."]]},
 car:{min:30, park:"Parkplätze am Ortseingang."},
 x:`Ein stilles Städtchen am Waldrand mit großer Vergangenheit. Die Kirche St. Cyriak wurde 993 geweiht und ist eine der ältesten in Deutschland. Sie wirkt mit ihren dicken Mauern und kleinen Fenstern ganz schlicht. In der Nähe erinnern eine restaurierte Synagoge und ein jüdischer Friedhof im Wald an die Gemeinde, die hier lebte.`,
 src:[["Stadt Sulzburg","https://www.sulzburg.de/"],FRQ.w("Sulzburg"),FRQ.w("St. Cyriak","St._Cyriak_(Sulzburg)")]},

{k:"badenweiler", n:"Badenweiler", c:["therme","burg","dorf"], lat:47.80234, lon:7.67215, km:35, d:2, rain:1, q:"Cassiopeia Therme, Badenweiler",
 pt:{min:55, how:[["🚆","Zug nach Müllheim, ca. 20 bis 30 Min."],["🚌","Bus nach Badenweiler, ca. 15 Min."]]},
 car:{min:40, park:"Parkhäuser am Ortsrand, das Zentrum ist weitgehend autofrei."},
 x:`Schon die Römer badeten hier. Ihre Thermen liegen unter einem Glasdach mitten im Kurpark und gehören zu den besterhaltenen nördlich der Alpen. Gleich daneben schwimmst du in der Cassiopeia Therme in warmem Wasser. Der Park mit seinen riesigen alten Bäumen und der Burgruine ist ein Ausflug für sich.`,
 l:`Vor fast zweitausend Jahren fanden die Römer hier eine warme Quelle und bauten ein großes Bad. Es ist genau symmetrisch angelegt, mit heißen, warmen und kalten Becken und einer Heizung unter dem Boden. Dann geriet es in Vergessenheit, bis man es 1783 wieder ausgrub. Heute schützt ein Glasdach die Mauern, und du gehst auf Stegen darüber.

Gleich nebenan liegt die Cassiopeia Therme. Du schwimmst unter einer Kuppel oder im alten Marmorbad, bei 32 bis 36 Grad, und draußen siehst du über die Rheinebene.

Der Kurpark steigt den Hang hinauf bis zur Burgruine. Weil es hier so mild ist, wachsen Zedern, Mammutbäume und sogar Pflanzen vom Mittelmeer. Ein kleiner Garten zeigt alte Sorten vom Gutedel, dem typischen Wein der Gegend.

Badenweiler hat auch einen traurigen Platz in der Literatur. Im Sommer 1904 kam der russische Dichter Anton Tschechow schwer krank hierher. Er starb im Juli in einem Hotel am Kurpark, angeblich nach einem letzten Glas Champagner. Im Ort erinnert ein Museum an ihn.`,
 vor:["Römische Badruine unter dem Glasdach","Kurpark und Burgruine","Cassiopeia Therme"],
 src:[FRQ.w("Badenweiler"),["Badenweiler Tourismus","https://www.badenweiler.de/"],["Cassiopeia Therme","https://www.cassiopeiatherme.de/"]]},

{k:"keidel", n:"Keidel Therme", c:["therme"], lat:47.98359, lon:7.76769, km:8, d:2, rain:1, q:"Keidel Mineral-Thermalbad, Freiburg",
 pt:{min:30, how:[["🚊","Straßenbahn Richtung Westen, dann Bus bis zum Thermalbad, zusammen ca. 30 Min."]]},
 car:{min:15, park:"Parkplatz am Bad."},
 sn:"Täglich 9 bis 21 Uhr, Sauna ab 10 Uhr.",
 x:`Das Thermalbad der Stadt liegt im Mooswald, umgeben von Bäumen. Das Wasser ist 34 Grad warm, in der heißen Quelle sogar 38, und im Winter dampft draußen das Becken. Der Eintritt kostet seit Dezember 2026 unter der Woche 21,20 Euro, am Wochenende etwas mehr. Genau richtig für einen Regentag.`,
 src:[["Freiburg Tourismus: Keidel Mineral-Thermalbad","https://visit.freiburg.de/en/keidel-mineral-thermalbad"],["Keidel Therme","https://www.keideltherme.de/"]]},

/* ---- Rheinebene ---- */
{k:"europapark", n:"Europa-Park Rust", c:["feste"], lat:48.26499, lon:7.72073, km:40, d:3, q:"Europa-Park, Rust",
 pt:{min:55, how:[["🚆","Zug nach Ringsheim/Europa-Park, ca. 25 bis 30 Min."],["🚌","Shuttlebus zum Park, ca. 10 Min."]]},
 car:{min:35, park:"Großer, kostenpflichtiger Parkplatz am Park."},
 sn:"2027: Winter bis 9. Januar, vom 10. Januar bis 6. März geschlossen, Sommer ab 20. März.",
 x:`Der meistbesuchte Freizeitpark im deutschsprachigen Raum, in Europa liegt nur Disneyland Paris davor. Über 100 Attraktionen verteilen sich auf 20 Themenbereiche, die meisten sehen aus wie Länder in Europa. 14 Achterbahnen sind dabei, aber auch viel Ruhiges für Kinder. Kauf dein Ticket vorher online und komm früh.`,
 l:`1975 suchte Franz Mack einen Ort, um seine Karussells und Fahrgeschäfte zu zeigen. Seine Familie baute sie schon lange in Waldkirch. In Rust fand er einen alten Schlosspark, und daraus wurde der Europa-Park. Bis heute gehört er der Familie Mack, und die Achterbahnen kommen oft aus dem eigenen Werk.

Der Park ist in 20 Themenbereiche geteilt, die meisten sind Ländern in Europa nachgebaut. Du gehst durch eine griechische Gasse, ein Schweizer Bergdorf und einen englischen Platz. Über 100 Attraktionen gibt es, darunter 14 Achterbahnen. 2023 kamen mehr als sechs Millionen Gäste.

An einem Tag schaffst du nicht alles. Fang morgens ganz hinten an, dort sind die Schlangen zuerst kurz, und nutz die Wartezeiten in der App. Am Wochenende und in den Ferien ist es sehr voll.

Im Advent und im Herbst ist der Park besonders schön geschmückt, mit Tausenden Lichtern oder Kürbissen. Gleich nebenan liegt die Wasserwelt Rulantica, für die du eine eigene Karte brauchst. Sie ist auch bei schlechtem Wetter eine gute Idee.`,
 vor:["Ticket vorher online kaufen","Alter Schlosspark mit Schloss Balthasar","Wasserwelt Rulantica (eigenes Ticket)"],
 src:[["Europa-Park","https://www.europapark.de/"],FRQ.w("Europa-Park"),["park-hirsch.de: Öffnungszeiten","https://www.park-hirsch.de/europa-park/oeffnungszeiten/"]]},

{k:"taubergiessen", n:"Taubergießen", c:["natur"], lat:48.27292, lon:7.71923, km:42, d:2, m:[4,5,6,7,8,9,10], q:"Naturzentrum Rheinauen, Rust",
 pt:{min:65, how:[["🚆","Zug nach Ringsheim/Europa-Park, ca. 25 bis 30 Min."],["🚌","Bus nach Rust, ca. 10 bis 15 Min."],["🚶","zu Fuß weiter zu den Wegen"]]},
 car:{min:40, park:"Wanderparkplätze bei Rust und Kappel."},
 sn:"Kahnfahrten von Frühling bis Herbst und nur mit Anmeldung. Nimm Mückenschutz mit.",
 x:`So sah der Rhein aus, bevor man ihn begradigt hat: stille Seitenarme, Auwald, Libellen und Eisvögel. Am schönsten erlebst du das Schutzgebiet bei einer geführten Fahrt im flachen Fischerkahn, den ein Bootsführer mit der Stange schiebt. Das Wasser ist an manchen Stellen glasklar bis auf den Grund.`,
 src:[FRQ.w("Taubergießen"),["Naturzentrum Rheinauen Rust","https://www.naturzentrum-rheinauen.de/"]]},

/* ---- Elsass ---- */
{k:"colmar", n:"Colmar", c:["dorf"], lat:48.07399, lon:7.35730, km:45, d:3, q:"Petite Venise, Colmar",
 pt:{min:80, how:[["🚆","S-Bahn nach Breisach, ca. 30 Min."],["🚌","Bus über Neuf-Brisach nach Colmar, ca. 40 Min. Am Wochenende fährt er selten, vorher den Fahrplan prüfen."]]},
 car:{min:50, park:"Parkhäuser rund um die Altstadt. "+FR_CH},
 x:`Fachwerk in allen Farben, Kanäle mit Blumenkästen und eines der berühmtesten Kunstwerke Europas. Colmar ist wie gemacht für einen Tag zum Schlendern. Im Unterlinden-Museum steht der Isenheimer Altar von Matthias Grünewald, so eindringlich, dass viele nur deswegen kommen.`,
 l:`Colmar hatte Glück. Kein Krieg hat die Altstadt zerstört, und so gehst du durch Gassen aus vielen Jahrhunderten. Das Pfisterhaus von 1537 hat einen Erker und bemalte Wände. An der Maison des Têtes von 1609 schauen dich über hundert kleine Köpfe an.

Am Fluss Lauch liegt Petite Venise, Klein-Venedig. Früher wohnten hier Gemüsebauern und Fischer, gleich daneben die Gerber. Heute ist es der Platz für das schönste Foto des Tages, am besten morgens oder am Abend, wenn die Reisebusse weg sind.

Nimm dir Zeit für das Museum Unterlinden in einem alten Kloster. Dort steht der Isenheimer Altar, gemalt Anfang des 16. Jahrhunderts von Matthias Grünewald. Er war für ein Spital gemacht, in dem Menschen mit einer schrecklichen Krankheit lagen. Sie sollten sehen, dass auch Christus gelitten hat. Dreh dich danach zur Auferstehung um, sie leuchtet wie ein Sonnenaufgang.

In der Dominikanerkirche hängt noch ein Schatz: die Maria im Rosenhag von Martin Schongauer aus dem Jahr 1473. Und Colmar ist die Heimat von Bartholdi, dem Schöpfer der Freiheitsstatue in New York.`,
 vor:["Unterlinden-Museum mit Isenheimer Altar","Petite Venise und Gerberviertel","Pfisterhaus und Maison des Têtes"],
 src:[FRQ.w("Colmar"),["Tourisme Colmar","https://www.tourisme-colmar.com/"],["Musée Unterlinden","https://www.musee-unterlinden.com/"]]},

{k:"neufbrisach", n:"Neuf-Brisach", c:["burg","dorf"], lat:48.01778, lon:7.52836, km:30, d:1, q:"Place d'Armes, Neuf-Brisach",
 pt:{min:60, how:[["🚆","S-Bahn nach Breisach, ca. 30 Min."],["🚌","Bus Richtung Colmar bis Neuf-Brisach, ca. 10 bis 15 Min. Am Wochenende selten."]]},
 car:{min:35, park:"Parken am großen Platz in der Mitte. "+FR_CH},
 x:`Von oben sieht diese Stadt aus wie ein Stern. Der Festungsbaumeister Vauban plante sie um 1700 auf dem Reißbrett, als Achteck mit geraden Straßen und einem großen Platz in der Mitte. Heute gehört sie zum Welterbe der UNESCO. In den breiten Gräben gehst du einmal um die ganze Stadt herum.`,
 src:[FRQ.w("Neuf-Brisach"),["UNESCO: Festungsanlagen von Vauban","https://whc.unesco.org/en/list/1283/"]]},

{k:"riquewihr", n:"Riquewihr und Kaysersberg", c:["dorf","wein","burg"], lat:48.16720, lon:7.29563, km:60, d:3, q:"Riquewihr",
 pt:null,
 car:{min:65, park:"Kostenpflichtige Parkplätze am Ortsrand. "+FR_CH+FR_DRIVE},
 x:`Zwei der schönsten Weindörfer im Elsass, nur gut zehn Minuten voneinander entfernt. Riquewihr liegt mit seinen bunten Fachwerkhäusern mitten in den Reben. In Kaysersberg führt eine befestigte Brücke über den Bach, darüber steht eine Burgruine. Hier wurde Albert Schweitzer geboren.`,
 l:`Die Elsässer Weinstraße zieht sich am Fuß der Vogesen von Dorf zu Dorf. Wenn du nur Zeit für zwei hast, nimm diese.

Riquewihr sieht noch fast so aus wie im 16. Jahrhundert. Du gehst die Hauptstraße hinauf bis zum Dolder, einem 25 Meter hohen Torturm von 1291. Rechts und links stehen Häuser in Gelb, Blau und Rosa, viele gehören seit Generationen Winzern. Über dem Dorf liegt der Schoenenbourg, ein berühmter Hang für Riesling.

Komm früh am Morgen oder am späten Nachmittag. Mittags schieben sich große Gruppen durch die Straße, im Advent ist es am vollsten.

Kaysersberg ist etwas größer und wirkt lebendiger. Am Bach steht das Fachwerk dicht an dicht, und die alte Brücke hat Schießscharten. In zehn Minuten bist du oben an der Burgruine und schaust über Dächer und Reben. Am Ortsrand steht das Geburtshaus von Albert Schweitzer, dem Arzt und Friedensnobelpreisträger.

Probier dazu einen Flammkuchen und einen Gugelhupf, beides gehört hier einfach dazu.`,
 vor:["Hauptstraße und Dolder in Riquewihr","Befestigte Brücke und Burg in Kaysersberg","Weinprobe bei einem Winzer im Dorf"],
 src:[FRQ.w("Riquewihr"),FRQ.w("Kaysersberg"),["Pays de Ribeauvillé et Riquewihr","https://www.ribeauville-riquewihr.com/"]]},

{k:"koenigsburg", n:"Hohkönigsburg (Haut-Kœnigsbourg)", c:["burg"], lat:48.24938, lon:7.34394, km:70, d:3, rain:1, q:"Château du Haut-Koenigsbourg, Orschwiller",
 pt:null,
 car:{min:70, park:"Parken am Straßenrand unterhalb der Burg. "+FR_CH},
 x:`Eine Ritterburg wie aus dem Film, auf 757 Metern hoch über der Rheinebene. Kaiser Wilhelm der Zweite ließ die Ruine von 1901 bis 1908 wieder aufbauen, mit Zugbrücke, Rittersaal und Kanonen. Rund 500.000 Menschen kommen im Jahr. Von den Mauern siehst du bis zum Schwarzwald.`,
 l:`Schon 1147 wird hier oben eine Burg erwähnt. Sie wurde zweimal zerstört: 1462, weil Raubritter darin saßen, und 1633, als schwedische Soldaten sie nach 52 Tagen Belagerung in Brand steckten. Danach war sie über 250 Jahre lang eine Ruine.

Um 1900 gehörte das Elsass zum Deutschen Reich. Die Stadt Schlettstadt schenkte die Ruine Kaiser Wilhelm dem Zweiten, und der hatte große Pläne. Der Architekt Bodo Ebhardt baute sie von 1901 bis 1908 wieder auf, so wie er sich eine Burg um 1500 vorstellte. Manche Fachleute spotteten damals über das Ergebnis. Heute weiß man, dass vieles gut getroffen ist.

Für den Kaiser war die Burg auch ein Zeichen: Seht her, das Elsass ist deutsch. Zehn Jahre später war der Krieg verloren, und die Burg gehörte Frankreich.

Du gehst über die Zugbrücke, durch enge Treppen und in den großen Saal mit bemalter Decke. Auf der großen Bastion stehen Kanonen, und bei klarer Sicht reicht der Blick bis zum Schwarzwald und manchmal zu den Alpen. Gut lässt sich das mit Riquewihr oder Ribeauvillé verbinden.`,
 vor:["Kaisersaal mit bemalter Decke","Große Bastion mit Kanonen","Weinstraße mit Ribeauvillé und Riquewihr"],
 src:[FRQ.w("Hohkönigsburg"),["Château du Haut-Kœnigsbourg","https://www.haut-koenigsbourg.fr/de/"]]},

{k:"strassburg", n:"Straßburg", c:["dorf","kloster"], lat:48.58189, lon:7.75105, km:85, d:3, rain:1, q:"Cathédrale Notre-Dame, Strasbourg",
 pt:{min:85, how:[["🚆","Zug nach Offenburg, ca. 30 bis 45 Min."],["🚆","Ortenau-S-Bahn über Kehl nach Straßburg, ca. 30 Min."],["🚶","Vom Bahnhof ca. 15 Min. in die Altstadt"]]},
 car:{min:75, park:"Am besten Park and Ride am Stadtrand, dann Tram. In der Stadt gilt eine Umweltzone mit Crit’Air-Plakette. "+FR_CH},
 x:`Das Straßburger Münster war über 200 Jahre lang das höchste Bauwerk der Welt. Sein Turm misst 142 Meter und wirkt trotzdem leicht wie Spitze. Rundherum liegt eine Altstadt auf einer Insel mit Fachwerk, Kanälen und dem Gerberviertel Petite France. Für einen Tag fast zu viel, also fang früh an.`,
 l:`Straßburg war mal deutsch, mal französisch, und beides schmeckst und siehst du bis heute. Die Altstadt liegt auf einer Insel in der Ill und gehört zum Welterbe der UNESCO.

In der Mitte steht das Münster. An ihm wurde von 1176 bis 1439 gebaut, und weil der zweite Turm nie fertig wurde, sieht es schief und doch vollkommen aus. Bis 1874 war es das höchste Bauwerk der Welt. Der junge Goethe war so begeistert, dass er eine Schrift darüber verfasste, und er ritzte sogar seinen Namen in den Stein.

Innen wartet die astronomische Uhr. Die heutige stammt aus den Jahren um 1840 und zeigt Planeten, Mondphasen und Feiertage. Einmal am Tag, mittags gegen halb eins, ziehen die Apostel an Christus vorbei, und ein Hahn kräht. Dafür brauchst du eine Karte.

Danach gehst du nach Petite France, wo früher Gerber und Müller lebten. Die Häuser haben offene Dachböden, in denen Häute trockneten. Von der Terrasse des Barrage Vauban siehst du über die gedeckten Brücken bis zum Münster. Wenn du müde bist, nimm ein Schiff, es fährt einmal um die Altstadt und bis zum Europaparlament.`,
 vor:["Münster mit astronomischer Uhr","Petite France und gedeckte Brücken","Schifffahrt rund um die Altstadt"],
 src:[FRQ.w("Straßburger Münster"),["Visit Strasbourg","https://www.visitstrasbourg.fr/"],["UNESCO: Strasbourg","https://whc.unesco.org/en/list/495/"]]},

{k:"mulhouse", n:"Automuseum Mülhausen", c:["feste"], lat:47.76083, lon:7.32861, km:60, d:3, rain:1, q:"Cité de l'Automobile, Mulhouse",
 pt:{min:85, how:[["🚆","Zug nach Mulhouse, direkt oder mit Umstieg in Müllheim, ca. 45 bis 65 Min."],["🚊","Tram bis zum Automuseum, ca. 15 Min."]]},
 car:{min:50, park:"Parkplatz am Museum. "+FR_CH},
 x:`Eine der größten Automobilsammlungen der Welt, in einer alten Textilfabrik. Die Brüder Schlumpf kauften heimlich Hunderte Oldtimer, vor allem Bugattis, bis ihre Firma pleite war. Heute gehört die Sammlung der Öffentlichkeit, und du gehst durch lange Reihen glänzender Autos. Auch für Leute, die sonst nichts mit Autos anfangen.`,
 src:[FRQ.w("Cité de l’Automobile"),["Musée National de l'Automobile","https://www.musee-automobile.fr/"]]},

/* ---- Dreiländereck ---- */
{k:"basel", n:"Basel", c:["dorf"], lat:47.55642, lon:7.59224, km:70, d:3, rain:1, q:"Basler Münster",
 pt:{min:65, how:[["🚆","ICE oder Regionalzug nach Basel Bad Bf oder SBB, ca. 40 bis 65 Min."],["🚊","Tram in die Altstadt, ca. 10 Min."]]},
 car:{min:60, park:"Parkhäuser am Rand der Altstadt, teuer. Auf Schweizer Autobahnen brauchst du die Vignette. "+FR_CH},
 x:`Eine Stadt am Rheinknie, voller Museen und trotzdem gemütlich. Vom Platz hinter dem roten Münster siehst du auf den Fluss, und kleine Fähren treiben ohne Motor hinüber, nur an einem Seil und mit der Strömung. Kunstmuseum und Fondation Beyeler gehören zu den besten in Europa.`,
 l:`Basel liegt da, wo der Rhein nach Norden abbiegt und drei Länder aufeinandertreffen. Die Altstadt steigt links und rechts vom Fluss den Hügel hinauf.

Oben steht das Münster aus rotem Sandstein. 1019 wurde es in Gegenwart von Kaiser Heinrich dem Zweiten geweiht. 1356 zerstörte ein schweres Erdbeben Türme und Gewölbe, danach baute man es neu auf. An der Nordseite findest du die Galluspforte, ein Portal voller Figuren aus dem 12. Jahrhundert. In der Kirche ist der Gelehrte Erasmus von Rotterdam begraben.

Hinter dem Münster liegt die Pfalz, eine Terrasse fast zwanzig Meter über dem Rhein. Von hier gehst du die Treppe hinunter zur Fähre. Sie hat keinen Motor, sondern hängt an einem Seil, und die Strömung schiebt sie hinüber.

Dann musst du dich entscheiden: Kunstmuseum mit Holbein und Picasso, das Museum Tinguely mit seinen klappernden Maschinen oder die Fondation Beyeler draußen in Riehen mit ihrem Garten. Im Sommer machst du es wie die Basler: Kleider in den wasserdichten Schwimmsack packen und den Rhein hinuntertreiben. Und denk daran, die Schweiz ist teuer.`,
 vor:["Münster, Kreuzgang und Pfalz","Mit der Seilfähre über den Rhein","Kunstmuseum oder Fondation Beyeler"],
 src:[FRQ.w("Basler Münster"),["Basel Tourismus","https://www.basel.com/de"],FRQ.w("Basel")]},

{k:"vitra", n:"Vitra Campus, Weil am Rhein", c:["feste"], lat:47.60167, lon:7.61886, km:60, d:2, rain:1, q:"Vitra Design Museum, Weil am Rhein",
 pt:{min:75, how:[["🚆","Zug nach Weil am Rhein oder Basel Bad Bf, ca. 45 bis 60 Min."],["🚌","Bus 55 bis Vitra, ca. 10 Min."]]},
 car:{min:50, park:"Kostenloser Parkplatz am Campus."},
 x:`Auf einem Werksgelände in den Feldern haben die berühmtesten Architekten der Welt gebaut: Frank Gehry das weiße Museum von 1989, Zaha Hadid die spitze Feuerwache, Herzog und de Meuron das VitraHaus aus gestapelten Giebelhäusern. Dazu gibt es Ausstellungen über Möbel und Design und einen Garten voller Stauden.`,
 l:`1981 brannte ein großer Teil der Möbelfabrik Vitra ab. Statt einfach neue Hallen hinzustellen, lud der Chef Rolf Fehlbaum Architekten ein, die damals noch kaum jemand kannte. So entstand ein Freilichtmuseum der modernen Architektur.

1989 baute Frank Gehry hier sein erstes Haus in Europa, das weiße Vitra Design Museum, verdreht und verschachtelt wie eine Skulptur. Die Feuerwache war das erste große Gebäude, das von Zaha Hadid wirklich gebaut wurde. Alles ist spitz und schräg, als würde der Beton losrennen. Ganz still ist dagegen der Pavillon von Tadao Ando.

Am bekanntesten ist das VitraHaus von 2010. Herzog und de Meuron haben zwölf lange Häuser mit Giebeldach wie Bauklötze übereinandergestapelt. Du fährst mit dem Lift nach oben und gehst durch eingerichtete Räume hinunter. Der Eintritt dort ist frei.

Im Schaudepot stehen rund 400 Möbel, von den ersten Bugholzstühlen bis zum 3-D-Druck. Die Feuerwache und andere Gebäude siehst du von innen nur bei einer Architekturführung. Buch sie vorher.`,
 vor:["VitraHaus mit Blick ins Rheintal","Vitra Design Museum und Schaudepot","Architekturführung zur Feuerwache"],
 src:[FRQ.w("Vitra Design Museum"),["Vitra Design Museum","https://www.design-museum.de/"],["Vitra Campus","https://www.vitra.com/de-de/campus"]]},

/* ---- Weingüter ---- */
{k:"w-heger", n:"Weingut Dr. Heger, Ihringen", c:["wein"], lat:48.04447, lon:7.64707, km:20, d:1, q:"Weingut Dr. Heger, Bachenstraße 19, Ihringen",
 pt:{min:40, how:[["🚆","S-Bahn Richtung Breisach bis Ihringen, ca. 25 Min."],["🚶","ca. 10 Min. in den Ort"]]}, car:{min:30, park:FR_DRIVE},
 w:[frE(), frV("4,5"), frF(5)], visit:FR_WINE,
 x:`Der Landarzt Max Heger gründete das Weingut 1935 aus Leidenschaft, heute führt es die Familie in dritter und vierter Generation. Der Ihringer Winklerberg ist steil, steinig und einer der heißesten Weinberge Deutschlands. Von hier kommen kraftvolle Spätburgunder und Grauburgunder.`,
 src:[["Schwarzwald Tourismus: Weingut Dr. Heger","https://www.schwarzwald-tourismus.info/attraktionen/weingut-dr.-heger-weinhaus-heger-5d16567e3d"],["VDP: Dr. Heger","https://www.vdp.de/en/die-winzer/baden/dr-heger"],FRQ.e27,FRQ.v26]},

{k:"w-keller", n:"Weingut Franz Keller, Oberbergen", c:["wein"], lat:48.09471, lon:7.66251, km:27, d:1, q:"Weingut Franz Keller, Badbergstraße 44, Oberbergen",
 pt:{min:70, how:[["🚆","S-Bahn über Gottenheim oder Breisach zum Kaiserstuhl, ca. 40 Min."],["🚌","Bus nach Oberbergen, ca. 20 Min."]]}, car:{min:35, park:FR_DRIVE},
 w:[frE(), frV("4,5")], visit:FR_WINE,
 x:`Der Keller ist auf drei Etagen in den Weinberg gebaut, mit Reben auf dem Dach. So fließt der Wein von allein nach unten und muss nicht gepumpt werden. Friedrich Keller macht feine, trockene Burgunder. Zur Familie gehört auch der Schwarze Adler im Dorf, der seit 1969 einen Michelin-Stern hat.`,
 src:[["VDP: Franz Keller","https://www.vdp.de/en/die-winzer/baden/franz-keller"],["Baunetz Wissen: Weingut Keller","https://www.baunetzwissen.de/stadt--und-dachbegruenung/objekte/gewerbe-industrie/weingut-keller-in-oberbergen-8231640"],FRQ.e27,FRQ.v26]},

{k:"w-salwey", n:"Weingut Salwey, Oberrotweil", c:["wein"], lat:48.08903, lon:7.62953, km:28, d:1, q:"Weingut Salwey, Hauptstraße 2, Oberrotweil",
 pt:{min:65, how:[["🚆","S-Bahn nach Breisach, dann Kaiserstuhlbahn bis Oberrotweil, zusammen ca. 50 Min."],["🚶","ca. 10 Min. in den Ort"]]}, car:{min:35, park:FR_DRIVE},
 w:[frE(), frV("4,5"), frF(5)], visit:FR_WINE,
 x:`Konrad Salwey ist einer der eigenwilligsten Winzer am Kaiserstuhl. Sein Motto ist Zeit: Die Weine reifen lange in einem Keller, der bis zu zwölf Meter tief im Berg liegt. Fast alles dreht sich um Spätburgunder und Grauburgunder, die besten kommen vom Kirchberg, Eichberg und Henkenberg.`,
 src:[["VDP: Weingut Salwey","https://www.vdp.de/en/die-winzer/baden/vdpweingut-salwey"],FRQ.e27,FRQ.v26,FRQ.fa]},

{k:"w-bercher", n:"Weingut Bercher, Burkheim", c:["wein"], lat:48.10088, lon:7.59825, km:30, d:1, q:"Weingut Bercher, Mittelstadt 13, Burkheim",
 pt:{min:65, how:[["🚆","S-Bahn nach Breisach, dann Kaiserstuhlbahn bis Burkheim-Bischoffingen, zusammen ca. 50 Min."],["🚶","ca. 15 Min. in die Mittelstadt"]]}, car:{min:35, park:"Parkplatz unterhalb des Stadttors. "+FR_DRIVE},
 w:[frE(), frF(4)], visit:FR_WINE,
 x:`Mitten in der schönen Altstadt von Burkheim steht das Haus der Familie Bercher von 1756. Seit zehn Generationen macht sie Wein, heute führen Arne und Martin Bercher den Betrieb. Die besten Reben wachsen am Feuerberg auf Vulkanboden. Verbinde den Besuch mit einem Bummel durch das Städtchen.`,
 src:[["VDP: Bercher","https://www.vdp.de/en/die-winzer/baden/bercher"],["Schwarzwald Tourismus: Weingut Bercher","https://www.schwarzwald-tourismus.info/attraktionen/weingut-bercher-1cb5a11a4e"],FRQ.e27,FRQ.fa]},

{k:"w-michel", n:"Weingut Michel, Achkarren", c:["wein"], lat:48.06480, lon:7.62061, km:26, d:1, q:"Weingut Michel, Winzerweg 24, Achkarren",
 pt:{min:55, how:[["🚆","S-Bahn nach Breisach, dann Kaiserstuhlbahn bis Achkarren, zusammen ca. 45 Min."],["🚶","ca. 10 Min. in den Ort"]]}, car:{min:30, park:FR_DRIVE},
 w:[frE(), frF(4)], visit:FR_WINE,
 x:`Achkarren liegt in einem kleinen Tal, darüber steigt der steile Schlossberg auf, dunkel vom Vulkangestein. Die Familie Michel macht hier vor allem Burgunder, und ihr Grauburgunder gehört zu den besten in Deutschland. Im Eichelmann 2027 hat das Weingut die höchste Klasse.`,
 src:[["VDP: Michel","https://www.vdp.de/en/die-winzer/baden/michel"],FRQ.e27,FRQ.fa]},

{k:"w-gleichenstein", n:"Freiherr von Gleichenstein, Oberrotweil", c:["wein"], lat:48.09004, lon:7.62911, km:28, d:1, q:"Weingut Freiherr von Gleichenstein, Bahnhofstraße 12, Oberrotweil",
 pt:{min:65, how:[["🚆","S-Bahn nach Breisach, dann Kaiserstuhlbahn bis Oberrotweil, zusammen ca. 50 Min."],["🚶","ca. 5 Min. vom Bahnhof"]]}, car:{min:35, park:FR_DRIVE},
 w:[{s:"vin", l:"Winzer des Jahres Baden", y:"2026", u:FRU.gl}], visit:FR_WINE,
 x:`Ein altes Familiengut mit schönem Hof mitten in Oberrotweil. Der Vinum Weinguide 2026 kürte die Familie von Gleichenstein zum Winzer des Jahres in Baden. Typisch sind Weißburgunder, Grauburgunder und Spätburgunder von den Vulkanhängen rund um den Ort.`,
 src:[["Weingut Freiherr von Gleichenstein: Winzer des Jahres Baden", FRU.gl],["Meininger: Weingut Freiherr von Gleichenstein","https://www.meininger.de/firmenprofil/5379"]]},

{k:"w-schneider", n:"Weingut Schneider, Endingen", c:["wein"], lat:48.14278, lon:7.70037, km:25, d:1, q:"Weingut Reinhold und Cornelia Schneider, Königschaffhauser Straße 2, Endingen",
 pt:{min:45, how:[["🚆","S-Bahn nach Endingen, ca. 35 bis 40 Min."],["🚶","ca. 10 Min. zu Fuß"]]}, car:{min:30, park:FR_DRIVE},
 w:[frF(4)], visit:FR_WINE,
 x:`Ein kleiner Familienbetrieb am Rand der Endinger Altstadt. Die Schneiders lassen ihren Weinen Zeit und machen trockene Burgunder mit viel Charakter. Danach sind es nur ein paar Schritte zum Marktplatz und zu den guten Lokalen der Stadt.`,
 src:[["wein.plus: Weingut Reinhold & Cornelia Schneider","https://wineguide.wein-plus.eu/weingut-reinhold-cornelia-schneider"],FRQ.fa]},

{k:"w-hoefflin", n:"Weingut Höfflin, Bötzingen", c:["wein"], lat:48.08125, lon:7.71045, km:18, d:1, q:"Weingut Höfflin, Schambachhof, Bötzingen",
 pt:{min:50, how:[["🚆","S-Bahn über Gottenheim nach Bötzingen, ca. 20 Min."],["🚶","ca. 25 Min. zu Fuß zum Schambachhof"]]}, car:{min:25, park:"Parkplatz am Hof. "+FR_DRIVE},
 w:[frF(4)], visit:FR_WINE + " Von März bis Dezember öffnet der Hof am ersten Freitag im Monat ab 17 Uhr, mit Reservierung.",
 x:`Der Schambachhof liegt allein in den Reben am Ostrand des Kaiserstuhls. Die Familie Höfflin arbeitet seit Jahrzehnten nach den strengen Bio-Regeln von Bioland, auf Terrassen aus Löss. Die Weine sind lebendig und oft wenig bearbeitet, genau richtig, wenn du Naturweine magst.`,
 src:[["Schwarzwald Tourismus: Bio-Weingut Höfflin","https://www.schwarzwald-tourismus.info/attraktionen/bio-weingut-hoefflin-c4f175dfff"],FRQ.fa]},

{k:"w-huber", n:"Weingut Bernhard Huber, Malterdingen", c:["wein"], lat:48.16036, lon:7.81268, km:23, d:1, q:"Weingut Bernhard Huber, Heimbacher Weg 19, Malterdingen",
 pt:{min:45, how:[["🚆","Regionalzug nach Riegel-Malterdingen, ca. 15 Min."],["🚶","ca. 25 Min. zu Fuß oder kurz mit dem Bus"]]}, car:{min:25, park:FR_DRIVE},
 w:[frE(), frV("5")], visit:FR_WINE,
 x:`Für viele der beste Spätburgunder Deutschlands. Bernhard Huber machte das Dorf Malterdingen berühmt, heute führt sein Sohn Julian das Weingut. Rund 70 Prozent der Fläche sind Spätburgunder auf Muschelkalk. Eichelmann und Vinum geben die Höchstnote. Die Spitzenweine sind schnell ausverkauft und teuer, aber schon der einfache Malterdinger zeigt, worum es geht.`,
 src:[["VDP: Bernhard Huber","https://www.vdp.de/en/die-winzer/baden/bernhard-huber"],FRQ.e27,FRQ.v26]},

{k:"w-mwassmer", n:"Weingut Martin Waßmer, Schlatt", c:["wein"], lat:47.92202, lon:7.66977, km:20, d:1, q:"Weingut Martin Waßmer, Am Sportplatz 3, Bad Krozingen-Schlatt",
 pt:{min:45, how:[["🚆","Zug nach Bad Krozingen, ca. 10 bis 15 Min."],["🚌","Bus nach Schlatt, ca. 10 Min., oder ca. 45 Min. zu Fuß"]]}, car:{min:25, park:FR_DRIVE},
 w:[frE(), frV("5"), frF(4)], visit:FR_WINE,
 x:`Schlatt ist ein kleines Dorf mit gleich zwei Spitzenweingütern. Martin Waßmer füllt seit 1997 eigene Weine ab, seine Reben sind zum Teil über 40 Jahre alt. Bekannt ist er vor allem für Spätburgunder aus dem Markgräflerland. Beide großen Führer geben ihm die Höchstnote.`,
 src:[["Schwarzwald Tourismus: Weingut Martin Waßmer","https://www.schwarzwald-tourismus.info/attraktionen/weingut-martin-wassmer-5625d289e8"],FRQ.e27,FRQ.v26]},

{k:"w-fwassmer", n:"Weingut Fritz Waßmer, Schlatt", c:["wein"], lat:47.92310, lon:7.67643, km:20, d:1, q:"Weingut Fritz Waßmer, Lazariterstraße 2, Bad Krozingen-Schlatt",
 pt:{min:45, how:[["🚆","Zug nach Bad Krozingen, ca. 10 bis 15 Min."],["🚌","Bus nach Schlatt, ca. 10 Min., oder ca. 45 Min. zu Fuß"]]}, car:{min:25, park:FR_DRIVE},
 w:[frE(), {s:"eich", l:"Beste Rotweinkollektion", y:"2027", u:FRU.eich}, frF(4)], visit:FR_WINE,
 x:`Nur ein paar Straßen vom Weingut Martin Waßmer entfernt macht Fritz Waßmer ebenso großartigen Rotwein. Gelernt hat er auch in Burgund, seine ersten Weine kamen 1999 auf den Markt. Der Eichelmann zeichnete ihn 2027 für die beste Rotweinkollektion in Deutschland aus. Vor allem die Spätburgunder von alten Reben lohnen die Fahrt.`,
 src:[["Schwarzwald Tourismus: Weingut Fritz Waßmer","https://www.schwarzwald-tourismus.info/attraktionen/weingut-fritz-wassmer-e679e90233"],["Eichelmann 2027: alle Auszeichnungen", FRU.eich],FRQ.fa]},

{k:"w-ziereisen", n:"Weingut Ziereisen, Efringen-Kirchen", c:["wein"], lat:47.65479, lon:7.55914, km:55, d:1, q:"Weingut Ziereisen, Markgrafenstraße 17, Efringen-Kirchen",
 pt:{min:70, how:[["🚆","Regionalzug nach Efringen-Kirchen, ca. 45 bis 50 Min."],["🚶","ca. 20 Min. zu Fuß"]]}, car:{min:45, park:FR_DRIVE},
 w:[frV("4,5"), frF(5)], visit:FR_WINE,
 x:`Hanspeter Ziereisen hat gezeigt, dass aus dem einfachen Gutedel ein großer Wein werden kann. Seine Reben stehen auf Kalkboden kurz vor der Schweizer Grenze, und er lässt die Weine lange auf der Hefe liegen. Gut zu verbinden mit dem Vitra Campus oder Basel.`,
 src:[["Skurnik: Weingut Ziereisen","https://www.skurnik.com/producer/weingut-ziereisen/"],FRQ.v26,FRQ.fa]},

/* ---- Brauerei ---- */
{k:"b-rothaus", n:"Brauerei Rothaus", c:["bier"], lat:47.79639, lon:8.24556, km:57, d:2, rain:1, q:"Badische Staatsbrauerei Rothaus, Grafenhausen",
 pt:{min:90, how:[["🚆","S-Bahn über Titisee nach Schluchsee oder Seebrugg, ca. 1 Std. 5 Min."],["🚌","Bus nach Rothaus, ca. 15 Min."]]},
 car:{min:55, park:"Großer Parkplatz an der Brauerei. "+FR_DRIVE},
 visit:"Besichtigungen dauern 90 Minuten und kosten 15 Euro mit Bier und Brezel. Vorher anmelden.",
 x:`Das Tannenzäpfle kennt in Deutschland fast jeder. Es kommt aus einer Brauerei auf 1000 Metern Höhe, der höchstgelegenen im Land, und sie gehört dem Land Baden-Württemberg. Mönche aus St. Blasien haben sie am Ende des 18. Jahrhunderts gegründet. Die Frau auf dem Etikett heißt scherzhaft Biergit Kraft, denn Bier git Kraft.`,
 src:[["Schwarzwald Tourismus: Rothaus GenussWelt","https://www.schwarzwald-tourismus.info/attraktionen/die-rothaus-genusswelt-87702df999"],FRQ.w("Badische Staatsbrauerei Rothaus")]}
]};

/* ---- Essen & Trinken in der Umgebung (Stand 25.12.2026) ----
   Guide Michelin Deutschland und Frankreich 2026, Slow Food Genussführer (Convivium Freiburg).
   Quellen: schwarzwald-tourismus.info (Pressemitteilung Michelin 2026), guide.michelin.com, slowfood.de, jds.fr (Palmarès 2026). */
const FRF_U = {
  sw: "https://www.schwarzwald-tourismus.info/_Resources/Persistent/9808fc02a15bc50a0b98372d069df36cfb0f5c17/PM%20Michelin-Sterne%20und%20Spitzengastronomie%202026%20im%20Schwarzwald.pdf",
  sf: "https://www.slowfood.de/netzwerk/vor-ort/freiburg/genussfuehrer",
  fr: "https://www.jds.fr/actu/palmares-guide-michelin-france-2026-1430020_A"
};
const fruM = (l, u) => ({s:"mich", l, y:"2026", u:u||FRF_U.sw});
const fruS = slug => ({s:"sf", l:"Genussführer", y:"", u:FRF_U.sf + (slug ? "/" + slug : "")});
FR.around.food = [
/* Kaiserstuhl, Breisgau, Rheinebene */
{k:"schwarzer-adler", n:"Schwarzer Adler", kind:"fein", a:"Oberbergen", lat:48.09529, lon:7.65609, near:"badberg", g:[fruM("Stern")],
 s:"Klassische französische Küche der Winzerfamilie Keller mit einer berühmten Weinkarte. Seit 1969 mit Stern."},
{k:"merkles", n:"Merkles Restaurant", kind:"fein", a:"Endingen", lat:48.14161, lon:7.70732, near:"endingen", g:[fruM("Stern")],
 s:"Thomas Merkle kocht in der Endinger Altstadt fein und überraschend, mit viel Regionalem."},
{k:"pfarrwirtschaft", n:"Die Pfarrwirtschaft", kind:"gast", a:"Endingen", lat:48.14161, lon:7.70732, near:"endingen", g:[fruM("Bib Gourmand"), fruS("pfarrwirtschaft")],
 s:"Das gemütliche zweite Lokal von Thomas Merkle im selben Haus: badische Klassiker zu fairen Preisen."},
{k:"dutters", n:"Dutters Stube", kind:"gast", a:"Kiechlinsbergen", lat:48.12305, lon:7.65524, near:"endingen", add:[25,10], g:[fruM("Bib Gourmand")],
 s:"Altes Fachwerkhaus im Winzerdorf, seit Generationen in der Familie. Regionale Küche mit Pfiff."},
{k:"goldener-engel-ihringen", n:"Goldener Engel", kind:"gast", a:"Ihringen", lat:48.04395, lon:7.64727, near:"w-heger", g:[fruM("Empfehlung")],
 s:"Gasthaus mitten im Weindorf Ihringen, gut nach einer Probe am Winklerberg."},
{k:"zum-kaiserstuhl", n:"Gasthaus zum Kaiserstuhl", kind:"gast", a:"Niederrotweil", lat:48.08514, lon:7.61319, near:"w-salwey", add:[10,5], g:[fruS("gasthaus-zum-kaiserstuhl")],
 s:"Bodenständige Küche mit Zutaten aus dem Kaiserstuhl, dazu Weine von Nachbarn."},
{k:"sonne-wasenweiler", n:"Gasthaus Sonne", kind:"gast", a:"Wasenweiler", lat:48.05154, lon:7.68140, near:"w-heger", add:[-5,-5], g:[fruS()],
 s:"Dorfgasthaus an der Bahnlinie nach Breisach, das auf Produkte aus der Umgebung setzt."},
{k:"sonne-amoltern", n:"Gasthof Sonne", kind:"gast", a:"Amoltern", lat:48.12729, lon:7.67870, near:"endingen", add:[20,10], g:[fruS()],
 s:"Ruhiger Gasthof in einem kleinen Winzerdorf bei Endingen, regional und saisonal."},
{k:"krone-gottenheim", n:"Zur Krone", kind:"gast", a:"Gottenheim", lat:48.04840, lon:7.72498, near:"badberg", add:[-40,-15], g:[fruM("Empfehlung")],
 s:"Gasthaus zwischen Freiburg und Kaiserstuhl, mit dem Zug schnell zu erreichen."},
{k:"scheidels", n:"Scheidels Restaurant zum Kranz", kind:"gast", a:"Kenzingen", lat:48.19518, lon:7.77329, near:"europapark", add:[-10,-5], g:[fruM("Bib Gourmand"), fruS("scheidels-restaurant-zum-kranz")],
 s:"Familie Scheidel führt das Haus seit vielen Generationen. Badische Küche auf hohem Niveau, gut nach dem Europa-Park."},
{k:"ammolite", n:"Ammolite – The Lighthouse Restaurant", kind:"fein", a:"Rust", lat:48.25971, lon:7.72518, near:"europapark", g:[fruM("2 Sterne")],
 s:"Zwei Sterne im Leuchtturm am Europa-Park. Du brauchst keine Parkkarte, aber eine Reservierung."},
{k:"eatrenalin", n:"Eatrenalin", kind:"fein", a:"Rust", lat:48.26116, lon:7.73771, near:"europapark", g:[fruM("Stern")],
 s:"Du sitzt auf schwebenden Stühlen und fährst durch Räume, während das Menü serviert wird. Seit 2026 mit Stern."},
/* Markgräflerland und Münstertal */
{k:"storchen-schmidhofen", n:"Storchen", kind:"fein", a:"Schmidhofen, Bad Krozingen", lat:47.89254, lon:7.69259, near:"staufen", add:[10,-5], g:[fruM("Stern")],
 s:"Gasthof der Familie Helfesrieder mit klassischer Küche und viel Gemüse aus dem eigenen Garten."},
{k:"krone-staufen", n:"Die Krone", kind:"gast", a:"Staufen", lat:47.88250, lon:7.73097, near:"staufen", g:[fruM("Bib Gourmand")],
 s:"Mitten in der Altstadt von Staufen, feine badische Küche zu fairen Preisen."},
{k:"ambiente", n:"Ambiente", kind:"fein", a:"Staufen", lat:47.87190, lon:7.71389, near:"staufen", add:[10,5], g:[fruM("Empfehlung")],
 s:"Etwas versteckt am Rand von Staufen, dafür mit sehr persönlicher Küche."},
{k:"cafe-decker", n:"Café Decker", kind:"cafe", a:"Staufen", lat:47.88129, lon:7.73029, near:"staufen", nl:1, tip:1,
 s:"Traditionscafé am Bach mit großer Tortentheke und Pralinen aus eigener Herstellung."},
{k:"spielweg", n:"Romantik Hotel Spielweg", kind:"gast", a:"Obermünstertal", lat:47.87762, lon:7.83738, near:"staufen", add:[25,15], g:[fruM("Empfehlung"), fruS("restaurant-spielweg-im-muenstertal")],
 s:"Berühmt für Wild aus eigener Jagd und Käse aus der eigenen Käserei, hinten im Münstertal."},
{k:"hirschen-sulzburg", n:"Hirschen", kind:"fein", a:"Sulzburg", lat:47.84058, lon:7.70893, near:"sulzburg", g:[fruM("2 Sterne")],
 s:"Douce Steiner und Udo Weiler kochen in einem Gasthof mitten im Städtchen, klassisch und elegant."},
{k:"rebstock-sulzburg", n:"Landgasthof Rebstock", kind:"gast", a:"Sulzburg", lat:47.84024, lon:7.70989, near:"sulzburg", g:[fruM("Bib Gourmand"), fruS("landgasthof-rebstock")],
 s:"Ehrliche Markgräfler Küche und Wein aus der Nachbarschaft, gleich beim Hirschen um die Ecke."},
{k:"riehles", n:"Riehles Rebstock-Stube", kind:"gast", a:"Scherzingen, Ehrenkirchen", lat:47.94532, lon:7.73440, near:"staufen", add:[10,-10], g:[fruS("riehles-rebstock-stube")],
 s:"Kleines Gasthaus im Batzenberg-Dorf, wo alles frisch und regional auf den Teller kommt."},
{k:"traube-blansingen", n:"Traube", kind:"fein", a:"Blansingen, Efringen-Kirchen", lat:47.69091, lon:7.53986, near:"w-ziereisen", add:[15,5], g:[fruM("Stern")],
 s:"Altes Bauernhaus im Rebland zwischen Freiburg und Basel, mit moderner Küche."},
/* Schauinsland und Dreisamtal */
{k:"luise", n:"LUISE", kind:"fein", a:"Horben", lat:47.94624, lon:7.85554, near:"schauinsland", add:[-15,-10], g:[fruM("Empfehlung")],
 s:"Modernes Restaurant im Hotel Luisenhöhe über Freiburg, mit Blick auf den Schauinsland."},
{k:"raben-horben", n:"Gasthaus zum Raben", kind:"fein", a:"Horben", lat:47.93400, lon:7.85867, near:"schauinsland", add:[-5,-5], g:[fruM("Empfehlung")],
 s:"Schwarzwaldgasthaus oberhalb von Freiburg, gut vor oder nach der Fahrt mit der Seilbahn."},
{k:"halde", n:"Die Halde", kind:"hof", a:"Oberried-Hofsgrund", lat:47.89125, lon:7.89274, near:"schauinsland", add:[20,10], g:[fruM("Empfehlung")],
 s:"Alter Berghof auf 1147 Metern hinter dem Schauinsland, regional und mit weiter Aussicht."},
{k:"zaehringer-hof", n:"Gasthaus Zähringer Hof", kind:"gast", a:"Münstertal-Stohren", lat:47.89067, lon:7.88441, near:"schauinsland", add:[20,10], g:[fruS("gasthaus-zaehringer-hof")],
 s:"Einsames Gasthaus am Hang mit eigener Landwirtschaft, bekannt für Fleisch von den eigenen Weiden."},
{k:"roessle-ulrich", n:"Gasthaus Rössle", kind:"gast", a:"St. Ulrich, Bollschweil", lat:47.90822, lon:7.83900, near:"schauinsland", add:[25,5], g:[fruS()],
 s:"Schönes altes Gasthaus im stillen Möhlintal neben der kleinen Klosterkirche."},
{k:"schlegelhof", n:"Schlegelhof", kind:"fein", a:"Kirchzarten", lat:47.96136, lon:7.97505, near:"stpeter", add:[-15,-15], g:[fruM("Empfehlung")],
 s:"Familienbetrieb im Dreisamtal mit Garten, feine Küche ohne steife Stimmung."},
/* Hochschwarzwald */
{k:"kreuz-thurner", n:"Zum Kreuz", kind:"gast", a:"St. Märgen", lat:47.97980, lon:8.13386, near:"stpeter", add:[25,15], g:[fruM("Bib Gourmand")],
 s:"Gasthof auf der Höhe am Thurner, gute Schwarzwälder Küche nach der Wanderung."},
{k:"goldene-krone", n:"Café Goldene Krone", kind:"cafe", a:"St. Märgen", lat:48.00732, lon:8.09173, near:"stpeter", add:[15,10], nl:1, tip:1,
 s:"Landfrauen aus dem Dorf führen dieses Café und backen alles selbst. Die Torten sind weit bekannt."},
{k:"adler-stuben", n:"Adler Stuben im Parkhotel Adler", kind:"gast", a:"Hinterzarten", lat:47.90291, lon:8.10791, near:"ravenna", add:[-10,10], g:[fruM("Empfehlung"), fruS("adler-stuben")],
 s:"Holzgetäfelte Stuben in einem der ältesten Gasthöfe im Hochschwarzwald."},
{k:"raimartihof", n:"Raimartihof", kind:"huette", a:"am Feldsee", lat:47.87292, lon:8.04092, near:"feldberg", nl:1, tip:1,
 s:"Alter Schwarzwaldhof beim Feldsee, nur zu Fuß erreichbar. Vesper, Suppen und Kuchen."},
{k:"wilhelmer", n:"St. Wilhelmer Hütte", kind:"huette", a:"Feldberg", lat:47.87240, lon:7.99788, near:"feldberg", nl:1, tip:1,
 s:"Hoch gelegene Hütte knapp unter dem Feldberggipfel, mit weitem Blick nach Westen."},
{k:"zastler", n:"Zastler Hütte", kind:"huette", a:"Feldberg", lat:47.87971, lon:8.00743, near:"feldberg", nl:1, tip:1,
 s:"Urige Hütte auf der Nordseite des Feldbergs, mit Kühen vor der Tür."},
{k:"baldenweger", n:"Baldenweger Hütte", kind:"huette", a:"Feldberg", lat:47.88050, lon:8.01786, near:"feldberg", nl:1, tip:1,
 s:"Beliebte Hütte am Weg vom Rinken zum Gipfel, mit einfachen warmen Gerichten."},
{k:"muehle-schluchsee", n:"Mühle", kind:"fein", a:"Schluchsee", lat:47.82108, lon:8.18981, near:"schluchsee", g:[fruM("2 Sterne")],
 s:"Fabian Obergfell kocht in einer alten Mühle über dem Schluchsee. Seit 2026 zwei Sterne."},
{k:"waldfrieden", n:"derWaldfrieden", kind:"gast", a:"Herrenschwand, Todtnau", lat:47.76766, lon:7.95270, near:"todtnau", add:[40,20], g:[fruM("Bib Gourmand")],
 s:"Familienhotel in einem winzigen Bergdorf, Wild und Weiderind aus der Umgebung."},
{k:"belchenhaus", n:"Belchenhaus", kind:"huette", a:"Belchen", lat:47.82008, lon:7.83542, near:"belchen", nl:1, tip:1,
 s:"Gasthaus an der Bergstation mit großer Terrasse, offen passend zur Seilbahn."},
/* Glottertal, Elztal, Freiamt */
{k:"engel-glottertal", n:"Zum Goldenen Engel", kind:"gast", a:"Glottertal", lat:48.04959, lon:7.94059, near:"waldkirch", add:[10,5], g:[fruM("Empfehlung")],
 s:"Gasthaus mit langer Geschichte im Weintal Glottertal, badische Küche in alten Stuben."},
{k:"hirschen-glottertal", n:"Hirschen", kind:"gast", a:"Glottertal", lat:48.04903, lon:7.94043, near:"waldkirch", add:[10,5], g:[fruM("Empfehlung")],
 s:"Traditionshaus mit feiner regionaler Küche und Wein aus dem Tal."},
{k:"storchen-waldkirch", n:"Zum Storchen", kind:"fein", a:"Waldkirch", lat:48.09351, lon:7.96016, near:"waldkirch", g:[fruM("Empfehlung")],
 s:"Direkt in der Waldkircher Altstadt, moderne Küche in einem alten Gasthaus."},
{k:"krone-freiamt", n:"Zur Krone", kind:"gast", a:"Freiamt-Mußbach", lat:48.17083, lon:7.89128, near:"hochburg", add:[35,15], g:[fruM("Bib Gourmand")],
 s:"Landgasthaus in den Hügeln von Freiamt, seit Generationen in der Familie."},
{k:"roessle-elzach", n:"Rössle", kind:"gast", a:"Elzach", lat:48.17304, lon:8.07198, near:"waldkirch", add:[20,15], g:[fruM("Bib Gourmand")],
 s:"In der Altstadt von Elzach, am Ende der Bahnstrecke durchs Elztal."},
{k:"schaecks-adler", n:"Schäck's Adler", kind:"gast", a:"Oberprechtal", lat:48.21333, lon:8.14194, near:"waldkirch", add:[45,25], g:[fruM("Bib Gourmand")],
 s:"Alter Gasthof mit Holzstuben, gut auf dem Weg nach Triberg oder zum Vogtsbauernhof."},
/* Elsass */
{k:"jys", n:"JY'S", kind:"fein", a:"Colmar", lat:48.07553, lon:7.35343, near:"colmar", g:[fruM("2 Sterne", FRF_U.fr)],
 s:"Jean-Yves Schillinger kocht am Rand der Altstadt, weltoffen und präzise."},
{k:"atelier-peintre", n:"L'Atelier du Peintre", kind:"fein", a:"Colmar", lat:48.07632, lon:7.35796, near:"colmar", g:[fruM("Stern", FRF_U.fr)],
 s:"Moderne französische Küche in einem alten Haus mitten in Colmar."},
{k:"nasti", n:"La Table d'Olivier Nasti", kind:"fein", a:"Kaysersberg", lat:48.13880, lon:7.26554, near:"riquewihr", g:[fruM("2 Sterne", FRF_U.fr)],
 s:"Im Hotel Le Chambard in Kaysersberg, bekannt für Wild und Kräuter aus den Vogesen."},
{k:"gourmet-riquewihr", n:"La Table du Gourmet", kind:"fein", a:"Riquewihr", lat:48.16634, lon:7.29711, near:"riquewihr", g:[fruM("Stern", FRF_U.fr)],
 s:"Jean-Luc Brendel arbeitet mit Kräutern und Gemüse aus dem eigenen Garten vor dem Dorf."},
{k:"auberge-ill", n:"Auberge de l'Ill", kind:"fein", a:"Illhaeusern", lat:48.18429, lon:7.43296, near:"koenigsburg", add:[0,-10], g:[fruM("2 Sterne", FRF_U.fr)],
 s:"Eine Legende der französischen Küche, seit Generationen von der Familie Haeberlin geführt, mit Garten am Fluss."}
];
