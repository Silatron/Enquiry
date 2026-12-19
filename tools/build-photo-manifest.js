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
  return out;
}
function manifestJS() { return "window.PHOTO_FILES = " + JSON.stringify(list(), null, 1) + ";\n"; }

if (require.main === module) {
  fs.writeFileSync(path.join(DIR, "manifest.js"), manifestJS());
  const l = list();
  console.log("Photo manifest written:", Object.keys(l.scene).length, "scene,", Object.keys(l.people).length, "people,", Object.keys(l.detective).length, "detective,", Object.keys(l.evidence).length, "evidence");
}
module.exports = { list, manifestJS };
