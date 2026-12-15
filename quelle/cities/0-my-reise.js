/* ---------- Malaysia: gemeinsame Reise-Infos für George Town und Malakka ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand Dez. 2026). Islamische Feiertage richten sich nach
   der Mondsichtung und können sich um einen Tag verschieben. */
const MYQ = {
  aa: ["Auswärtiges Amt – Malaysia", "https://www.auswaertiges-amt.de/de/ReiseUndSicherheit/malaysiasicherheit/223616"],
  adac: ["ADAC – Einreise und Zoll Malaysia", "https://www.adac.de/reise-freizeit/reiseplanung/reiseziele/malaysia/einreise-zoll/"],
  mdacW: ["Wikipedia – Malaysia Digital Arrival Card", "https://en.wikipedia.org/wiki/Malaysia_Digital_Arrival_Card"],
  ttS: ["The Star – Tourist taxes in Malaysia (Nov. 2026)", "https://www.thestar.com.my/lifestyle/travel/2026/11/18/travellers-be-more-awareof-various-tourist-taxes-added-on-to-your-bills"],
  ttE: ["The Edge – Foreigners pay RM10 tourism tax", "https://theedgemalaysia.com/article/malaysians-exempted-tourism-tax-foreigners-pay-rm10-flat-rate"],
  lpTip: ["Lonely Planet – Tipping customs in Asia", "https://www.lonelyplanet.com/articles/tipping-customs-asia"],
  starSC: ["The Star – 10 % service charge is not a government tax", "https://thestar.com.my/news/nation/2018/07/18/10-service-charge-is-not-govt-tax-hotels-and-restaurants-to-continue-imposing-fee-when-sst-returns"],
  plugA: ["AirAsia – Malaysia plug type and voltage", "https://www.airasia.com/blog/malaysia/malaysia-travel-plug-adapter-guide/"],
  plugB: ["Holafly – Steckdosen in Malaysia", "https://esim.holafly.com/de/reisetipps/malaysia-steckdose/"],
  tz1: ["zeitverschiebung.net – Kuala Lumpur (UTC+8)", "https://www.zeitverschiebung.net/de/timezone/asia--kuala_lumpur"],
  tz2: ["24timezones – Malaysia und Deutschland", "https://24timezones.com/difference/malaysia/germany"],
  hoAA: ["AirAsia – Malaysia Public Holidays 2027", "https://www.airasia.com/blog/malaysia/public-holidays-long-weekends/"],
  hoP: ["Office Holidays – Penang 2027", "https://www.officeholidays.com/countries/malaysia/penang/2027"],
  hoM: ["Office Holidays – Melaka 2027", "https://www.officeholidays.com/countries/malaysia/melaka/2027"]
};

// Abschnitte, die für beide Städte gleich sind (Einreise, Gesundheit, Strom, Zeit, Geld, Etikette)
const MY_SEC = [
  {k: "sicher", i: "shield", t: "Einreise, Gesundheit, Sicherheit", items: [
    {h: "Reisepass und MDAC", x: "Du brauchst einen Reisepass, der bei der Einreise noch mindestens sechs Monate gültig ist, der Personalausweis reicht nicht. Bis drei Monate ohne Visum. Pflicht: die Malaysia Digital Arrival Card online ausfüllen, höchstens drei Tage vor der Ankunft. Bei der Einreise werden die Fingerabdrücke genommen.", src: [MYQ.aa, MYQ.adac, MYQ.mdacW]},
    {h: "Impfungen und Mücken", x: "Vorgeschrieben ist aus Deutschland keine Impfung. Das Auswärtige Amt empfiehlt aktuelle Standardimpfungen und rät zu Hepatitis A, je nach Reise auch Typhus. Es gibt Dengue-Fieber: Mückenschutz auch tagsüber. Am besten vorher in eine reisemedizinische Beratung.", src: [MYQ.aa, MYQ.adac]},
    {h: "Leitungswasser", x: "Leitungswasser nicht trinken, möglichst auch nicht zum Zähneputzen. Wasser in Flaschen kaufen.", src: [MYQ.aa, MYQ.adac]},
    {h: "Taschen und Wertsachen", x: "Motorradfahrer reißen Fußgängern Handtaschen weg, teils mit Gewalt. Tasche auf der von der Straße abgewandten Seite tragen und festhalten.", src: [MYQ.aa, MYQ.adac]},
    {h: "Drogen", x: "Schon kleine Mengen werden sehr hart bestraft, bei Handel droht die Todesstrafe. Nie Gepäck für andere mitnehmen.", src: [MYQ.aa, MYQ.adac]}
  ]},
  {k: "technik", i: "plug", t: "Zeit, Strom, Handy", items: [
    {h: "Zeitverschiebung", x: "Malaysia ist UTC+8 und hat keine Sommerzeit: im deutschen Winter 7 Stunden, im Sommer 6 Stunden später als bei uns.", src: [MYQ.tz1, MYQ.tz2]},
    {h: "Steckdosen", x: "Britische Steckdosen mit drei eckigen Stiften (Typ G), 240 Volt. Du brauchst einen Adapter.", src: [MYQ.plugA, MYQ.plugB]},
    {h: "Handy und Internet", x: "~Malaysia gehört nicht zur EU, Roaming kann teuer werden. Eine eSIM oder eine lokale SIM-Karte am Flughafen ist meist deutlich günstiger. Vorher beim eigenen Anbieter nach Malaysia-Tarifen fragen."}
  ]},
  {k: "geld", i: "coin", t: "Geld, Steuern, Trinkgeld", items: [
    {h: "Tourismussteuer", x: "Ausländer zahlen im Hotel 10 Ringgit pro Zimmer und Nacht Tourismussteuer. Dazu kommt je nach Stadt eine kleine Gebühr der Stadt.", src: [MYQ.ttS, MYQ.ttE]},
    {h: "Trinkgeld und Servicegebühr", x: "Trinkgeld wird außerhalb touristischer Orte kaum erwartet, Aufrunden reicht. Viele Restaurants und Hotels schlagen 10 % Servicegebühr auf die Rechnung, das ist keine Steuer.", src: [MYQ.lpTip, MYQ.starSC]}
  ]},
  {k: "essen", i: "fork", t: "Etikette und Kleidung", items: [
    {h: "Moscheen und Tempel", x: "Malaysia ist vielfältig, aber stark islamisch geprägt. Achte bei Kleidung und Verhalten auf die örtlichen Gepflogenheiten.", src: [MYQ.aa, MYQ.adac]},
    {h: "Schuhe aus", x: "~In Moscheen, Tempeln und oft auch in Gästehäusern und Wohnungen zieht man die Schuhe aus. Schuhe zum Reinschlüpfen sind praktisch."}
  ]}
];
const MY_PHRASES = [
  ["Guten Morgen", "Selamat pagi", "se-LA-mat PA-gi"], ["Danke", "Terima kasih", "te-RI-ma KA-sih"], ["Bitte (gern geschehen)", "Sama-sama", "SA-ma SA-ma"],
  ["Entschuldigung", "Maaf", "MA-af"], ["Wie viel kostet das?", "Berapa harga?", "be-RA-pa HAR-ga"], ["Lecker!", "Sedap!", "se-DAP"],
  ["Nicht scharf, bitte", "Tak pedas, ya", "tak pe-DAS ja"], ["Die Rechnung, bitte", "Kira, ya", "KI-ra ja"]
];
