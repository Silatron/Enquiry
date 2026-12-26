// Lists the photos in public/photos/ so the game knows which real photos exist.
// The local server runs this on every page load. The Vercel build runs it once per deploy.
const fs = require("fs");
const path = require("path");
const DIR = path.join(__dirname, "..", "public", "photos");
const EXT = /\.(jpe?g|png|webp|avif|mp4|webm)$/i;

function list() {
  const out = {};
  for (const kind of ["scene", "people", "detective", "evidence", "search"]) {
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
  out.clips = {}; out.stills = {};
  const CL = path.join(__dirname, "..", "public", "clips");
  let people = [];
  try { people = fs.readdirSync(CL, { withFileTypes: true }).filter(d => d.isDirectory()).map(d => d.name); } catch (e) {}
  for (const who of people.sort()) {
    const m = {};
    for (const n of fs.readdirSync(path.join(CL, who)).sort()) {
      const x = n.match(/^(.+)\.(mp4|webm|mp3|m4a|wav|ogg)$/i); if (!x) continue;
      const f = "clips/" + encodeURIComponent(who) + "/" + encodeURIComponent(n), isV = /^(mp4|webm)$/i.test(x[2]);
      m[x[1]] = m[x[1]] || {}; if (isV) m[x[1]].v = f; else if (!m[x[1]].a) m[x[1]].a = f;
    }
    if (Object.keys(m).length) out.clips[who] = m;
    // A still from the person's own video (clips/<person>/still.jpg) sits under the talking face, so it never shows an empty frame.
    if (fs.existsSync(path.join(CL, who, "still.jpg"))) { out.stills = out.stills || {}; out.stills[who] = "clips/" + encodeURIComponent(who) + "/still.jpg"; }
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
