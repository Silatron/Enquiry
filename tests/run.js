// Runs every tNN.js check against the game in public/ and sums up.
// Each check prints "ok" / "FAIL" lines and a final "ok N bad M" count.
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const dir = __dirname;
const files = fs.readdirSync(dir).filter(f => /^t\d+[a-z]?\.js$/.test(f)).sort((a, b) => parseInt(a.slice(1)) - parseInt(b.slice(1)) || a.localeCompare(b));
let failed = 0, skipped = 0;
for (const f of files) {
  const src = fs.readFileSync(path.join(dir, f), "utf8");
  if (src.includes('"fixtures","state1.json"') && !fs.existsSync(path.join(dir, "fixtures", "state1.json"))) {
    console.log(`- ${f}: skipped (needs tests/fixtures/state1.json, a saved game that isn't in the repo yet)`); skipped++; continue;
  }
  const r = spawnSync(process.execPath, [path.join(dir, f)], { encoding: "utf8", timeout: 120000 });
  const out = (r.stdout || "") + (r.stderr || "");
  const bad = /\bFAIL\b/.test(out) || /\bbad [1-9]/.test(out) || r.status !== 0 || /Error:/.test(r.stderr || "");
  const m = out.match(/\bok (\d+) bad (\d+)/);
  console.log(`${bad ? "x" : "✓"} ${f}${m ? `: ${m[1]} ok, ${m[2]} bad` : ""}`);
  if (bad) { failed++; console.log(out.split("\n").filter(l => /FAIL|Error|bad [1-9]/.test(l)).slice(0, 15).map(l => "    " + l).join("\n")); }
}
console.log(`\n${files.length - failed - skipped} passed, ${failed} failed, ${skipped} skipped`);
process.exit(failed ? 1 : 0);
