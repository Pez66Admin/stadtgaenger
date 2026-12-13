/* ---------- Innsbruck: Umgebung (Tab „Umgebung“, Format quelle/umgebung.js) ----------
   Stand 13.12.2026, recherchiert von Claude mit dem festen Quellen-Mix (Tirol Werbung, Innsbruck Tourismus, Tourismusverbände
   Silberregion Karwendel, Achensee, Seefeld, Stubai, Ötztal, Kufstein, Brixen, Betreiber von Bahnen, Burgen und Museen, Wikipedia).
   Fahrzeiten sind ca.-Werte ab der Altstadt, die Knöpfe öffnen Google Maps live. Weingüter gibt es in Nordtirol kaum, darum
   Tiroler Brauereien plus drei ausgezeichnete Weingüter im Eisacktal (Südtirol, gut 1 Std. über den Brenner).
   Auszeichnungen: Gambero Rosso Tre Bicchieri 2026/2027, Vinum und Henris 2026 (wie bei Bozen), Beer Alps Competition 2026.
   Koordinaten aus OpenStreetMap (Workflow „Orte prüfen“, quelle/check-ib.json, check-ib2.json). */
if (typeof WSRC !== "undefined"){
  if (!WSRC.bac) WSRC.bac = {n:"Beer Alps Competition", c:"#2E6B8A", d:"Internationaler Bierwettbewerb im Alpenraum (Tirol), Platzierungen je Kategorie"};
  ["bac"].forEach(k => { if (!WORDER.includes(k)) WORDER.push(k); });
}
const IBU = {
  gr26: "https://www.gamberorossointernational.com/?p=546546",
  gr27: "https://www.gourmetsuedtirol.com/vini-d-italia-tre-bicchieri-suedtirol-gambero-rosso-2027/",
  gr27b: "https://vinodabere.it/gambero-rosso-i-tre-bicchieri-2027-dellalto-adige/",
  vin: "https://www.suedtirolwein.com/uploads/files/de_auszeichnungen-weinfuhrer-int._vinum-weinguide-2026.pdf",
  hen: "https://www.suedtirolwein.com/uploads/files/de_auszeichnungen-weinfuhrer-int._henris-2026.pdf",
  bac: "https://www.starkenberger.at/news-2175.html"
};
const IBS = {
  tw: ["Tirol Werbung", "https://www.tirol.at/"],
  ib: ["Innsbruck Tourismus", "https://www.innsbruck.info/"],
  vvt: ["Verkehrsverbund Tirol (VVT)", "https://www.vvt.at/"],
  st: ["Südtirol Marketing", "https://www.suedtirol.info/de/"]
};
const IB_WINE = "Weinprobe und Hofverkauf meist nach Anmeldung. Öffnungszeiten vorher auf der Seite des Weinguts prüfen.";
const IB_BEER = "Im Bräustüberl oder Brauereiladen probierst du die Biere frisch. Führungen gibt es meist nur zu festen Terminen oder nach Anmeldung.";
const IB_DRIVE = "Wenn du Wein oder Bier probierst, fahr nicht selbst. Mit Zug und Bus bist du entspannter unterwegs.";

IB.around = { max: 90,
 wl: {n:"Weingüter & Brauereien", sub:"🍷🍺 Weingüter und Brauereien", rated:"🍷 Nur mit Auszeichnung", sum:"nur ausgezeichnete Weingüter und Brauereien", lbl:"Auszeichnungen"},
 ptNote: "In Tirol fährst du mit Tickets des Verkehrsverbunds Tirol (VVT), etwa der Tageskarte. Mit der Innsbruck Card sind Bus und Tram in der Stadt frei. Nach Südtirol fahren Züge über den Brenner, ab Brenner gilt der Südtiroler Tarif. Bergbahnen, Schiffe und Eintritte kosten extra.",
 trips: [
/* ---- Städtchen im Inntal ---- */
{k:"hall", n:"Hall in Tirol", c:["dorf","burg"], lat:47.28171, lon:11.50770, km:10, d:2, rain:1, q:"Oberer Stadtplatz, Hall in Tirol",
 pt:{min:20, how:[["🚆","S-Bahn ab Innsbruck Hbf nach Hall in Tirol, ca. 8 Min."],["🚶","Vom Bahnhof ca. 10 Min. in die Altstadt"]]},
 car:{min:20, park:"Parkgaragen am Rand der Altstadt, die Altstadt selbst ist Fußgängerzone."},
 x:`Hall liegt nur zehn Kilometer östlich von Innsbruck und hat die größte erhaltene mittelalterliche Altstadt Nordtirols. Reich wurde die Stadt durch Salz aus dem Halltal und durch die Münze: In der Burg Hasegg wurden ab 1486 große Silbermünzen geprägt, die Vorläufer des Talers. Heute bummelst du durch stille Gassen mit Laubengängen und Kirchen.`,
 l:`Hall war im Mittelalter wichtiger als Innsbruck. Seit dem 13. Jahrhundert wurde im Halltal nördlich der Stadt Salz abgebaut und hier in der Saline gesotten. Am Inn begann die Schifffahrt nach Osten: Auf Flößen und Schiffen fuhren Salz und Waren bis nach Wien.

1477 holte Erzherzog Sigmund die Münzstätte von Meran nach Hall. 1486 wurde hier der Guldiner geprägt, eine große Silbermünze aus dem Silber der Schwazer Bergwerke. Sie wurde zum Vorbild für den Taler, und vom Taler kommt das Wort Dollar. In der Burg Hasegg mit dem Münzerturm zeigt das Museum Münze Hall, wie Münzen früher geprägt wurden. Vom Turm hast du einen weiten Blick über das Inntal.

Die Altstadt ist die größte erhaltene in Nordtirol. Am Oberen Stadtplatz stehen das Rathaus und die gotische Pfarrkirche St. Nikolaus. Rundherum liegen enge Gassen mit Bürgerhäusern, Erkern und Innenhöfen, und kaum Touristengruppen. Im Advent gibt es einen kleinen Christkindlmarkt mit Musik.`,
 vor:["Oberer Stadtplatz mit Rathaus und Pfarrkirche St. Nikolaus","Burg Hasegg mit Münzerturm und Museum Münze Hall","Gassen rund um die Salvatorgasse und den Unteren Stadtplatz"],
 src:[["Hall-Wattens Tourismus","https://www.hall-wattens.at/"],["Wikipedia: Hall in Tirol","https://de.wikipedia.org/wiki/Hall_in_Tirol"],["Wikipedia: Burg Hasegg","https://de.wikipedia.org/wiki/Burg_Hasegg"]]},

{k:"swarovski", n:"Swarovski Kristallwelten", c:["natur"], lat:47.29471, lon:11.60116, km:18, d:2, rain:1, q:"Swarovski Kristallwelten, Wattens",
 pt:{min:35, how:[["🚌","Shuttlebus der Kristallwelten ab Innsbruck (Hbf, Altstadt), ca. 30 Min."],["🚆","Oder S-Bahn nach Fritzens-Wattens, dann Bus, zusammen ca. 40 Min."]]},
 car:{min:25, park:"Großer Parkplatz an den Kristallwelten."},
 x:`André Heller schuf die Kristallwelten 1995 zum 100. Geburtstag der Firma Swarovski. Ein Riese aus Gras speit Wasser, und in seinem Inneren liegen Wunderkammern, in denen Künstler mit Kristall spielen. Draußen schwebt eine Wolke aus rund 800.000 Kristallen über einem schwarzen Spiegelbecken.`,
 l:`Swarovski ist ein Familienunternehmen, das seit 1895 in Wattens Kristall schleift. Zum 100. Jubiläum ließ die Firma vom Wiener Künstler André Heller eine Erlebniswelt bauen. Von außen siehst du nur einen grünen Hügel mit einem Gesicht: den Riesen, aus dessen Mund ein Wasserfall fließt.

Im Inneren gehst du durch Wunderkammern, angelegt wie die Kunstkammern der Fürsten im 16. Jahrhundert. Künstler wie Brian Eno, Salvador Dalí und Andy Warhol haben Räume oder Werke gestaltet. Im Kristalldom stehst du in einer Kuppel aus Spiegeln und fühlst dich wie in einem riesigen Kristall.

Seit der Erweiterung 2015 ist der Garten viel größer. Über einem schwarzen Wasserbecken schwebt die Kristallwolke aus rund 800.000 handgesetzten Kristallen. Dazu gibt es ein Karussell, einen Spielturm für Kinder und ein Labyrinth in Form einer Hand. Im Advent leuchtet der Garten besonders schön.`,
 vor:["Der Riese mit Wasserfall am Eingang","Wunderkammern und Kristalldom","Kristallwolke im Garten"],
 src:[["Swarovski Kristallwelten","https://kristallwelten.swarovski.com/"],["Wikipedia: Swarovski Kristallwelten","https://de.wikipedia.org/wiki/Swarovski_Kristallwelten"],IBS.tw]},

{k:"schwaz", n:"Silberbergwerk Schwaz", c:["natur"], lat:47.35360, lon:11.72645, km:30, d:2, rain:1, q:"Silberbergwerk Schwaz",
 pt:{min:45, how:[["🚆","S-Bahn oder Regionalzug nach Schwaz, ca. 20 bis 25 Min."],["🚶","Vom Bahnhof ca. 20 Min. zu Fuß oder mit dem Bus zum Bergwerk"]]},
 car:{min:30, park:"Parkplatz am Silberbergwerk."},
 x:`Im 15. und 16. Jahrhundert war Schwaz eines der größten Bergbauzentren Europas. Das Silber aus diesem Berg machte Kaiser Maximilian und die Fugger reich. Mit einer kleinen Grubenbahn fährst du tief in den Stollen und erlebst, wie die Knappen hier arbeiteten. Drinnen ist es das ganze Jahr kühl, also eine Jacke mitnehmen.`,
 l:`Um 1500 war Schwaz nach Wien die größte Stadt im Gebiet des heutigen Österreich. Tausende Bergknappen arbeiteten in den Stollen am Falkenstein und holten Silber und Kupfer aus dem Berg. Ein großer Teil des Silbers in Europa kam damals aus Schwaz.

Kaiser Maximilian I. finanzierte mit diesem Silber seine Politik und seine Kriege. Weil er dauernd Geld brauchte, lieh er bei der Augsburger Kaufmannsfamilie Fugger, und die bekam als Sicherheit Anteile am Schwazer Silber. So wurde Jakob Fugger einer der reichsten Männer der Geschichte.

Bei der Führung setzt du einen Helm auf, ziehst einen Schutzmantel an und fährst mit der Grubenbahn fast einen Kilometer in den Berg hinein. Unten zeigen Stationen, wie die Knappen mit Hammer und Meißel arbeiteten, wie das Wasser aus dem Berg gepumpt wurde und wie gefährlich das Leben unter Tage war. In Schwaz selbst lohnt die große gotische Pfarrkirche einen Blick, eine der größten Hallenkirchen Tirols.`,
 vor:["Grubenbahn in den Stollen","Pfarrkirche Maria Himmelfahrt in Schwaz","Kombinierbar mit Schloss Tratzberg"],
 src:[["Silberbergwerk Schwaz","https://www.silberbergwerk.at/"],["Wikipedia: Schwazer Silberbergwerk","https://de.wikipedia.org/wiki/Schwazer_Silberbergwerk"],["Silberregion Karwendel","https://www.silberregion-karwendel.com/"]]},

{k:"tratzberg", n:"Schloss Tratzberg", c:["burg"], lat:47.38470, lon:11.74310, km:35, d:2, rain:1, m:[4,5,6,7,8,9,10], q:"Schloss Tratzberg, Stans",
 pt:{min:55, how:[["🚆","Zug nach Jenbach oder Stans, ca. 20 bis 25 Min."],["🚶","Zu Fuß oder mit der Schlossbahn hinauf, ca. 20 bis 30 Min."]]},
 car:{min:35, park:"Parkplatz unten am Schlossweg, dann Fußweg oder Schlossbahn."},
 sn:"Geöffnet etwa von April bis Anfang November, nur mit Führung.",
 x:`Das Renaissanceschloss über dem Inntal sieht innen aus, als hätten die Besitzer gerade erst den Raum verlassen. Berühmt ist der Habsburgersaal mit einem riesigen Stammbaum: 148 Figuren der Familie Kaiser Maximilians auf 46 Metern Wand. Im Schlosswirt isst du heute auf Haubenniveau.`,
 src:[["Schloss Tratzberg","https://www.schloss-tratzberg.at/"],["Wikipedia: Schloss Tratzberg","https://de.wikipedia.org/wiki/Schloss_Tratzberg"],IBS.tw]},

{k:"rattenberg", n:"Rattenberg", c:["dorf"], lat:47.43989, lon:11.89411, km:45, d:2, rain:1, q:"Rattenberg, Tirol",
 pt:{min:45, how:[["🚆","Zug nach Rattenberg-Kramsach, ca. 35 Min."],["🚶","Vom Bahnhof ca. 5 Min. in die Altstadt"]]},
 car:{min:40, park:"Parkplätze am Ortsrand, die Stadt ist autofrei."},
 x:`Rattenberg ist mit rund 400 Einwohnern die kleinste Stadt Österreichs. Die mittelalterlichen Häuser drängen sich zwischen Inn und Burgberg, und in vielen Werkstätten wird Glas geblasen und geschliffen. Im Advent leuchtet das Städtchen nur im Kerzenlicht.`,
 l:`Rattenberg liegt eng zwischen dem Inn und einem steilen Felsen, auf dem die Ruine der Burg steht. Weil der Platz so knapp ist, konnte die Stadt nie wachsen. Mit rund 400 Einwohnern ist sie die kleinste Stadt Österreichs.

Im Mittelalter war Rattenberg reich, durch Bergbau und den Handel auf dem Inn. Bis 1504 gehörte es zu Bayern, dann holte Kaiser Maximilian es zu Tirol. Aus dieser Zeit stammen die Häuser mit ihren typischen Grabendächern, bei denen die Dachrinnen hinter einer geraden Mauer verschwinden. Weil der Burgberg im Winter die Sonne verdeckt, liegt die Stadt monatelang im Schatten.

Heute ist Rattenberg eine Glasstadt. In der Hauptstraße reihen sich Glasbläser, Glasschleifer und Läden. Bei manchen schaust du zu, wie aus einem glühenden Tropfen eine Vase wird. Im Advent findet der Rattenberger Advent statt: Dann gibt es kein elektrisches Licht, nur Kerzen und Fackeln.`,
 vor:["Glasbläsereien in der Hauptstraße","Aufstieg zur Burgruine mit Blick über das Inntal","Augustinermuseum im alten Kloster"],
 src:[["Alpbachtal Tourismus: Rattenberg","https://www.alpbachtal.at/de/rattenberg"],["Wikipedia: Rattenberg (Tirol)","https://de.wikipedia.org/wiki/Rattenberg_(Tirol)"],IBS.tw]},

{k:"kufstein", n:"Kufstein und Festung", c:["burg","dorf"], lat:47.58101, lon:12.16887, km:75, d:3, rain:1, q:"Festung Kufstein",
 pt:{min:55, how:[["🚆","Railjet oder Regionalzug nach Kufstein, ca. 40 bis 55 Min."],["🚶","Vom Bahnhof über die Innbrücke ca. 10 Min., dann Panoramabahn zur Festung"]]},
 car:{min:60, park:"Parkgaragen in der Stadt, etwa an der Festung."},
 x:`Hoch über dem Inn thront die Festung Kufstein, eine der mächtigsten Burgen Tirols. Jeden Mittag um zwölf spielt hier die Heldenorgel, die größte Freiorgel der Welt, und ihr Klang ist kilometerweit zu hören. Unten lockt die kleine Römerhofgasse mit Weinstuben.`,
 l:`Kufstein liegt an der Grenze zu Bayern, und darum war die Festung lange heiß umkämpft. Bayern und Tirol stritten jahrhundertelang um diesen Felsen. 1504 belagerte Kaiser Maximilian die Festung mit schweren Kanonen, eroberte sie und ließ danach den mächtigen Kaiserturm bauen. Später diente die Festung als gefürchtetes Staatsgefängnis.

Heute fährst du mit der Panoramabahn hinauf und gehst durch Höfe, Wehrgänge und Museen. Vom Kaiserturm schaust du über das Inntal bis zum Wilden Kaiser.

Im Bürgerturm steht die Heldenorgel. Sie wurde 1931 eingeweiht, zur Erinnerung an die Gefallenen des Ersten Weltkriegs. Täglich um 12 Uhr, im Sommer auch am Abend, wird sie gespielt. Die Pfeifen sind nach außen gerichtet, darum hörst du sie in der ganzen Stadt. Am besten setzt du dich unten in den Stadtpark und lauschst.

In der Altstadt lohnt die Römerhofgasse, eine enge, malerische Gasse mit Weinstuben. Und Kufstein ist die Stadt des Lieds „Kufsteinlied“, das hier jeder kennt.`,
 vor:["Panoramabahn zur Festung","Heldenorgel täglich um 12 Uhr","Römerhofgasse mit Weinstuben"],
 src:[["Festung Kufstein","https://www.festung.kufstein.at/"],["Wikipedia: Festung Kufstein","https://de.wikipedia.org/wiki/Festung_Kufstein"],["Kufsteinerland Tourismus","https://www.kufstein.com/"]]},

/* ---- Achensee und Karwendel ---- */
{k:"achensee", n:"Achensee", c:["see","bahn"], lat:47.44007, lon:11.69901, km:50, d:3, q:"Pertisau, Achensee",
 pt:{min:75, how:[["🚆","Zug nach Jenbach, ca. 20 Min."],["🚌","Bus 8330 nach Pertisau oder Maurach, ca. 30 bis 40 Min. Im Sommer alternativ mit der Achenseebahn."]]},
 car:{min:50, park:"Parkplätze in Pertisau und Maurach."},
 sn:"Die Schiffe fahren im Sommer häufig, im Winter seltener. Die Dampf-Zahnradbahn Achenseebahn fährt von etwa Mai bis Oktober, im Advent nur an einzelnen Tagen.",
 x:`Der Achensee ist der größte See Tirols, türkisgrün zwischen Karwendel und Rofan. Die Einheimischen nennen ihn das Tiroler Meer. Fahr mit dem Schiff über den See, wandere am Ufer oder nimm im Sommer die alte Dampf-Zahnradbahn ab Jenbach, eine der ältesten der Welt.`,
 l:`Der Achensee liegt auf über 900 Metern, eingerahmt von steilen Bergen. Er ist rund neun Kilometer lang und bis zu 133 Meter tief. Das Wasser ist so klar, dass du weit hinunter sehen kannst, aber auch im Sommer frisch.

Die Achenseebahn fährt seit 1889 von Jenbach im Inntal hinauf zum See. Sie ist eine Dampf-Zahnradbahn, die älteste noch mit Dampf betriebene ihrer Art. Die kleine Lok schiebt die Wagen steil bergauf, dann geht es gemütlich weiter bis zur Seespitz, wo die Schiffe warten.

Mit dem Schiff fährst du von Seespitz über Pertisau bis nach Achenkirch. Pertisau ist der Ausgangspunkt ins Karwendel: Ein Weg führt in die Gramai Alm, ein anderer mit der Karwendel-Bergbahn hinauf. Auf der anderen Seite liegt Maurach, von dort fährt die Rofanseilbahn. Am Ufer zwischen Pertisau und Gaisalm gibt es einen schönen Uferweg, im Sommer fährt das Schiff wieder zurück.`,
 vor:["Schifffahrt von Seespitz nach Achenkirch","Uferweg von Pertisau zur Gaisalm","Gramai Alm im Karwendel"],
 src:[["Achensee Tourismus","https://www.achensee.com/"],["Wikipedia: Achensee","https://de.wikipedia.org/wiki/Achensee"],["Achenseebahn","https://www.achenseebahn.at/"]]},

{k:"wolfsklamm", n:"Wolfsklamm und St. Georgenberg", c:["natur","kloster"], lat:47.37279, lon:11.71028, km:32, d:2, m:[5,6,7,8,9,10], q:"Wolfsklamm, Stans",
 pt:{min:50, how:[["🚆","Zug nach Stans bei Schwaz, ca. 25 Min."],["🚶","Vom Bahnhof ca. 15 Min. zum Klammeingang"]]},
 car:{min:35, park:"Parkplatz am Klammeingang in Stans."},
 sn:"Die Klamm ist nur etwa von Mai bis Oktober geöffnet. Über 350 Stufen, feste Schuhe nötig.",
 x:`Durch eine wilde Schlucht steigst du über Stege und Treppen an tosenden Wasserfällen vorbei hinauf. Am Ende wartet St. Georgenberg, eine Wallfahrtskirche, die auf einem Felsen klebt, und eine hohe Holzbrücke. Einer der schönsten Wege Tirols, etwa eine Stunde bergauf.`,
 src:[["Silberregion Karwendel: Wolfsklamm","https://www.silberregion-karwendel.com/"],["Wikipedia: Wolfsklamm","https://de.wikipedia.org/wiki/Wolfsklamm"],IBS.tw]},

/* ---- Hausberge und Mittelgebirge ---- */
{k:"patscherkofel", n:"Patscherkofel", c:["bahn","alm"], lat:47.22207, lon:11.42675, km:8, d:2, q:"Patscherkofelbahn Talstation, Igls",
 pt:{min:35, how:[["🚋","Tram 6 oder Bus J nach Igls, ca. 25 bis 30 Min."],["🚡","Patscherkofelbahn auf rund 1950 Meter, ca. 9 Min."]]},
 car:{min:20, park:"Parkplatz an der Talstation in Igls."},
 sn:"Ganzjährig, mit kurzen Revisionspausen im Frühjahr und Herbst. Im Winter Skigebiet.",
 x:`Der Patscherkofel ist der Hausberg im Süden. Eine moderne Seilbahn bringt dich aus Igls auf fast 2000 Meter, und oben schaust du hinüber auf die Nordkette und ins Wipptal. Hier fanden 1964 und 1976 die olympischen Abfahrtsrennen statt. Der Zirbenweg führt fast eben durch alten Zirbenwald zum Tulfeinjoch.`,
 vor:["Zirbenweg zum Tulfeinjoch, ca. 2 Std.","Alpengarten an der Bergstation","Tram 6 durch den Wald nach Igls"],
 src:[["Patscherkofelbahn","https://www.patscherkofelbahn.at/"],["Wikipedia: Patscherkofel","https://de.wikipedia.org/wiki/Patscherkofel"],IBS.ib]},

{k:"lanser", n:"Lanser See und Igls", c:["see","alm"], lat:47.23860, lon:11.41930, km:7, d:1, q:"Lanser See",
 pt:{min:30, how:[["🚋","Tram 6 bis Lanser See, ca. 25 Min. Die Fahrt durch den Wald ist schon ein Ausflug."]]},
 car:{min:15, park:"Kleiner Parkplatz am See, oft voll."},
 x:`Ein kleiner Moorsee im Wald über der Stadt, im Sommer zum Baden, im Winter manchmal zum Eislaufen. Schon die Fahrt mit der Tram 6, der Mittelgebirgsbahn, ist ein Erlebnis: Sie fährt durch den Wald hinauf nach Igls. Rundherum gibt es Spazierwege und Gasthäuser.`,
 src:[["Wikipedia: Lanser See","https://de.wikipedia.org/wiki/Lanser_See"],IBS.ib,IBS.vvt]},

{k:"natters", n:"Natterer See", c:["see"], lat:47.23768, lon:11.34144, km:7, d:1, q:"Natterer See",
 pt:{min:30, how:[["🚌","Bus ab Innsbruck nach Natters, ca. 20 Min."],["🚶","Vom Dorf ca. 15 Min. zum See"]]},
 car:{min:15, park:"Parkplatz am See."},
 x:`Der Natterer See liegt auf einer Wiese über dem Inntal, umgeben von Wald und mit Blick auf die Nordkette. Im Sommer ist er ein beliebter Badesee, sonst ein Ziel für einen Spaziergang. Von hier führen Wege nach Mutters und hinauf zur Mutterer Alm.`,
 src:[["Wikipedia: Natterer See","https://de.wikipedia.org/wiki/Natterer_See"],IBS.ib,IBS.tw]},

{k:"halltal", n:"Halltal und Absam", c:["alm","kloster"], lat:47.32823, lon:11.49741, km:15, d:2, q:"Halltal, Absam",
 pt:{min:45, how:[["🚌","Bus nach Absam, ca. 25 Min."],["🚶","Zu Fuß ins Halltal, zur Knappenkapelle ca. 1 Std. bergauf"]]},
 car:{min:25, park:"Parkplatz am Eingang des Halltals."},
 sn:"Die Straße ins Halltal ist im Winter für Autos gesperrt.",
 x:`Ein stilles Tal im Karwendel, in dem jahrhundertelang Salz abgebaut wurde. Du wanderst an alten Stollen und den Herrenhäusern der Knappen vorbei. Unten in Absam steht die Basilika, ein bekannter Wallfahrtsort. Hier lebte auch Jakob Stainer, einer der besten Geigenbauer Europas.`,
 src:[["Wikipedia: Halltal","https://de.wikipedia.org/wiki/Halltal"],["Hall-Wattens Tourismus","https://www.hall-wattens.at/"],IBS.tw]},

/* ---- Seefeld, Leutasch, Mittenwald ---- */
{k:"seefeld", n:"Seefeld und Wildsee", c:["dorf","see","alm"], lat:47.32892, lon:11.18672, km:25, d:2, q:"Seefeld in Tirol",
 pt:{min:45, how:[["🚆","Karwendelbahn (S5) nach Seefeld, ca. 35 bis 40 Min."],["🚶","Vom Bahnhof direkt ins Zentrum"]]},
 car:{min:30, park:"Parkgaragen im Ort."},
 x:`Seefeld liegt auf einem Hochplateau auf 1200 Metern. Schon die Fahrt mit der Karwendelbahn über Brücken und durch Tunnel hoch über dem Inntal ist ein Erlebnis. Oben spazierst du um den Wildsee, zum kleinen Seekirchl oder zur Wildmoosalm. Im Winter ist Seefeld ein Zentrum für Langläufer.`,
 l:`Die Karwendelbahn wurde 1912 eröffnet und gilt als eine der schönsten Bahnstrecken der Alpen. Von Innsbruck schraubt sie sich am Hang der Nordkette entlang hinauf, über Viadukte und durch Tunnel, mit Blicken tief ins Inntal. Hinter Seefeld fährt sie weiter nach Mittenwald und Garmisch.

Seefeld ist ein eleganter Ferienort auf einem Hochplateau, umgeben von Wiesen und Wäldern. Im Zentrum steht die gotische Pfarrkirche St. Oswald. Sie war im Mittelalter Ziel einer Wallfahrt, wegen eines Hostienwunders, das sich hier zugetragen haben soll.

Ein schöner Spaziergang führt um den Wildsee am Ortsrand. Auf einer kleinen Anhöhe steht das Seekirchl, eine runde Barockkapelle, eines der beliebtesten Fotomotive Tirols. Wer länger gehen will, wandert in einer guten Stunde zur Wildmoosalm mit ihren Seen, die manchmal ganz verschwinden und dann wieder auftauchen. Im Winter gibt es hier Hunderte Kilometer Langlaufloipen, 2019 fand die Nordische Ski-WM in Seefeld statt.`,
 vor:["Runde um den Wildsee","Seekirchl am Ortsrand","Wanderung zur Wildmoosalm"],
 src:[["Olympiaregion Seefeld","https://www.seefeld.com/"],["Wikipedia: Seefeld in Tirol","https://de.wikipedia.org/wiki/Seefeld_in_Tirol"],IBS.tw]},

{k:"leutasch", n:"Leutascher Geisterklamm", c:["natur"], lat:47.42571, lon:11.24972, km:40, d:2, m:[5,6,7,8,9,10], q:"Leutascher Geisterklamm",
 pt:{min:75, how:[["🚆","Karwendelbahn nach Mittenwald, ca. 55 Min."],["🚶","Vom Bahnhof Mittenwald ca. 20 Min. zum Klammeingang"]]},
 car:{min:45, park:"Parkplatz in Leutasch-Klamm oder in Mittenwald."},
 sn:"Nur etwa von Mai bis Oktober begehbar.",
 x:`Eine Schlucht an der Grenze zu Bayern, durch die Stege und Hängebrücken führen. Auf dem Geisterweg erzählen Schilder von einem Klammgeist, der hier wohnen soll, ideal mit Kindern. Ein Wasserfall und eine Panoramabrücke hoch über der Schlucht sind die Höhepunkte.`,
 src:[["Olympiaregion Seefeld: Leutascher Geisterklamm","https://www.seefeld.com/"],["Wikipedia: Leutaschklamm","https://de.wikipedia.org/wiki/Leutaschklamm"],IBS.tw]},

{k:"mittenwald", n:"Mittenwald", c:["dorf"], lat:47.44178, lon:11.26143, km:40, d:2, rain:1, q:"Mittenwald",
 pt:{min:60, how:[["🚆","Karwendelbahn über Seefeld nach Mittenwald, ca. 55 Min."]]},
 car:{min:45, park:"Parkplätze am Ortsrand."},
 x:`Gleich hinter der Grenze in Bayern liegt Mittenwald, berühmt für seine bemalten Häuser mit Lüftlmalerei und für den Geigenbau. Im Geigenbaumuseum erfährst du, wie hier seit über 300 Jahren Instrumente entstehen. Über dem Ort ragt die Karwendelspitze auf.`,
 src:[["Alpenwelt Karwendel","https://www.alpenwelt-karwendel.de/"],["Wikipedia: Mittenwald","https://de.wikipedia.org/wiki/Mittenwald"],IBS.tw]},

/* ---- Stubaital ---- */
{k:"stubai", n:"Stubaier Gletscher", c:["bahn","alm"], lat:47.01180, lon:11.15619, km:45, d:3, q:"Stubaier Gletscher Talstation Mutterberg",
 pt:{min:80, how:[["🚌","Bus 590 ab Innsbruck Hbf durchs Stubaital bis Mutterberg, ca. 1 Std. 20 Min."],["🚡","Gondeln bis zum Top of Tyrol, ca. 30 Min."]]},
 car:{min:55, park:"Großer Parkplatz an der Talstation Mutterberg."},
 sn:"Fast das ganze Jahr Betrieb, von Herbst bis Frühsommer mit Skigebiet. Oben ist es auch im Sommer kalt.",
 x:`Am Ende des Stubaitals bringen dich Gondeln mitten in die Gletscherwelt. Die Plattform Top of Tyrol ragt auf über 3200 Metern über den Fels, mit Blick auf Gipfel bis nach Italien. In der Eisgrotte gehst du durch einen Gang im Gletscher.`,
 l:`Das Stubaital zweigt südlich von Innsbruck ab und zieht sich über 30 Kilometer bis zu den Gletschern. Ganz hinten, an der Talstation Mutterberg, beginnt das größte Gletscherskigebiet Österreichs.

Mit mehreren Gondelbahnen schwebst du hinauf, über Felsen, Moränen und schließlich über das Eis. Von der Bergstation Schaufeljoch gehst du ein paar Minuten über einen Steg zur Aussichtsplattform Top of Tyrol auf über 3200 Metern. Bei klarer Sicht siehst du über hundert Dreitausender, bis zu den Dolomiten.

In der Eisgrotte gehst du durch einen Tunnel in den Gletscher hinein, das Eis schimmert blau. Im Sommer sieht man hier aber auch, wie schnell der Gletscher schmilzt. Auf dem Rückweg lohnt ein Halt beim Grawa-Wasserfall, dem breitesten Wasserfall der Ostalpen.`,
 vor:["Aussichtsplattform Top of Tyrol","Eisgrotte im Gletscher","Grawa-Wasserfall auf dem Rückweg"],
 src:[["Stubaier Gletscher","https://www.stubaier-gletscher.com/"],["Wikipedia: Stubaier Gletscher","https://de.wikipedia.org/wiki/Stubaier_Gletscher"],["Tourismusverband Stubai Tirol","https://www.stubai.at/"]]},

{k:"grawa", n:"Grawa-Wasserfall", c:["natur","alm"], lat:47.01203, lon:11.19023, km:40, d:2, q:"Grawa Wasserfall, Neustift im Stubaital",
 pt:{min:65, how:[["🚌","Bus 590 ab Innsbruck Hbf bis Grawa Alm, ca. 1 Std."]]},
 car:{min:50, park:"Parkplatz an der Grawa Alm."},
 x:`Der Grawa-Wasserfall ist der breiteste Wasserfall der Ostalpen. Auf einem Weg mit Aussichtsplattformen gehst du am rauschenden Wasser entlang, unten steht eine Alm zum Einkehren. Der Wasserfallweg führt weiter hinauf, Liegen laden zum Ausruhen im Sprühnebel ein.`,
 src:[["Tourismusverband Stubai Tirol","https://www.stubai.at/"],["Wikipedia: Grawa-Wasserfall","https://de.wikipedia.org/wiki/Grawa-Wasserfall"],IBS.tw]},

/* ---- Oberland und Ötztal ---- */
{k:"stams", n:"Stift Stams", c:["kloster"], lat:47.27759, lon:10.98452, km:35, d:1, rain:1, q:"Stift Stams",
 pt:{min:45, how:[["🚆","S-Bahn oder Regionalzug nach Stams, ca. 35 Min."],["🚶","Vom Bahnhof ca. 10 Min. zum Stift"]]},
 car:{min:35, park:"Parkplatz am Stift."},
 x:`Das Zisterzienserkloster Stams leuchtet mit seinen zwei Zwiebeltürmen weit über das Oberinntal. Gegründet wurde es 1273 als Grabstätte der Tiroler Landesfürsten. Die barocke Stiftskirche mit dem Rosengitter ist prachtvoll. Heute ist Stams auch berühmt für sein Skigymnasium, aus dem viele Olympiasieger kommen.`,
 l:`Graf Meinhard II. von Tirol und seine Frau Elisabeth gründeten das Kloster 1273. Sie wollten eine würdige Grablege für die Landesfürsten. Bis heute liegen hier Fürsten aus der Zeit, als Tirol noch nicht zu den Habsburgern gehörte.

Im Barock wurde das Stift prächtig umgebaut. Von weitem siehst du die beiden Zwiebeltürme und die lange Fassade, die das Tal beherrschen. In der Stiftskirche fällt das Rosengitter auf, ein kunstvolles schmiedeeisernes Gitter, das wie ein Rosenstrauch wächst. In der Gruft unter dem Hochaltar stehen die Figuren der Landesfürsten.

Neben dem Kloster steht das Skigymnasium Stams, eine berühmte Sportschule. Viele österreichische Skifahrer und Skispringer sind hier zur Schule gegangen. Im Klosterladen gibt es Kräuterliköre, Säfte und Schnäpse aus der eigenen Produktion.`,
 vor:["Stiftskirche mit Rosengitter","Fürstengruft","Klosterladen mit Kräuterlikören"],
 src:[["Stift Stams","https://www.stift-stams.at/"],["Wikipedia: Stift Stams","https://de.wikipedia.org/wiki/Stift_Stams"],IBS.tw]},

{k:"stuibenfall", n:"Stuibenfall und Ötzi-Dorf", c:["natur"], lat:47.12662, lon:10.94905, km:55, d:2, q:"Stuibenfall, Umhausen",
 pt:{min:80, how:[["🚆","Zug nach Ötztal Bahnhof, ca. 35 Min."],["🚌","Bus ins Ötztal bis Umhausen, ca. 25 Min."],["🚶","Vom Ort ca. 30 Min. zum Fall"]]},
 car:{min:55, park:"Parkplatz in Umhausen beim Ötzi-Dorf."},
 sn:"Das Ötzi-Dorf hat nur etwa von Ostern bis Oktober geöffnet. Der Weg am Fall ist im Winter teilweise gesperrt.",
 x:`Der Stuibenfall ist mit rund 159 Metern der höchste Wasserfall Tirols. Über Stege und Stiegen steigst du direkt neben dem tosenden Wasser hinauf. Im Ort Umhausen liegt das Ötzi-Dorf, ein Freilichtmuseum über das Leben in der Steinzeit, als der Mann aus dem Eis in den Ötztaler Alpen unterwegs war.`,
 src:[["Ötztal Tourismus","https://www.oetztal.com/"],["Wikipedia: Stuibenfall","https://de.wikipedia.org/wiki/Stuibenfall"],["Ötzi-Dorf","https://www.oetzi-dorf.at/"]]},

{k:"aquadome", n:"Aqua Dome Längenfeld", c:["therme"], lat:47.07008, lon:10.96478, km:70, d:2, rain:1, q:"Aqua Dome, Längenfeld",
 pt:{min:90, how:[["🚆","Zug nach Ötztal Bahnhof, ca. 35 Min."],["🚌","Bus nach Längenfeld, ca. 40 Min."]]},
 car:{min:65, park:"Großer Parkplatz an der Therme."},
 x:`Die Therme im Ötztal ist berühmt für ihre drei schwebenden Becken in Form von Schalen, mitten zwischen den Bergen. Das Thermalwasser kommt aus fast 2000 Metern Tiefe. Besonders schön ist es an einem Wintertag, wenn du im warmen Wasser liegst und rundherum Schnee liegt.`,
 src:[["Aqua Dome","https://www.aqua-dome.at/"],["Wikipedia: Aqua Dome","https://de.wikipedia.org/wiki/Aqua_Dome"],IBS.tw]},

{k:"zugspitze", n:"Tiroler Zugspitzbahn", c:["bahn"], lat:47.42713, lon:10.94182, km:75, d:3, q:"Tiroler Zugspitzbahn, Ehrwald",
 pt:{min:120, how:[["🚆","Zug über Garmisch-Partenkirchen nach Ehrwald, ca. 1 Std. 45 Min."],["🚌","Bus zur Talstation, ca. 10 Min."]]},
 car:{min:70, park:"Parkplatz an der Talstation in Ehrwald."},
 sn:"Ganzjährig, mit Revisionspausen im Frühjahr und Herbst. Oben kann es sehr kalt und windig sein.",
 x:`Von Ehrwald in Tirol bringt dich die Seilbahn in wenigen Minuten fast 2000 Höhenmeter hinauf auf die Zugspitze, den höchsten Berg Deutschlands mit 2962 Metern. Oben stehst du genau auf der Grenze. Mit dem Auto in gut einer Stunde, mit Bahn und Bus deutlich länger.`,
 src:[["Tiroler Zugspitzbahn","https://www.zugspitze.at/"],["Wikipedia: Tiroler Zugspitzbahn","https://de.wikipedia.org/wiki/Tiroler_Zugspitzbahn"],IBS.tw]},

/* ---- Zillertal ---- */
{k:"zillertal", n:"Zillertal und Mayrhofen", c:["dorf","bahn"], lat:47.16711, lon:11.86419, km:65, d:3, q:"Mayrhofen",
 pt:{min:80, how:[["🚆","Zug nach Jenbach, ca. 20 Min."],["🚆","Zillertalbahn nach Mayrhofen, ca. 55 Min. Im Sommer fährt an manchen Tagen ein Dampfzug."]]},
 car:{min:60, park:"Parkplätze und Garagen in Mayrhofen."},
 x:`Das Zillertal ist eines der bekanntesten Täler Tirols, mit Almen, Bergbahnen und Blasmusik. Mit der Zillertalbahn fährst du gemütlich von Jenbach bis Mayrhofen, im Sommer manchmal mit Dampf. Von Mayrhofen gondelst du auf den Penken oder Ahorn, und in den Käsereien probierst du Zillertaler Bergkäse.`,
 src:[["Zillertal Tourismus","https://www.zillertal.at/"],["Wikipedia: Zillertalbahn","https://de.wikipedia.org/wiki/Zillertalbahn"],["Wikipedia: Mayrhofen","https://de.wikipedia.org/wiki/Mayrhofen"]]},

/* ---- Über den Brenner nach Südtirol ---- */
{k:"sterzing", n:"Sterzing", c:["dorf"], lat:46.89632, lon:11.43194, km:70, d:2, rain:1, q:"Sterzing",
 pt:{min:70, how:[["🚆","Zug über den Brenner nach Sterzing, ca. 1 Std. bis 1 Std. 10 Min."],["🚶","Vom Bahnhof ca. 10 Min. in die Altstadt"]]},
 car:{min:50, park:"Parkplätze am Rand der Altstadt. Für die Brennerautobahn brauchst du eine Vignette und Maut."},
 x:`Gleich hinter dem Brenner liegt Sterzing, das erste Städtchen Südtirols. Durch den Zwölferturm gehst du in die Neustadt, eine einzige Prachtstraße mit Erkern, Zinnen und bunten Fassaden. Hier spürst du schon Italien: beim Espresso, Gelato und Südtiroler Wein.`,
 src:[["Sterzing Tourismus","https://www.sterzing.com/de/"],["Wikipedia: Sterzing","https://de.wikipedia.org/wiki/Sterzing"],IBS.st]},

{k:"brixen", n:"Brixen und Kloster Neustift", c:["dorf","kloster","wein"], lat:46.71580, lon:11.65694, km:85, d:3, rain:1, q:"Domplatz, Brixen",
 pt:{min:85, how:[["🚆","Eurocity oder Regionalzug über den Brenner nach Brixen, ca. 1 Std. 10 Min. bis 1 Std. 20 Min."],["🚶","Vom Bahnhof ca. 10 Min. zum Domplatz"]]},
 car:{min:65, park:"Parkgaragen am Rand der Altstadt. Brennerautobahn mit Vignette und Maut."},
 x:`Brixen ist die älteste Stadt Tirols, jahrhundertelang Sitz der Fürstbischöfe. Dom, Kreuzgang mit Fresken und die Hofburg zeigen den alten Reichtum, in den Lauben gehst du einkaufen. Drei Kilometer nördlich liegt das Kloster Neustift mit seiner berühmten Bibliothek und Stiftskellerei.`,
 l:`Brixen wird im Jahr 901 zum ersten Mal erwähnt. Bald darauf zogen die Bischöfe von Säben hierher, und für 800 Jahre war Brixen Bischofsstadt. Die Fürstbischöfe regierten ein eigenes Land, und auch Innsbruck gehörte lange zu ihrem Bistum.

Am Domplatz steht der barocke Dom mit seinen zwei Türmen. Gleich daneben liegt der Kreuzgang, der zu den schönsten in den Alpen gehört. Seine Bögen sind über und über mit Fresken aus dem 14. und 15. Jahrhundert bemalt, darunter ein Elefant, wie ihn der Maler sich vorstellte, ohne je einen gesehen zu haben. In der Hofburg, dem Palast der Bischöfe, zeigt ein Museum Kirchenschätze und eine große Krippensammlung.

Drei Kilometer nördlich liegt das Augustiner-Chorherrenstift Neustift, gegründet 1142. Hier siehst du eine prachtvolle Rokoko-Bibliothek und einen Kreuzgang. Die Stiftskellerei gehört zu den besten Weingütern Südtirols, mit frischen Weißweinen aus dem Eisacktal. Mit dem Zug von Innsbruck ist Brixen ein großer, aber lohnender Tagesausflug.`,
 vor:["Dom und Kreuzgang mit Fresken","Hofburg mit Krippensammlung","Kloster Neustift mit Bibliothek und Weinprobe"],
 src:[["Brixen Tourismus","https://www.brixen.org/de/"],["Wikipedia: Brixen","https://de.wikipedia.org/wiki/Brixen"],["Wikipedia: Kloster Neustift","https://de.wikipedia.org/wiki/Kloster_Neustift"]]},

/* ---- Weingüter im Eisacktal ---- */
{k:"w-neustift", n:"Stiftskellerei Neustift", c:["wein","kloster"], lat:46.74370, lon:11.64838, km:90, d:2, rain:1, q:"Kloster Neustift, Vahrn",
 pt:{min:95, how:[["🚆","Zug nach Brixen, ca. 1 Std. 10 Min."],["🚌","Bus nach Neustift, ca. 10 Min., oder 40 Min. zu Fuß"]]}, car:{min:65, park:"Parkplatz am Kloster. "+IB_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Riesling Praepositus 2023", y:"2026", u:IBU.gr26}],
 visit:IB_WINE + " Das Kloster mit Kirche, Bibliothek und Kreuzgang kannst du bei Führungen besichtigen.",
 x:`Das Augustiner-Chorherrenstift Neustift bei Brixen wurde 1142 gegründet und ist eines der nördlichsten Weingüter Italiens. Im Eisacktal wachsen frische, mineralische Weißweine. Der Riesling Praepositus bekam für 2026 drei Gläser von Gambero Rosso. Verbinde die Weinprobe mit einer Führung durch Kirche und Bibliothek.`,
 src:[["Gambero Rosso Tre Bicchieri 2026", IBU.gr26],["Wikipedia: Kloster Neustift","https://de.wikipedia.org/wiki/Kloster_Neustift"],["Stiftskellerei Neustift","https://www.kloster-neustift.it/"]]},

{k:"w-koefererhof", n:"Köfererhof (Günther Kerschbaumer)", c:["wein"], lat:46.74463, lon:11.65053, km:90, d:1, q:"Köfererhof, Neustift, Vahrn",
 pt:{min:95, how:[["🚆","Zug nach Brixen, ca. 1 Std. 10 Min."],["🚌","Bus nach Neustift, ca. 10 Min."]]}, car:{min:65, park:"Parkplatz am Hof. "+IB_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Riesling R 2024", y:"2027", u:IBU.gr27}],
 visit:"Familienweingut mit Hofverkauf. Verkostung bitte vorher anmelden.",
 x:`Der Köfererhof liegt in Neustift bei Brixen, nur wenige Schritte vom Kloster. Günther Kerschbaumer macht hier Eisacktaler Weißweine wie Sylvaner, Kerner und Riesling. Sein Riesling R bekam für 2027 drei Gläser von Gambero Rosso. Gut zu verbinden mit der Stiftskellerei Neustift.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", IBU.gr27],["vinodabere: Tre Bicchieri 2027 Alto Adige", IBU.gr27b]]},

{k:"w-eisacktal", n:"Kellerei Eisacktal", c:["wein"], lat:46.64787, lon:11.58383, km:95, d:1, q:"Kellerei Eisacktal Klausen",
 pt:{min:105, how:[["🚆","Zug über Brixen nach Klausen, ca. 1 Std. 30 Min."],["🚶","Vom Bahnhof ca. 10 Min. zur Kellerei"]]}, car:{min:70, park:IB_DRIVE},
 w:[{s:"gr", l:"Tre Bicchieri", wn:"Kerner Aristos 2025", y:"2027", u:IBU.gr27},{s:"vin", l:"95 Punkte", wn:"Cuvée Adamantis 2021", y:"2026", u:IBU.vin},{s:"hen", l:"95 Punkte", wn:"Cuvée Adamantis 2022", y:"2026", u:IBU.hen}],
 visit:IB_WINE,
 x:`Die Kellerei Eisacktal am Rand von Klausen ist die Kellerei der Bergbauern des Tals. Hier wachsen frische Weißweine wie Kerner, Sylvaner und Grüner Veltliner. Der Kerner Aristos bekam für 2027 drei Gläser von Gambero Rosso. Gut zu verbinden mit dem malerischen Klausen und dem Kloster Säben.`,
 src:[["Gambero Rosso Tre Bicchieri 2027", IBU.gr27],["vinodabere: Tre Bicchieri 2027 Alto Adige", IBU.gr27b],["Vinum Weinguide 2026", IBU.vin]]},

/* ---- Tiroler Brauereien ---- */
{k:"b-starkenberg", n:"Brauerei Schloss Starkenberg", c:["bier","burg"], lat:47.26149, lon:10.75337, km:55, d:1, rain:1, q:"Starkenberger, Griesegg 1, Tarrenz",
 pt:{min:85, how:[["🚆","Zug nach Imst-Pitztal, ca. 45 Min."],["🚌","Bus nach Tarrenz, ca. 20 Min."]]},
 car:{min:50, park:"Parkplatz am Schloss. "+IB_DRIVE},
 w:[{s:"bac", l:"1. Platz", wn:"Gold Lager", y:"2026", u:IBU.bac}],
 visit:IB_BEER + " In der BierMythos-Erlebniswelt gibt es Führungen mit Verkostung.",
 x:`In einem alten Schloss bei Imst braut die Brauerei Starkenberger seit 1810 Bier. Bei einer Führung gehst du durch die Gewölbe und probierst frisch gezapft. Berühmt ist das Bierbad: In alten Gärbottichen kannst du in einem Bad aus Wasser und Bier liegen. Das Gold Lager gewann 2026 die Beer Alps Competition in seiner Kategorie.`,
 src:[["Starkenberger","https://www.starkenberger.at/"],["Starkenberger News: Beer Alps Competition 2026", IBU.bac],IBS.tw]},

{k:"b-zillertal", n:"Zillertal Bier", c:["bier"], lat:47.23002, lon:11.89067, km:60, d:1, q:"Zillertal Bier, Bräuweg 1, Zell am Ziller",
 pt:{min:75, how:[["🚆","Zug nach Jenbach, ca. 20 Min."],["🚆","Zillertalbahn nach Zell am Ziller, ca. 45 Min."]]},
 car:{min:55, park:"Parkplatz an der Brauerei. "+IB_DRIVE},
 visit:IB_BEER,
 x:`Die Brauerei in Zell am Ziller gilt als eine der ältesten in Tirol, schon um 1500 wurde hier gebraut. In der Erlebnisbrauerei siehst du, wie Bier entsteht, und probierst es im Bräustüberl. Jedes Jahr im Frühling feiert Zell mit dem Gauderfest eines der größten Trachtenfeste Österreichs, mit eigenem starkem Gauderbier.`,
 src:[["Zillertal Bier","https://www.zillertal-bier.at/"],["Zillertal Tourismus","https://www.zillertal.at/"],IBS.tw]},

{k:"b-bierol", n:"Bierol", c:["bier"], lat:47.53572, lon:12.14177, km:75, d:1, q:"Bierol, Sonnendorf 27, Schwoich",
 pt:{min:90, how:[["🚆","Zug nach Kufstein, ca. 40 bis 55 Min."],["🚌","Bus nach Schwoich, ca. 15 Min., oder Taxi"]]},
 car:{min:60, park:"Parkplatz an der Brauerei. "+IB_DRIVE},
 visit:IB_BEER + " Taproom mit wechselnden Bieren, Öffnungszeiten vorher prüfen.",
 x:`Eine junge Craft-Brauerei in einem Dorf bei Kufstein, bekannt für hopfige und experimentelle Biere. Bei einer Leserwahl von Falstaff 2026 wurde Bierol zur beliebtesten kleinen Brauerei Tirols gewählt. Gut zu verbinden mit der Festung Kufstein.`,
 src:[["Bierol","https://www.bierol.at/"],["MeinBezirk: Bierol ist Tirols beliebteste kleine Braustätte","https://www.meinbezirk.at/kufstein/c-wirtschaft/schwoicher-brauerei-bierol-ist-tirols-beliebteste-kleine-braustaette_a8844833"]]}
]};

/* ---- Essen & Trinken in der Umgebung (Stand 13.12.2026) ----
   Guide Michelin Österreich 2026 und Italien 2027 (Südtirol), Gault&Millau Österreich 2027, Falstaff Restaurantguide 2026.
   Quellen: guide.michelin.com, tirol.at, businessmobility.travel (Michelin 2027 Südtirol), 1000thingsmagazine.com und top.tirol (G&M 2027). */
const IBF_U = {
  mich: "https://guide.michelin.com/at/de/article/michelin-guide-ceremony/alle-sternerestaurants---michelin-guide-osterreich-2026",
  tw: "https://www.tirol.at/aktivitaeten/kulinarik/guide-michelin",
  mit: "https://www.businessmobility.travel/ristoranti-stellati-trentino-alto-adige-2027/20637/",
  gm: "https://www.1000thingsmagazine.com/de/a/2223697/gaultmillau-2027-oesterreichs-beste-haubenlokale/",
  gmn: "https://www.top.tirol/news/gault-millau-2027-diese-11-restaurants-sind-neu-dabei",
  fal: "https://www.falstaff.com/en/the-best/falstaff-restaurantguide-2026-the-best-restaurants-in-tyrol"
};
const ibuM = (l, u, y) => ({s:"mich", l, y:y||"2026", u:u||IBF_U.mich});
const ibuG = (h, p, u) => ({s:"gm", l:`${h ? h+" "+(h===1?"Haube":"Hauben")+" · " : ""}${p} Punkte`, y:"2027", u:u||IBF_U.gm});
const ibuF = p => ({s:"fal", l:`${p} Punkte`, y:"2026", u:IBF_U.fal});
IB.around.food = [
{k:"schwarzer-adler", n:"Schwarzer Adler", kind:"fein", a:"Hall in Tirol", lat:47.28119, lon:11.50826, near:"hall", g:[ibuM("2 Sterne", IBF_U.tw), ibuG(4,"18"), ibuF(97)],
 s:"Das einzige Zwei-Sterne-Restaurant nahe Innsbruck, mitten in Hall. Feine, moderne Küche, nur abends und mit Reservierung."},
{k:"secco", n:"Secco", kind:"gast", a:"Hall in Tirol", lat:47.28118, lon:11.50836, near:"hall", g:[ibuM("Bib Gourmand", IBF_U.tw)],
 s:"Bistro im selben Haus wie der Schwarze Adler in Hall, mit guter Küche zu fairen Preisen, ausgezeichnet mit dem Bib Gourmand."},
{k:"restaurant-141", n:"Restaurant 141 by Joachim Jaud", kind:"fein", a:"Mieming", lat:47.30722, lon:10.98601, near:"stams", add:[20,10], g:[ibuM("2 Sterne"), ibuG(4,"18"), ibuF(98)],
 s:"Joachim Jaud kocht im Hotel Schwarz auf dem Mieminger Plateau, eine der besten Adressen Tirols."},
{k:"interalpen", n:"Interalpen – Chef's Table", kind:"fein", a:"Telfs-Buchen", lat:47.33006, lon:11.12386, near:"seefeld", add:[20,5], g:[ibuM("Stern"), ibuG(4,"17,5"), ibuF(96)],
 s:"Gourmetrestaurant im Interalpen-Hotel Tyrol hoch über dem Inntal, zwischen Seefeld und Telfs."},
{k:"hubertusstube", n:"Hubertusstube im Hotel Jagdhof", kind:"fein", a:"Neustift im Stubaital", lat:47.10500, lon:11.29900, near:"grawa", add:[-20,-15], g:[ibuM("Stern"), ibuG(4,"18"), ibuF(97)],
 s:"Feine Küche im Spa-Hotel Jagdhof im Stubaital, gut zu verbinden mit einem Ausflug zum Gletscher."},
{k:"gruendler-stueberl", n:"Gründler's Gourmet Stüberl", kind:"fein", a:"Achenkirch", lat:47.51800, lon:11.70500, near:"achensee", add:[10,10], g:[ibuM("Stern"), ibuG(4,"17,5")],
 s:"Gourmetstube im Hotel Gründler in Achenkirch am Nordende des Achensees."},
{k:"gruendler-wirtshaus", n:"Gründler's Genießer Wirtshaus", kind:"gast", a:"Achenkirch", lat:47.51810, lon:11.70510, near:"achensee", add:[10,10], g:[ibuM("Bib Gourmand", IBF_U.tw)],
 s:"Das Wirtshaus im selben Haus: Tiroler Küche zu fairen Preisen, mit Bib Gourmand."},
{k:"tratzberg-wirt", n:"Schlosswirt Tratzberg", kind:"gast", a:"Stans", lat:47.38302, lon:11.74079, near:"tratzberg", g:[ibuG(2,"13", IBF_U.gmn)],
 s:"Wirtshaus am Fuß von Schloss Tratzberg, 2027 neu mit zwei Hauben bei Gault&Millau."},
{k:"winklers", n:"Winklers Chef's Table", kind:"fein", a:"Rattenberg", lat:47.43950, lon:11.89350, near:"rattenberg", g:[ibuG(0,"17")],
 s:"Kleines Gourmetrestaurant in Rattenberg, bei Gault&Millau 2027 mit 17 Punkten."},
{k:"guatz", n:"Guat'z Essen", kind:"fein", a:"Stumm im Zillertal", lat:47.28700, lon:11.88900, near:"zillertal", add:[-15,-10], g:[ibuM("Stern")],
 s:"Sternerestaurant im vorderen Zillertal, moderne alpine Küche."},
{k:"apostelstube", n:"Apostelstube im Hotel Elephant", kind:"fein", a:"Brixen", lat:46.71939, lon:11.65351, near:"brixen", g:[ibuM("Stern", IBF_U.mit, "2027")],
 s:"Gourmetstube im traditionsreichen Hotel Elephant in Brixen."},
{k:"einhorn", n:"Gourmetstube Einhorn", kind:"fein", a:"Mauls", lat:46.85100, lon:11.52075, near:"sterzing", add:[10,10], g:[ibuM("Stern", IBF_U.mit, "2027")],
 s:"Sternerestaurant im Romantik Hotel Stafler in Mauls, südlich von Sterzing."},
{k:"starkenberg-stube", n:"Schloss-Stube Starkenberg", kind:"bier", a:"Tarrenz", lat:47.26149, lon:10.75337, near:"b-starkenberg", nl:1, tip:1,
 s:"Gaststube der Schlossbrauerei mit regionalen Gerichten und Bier frisch vom Fass."},
{k:"gramai", n:"Gramai Alm", kind:"huette", a:"Pertisau", lat:47.43100, lon:11.63100, near:"achensee", add:[25,15], nl:1, tip:1,
 s:"Große Alm im Karwendel hinter Pertisau, mit Käse und Milch vom eigenen Vieh. Zu Fuß, mit dem Rad oder mit dem Almbus erreichbar."},
{k:"wildmoos", n:"Wildmoosalm", kind:"huette", a:"Seefeld", lat:47.33900, lon:11.14800, near:"seefeld", add:[30,10], nl:1, tip:1,
 s:"Alm auf einem Hochplateau über Seefeld, ein beliebtes Ziel für eine Wanderung mit Einkehr."}
];
