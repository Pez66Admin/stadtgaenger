// Exportiert alle Texte für die Audiodateien (George Town) nach web/audio/texts.json
const {chromium}=require('playwright');const fs=require('fs');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage();
await p.route('**/*',r=>{const u=r.request().url();if(u.startsWith('http://localhost:8765/'))return r.fulfill({path:path.join(__dirname,'web','index.html')});return r.abort();});
await p.goto('http://localhost:8765/');await p.waitForTimeout(300);
const items=await p.evaluate(()=>{const out=[];GT.pois.forEach(x=>{out.push({key:x.id+'-s',text:shortText(x),h:thash(shortText(x))});
 const secs=parseSections(x.l||''); if(secs) secs.forEach((s,i)=>out.push({key:x.id+'-l'+i,text:s.x,h:thash(s.x)})); else if(x.l) out.push({key:x.id+'-l',text:x.l,h:thash(x.l)});});return out;});
fs.mkdirSync(path.join(__dirname,'web','audio'),{recursive:true});
fs.writeFileSync(path.join(__dirname,'web','audio','texts.json'),JSON.stringify(items,null,0));
console.log(items.length,'Texte,',items.reduce((a,x)=>a+x.text.length,0),'Zeichen');await b.close();})();
