/* Every recorded line in Case 1, in one list: person, clip id, mood, the line as written, the words
   that are actually spoken, and the text to send to ElevenLabs v3 (mood as an audio tag).
   Used by voices.js and heygen-batch.js. Run on its own to write docs/production/clip-list.csv:
     node tools/clip-list.js */
const fs = require("fs"), path = require("path");
const PUB = path.join(__dirname, "..", "public");

function load() {
  const w = {}; const prev = global.window; global.window = w;
  for (const f of ["data", "followups"]) eval(fs.readFileSync(path.join(PUB, f + ".js"), "utf8"));
  global.window = prev;
  const D = Object.values(w).find(v => v && v.clips && v.briefs), F = w.FOLLOW || {};
  const out = [];
  for (const k in D.clips) for (const l of D.clips[k]) out.push(row(k, l.id, l.mood, l.line));
  for (const k in F) for (const tp of F[k]) for (const p of tp.pts) for (const [id, mood, , line] of p.q) out.push(row(k, id, mood, line));
  return out;
}

const spoken = t => t.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();

// Stage directions the voice can act. Everything else in brackets is for the face only.
const CUES = [
  [/\bwhisper/i, "whispers"], [/\bvery quiet|\bquietly|\bvoice drops|\bbarely audible/i, "quietly"],
  [/\bsigh/i, "sighs"], [/\bexhale/i, "exhales"], [/\blaugh/i, "laughs"], [/\bsob|\bcrying|\btears|\beyes (fill|well)|\bcrumples/i, "tearful"],
  [/\blong pause|\bsilent for/i, "long pause"], [/\bpause/i, "pause"], [/\bclears (his|her) throat/i, "clears throat"]
];
function v3Text(mood, line) {
  const lead = line.match(/^\s*\(([^)]*)\)/), dirs = lead ? lead[1] : "";   // mid-line directions stay where they are
  const tags = [];
  if (mood && !/^stock$/i.test(mood)) tags.push(mood.toLowerCase());
  for (const [re, tag] of CUES) if (re.test(dirs) && !tags.includes(tag)) tags.push(tag);
  if (tags.includes("long pause")) tags.splice(tags.indexOf("pause") >>> 0, tags.includes("pause") ? 1 : 0);
  if (/quiet/.test(mood || "") && tags.includes("quietly")) tags.splice(tags.indexOf("quietly"), 1);
  // Keep a direction that comes mid-line, like "(pause)", where it sits.
  let body = line.replace(/^\s*\([^)]*\)\s*/, "").replace(/\(([^)]*)\)/g, (m, d) => {
    const hit = CUES.find(([re]) => re.test(d)); return hit ? " [" + hit[1] + "] " : " ";
  }).replace(/\s+/g, " ").trim();
  return (tags.length ? tags.map(t => "[" + t + "]").join(" ") + " " : "") + body;
}
function row(person, id, mood, line) { return { person, id, mood, line, spoken: spoken(line), v3: v3Text(mood, line) }; }

module.exports = { load, spoken, v3Text };

if (require.main === module) {
  const rows = load();
  const q = s => '"' + String(s).replace(/"/g, '""') + '"';
  const csv = ["person,clip,mood,spoken words,characters,elevenlabs v3 text"].concat(rows.map(r => [r.person, r.id, r.mood, q(r.spoken), r.spoken.length, q(r.v3)].join(","))).join("\n") + "\n";
  const out = path.join(__dirname, "..", "docs", "production", "clip-list.csv");
  fs.writeFileSync(out, csv);
  const chars = rows.reduce((a, r) => a + r.spoken.length, 0);
  console.log("wrote", out, rows.length, "clips,", chars, "spoken characters");
}
