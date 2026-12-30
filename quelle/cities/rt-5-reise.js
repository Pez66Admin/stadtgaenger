/* ---------- Road Town: Reise planen ----------
   Jede Angabe mit mindestens zwei Quellen geprüft (Stand 30.12.2026). Widersprechen sich Quellen, steht das dabei (warn).
   Texte mit "~" am Anfang sind eigene Einschätzung ohne Quelle. */
{
const Q = {
  clA: ["Climates to Travel – Britische Jungferninseln (Road Town 1998–2020)", "https://climatestotravel.com/climate/british-virgin-islands"],
  clB: ["Weather2Travel – Tortola, Klima", "https://weather2travel.com/british-virgin-islands/tortola/climate"],
  vb: ["visum-botschaft.de – Britische Jungferninseln", "https://www.visum-botschaft.de/britische-jungferninseln/"],
  gvE: ["gov.uk – Entry requirements BVI", "https://www.gov.uk/foreign-travel-advice/british-virgin-islands/entry-requirements"],
  gvS: ["gov.uk – Safety and security BVI", "https://gov.uk/foreign-travel-advice/british-virgin-islands/safety-and-security"],
  gvH: ["gov.uk – Health BVI", "https://www.gov.uk/foreign-travel-advice/british-virgin-islands/health"],
  ca: ["Regierung von Kanada – Reisehinweise BVI", "https://travel.gc.ca/destinations/british-virgin-islands"],
  oe: ["ÖAMTC – Länderinfo Britische Jungferninseln", "https://www.oeamtc.at/laenderinfo/jungferninseln-britisch/"],
  wko: ["WKO – Reisen auf die Britischen Jungferninseln", "https://www.wko.at/aussenwirtschaft/britische-jungferninseln-reisen"],
  wv: ["Wikivoyage – British Virgin Islands", "https://en.wikivoyage.org/wiki/British_Virgin_Islands"],
  wvR: ["Wikivoyage – Road Town", "https://de.wikivoyage.org/wiki/Road_Town"],
  frF: ["Frommer's – Tortola, Fast Facts", "https://www.frommers.com/destinations/tortola-bvi/planning-a-trip/fast-facts"],
  tA: ["V.I. Guide – Tortola (Taxitarife)", "https://www.vislandguide.com/islands/tortola"],
  tB: ["V.I. Guide – Taxi Fares USVI & BVI", "https://www.vislandguide.com/taxi"],
  car: ["V.I. Guide – Mietwagen auf Tortola", "https://www.vislandguide.com/car-rentals/tortola"],
  frG: ["Frommer's – Tortola, Getting Around", "https://www.frommers.com/destinations/tortola-bvi/planning-a-trip/getting-around"],
  feA: ["BVI Tourism – Fährpläne", "https://www.bvitourism.com/ferry-schedules"],
  feB: ["V.I. Guide – Fähren", "https://www.vislandguide.com/ferry"],
  feU: ["BVI Tourism – Anreise über die USVI", "https://www.bvitourism.com/travel/traveling-from-the-usvi"],
  air: ["BVI Tourism – Anreise mit dem Flugzeug", "https://www.bvitourism.com/travel/arriving-by-air"],
  wpA: ["Wikipedia – Terrance B. Lettsome International Airport", "https://en.wikipedia.org/wiki/Terrance_B._Lettsome_International_Airport"],
  hoA: ["Regierung der Virgin Islands – Feiertage", "https://www.gov.vg/bvi-public-holidays"],
  hoB: ["Office Holidays – BVI 2027", "https://www.officeholidays.com/countries/british-virgin-islands/2027"],
  bt: ["BVI Tourism – Feiertage", "https://www.bvitourism.com/public-holidays"],
  srA: ["BVI Spring Regatta – Programm 2027", "https://bvispringregatta.org"],
  srB: ["Royal BVI Yacht Club – Spring Regatta 2027", "https://www.royalbviyc.org/event-details/2027-bvi-spring-regatta-sailing-featival"],
  stA: ["Les Deux Pieds Dehors – Where to stay in Tortola", "https://lesdeuxpiedsdehors.com/en/where-to-stay/british-virgin-islands/tortola/"],
  stB: ["MileHacker – Where to stay in Tortola", "https://www.milehacker.com/travel/british-virgin-islands/where-to-stay-in-tortola-hotels-neighborhoods-acco/"],
  crA: ["CruiseMapper – Schiffsplan Tortola", "https://www.cruisemapper.com/ports/tortola-island-bvi-port-35"],
  crB: ["Crew Center – Schiffsplan Road Town", "https://crew-center.com/road-town-tortola-bvi-cruise-ship-schedule"],
  fdR: ["Fodor's – Restaurants auf Tortola", "https://www.fodors.com/world/caribbean/british-virgin-islands/tortola/restaurants"],
  baA: ["BVI Tourism – The Baths", "https://www.bvitourism.com/baths-national-park"],
  baB: ["Virgin Islands News Online – Neue Eintrittspreise der Parks", "https://www.virginislandsnewsonline.com/en/news/after-36-years-nptvi-increases-park-entrance-fees/"],
  visA: ["VISAR – Seenotrettung", "https://visar.org/about"],
  gvG: ["gov.uk – Getting help BVI", "https://www.gov.uk/foreign-travel-advice/british-virgin-islands/getting-help"]
};

RT.trip = {
  chk: "2026-12",
  clim: {
    st: "Road Town, Mittel 1998–2020",
    hi: [28.6, 28.8, 28.8, 29.6, 30.0, 31.1, 31.5, 31.8, 31.5, 31.0, 29.9, 29.1],
    lo: [24.1, 23.9, 24.0, 25.4, 26.0, 27.2, 27.2, 27.3, 27.4, 26.8, 25.7, 24.8],
    rd: [11, 8, 8, 9, 11, 9, 10, 12, 14, 14, 13, 12],
    sun: [250, 225, 280, 270, 250, 240, 280, 280, 240, 250, 210, 215],
    best: [2, 3, 4, 5],
    src: [Q.clA, Q.clB]
  },
  bestX: "Warm ist es immer, tagsüber um 29 bis 32 Grad, und auch das Meer hat das ganze Jahr 26 bis 29 Grad. Am angenehmsten sind Februar bis Mai: wenig Regen, Passatwind und viel Sonne. Von Dezember bis April ist Hochsaison mit hohen Preisen und vielen Kreuzfahrtschiffen. Juni bis November ist Hurrikansaison, am gefährlichsten sind August bis Oktober. Im September und Oktober haben viele Hotels und Lokale geschlossen.",
  bestNote: "Einschätzung aus den Klimawerten. Andere Klimaseiten zählen mehr Regentage, meist sind es kurze Schauer.",

  book: [
    {k: "edcard", i: "ticket", n: "Einreiseformular (ED Card) online ausfüllen",
      x: "Seit 2025 Pflicht für alle. Du füllst sie online auf der Seite der Regierung aus und bekommst einen Code, den du bei der Einreise zeigst.",
      when: "in den letzten 3 Tagen vor der Einreise", lead: 3,
      url: "https://bviedcard.gov.vg/", ul: "Zum offiziellen Formular",
      warn: "Bei der Frist sind die Quellen uneinig: Einige schreiben „innerhalb von 72 Stunden vorher“, der ÖAMTC „mindestens 72 Stunden vorher“. Verlass dich auf die Angabe im Formular. Private Anbieter verlangen unnötig Geld.",
      src: [Q.vb, Q.gvE, Q.oe]},
    {k: "esta", i: "ticket", n: "ESTA, wenn du über die USA reist",
      x: "Die meisten Wege führen über Miami, San Juan oder Saint Thomas, alles US-Gebiet. Auch beim Umsteigen brauchst du dort eine ESTA-Genehmigung oder ein US-Visum.",
      when: "gleich nach der Buchung", lead: 14,
      url: "https://esta.cbp.dhs.gov/", ul: "Offizielle ESTA-Seite",
      src: [Q.vb, Q.feU]},
    {k: "anegada", i: "ticket", n: "Fähre nach Anegada", far: "nur montags, mittwochs und freitags",
      x: "Von Road Town fährt die Schnellfähre nur an drei Tagen pro Woche, rund 90 Minuten mit Halt auf Virgin Gorda. Für einen Tagesausflug nimmst du das Schiff um 7 Uhr und fährst um 17 Uhr zurück. Plätze vorher reservieren und auf der Insel gleich einen Jeep oder Roller dazu.",
      when: "einige Tage vorher", lead: 5,
      url: "https://www.bvitourism.com/ferry-schedules", ul: "Fährpläne ansehen",
      src: [Q.feA, Q.feB, Q.wvR]},
    {k: "wagen", i: "car", n: "Mietwagen reservieren", m: [12, 1, 2, 3, 4],
      x: "Die Flotten sind klein, in der Hochsaison sind Wagen schnell weg. Je nach Größe zahlst du etwa 45 bis 125 Dollar am Tag. Nimm einen mit Allrad, die Straßen sind sehr steil.",
      when: "mehrere Wochen vorher", lead: 30,
      url: "https://www.vislandguide.com/car-rentals/tortola", ul: "Anbieter vergleichen",
      warn: "Wikivoyage nennt ältere, niedrigere Preise von 38 bis 85 Dollar.",
      src: [Q.car, Q.wvR]},
    {k: "tisch", i: "fork", n: "Abendessen reservieren", tip: true,
      x: "Gute Lokale wie das Sugar Mill Restaurant oder Brandywine Estate haben wenige Tische. Ruf ein paar Tage vorher an.",
      when: "einige Tage vorher", lead: 5},
    {k: "schiff", i: "cal", n: "Schiffsplan prüfen",
      x: "Liegen große Kreuzfahrtschiffe im Hafen, sind The Baths, Cane Garden Bay und die Taxis voll. Schau in den Plan und leg Strandtage auf ruhige Tage. In dieser Saison sind Sonntag und Montag am vollsten, freitags ist am wenigsten los.",
      when: "wenn du die Tage planst", lead: 7,
      url: "https://www.cruisemapper.com/ports/tortola-island-bvi-port-35", ul: "Schiffsplan ansehen",
      src: [Q.crA, Q.crB]}
  ],

  stay: [
    {k: "rt", n: "Road Town", area: "cay", fit: "Kurzer Aufenthalt, Inselhüpfen mit der Fähre",
      pro: ["Fährterminal, Restaurants und Läden zu Fuß", "Günstiger als die Strandhotels", "Guter Ausgangspunkt für Ausflüge in alle Richtungen"],
      con: ["Kein Strand in der Stadt", "An Tagen mit Kreuzfahrtschiffen voll und laut"],
      src: [Q.stA, Q.stB]},
    {k: "cgb", n: "Cane Garden Bay", far: "ca. 20 Min. mit dem Taxi", fit: "Strandurlaub mit Bars vor der Tür",
      pro: ["Einer der schönsten Strände der Insel", "Strandbars, Livemusik und Lokale zu Fuß"],
      con: ["An Schiffstagen sehr voll", "Die Straße dorthin ist steil"],
      src: [Q.stA, Q.stB]},
    {k: "west", n: "West End, Long Bay und Soper's Hole", far: "ca. 30–35 Min. mit dem Taxi", fit: "Ruhe, schöne Strände, Ausflüge nach Jost Van Dyke",
      pro: ["Ruhige Strände wie Long Bay und Smuggler's Cove", "Fähre nach Jost Van Dyke in der Nähe", "Auswahl vom kleinen Strandhotel bis zum teuren Resort"],
      con: ["Ohne Mietwagen abgelegen", "Weit zum Flughafen"],
      src: [Q.stA, Q.stB]},
    {k: "east", n: "East End und Beef Island", far: "ca. 25–35 Min. mit dem Taxi", fit: "Früher Flug, Ruhe, Strände im Osten",
      pro: ["Flughafen und Trellis Bay ganz nah", "Ruhige Strände wie Josiah's Bay und Lambert Beach"],
      con: ["Wenig Auswahl an Lokalen", "Weit zu den Stränden im Westen"],
      src: [Q.stA, Q.stB]}
  ],
  stayNote: "Unsere Empfehlung: zwei bis drei Nächte Road Town, wenn du viele Inseln sehen willst, sonst Cane Garden Bay für Strand mit Leben oder das West End für Ruhe.",

  sec: [
    {k: "anreise", i: "train", t: "Anreise", items: [
      {h: "Mit dem Flugzeug", x: "Der Flughafen der Inseln (Kürzel EIS) liegt auf Beef Island, das eine Brücke mit Tortola verbindet. Aus Europa gibt es keinen Direktflug. Du steigst um, zum Beispiel in Miami, San Juan, Sint Maarten oder Antigua.", src: [Q.air, Q.wpA]},
      {h: "Über Saint Thomas mit der Fähre", x: "Oft günstiger: Flug nach Saint Thomas auf den Amerikanischen Jungferninseln, dann mit der Fähre von Charlotte Amalie nach Road Town oder West End, etwa 45 bis 60 Minuten. Plane Zeit für Pass- und Zollkontrolle ein und achte auf die letzte Fähre am Nachmittag.", src: [Q.feU, Q.feB]},
      {h: "Vom Flughafen in die Stadt", x: "Mit dem Taxi nach Road Town. Der feste Tarif liegt bei etwa 40 Dollar für eine Person, 25 pro Person zu zweit und 20 ab drei Personen.", src: [Q.tA, Q.tB]}
    ]},
    {k: "vorort", i: "bus", t: "Unterwegs vor Ort", items: [
      {h: "Taxi", x: "Es gibt feste Tarife pro Person, die sinken, wenn mehr Leute mitfahren. Von Road Town nach Cane Garden Bay sind es etwa 35 Dollar allein, 20 pro Person zu zweit und 15 ab drei Personen. Verabrede gleich die Rückfahrt.", src: [Q.tA, Q.tB]},
      {h: "Mietwagen und Linksverkehr", x: "Gefahren wird links, die meisten Autos haben das Lenkrad aber auch links. Die Straßen sind steil und kurvig. In Orten gelten etwa 32, außerhalb 64 Stundenkilometer. Zum deutschen Führerschein kommt meist eine örtliche Erlaubnis für 10 Dollar, die der Vermieter ausstellt.", warn: "Ob die Erlaubnis bei kurzen Aufenthalten nötig ist, beschreiben die Quellen unterschiedlich. Frag den Vermieter.", src: [Q.oe, Q.wv, Q.car]},
      {h: "Fähren", x: "Nach Virgin Gorda fahren täglich viele Boote ab Road Town, rund 30 Minuten, hin und zurück etwa 35 bis 40 Dollar. Nach Jost Van Dyke geht es ab West End, nach Anegada nur an drei Tagen pro Woche. Abends fährt meist nichts mehr.", src: [Q.feA, Q.feB]},
      {h: "Bus", x: "~Einen Linienbus, auf den du dich als Besucher verlassen kannst, haben wir nicht gefunden. Plan mit Taxi, Mietwagen oder zu Fuß."}
    ]},
    {k: "tage", i: "cal", t: "Öffnungszeiten und Feiertage", items: [
      {h: "Läden und Ämter", x: "Geschäfte haben meist Montag bis Freitag 9 bis 17 Uhr und Samstag bis 13 Uhr offen. Museen und Ämter sind am Wochenende oft zu.", src: [Q.frF, Q.wv]},
      {h: "Feiertage 2027", x: "1.1., 8.3., Karfreitag 26.3., Ostermontag 29.3., Pfingstmontag 17.5., 11.6., 5.7., 2. bis 4.8., 18.10., 22.11. sowie 27. und 28.12. Vieles ist dann geschlossen.", warn: "Der 11. Juni, der Geburtstag des Königs, war zuletzt noch nicht endgültig bestätigt.", src: [Q.hoA, Q.hoB]}
    ]},
    {k: "essen", i: "fork", t: "Essen gehen und Trinkgeld", items: [
      {h: "Trinkgeld", x: "Schau zuerst auf die Rechnung. In Restaurants stehen oft schon 15 Prozent Bedienung darauf, in Hotels rund 10 Prozent. Dann gibst du nur noch etwas dazu, wenn es besonders gut war.", src: [Q.frF, Q.oe]}
    ]},
    {k: "geld", i: "coin", t: "Geld", items: [
      {h: "Bezahlen", x: "Es gilt der US-Dollar. Kreditkarten nehmen viele Hotels und Restaurants, für Taxi, Strandbars und kleine Läden brauchst du Bargeld. Heb es in Road Town ab, denn auf den kleinen Inseln gibt es meist keinen Geldautomaten. Mit einer Girokarte klappt es oft nicht.", src: [Q.oe, Q.frF]},
      {h: "Gebühren bei Ein- und Ausreise", x: "Bei der Einreise zahlst du 10 Dollar Umwelt- und Tourismusabgabe. Dazu kommt eine Ausreisesteuer, die bei Flügen meist im Ticket steckt und bei der Fähre am Hafen fällig wird.", warn: "Zur Höhe der Ausreisesteuer sind die Quellen uneinig: neuere nennen 20 Dollar für die Fähre und 50 für den Flug, Frommer's 15 und 20.", src: [Q.vb, Q.gvE, Q.frF]},
      {h: "Preisniveau", x: "~Rechne mit Preisen über dem deutschen Niveau, denn fast alles wird importiert. Günstig isst du an Roti-Ständen und in einfachen Lokalen an der Main Street."}
    ]},
    {k: "technik", i: "plug", t: "Handy und Strom", items: [
      {h: "Handy", x: "Die EU-Regeln für Roaming gelten hier nicht. Prüf vorher deinen Tarif oder kauf eine örtliche SIM-Karte, etwa von Flow oder Digicel. Vorwahl: +1 284.", src: [Q.oe, Q.wv]},
      {h: "Strom", x: "110 Volt und amerikanische Stecker. Du brauchst einen Adapter, und dein Gerät muss 110 Volt vertragen. Ladegeräte für Handy und Laptop können das fast immer.", src: [Q.wv, Q.wko]}
    ]},
    {k: "gesund", i: "drop", t: "Sonne, Mücken, Meer", items: [
      {h: "Mücken", x: "Denguefieber kommt vor. Nimm Mückenschutz, trag am Abend lange Kleidung und sprich vor der Reise mit einem Arzt über Impfungen.", src: [Q.gvH, Q.ca]},
      {h: "Krankenversicherung", x: "Schließ eine Auslandskrankenversicherung mit Rücktransport ab. Schwere Fälle werden nach Puerto Rico oder in die USA geflogen, und das ist teuer.", src: [Q.oe, Q.wv]},
      {h: "Baden", x: "~An den Stränden wacht meist niemand. Im Winter kann an der Nordküste hoher Wellengang aufkommen, dann ist auch The Baths gefährlich oder gesperrt. Frag morgens vor Ort nach."}
    ]},
    {k: "sicher", i: "shield", t: "Einreise und Notfall", items: [
      {h: "Reisepass", x: "Du brauchst einen Reisepass, der Personalausweis reicht nicht. Ein Visum ist für Deutsche bei Urlaub nicht nötig. Halt Rückflugticket und Adresse der Unterkunft bereit.", src: [Q.vb, Q.oe]},
      {h: "Sicherheit", x: "Die Kriminalität ist niedriger als in vielen anderen Teilen der Karibik. Lass trotzdem nichts im Auto oder am Strand liegen. Auf Drogen stehen harte Strafen.", src: [Q.gvS, Q.wv]},
      {h: "Notruf", x: "999 oder 911 für Polizei, Feuerwehr und Rettung. Die Seenotrettung VISAR erreichst du unter 767. Das Krankenhaus ist das Peebles Hospital in Road Town.", src: [Q.gvG, Q.visA, Q.frF]},
      {h: "Hurrikansaison", x: "Von Juni bis November können Hurrikans kommen. Buch dann möglichst stornierbar und verfolge die Warnungen.", src: [Q.gvS, Q.ca]}
    ]}
  ],
  pack: ["Reisepass und Code vom Einreiseformular (ED Card)", "ESTA-Genehmigung bei Reise über die USA oder Saint Thomas", "Kreditkarte und etwas Bargeld in US-Dollar", "Adapter für US-Steckdosen (110 Volt)", "Riffschonende Sonnencreme, Hut und langes Shirt zum Schwimmen", "Mückenschutz", "Badeschuhe für The Baths und felsige Strände", "Eigene Schnorchelmaske, wenn du eine hast", "Mittel gegen Seekrankheit für die Fähre"],

  closed: [
    {m: [9, 10], n: "Viele Hotels und Lokale", x: "In der Hurrikansaison machen viele Betriebe Pause, manche schon ab August."}
  ],
  cal: [
    {from: "2027-03-29", to: "2027-04-04", n: "BVI Spring Regatta in Nanny Cay", x: "Große Segelwoche, Unterkünfte im Süden von Tortola sind früh ausgebucht.", src: [Q.srA, Q.srB]},
    {from: "2027-07-25", to: "2027-08-10", n: "Emancipation Festival", x: "Größtes Fest des Jahres, der große Umzug ist am Montag, 2. August. Vom 2. bis 4. August ist vieles geschlossen. Beginn und Ende sind noch nicht genau bekannt.", est: true, src: [Q.hoA, Q.hoB]}
  ],
  hol: [["01-01","Neujahr"],["2027-03-08","Geburtstag von H. Lavity Stoutt"],["2027-06-11","Geburtstag des Königs"],["2027-07-05","Virgin Islands Day"],["2027-08-02","Emancipation Monday"],["2027-08-03","Emancipation Tuesday"],["2027-08-04","Emancipation Wednesday"],["2027-10-18","Heroes and Foreparents Day"],["2027-11-22","Großer Marsch von 1949"],["12-25","Weihnachten"],["2027-12-27","Weihnachten (Ersatztag)"],["2027-12-28","Boxing Day (Ersatztag)"]],
  holMove: [["karfr","Karfreitag (Alkoholverkauf erst ab 18 Uhr)"], "osterm", "pfingstm"]
};
}
