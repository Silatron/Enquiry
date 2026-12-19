/* Cuts a finished HeyGen video back into one file per clip, using the cue sheet from heygen-batch.js,
   and saves them where the game plays them: public/clips/<person>/<CLIP_ID>.mp4
     node tools/split-clips.js production/heygen/tess-part1.mp4
   (looks for tess-part1.cues.json beside it). Each clip keeps a short moment of the face settling
   before and after the line, and is cropped to head and shoulders (4:5), 480x600. */
const fs = require("fs"), path = require("path");
const { ff, size } = require("./ff");
const ROOT = path.join(__dirname, "..");
const CLIPS = process.env.CLIPS_DIR || path.join(ROOT, "public", "clips");
const BEFORE = 0.35, AFTER = 0.55;

const vid = process.argv[2];
if (!vid) { console.log("Usage: node tools/split-clips.js <heygen video.mp4> [cues.json]"); process.exit(1); }
const cueFile = process.argv[3] || vid.replace(/\.[^.]+$/, "") + ".cues.json";
const C = JSON.parse(fs.readFileSync(cueFile, "utf8"));
const { w, h } = size(vid);
// Landscape or square: take a centred 4:5 strip. Portrait: keep the full width, a 4:5 window near the top.
const crop = w / h > 0.8 ? `crop=${Math.round(h * 0.8 / 2) * 2}:${h}` : `crop=${w}:${Math.round(w * 1.25 / 2) * 2}:0:${Math.round((h - w * 1.25) * 0.3)}`;
fs.mkdirSync(path.join(CLIPS, C.person), { recursive: true });
let n = 0;
for (const c of C.cues) {
  const a = Math.max(0, c.start - BEFORE), b = c.end + AFTER;
  const out = path.join(CLIPS, C.person, c.id + ".mp4");
  ff(["-ss", a.toFixed(3), "-i", vid, "-t", (b - a).toFixed(3), "-vf", crop + ",scale=480:600,fps=25", "-c:v", "libx264", "-preset", "veryfast", "-crf", "28", "-pix_fmt", "yuv420p", "-c:a", "aac", "-b:a", "96k", "-ac", "1", "-movflags", "+faststart", out]);
  n++;
}
console.log("cut", n, "clips into", path.relative(ROOT, path.join(CLIPS, C.person)));
