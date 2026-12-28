/* Writes every line one person can say, with when it plays, any condition and example questions, for an outside test (Gemini).
   Usage: node tools/export-lines.js nadia > nadia-all-responses.txt */
const fs = require("fs"), path = require("path"), pub = path.join(__dirname, "..", "public");
global.window = {}; for (const f of ["data", "case", "followups", "asks"]) require(path.join(pub, f + ".js"));
const who = process.argv[2] || "nadia", W = window, C = W.CASE.PEOPLE[who], D = W.CASE_DATA.clips[who], F = W.FOLLOW[who] || [], A = (W.ASKS || {})[who] || {};
const rec = new Set(fs.readdirSync(path.join(pub, "clips", who)).filter(n => /\.mp3$/.test(n)).map(n => n.replace(/\.mp3$/, "")));
const LAY = { nadia: { 1: "before she admits The Oak Room", 2: "after she admits The Oak Room" } }[who] || {};
const cond = n => { if (!n) return ""; const out = []; for (const [k, v] of Object.entries(n)) {
  if (k === "main") out.push(v[0] === v[1] ? "main story layer " + v[0] + (LAY[v[0]] ? " (" + LAY[v[0]] + ")" : "") : "main story layers " + v[0] + " to " + v[1]);
  else if (k === "rap") out.push("rapport " + v + " or more"); else if (k === "rapMax") out.push("rapport " + v + " or less");
  else if (k === "shown") out.push("only once " + v + " has been put to her"); else if (k === "shownAny") out.push("only once one of " + v.join(", ") + " has been put to her");
  else if (k === "notShown") out.push("only before " + v + " has been put to her"); else if (k === "played") out.push("only after she has said " + v);
  else if (k === "caut") out.push("only after she has been cautioned"); else out.push(k + " " + JSON.stringify(v)); } return out.join("; "); };
const followOf = {}; for (const t of F) for (const p of t.pts) for (const q of p.q) followOf[q[0]] = { t, p, q };
const all = D.map(l => l.id);
const sec = [
  ["GREETING, SMALL TALK AND OPENING", id => /_(GREET|GREET_LAW)$|_ST_/.test(id)],
  ["FREE RECALL (OPEN QUESTIONS)", id => /_FR_/.test(id)],
  ["PLAIN FACTS", id => /_PF_|^N_(LANE|DENY|WHO_ISSUES|CODES|FAN|PEG|PANEL_M|ROOM|NEVER_BACK|LEFT)$/.test(id)],
  ["PEOPLE", id => /_ABOUT_|^N_(MARTIN|TOURS|JORDY|BOOKS|OWEN|OWEN_WHERE|TESS_MARTIN_0)$/.test(id)],
  ["HER PHONE", id => /_PHONE_/.test(id)],
  ["HER STORY BY LAYER (HER LIE ABOUT FRIDAY NIGHT GIVES WAY)", id => /^N_(BBQ|L1|L2|L2_TIMES|L2_WHY|KILL|KILL_2|ACCUSED|ACCUSED_2)$/.test(id)],
  ["EVIDENCE PUT TO HER", id => /^N_(PRINT|PANEL_NAME|SERVO_UTE|MPHONE_TEXT|NOSALE|NHOME_L1|NHOME_L2|NCAR|PCODES|TABLET|GATE_NONE|NPHONE_L2)$/.test(id)],
  ["PRESSURE, CAUTION, DENIAL AND STOCK LINES", id => /_P\d|_LAW_|THREAT|DEAL|WRONG|_YES|_NO$|_NO_2|CURT|DUNNO|NOTSURE|NOREM|TOLD|WHAT_|DIDNT|_ALL_|CAUT/.test(id)],
  ["SILENCE (the game plays these itself when the detective holds a silence)", id => /_SIL_/.test(id)]];
const used = new Set(); let out = [], n = 0;
const entry = (id, mood, line, when, need) => { n++; const ex = (A[id] || []).slice(0, 8);
  out.push(id + "   [" + (rec.has(id) ? "recorded" : "text only") + "]", "  When: " + when);
  const c = cond(need); if (c) out.push("  Condition: " + c);
  if (ex.length) out.push("  Matched to questions like: " + ex.map(x => '"' + x + '"').join(", "));
  out.push("  Says (" + mood + "): " + line, ""); };
for (const [name, test] of sec) { const ids = all.filter(id => !used.has(id) && test(id)); if (!ids.length) continue; out.push("=== " + name + " ===", "");
  for (const id of ids) { used.add(id); const l = D.find(x => x.id === id); entry(id, l.mood, l.line, l.when, (C.need || {})[id]); } }
const rest = all.filter(id => !used.has(id)); if (rest.length) { out.push("=== OTHER ===", ""); for (const id of rest) { const l = D.find(x => x.id === id); entry(id, l.mood, l.line, l.when, (C.need || {})[id]); } }
out.push("=== FOLLOW-UPS (each opens once she has said the statement it follows) ===", "");
for (const t of F) for (const p of t.pts) { out.push("--- " + t.n + ': "' + p.t + '" (opens after ' + p.from.join(" / ") + ") ---", "");
  for (const q of p.q) entry(q[0], q[1], q[3], "Follow-up on " + p.t.toLowerCase() + ": " + q[2], q[4]); }
const head = [`THE ENQUIRY: EVERY LINE ${C.n.toUpperCase()} CAN SAY (Case 1, "The Last Pour")`, `${n} lines. Export from the test copy, ${new Date().toISOString().slice(0, 10)}.`, "",
  `The player questions ${C.n}, ${C.role.replace(/\.$/, "")}, after her boss Martin Kale was found dead from CO2 in the ferment room at Kale Estate winery. Every answer is one of these pre-written lines, picked on the player's phone by matching the question to each line's "When" description and example questions.`, "",
  "HOW TO READ EACH ENTRY", "- id: the line's code. Use it in your test list.", "- Condition: when the line is allowed (rapport is 0-3; \"main story layer\" is how far her lie about Friday night has broken down; follow-ups only play after the statement they dig into).",
  `- Stock lines (${who[0].toUpperCase()}_DUNNO_*, _NOTSURE_*, _NOREM_*, _DIDNT_*, _TOLD_*, _WHAT_*, _ALL_1) are her honest "I don't know" type answers. In your list, write STOCK where one of these is the right answer.`,
  "- NOD means she just nods and waits (for \"okay\", \"right\", or a remark that needs no answer).", "- Text in brackets, like (shrugs), is a stage direction, not spoken.", "- [recorded] lines have a voice and face already; [text only] lines are new and shown as text for now.", ""];
process.stdout.write(head.concat(out).join("\n") + "\n");
