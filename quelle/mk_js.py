import json
exec(open('mk_data.py').read())
pois=[]
for p in P:
    d={k:p[k] for k in ['id','q','n','c','lat','lon','m','r','s'] }
    for k in ['g','sc']:
        if p.get(k): d[k]=1
    d['t']=p.get('t',''); 
    if p.get('open'): d['open']=p['open']
    if p.get('l'): d['l']=p['l'].strip()
    if p.get('wp'): d['wp']=p['wp']
    if p.get('src'): d['src']=p['src']; d['chk']='2026-12'
    pois.append(d)
m=dict(catNames={'tempel':'Tempel, Moscheen & Kirchen','kolonial':'Kolonial & Geschichte','spaziergang':'Ufer & Spaziergänge'}, alias=['Melaka','Malacca','Melaka City'], **MK_META); m['prep']=1; m['pois']=pois
open('mk-data.js','w').write('// Malakka (Melaka), vorbereitet wie George Town\nconst MK = '+json.dumps(m,ensure_ascii=False)+';\n')
print(len(pois))
