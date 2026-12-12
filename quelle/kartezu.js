
/* ---------- Große Karte schließt sich, sobald ein Ort gewählt wird ---------- */
// Wunsch Pez (2026-12-12): Tippt man in einer großen Karte einen Ort an, soll die Ortsseite direkt vorne sein.
{
  const smallMaps = () => document.querySelectorAll(".mapbox.mfull").forEach(box => box.querySelector(":scope > .fsbtn")?.click());
  const baseOD = openDetail; openDetail = function(){ smallMaps(); return baseOD.apply(this, arguments); };
  if (typeof arOpen === "function"){ const b = arOpen; arOpen = function(){ smallMaps(); return b.apply(this, arguments); }; }
  if (typeof rgOpen === "function"){ const b = rgOpen; rgOpen = function(){ smallMaps(); return b.apply(this, arguments); }; }
  if (typeof rgFoodOpen === "function"){ const b = rgFoodOpen; rgFoodOpen = function(){ smallMaps(); return b.apply(this, arguments); }; }
  // Pause-Karte: siehe web-extra.js (Pin in großer Karte schließt sie und springt zum Eintrag)
}
