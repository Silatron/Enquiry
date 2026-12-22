/* Builds one self-contained HTML file of the game that plays with no server and no API key.
   The AI is swapped for public/offline.js (simple word matching), and any photos in public/photos are
   embedded in the file. Usage: node tools/build-single.js [out.html] */
const fs = require("fs"), path = require("path");
const pub = path.join(__dirname, "..", "public");
const REMOTE = (process.argv.find(a => a.startsWith("--photos-from=")) || "").slice(14); // small file: photos load from the live site
const out = process.argv.slice(2).find(a => !a.startsWith("--")) || path.join(__dirname, "..", "dist", "the-enquiry-case1-offline.html");
let html = fs.readFileSync(path.join(pub, "index.html"), "utf8");
const inline = f => "<script>\n" + fs.readFileSync(path.join(pub, f), "utf8").replace(/<\/script/gi, "<\\/script") + "\n</script>";
html = html.replace(/<script src="([\w\/.-]+\.js)"><\/script>/g, (m, f) => {
  if (f === "claude-shim.js") return "";
  if (f === "embed.js") return ""; // the one-file copy stays fully offline: word matching only
  if (f === "photos/manifest.js") {
    // Photos go into the file itself, so the one file still shows them.
    const m = require("./build-photo-manifest.js").list();
    m.clips = {}; m.stills = {}; // recorded clips are too big to embed; the one-file copy keeps the phone's voice
    for (const kind in m) for (const k in m[kind]) {
      if (REMOTE) { m[kind][k] = REMOTE.replace(/\/$/, "") + "/" + m[kind][k]; continue; }
      const file = path.join(pub, decodeURIComponent(m[kind][k]));
      const type = /\.mp4$/i.test(file) ? "video/mp4" : /\.webm$/i.test(file) ? "video/webm" : /\.png$/i.test(file) ? "image/png" : /\.webp$/i.test(file) ? "image/webp" : /\.avif$/i.test(file) ? "image/avif" : "image/jpeg";
      m[kind][k] = "data:" + type + ";base64," + fs.readFileSync(file).toString("base64");
    }
    return "<script>window.PHOTO_FILES = " + JSON.stringify(m) + ";</script>";
  }
  return inline(f);
});
// --try=tess: the copy opens straight into that practice interview (a test pack)
{ const t = (process.argv.find(a => a.startsWith("--try=")) || "").slice(6); if (/^[a-z]+$/.test(t)) html = html.replace("<head>", "<head><script>window.ENQUIRY_TRY = " + JSON.stringify(t) + ";</script>"); }
// the phone wallpaper is small: always carry it inside the file
html = html.replace(/"photos\/phone\/([\w-]+\.jpg)"/g, (m, f) => JSON.stringify("data:image/jpeg;base64," + fs.readFileSync(path.join(pub, "photos", "phone", f)).toString("base64")));
if (/<script src=/.test(html)) throw new Error("a script tag was not inlined");
html = html.replace("<title>", "<!-- Built " + new Date().toISOString().slice(0, 10) + " by tools/build-single.js: offline test copy, no AI. -->\n<title>");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log("wrote", out, Math.round(html.length / 1024) + " KB");
