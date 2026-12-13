#!/usr/bin/env python3
"""Erklärvideo Stadtgänger: setzt die Bildschirmfotos aus record.js zu einem
Hochkant-Video (1080x1920, ~55 s) mit deutschen Einblendungen zusammen.
Aufruf: python3 render.py <shots-ordner> <ausgabe.mp4> [stimmen-ordner]
Mit Stimmen-Ordner (NN.mp3 je Szene) richtet sich die Szenenlänge nach der Sprechlänge."""
import glob, json, math, os, subprocess, sys
from PIL import Image, ImageDraw, ImageFilter, ImageFont

SHOTS, OUT = sys.argv[1], sys.argv[2]
VOICE = sys.argv[3] if len(sys.argv) > 3 else None
W, H, FPS = 1080, 1920, 30
STIL = os.environ.get('STIL', '')  # 'werbung' = schwungvoller Werbestil
PW, PH = 720, 1226            # Bildschirm im Handy
PX, PY = (W - PW) // 2, 590   # Lage des Bildschirms
FD = '/usr/share/fonts/opentype/inter/'
F = lambda s, w='Regular': ImageFont.truetype(FD + f'Inter-{w}.otf', s)
TEAL = (94, 234, 212); WHITE = (255, 255, 255); SOFT = (190, 208, 222)

meta = json.load(open(os.path.join(SHOTS, 'meta.json')))
files = {}
for f in glob.glob(os.path.join(SHOTS, '*.png')):
    b = os.path.basename(f)[3:-4]
    files[b] = f
def key(name):
    return next(k for k in meta if k[3:] == name)

_cache = {}
def screen(name, full=False):
    k = (name, full)
    if k not in _cache:
        im = Image.open(files[name + ('-full' if full else '')]).convert('RGB')
        im = im.resize((PW, round(im.height * PW / im.width)), Image.LANCZOS)
        _cache[k] = im
    return _cache[k]
def tap_of(name):
    t = meta[key(name)].get('tap')
    return None if not t else (t[0] * PW / 390, t[1] * PW / 390)

# ---- Szenen: (Überschrift, Text, [Teilbilder]) ; Teilbild = (name, dauer, art)
S = [
 ("So geht Stadtgänger", "Dein Stadtführer zum Anhören, in einer Minute erklärt.", [("start", 3.2, 'still')]),
 ("1 · Stadt wählen", "Fertige Städte haben eigene Führungen. Jede andere Stadt findest du über die Suche.", [("staedte", 4.2, 'tap')]),
 ("2 · Die Stadt-Seite", "Wetter, Termine heute, Geheimtipp des Tages und der Knopf „Tour planen“.", [("stadt", 5.4, 'pan')]),
 ("3 · Über die Stadt und Stadtteile", "Hintergründe zum Lesen und Anhören. Tippe auf ein Viertel für Infos und die besten Orte.", [("ueber", 1.8, 'still'), ("stadtteile", 1.7, 'tap'), ("viertel-blatt", 1.9, 'still')]),
 ("4 · Entdecken", "Alle Orte auf Karte und Liste. Mit dem Zahnrad filterst du nach Art, Viertel, Essen oder ÖPNV.", [("entdecken", 2.4, 'tap'), ("filter", 2.6, 'still')]),
 ("5 · Jeder Ort", "Kurzinfo lesen oder die Führung mit natürlicher Stimme anhören. Mit ♡ merkst du dir Orte.", [("entdecken2", 1.6, 'tap'), ("ort", 2.0, 'tap'), ("ort-player", 2.2, 'still')]),
 ("6 · Tour planen", "Zeit und Startpunkt wählen. Die App plant eine schöne Route zu Fuß.", [("tour-planen", 2.4, 'tap'), ("tour-ergebnis", 2.8, 'still')]),
 ("7 · Unterwegs", "„Tour starten“ öffnet den Stopp-Tab. Google Maps führt dich zum nächsten Ort.", [("tour-starten", 2.0, 'tap'), ("stopp", 3.0, 'still')]),
 ("8 · Pause machen", "Lokale in deiner Nähe mit Bewertungen, dazu Tipps aus Restaurantführern wie Michelin.", [("pause-knopf", 1.5, 'tap'), ("pause", 1.8, 'tap'), ("pause-fuehrer", 2.0, 'still')]),
 ("9 · Umgebung", "Ausflüge bis etwa 1,5 Stunden Anfahrt, mit Bus und Bahn oder Auto.", [("umgebung", 1.8, 'still'), ("umgebung-liste", 1.5, 'tap'), ("ausflug", 2.0, 'still')]),
 ("10 · Teilen", "Schick deine Tour per Link. Freunde öffnen sie ohne Konto.", [("tour-teilen-knopf", 1.7, 'tap'), ("tour-teilen", 2.3, 'still')]),
 ("Tipp zum Schluss", "Im Browser über „Teilen“ → „Zum Home-Bildschirm“: Dann startet Stadtgänger wie eine App. Viel Spaß beim Entdecken!", [("start", 3.6, 'outro')]),
]

if os.environ.get('SZENEN'):
    S = [(a, b, [tuple(x) for x in c]) for a, b, c, *_ in json.load(open(os.environ['SZENEN']))]

if os.environ.get('DEHNEN'):
    k = float(os.environ['DEHNEN']); S = [(a, b, [(n, d * k, x) for n, d, x in c]) for a, b, c in S]

def wrap(d, text, font, maxw):
    out, line = [], ''
    for w in text.split():
        t = (line + ' ' + w).strip()
        if d.textlength(t, font=font) <= maxw: line = t
        else: out.append(line); line = w
    out.append(line); return out

# Hintergrund mit Linien-Skyline
def make_bg():
    bg = Image.new('RGB', (W, H))
    d = ImageDraw.Draw(bg)
    for y in range(H):
        a = y / H
        if STIL == 'werbung':
            c0, c1, c2 = (6, 40, 52), (14, 107, 102), (233, 185, 73)
            if a < .7: b = a / .7; col = tuple(int(c0[i] + (c1[i] - c0[i]) * b) for i in range(3))
            else: b = (a - .7) / .3; col = tuple(int(c1[i] + (c2[i] - c1[i]) * b * .55) for i in range(3))
            d.line([(0, y), (W, y)], fill=col)
        else:
            d.line([(0, y), (W, y)], fill=(int(8 + 8 * a), int(16 + 26 * a), int(31 + 28 * a)))
    sk = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ds = ImageDraw.Draw(sk)
    pts = [(0, 1830), (60, 1830), (60, 1780), (120, 1780), (120, 1830), (170, 1830), (170, 1740), (200, 1700), (230, 1740),
           (230, 1830), (300, 1830), (300, 1760), (360, 1760), (360, 1830), (420, 1830), (420, 1690), (440, 1690), (440, 1650),
           (452, 1650), (452, 1690), (470, 1690), (470, 1830), (560, 1830), (560, 1770), (620, 1730), (680, 1770), (680, 1830),
           (740, 1830), (740, 1720), (800, 1720), (800, 1830), (860, 1830), (860, 1760), (930, 1760), (930, 1830), (1000, 1830),
           (1000, 1780), (1080, 1780)]
    for i in range(len(pts) - 1):
        a = i / len(pts)
        col = (int(120 + 30 * a), int(140 + 90 * a), int(255 - 60 * a), 110)
        ds.line([pts[i], pts[i + 1]], fill=col, width=4)
    for k in range(4):
        ds.line([(0, 1860 + k * 16), (W, 1860 + k * 16)], fill=(80, 160, 200, 50 - k * 10), width=2)
    bg.paste(sk, (0, 0), sk)
    return bg
BG = make_bg()

# Handy-Rahmen und Maske
R = 64
mask = Image.new('L', (PW, PH), 0); ImageDraw.Draw(mask).rounded_rectangle([0, 0, PW - 1, PH - 1], R, fill=255)
frame = Image.new('RGBA', (W, H), (0, 0, 0, 0)); df = ImageDraw.Draw(frame)
df.rounded_rectangle([PX - 18, PY - 18, PX + PW + 18, PY + PH + 18], R + 18, fill=(22, 30, 42, 255), outline=(70, 90, 110, 255), width=3)
shadow = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(shadow).rounded_rectangle([PX - 10, PY + 10, PX + PW + 30, PY + PH + 50], R + 18, fill=(0, 0, 0, 150))
shadow = shadow.filter(ImageFilter.GaussianBlur(30))
BASE = BG.copy().convert('RGBA'); BASE.alpha_composite(shadow); BASE.alpha_composite(frame); BASE = BASE.convert('RGB')

ICON = None
def card_layer(title, text):
    global ICON
    L = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..', '..')
    ic = Image.open(os.path.join(root, 'icon-512.png')).convert('RGBA').resize((300, 300), Image.LANCZOS)
    m = Image.new('L', (300, 300), 0); ImageDraw.Draw(m).rounded_rectangle([0, 0, 299, 299], 66, fill=255)
    L.paste(ic, ((W - 300) // 2, 560), m)
    ft = F(104 if len(title) < 14 else 84, 'Bold'); y = 940
    for ln in wrap(d, title, ft, W - 120):
        d.text(((W - d.textlength(ln, font=ft)) / 2, y), ln, font=ft, fill=WHITE); y += int(ft.size * 1.15)
    d.rounded_rectangle([W / 2 - 70, y + 20, W / 2 + 70, y + 30], 5, fill=TEAL); y += 70
    fx = F(50, 'Medium')
    for ln in wrap(d, text, fx, W - 160):
        d.text(((W - d.textlength(ln, font=fx)) / 2, y), ln, font=fx, fill=(235, 245, 240)); y += 64
    return L

def caption_layer(title, text, idx):
    L = Image.new('RGBA', (W, 560), (0, 0, 0, 0)); d = ImageDraw.Draw(L)
    if STIL == 'werbung':
        ft, fx = F(78 if len(title) < 22 else 66, 'ExtraBold'), F(40, 'Medium')
        y = 120
        for ln in wrap(d, title, ft, W - 140):
            d.text((70, y), ln, font=ft, fill=WHITE); y += int(ft.size * 1.12)
        d.rounded_rectangle([70, y + 12, 190, y + 22], 5, fill=TEAL); y += 50
        for ln in wrap(d, text, fx, W - 140):
            d.text((70, y), ln, font=fx, fill=(222, 236, 240)); y += 52
        return L
    ft, fx = F(64 if len(S) > 12 else 68, 'Bold'), F(38 if len(text) > 95 else 40)
    y = 150
    for ln in wrap(d, title, ft, W - 140):
        d.text((70, y), ln, font=ft, fill=WHITE); y += 82
    y += 14
    for ln in wrap(d, text, fx, W - 140):
        d.text((70, y), ln, font=fx, fill=SOFT); y += 50
    return L

def progress(d, idx, frac):
    n = len(S); gap = 10; seg = (W - 140 - gap * (n - 1)) / n
    for i in range(n):
        x0 = 70 + i * (seg + gap)
        d.rounded_rectangle([x0, 80, x0 + seg, 88], 4, fill=(60, 80, 100))
        f = 1 if i < idx else (frac if i == idx else 0)
        if f > 0: d.rounded_rectangle([x0, 80, x0 + seg * f, 88], 4, fill=TEAL)
    d.text((70, 100), "STADTGÄNGER", font=F(26, 'SemiBold'), fill=TEAL)

ease = lambda x: 0.5 - 0.5 * math.cos(math.pi * max(0, min(1, x)))

def screen_at(scene, t):
    parts = scene[2]; acc = 0
    for i, (name, dur, art) in enumerate(parts):
        if t < acc + dur or i == len(parts) - 1:
            lt = t - acc
            if art == 'pan':
                im = screen(name, True)
                maxoff = min(im.height - PH, 1500)
                off = int(maxoff * ease((lt - 0.6) / (dur - 1.4)))
                img = im.crop((0, off, PW, off + PH))
            else:
                im = screen(name); img = im.crop((0, 0, PW, PH)) if im.height >= PH else im
            img = img.copy()
            # Überblendung zum nächsten Teilbild
            if i < len(parts) - 1 and lt > dur - 0.25:
                nx = parts[i + 1]; ni = screen(nx[0], nx[2] == 'pan').crop((0, 0, PW, PH))
                img = Image.blend(img, ni, (lt - (dur - 0.25)) / 0.25)
            # Tipp-Punkt
            if art == 'tap':
                tp = tap_of(name)
                if tp:
                    st = dur - 1.0
                    if lt > st - 0.15:
                        k = (lt - st) / 0.75
                        o = Image.new('RGBA', (PW, PH), (0, 0, 0, 0)); d = ImageDraw.Draw(o)
                        r0 = 34
                        al = int(220 * (1 - max(0, k - 0.6) / 0.4)) if k < 1 else 0
                        if al > 0:
                            d.ellipse([tp[0] - r0, tp[1] - r0, tp[0] + r0, tp[1] + r0], fill=(255, 255, 255, int(al * .55)), outline=(20, 120, 110, al), width=5)
                            rr = r0 + 50 * max(0, min(1, k))
                            d.ellipse([tp[0] - rr, tp[1] - rr, tp[0] + rr, tp[1] + rr], outline=(20, 150, 130, int(al * (1 - min(1, k)))), width=5)
                        img = Image.alpha_composite(img.convert('RGBA'), o).convert('RGB')
            return img
        acc += dur

def dur_of(f):
    return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))

LEAD = 0.25
TEMPO = 1.04  # Stimme minimal schneller, damit das Video bei etwa 1 Minute bleibt  # Sprechbeginn nach Szenenanfang
def fit_voice():
    """Szenen auf Sprechlänge bringen, Tonspur bauen."""
    starts, t = [], 0.0
    for i, sc in enumerate(S):
        v = dur_of(os.path.join(VOICE, f'{i:02d}.mp3')) / TEMPO
        vis = sum(p[1] for p in sc[2])
        want = max(v + LEAD + 0.35, 0.6 * vis, 2.6)
        k = want / vis
        S[i] = (sc[0], sc[1], [(n, d * k, a) for n, d, a in sc[2]])
        starts.append(t); t += want
    ins, flt = [], []
    for i, st in enumerate(starts):
        ins += ['-i', os.path.join(VOICE, f'{i:02d}.mp3')]
        ms = int((st + LEAD) * 1000); flt.append(f'[{i}:a]atempo={TEMPO},adelay={ms}|{ms}[a{i}]')
    mix = ';'.join(flt) + ';' + ''.join(f'[a{i}]' for i in range(len(S))) + f'amix=inputs={len(S)}:normalize=0,apad,atrim=0:{t:.2f}[out]'
    out = '/tmp/erklaervideo-ton.m4a'
    subprocess.check_call(['ffmpeg', '-y', '-loglevel', 'error', *ins, '-filter_complex', mix, '-map', '[out]', '-ac', '2', '-c:a', 'aac', '-b:a', '160k', out])
    return out

def main():
    AUDIO = fit_voice() if VOICE else None
    durs = [sum(p[1] for p in s[2]) for s in S]
    total = sum(durs)
    caps = [card_layer(s[0], s[1]) if s[2][0][2] == 'card' else caption_layer(s[0], s[1], i) for i, s in enumerate(S)]
    cmd = ['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', f'{W}x{H}', '-r', str(FPS), '-i', '-']
    if AUDIO: cmd += ['-i', AUDIO, '-c:a', 'copy', '-shortest']
    cmd += ['-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '20', '-preset', 'medium', '-movflags', '+faststart', OUT]
    ff = subprocess.Popen(cmd, stdin=subprocess.PIPE)
    nfr = int(total * FPS); start = 0; si = 0
    for fi in range(nfr):
        t = fi / FPS
        while si < len(S) - 1 and t >= start + durs[si]: start += durs[si]; si += 1
        lt = t - start; sc = S[si]
        cap = caps[si]
        if sc[2][0][2] == 'card':
            fr = BG.copy()
            a = min(1, lt / 0.5); e = ease(a)
            c2 = cap.copy() if a < 1 else cap
            if a < 1: c2.putalpha(cap.getchannel('A').point(lambda v: int(v * a)))
            fr.paste(c2, (0, int(60 * (1 - e))), c2)
        else:
            fr = BASE.copy() if STIL != 'werbung' else None
            scr = screen_at(sc, lt)
            if STIL == 'werbung':
                # Handy fliegt zu Szenenbeginn von rechts herein
                e = ease(min(1, lt / 0.45)); dx = int((1 - e) * 700)
                fr = BG.copy().convert('RGBA'); sh = Image.new('RGBA', (W, H), (0, 0, 0, 0))
                sh.paste(shadow, (dx, 0)); fr.alpha_composite(sh)
                fm = Image.new('RGBA', (W, H), (0, 0, 0, 0)); fm.paste(frame, (dx, 0)); fr.alpha_composite(fm)
                fr = fr.convert('RGB'); fr.paste(scr, (PX + dx, PY), mask)
            else:
                fr.paste(scr, (PX, PY), mask)
            a = min(1, lt / 0.35)
            if a < 1:
                cap = cap.copy(); cap.putalpha(cap.getchannel('A').point(lambda v: int(v * a)))
            if STIL == 'werbung':
                fr.paste(cap, (int(-60 * (1 - ease(a))), 0), cap)
            else:
                fr.paste(cap, (0, int(20 * (1 - a))), cap)
        d = ImageDraw.Draw(fr)
        if STIL == 'werbung':
            d.text((70, 70), "STADTGÄNGER", font=F(28, 'Bold'), fill=TEAL)
        else:
            progress(d, si, lt / durs[si])
        # Anfang und Ende weich
        if t < 0.4 or t > total - 0.5:
            k = min(t / 0.4, (total - t) / 0.5); fr = Image.blend(Image.new('RGB', (W, H)), fr, max(0, min(1, k)))
        ff.stdin.write(fr.tobytes())
    ff.stdin.close(); ff.wait()
    print(f'fertig: {OUT}, {total:.1f} s')

if __name__ == '__main__':
    main()
