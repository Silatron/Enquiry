/* Builds one self-contained HTML file of the game that plays with no server and no API key.
   The AI is swapped for public/offline.js (simple word matching), and any photos in public/photos are
   embedded in the file. Usage: node tools/build-single.js [out.html] */
const fs = require("fs"), path = require("path");
const pub = path.join(__dirname, "..", "public");
const out = process.argv[2] || path.join(__dirname, "..", "dist", "the-enquiry-case1-offline.html");
let html = fs.readFileSync(path.join(pub, "index.html"), "utf8");
const inline = f => "<script>\n" + fs.readFileSync(path.join(pub, f), "utf8").replace(/<\/script/gi, "<\\/script") + "\n</script>";
html = html.replace(/<script src="([\w\/.-]+\.js)"><\/script>/g, (m, f) => {
  if (f === "claude-shim.js") return inline("offline.js");
  if (f === "photos/manifest.js") {
    // Photos go into the file itself, so the one file still shows them.
    const m = require("./build-photo-manifest.js").list();
    m.clips = {}; // recorded clips are too big to embed; the one-file copy keeps the phone's voice
    m.idle = {}; // listening loops go with the clips
    for (const kind in m) for (const k in m[kind]) {
      const file = path.join(pub, decodeURIComponent(m[kind][k]));
      const type = /\.mp4$/i.test(file) ? "video/mp4" : /\.webm$/i.test(file) ? "video/webm" : /\.png$/i.test(file) ? "image/png" : /\.webp$/i.test(file) ? "image/webp" : /\.avif$/i.test(file) ? "image/avif" : "image/jpeg";
      m[kind][k] = "data:" + type + ";base64," + fs.readFileSync(file).toString("base64");
    }
    return "<script>window.PHOTO_FILES = " + JSON.stringify(m) + ";</script>";
  }
  return inline(f);
});
if (/<script src=/.test(html)) throw new Error("a script tag was not inlined");
html = html.replace("<title>", "<!-- Built " + new Date().toISOString().slice(0, 10) + " by tools/build-single.js: offline test copy, no AI. -->\n<title>");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log("wrote", out, Math.round(html.length / 1024) + " KB");
