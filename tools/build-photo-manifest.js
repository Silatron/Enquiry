// Lists the photos in public/photos/ so the game knows which real photos exist.
// The local server runs this on every page load. The Vercel build runs it once per deploy.
const fs = require("fs");
const path = require("path");
const DIR = path.join(__dirname, "..", "public", "photos");
const EXT = /\.(jpe?g|png|webp|avif|mp4|webm)$/i;

function list() {
  const out = {};
  for (const kind of ["scene", "people", "detective", "evidence"]) {
    out[kind] = {};
    let names = [];
    try { names = fs.readdirSync(path.join(DIR, kind)); } catch (e) {}
    for (const n of names.sort()) {
      if (!EXT.test(n)) continue;
      const key = n.replace(EXT, "").toLowerCase() + (/\.(mp4|webm)$/i.test(n) ? "-video" : "");
      if (!out[kind][key]) out[kind][key] = "photos/" + kind + "/" + encodeURIComponent(n);
    }
  }
  // Recorded clips: public/clips/<person>/<CLIP_ID>.mp4 (talking face) or .mp3/.m4a (voice only).
  // Listed as clips[person][CLIP_ID] = { v: video } or { a: audio }; a video wins over audio.
  out.clips = {};
  // Listening loops: public/clips/<person>/IDLE_CALM.mp4 and IDLE_TENSE.mp4 play between lines.
  out.idle = {};
  const CL = path.join(__dirname, "..", "public", "clips");
  let people = [];
  try { people = fs.readdirSync(CL, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name); } catch (e) {}
  for (const who of people.sort()) {
    const m = {};
    for (const n of fs.readdirSync(path.join(CL, who)).sort()) {
      const x = n.match(/^(.+)\.(mp4|webm|mp3|m4a|wav|ogg)$/i); if (!x) continue;
      const f = "clips/" + encodeURIComponent(who) + "/" + encodeURIComponent(n), isV = /^(mp4|webm)$/i.test(x[2]);
      const idle = x[1].match(/^IDLE_(\w+)$/i);
      if (idle) { if (isV) (out.idle[who] = out.idle[who] || {})[idle[1].toLowerCase()] = f; continue; }
      m[x[1]] = m[x[1]] || {}; if (isV) m[x[1]].v = f; else if (!m[x[1]].a) m[x[1]].a = f;
    }
    if (Object.keys(m).length) out.clips[who] = m;
  }
  return out;
}
function manifestJS() { return "window.PHOTO_FILES = " + JSON.stringify(list(), null, 1) + ";\n"; }

if (require.main === module) {
  fs.writeFileSync(path.join(DIR, "manifest.js"), manifestJS());
  const l = list();
  const nclips = Object.values(l.clips).reduce((a, m) => a + Object.keys(m).length, 0);
  console.log("Photo manifest written:", Object.keys(l.scene).length, "scene,", Object.keys(l.people).length, "people,", Object.keys(l.detective).length, "detective,", Object.keys(l.evidence).length, "evidence,", nclips, "clips");
}
module.exports = { list, manifestJS };
