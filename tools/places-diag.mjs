// Einmalige Prüfung: welche Bars liefert Google an einem Punkt (wenige Abfragen)
const K = process.env.GOOGLE_MAPS_KEY, lat = +process.env.LAT, lon = +process.env.LON, r = +process.env.R || 800;
const MASK = "places.displayName,places.primaryType,places.types,places.rating,places.userRatingCount,places.location";
const show = (name, j) => { console.log(`\n== ${name}: ${(j.places||[]).length}`); for (const p of j.places||[]) console.log(`${p.displayName?.text} | ${p.primaryType} | ${p.rating}(${p.userRatingCount}) | ${(p.types||[]).filter(t=>/bar|pub|night|lounge|restaurant/.test(t)).join(",")}`); if (j.error) console.log(JSON.stringify(j.error)); };
async function nearby(types, rank){ const res = await fetch("https://places.googleapis.com/v1/places:searchNearby", {method:"POST", headers:{"Content-Type":"application/json","X-Goog-Api-Key":K,"X-Goog-FieldMask":MASK},
  body: JSON.stringify({includedTypes:types, maxResultCount:20, rankPreference:rank, languageCode:"de", locationRestriction:{circle:{center:{latitude:lat,longitude:lon}, radius:r}}})}); return res.json(); }
async function text(q){ const res = await fetch("https://places.googleapis.com/v1/places:searchText", {method:"POST", headers:{"Content-Type":"application/json","X-Goog-Api-Key":K,"X-Goog-FieldMask":MASK},
  body: JSON.stringify({textQuery:q, pageSize:20, languageCode:"de", locationRestriction:{rectangle:{low:{latitude:lat-r/111000,longitude:lon-r/111000},high:{latitude:lat+r/111000,longitude:lon+r/111000}}}})}); return res.json(); }
show("nearby bar,wine_bar,pub,night_club POPULARITY", await nearby(["bar","wine_bar","pub","night_club"], "POPULARITY"));
show("nearby + cocktail_bar,lounge_bar,bar_and_grill,sports_bar,brewpub,beer_garden,irish_pub DISTANCE", await nearby(["bar","wine_bar","pub","night_club","cocktail_bar","lounge_bar","bar_and_grill","sports_bar","brewpub","beer_garden","irish_pub"], "DISTANCE"));
show("text 'bar'", await text("bar"));
