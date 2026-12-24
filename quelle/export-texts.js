// Exportiert alle Texte für die Audiodateien (alle fertigen Städte) nach web/audio/texts.json
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith('http://localhost:8765/')){const f=path.join(__dirname,'web',new URL(u).pathname.slice(1)||'index.html');return fs.existsSync(f)?r.fulfill({path:f}):r.fulfill({status:404,body:''});};return r.abort();});
await p.goto('http://localhost:8765/');await p.waitForTimeout(300);await p.evaluate(()=>cityLoadAll());
const items=await p.evaluate(()=>{const out=[];PREPARED.map(x=>x.c()).forEach(c=>{const pre=c.id==='gt'?'':c.id+'-';c.pois.forEach(x=>{out.push({key:pre+x.id+'-s',text:shortText(x),h:thash(shortText(x))});
 const secs=parseSections(x.l||''); if(secs) secs.forEach((s,i)=>out.push({key:pre+x.id+'-l'+i,text:s.x,h:thash(s.x)})); else if(x.l) out.push({key:pre+x.id+'-l',text:x.l,h:thash(x.l)});});(c.about||[]).forEach(a=>out.push({key:c.id+'-info-'+a.k,text:a.x,h:thash(a.x)}));(c.areas||[]).forEach(a=>out.push({key:c.id+'-area-'+a.k,text:a.x,h:thash(a.x)}));(window.tripTexts?tripTexts(c):[]).forEach(t=>out.push({key:t.key,text:t.text,h:thash(t.text)}));(c.around?.trips||[]).forEach(t=>{if(t.x)out.push({key:c.id+'-rg-'+t.k+'-s',text:t.x,h:thash(t.x)});if(t.l)out.push({key:c.id+'-rg-'+t.k+'-l',text:t.l,h:thash(t.l)});});});return out;});
fs.mkdirSync(path.join(__dirname,'web','audio'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'web','audio','texts.json'),JSON.stringify(items,null,0));
console.log(items.length,'Texte,',items.reduce((a,x)=>a+x.text.length,0),'Zeichen');await b.close();})();
