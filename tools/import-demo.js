// Copies the Case 1 demo files from a folder into this repo, and wires in the
// two web-app files (claude-shim.js and photos.js). Safe to run again: it overwrites.
// Usage: npm run import-demo -- /path/to/demo
// Only needed while the demo is still being edited outside the repo. After that, edit public/ directly.
const fs = require("fs");
const path = require("path");
const SRC = process.argv[2];
if (!SRC) { console.error("Usage: npm run import-demo -- /path/to/demo"); process.exit(1); }
const ROOT = path.join(__dirname, "..");
const pub = f => path.join(ROOT, "public", f);
const GAME = ["index.html", "app.js", "case.js", "data.js", "followups.js", "scene.js"];

for (const f of GAME) fs.copyFileSync(path.join(SRC, f), pub(f));

let html = fs.readFileSync(pub("index.html"), "utf8");
if (!html.includes("claude-shim.js")) html = html.replace('<script src="data.js"></script>', '<script src="claude-shim.js"></script>\n<script src="data.js"></script>');
if (!html.includes("photos.js")) html = html.replace('<script src="app.js"></script>', '<script src="photos/manifest.js"></script>\n<script src="photos.js"></script>\n<script src="app.js"></script>');
if (!html.includes("claude-shim.js") || !html.includes("photos.js")) { console.error("Couldn't find the script tags in index.html to wire in the web-app files."); process.exit(1); }
fs.writeFileSync(pub("index.html"), html);

// Tests: point them at public/ instead of the old build folder.
let tests = 0;
for (const f of fs.readdirSync(SRC)) {
  if (!/^t\d+[a-z]?\.js$/.test(f)) continue;
  let s = fs.readFileSync(path.join(SRC, f), "utf8");
  s = s.split('"/home/user/build/"').join('(require("path").join(__dirname,"..","public")+"/")');
  s = s.split('"/home/user/test/state1.json"').join('require("path").join(__dirname,"fixtures","state1.json")');
  fs.writeFileSync(path.join(ROOT, "tests", f), s); tests++;
}

// Design docs and the old one-off clip generator, if present.
const extra = [["clip-production-pack.md", "docs"], ["../case1-full-dialogue.md", "docs"], ["gen_data.py", "tools"]];
for (const [f, dir] of extra) { const from = path.join(SRC, f); if (fs.existsSync(from)) fs.copyFileSync(from, path.join(ROOT, dir, path.basename(f))); }

// The dialogue script generator, pointed at public/.
const dd = path.join(SRC, "dialogue-dump.js");
if (fs.existsSync(dd)) fs.writeFileSync(path.join(ROOT, "tools", "dialogue-dump.js"), fs.readFileSync(dd, "utf8").split('"/home/user/build/"').join('(require("path").join(__dirname,"..","public")+"/")'));

console.log("Imported", GAME.length, "game files and", tests, "tests from", SRC);
