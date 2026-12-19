/* Builds one self-contained HTML file of the game that plays with no server and no API key.
   The AI is swapped for public/offline.js (simple word matching), and photos are left out,
   so the drawn art shows. Usage: node tools/build-single.js [out.html] */
const fs = require("fs"), path = require("path");
const pub = path.join(__dirname, "..", "public");
const out = process.argv[2] || path.join(__dirname, "..", "dist", "the-enquiry-case1-offline.html");
let html = fs.readFileSync(path.join(pub, "index.html"), "utf8");
const inline = f => "<script>\n" + fs.readFileSync(path.join(pub, f), "utf8").replace(/<\/script/gi, "<\\/script") + "\n</script>";
html = html.replace(/<script src="([\w\/.-]+\.js)"><\/script>/g, (m, f) => {
  if (f === "claude-shim.js") return inline("offline.js");
  if (f === "photos/manifest.js") return "<script>window.PHOTO_FILES = { scene: {}, people: {} };</script>";
  return inline(f);
});
if (/<script src=/.test(html)) throw new Error("a script tag was not inlined");
html = html.replace("<title>", "<!-- Built " + new Date().toISOString().slice(0, 10) + " by tools/build-single.js: offline test copy, no AI. -->\n<title>");
fs.mkdirSync(path.dirname(out), { recursive: true });
fs.writeFileSync(out, html);
console.log("wrote", out, Math.round(html.length / 1024) + " KB");
