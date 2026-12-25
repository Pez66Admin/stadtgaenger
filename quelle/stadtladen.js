/* ---------- Städte bei Bedarf nachladen (Audit B4) ----------
   Die Daten von Bozen, Innsbruck, München, Rosenheim und Salzburg stehen nicht mehr in index.html,
   sondern je in c/<id>.js. index.html kennt von ihnen nur, was die Städteseite braucht (CITY.lazy, von build.py erzeugt):
   Name, Mittelpunkt, Suchnamen, Zahl der Orte, Kachel und Skyline. Bis eine Stadt geladen ist, liefert PREPARED[i].c()
   einen Platzhalter mit diesen Angaben (_stub). setCity() mit einem Platzhalter lädt die Stadt und setzt sie dann.
   Beim Start wartet die App auf die zuletzt benutzte Stadt (bei einem geteilten Link auf alle), danach lädt sie die übrigen
   im Hintergrund nach. Der Service Worker speichert c/<id>.js?v=… dauerhaft, so geht danach alles auch offline. */
const CITY = {lazy: {}, obj: {}, wait: {}, booted: false};
function cityStub(id){ const L = CITY.lazy[id]; return L.stub || (L.stub = Object.assign({}, L.meta, {prep: 1, _stub: true, pois: new Array(L.meta.n)})); }
function cityGet(id){ return CITY.obj[id] || cityStub(id); }
function cityDone(id, c){ CITY.obj[id] = c; }
function cityLoad(id){
  if (CITY.obj[id] || !CITY.lazy[id]) return Promise.resolve(CITY.obj[id] || null);
  return CITY.wait[id] || (CITY.wait[id] = new Promise((res, rej) => {
    const s = document.createElement("script"); s.src = CITY.lazy[id].src; s.async = true;
    s.onload = () => CITY.obj[id] ? res(CITY.obj[id]) : (delete CITY.wait[id], rej(new Error("leer")));
    s.onerror = () => { delete CITY.wait[id]; s.remove(); rej(new Error("netz")); };
    document.head.appendChild(s); }));
}
const cityLoadAll = () => Promise.all(Object.keys(CITY.lazy).map(id => cityLoad(id).catch(() => null)));
// Start: erst die gebrauchte Stadt laden, dann boot(); danach die übrigen leise im Hintergrund
function cityReady(fn){
  let last = "gt"; try { last = store.get("lastCity", "gt"); } catch(e){}
  const need = /^#(?!wa-)./.test(location.hash) ? cityLoadAll() : CITY.lazy[last] ? cityLoad(last).catch(() => null) : Promise.resolve();
  need.then(() => { fn(); setTimeout(cityLoadAll, 2000); });
}
{ const base = setCity;
  setCity = function(city, ...rest){
    if (city && city._stub){
      const self = this; CITY.pending = city.id; toast(`Lade ${city.name} …`);
      cityLoad(city.id).then(c => { CITY.pending = null; setCity.call(self, c, ...rest); $("#toast").hidden = true;
          const a = CITY.afterShow; CITY.afterShow = null; if (a) show(...a); })
        .catch(() => { CITY.pending = null; CITY.afterShow = null; toast(`${city.name} konnte nicht geladen werden. Prüfe die Internetverbindung.`); if (!CITY.booted) base.call(self, GT, ...rest); });
      return;
    }
    CITY.booted = true; return base.call(this, city, ...rest);
  }; }
// Während eine Stadt lädt, bleibt die aktuelle Ansicht stehen; der Wechsel (z. B. zur Startseite der Stadt) folgt danach
{ const base = show;
  show = function(...a){ if (CITY.pending){ CITY.afterShow = a; return; } return base.apply(this, a); }; }
