// Erzeugt Audiodateien für alle Texte in audio/texts.json mit der OpenAI-Sprachausgabe.
// Nur neue oder geänderte Texte werden erzeugt (Vergleich über den Hash h).
// Aufruf in GitHub Actions: OPENAI_API_KEY ist ein Repository-Secret.
import fs from "node:fs"; import { execFileSync } from "node:child_process";
const KEY = process.env.OPENAI_API_KEY; if (!KEY) { console.error("OPENAI_API_KEY fehlt (Repository-Secret)."); process.exit(1); }
const VOICE = process.env.VOICE || "shimmer";
const LIMIT = +(process.env.LIMIT || 0);   // 0 = alle
const INSTR = "Sprich natürliches, akzentfreies Hochdeutsch. Du bist eine warme, ruhige Stadtführerin, die Reisenden vor Ort etwas erzählt. Lebendig, aber nicht übertrieben, mit natürlichen Pausen zwischen den Absätzen.";
const texts = JSON.parse(fs.readFileSync("audio/texts.json","utf8"));
const manPath = "audio/manifest.json"; const man = fs.existsSync(manPath) ? JSON.parse(fs.readFileSync(manPath,"utf8")) : {};
const todo = texts.filter(t => !man[t.key] || man[t.key].h !== t.h || (man[t.key].v||"coral") !== VOICE || !fs.existsSync(`audio/${t.key}.mp3`));
console.log(`${todo.length} von ${texts.length} Texten sind neu oder geändert, ${todo.reduce((a,t)=>a+t.text.length,0)} Zeichen.`);
const parts = t => { if (t.length <= 3000) return [t]; const out=[]; let cur=""; for (const s of t.split(/(?<=[.!?])\s+/)){ if ((cur+" "+s).length > 3000){ out.push(cur); cur=s; } else cur = cur ? cur+" "+s : s; } if (cur) out.push(cur); return out; };
async function tts(input){
  for (let a=1; a<=4; a++){
    const r = await fetch("https://api.openai.com/v1/audio/speech", {method:"POST", headers:{"Authorization":"Bearer "+KEY, "Content-Type":"application/json"},
      body: JSON.stringify({model:"gpt-4o-mini-tts", voice:VOICE, input, instructions:INSTR, response_format:"mp3"})});
    if (r.ok) return Buffer.from(await r.arrayBuffer());
    const msg = await r.text(); console.error(`Fehler ${r.status}: ${msg.slice(0,300)}`);
    if (r.status===401 || r.status===429 && /quota|billing/i.test(msg)) process.exit(1);
    await new Promise(res=>setTimeout(res, 3000*a));
  }
  throw new Error("Sprachausgabe fehlgeschlagen");
}
// Probe-Modus: denselben Text mit mehreren Stimmen sprechen (audio/proben/<stimme>.mp3)
if (process.env.SAMPLES){
  fs.mkdirSync("audio/proben", {recursive:true}); const text = texts.find(t=>t.key==="1-s").text;
  for (const v of process.env.SAMPLES.split(/[ ,]+/).filter(Boolean)){
    const r = await fetch("https://api.openai.com/v1/audio/speech", {method:"POST", headers:{"Authorization":"Bearer "+KEY, "Content-Type":"application/json"},
      body: JSON.stringify({model:"gpt-4o-mini-tts", voice:v, input:text, instructions:INSTR, response_format:"mp3"})});
    if (!r.ok){ console.error(v, r.status, (await r.text()).slice(0,200)); continue; }
    const raw = `audio/proben/${v}.raw.mp3`; fs.writeFileSync(raw, Buffer.from(await r.arrayBuffer()));
    execFileSync("ffmpeg", ["-y","-loglevel","error","-i",raw,"-ac","1","-ar","24000","-b:a","48k",`audio/proben/${v}.mp3`]); fs.unlinkSync(raw); console.log("✓ Probe", v);
  }
  process.exit(0);
}
let n=0;
for (const t of todo){
  if (LIMIT && n >= LIMIT) break;
  const bufs = []; for (const p of parts(t.text)) bufs.push(await tts(p));
  const raw = `audio/${t.key}.raw.mp3`; fs.writeFileSync(raw, Buffer.concat(bufs));
  // Klein halten: Mono, 48 kbit/s (ca. 0,35 MB pro Minute)
  execFileSync("ffmpeg", ["-y","-loglevel","error","-i",raw,"-ac","1","-ar","24000","-b:a","48k",`audio/${t.key}.mp3`]); fs.unlinkSync(raw);
  man[t.key] = {h:t.h, v:VOICE, kb: Math.round(fs.statSync(`audio/${t.key}.mp3`).size/1024)};
  fs.writeFileSync(manPath, JSON.stringify(man));
  n++; console.log(`✓ ${t.key} (${man[t.key].kb} KB)`);
}
// Dateien zu Texten, die es nicht mehr gibt, aufräumen
const keys = new Set(texts.map(t=>t.key)); for (const k of Object.keys(man)) if (!keys.has(k)){ delete man[k]; try{ fs.unlinkSync(`audio/${k}.mp3`); }catch(e){} }
fs.writeFileSync(manPath, JSON.stringify(man));
console.log(`Fertig: ${n} Dateien erzeugt.`);
