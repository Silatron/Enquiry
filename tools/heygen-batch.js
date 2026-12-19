/* Joins one person's voice clips into a few long audio files for HeyGen, with a cue sheet so the
   finished HeyGen video can be cut back into one file per clip (tools/split-clips.js).
   One long video per part keeps the face identical across clips and avoids HeyGen rounding every
   short clip up to a whole credit.
     node tools/heygen-batch.js tess            (all of Tess's clips that have an mp3)
     node tools/heygen-batch.js tess --first 12 --max 58 (the pilot, parts under a minute for HeyGen's free plan)
   Reads  public/clips/<person>/<CLIP_ID>.mp3
   Writes production/heygen/<person>-part1.mp3 (+ -part1.cues.json), part2, ...
   Each part is kept under 5 minutes so a bad take means redoing 5 minutes, not 12. */
const fs = require("fs"), path = require("path"), os = require("os");
const { load } = require("./clip-list");
const { ff, dur } = require("./ff");
const ROOT = path.join(__dirname, "..");
const CLIPS = process.env.CLIPS_DIR || path.join(ROOT, "public", "clips");
const OUT = process.env.HEYGEN_DIR || path.join(ROOT, "production", "heygen");
const LEAD = 0.8, GAP = 1.4, TAIL = 1.0;

const args = process.argv.slice(2), person = args[0];
if (!person) { console.log("Usage: node tools/heygen-batch.js <person> [--first N]"); process.exit(1); }
const fi = args.indexOf("--first"), first = fi >= 0 ? parseInt(args[fi + 1], 10) : 0;
const mi = args.indexOf("--max"), MAXPART = mi >= 0 ? parseFloat(args[mi + 1]) : 300;   // --max 58 keeps each part under HeyGen's 1-minute free limit
let rows = load().filter(r => r.person === person);
if (first) rows = rows.slice(0, first);
const have = rows.filter(r => fs.existsSync(path.join(CLIPS, person, r.id + ".mp3")));
const lacking = rows.length - have.length;
if (!have.length) { console.log("No voice files yet in " + path.join(CLIPS, person)); process.exit(1); }

const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "hg-"));
const sil = s => { const f = path.join(tmp, "sil" + s + ".wav"); if (!fs.existsSync(f)) ff(["-f", "lavfi", "-i", "anullsrc=r=44100:cl=mono", "-t", String(s), "-c:a", "pcm_s16le", f]); return f; };
fs.mkdirSync(OUT, { recursive: true });
let part = 0, list = [], cues = [], t = 0;
function flush() {
  if (!cues.length) return;
  list.push(sil(TAIL)); part++;
  const listFile = path.join(tmp, "list" + part + ".txt");
  fs.writeFileSync(listFile, list.map(f => "file '" + f.replace(/'/g, "'\\''") + "'").join("\n"));
  const base = path.join(OUT, person + "-part" + part);
  ff(["-f", "concat", "-safe", "0", "-i", listFile, "-c:a", "libmp3lame", "-b:a", "192k", base + ".mp3"]);
  fs.writeFileSync(base + ".cues.json", JSON.stringify({ person, part, lead: LEAD, gap: GAP, cues }, null, 1));
  console.log("wrote", path.relative(ROOT, base + ".mp3"), cues.length + " clips, " + (t + TAIL).toFixed(1) + " s");
  list = []; cues = []; t = 0;
}
for (const r of have) {
  const wav = path.join(tmp, r.id + ".wav");
  ff(["-i", path.join(CLIPS, person, r.id + ".mp3"), "-ar", "44100", "-ac", "1", "-c:a", "pcm_s16le", wav]);
  const d = dur(wav);
  if (cues.length && t + GAP + d > MAXPART) flush();
  if (!cues.length) { list.push(sil(LEAD)); t = LEAD; } else { list.push(sil(GAP)); t += GAP; }
  list.push(wav); cues.push({ id: r.id, start: +t.toFixed(3), end: +(t + d).toFixed(3) }); t += d;
}
flush();
fs.rmSync(tmp, { recursive: true, force: true });
if (lacking) console.log(lacking + " clips have no voice file yet and were left out.");
