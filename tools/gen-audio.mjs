// Erzeugt Audiodateien für alle Texte in audio/texts.json mit der OpenAI-Sprachausgabe.
// Nur neue oder geänderte Texte werden erzeugt (Vergleich über den Hash h).
// Aufruf in GitHub Actions: OPENAI_API_KEY ist ein Repository-Secret.
//
// Modell: Standard ist gpt-realtime-2.1-mini (Realtime API über WebSocket). OpenAI schaltet
// tts-1, tts-1-hd und gpt-4o-mini-tts am 6.1.2027 ab; bis dahin geht MODEL=gpt-4o-mini-tts noch.
import fs from "node:fs"; import { execFileSync } from "node:child_process";
import WebSocket from "ws";
const KEY = process.env.OPENAI_API_KEY; if (!KEY) { console.error("OPENAI_API_KEY fehlt (Repository-Secret)."); process.exit(1); }
const VOICE = process.env.VOICE || "shimmer";
const MODEL = process.env.MODEL || "gpt-realtime-2.1-mini";
const LIMIT = +(process.env.LIMIT || 0);   // 0 = alle
const INSTR = "Sprich natürliches, akzentfreies Hochdeutsch. Du bist eine warme, ruhige Stadtführerin, die Reisenden vor Ort etwas erzählt. Lebendig, aber nicht übertrieben, mit natürlichen Pausen zwischen den Absätzen.";
// Das Realtime-Modell ist ein Gesprächsmodell: es muss ausdrücklich nur vorlesen, nicht antworten.
const RT_INSTR = INSTR + " Deine einzige Aufgabe: Lies den Text, den du bekommst, genau Wort für Wort vor. Nichts weglassen, nichts hinzufügen, nichts zusammenfassen, keine Begrüßung, keine Rückfragen, keine Kommentare.";
const texts = JSON.parse(fs.readFileSync("audio/texts.json","utf8"));
const manPath = "audio/manifest.json"; const man = fs.existsSync(manPath) ? JSON.parse(fs.readFileSync(manPath,"utf8")) : {};
const todo = texts.filter(t => !man[t.key] || man[t.key].h !== t.h || (man[t.key].v||"coral") !== VOICE || !fs.existsSync(`audio/${t.key}.mp3`));
console.log(`Modell ${MODEL}, Stimme ${VOICE}: ${todo.length} von ${texts.length} Texten sind neu oder geändert, ${todo.reduce((a,t)=>a+t.text.length,0)} Zeichen.`);
const parts = t => { if (t.length <= 3000) return [t]; const out=[]; let cur=""; for (const s of t.split(/(?<=[.!?])\s+/)){ if ((cur+" "+s).length > 3000){ out.push(cur); cur=s; } else cur = cur ? cur+" "+s : s; } if (cur) out.push(cur); return out; };
const usage = {inText:0, outAudio:0, outText:0};

// Alter Weg (bis 6.1.2027): /v1/audio/speech liefert direkt MP3.
async function speechOnce(input, voice){
  const r = await fetch("https://api.openai.com/v1/audio/speech", {method:"POST", headers:{"Authorization":"Bearer "+KEY, "Content-Type":"application/json"},
    body: JSON.stringify({model:MODEL, voice, input, instructions:INSTR, response_format:"mp3"})});
  if (r.ok) return {buf: Buffer.from(await r.arrayBuffer()), fmt:"mp3"};
  const msg = await r.text(); const e = new Error(`Fehler ${r.status}: ${msg.slice(0,300)}`); e.fatal = r.status===401 || r.status===429 && /quota|billing/i.test(msg); throw e;
}

// Neuer Weg: Realtime API. Eine Sitzung je Textteil, Ausgabe PCM 24 kHz mono.
function realtimeOnce(input, voice){
  return new Promise((resolve, reject) => {
    const ws = new WebSocket("wss://api.openai.com/v1/realtime?model="+encodeURIComponent(MODEL), {headers:{"Authorization":"Bearer "+KEY}});
    const chunks = []; let said = ""; let done = false;
    const fail = e => { if (done) return; done = true; clearTimeout(timer); try{ ws.close(); }catch(_){} reject(e); };
    const timer = setTimeout(() => fail(new Error("Zeitüberschreitung")), 180000);
    const send = o => ws.send(JSON.stringify(o));
    ws.on("open", () => {
      send({type:"session.update", session:{type:"realtime", output_modalities:["audio"], instructions:RT_INSTR,
        audio:{output:{voice, format:{type:"audio/pcm", rate:24000}}}}});
      send({type:"conversation.item.create", item:{type:"message", role:"user", content:[{type:"input_text", text:"Lies diesen Text wörtlich vor:\n\n"+input}]}});
      send({type:"response.create"});
    });
    ws.on("message", raw => {
      let ev; try{ ev = JSON.parse(raw.toString()); }catch(_){ return; }
      if (ev.type === "response.output_audio.delta") chunks.push(Buffer.from(ev.delta, "base64"));
      else if (ev.type === "response.output_audio_transcript.delta") said += ev.delta;
      else if (ev.type === "error") { const m = JSON.stringify(ev.error||ev).slice(0,300); const e = new Error("Fehler: "+m); e.fatal = /invalid_api_key|insufficient_quota|billing/i.test(m); fail(e); }
      else if (ev.type === "response.done") {
        const r = ev.response||{}, u = r.usage||{};
        usage.inText += u.input_tokens||0; usage.outAudio += (u.output_token_details||{}).audio_tokens||0; usage.outText += (u.output_token_details||{}).text_tokens||0;
        if (r.status !== "completed") return fail(new Error("Antwort nicht fertig: "+r.status+" "+JSON.stringify(r.status_details||{}).slice(0,200)));
        done = true; clearTimeout(timer); ws.close();
        resolve({buf: Buffer.concat(chunks), fmt:"pcm", said});
      }
    });
    ws.on("error", e => fail(e));
    ws.on("close", () => fail(new Error("Verbindung geschlossen")));
  });
}

// Grobe Kontrolle, ob wirklich der Text vorgelesen wurde (Anteil der gesprochenen Wörter des Originals)
const words = s => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu)||[]);
function coverage(orig, said){ const w = new Set(words(said)); const o = words(orig); return o.length ? o.filter(x=>w.has(x)).length/o.length : 1; }

async function tts(input, voice=VOICE){
  for (let a=1; a<=4; a++){
    try {
      if (!MODEL.startsWith("gpt-realtime")) return await speechOnce(input, voice);
      const r = await realtimeOnce(input, voice); const c = coverage(input, r.said);
      if (c >= 0.9 || a === 4) { if (c < 0.9) console.warn(`  Achtung: nur ${Math.round(c*100)} % des Textes vorgelesen`); return r; }
      console.warn(`  Nur ${Math.round(c*100)} % des Textes vorgelesen, neuer Versuch`);
    } catch(e) { console.error(e.message); if (e.fatal) process.exit(1); }
    await new Promise(res=>setTimeout(res, 3000*a));
  }
  throw new Error("Sprachausgabe fehlgeschlagen");
}
// Teile zu einer kleinen MP3 machen: Mono, 48 kbit/s (ca. 0,35 MB pro Minute)
function toMp3(results, out){
  const raw = out.replace(/\.mp3$/, results[0].fmt==="pcm" ? ".raw.pcm" : ".raw.mp3");
  fs.writeFileSync(raw, Buffer.concat(results.map(r=>r.buf)));
  const inArgs = results[0].fmt==="pcm" ? ["-f","s16le","-ar","24000","-ac","1","-i",raw] : ["-i",raw];
  execFileSync("ffmpeg", ["-y","-loglevel","error",...inArgs,"-ac","1","-ar","24000","-b:a","48k",out]); fs.unlinkSync(raw);
}
function report(){
  if (!MODEL.startsWith("gpt-realtime")) return;
  // Preise gpt-realtime-2.1-mini laut OpenAI (Stand 12/2026): Text-Eingabe 0,60 $, Audio-Ausgabe 20 $, Text-Ausgabe 2,40 $ je 1 Mio. Tokens
  const usd = usage.inText*0.6e-6 + usage.outAudio*20e-6 + usage.outText*2.4e-6;
  console.log(`Verbrauch: ${usage.inText} Eingabe-, ${usage.outAudio} Audio-, ${usage.outText} Text-Tokens, ca. ${usd.toFixed(2)} $ (Schätzung).`);
}
// Probe-Modus: denselben Text mit mehreren Stimmen sprechen (audio/proben/<stimme>.mp3, mit Realtime-Modell <stimme>-realtime.mp3,
// damit die Stimmprobe in der App und alte Proben zum Vergleich erhalten bleiben)
if (process.env.SAMPLES){
  fs.mkdirSync("audio/proben", {recursive:true}); const text = texts.find(t=>t.key==="1-s").text;
  for (const v of process.env.SAMPLES.split(/[ ,]+/).filter(Boolean)){
    try { toMp3([await tts(text, v)], `audio/proben/${v}${MODEL.startsWith("gpt-realtime") ? "-realtime" : ""}.mp3`); console.log("✓ Probe", v); }
    catch(e){ console.error(v, e.message); }
  }
  report();
  process.exit(0);
}
let n=0;
for (const t of todo){
  if (LIMIT && n >= LIMIT) break;
  const res = []; for (const p of parts(t.text)) res.push(await tts(p));
  toMp3(res, `audio/${t.key}.mp3`);
  man[t.key] = {h:t.h, v:VOICE, m:MODEL, kb: Math.round(fs.statSync(`audio/${t.key}.mp3`).size/1024)};
  fs.writeFileSync(manPath, JSON.stringify(man));
  n++; console.log(`✓ ${t.key} (${man[t.key].kb} KB)`);
}
// Dateien zu Texten, die es nicht mehr gibt, aufräumen
const keys = new Set(texts.map(t=>t.key)); for (const k of Object.keys(man)) if (!keys.has(k)){ delete man[k]; try{ fs.unlinkSync(`audio/${k}.mp3`); }catch(e){} }
fs.writeFileSync(manPath, JSON.stringify(man));
console.log(`Fertig: ${n} Dateien erzeugt.`);
report();
