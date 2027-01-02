import json, os, re
src = open('stadtgaenger.html').read()
out = 'web'
os.makedirs(out, exist_ok=True)
import glob

# Audit B18: Jede Textersetzung muss ihre Stelle finden, sonst bricht der Build ab (statt still eine Funktion zu verlieren).
def rep(text, old, new, count=1):
    assert old in text, f'build.py: Textstelle nicht gefunden: {old[:80]!r}'
    return text.replace(old, new, count)

# Zusatzmodule in Ladereihenfolge (Audit B18: Liste statt langer Verkettung). Spätere Module bauen auf früheren auf.
MODULES = [
    'stand.js', 'lokaloffen.js', 'web-extra.js', 'guides.js', 'owntips.js', 'gift.js', 'filter.js', 'tourfilter.js', 'oepnv.js', 'viertel.js',
    'kartenlagen.js', 'umgebung.js', 'wetter.js', 'ohnekarte.js', 'pflicht.js', 'stopptab.js', 'tourstart.js', 'kartezu.js',
    'erklaervideo.js', 'entwickler.js', 'reiseplan.js', 'offline.js', 'iosfix.js', 'oeffnungszeiten.js', 'amweg.js',
    'startziel.js', 'listekarte.js', 'player.js', 'hinweise.js', 'feinschliff.js', 'android.js', 'tastatur.js', 'stadtladen.js',
]
# Stadtdaten, die vor allen Funktionen stehen müssen (Startstadt und Rückfallstadt, Audit B19)
EARLY_CITIES = ['cities/gt-0-daten.js', 'cities/mk-0-daten.js']
# Alle übrigen Städte (cities/<id>-*.js oder <id>_*.js): Kleine Dateien (Malaysia-Infos, Reise-Infos von George Town
# und Malakka) bleiben in index.html. Städte mit eigenem PREPARED.push werden ab Audit B4 nachgeladen (c/<id>.js).
CITY_FILES = [f for f in sorted(glob.glob('cities/*.js')) if f not in EARLY_CITIES]
cid = lambda f: re.match(r'([a-z0-9]+)', os.path.basename(f)).group(1)
LAZY = sorted({cid(f) for f in CITY_FILES if 'PREPARED.push' in open(f).read()})
CITIES = [f for f in CITY_FILES if cid(f) not in LAZY]
for f in MODULES + EARLY_CITIES: assert os.path.exists(f), f'build.py: Datei fehlt: {f}'
unlisted = sorted(set(glob.glob('*.js')) - set(MODULES) - {'sw.js', 'export-texts.js', 'tw12.js', 'desktopmodus.js'})
assert not unlisted, f'build.py: JS-Dateien ohne Eintrag in MODULES: {unlisted}'
read = lambda f: open(f).read()
# Jede fertige Stadt braucht ein Datum „Zuletzt aktualisiert“
stand = dict(re.findall(r'^  ([a-z0-9]+): "(\d{4}-\d\d-\d\d)"', read('stand.js'), re.M))
nostand = sorted((set(LAZY) | {cid(f) for f in EARLY_CITIES}) - set(stand))
assert not nostand, f'build.py: Datum in stand.js fehlt für: {nostand}'

# Nachgeladene Städte (Audit B4): je eine Datei c/<id>.js, in index.html nur ein Platzhalter mit den Angaben für die Städteseite
import subprocess, hashlib, shutil
lazy_files = {c: [f for f in CITY_FILES if cid(f) == c] for c in LAZY}
META = json.loads(subprocess.run(['node', 'staedte-meta.cjs'] + [f'{c}:{",".join(fs)}' for c, fs in lazy_files.items()],
                                 check=True, capture_output=True, text=True).stdout)
shutil.rmtree(f'{out}/c', ignore_errors=True); os.makedirs(f'{out}/c')
stubs = []
for c, fs in lazy_files.items():
    var = re.search(r'PREPARED\.push\(\{[^\n]*?c: \(\) => ([A-Z][A-Z0-9_]*)', ''.join(read(f) for f in fs)).group(1)
    js = ('/* Stadtgänger: Stadtdaten ' + META[c]['meta']['name'] + ', aus quelle/' + ', quelle/'.join(fs) + ' (build.py, Audit B4) */\n'
          '(function(){ const PREPARED = {push(){}};\n' + '\n'.join(read(f) for f in fs) +
          f'\n;cityDone({json.dumps(c)}, {var});\n}})();\n')
    open(f'{out}/c/{c}.js', 'w').write(js)
    h = hashlib.sha1(js.encode()).hexdigest()[:10]; m = META[c]; j = lambda x: json.dumps(x, ensure_ascii=False)
    stubs.append(f'CITY.lazy[{j(c)}] = {{src: "c/{c}.js?v={h}", meta: {j(m["meta"])}}};' +
                 (f'\nSKY[{j(c)}] = {j(m["sky"])};' if m['sky'] else '') +
                 f'\nPREPARED.push({{wp: {j(m["tile"]["wp"])}, c: () => cityGet({j(c)}), img: {j(m["tile"]["img"])}, tag: {j(m["tile"]["tag"])}, info: () => {j(m["tile"]["info"])}}});')
extra = '\n'.join(read(f) for f in MODULES) + ''.join('\n' + read(f) for f in CITIES) + '\n/* ---------- Nachgeladene Städte (build.py, Audit B4) ---------- */\n' + '\n'.join(stubs)
early = '\n'.join(read(f) for f in EARLY_CITIES)

# Kopf aus dem Artifact entfernen (title/meta), Rest behalten
body = src
for line in ['<title>Stadtgänger</title>\n', '<meta name="claude:viewport-fit-sides" content="cover">\n', '<meta name="apple-mobile-web-app-capable" content="yes">\n']:
    body = rep(body, line, '')
body = rep(body, 'const APP_URL = "https://claude.ai/artifact/NJBdytZNFftu5eEuRf7Ai5";', 'const APP_URL = location.origin + location.pathname;')
body = rep(body, '/* ---------- Stadtdaten George Town und Malakka: quelle/cities/gt-0-daten.js und mk-0-daten.js, build.py setzt sie hier ein ---------- */', early)
body = rep(body, '/* ---------- Boot ---------- */', extra + '\n/* ---------- Boot ---------- */')
body = rep(body, 'if (location.hash.startsWith("#tour-") || location.hash.startsWith("#start-")) loadFromHash();\n})();',
                 'if (/^#(tour|start|tw)-/.test(location.hash)) loadFromHash();\n});')
# Start erst, wenn die gebrauchte Stadt geladen ist (stadtladen.js)
body = rep(body, '(function boot(){', 'cityReady(function boot(){')
css = '''<style>
.pin{display:flex;align-items:center;justify-content:center;width:100%;height:100%;border-radius:50%;border:2px solid #fff;box-shadow:0 1px 4px rgba(0,0,0,.35);box-sizing:border-box;color:#fff;font:700 13px/1 Inter,system-ui,sans-serif}
.pin.big{border-width:3px}
.leaflet-tooltip.pinlabel{background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:8px;padding:2px 7px;font:600 11.5px Inter,system-ui,sans-serif;box-shadow:0 1px 4px rgba(0,0,0,.18)}
.leaflet-tooltip.pinlabel:before{display:none}
.leaflet-container{font-family:Inter,system-ui,sans-serif;background:var(--surface2)}
.mapbox{isolation:isolate;z-index:0}
body.sheet-open main .mapbox, body.sheet-open #v-tour .mapbox, body.sheet-open #v-map .mapbox{visibility:hidden}
.mapbox .leaflet-container{position:absolute;inset:0}
.me{position:relative;width:44px;height:44px}
.me .dot{position:absolute;left:13px;top:13px;width:18px;height:18px;border-radius:50%;background:#1a73e8;border:3px solid #fff;box-shadow:0 0 0 1px rgba(0,0,0,.15),0 1px 4px rgba(0,0,0,.35);box-sizing:border-box}
.me .cone{position:absolute;inset:0;transform-origin:50% 50%}
.me .cone:before{content:"";position:absolute;left:12px;top:-4px;width:0;height:0;border-left:10px solid transparent;border-right:10px solid transparent;border-bottom:26px solid rgba(26,115,232,.35)}
.livebtn{width:36px;height:36px;border-radius:10px;border:2px solid rgba(0,0,0,.2);background:#fff;color:#555;display:flex;align-items:center;justify-content:center;padding:0;cursor:pointer}
.livebtn.on{color:#1a73e8}
.livebar{position:absolute;left:8px;right:8px;bottom:22px;z-index:1000;display:flex;align-items:center;gap:10px;justify-content:space-between;background:var(--surface);color:var(--ink);border:1px solid var(--line);border-radius:12px;padding:8px 10px;box-shadow:0 2px 10px rgba(0,0,0,.2);font-size:.9rem;line-height:1.25}
.livebar small{color:var(--muted)}
.livebar .lbx{border:0;background:none;color:var(--muted);font-size:1rem;padding:4px 2px 4px 6px;cursor:pointer;line-height:1}
.banner{background-size:cover;background-position:center}
.banner .credit{position:absolute;right:8px;bottom:6px;font-size:.68rem;color:#fff;background:rgba(0,0,0,.45);padding:1px 7px;border-radius:6px;text-decoration:none;z-index:2}
</style>'''
# Freundes-Codes aus ../friends/*.json (für Manifest je persönlichem Link)
FCODES = sorted(os.path.basename(f)[:-5] for f in glob.glob('../friends/*.json'))
head = '''<!doctype html>
<html lang="de">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover">
<title>Stadtgänger</title>
<meta name="description" content="Dein Stadtführer: Sehenswürdigkeiten, Touren nach Zeit, Fußrouten und Führungen zum Anhören.">
<meta http-equiv="Cache-Control" content="no-cache">
<meta name="theme-color" content="#0E6B66">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-title" content="Stadtgänger">
<meta name="apple-mobile-web-app-status-bar-style" content="default">
<script>(function(){var FRIENDS=''' + json.dumps(FCODES) + ''';var f="";try{f=(new URLSearchParams(location.search).get("f")||"").toLowerCase()}catch(e){}
window.SG_FRIENDS=FRIENDS;
/* Privater Link mit WhatsApp-Nummer (#wa-<Nummer>, 2026-12-25): iPhone und iPad übernehmen den Zusatz nur ohne Manifest auf den Home-Bildschirm (dann gilt die aktuelle Adresse). */
var ok=FRIENDS.indexOf(f)>=0,wa=/^#wa-[1-9][0-9]{7,14}$/.test(location.hash),ios=/iPhone|iPad|iPod/.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1);
window.SG_WA=ok&&wa&&ios?location.hash:"";if(!window.SG_WA)document.write('<link rel="manifest" href="'+(ok?"friends/"+f+".webmanifest":"manifest.webmanifest")+'">');})();</script>
<link rel="apple-touch-icon" href="icon-180.png">
<link rel="icon" href="icon-192.png">
<script>
''' + read('desktopmodus.js') + '''</script>
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js"></script>
<script>window.LEAF = window.L;</script>
<style>:root{color-scheme:light dark}html,body{margin:0}body{background:var(--bg);font:15px Inter,system-ui,sans-serif}img{max-width:100%}[hidden]{display:none!important}</style>
''' + css + '''
</head>
<body>
'''
# Versionsprüfung (2026-12-12): GitHub Pages lässt Browser die Seite bis zu 10 Min. zwischenspeichern.
# version.json wird immer frisch geholt (no-store). Beim Start lädt eine veraltete Seite sofort neu (mit ?v=<Version>),
# kommt die App später wieder in den Vordergrund, erscheint ein Knopf „Neue Version – neu laden“.
import hashlib
BUILD = hashlib.sha1((head + body).encode()).hexdigest()[:10]
json.dump({"v": BUILD}, open(f'{out}/version.json','w'))
vcheck = """<script>(function(){var B="%s";
function chk(cb){fetch("version.json?t="+Date.now(),{cache:"no-store"}).then(function(r){return r.ok?r.json():null}).then(function(j){if(j&&j.v&&j.v!==B)cb(j.v)}).catch(function(){})}
function go(v){try{var u=new URL(location.href);u.searchParams.set("v",v);location.replace(u.toString())}catch(e){location.reload()}}
chk(function(v){var k="vtry-"+v;try{if(sessionStorage.getItem(k))return;sessionStorage.setItem(k,"1")}catch(e){}go(v)});
var last=Date.now();document.addEventListener("visibilitychange",function(){if(document.hidden||Date.now()-last<60000)return;last=Date.now();
chk(function(v){if(document.getElementById("vnew"))return;var d=document.createElement("button");d.id="vnew";d.type="button";d.textContent="Neue Version \u2013 neu laden";
d.style.cssText="position:fixed;left:50%%;transform:translateX(-50%%);top:calc(10px + env(safe-area-inset-top,0px));z-index:99;border:0;border-radius:999px;padding:9px 16px;background:#0E6B66;color:#fff;font:600 14px Inter,system-ui,sans-serif;box-shadow:0 2px 10px rgba(0,0,0,.25)";
d.onclick=function(){go(v)};document.body.appendChild(d)})})})();</script>
""" % BUILD
head = rep(head, '</head>', vcheck + '</head>')
open(f'{out}/index.html','w').write(head + body + '\n</body>\n</html>\n')
# Service Worker für Offline-Betrieb (Audit B2/B4): liegt neben index.html
import shutil; shutil.copy('sw.js', f'{out}/sw.js')
json.dump({"name":"Stadtgänger","short_name":"Stadtgänger","lang":"de","start_url":"./","scope":"./","display":"standalone",
 "background_color":"#F2F5F1","theme_color":"#0E6B66",
 "icons":[{"src":"icon-192.png","sizes":"192x192","type":"image/png"},{"src":"icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]},
 open(f'{out}/manifest.webmanifest','w'), ensure_ascii=False, indent=1)
# Persönliche Links (?f=code) als Home-App (2026-12-14): eigenes statisches Manifest je Freund mit start_url ?f=code.
# iOS liest beim „Zum Home-Bildschirm“ das Manifest aus dem HTML-Kopf, ein per JS getauschtes (Blob-)Manifest wurde ignoriert.
os.makedirs(f'{out}/friends', exist_ok=True)
for code in FCODES:
    json.dump({"name":"Stadtgänger","short_name":"Stadtgänger","lang":"de","id":"./?f="+code,"start_url":"../?f="+code,"scope":"../","display":"standalone",
     "background_color":"#F2F5F1","theme_color":"#0E6B66",
     "icons":[{"src":"../icon-192.png","sizes":"192x192","type":"image/png"},{"src":"../icon-512.png","sizes":"512x512","type":"image/png","purpose":"any maskable"}]},
     open(f'{out}/friends/{code}.webmanifest','w'), ensure_ascii=False, indent=1)
from PIL import Image, ImageDraw
def icon(n):
    S=n*4; im=Image.new('RGB',(S,S),'#0E6B66'); d=ImageDraw.Draw(im)
    # Pin
    cx,cy,r=S/2,S*0.42,S*0.22
    d.ellipse([cx-r,cy-r,cx+r,cy+r],fill='#D99A12')
    d.polygon([(cx-r*0.82,cy+r*0.55),(cx+r*0.82,cy+r*0.55),(cx,cy+r*2.0)],fill='#D99A12')
    d.ellipse([cx-r*0.42,cy-r*0.42,cx+r*0.42,cy+r*0.42],fill='#0E6B66')
    # Weg
    d.line([(S*0.18,S*0.86),(S*0.4,S*0.78),(S*0.6,S*0.84),(S*0.82,S*0.76)],fill='#F2F5F1',width=int(S*0.03),joint='curve')
    return im.resize((n,n),Image.LANCZOS)
for n in (180,192,512): icon(n).save(f'{out}/icon-{n}.png')
open(f'{out}/README.md','w').write('# Stadtgänger\n\nPersönlicher Stadtführer als Web-App: Sehenswürdigkeiten finden, Tour nach verfügbarer Zeit planen, zu Fuß (oder mit Bus und Grab) navigieren und Führungen auf Deutsch anhören.\n\nKarte: © OpenStreetMap-Mitwirkende. Fotos und Texte: Wikipedia (CC BY-SA).\n')
print('built', len(head+body))
