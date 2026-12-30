/* ---------- „Zuletzt aktualisiert“ je fertiger Stadt (Wunsch Pez, 2026-12-30) ----------
   Tag, an dem die Inhalte der Stadt zuletzt vollständig recherchiert oder nachgeprüft wurden (JJJJ-MM-TT).
   Nach einer Nachprüfung und bei jeder neuen Stadt hier eintragen; fehlt eine fertige Stadt, bricht build.py ab.
   Reine Technik- oder Gestaltungsänderungen und einzelne Ergänzungen zählen nicht. */
const STAND = {
  gt: "2026-12-06",
  mk: "2026-12-06",
  ro: "2026-12-06",
  mu: "2026-12-06",
  bz: "2026-12-06",
  sb: "2026-12-12",
  ib: "2026-12-13",
  fr: "2026-12-25",
  bx: "2026-12-25",
  rt: "2026-12-30",
};
function standTxt(id){
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(STAND[id] || ""); if (!m) return "";
  return `Zuletzt aktualisiert: ${+m[3]}. ${["Januar","Februar","März","April","Mai","Juni","Juli","August","September","Oktober","November","Dezember"][m[2]-1]} ${m[1]}`;
}
