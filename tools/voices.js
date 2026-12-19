/* Makes the voice for each clip with ElevenLabs and saves it where the game finds it:
     public/clips/<person>/<CLIP_ID>.mp3
   This spends ElevenLabs credits on your own account, so run it yourself when you're ready.

   Setup, once:
     1. Put your key in .env:  ELEVENLABS_API_KEY=...
     2. Put each person's voice id in docs/production/voices.json (ElevenLabs > Voices > the voice > "ID").
   Try it first with no spend:   node tools/voices.js --person tess --first 12 --dry
   Then for real:                node tools/voices.js --person tess --first 12
   Everyone, skipping files that already exist:   node tools/voices.js --all
   Options: --only T_GREET,T_BBQ   --redo (make again even if the file exists)   --model eleven_v3 */
const fs = require("fs"), path = require("path");
const { load } = require("./clip-list");
const ROOT = path.join(__dirname, "..");
const args = process.argv.slice(2), opt = n => { const i = args.indexOf("--" + n); return i < 0 ? null : (args[i + 1] && !args[i + 1].startsWith("--") ? args[i + 1] : true); };

function env(name) {
  if (process.env[name]) return process.env[name];
  try { const m = fs.readFileSync(path.join(ROOT, ".env"), "utf8").match(new RegExp("^" + name + "=(.*)$", "m")); return m && m[1].trim(); } catch (e) { return null; }
}

async function pickModel(key) {
  if (opt("model")) return opt("model");
  try {
    const r = await fetch("https://api.elevenlabs.io/v1/models", { headers: { "xi-api-key": key } });
    const list = await r.json();
    const v3 = list.find(m => m.can_do_text_to_speech && /v3/.test(m.model_id));
    if (v3) return v3.model_id;
  } catch (e) {}
  return "eleven_multilingual_v2";
}

(async () => {
  const voices = JSON.parse(fs.readFileSync(path.join(ROOT, "docs", "production", "voices.json"), "utf8"));
  let rows = load();
  const person = opt("person"), only = opt("only"), first = parseInt(opt("first"), 10);
  if (person) rows = rows.filter(r => r.person === person);
  else if (!opt("all")) { console.log("Say which: --person tess, or --all"); process.exit(1); }
  if (only) { const s = new Set(String(only).split(",")); rows = rows.filter(r => s.has(r.id)); }
  if (first) rows = rows.slice(0, first);
  const outOf = r => path.join(ROOT, "public", "clips", r.person, r.id + ".mp3");
  if (!opt("redo")) rows = rows.filter(r => !fs.existsSync(outOf(r)));
  const chars = rows.reduce((a, r) => a + r.v3.length, 0);
  console.log(rows.length + " clips to make, about " + chars + " characters of credit.");
  if (opt("dry")) { for (const r of rows) console.log(r.id.padEnd(16), r.v3); return; }
  const key = env("ELEVENLABS_API_KEY"); if (!key) { console.log("No ELEVENLABS_API_KEY in .env"); process.exit(1); }
  const missing = [...new Set(rows.map(r => r.person))].filter(p => !voices[p] || /^PUT_/.test(voices[p].voice_id || ""));
  if (missing.length) { console.log("No voice id yet in docs/production/voices.json for: " + missing.join(", ")); process.exit(1); }
  const model = await pickModel(key); console.log("Model:", model);
  let done = 0;
  for (const r of rows) {
    const v = voices[r.person];
    const body = { text: model.includes("v3") ? r.v3 : r.spoken, model_id: model };
    if (v.settings) body.voice_settings = v.settings;
    let ok = false;
    for (let t = 0; t < 3 && !ok; t++) {
      const res = await fetch("https://api.elevenlabs.io/v1/text-to-speech/" + v.voice_id + "?output_format=mp3_44100_128", { method: "POST", headers: { "xi-api-key": key, "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (res.ok) { fs.mkdirSync(path.dirname(outOf(r)), { recursive: true }); fs.writeFileSync(outOf(r), Buffer.from(await res.arrayBuffer())); ok = true; }
      else { const msg = await res.text(); console.log(r.id, "failed:", res.status, msg.slice(0, 200)); if (res.status === 401 || res.status === 402) process.exit(1); await new Promise(z => setTimeout(z, 3000)); }
    }
    if (ok) { done++; console.log("saved", path.relative(ROOT, outOf(r))); }
  }
  console.log("Done:", done, "of", rows.length);
})();
