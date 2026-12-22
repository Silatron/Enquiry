/* Scores the on-phone question matcher (no Claude) on a list of questions to Tess, asked in order.
   Usage: node tools/score-matcher.js [tests/fixtures/tess-questions.txt] [--quiet]
   Each line: "question | ids that count as right". Lines starting "!put CODE" put evidence first. */
const { JSDOM } = require("jsdom"); const fs = require("fs"), path = require("path");
const pub = path.join(__dirname, "..", "public") + "/";
const file = process.argv.slice(2).find(a => !a.startsWith("--")) || path.join(__dirname, "..", "tests", "fixtures", "tess-questions.txt");
const quiet = process.argv.includes("--quiet");
const html = fs.readFileSync(pub + "index.html", "utf8").replace(/<script src="([\w\/.-]+\.js)"><\/script>/g, (m, f) => f === "claude-shim.js" || f === "photos/manifest.js" ? "" : "<script>" + fs.readFileSync(pub + f, "utf8") + "</script>").replace(/<link[^>]+>/g, "");
const errs = [];
const dom = new JSDOM(html, { runScripts: "dangerously", pretendToBeVisual: true, url: "https://example.test/", beforeParse(w) { w.onerror = m => errs.push(String(m)); w.HTMLMediaElement.prototype.play = function () { return Promise.resolve(); }; w.HTMLMediaElement.prototype.pause = function () {}; w.HTMLMediaElement.prototype.load = function () {}; } });
const w = dom.window, wait = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  for (let i = 0; i < 50 && !(w.__enquiry && w.ENQ_OFFLINE); i++) await wait(100);
  const E = w.__enquiry; E.sample = w.ENQ_OFFLINE; E.openEnquiry(); E.startIV("tess", ""); await wait(300);
  const P = () => E.S.P.tess; let n = 0, right = 0; const misses = [];
  for (const raw of fs.readFileSync(file, "utf8").split("\n")) {
    const line = raw.trim(); if (!line || line.startsWith("#")) continue;
    if (line.startsWith("!put ")) { const c = line.slice(5).trim(); if (!P().shown.includes(c)) P().shown.push(c); if (!E.S.pinned.includes(c)) E.S.pinned.push(c); continue; }
    const [q, exp] = line.split("|").map(x => x.trim()); const ok = exp.split(/\s+/);
    const before = P().hist.length; await E.ask(q); await wait(50);
    const got = P().hist.slice(before).filter(h => h.t === "a").map(h => h.k);
    const hit = got.some(k => ok.includes(k)); n++; if (hit) right++; else misses.push([q, ok.join("/"), got.join(",") || "nothing"]);
    if (!quiet) console.log((hit ? " ok   " : " MISS ") + q + "  ->  " + (got.join(",") || "nothing") + (hit ? "" : "   (wanted " + ok.join(" or ") + ")"));
  }
  console.log("\nscore " + right + "/" + n + " (" + Math.round(100 * right / n) + "%)");
  if (quiet) for (const [q, o, g] of misses) console.log(" MISS " + q + " -> " + g + " (wanted " + o + ")");
  if (errs.length) console.log("page errors:", errs.slice(0, 3));
  process.exit(0);
})();
