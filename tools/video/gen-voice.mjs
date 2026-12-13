// Spricht die Texte aus tools/video/sprechtext.json mit Shimmer ein (eine MP3 je Szene).
// Gleicher Weg wie tools/gen-audio.mjs (Realtime API), Ausgabe tools/video/voice/NN.mp3.
import fs from "node:fs"; import { execFileSync } from "node:child_process";
import WebSocket from "ws";
const KEY = process.env.OPENAI_API_KEY; if (!KEY) { console.error("OPENAI_API_KEY fehlt."); process.exit(1); }
const MODEL = "gpt-realtime-2.1-mini", VOICE = process.env.VOICE || "shimmer";
const INSTR = process.env.INSTR || "Sprich natürliches, akzentfreies Hochdeutsch. Du bist eine warme, freundliche Sprecherin eines kurzen Erklärvideos zu einer App. Zügig, klar und lebendig. Deine einzige Aufgabe: Lies den Text, den du bekommst, genau Wort für Wort vor. Nichts weglassen, nichts hinzufügen, keine Begrüßung, keine Kommentare.";
const texts = JSON.parse(fs.readFileSync(process.env.TEXTS || "tools/video/sprechtext.json", "utf8"));
const usage = { inText: 0, outAudio: 0, outText: 0 };
function once(input, voice = VOICE) {
  return new Promise((resolve, reject) => {
    const ws = new WebSocket("wss://api.openai.com/v1/realtime?model=" + MODEL, { headers: { Authorization: "Bearer " + KEY } });
    const chunks = []; let said = "", done = false;
    const fail = e => { if (done) return; done = true; clearTimeout(timer); try { ws.close(); } catch (_) {} reject(e); };
    const timer = setTimeout(() => fail(new Error("Zeitüberschreitung")), 120000);
    const send = o => ws.send(JSON.stringify(o));
    ws.on("open", () => {
      send({ type: "session.update", session: { type: "realtime", output_modalities: ["audio"], instructions: INSTR, audio: { output: { voice, format: { type: "audio/pcm", rate: 24000 } } } } });
      send({ type: "conversation.item.create", item: { type: "message", role: "user", content: [{ type: "input_text", text: "Lies diesen Text wörtlich vor:\n\n" + input }] } });
      send({ type: "response.create" });
    });
    ws.on("message", raw => {
      let ev; try { ev = JSON.parse(raw.toString()); } catch (_) { return; }
      if (ev.type === "response.output_audio.delta") chunks.push(Buffer.from(ev.delta, "base64"));
      else if (ev.type === "response.output_audio_transcript.delta") said += ev.delta;
      else if (ev.type === "error") fail(new Error(JSON.stringify(ev.error || ev).slice(0, 300)));
      else if (ev.type === "response.done") {
        const r = ev.response || {}, u = r.usage || {};
        usage.inText += u.input_tokens || 0; usage.outAudio += (u.output_token_details || {}).audio_tokens || 0; usage.outText += (u.output_token_details || {}).text_tokens || 0;
        if (r.status !== "completed") return fail(new Error("nicht fertig: " + r.status));
        done = true; clearTimeout(timer); ws.close(); resolve({ buf: Buffer.concat(chunks), said });
      }
    });
    ws.on("error", fail); ws.on("close", () => fail(new Error("Verbindung geschlossen")));
  });
}
const words = s => (s.toLowerCase().match(/[\p{L}\p{N}]+/gu) || []);
const cover = (o, s) => { const w = new Set(words(s)); const a = words(o); return a.filter(x => w.has(x)).length / a.length; };
const VDIR = process.env.VOICEDIR || "tools/video/voice"; fs.mkdirSync(VDIR, { recursive: true });
// Hörproben: denselben ersten Text mit mehreren Stimmen (VDIR/probe-<stimme>.mp3)
if (process.env.SAMPLES) {
  const t = texts[0];
  for (const v of process.env.SAMPLES.split(",")) {
    const r = await once(t, v); const out = `${VDIR}/probe-${v}.mp3`, raw = out + ".pcm";
    fs.writeFileSync(raw, r.buf); execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw, "-b:a", "96k", out]); fs.unlinkSync(raw);
    console.log("✓", out, "|", r.said);
  }
  texts.length = 0;
}
for (const [i, t] of texts.entries()) {
  let r;
  for (let a = 1; a <= 3; a++) { try { r = await once(t); if (cover(t, r.said) >= 0.9) break; console.warn("unvollständig, neuer Versuch"); } catch (e) { console.error(e.message); } }
  const out = `${VDIR}/${String(i).padStart(2, "0")}.mp3`, raw = out + ".pcm";
  fs.writeFileSync(raw, r.buf);
  execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "s16le", "-ar", "24000", "-ac", "1", "-i", raw, "-af", "silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse", "-b:a", "96k", out]);
  fs.unlinkSync(raw); console.log("✓", out, "|", r.said);
}
const usd = usage.inText * 0.6e-6 + usage.outAudio * 20e-6 + usage.outText * 2.4e-6;
console.log(`Verbrauch: ${usage.inText} Eingabe-, ${usage.outAudio} Audio-, ${usage.outText} Text-Tokens, ca. ${usd.toFixed(3)} $ (Schätzung).`);
