/* Writes review packs: one file per person (who they are, when they can be interviewed, their brief,
   every line they can say and when) plus the fixed facts and what really happened.
   Usage: node tools/transcripts.js <out dir>   (run tools/dialogue-dump.js first so the script is current) */
const fs = require("fs"), path = require("path");
global.window = {};
for (const f of ["data", "followups", "case"]) eval(fs.readFileSync(path.join(__dirname, "..", "public", f + ".js"), "utf8"));
const D = window.CASE_DATA, C = window.CASE;
const out = process.argv[2]; if (!out) throw new Error("give an output folder");
fs.mkdirSync(out, { recursive: true });
const script = fs.readFileSync(path.join(__dirname, "..", "docs", "case1-full-dialogue.md"), "utf8");
const parts = {}; for (const chunk of script.split("\n## ").slice(1)) { const name = chunk.split("\n")[0]; parts[name] = "## " + chunk.trim() + "\n"; }
const OPENS = {
  jordy: "From the start (he found Martin).", tess: "From the start.", nadia: "From the start.", owen: "From the start.", leigh: "From the start (Martin's partner).",
  callum: "Once Tess mentions him, or the gate log, Tess's phone records, Martin's phone, Tess's car exam or the search of her home is in.",
  hine: "Once the valley door-knock comes back, or she rings in.", priya: "Once the player looks at Martin's desk, Priya rings in, or Leigh mentions her.",
  wade: "Once the night shooting permit check comes back.", grant: "Once Martin's phone download is in.", ben: "Once the town bar cameras are in, or Nadia names him."
};
let i = 1;
fs.writeFileSync(path.join(out, "00-case-facts.md"), "# The Enquiry, Case 1: fixed facts and what really happened\n\nEvery character must stay consistent with these. Characters only know their own brief.\n\n## Fixed facts\n\n" + C.FACTS.replace(/^FIXED FACTS \(never contradict\)\n/, "") + "\n\n## What really happened (hidden from the player until the debrief)\n\n" + C.TRUTH.map(([t, x]) => "- **" + t + "** " + x).join("\n") + "\n");
for (const k of Object.keys(D.clips)) {
  const p = C.PEOPLE[k]; const n = String(i++).padStart(2, "0");
  const body = "# " + p.n + "\n\n" + p.role + "\n\n**When the player can interview them:** " + (OPENS[k] || "From the start.") + "\n\n## Character brief (what the AI is told)\n\n" + (D.briefs[k] || "") + "\n\n" + (parts[p.n] || "").replace(/^## .*\n/, "## Every line they can say\n").replace(/\n### /g, "\n### ");
  fs.writeFileSync(path.join(out, n + "-" + k + ".md"), body.replace(/\n{3,}/g, "\n\n"));
}
console.log("wrote", i, "files to", out);
