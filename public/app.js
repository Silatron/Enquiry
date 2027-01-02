/* The Enquiry, Case 1 demo. Game engine: clock, team hours, enquiries, board, interviews, case file, reviewer. */
(() => {
const D = window.CASE_DATA, C = window.CASE;
const $ = id => document.getElementById(id);
const el = (tag, cls, txt) => { const e = document.createElement(tag); if (cls) e.className = cls; if (txt != null) e.textContent = txt; return e; };
/* Test link: ?try=tess opens a fresh practice game straight into that interview. It keeps its own save, so a real game is never touched. */
const TRY = ((location.search || "").match(/[?&]try=([a-z]+)/) || [])[1] || window.ENQUIRY_TRY || "";
/* ?try=tess&run=1 is the recorded run-through: the gate log and the service station camera are already on the board, and when you take a break your colleague's interview with Callum comes in. */
const INTRO = /[?&]intro=1\b/.test(location.search || "");
const RUN = !!TRY && /[?&]run=1\b/.test(location.search || "");
/* A fault log for testing on a phone: add &debug=1 to the address and a small log shows what the
   face players, her voice and the mic did, with a button to copy it. */
const DEBUG = /[?&]debug=1/.test(location.search || "");
const dbgLines = [];
function dbg(m) {
  if (!DEBUG) return;
  const d = new Date(), t = d.toTimeString().slice(0, 8) + "." + String(d.getMilliseconds()).padStart(3, "0");
  dbgLines.push(t + " " + m); if (dbgLines.length > 400) dbgLines.shift();
  let box = document.getElementById("dbgBox");
  if (!box && document.body) {
    box = document.createElement("div"); box.id = "dbgBox";
    box.style.cssText = "position:fixed;left:4px;right:4px;bottom:4px;max-height:28vh;overflow:auto;z-index:99;background:rgba(0,0,0,.82);color:#9f9;font:11px/1.3 monospace;padding:4px 6px;border-radius:6px;white-space:pre-wrap";
    const b = document.createElement("button"); b.textContent = "Copy log"; b.style.cssText = "position:sticky;top:0;float:right;font:12px sans-serif;padding:4px 8px";
    b.onclick = e => { e.stopPropagation(); const txt = navigator.userAgent + "\n" + dbgLines.join("\n"); try { navigator.clipboard.writeText(txt).then(() => { b.textContent = "Copied"; }, () => { b.textContent = "Copy failed"; }); } catch (x) { b.textContent = "Copy failed"; } };
    const pre = document.createElement("div"); pre.id = "dbgText"; box.append(b, pre); document.body.append(box);
  }
  const pre = document.getElementById("dbgText"); if (pre) { pre.textContent = dbgLines.slice(-60).join("\n"); box.scrollTop = box.scrollHeight; }
}
const KEY = "enquiry-case1-v1" + (TRY ? "-try" : "");
const DAYS = ["Sat", "Sun", "Mon", "Tue", "Wed", "Thu", "Fri"];
const PEOPLE_ORDER = ["jordy", "tess", "nadia", "owen", "leigh", "callum", "hine", "priya", "wade", "grant", "ben"];
const CLIP = {}; for (const k in D.clips) { CLIP[k] = {}; for (const c of D.clips[k]) CLIP[k][c.id] = c; }
// A quiet nod for a greeting or small talk that no recorded line answers, in place of "I'm not sure".
const NOD = "NOD"; for (const k in CLIP) CLIP[k][NOD] = { id: NOD, mood: "calm", line: "(nods, and waits for your question)", when: "Greeting or small talk that no line answers" };
/* Interview topics: each statement a person makes has its own follow-up clips (followups.js). */
const FOLLOW = window.FOLLOW || {}, PT = {};
for (const k in FOLLOW) {
  PT[k] = {}; const need = C.PEOPLE[k].need = C.PEOPLE[k].need || {};
  for (const tp of FOLLOW[k]) for (const p of tp.pts) {
    PT[k][p.id] = { topic: tp.id, tn: tp.n, t: p.t, from: p.from };
    for (const [id, mood, what, line, nd] of p.q) {
      const clip = { id, mood, line, when: "Follow-up on \u201c" + p.t + "\u201d: " + what, on: p.id, topic: tp.id };
      D.clips[k].push(clip); CLIP[k][id] = clip; if (nd) need[id] = nd;
    }
  }
}
function saidSet(k) { return new Set(S.P[k].hist.filter(h => h.t === "a").map(h => h.k)); }
function stated(k, pid, said) { const p = PT[k] && PT[k][pid]; if (!p) return false; said = said || saidSet(k); return p.from.some(id => said.has(id)); }
/* Witness, person of interest or suspect: nobody is a suspect without a reason. */
const POI = { tess: ["GATE", "TL2", "TL3", "TLIGHT", "OSAW", "CB_OWEN", "HINE", "CB_HINE", "SERVO", "MPHONE", "TPHONE", "MONEY", "CLIENTS", "COMPANY", "PRIYA", "CB_PRIYA", "CALLUM", "PRINT", "TCAR"], owen: ["GATE", "MPHONE", "SHED", "OTHEFT", "OL2", "SERVO", "OCAR", "CS_5"], nadia: ["NCODES", "CB_NADIA", "PANEL", "NKILL"] };
function statusOf(k) { // what the player has decided, plus Suspect once a caution is needed
  const P = S.P[k]; if (P.status === "SUSPECT") return "Suspect";
  if ((S.poiMarks || []).includes(k)) return "Person of interest";
  return "Witness";
}
function poiEv(k) { const why = POI[k]; if (!why) return false; const cc = cleanCodes(); return why.some(c => cc.has(c)); } // hidden, never shown as a label
const sleep = ms => new Promise(r => setTimeout(r, ms));

/* ---------- state ---------- */
let S = null, coach = true, busy = false, cur = null; // cur = person key in interview
function fresh() {
  const P = {};
  for (const k of PEOPLE_ORDER) {
    const c = C.PEOPLE[k];
    P[k] = { rap: c.start, pre: 0, lay: Object.fromEntries(Object.keys(c.lay).map(n => [n, 1])), shown: [], pending: [], hist: [], closedRun: 0, lastTag: "", mood: "calm", flags: [], adopted: [], cautionGiven: false, uncaut: 0, justCautioned: false, recentStock: [], usedExt: [], played: [], probed: [], set: [], inSession: false, sessions: 0, lawyer: false, dumpNC: false, unavail: 0, mode: "", pretextN: 0, freeUsed: false, mentioned: [], warn3: "", sulkyN: 0, over: false, paused: false, timeWeak: false, clock: false };
  }
  return { v: 1, pace: "real", poiMarks: [], phase: "intro", g0: 8 * 60, r0: Date.now(), skip: 0, extra: 0, orders: [], pinned: [], seenDocs: [], alerts: [], scene: { seen: [], walking: false, walks: 0 }, P, marked: [], logged: [], craft: 0, craftLog: [], file: { att: {}, finding: "", weak: "", summary: "" }, reviews: [], sendBacks: 0, wrongNames: 0, outcome: null, bonusDays: 0, wrapDone: false, tab: "board", notes: [], intel: [], intelDone: [], loe: [], jobs: {}, job: null, briefDone: [], clashes: [] };
}
function load() { try { return JSON.parse(localStorage.getItem(KEY)); } catch (e) { return null; } }
function save() { try { checkNewPeople(); localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
/* Nobody is on the People list at the start. Staff come to light from the staff list and sign-in book,
   or from something you've found that names them; Leigh once police have told her as next of kin. */
const gotDoc = c => S.pinned.includes(c) || S.seenDocs.includes(c) || S.orders.some(o => o.id === c && (o.status === "landed" || o.status === "done"));
const LATER = {
  jordy: { n: "Jordy Mason, the cellar hand", ok: () => !!(S.scene && S.scene.met) || gotDoc("STAFF") || gotDoc("GATE") || gotDoc("ROSTER") || S.scene.seen.includes("roster") },
  tess: { n: "Tess Haddon, the events and cellar door manager", ok: () => gotDoc("STAFF") || gotDoc("GATE") || gotDoc("PCODES") },
  nadia: { n: "Nadia Kerr, the winemaker", ok: () => gotDoc("STAFF") || gotDoc("PCODES") },
  owen: { n: "Owen Lisle, the part-time vineyard hand", ok: () => gotDoc("STAFF") || gotDoc("GATE") },
  leigh: { n: "Leigh Morgan, Martin's partner", ok: () => now() >= 10 * 60 },
  callum: { n: "Callum Haddon, Tess's husband", ok: () => (S.P.tess.played || []).some(id => CLIP.tess[id] && /Callum/.test(CLIP.tess[id].line)) || ["GATE", "TPHONE", "MPHONE", "TCAR", "THOME"].some(c => S.pinned.includes(c) || S.seenDocs.includes(c)) },
  hine: { n: "Hine Walker, the neighbour", ok: () => S.seenDocs.includes("DOORKNOCK") || (S.intel || []).some(i => i.id === "CB_HINE") },
  wade: { n: "Wade Corrigan, who holds the night shooting permit", ok: () => S.pinned.includes("HUNT") || S.seenDocs.includes("HUNT") },
  grant: { n: "Grant Whitfield, the buyer", ok: () => S.pinned.includes("MPHONE") || S.seenDocs.includes("MPHONE") },
  ben: { n: "Ben Arlo, Nadia's companion at The Oak Room", ok: () => S.pinned.includes("BARS") || S.seenDocs.includes("BARS") || S.logged.some(l => l.code === "NBAR") || (S.P.nadia.played || []).some(id => /Arlo/.test((CLIP.nadia[id] || {}).line || "")) },
  priya: { n: "Priya Nair, the accountant", ok: () => S.scene.seen.includes("office") || (S.intel || []).some(i => i.id === "CB_PRIYA") || (S.P.leigh && (S.P.leigh.played || []).includes("L_WORRY")) || (S.P.leigh && (S.P.leigh.played || []).some(id => /^L_F_MONEY/.test(id))) }
};
function checkNewPeople() {
  if (!S || !S.P || !S.scene) return;
  const first = !S.known; S.known = S.known || [];
  const fresh = [];
  for (const k in LATER) if (!S.known.includes(k) && LATER[k].ok()) { S.known.push(k); fresh.push(LATER[k].n); }
  if (!first && fresh.includes(LATER.leigh.n)) { fresh.splice(fresh.indexOf(LATER.leigh.n), 1); setTimeout(() => alert_("Leigh Morgan, Martin's partner, has driven down from the city. She's been told, and she's at the estate gate asking to speak to whoever is in charge."), 0); }
  if (!first && fresh.length) setTimeout(() => toast("You can now interview " + (fresh.length > 1 ? fresh.slice(0, -1).join(", ") + " and " + fresh[fresh.length - 1] : fresh[0]) + "."), 0);
}

/* ---------- time ---------- */
const now = () => S.g0 + (Date.now() - S.r0) / 60000 + S.skip, outerNow = now;
function fmt(t, short) { t = Math.floor(t); const d = Math.floor(t / 1440), m = t % 1440; const hh = String(Math.floor(m / 60)).padStart(2, "0"), mm = String(m % 60).padStart(2, "0"); return (short ? "" : "Day " + (d + 1) + " ") + DAYS[d % 7] + " " + hh + ":" + mm; }
function night(t) { const d = Math.floor(t / 1440), m = t - d * 1440; if (m >= 22 * 60) return (d + 1) * 1440 + 7 * 60; if (m < 7 * 60) return d * 1440 + 7 * 60; return t; }
const nextMorning = t => { const d = Math.floor(t / 1440), m = t - d * 1440; return m < 7 * 60 ? d * 1440 + 420 : (d + 1) * 1440 + 420; };

/* ---------- hours ---------- */
const total = () => 42 + S.extra;
function used() { let u = 0; for (const o of S.orders) if (o.status !== "refused") u += o.h; for (const n of S.notes) u += n.h || 0; return u; }
const left = () => total() - used();
function spend(h, why) { S.notes.push({ h, why, at: now() }); }

/* ---------- board ---------- */
const contam = () => !!(S.scene && S.scene.contam);
const PHONE_PIN = "032011";
const AUTH = { consent: "Consent from Martin's partner, Leigh Morgan", warrant: "Search warrant (duty boss)", power: "Look through it now, no warrant (risky)" };
const phoneOrder = () => S.orders.find(o => o.id === "MPHONE" && o.status !== "refused");
/* The winery recorder keeps about 48 hours: Friday night is gone from Sunday afternoon (Day 2, 16:00). */
const WCAM_GONE = 1440 + 16 * 60;
const docOf = c => {
  if (c === "PRINT" && contam()) return S.pinned.includes("PRINTPHOTO") ? C.DOCS.PRINTC : C.DOCS.PRINTX;
  if (c === "MPHONE") { const o = phoneOrder(), d = C.DOCS.MPHONE; if (!o || !o.auth) return d;
    const how = (o.auth === "consent" ? "with signed consent from Leigh Morgan" : o.auth === "warrant" ? "under a search warrant" : "with no consent or warrant") + (o.reAuth ? ", re-examined" : "");
    return { ...d, src: "Phone download, " + how, text: d.text + (o.auth === "power" ? "\n\nSearched with no consent or warrant. Seizing the phone at the scene was fine, but looking through it is a search of its own. Expect the defence to call it unlawful, and the judge to weigh whether to keep it out." : o.reAuth ? "\n\nFirst looked through with no consent or warrant, then re-examined " + (o.auth === "consent" ? "with Leigh Morgan's consent." : "under a search warrant.") : "") }; }
  if (c === "WCAM") { const o = S.orders.find(x => x.id === "WCAM" && x.status !== "refused"); if (o && o.at > WCAM_GONE) return C.DOCS.WCAMX; }
  const jb = c === "SERVO" ? S.jobs && S.jobs.CCTV_SERVO : c === "BARS" ? S.jobs && S.jobs.CCTV_BARS : null;
  if (jb && jb.got && !S.orders.some(o => o.id === c)) return { ...C.DOCS[c], src: "Your own review of the footage" };
  return C.DOCS[c];
};
function cleanCodes() {
  const s = new Set(S.pinned);
  if (contam() && !S.pinned.includes("PRINTPHOTO")) s.delete("PRINT");
  if (docOf("WCAM") === C.DOCS.WCAMX) s.delete("WCAM");
  for (const l of S.logged) if (l.code && !l.taint) {
    if (l.code === "HINE" && S.P.hine.timeWeak) continue;
    s.add(l.code);
  }
  return s;
}
function boardItems() { // everything that can be put to a person or attached to the file
  const out = [];
  for (const c of S.pinned) { const d = docOf(c); out.push({ code: c, n: d.n, brief: d.brief, kind: "doc", taint: c === "PRINT" && contam() && !S.pinned.includes("PRINTPHOTO") ? "scene not secured, no photo" : undefined }); }
  const seen = new Set();
  for (const l of S.logged) if (l.code && !seen.has(l.code + (l.taint ? "x" : ""))) { seen.add(l.code + (l.taint ? "x" : "")); const st = C.STATE[l.code] || { n: l.text, brief: "" }; out.push({ code: l.code, n: st.n, brief: st.brief, kind: "stmt", taint: l.taint, text: l.text }); }
  return out;
}

/* ---------- alerts ---------- */
function alert_(text, opts = {}) { S.alerts.unshift({ at: opts.at != null ? opts.at : now(), text, doc: opts.doc || null, read: false, id: Math.random().toString(36).slice(2) }); toast(text); notifyLater(text); }
function toast(t) { const h = $("toastHost"); h.replaceChildren(); const d = el("div", "toast", t.length > 140 ? t.slice(0, 137) + "..." : t); d.setAttribute("role", "status"); h.appendChild(d); clearTimeout(toast.tm); toast.tm = setTimeout(() => h.replaceChildren(), 4200); }

/* ---------- event loop: lands results, approvals, reviews ---------- */
function tick(silent) {
  if (!S || S.phase === "intro") return;
  checkNewPeople();
  const t = now(); let changed = false;
  const ev = [];
  for (const o of S.orders) {
    if (o.status === "asking" && o.decideAt <= t) ev.push([o.decideAt, () => decide(o)]);
    if (o.status === "running" && o.due <= t) ev.push([o.due, () => land(o)]);
  }
  for (const r of S.reviews) if (!r.done && r.at <= t) ev.push([r.at, () => deliverReview(r)]);
  if (!S.wrapDone && t >= 21.5 * 60 && S.phase === "open") ev.push([21.5 * 60, wrap]);
  S.intel = S.intel || []; S.intelDone = S.intelDone || [];
  S.briefDone = S.briefDone || []; S.jobs = S.jobs || {}; S.poiMarks = S.poiMarks || [];
  worldTick(t, ev);
  if (S.phase === "open") for (const b of C.BRIEFINGS) if (!S.briefDone.includes(b.id) && b.at <= t) ev.push([b.at, () => briefing(b)]);
  if (S.phase === "open") for (const it0 of C.INTEL) { const at = ((S.media || {}).intelAt || {})[it0.id] ?? it0.at, it = { ...it0, at }; if (!S.intelDone.includes(it.id) && it.at <= t) ev.push([it.at, () => intel(it)]); }
  if (S.phase === "open" && !S.lowHrs && !S.outcome && left() < 2 && !S.reviews.some(r => r.kind === "file")) { S.lowHrs = 1; ev.push([t, () => alert_("Duty boss: the team is almost out of hours. Put your file to DS Rowe with what you've got. If it comes back, you'll get more time to close the gaps.", { at: t })]); }
  if (S.bonusDays > 0 && S.bonusAt && S.bonusAt <= t) ev.push([S.bonusAt, () => { S.extra += 8; S.bonusDays--; S.bonusAt = S.bonusDays > 0 ? S.bonusAt + 1440 : 0; alert_("Duty boss: you have 8 more team hours today to work through DS Rower's list.", { at: S.bonusAt || t }); }]);
  ev.sort((a, b) => a[0] - b[0]);
  for (const [, f] of ev) { f(); changed = true; }
  if (changed) { save(); if (!silent) renderAll(); flushNotify(); }
  renderClock();
}
/* ---------- the world moves on (Steve, 2 Jan): people act if the detective is slow. Nothing warns the player. ---------- */
const WORLD = [
  // Tess deletes Snapz and Loopr on Sunday afternoon, unless a request for her accounts (which sends a preservation request) already went in
  { id: "tsoc_gone", at: 1440 + 14 * 60 + 2, skip: () => S.orders.some(o => o.id === "TSOC") },
  // Owen sells the Reserve at the rugby club on Sunday evening, unless his car or his home is already in hand
  { id: "wine_gone", at: 1440 + 18 * 60, skip: () => S.orders.some(o => ["OCAR", "OHOME"].includes(o.id) && o.status !== "refused") }
];
function worldTick(t, ev) { S.world = S.world || {}; if (S.phase !== "open") return; for (const w of WORLD) if (!(w.id in S.world) && w.at <= t) ev.push([w.at, () => { S.world[w.id] = w.skip() ? 0 : w.at; }]); }
const worldDid = id => !!(S.world && S.world[id]);
/* ---------- information received: call-backs and Crime Stoppers ---------- */
function heardCode(k, code) {
  return (S.P[k].played || []).some(id => (C.POINTS[id] || []).some(p => p[2] === code)) || S.logged.some(l => l.code === code) || S.marked.some(m => m.code === code) || S.pinned.includes(code);
}
const seenBy = k => S.P[k].hist.some(h => h.t === "a");
/* A call-back only comes when the person's key point never came out. */
const CALLBACK = {
  CB_HINE: () => !S.closedAcc && !S.orders.some(o => o.id === "DOORKNOCK" && o.status !== "refused") && !seenBy("hine"),
  CB_NADIA: () => seenBy("nadia") && !heardCode("nadia", "NCODES"),
  CB_OWEN: () => seenBy("owen") && !heardCode("owen", "OSAW"),
  CB_PRIYA: () => !S.closedAcc && !heardCode("priya", "PRIYA"),
  CB_JORDY: () => seenBy("jordy") && !heardCode("jordy", "PEG")
};
function intel(it) {
  S.intelDone.push(it.id);
  if (S.outcome) return;
  if (it.kind === "call" && !(CALLBACK[it.id] && CALLBACK[it.id]())) return;
  S.intel.push({ id: it.id, at: it.at, kind: it.kind, who: it.who || "" });
  const d = C.DOCS[it.id];
  alert_(it.kind === "tip" ? "Crime Stoppers has passed on a new tip." : d.n + ". " + d.brief, { doc: it.id, at: it.at });
}
/* ---------- morning briefings: a job of your own for the day ---------- */
const jobDone = id => !!(S.jobs && S.jobs[id] && S.jobs[id].done);
function jobFor(b) {
  for (const id of b.order) {
    if (jobDone(id)) continue;
    const j = C.JOBS[id];
    if (j.kind === "attend") continue; // you search cars yourself now, so there is no exam to attend
    if (j.code && (S.pinned.includes(j.code) || S.orders.some(o => o.id === j.code && o.status !== "refused"))) continue;
    return { id };
  }
  return null;
}
function jobName(job) {
  if (!job) return "";
  if (job.order) { const o = S.orders.find(x => x.id === job.order); return "Attend the " + (o ? o.n.replace(/^Vehicle exam: /, "vehicle exam of ") : "vehicle exam"); }
  return C.JOBS[job.id].n;
}
function briefing(b) {
  S.briefDone.push(b.id);
  if (S.outcome || S.closedAcc) return;
  const landed = S.orders.filter(o => o.status === "landed" && o.landedAt > b.at - 14 * 60 && o.landedAt <= b.at).length;
  const running = S.orders.filter(o => o.status === "running" && o.due > b.at).length;
  const carry = S.job && !jobDone(S.job.id) ? S.job : null;
  const job = carry || jobFor(b);
  S.job = job ? { ...job, at: carry ? carry.at : b.at } : null;
  const day = fmt(b.at).replace(/^Day \d+ /, "");
  alert_("Morning briefing, " + day + ". " + (landed ? landed + " result" + (landed > 1 ? "s" : "") + " came in overnight. " : "") + (running ? running + " request" + (running > 1 ? "s are" : " is") + " still with the teams. " : "") + left() + " team hours left. " + (job ? (carry ? "Your job from yesterday is still open: " : "Your job today: ") + jobName(S.job).toLowerCase() + ". It's on the whiteboard." : "No job for you today. Carry on with your own lines of enquiry."), { at: b.at });
}
function startJob() {
  const job = S.job; if (!job || jobDone(job.id)) return;
  const j = C.JOBS[job.id];
  if (j.kind === "cctv") return jobCCTV(job.id);
  if (j.kind === "vehicle") return jobVehicle(job.id);
  if (j.kind === "attend") return jobAttend(job);
}
/* A camera frame with no caption: footage when it's been made, otherwise a drawn still. The player decides what they see. */
function cctvVehicle(L) {
  const c = L.c || "#888", f = L.dir === "town" ? 1 : -1, x0 = L.dir === "town" ? 210 : 110;
  const g = (inner) => '<g transform="translate(' + x0 + ' 118) scale(' + f + ' 1)">' + inner + '</g>';
  const lights = (n, y, sp) => n === 1 ? '<circle cx="' + sp + '" cy="' + y + '" r="5" fill="#fff7d0"/><path d="M' + sp + ' ' + y + ' l60 -10 v22z" fill="#fff7d0" opacity=".25"/><circle cx="' + (sp - 16) + '" cy="' + y + '" r="4" fill="#3a3a3a"/>' : '<circle cx="' + sp + '" cy="' + y + '" r="5" fill="#fff7d0"/><circle cx="' + (sp - 16) + '" cy="' + y + '" r="4.5" fill="#fff7d0"/><path d="M' + sp + ' ' + y + ' l70 -12 v26z" fill="#fff7d0" opacity=".25"/>';
  const night = L.night, hl = night ? lights(L.l || 2, -6, 44) : "";
  if (L.v === "convoy") return [0, 1, 2, 3].map(i => '<g transform="translate(' + (40 + i * 70) + ' 120) scale(.55)"><rect x="-40" y="-20" width="80" height="22" rx="8" fill="' + ["#777", "#a33", "#335", "#bbb"][i] + '"/><circle cx="-24" cy="4" r="8" fill="#111"/><circle cx="24" cy="4" r="8" fill="#111"/></g>').join("");
  if (L.v === "bike") return g('<circle cx="-14" cy="4" r="9" fill="#111"/><circle cx="18" cy="4" r="9" fill="#111"/><path d="M-14 4 L2 -12 L18 4" stroke="' + c + '" stroke-width="5" fill="none"/>' + (night ? '<circle cx="24" cy="-10" r="4" fill="#fff7d0"/>' : ''));
  if (L.v === "tanker") return g('<rect x="-70" y="-30" width="100" height="30" rx="14" fill="' + c + '"/><rect x="32" y="-30" width="30" height="30" rx="4" fill="#556"/><circle cx="-52" cy="4" r="9" fill="#111"/><circle cx="-20" cy="4" r="9" fill="#111"/><circle cx="46" cy="4" r="9" fill="#111"/>' + hl);
  const body = L.v === "ute" ? '<path d="M-48 -2 v-14 h46 v-14 h26 l16 14 h8 v14z" fill="' + c + '"/>' + (L.sign ? '<rect x="-2" y="-24" width="20" height="8" fill="#3d6b2f"/>' : '')
    : L.v === "4wd" ? '<path d="M-50 -2 v-16 h44 v-16 h30 l14 16 h10 v16z" fill="' + c + '"/><rect x="-48" y="-30" width="34" height="14" fill="#555"/>' + (L.bar ? '<rect x="-4" y="-40" width="30" height="5" fill="#aaa"/>' : '')
    : L.v === "hatch" ? '<path d="M-36 -2 v-14 l14 -14 h34 l14 14 h8 v14z" fill="' + c + '"/>'
    : '<path d="M-46 -2 v-12 l14 -4 l12 -12 h34 l14 12 h14 v16z" fill="' + c + '"/>' + (L.taxi ? '<rect x="-6" y="-36" width="16" height="6" fill="#e6c02a"/>' : '') + (L.police ? '<rect x="-8" y="-36" width="22" height="6" fill="#2a5bd7"/><rect x="3" y="-36" width="11" height="6" fill="#d72a2a"/>' : '');
  return g(body + '<circle cx="-26" cy="0" r="8" fill="#111"/><circle cx="22" cy="0" r="8" fill="#111"/>' + hl) + (L.glare ? '<ellipse cx="' + (x0 + 30 * f) + '" cy="110" rx="70" ry="40" fill="#fff" opacity=".55"/>' : '');
}
function cctvStill(j, fr) {
  const L0 = (j.look || {})[fr[0]] || {}, hh = +fr[0].slice(4, 6), night = hh >= 19 || hh < 7, L = { ...L0, night };
  const w = el("div", "cctv-pic");
  if (j.code === "SERVO") {
    w.innerHTML = '<svg viewBox="0 0 320 180" aria-hidden="true"><rect width="320" height="180" fill="' + (night ? "#0d1014" : "#8fa0a8") + '"/><rect y="105" width="320" height="40" fill="' + (night ? "#1b1e22" : "#555b60") + '"/><path d="M0 125 H320" stroke="' + (night ? "#444" : "#ddd") + '" stroke-dasharray="14 10" stroke-width="2"/>' + cctvVehicle(L) + '<rect width="320" height="180" fill="url(#n)" opacity=".15"/></svg>';
  } else {
    const pics = (window.PHOTO_FILES || {}).people || {};
    w.classList.add("cctv-bar");
    for (const k of L.who || []) { const f = el("div", "cctv-face"); if (k !== "?" && pics[k]) { f.style.backgroundImage = "url(" + pics[k] + ")"; } else f.classList.add("anon"); w.append(f); }
    if (L.door) w.append(el("span", "cctv-tag", L.door === "back" ? "\u21e5" : L.door === "in" ? "\u2192" : "\u2190"));
  }
  w.append(el("span", "cctv-ts", (j.code === "SERVO" ? "VALLEY RD SERVICE CAM3  " : (L.cam === "settlers" ? "SETTLERS ARMS CAM 1  " : "OAK ROOM BAR 2  ")) + fr[0].toUpperCase()));
  w.setAttribute("role", "img"); w.setAttribute("aria-label", "Camera frame, " + fr[0]);
  return w;
}
function jobCCTV(id) {
  const j = C.JOBS[id], picks = new Set(), notes = {};
  sheet(b => {
    b.append(el("h2", null, j.n)); b.append(el("p", null, j.ask)); b.append(el("p", "muted", j.note + " Tick each frame you want in your log, and say what you see."));
    const box = el("div", "cctv");
    j.frames.forEach((f, i) => {
      const row = el("div", "cctv-frame"); const lab = el("label", "row"); const cb = el("input"); cb.type = "checkbox";
      const nt = el("input"); nt.type = "text"; nt.placeholder = "What you see"; nt.maxLength = 120; nt.hidden = true; nt.setAttribute("aria-label", "Your note on the frame at " + f[0]); nt.oninput = () => { notes[i] = nt.value.trim(); };
      cb.onchange = () => { cb.checked ? picks.add(i) : picks.delete(i); nt.hidden = !cb.checked; if (cb.checked) nt.focus(); };
      lab.append(cb, el("span", "cctv-time", f[0])); row.append(lab);
      const vk = (j.code === "BARS" ? "bars" : j.code.toLowerCase()) + "-" + f[0].toLowerCase().replace(/[^a-z0-9]/g, "") + "-video";
      const vsrc = ((window.PHOTO_FILES || {}).evidence || {})[vk];
      if (vsrc) { const vd = el("video"); vd.src = vsrc; vd.className = "cctv-vid"; vd.controls = true; vd.muted = true; vd.playsInline = true; vd.preload = "metadata"; vd.style.cssText = "width:100%;max-width:420px;border-radius:6px;margin:2px 0 6px;background:#000;display:block"; row.append(vd); }
      else row.append(cctvStill(j, f));
      row.append(nt); box.append(row);
    });
    b.append(box);
    const r = el("div", "row"); const done = el("button", "btn", "Finish review"); done.onclick = () => finishCCTV(id, [...picks], notes);
    const later = el("button", "btn2", "Later"); later.onclick = closeSheet; r.append(done, later); b.append(r);
  });
}
function finishCCTV(id, picks, notes) {
  notes = notes || {}; picks = picks.slice().sort((a, b) => a - b); const j = C.JOBS[id], fl = picks.map(i => j.frames[i]);
  const must = j.frames.filter(f => f[2] === "must"), noise = fl.filter(f => !f[2]).length;
  const tooMany = noise > 4, got = must.every(f => fl.includes(f)) && !tooMany;
  S.jobs[id] = { done: true, at: now(), flagged: picks.map(i => j.frames[i][0] + ": " + (notes[i] || "flagged, no note")), flaggedAt: fl.map(f => f[0]), martin: fl.some(f => f[2] === "martin"), got, tooMany };
  if (got && !S.pinned.includes(j.code)) { S.pinned.push(j.code); markSeen(j.code); }
  closeSheet();
  alert_("You've finished the " + (id === "CCTV_SERVO" ? "service station footage" : "bar footage") + " and logged " + fl.length + " frame" + (fl.length === 1 ? "" : "s") + "." + (tooMany ? " You flagged nearly everything, so the log doesn't single anything out." : got ? " It's pinned to the board." : " Your log is on the whiteboard."));
  skip(j.mins);
}
function jobVehicle(id) { const cid = Object.keys(CARS).find(k => CARS[k].job === id); if (cid) return openCarSearch(cid); }
/* ---------- vehicle searches the player does by hand (public/searches.js) ---------- */
const CARS = (window.SEARCHES || {}).CARS || {}, HOMES = (window.SEARCHES || {}).HOMES || {};
const searchDef = id => CARS[id] || HOMES[id];
const itemsOf = def => def.places.flatMap(p => p.items ? p.items : (p.spots || []).filter(x => x.item).map(x => x.item));
const placeOfItem = (def, iid) => def.places.find(p => (p.items || (p.spots || []).filter(x => x.item).map(x => x.item)).some(i => i.id === iid));
function carSt(id) { S.search = S.search || {}; return S.search[id] = S.search[id] || { opened: [], photos: [], seized: [], done: false }; }
function carPic(id, pl) { return ((window.PHOTO_FILES || {}).search || {})[id.toLowerCase() + "-" + (pl.pic || pl.id)] || ""; }
function carArt(car, pl) {
  const c = car.colour || "#888", k = pl.id, s = (b) => '<svg viewBox="0 0 300 200" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice"><rect width="300" height="200" fill="#2b2d30"/>' + b + '<rect width="300" height="200" fill="url(#v)" opacity=".0"/></svg>';
  const seat = (x) => '<path d="M' + x + ' 190 v-70 q0 -40 30 -45 h20 q30 5 30 45 v70z" fill="#4a4d52" stroke="#222"/><rect x="' + (x + 12) + '" y="40" width="56" height="34" rx="12" fill="#55585e"/>';
  if (k === "outside" || k === "lights") return s('<rect y="150" width="300" height="50" fill="#3a3c3f"/><path d="M40 140 q10 -50 60 -55 h80 q40 5 70 50 l10 5 v20 h-230z" fill="' + c + '" stroke="#111"/><path d="M110 92 h60 q25 5 40 40 h-110z" fill="#9fb3c4" opacity=".6"/><circle cx="85" cy="165" r="18" fill="#111"/><circle cx="215" cy="165" r="18" fill="#111"/>' + (k === "lights" ? '<circle cx="262" cy="140" r="7" fill="#fff6c8"/><path d="M262 133 L300 115 V165 L262 147z" fill="#fff6c8" opacity=".35"/><circle cx="246" cy="140" r="6" fill="#333"/>' : ''));
  if (k === "boot" || k === "cases") return s('<rect x="30" y="40" width="240" height="150" fill="#1e1f21" stroke="#555"/><rect x="40" y="120" width="220" height="70" fill="#3b3d41"/>' + (k === "cases" ? '<g fill="#b8956a" stroke="#6b5232">' + [0, 1, 2].map(i => '<rect x="' + (55 + i * 65) + '" y="95" width="60" height="45"/><rect x="' + (55 + i * 65) + '" y="140" width="60" height="45"/>').join("") + '</g>' : '<rect x="60" y="100" width="70" height="40" fill="#6d5a45"/><rect x="160" y="110" width="80" height="30" fill="#5c6b7a"/>'));
  if (k === "spare") return s('<rect x="30" y="40" width="240" height="150" fill="#1e1f21"/><circle cx="150" cy="115" r="62" fill="#111" stroke="#444" stroke-width="8"/><circle cx="150" cy="115" r="26" fill="#777"/><rect x="190" y="150" width="70" height="40" rx="6" fill="#ddd" opacity=".55"/>');
  if (k === "glove" || k === "glovebox") return s('<rect x="20" y="30" width="260" height="70" fill="#3c3e42"/><path d="M60 100 h180 l-15 70 h-150z" fill="#26272a" stroke="#555"/><rect x="85" y="120" width="70" height="35" fill="#cfc8b8"/><rect x="165" y="125" width="50" height="25" fill="#8a8f96"/>');
  if (k === "console" || k === "cab") return s('<rect x="110" y="40" width="80" height="150" rx="10" fill="#333539" stroke="#555"/><rect x="122" y="60" width="56" height="90" rx="6" fill="#1b1c1e"/>' + seat(20) + seat(200));
  if (k === "dwell") return s('<rect x="40" y="70" width="220" height="120" rx="8" fill="#151617"/><rect x="120" y="30" width="20" height="70" fill="#555"/><rect x="170" y="40" width="30" height="50" fill="#555"/>' + (car.owner === "tess" ? '<path d="M120 150 q30 -20 70 -5 q20 15 -10 30 q-40 10 -60 -25z" fill="#5a1a33" opacity=".85"/>' : ''));
  if (k === "back" && car.shape === "ute") return s('<rect x="20" y="70" width="260" height="120" fill="#7c8288" stroke="#444"/><rect x="40" y="110" width="60" height="40" fill="#3d3a33"/><circle cx="200" cy="140" r="30" fill="none" stroke="#2f6b3a" stroke-width="8"/>');
  if (k === "back") return s('<rect x="20" y="70" width="260" height="110" rx="14" fill="#4a4d52"/><rect x="20" y="40" width="260" height="40" rx="10" fill="#55585e"/><rect x="40" y="95" width="70" height="40" fill="#cfc8b8"/>');
  if (k === "pockets" || k === "diary") return s('<rect x="20" y="40" width="260" height="140" fill="#3a3c40"/><path d="M40 120 h220 v45 h-220z" fill="#222326" stroke="#555"/>');
  if (k === "tray") return s('<rect x="20" y="70" width="260" height="120" fill="#7c8288" stroke="#444"/>');
  return s(seat(40) + seat(180) + '<rect y="185" width="300" height="15" fill="#151617"/>');
}
function carDiagram(car, onPick) {
  const ute = car.shape === "ute", wrap = el("div", "cs-diagram");
  wrap.innerHTML = '<svg viewBox="0 0 160 300" aria-hidden="true"><rect x="20" y="10" width="120" height="280" rx="40" fill="' + car.colour + '" stroke="#111" stroke-width="3"/><rect x="34" y="56" width="92" height="30" rx="8" fill="#9fb3c4" opacity=".7"/>' + (ute ? '<rect x="28" y="170" width="104" height="112" rx="6" fill="#7c8288" stroke="#333"/>' : '<rect x="38" y="232" width="84" height="22" rx="6" fill="#9fb3c4" opacity=".6"/>') + '</svg>';
  const Z = ute ? { glove: [26, 31], front: [62, 31], console: [44, 43], back: [50, 76] } : { glove: [26, 33], front: [64, 33], console: [45, 46], back: [50, 64], boot: [50, 86] };
  for (const pl of car.places.filter(p => p.zone && p.zone !== "outside")) {
    const pos = Z[pl.zone] || [50, 50]; const b = el("button", "cs-zone", pl.n); b.type = "button";
    b.style.left = pos[0] + "%"; b.style.top = pos[1] + "%"; b.onclick = () => onPick(pl); wrap.append(b);
  }
  return wrap;
}
/* A short cut scene the first time a car is opened. Uses, in order: a video (public/clips/cutscene/<CAR>.mp4),
   a still made for it (public/photos/search/<car>-cut.jpg), or the car's own outside picture. A still gets a slow
   push-in and a made-up sound (siren, tow winch or gravel), so it costs nothing to make. */
function cutSound(kind) {
  try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const t0 = actx.currentTime, out = actx.createGain(); out.gain.value = 0.18; out.connect(actx.destination);
    const noise = (dur, f, q, vol, at) => { const n = Math.floor(actx.sampleRate * dur), b = actx.createBuffer(1, n, actx.sampleRate), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = Math.random() * 2 - 1; const src = actx.createBufferSource(); src.buffer = b; const bp = actx.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = f; bp.Q.value = q; const g = actx.createGain(); g.gain.setValueAtTime(0, t0 + at); g.gain.linearRampToValueAtTime(vol, t0 + at + 0.05); g.gain.linearRampToValueAtTime(0, t0 + at + dur); src.connect(bp); bp.connect(g); g.connect(out); src.start(t0 + at); };
    const thump = at => noise(0.18, 120, 0.8, 1.2, at);
    if (kind === "siren") { const o = actx.createOscillator(), g = actx.createGain(); o.type = "sawtooth"; for (let k = 0; k < 3; k++) { o.frequency.setValueAtTime(650, t0 + k * 0.5); o.frequency.linearRampToValueAtTime(1350, t0 + k * 0.5 + 0.25); o.frequency.linearRampToValueAtTime(650, t0 + k * 0.5 + 0.5); } g.gain.setValueAtTime(0.25, t0); g.gain.linearRampToValueAtTime(0, t0 + 1.6); o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + 1.7); noise(2.2, 400, 0.5, 0.35, 0.6); thump(3.1); }
    else if (kind === "winch") { const o = actx.createOscillator(), g = actx.createGain(); o.type = "square"; o.frequency.setValueAtTime(90, t0); o.frequency.linearRampToValueAtTime(140, t0 + 4); g.gain.setValueAtTime(0.0, t0); g.gain.linearRampToValueAtTime(0.12, t0 + 0.4); g.gain.linearRampToValueAtTime(0, t0 + 4.2); o.connect(g); g.connect(out); o.start(t0); o.stop(t0 + 4.3); thump(4.6); }
    else { noise(2.5, 2500, 0.7, 0.5, 0); thump(2.9); thump(3.6); }
  } catch (e) {}
}
function carCutScene(id, then) {
  const car = CARS[id], st = carSt(id); if (!car || !car.cut || st.cut) return then();
  st.cut = 1; save();
  const v = ((((window.PHOTO_FILES || {}).clips || {}).cutscene || {})[id] || {}).v;
  sheet(box => {
    const go = () => { const m = box.querySelector("video"); if (m) try { m.pause(); } catch (e) {} closeSheet(); then(); };
    if (v) { const m = el("video", "cut-vid"); m.src = v; m.playsInline = true; m.setAttribute("playsinline", ""); m.autoplay = true; m.onended = go; m.style.cssText = "width:100%;border-radius:8px;background:#000;display:block"; box.append(m); }
    else { const out = car.places.find(p => p.zone === "outside"), pic = carPic(id, { id: "cut" }) || (out && carPic(id, out)); const f = el("div", "cut-ph");
      if (pic) { const im = el("img", "cut-push"); im.src = pic; im.alt = car.n; f.append(im); } else if (out) f.innerHTML = carArt(car, out);
      box.append(f); cutSound(car.cutSound); }
    box.append(el("p", "muted", car.cut));
    const r = el("div", "row"); const b = el("button", "btn", v ? "Skip" : "Continue"); b.onclick = go; r.append(b); box.append(r);
  });
}
function openCarSearch(id) {
  const car0 = CARS[id]; if (!car0) return;
  if (car0.cut && !carSt(id).cut) return carCutScene(id, () => openCarSearch(id));
  const car = car0;
  const st = carSt(id); const itemOf = iid => { for (const p of car.places) for (const it of p.items) if (it.id === iid) return it; return null; };
  const mark = pl => { if (!st.opened.includes(pl.id)) { st.opened.push(pl.id); save(); } };
  sheet(box => {
    const home = () => {
      box.replaceChildren();
      box.append(el("h2", null, car.n), el("p", "muted", car.intro));
      const out = car.places.find(p => p.zone === "outside");
      box.append(carDiagram(car, place));
      const r0 = el("div", "row"); if (out) { const ob = el("button", "btn2", "Walk round the outside"); ob.onclick = () => place(out); r0.append(ob); } box.append(r0);
      const looked = car.places.filter(p => st.opened.includes(p.id)).map(p => p.n);
      box.append(el("p", "muted", looked.length ? "You've looked at: " + looked.join(", ") + "." : "You haven't opened anything yet."));
      const sz = st.seized.map(itemOf).filter(Boolean);
      if (sz.length) { box.append(el("h3", null, "Seized")); const ul = el("ul", "list"); for (const it of sz) ul.append(el("li", null, it.n)); box.append(ul); }
      const r = el("div", "row"); const fin = el("button", "btn", st.done ? "Done" : "Finish the search"); fin.onclick = () => finishCarSearch(id);
      const lat = el("button", "btn2", "Leave it for now"); lat.onclick = () => { save(); closeSheet(); renderAll(); }; r.append(fin, lat); box.append(r);
    };
    const place = pl0 => {
      const pl = mediaView(id, pl0); mark(pl); box.replaceChildren();
      const fr = el("div", "svclose"); const pic = carPic(id, pl);
      if (pic) { fr.style.backgroundImage = "url(" + pic + ")"; fr.style.backgroundSize = "cover"; fr.style.backgroundPosition = "50% 50%"; } else fr.innerHTML = carArt(car, pl);
      box.append(fr, el("h2", null, pl.n), el("div", "doc", pl.x));
      if (pl.acts && pl.acts.length) { const ar = el("div", "row"); for (const [lab, to] of pl.acts) { const tp = car.places.find(p => p.id === to); if (!tp) continue; const b = el("button", "btn2", lab); b.onclick = () => place(tp); ar.append(b); } box.append(ar); }
      if (pl.items.length) {
        const list = el("div", "cs-items"); box.append(list);
        for (const it of pl.items) {
          const c = el("div", "card cs-item"); const h = el("button", "cs-name", it.n); h.type = "button"; c.append(h);
          const body = el("div"); body.hidden = true; c.append(body);
          const paint = () => {
            body.replaceChildren(); body.append(el("div", "doc", it.x)); const r = el("div", "row");
            const shot = st.photos.includes(it.id), took = st.seized.includes(it.id);
            if (!shot) { const pb = el("button", "btn2", "Photograph it where it lies"); pb.onclick = () => { st.photos.push(it.id); shutter(); save(); paint(); }; r.append(pb); }
            else r.append(el("span", "tag ok", "Photographed"));
            if (took) r.append(el("span", "tag ok", it.code ? "Seized, on the board" : "Seized"));
            else { const sb = el("button", "btn3", "Seize it"); sb.disabled = !shot; sb.title = shot ? "" : "Photograph it where it lies first"; sb.onclick = () => seizeCarItem(id, it, paint); r.append(sb); }
            if (it.read && took) { const rb = el("button", "btn2", "Read it"); rb.onclick = () => { const d = C.DOCS[it.read]; markSeen(it.read); body.append(el("div", it.read === "TLEDGER" ? "mono" : "doc", d.text)); rb.remove(); }; r.append(rb); }
            body.append(r);
          };
          h.onclick = () => { body.hidden = !body.hidden; if (!body.hidden) paint(); };
          list.append(c);
        }
      } else if (!pl.acts || !pl.acts.length) box.append(el("p", "muted", "Nothing else here."));
      const parent = pl.under && car.places.find(p => p.id === pl.under);
      const r = el("div", "row"); if (parent) { const pb = el("button", "btn2", "Back to " + parent.n.toLowerCase()); pb.onclick = () => place(parent); r.append(pb); }
      const bb = el("button", "btn", "Back to the car"); bb.onclick = home; r.append(bb); box.append(r);
      box.scrollTop = 0;
    };
    home();
  });
}
function seizeCarItem(id, it, after) {
  const car = searchDef(id), st = carSt(id);
  if (st.seized.includes(it.id)) return;
  st.seized.push(it.id);
  if (it.code && C.DOCS[it.code] && !S.pinned.includes(it.code)) { S.pinned.push(it.code); markSeen(it.code); }
  const codes = st.seized.map(x => (itemsOf(car).find(i => i.id === x) || {}).code).filter(Boolean);
  if (car.finish && car.need.length && car.need.every(c => codes.includes(c)) && !S.pinned.includes(car.finish)) { S.pinned.push(car.finish); markSeen(car.finish); }
  if (car.job) { const j = S.jobs[car.job] = S.jobs[car.job] || { checked: [], seized: [] }; j.seized = codes; j.checked = st.opened.slice(); }
  toast(it.code ? "Bagged, labelled and logged as an exhibit. It's on the board." : "Bagged and logged as an exhibit.");
  save(); if (after) after();
}
function finishCarSearch(id) {
  const car = searchDef(id), st = carSt(id); const first = !st.done;
  st.done = true; st.at = st.at || now();
  if (car.finish && !car.need.length && !S.pinned.includes(car.finish)) { S.pinned.push(car.finish); markSeen(car.finish); }
  if (car.job) { const j = S.jobs[car.job] = S.jobs[car.job] || { checked: [], seized: [] }; j.checked = st.opened.slice(); j.done = true; j.at = j.at || now(); }
  if (HOMES[id]) { const h = $("sv"); if (h) { stopGyro(); h.remove(); } SV.set = null; } else closeSheet();
  if (first) { const n = st.seized.length; alert_("You've finished searching " + car.short + ". " + (n ? n + " item" + (n > 1 ? "s" : "") + " seized and logged as exhibits." : "You didn't seize anything.") + (HOMES[id] ? " You can go back while the warrant runs, if you want another look." : " The car stays in the bay if you want another look.")); if (S.phase === "open") skip(car.mins || 60); else renderAll(); }
  else renderAll();
}
function openHomeSearch(id) {
  const h = HOMES[id]; if (!h) return; const st = carSt(id);
  const pics = (window.PHOTO_FILES || {}).search || {};
  const set = { W: 2400, H: 600, home: id, open: h.places[0].id, places: h.places.map(p => ({ ...p, img: pics[id.toLowerCase() + "-" + p.id] || "" })) };
  if (!st.started) { st.started = 1; save(); sheet(b => { b.append(el("h2", null, h.n), el("p", null, h.intro)); const r = el("div", "row"); const go = el("button", "btn", "Go in"); go.onclick = () => { closeSheet(); openScene(set.open, set); }; const no = el("button", "btn2", "Not yet"); no.onclick = closeSheet; r.append(go, no); b.append(r); }); return; }
  openScene(null, set);
}
function searchItemSheet(id, it, pl) {
  const st = carSt(id); if (!st.opened.includes(it.id)) { st.opened.push(it.id); save(); }
  sheet(box => {
    const paint = () => {
      box.replaceChildren(); box.append(el("h2", null, it.n), el("div", "meta", (pl && pl.n ? pl.n + " · " : "") + searchDef(id).short), el("div", "doc", it.x));
      const r = el("div", "row"); const shot = st.photos.includes(it.id), took = st.seized.includes(it.id);
      if (!shot) { const pb = el("button", "btn2", "Photograph it where it lies"); pb.onclick = () => { st.photos.push(it.id); shutter(); save(); paint(); }; r.append(pb); } else r.append(el("span", "tag ok", "Photographed"));
      if (took) r.append(el("span", "tag ok", it.code ? "Seized, on the board" : "Seized"));
      else { const sb = el("button", "btn3", "Seize it"); sb.disabled = !shot; sb.onclick = () => seizeCarItem(id, it, paint); r.append(sb); }
      box.append(r);
      const rr = el("div", "row"); const b = el("button", "btn", "Back to the room"); b.onclick = closeSheet; rr.append(b); box.append(rr);
    };
    paint();
  });
}
function carOrders() { return S.orders.filter(o => searchDef(o.id) && o.status === "landed"); }
function searchExhibits() {
  const out = [];
  for (const [cid, st] of Object.entries(S.search || {})) { const car = searchDef(cid); if (!car) continue;
    for (const iid of st.seized) { const it = itemsOf(car).find(i => i.id === iid); if (it) out.push(it.n + ", seized from " + car.short); } }
  return out;
}
function searchDebrief() {
  const lines = [];
  for (const id of ["TCAR", "OCAR", "NCAR", "THOME", "OHOME", "NHOME"]) {
    const car = searchDef(id), st = (S.search || {})[id]; if (!car || !st || !st.opened.length) continue;
    const ev = itemsOf(car).filter(it => it.code).map(it => [it, placeOfItem(car, it.id)]);
    const got = ev.filter(([it]) => st.seized.includes(it.id)), miss = ev.filter(([it]) => !st.seized.includes(it.id));
    const noise = st.seized.filter(x => !ev.some(([it]) => it.id === x)).length;
    let l = "You searched " + car.short + " yourself" + (got.length ? " and seized " + got.map(([it]) => it.n.toLowerCase()).join(", ") : "") + ".";
    if (miss.length) l += " You missed " + miss.map(([it, p]) => it.n.toLowerCase() + " (" + p.n.toLowerCase() + ")").join(", ") + ".";
    if (!ev.length) l += " Nothing there tied " + (C.PEOPLE[car.owner] ? C.PEOPLE[car.owner].short : "them") + " to Martin's death.";
    if (noise) l += " " + noise + " thing" + (noise > 1 ? "s" : "") + " you seized had nothing to do with the case.";
    lines.push(l);
  }
  return lines;
}
function jobAttend(job) {
  const j = C.JOBS.VEH_ATTEND, o = S.orders.find(x => x.id === job.order);
  sheet(b => {
    b.append(el("h2", null, jobName(job)));
    b.append(el("p", null, "You go out with the scene team for the exam. With you there, you get the findings as they come off the car instead of waiting for the write-up. It takes about two hours of your day."));
    const r = el("div", "row"); const go = el("button", "btn", "Go now");
    go.onclick = () => { if (o && o.status === "running") o.due = Math.min(o.due, now() + j.mins); S.jobs.VEH_ATTEND = { done: true, at: now(), order: job.order }; closeSheet(); skip(j.mins); };
    const later = el("button", "btn2", "Later"); later.onclick = closeSheet; r.append(go, later); b.append(r);
  });
}
function wrap() {
  S.wrapDone = true;
  const t = 21.5 * 60, tomorrow = S.orders.filter(o => o.status === "running" && o.due > t && o.due <= 31 * 60).map(o => o.n);
  alert_("Evening wrap: " + (tomorrow.length ? "landing at 07:00 tomorrow: " + tomorrow.join(", ") + "." : "nothing is due overnight.") + " The team stands down until 07:00.", { at: t });
}
function land(o) {
  o.status = "landed"; o.landedAt = o.due;
  if (o.nil) { alert_(o.n + ": " + o.nilMsg, { at: o.due }); return; }
  if (CARS[o.id]) { o.search = 1; alert_(CARS[o.id].n + " is in the police vehicle bay, ready for you to search from the Board.", { at: o.due }); return; }
  if (HOMES[o.id]) { o.search = 1; alert_("The search warrant for " + HOMES[o.id].n + " is ready. The search team will meet you there: start it from the Board.", { at: o.due }); return; }
  if (o.id === "MPHONE_RE") { const po = S.orders.find(x => x.id === "MPHONE" && x.auth === "power"); if (po) { po.auth = o.auth; po.reAuth = true; }
    alert_("Martin's phone has been re-examined " + (o.auth === "consent" ? "with Leigh Morgan's consent" : "under a search warrant") + ". The download now rests on a lawful search.", { at: o.due }); o.status = "done"; return; }
  if (o.id === "LICENCE") { alert_("Licence check back: " + C.DOCS.LICENCE.text.split("\n").slice(0, 2).join(" "), { doc: o.id, at: o.due }); return; }
  alert_(o.n + " is back.", { doc: o.id, at: o.due });
}
// what she did or said about the phone itself: not enough on its own for a warrant to search it
const DEVICE_STORY = ["TRESET", "TNEWPH", "TIMEI", "TTAKE"];
function decide(o) {
  const cited = new Set(o.cited.filter(c => cleanCodes().has(c)));
  const g = C.GROUNDS[o.ap];
  const list = o.nil ? [] : Array.isArray(g) ? g : g[o.who];
  const n = list.filter(c => cited.has(c)).length;
  const need = o.ap === "search" || o.ap === "device" ? 2 : 1;
  const nexusOk = o.ap === "device" ? list.some(c => cited.has(c) && !DEVICE_STORY.includes(c)) : o.ap !== "search" || ((C.NEXUS || {})[o.who] || []).some(c => cited.has(c));
  const who = o.who && C.PEOPLE[o.who] ? C.PEOPLE[o.who].short : "them";
  if (n >= need && nexusOk && left() + o.h >= o.h) {
    o.status = "running"; o.due = night(o.decideAt + o.d * 60);
    alert_("Duty boss: approved. " + (o.ap === "phone" ? "The production order was granted. " : o.ap === "search" ? "The search warrant was granted. " : o.ap === "warrant" ? "The warrant was granted. " : o.ap === "device" ? "The search warrant for her phone and its cloud backup was granted. " : "") + o.n + ". Result due " + fmt(o.due) + ".", { at: o.decideAt });
  } else {
    o.status = "refused";
    if (o.nil) { alert_("Duty boss: refused. " + o.n + ". I can't see why that would help, from what you've given me. No hours spent.", { at: o.decideAt }); return; }
    const cs = o.cited || [], tipsOnly = cs.length && cs.every(c => /^CS_/.test(c));
    const why = !cs.length ? "You haven't given me any grounds. Tick what you hold that points this way." : tipsOnly ? "An anonymous tip on its own isn't grounds. Nobody has checked it. Give me something you've confirmed." : o.ap === "search" && n >= need && !nexusOk ? "You've given me reasons to suspect " + who + ", but nothing that says what you're after is at the house. The court will ask that first." : o.ap === "warrant" ? "A warrant for his phone needs something that says this death is suspicious. Cite what you found at the scene." : o.ap === "device" ? (n && !nexusOk ? "Wiping a phone, or telling a story about it, isn't a crime on its own. Show me something that ties " + who + " to the estate or to Martin that night, and I'll put it to the judge with the wipe." : "To seize " + who + "'s phone and get into her cloud backup, the judge needs at least two solid things: something that ties her to the estate or to Martin that night, and a reason to think the phone holds evidence. What you cited doesn't do that yet.") : o.ap === "search" ? "A search of someone's home needs at least two solid things that point at " + who + ". I'm not seeing that in what you cited." : "Show me something that links " + who + " to the estate on Friday night" + (o.ap === "phone" ? " or to the panel" : "") + ". What you cited doesn't do that yet." + (o.ap === "phone" ? " The court won't grant a production order without it." : "");
    alert_("Duty boss: refused. " + o.n + ". " + why + " No hours spent.", { at: o.decideAt });
  }
}

/* ---------- ordering ---------- */
function canOrder(e) {
  if (e.id === "PM") return false;
  if (S.orders.some(o => o.id === e.id && o.status !== "refused")) return false;
  return true;
}
function order(e, cited) {
  const t = now();
  if (e.h > left()) { toast("Not enough team hours left for that."); return; }
  const o = { id: e.id, n: e.n, h: e.h, d: e.d, at: t, status: "running", due: 0, ask: e.ask || "", type: e.type || "", nil: !!e.nil, nilMsg: e.nilMsg || "", auth: e.auth, pinOk: e.pinOk, pinBad: e.pinBad, win: e.win };
  if (e.ap) { o.status = "asking"; o.ap = e.ap; o.who = e.who; o.cited = cited || []; o.decideAt = night(t + 120); toast("Sent to the duty boss. Reply by about " + fmt(o.decideAt, 1) + "."); }
  else if (e.d === 0) { o.due = t; }
  else { o.due = night(t + e.d * 60); if (e.id === "MONEY" && S.P.priya.set.includes("delay")) o.due = night(t + 36 * 60);
    if (e.id === "MPHONE") toast((e.auth === "consent" ? "Leigh Morgan signed the consent form. " : "") + (e.pinOk ? "The PIN opened the phone, so the download is back by " : e.pinBad ? "That PIN didn't open it, so the lab has to break in. Back by " : "With no PIN, the lab has to break in. Back by ") + fmt(o.due) + ".");
    else toast((e.nil ? "Request sent" : e.n + " ordered") + ". Back by " + fmt(o.due) + "."); }
  S.orders.push(o); tick(true); save(); renderAll();
}

/* ---------- phases ---------- */
function openEnquiry() {
  S.phase = "open"; S.r0 = Date.now(); S.g0 = 8 * 60; S.skip = 0;
  S.orders.push({ id: "PM", n: "Post-mortem", h: 0, d: 18, at: 8 * 60, status: "running", due: night(8 * 60 + 18 * 60) });
  const walked = S.scene.walks > 0; S.scene.walking = false; S.scene.contam = !S.scene.locked;
  const lead = S.scene.locked ? "You've opened a homicide enquiry. The scene was shut down at " + fmt(S.scene.lockedAt, true) + ": a cordon is up, the scene log is running and the scene examiner is photographing everything before anything is moved." : "You've opened an enquiry. You didn't shut the scene down, so staff and crew kept walking through the ferment room until the forensic team arrived. Some evidence may be spoiled.";
  alert_(lead + " Martin's body goes to the mortuary once the scene exam is done, and the post-mortem is booked for tomorrow morning." + (walked ? " What you photographed at the scene is on your board." : " Walk the scene first: it's free today."), { at: 8 * 60 });
  S.tab = walked ? "board" : "scene"; save(); renderAll();
}
function closeAccident() {
  S.phase = "open"; S.r0 = Date.now(); S.g0 = 8 * 60; S.skip = 0; S.closedAcc = true; S.scene.contam = true; S.scene.walking = false;
  S.orders.push({ id: "PM", n: "Post-mortem", h: 0, d: 18, at: 8 * 60, status: "running", due: night(8 * 60 + 18 * 60) });
  S.reviews.push({ at: night(8 * 60 + 18 * 60) + 5, kind: "reopen" });
  alert_(S.scene.walks ? "Written off as a likely accident. Martin's body goes to the mortuary, and the coroner's post-mortem still goes ahead tomorrow morning." : "Written off as a likely accident without going to the scene. Martin's body goes to the mortuary, and the coroner's post-mortem still goes ahead tomorrow morning.", { at: 8 * 60 });
  save(); renderAll();
}

/* ---------- reviewer ---------- */
function partStatus(p, att) {
  const ok = g => g.some(e => e.split("+").every(c => att.has(c)));
  const got = p.src.filter(ok).length;
  return { got, full: got === p.src.length, any: got > 0 };
}
function submitFile() {
  const f = S.file, t = now();
  if (!f.finding) { toast("Choose your finding first."); return; }
  if (S.reviews.some(r => !r.done && r.kind === "file")) { toast("DS Rowe already has your file."); return; }
  S.reviews.push({ at: night(t + 60 + Math.round(Math.random() * 60)), kind: "file", snap: JSON.parse(JSON.stringify(f)), sentAt: t });
  alert_("Case file sent to DS Rowe, your supervisor. If it holds up, she puts it to the Crown prosecutor. Expect an answer in an hour or two.");
  save(); renderAll();
}
function grade(snap) {
  const clean = cleanCodes();
  const attOf = id => new Set((snap.att[id] || []).filter(c => clean.has(c)));
  const st = {}; for (const p of C.PARTS) st[p.id] = partStatus(p, attOf(p.id));
  const tainted = [];
  for (const id in snap.att) for (const c of snap.att[id]) if (!clean.has(c)) tainted.push(c);
  if (snap.finding !== "tess") return { kind: "wrong", st, tainted };
  const nine = ["notacc", "time", "who", "owen", "nadia", "jordy", "present", "inside", "motive"];
  if (nine.every(id => st[id].full) && st.intent.full && !openHerrings(st).length) return { kind: "strong", st, tainted };
  if (["notacc", "who", "present"].every(id => st[id].full) && ["owen", "nadia", "jordy", "motive"].every(id => st[id].any)) return { kind: "workable", st, tainted };
  return { kind: "thin", st, tainted };
}
// The reviewer says what the file fails to show, never where to look next (no hints).
const POINTER = { accident: "An accident doesn't account for everything in your file. Read it again before you close a death." };
function pointer(f) { return POINTER[f] || ("Nothing in your file puts " + (C.PEOPLE[f] ? C.PEOPLE[f].short : "them") + " with Martin when he was hurt. That finding doesn't hold up."); }
function deliverReview(r) {
  r.done = true;
  if (r.kind === "reopen") {
    alert_("Duty boss: the post-mortem shows a blow to the head and grip bruises on his arms. This isn't an accident. Open an enquiry and get to work.", { at: r.at });
    S.closedAcc = false; return;
  }
  const g = grade(r.snap); r.result = g.kind; r.st = g.st;
  const lines = [];
  if (g.kind === "wrong") {
    S.wrongNames++;
    lines.push(pointer(r.snap.finding));
    if (!S.wrongTopUp && left() < 2) { S.wrongTopUp = 1; S.extra += 4; lines.push("The duty boss finds you 4 more team hours to look again."); }
    r.lines = lines; r.verdict = "Sent back";
    alert_("DS Rowe: sent back. " + lines.join(" "), { at: r.at }); return;
  }
  if (g.kind === "thin") {
    S.sendBacks++;
    if (S.sendBacks >= 2) { S.outcome = { kind: "nocharge", at: r.at }; r.verdict = "No charge"; r.lines = ["The file still doesn't hold together. No charge is laid. The case stays open."]; alert_("Crown prosecutor: no charge. The case stays open. Your debrief is ready on the File tab.", { at: r.at }); S.tab = "file"; return; }
    const gaps = C.PARTS.filter(p => p.fail && !g.st[p.id].any && p.id !== "intent").slice(0, 3).map(p => p.fail);
    const half = C.PARTS.filter(p => p.fail && g.st[p.id].any && !g.st[p.id].full && p.id !== "intent").slice(0, 3 - gaps.length).map(p => p.fail);
    r.lines = [...gaps, ...half]; r.verdict = "Sent back";
    S.bonusDays = 2; S.bonusAt = nextMorning(r.at);
    alert_("DS Rowe: sent back. " + r.lines.join(" ") + " You get 8 more team hours on each of the next two days.", { at: r.at }); return;
  }
  const notes = [];
  if (g.tainted.length) notes.push("I've left out " + g.tainted.length + " item" + (g.tainted.length > 1 ? "s" : "") + " that came from a leading question, a threat or promise, or an answer with no caution.");
  if (!r.snap.weak.trim()) notes.push("Every file has weak spots. Where are yours?");
  if (Object.values(r.snap.att).some(a => a.some(c => /^CB_/.test(c)))) notes.push("Part of this rests on phone calls people made after their interviews. Get formal statements from them before it goes to court.");
  if (g.kind === "workable") { const need = new Set(["notacc", "time", "who", "owen", "nadia", "jordy", "present", "inside", "motive", "intent", ...openHerrings(g.st)]); const miss = fileParts("tess").filter(p => need.has(p.id) && !g.st[p.id].full).map(p => partLabel(p.n, "tess")); notes.push("To lift this to murder you'd need two sources each for: " + miss.join(", ") + "."); }
  r.lines = notes; r.defence = defenceNotes(); r.verdict = g.kind === "strong" ? "Accepted: murder" : "Accepted: manslaughter";
  S.outcome = { kind: g.kind, at: r.at, first: S.sendBacks === 0 && S.wrongNames === 0 };
  S.tab = "file";
  alert_("Crown prosecutor: " + r.verdict + ". " + (g.kind === "strong" ? "Tess Haddon is charged with murder." : "Tess Haddon is charged with manslaughter.") + " Your ratings and debrief are on the File tab.", { at: r.at });
}

/* ---------- views ---------- */
const TABS = [["board", "Board"], ["scene", "Scene"], ["enq", "Requests"], ["people", "People"], ["time", "Timeline"], ["file", "File"]];
function renderTabs() {
  const n = $("tabs"); n.replaceChildren();
  if (S.phase === "intro") { n.hidden = true; return; }
  n.hidden = false;
  for (const [id, lab] of TABS) {
    const b = el("button", null, lab); b.type = "button";
    if (S.tab === id) b.setAttribute("aria-current", "page");
    if (id === "board" && S.orders.some(o => o.status === "landed" && !o.nil && !S.pinned.includes(o.id))) b.appendChild(el("span", "dot"));
    b.onclick = () => { S.tab = id; save(); renderAll(); $("view").scrollTop = 0; };
    n.appendChild(b);
  }
}
/* Come back to the case (Steve, 2 Jan): in real time, the game tells you when the next thing is due and can
   remind you. A phone alert while the game is open in the background, and a calendar reminder for when it's shut
   (the game runs offline, so nothing can reach a closed page). */
function nextDue() {
  if (!S || S.phase !== "open" || S.outcome) return null;
  const t = now(); let best = null; const take = x => { if (x > t && (best == null || x < best)) best = x; };
  for (const o of S.orders) { if (o.status === "asking") take(o.decideAt); if (o.status === "running") take(o.due); }
  for (const b of C.BRIEFINGS) if (!(S.briefDone || []).includes(b.id)) take(b.at);
  return best;
}
const realAt = g => new Date(S.r0 + (g - S.g0 - S.skip) * 60000);
function icsFor(g) {
  const d = realAt(g), z = x => x.toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
  const end = new Date(d.getTime() + 15 * 60000), uid = "enquiry-" + d.getTime() + "@enquiry";
  return ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//The Enquiry//Case 1//EN", "BEGIN:VEVENT", "UID:" + uid, "DTSTAMP:" + z(new Date()), "DTSTART:" + z(d), "DTEND:" + z(end),
    "SUMMARY:The Enquiry: something's due back on the case", "DESCRIPTION:Open The Enquiry to see what's come in.", "BEGIN:VALARM", "TRIGGER:PT0M", "ACTION:DISPLAY", "DESCRIPTION:The Enquiry", "END:VALARM", "END:VEVENT", "END:VCALENDAR"].join("\r\n");
}
function remindCard(v) {
  if (S.pace !== "real") return;
  const g = nextDue(); if (g == null) return;
  const d = realAt(g), c = el("div", "card wb-next");
  c.append(el("div", "meta", "Next thing due: " + fmt(g) + " in the case, which is " + d.toLocaleString([], { weekday: "short", hour: "numeric", minute: "2-digit" }) + " your time."));
  const r = el("div", "row");
  const cal = el("button", "btn3", "Add a reminder to my calendar"); cal.type = "button";
  cal.onclick = () => { const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([icsFor(g)], { type: "text/calendar" })); a.download = "the-enquiry-reminder.ics"; document.body.append(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000); };
  r.append(cal);
  if ("Notification" in window && Notification.permission === "default") { const nb = el("button", "btn3", "Alert me on this device"); nb.type = "button"; nb.onclick = () => { try { const p = Notification.requestPermission(); if (p && p.then) p.then(() => renderAll()); } catch (e) {} }; r.append(nb); }
  c.append(r); v.append(c);
}
let notifyQ = [];
function notifyLater(text) { if (!S || S.pace !== "real" || !("Notification" in window) || Notification.permission !== "granted" || !document.hidden) return; notifyQ.push(text); }
function flushNotify() {
  if (!notifyQ.length) return; const n = notifyQ.length, first = notifyQ[0]; notifyQ = [];
  try { new Notification("The Enquiry", { body: n > 1 ? n + " new things on the case. " + first.slice(0, 80) : first.slice(0, 140), tag: "enquiry" }); } catch (e) {}
}
function renderClock() {
  if (!S) return;
  $("clock").textContent = S.phase === "intro" ? "Day 1 Sat 08:00" : fmt(now());
  $("hrs").textContent = left();
  const un = S.alerts.filter(a => !a.read).length;
  $("badge").hidden = !un; $("badge").textContent = un;
  const dis = S.phase === "intro";
  $("skip1").disabled = dis; $("skipNext").disabled = dis; $("skip1").hidden = $("skipNext").hidden = S.pace === "real";
}
function renderAll() {
  renderClock(); renderTabs();
  const v = $("view"); v.replaceChildren();
  if (S.phase === "intro") return viewIntro(v);
  ({ board: viewBoard, scene: viewScene, enq: viewEnq, people: viewPeople, time: viewTime, file: viewFile })[S.tab](v);
  if (cur) renderIV();
}
const LOOKS = [
  { id: "a", n: "Look 1", skin: "#e8c4a0", hair: "#3b2a20", style: "long", jacket: "#2f3b4a", line: "Came up through patrol. Steady, notices people." },
  { id: "b", n: "Look 2", skin: "#c68e62", hair: "#8d8d8d", style: "beard", jacket: "#3a3a3a", line: "Twenty years in. Has seen most things twice." },
  { id: "c", n: "Look 3", skin: "#8a5a3c", hair: "#1e1410", style: "curly", jacket: "#4a3a2f", line: "Fresh to the squad. Quick, careful with paperwork." },
  { id: "d", n: "Look 4", skin: "#f0d2b8", hair: "#a0632e", style: "short", jacket: "#2e4436", line: "Transferred in from the city. Calm under pressure." }
];
function lookSvg(L) {
  const ph = ((window.PHOTO_FILES || {}).detective || {})[L.id];
  if (ph) return '<img class="lookphoto" src="' + ph + '" width="72" height="72" alt="" aria-hidden="true" style="border-radius:16px;object-fit:cover">';
  const hair = { long: '<path d="M30 46c0-22 12-32 30-32s30 10 30 32v34h-12V50H42v30H30z" fill="' + L.hair + '"/>', beard: '<path d="M36 40c2-16 12-22 24-22s22 6 24 22c-6-6-14-8-24-8s-18 2-24 8z" fill="' + L.hair + '"/><path d="M40 58c4 16 12 20 20 20s16-4 20-20c-4 6-10 8-20 8s-16-2-20-8z" fill="' + L.hair + '"/>', curly: '<g fill="' + L.hair + '"><circle cx="40" cy="34" r="10"/><circle cx="52" cy="26" r="10"/><circle cx="66" cy="26" r="10"/><circle cx="78" cy="34" r="10"/><circle cx="36" cy="46" r="8"/><circle cx="84" cy="46" r="8"/></g>', short: '<path d="M36 44c0-18 10-26 24-26s24 8 24 26c-6-8-14-11-24-11s-18 3-24 11z" fill="' + L.hair + '"/>' }[L.style];
  return '<svg viewBox="0 0 120 120" width="72" height="72" aria-hidden="true"><rect width="120" height="120" rx="16" fill="#cfd8d6" opacity=".35"/><path d="M18 120c4-24 20-34 42-34s38 10 42 34z" fill="' + L.jacket + '"/><path d="M52 86h16l-8 14z" fill="#e9eef0"/><rect x="52" y="70" width="16" height="18" fill="' + L.skin + '"/><ellipse cx="60" cy="50" rx="22" ry="26" fill="' + L.skin + '"/>' + hair + '<circle cx="52" cy="50" r="2.2" fill="#222"/><circle cx="68" cy="50" r="2.2" fill="#222"/><path d="M54 63q6 4 12 0" stroke="#7a4a3a" stroke-width="2" fill="none"/></svg>';
}
const meName = () => S.me ? "Detective " + S.me.last : "Detective";
function viewSetup(v) {
  if (!S.openingSeen && window.Opening && !window.Opening.active && !TRY && !INTRO) window.Opening.play(() => { S.openingSeen = 1; save(); });
  v.append(el("h2", null, "Who are you?"));
  v.append(el("p", "muted", "Pick your detective and give them a name. It doesn't change the case, only who's on it."));
  const pick = { look: (S.meDraft && S.meDraft.look) || "" };
  const grid = el("div"); grid.setAttribute("role", "radiogroup"); grid.setAttribute("aria-label", "Your detective");
  const paint = () => { for (const b of grid.children) b.setAttribute("aria-checked", b.dataset.look === pick.look ? "true" : "false"); };
  for (const L of LOOKS) {
    const b = el("button", "card lookpick"); b.type = "button"; b.dataset.look = L.id; b.setAttribute("role", "radio");
    const f = el("span"); f.innerHTML = lookSvg(L); b.append(f, el("span", null, L.line));
    b.onclick = () => { pick.look = L.id; paint(); }; grid.append(b);
  }
  paint(); v.append(grid);
  const mk = (id, lab, ph) => { const w = el("label", "field"); w.append(el("span", null, lab)); const i = el("input"); i.type = "text"; i.id = id; i.placeholder = ph; i.maxLength = 24; i.autocomplete = "off"; w.append(i); return [w, i]; };
  const [w1, i1] = mk("meFirst", "First name", "e.g. Sam"); const [w2, i2] = mk("meLast", "Surname", "e.g. Rewiti");
  v.append(w1, w2);
  const pc = el("div", "card"); pc.append(el("h3", null, "How do you want to play?"));
  const pace = { v: (S.meDraft && S.meDraft.pace) || "real" };
  const pr = el("div", "chips"); pr.setAttribute("role", "radiogroup"); pr.setAttribute("aria-label", "Pace");
  for (const [id, lab, line] of [["real", "Real time", "The clock runs with yours. Results take real hours to come back, so the case runs over a few days. Come back when your phone says something's landed."], ["quick", "Quick play", "You can skip ahead to the next result. Good for testing."]]) {
    const b = el("button", "chip", lab); b.type = "button"; b.setAttribute("role", "radio"); b.dataset.pace = id; b.title = line;
    b.onclick = () => { pace.v = id; for (const x of pr.children) x.setAttribute("aria-checked", x.dataset.pace === id ? "true" : "false"); note.textContent = line; };
    pr.append(b);
  }
  const note = el("p", "muted"); pc.append(pr, note); v.append(pc);
  pr.children[pace.v === "quick" ? 1 : 0].click();
  const go = el("button", "btn", "Start the case"); const r = el("div", "row"); r.append(go);
  if (window.Opening) { const again = el("button", "btn3", "Watch the opening again"); again.type = "button"; again.onclick = () => window.Opening.play(); r.append(again); }
  v.append(r);
  go.onclick = () => {
    const first = i1.value.trim(), last = i2.value.trim();
    if (!pick.look) return toast("Pick a detective first.");
    if (!first || !last) return toast("Give your detective a first name and a surname.");
    S.me = { first, last, look: pick.look }; S.pace = pace.v; save(); renderAll();
  };
}
const RADIO_LINES = [
  { t: "07:46", who: "Comms", g: "f", x: "HBI01, Comms." },
  { who: "HBI01", g: "m", x: "HBI01, go ahead." },
  { who: "Comms", g: "f", x: "HBI01, job for you. 1S at Kale Estate, 1184 Ashby Valley Road, Ashby Valley. Male, believed to be Martin Kale, has been located by a colleague. The colleague believes he has died by CO2 poisoning. Fire and ambulance also responding." },
  { who: "HBI01", g: "m", x: "HBI01, copy. 10-2." },
  { t: "07:53", gap: 1, who: "HBI01", g: "m", x: "HBI01, going 7." },
  { who: "Comms", g: "f", x: "Copy, 10/7, time 07:53." },
  { t: "07:58", gap: 1, who: "HBI01", g: "m", x: "Comms, HBI01. Sitrep." },
  { who: "Comms", g: "f", x: "Go ahead, HBI01." },
  { who: "HBI01", g: "m", x: "Fire have secured the scene and it's safe for entry. Male is deceased. Comms, can you please advise CIB and request their attendance." },
  { who: "Comms", g: "f", x: "Copy, HBI01. Advising CIB now." }
];
const RADIO = { tok: 0, shown: 0, mode: "" };
let actx = null;
function squelch(len) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)();
    const n = Math.floor(actx.sampleRate * len), buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (1 - i / n);
    const src = actx.createBufferSource(); src.buffer = buf;
    const f = actx.createBiquadFilter(); f.type = "bandpass"; f.frequency.value = 1800; f.Q.value = 0.8;
    const gn = actx.createGain(); gn.gain.value = 0.18;
    src.connect(f); f.connect(gn); gn.connect(actx.destination); src.start();
  } catch (e) {}
}
function radioSay(line, id) {
  return new Promise(res => {
    const file = clipFile("radio", id);
    /* Through Web Audio, which the Listen tap wakes once. A new sound player started by a timer, long
       after the tap, is refused on iPhones, so the call used to go quiet after "10-2" (Steve, 28 Dec). */
    if (file && file.a && actx && actx.state === "running" && window.fetch) {
      let done = false; const fin = () => { if (!done) { done = true; RADIO.src = null; res(); } };
      setTimeout(fin, 4000 + line.x.length * 90);
      voiceBuffer(file.a).then(buf => { if (done) return; const src = actx.createBufferSource(); src.buffer = buf; src.connect(actx.destination); RADIO.src = src; src.onended = fin; src.start(0); }).catch(() => { if (!done) { done = true; radioPlain(file, line).then(res); } });
      return;
    }
    if (file && file.a) return radioPlain(file, line).then(res);
    return radioSpeak(line).then(res);
  });
}
function radioPlain(file, line) {
  return new Promise(res => {
    {
      const a = new Audio(file.a); RADIO.audio = a; let done = false; const fin = () => { if (!done) { done = true; res(); } };
      a.onended = a.onerror = fin; setTimeout(fin, 4000 + line.x.length * 90);
      const pr = a.play(); if (pr && pr.catch) pr.catch(fin); return;
    }
  });
}
function radioSpeak(line) {
  return new Promise(res => {
    if (!("speechSynthesis" in window)) return setTimeout(res, 900 + line.x.length * 45);
    const u = new SpeechSynthesisUtterance(line.x.replace(/\bHBI01\b/g, "H B I zero one").replace(/\b1S\b/g, "one S").replace(/10-2/, "ten two").replace(/going 7/, "going seven").replace(/10\/7, time 07:53/, "ten seven, time seven fifty-three"));
    const pv = phoneVoiceFor(line.g); if (pv) { u.voice = pv; u.lang = pv.lang; } else u.lang = "en-NZ";
    u.rate = 1.12; u.pitch = line.g === "f" ? 1.05 : 0.9;
    let done = false; const fin = () => { if (!done) { done = true; res(); } };
    u.onend = u.onerror = fin; setTimeout(fin, 2500 + line.x.length * 90);
    speechSynthesis.speak(u);
  });
}
function radioLine(line) {
  const li = el("li", "radio-line");
  if (line.t) li.append(el("span", "radio-t", line.t));
  li.append(el("b", null, line.who + ": "), document.createTextNode(line.x));
  return li;
}
async function playRadio(mode) {
  const tok = ++RADIO.tok; RADIO.mode = mode; RADIO.shown = 0; renderAll();
  for (let i = 0; i < RADIO_LINES.length; i++) {
    const L = RADIO_LINES[i];
    await sleep(L.gap ? (mode === "sound" ? 3500 : 2200) : (mode === "sound" ? 350 : 500));
    if (tok !== RADIO.tok) return;
    RADIO.shown = i + 1; const log = $("radioLog"); if (log) { log.append(radioLine(L)); log.lastChild.scrollIntoView && log.lastChild.scrollIntoView({ block: "nearest" }); }
    if (mode === "sound") { squelch(0.12); await radioSay(L, "RADIO_" + String(i + 1).padStart(2, "0")); squelch(0.28); }
    else await sleep(700 + L.x.length * 28);
    if (tok !== RADIO.tok) return;
  }
  RADIO.mode = "done"; renderAll();
}
function endRadio() { RADIO.tok++; try { if (RADIO.audio) RADIO.audio.pause(); } catch (e) {} try { if (RADIO.src) RADIO.src.stop(); } catch (e) {} try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {} S.radio = 1; save(); renderAll(); }
// plain meanings of police terms, for players anywhere in the world. Only opened when the player chooses to.
const GLOSS = [["HBI01", "The call sign of the patrol car sent to the job"], ["Comms", "The police control room"], ["1S", "A sudden death"], ["10-2", "On my way"], ["7, or 10/7", "At the scene"], ["Sitrep", "A situation report"],
  ["CIB", "Criminal Investigation Branch: the detectives"], ["Caution", "Telling someone their rights before you question them as a suspect (the Miranda warning in the US)"], ["Bill of Rights", "New Zealand's law on a suspect's rights, which the caution comes from"],
  ["Production order", "A court order that makes a company, like a phone company or bank, hand over records"], ["Search warrant", "A judge's permission to search a place or a device"], ["Warrantless power", "A search the law allows without a warrant, in set urgent situations"],
  ["Post-mortem", "The examination of the body that finds the cause of death"], ["Scene examiner", "The forensic specialist who examines and records the scene"]];
function glossList(rows) { const dl = el("dl", "gloss"); for (const [t, d] of rows) dl.append(el("dt", null, t), el("dd", null, d)); return dl; }
function viewRadio(v) {
  v.append(el("h2", null, "Saturday morning, on the radio"));
  v.append(el("p", "muted", "You're on call. The police radio is on in the car. Listen to the job come in."));
  const box = el("div", "card radio"); const log = el("ol", "radio-log"); log.id = "radioLog"; log.setAttribute("aria-live", "polite");
  for (const L of RADIO_LINES.slice(0, RADIO.shown)) log.append(radioLine(L));
  box.append(log); v.append(box);
  const r = el("div", "row");
  if (!RADIO.mode) {
    const a = el("button", "btn", "Listen"); a.onclick = () => { unlockPhoneVoice(); wakeAudio(); squelch(0.05); if (actx && window.fetch) for (let i = 1; i <= RADIO_LINES.length; i++) { const f = clipFile("radio", "RADIO_" + String(i).padStart(2, "0")); if (f && f.a) voiceBuffer(f.a).catch(() => {}); } playRadio("sound"); };
    const b = el("button", "btn2", "Read it instead"); b.onclick = () => playRadio("text");
    r.append(a, b);
  }
  if (RADIO.mode === "done") { const c = el("button", "btn", "Continue"); c.onclick = endRadio; r.append(c); }
  else { const k = el("button", "btn3", "Skip the radio"); k.onclick = endRadio; r.append(k); }
  v.append(r);
  { const g = el("details", "glossary"); g.append(el("summary", null, "Radio codes"), glossList(GLOSS.slice(0, 6))); v.append(g); }
}
const SUP_BRIEF = () => [
  "Morning" + (S.me ? ", " + S.me.first : "") + ". Sorry to wreck your Saturday. Comms has just had a sudden death come in, and I want CIB to look at it before anyone calls it.",
  "It's at Kale Estate, the winery at 1184 Ashby Valley Road. The owner, Martin Kale, 58, was found in the ferment room this morning by one of his staff. HBI01 is there, that's Constable Rhys Tamatea. Fire went in with breathing gear, vented the building and say it's safe.",
  "The crew think it's carbon dioxide from the ferments, an accident. They might be right. Go and look for yourself, then make the call: write it off as an accident, or open an enquiry. If you open one, it's yours.",
  "If you do, you've got a small team on call for the weekend, 42 team hours across the whole job, so spend them carefully. Phone records, warrants and vehicle exams come through me. I'll run a briefing at 8 tomorrow morning. Ring me if you need me."
];
function howItWorks() {
  sheet(box => {
    box.append(el("h2", null, "How the case works"));
    for (const t of ["You lead a small team with 42 team hours for the whole case. Every enquiry costs hours, and its result arrives hours later, like a real investigation.",
      "Interviews are spoken: tap Talk and ask your questions out loud, or type them. Notes from an interview count as evidence only once you tap a point and then follow it up with a question.",
      "The clock runs in real time from 08:00 on Saturday. The Skip buttons at the top move time on, so you don't have to wait real days.",
      "When you think you can prove what happened, put your case file to your supervisor, DS Megan Rowe. If it holds up, she takes it to the Crown prosecutor, who decides the charge."]) box.append(el("p", null, t));
    const r = el("div", "row"); const c = el("button", "btn", "Close"); c.onclick = closeSheet; r.append(c); box.append(r);
  });
}
/* DS Rowe's own voice (Katie, ElevenLabs, 30 Dec): a "Hear her" button wherever a recorded line of hers exists.
   A tap starts it, so it plays on phones too. With no recording, nothing is added. */
let supAudio = null;
function supHear(host, id) {
  const src = ((((window.PHOTO_FILES || {}).clips || {}).supervisor || {})[id] || {}).a; if (!src) return;
  const b = el("button", "btn3", "Hear her"); b.type = "button"; b.dataset.sup = id;
  b.onclick = () => {
    if (supAudio && supAudio.id === id && supAudio.on) { supAudio.on = false; try { supAudio.a.pause(); } catch (e) {} b.textContent = "Hear her"; return; }
    try { if (supAudio) supAudio.a.pause(); } catch (e) {}
    const a = new Audio(src); supAudio = { id, a, on: true }; a.onended = () => { supAudio.on = false; b.textContent = "Hear her again"; };
    const pp = a.play(); if (pp && pp.catch) pp.catch(() => {}); b.textContent = "Pause";
  };
  host.append(b);
}
function viewIntro(v) {
  if (!S.me && !S.scene.walks) return viewSetup(v);
  if (!S.radio && !S.scene.walks) return viewRadio(v);
  v.append(el("h2", null, "Alert, Day 1, Saturday 08:00"));
  { const L = LOOKS.find(x => x.id === (S.me && S.me.look)); if (L) { const who = el("div", "row mehead"); const f = el("span"); f.innerHTML = lookSvg(L); who.append(f, el("strong", null, meName() + " (" + S.me.first + " " + S.me.last + ")")); v.append(who); } }
  { // the supervisor's call with the job: what's known, the decision that's theirs, and how the team works. Nothing about what happened.
    const c = el("div", "card sup-call"); c.append(el("h3", null, "Phone call: Detective Sergeant Megan Rowe"), el("p", "muted", "Your supervisor, and the duty boss this weekend."));
    for (const t of SUP_BRIEF()) c.append(el("p", "doc", "\u201c" + t + "\u201d"));
    supHear(c, "SUP_BRIEF"); v.append(c); }
  { const hr = el("div", "row"); const hb = el("button", "btn3", "How the case works"); hb.onclick = howItWorks; hr.append(hb); v.append(hr); }
  if (!S.scene.walks) {
    v.append(el("p", null, "Look at the scene before you decide. You arrive outside, so start there and work your way in. It doesn't cost team hours."));
    const g = el("button", "btn", "Go to the scene"); g.onclick = () => { S.scene.walking = true; S.scene.walks = 1; save(); renderAll(); openScene(); };
    const r0 = el("div", "row"); r0.append(g); v.append(r0);
  } else {
    const seen = C.SCENE.filter(it => S.scene.seen.includes(it.id));
    v.append(el("h3", null, "What you saw at the scene"));
    if (!seen.length) v.append(el("p", "muted", S.scene.looks || (S.scene.photos || []).length ? "Nothing you looked at closely stood out." : "You didn't look closely at anything."));
    const ul = el("ul", "list"); for (const it of seen) ul.append(el("li", null, it.n + ": " + it.x + (it.id === "body" && S.scene.head ? " " + it.head : "") + (photoOf(it.id) ? " (photographed)" : "") + ((S.scene.bagged || []).includes(it.id) ? (it.seize ? " (seized as an exhibit)" : " (bagged as an exhibit)") : ""))); v.append(ul);
    const r0 = el("div", "row");
    const back = el("button", "btn2", S.scene.walking ? "Back into the scene" : "Look again"); back.onclick = () => { S.scene.walking = true; save(); openScene(); }; r0.append(back);
    if (S.scene.head) { const t = el("button", "btn2", "Think it through"); t.onclick = thinkItThrough; r0.append(t); }
    if (!S.scene.locked) { const l = el("button", "btn2", "Shut the scene down"); l.onclick = () => lockScene(); r0.append(l); }
    v.append(r0);
    if (S.scene.locked) v.append(el("p", "doc", "You shut the scene down at " + fmt(S.scene.lockedAt, true) + " as a possible homicide. Nobody goes in or out without signing the scene log."));
    v.append(el("p", null, S.scene.locked ? "Open the homicide enquiry when you're ready." : "Does this need an enquiry?"));
  }
  const r = el("div", "row");
  if (S.scene.walks) { const a = el("button", "btn", S.scene.locked ? "Open the homicide enquiry" : "Open an enquiry"); a.onclick = openEnquiry; r.append(a); }
  else v.append(el("p", "muted", "You decide whether to open an enquiry once you've been to the scene. Nothing is moved until you've finished there. If you're sure it's an accident, you can write it off now without going."));
  if (!S.scene.locked) { const b = el("button", "btn2", "Write it off as an accident"); b.onclick = closeAccident; r.append(b); }
  if (r.children.length) v.append(r);
}
/* Tap a line with a time in it to put it on your own timeline, with its source filled in. You still choose what goes on. */
const TIMED = /\b([01]\d|2[0-3])[:.][0-5]\d\b/;
function timedLine(line, code) {
  const m = line.match(TIMED); if (!m) return document.createTextNode(line);
  const b = el("button", "tl-line", line); b.type = "button"; b.title = "Add this to your timeline";
  b.onclick = e => { e.stopPropagation(); addToTimeline(line, code); };
  return b;
}
/* The analyst's desk (Steve, 2 Jan): two of your documents side by side, any timed line onto your timeline,
   and a cross-check of the numbers and addresses that turn up in more than one document. It finds overlaps;
   it never says which ones matter. */
function deskDocs() {
  const have = new Set([...S.pinned, ...S.seenDocs, ...S.orders.filter(o => o.status === "landed" && !o.nil).map(o => o.id)]);
  return [...have].filter(c => { const d = docOf(c); return d && typeof d.text === "string" && d.text.length > 40; });
}
const DESK_RE = /\+44 ?7700 ?900 ?\d{3}|\b0(?:2\d|6|800) ?\d{3} ?\d{4}\b|\b\d{1,3}(?:\.\d{1,3}){3}\b|\b(?:[0-9A-F]{2}:){5}[0-9A-F]{2}\b|\b35 ?\d{6} ?\d{6} ?\d\b/g;
function deskCross(codes) {
  const seen = {};
  for (const c of codes) for (const m of (docOf(c).text.match(DESK_RE) || [])) { const k = m.replace(/\s/g, ""); (seen[k] = seen[k] || { show: m, in: new Set() }).in.add(c); }
  return Object.values(seen).filter(x => x.in.size > 1).sort((a, b) => b.in.size - a.in.size || a.show.localeCompare(b.show));
}
function openDesk() {
  const old = $("desk"); if (old) old.remove();
  const host = el("div", "desk"); host.id = "desk"; host.setAttribute("role", "dialog"); host.setAttribute("aria-label", "Analyst's desk");
  const codes = deskDocs(); S.desk = S.desk || { a: codes[0] || "", b: codes[1] || "" };
  const head = el("div", "desk-head"); head.append(el("h2", null, "Analyst's desk"));
  const shut = el("button", "btn2", "Close the desk"); shut.onclick = () => host.remove(); head.append(shut); host.append(head);
  if (codes.length < 2) { host.append(el("p", "muted", "You need at least two documents on the case to work with here.")); document.body.append(host); return; }
  host.append(el("p", "muted", "Lay two documents side by side. Tap a line with a time in it to put it on your timeline."));
  const cols = el("div", "desk-cols");
  const col = side => {
    const c = el("div", "desk-col"), s = el("select"); s.setAttribute("aria-label", side === "a" ? "Left document" : "Right document");
    for (const k of codes) { const o = el("option", null, docOf(k).n); o.value = k; s.append(o); }
    s.value = codes.includes(S.desk[side]) ? S.desk[side] : codes[side === "a" ? 0 : 1];
    const body = el("div", "desk-doc");
    const paint = () => { S.desk[side] = s.value; save(); body.replaceChildren(); const d = docOf(s.value); markSeen(s.value);
      for (const ln of d.text.split("\n")) { if (TIMED.test(ln)) { const b = el("button", "desk-line", ln); b.type = "button"; b.title = "Put this on your timeline"; b.onclick = () => addToTimeline(ln, s.value); body.append(b); } else body.append(el("div", "desk-txt", ln || "\u00a0")); } };
    s.onchange = paint; c.append(s, body); paint(); return c;
  };
  cols.append(col("a"), col("b")); host.append(cols);
  const xr = el("div", "card desk-x"); xr.append(el("h3", null, "Cross-check"), el("p", "muted", "Numbers, addresses, handset and hardware IDs that appear in more than one of your documents."));
  const xb = el("button", "btn2", "Run the cross-check"); const xl = el("ul", "list");
  xb.onclick = () => { xl.replaceChildren(); const hits = deskCross(codes); if (!hits.length) xl.append(el("li", "muted", "Nothing turns up in more than one document yet."));
    for (const h of hits) xl.append(el("li", null, h.show + ": " + [...h.in].map(k => docOf(k).n).join("; "))); };
  xr.append(xb, xl); host.append(xr);
  document.body.append(host);
}
function addToTimeline(line, code) {
  const tm = (line.match(TIMED) || [""])[0].replace(".", ":"), dm = line.match(/\b(Thu|Fri|Sat|Sun|Mon)\b/), h = +tm.slice(0, 2);
  const day = dm ? dm[1] : h >= 12 ? "Fri" : "Sat";
  sheet(box => {
    box.append(el("h2", null, "Add to your timeline"), el("div", "meta", "From: " + itemName(code)));
    const dsel = el("select"); dsel.setAttribute("aria-label", "Day"); for (const dd of TL_DAYS) { const o = el("option", null, dd); o.value = dd; dsel.append(o); } dsel.value = day;
    const ti = el("input"); ti.type = "text"; ti.value = tm; ti.maxLength = 5; ti.setAttribute("aria-label", "Time, 24-hour");
    const tx = el("input"); tx.type = "text"; tx.value = line.replace(/\s+/g, " ").trim().slice(0, 120); tx.maxLength = 120; tx.className = "full"; tx.setAttribute("aria-label", "What happened");
    const r1 = el("div", "row"); r1.append(dsel, ti); box.append(r1, el("p", "muted", "Say what happened in your own words, or keep the line as it is."), tx);
    const r = el("div", "row"); const go = el("button", "btn", "Add"); const no = el("button", "btn2", "Cancel"); no.onclick = closeSheet;
    go.onclick = () => { const m = /^(\d{1,2})[:.]?(\d{2})$/.exec(ti.value.trim()); if (!m || +m[1] > 23 || +m[2] > 59) return toast("Give the time as 24-hour, like 23:41."); if (!tx.value.trim()) return toast("Say what happened.");
      S.mytl = S.mytl || []; S.mytl.push({ t: dsel.value + " " + m[1].padStart(2, "0") + ":" + m[2], x: tx.value.trim(), src: code }); save(); closeSheet(); toast("Added to your timeline."); renderAll(); };
    r.append(go, no); box.append(r);
  });
}
function docCard(code, opts = {}) {
  const d = docOf(code), c = el("div", "card");
  const h = el("h3", null, d.n); if (opts.isNew) h.append(el("span", "tag new", "New")); c.append(h);
  const o = S.orders.find(x => x.id === code);
  c.append(el("div", "meta", d.src + (o && o.landedAt != null ? " · landed " + fmt(o.landedAt) : "")));
  const body = el("div", /LOG|^KALE|^MOBILE SUBSCRIBER|^VALLEY DOOR-KNOCK/.test(d.text) || code === "PANEL" || code === "GATE" || code === "TLEDGER" ? "mono" : "doc", d.text);
  { const ev = ((window.PHOTO_FILES || {}).evidence || {}), vid = ev[code.toLowerCase() + "-video"], pic = ev[code.toLowerCase()];
    if (d !== C.DOCS.WCAMX && (vid || pic)) { const m = vid ? el("video") : el("img"); m.src = vid || pic; m.className = "evmedia"; m.style.cssText = "width:100%;border-radius:8px;margin:6px 0;background:#000"; if (vid) { m.controls = true; m.playsInline = true; m.preload = "metadata"; if (pic) m.poster = pic; } else m.alt = d.n + ", still"; body.prepend(m); } }
  if (code === "TSMUDGE") { const g = evPicture(code); g.style.cssText = "width:160px;height:300px;margin:6px 0"; body.prepend(g); }
  if (TIMED.test(d.text)) { const media = body.querySelector("video,img"); body.textContent = ""; if (media) body.append(media); for (const line of d.text.split("\n")) body.append(timedLine(line, code), "\n"); }
  if (!opts.open) { body.hidden = true; }
  const r = el("div", "row");
  const t = el("button", "btn2", opts.open ? "Hide" : "Read"); t.onclick = () => { body.hidden = !body.hidden; t.textContent = body.hidden ? "Read" : "Hide"; markSeen(code); };
  r.append(t);
  if (PHONE_OF[code]) { const pb = el("button", "btn", "Look through the phone"); pb.onclick = () => { markSeen(code); openPhone(PHONE_OF[code]); }; r.append(pb); }
  if (!S.pinned.includes(code)) { const p = el("button", "btn3", "Pin to board"); p.onclick = () => { pin(code); }; r.append(p); }
  else r.append(el("span", "tag ok", "On the board"));
  c.append(r, body);
  if (/^CS_/.test(code)) {
    S.triage = S.triage || {};
    const tr = el("div", "chips"); tr.append(el("span", "muted", "Your call on this tip: "));
    for (const [k, lab] of TRIAGE) { const b = el("button", "chip", lab); b.type = "button"; b.setAttribute("aria-pressed", String(S.triage[code] === k)); b.onclick = () => { S.triage[code] = S.triage[code] === k ? undefined : k; save(); for (const x of tr.querySelectorAll("button")) x.setAttribute("aria-pressed", String(x === b && S.triage[code] === k)); }; tr.append(b); }
    c.append(tr);
  }
  return c;
}
const TRIAGE = [["follow", "Follow up"], ["check", "Needs checking"], ["noise", "Noise"]];
/* ---------- a phone the player looks through themselves ---------- */
const PHONE_OF = { TNOW: "tess_now", TDL: "tess_restored", MPHONE: "martin" };
/* The phones look and behave like a real modern smartphone (Steve, 30 Dec), never an iPhone: no Apple name, logo or icons. The handset, the camera hole, the status bar,
   the home bar, icons drawn for the game and a real-feeling gallery. The apps stay look-alikes with made-up names: no real logos. */
const SVGI = body => '<svg viewBox="0 0 60 60" aria-hidden="true">' + body + '</svg>';
const PH_ICONS = {
  messages: ["linear-gradient(#5ab8ff,#2479e8)", SVGI('<path d="M30 13c-11 0-19 6.6-19 14.8 0 4.7 2.7 8.9 6.9 11.6-.4 2.6-1.9 5-4 6.6 3.6.2 7-1 9.6-3.2 2 .5 4.2.8 6.5.8 11 0 19-6.6 19-14.8S41 13 30 13z" fill="#fff"/>')],
  calls: ["linear-gradient(#6ff07a,#16c13a)", SVGI('<path d="M22 14c1.6 0 3 3.8 3.8 6.6.4 1.4-.2 2.6-1.4 3.4l-1.6 1.1c1.6 4 5 7.6 9.1 9.3l1.1-1.6c.8-1.2 2-1.8 3.4-1.4 2.8.8 6.6 2.2 6.6 3.8 0 3.3-3.3 7.8-7.6 6.9C25 40 18 33 15.1 21.6 14.2 17.3 18.7 14 22 14z" fill="#fff"/>')],
  photos: ["linear-gradient(#ffd27a,#ff8a5c)", SVGI('<rect x="11" y="15" width="38" height="30" rx="4" fill="#fff"/><circle cx="22" cy="24" r="4" fill="#ffb347"/><path d="M13 43l11-11 7 7 6-5 10 9z" fill="#3fb37f"/>')],
  camera: ["linear-gradient(#d9dbe0,#9a9ea8)", SVGI('<rect x="11" y="20" width="38" height="25" rx="5" fill="#2b2d33"/><rect x="22" y="15" width="16" height="7" rx="2" fill="#2b2d33"/><circle cx="30" cy="32.5" r="8.5" fill="#55585f"/><circle cx="30" cy="32.5" r="5.5" fill="#1d1f24"/><circle cx="43" cy="25" r="1.6" fill="#f5d142"/>')],
  notes: ["#fff", SVGI('<rect x="0" y="0" width="60" height="15" fill="#f8cc3c"/><g stroke="#d8d8dc" stroke-width="1.4"><path d="M8 27h44M8 35h44M8 43h44M8 51h44"/></g>')],
  clock: ["#111", SVGI('<circle cx="30" cy="30" r="21" fill="#fff"/><path d="M30 30V16M30 30l9 6" stroke="#111" stroke-width="2.6" stroke-linecap="round"/><path d="M30 30l-8 12" stroke="#f97316" stroke-width="1.4"/><circle cx="30" cy="30" r="2" fill="#f97316"/>')],
  calc: ["#1c1c1e", SVGI('<rect x="12" y="12" width="15" height="15" rx="7.5" fill="#a5a5a5"/><rect x="33" y="12" width="15" height="15" rx="7.5" fill="#ff9f0a"/><rect x="12" y="33" width="15" height="15" rx="7.5" fill="#505050"/><rect x="33" y="33" width="15" height="15" rx="7.5" fill="#ff9f0a"/>')],
  weather: ["linear-gradient(#4aa3f0,#1f6fd1)", SVGI('<circle cx="24" cy="24" r="8" fill="#ffd54a"/><path d="M20 43h22a7 7 0 0 0 0-14 9 9 0 0 0-17 2 6 6 0 0 0-5 12z" fill="#fff"/>')],
  maps: ["linear-gradient(#e9f2df,#cfe3c2)", SVGI('<path d="M0 40 L60 18 L60 26 L0 48z" fill="#fff"/><path d="M38 0 L46 0 L22 60 L14 60z" fill="#f6c94a"/><path d="M30 14c-5 0-9 4-9 9 0 7 9 16 9 16s9-9 9-16c0-5-4-9-9-9z" fill="#ef4444"/><circle cx="30" cy="23" r="3.4" fill="#fff"/>')],
  mail: ["linear-gradient(#55b6ff,#1b7cf0)", SVGI('<rect x="11" y="18" width="38" height="25" rx="3" fill="#fff"/><path d="M12 20l18 13 18-13" fill="none" stroke="#1b7cf0" stroke-width="2.4"/>')],
  store: ["linear-gradient(#24c6fb,#1a73e8)", SVGI('<path d="M20 22h20l-2 21H22z" fill="none" stroke="#fff" stroke-width="3" stroke-linejoin="round"/><path d="M25 22v-3a5 5 0 0 1 10 0v3" fill="none" stroke="#fff" stroke-width="3"/>')],
  settings: ["linear-gradient(#a3a7ae,#6c7079)", SVGI('<circle cx="30" cy="30" r="17" fill="none" stroke="#3c3f45" stroke-width="5" stroke-dasharray="5 4"/><circle cx="30" cy="30" r="12" fill="#d6d8dc"/><circle cx="30" cy="30" r="5" fill="#6c7079"/>')],
  music: ["linear-gradient(#fb5c74,#fa233b)", SVGI('<path d="M25 40V20l17-4v20" fill="none" stroke="#fff" stroke-width="3"/><circle cx="21" cy="40" r="5" fill="#fff"/><circle cx="38" cy="36" r="5" fill="#fff"/>')],
  puzzle: ["linear-gradient(#8b6fd1,#5b3fa8)", SVGI('<g fill="#fff"><rect x="14" y="14" width="9" height="9" rx="2"/><rect x="25.5" y="14" width="9" height="9" rx="2" opacity=".5"/><rect x="37" y="14" width="9" height="9" rx="2"/><rect x="14" y="25.5" width="9" height="9" rx="2" opacity=".5"/><rect x="25.5" y="25.5" width="9" height="9" rx="2"/><rect x="37" y="25.5" width="9" height="9" rx="2" opacity=".5"/><rect x="14" y="37" width="9" height="9" rx="2"/><rect x="25.5" y="37" width="9" height="9" rx="2" opacity=".5"/><rect x="37" y="37" width="9" height="9" rx="2"/></g>')],
  bank: ["linear-gradient(#1f8a5b,#0f5c3b)", SVGI('<path d="M14 26l16-10 16 10z" fill="#fff"/><g fill="#fff"><rect x="17" y="28" width="4" height="12"/><rect x="28" y="28" width="4" height="12"/><rect x="39" y="28" width="4" height="12"/><rect x="14" y="42" width="32" height="4"/></g>')],
  gate: ["linear-gradient(#f59e0b,#b45309)", SVGI('<g stroke="#fff" stroke-width="3" fill="none"><rect x="14" y="20" width="32" height="24" rx="2"/><path d="M14 28h32M22 20v24M30 20v24M38 20v24"/></g>')],
  snapz: ["#fffc00", SVGI('<path d="M30 14l5 11 12 1.4-9 8 2.6 12L30 40.4 19.4 46.4 22 34.4l-9-8 12-1.4z" fill="#fff" stroke="#111" stroke-width="2.4" stroke-linejoin="round"/>')],
  loopr: ["#111", SVGI('<g fill="none" stroke-width="4"><circle cx="28.5" cy="28.5" r="8" stroke="#25f4ee"/><circle cx="31.5" cy="31.5" r="8" stroke="#fe2c55"/><circle cx="30" cy="30" r="8" stroke="#fff"/></g>')],
  facepage: ["linear-gradient(#3b82f6,#1d4ed8)", SVGI('<circle cx="24" cy="24" r="6" fill="#fff"/><path d="M13 42c0-7 5-11 11-11s11 4 11 11z" fill="#fff"/><circle cx="39" cy="27" r="4.5" fill="#fff" opacity=".75"/><path d="M33 42c.6-5 3.6-8.4 6-8.4 4 0 8 3.4 8 8.4z" fill="#fff" opacity=".75"/>')]
};
const PH_DAYS = { Sat: "Saturday", Sun: "Sunday", Mon: "Monday", Tue: "Tuesday", Wed: "Wednesday", Thu: "Thursday", Fri: "Friday" };
function phDay(at) { const m = /^(Sat|Sun|Mon|Tue|Wed|Thu|Fri)\b/.exec(at || ""); return m ? PH_DAYS[m[1]] : (at || "Earlier"); }
function phIcon(a) { const ic = el("span", "ph-icon"); const d = PH_ICONS[a.id]; if (d) { ic.style.background = d[0]; ic.innerHTML = d[1]; ic.classList.add("ios"); } else { ic.textContent = a.icon || "\u25a2"; ic.style.background = a.colour || "#888"; } return ic; }
function phStatus(time) {
  const b = el("div", "ph-bar"); b.append(el("span", "ph-btime", time || ""));
  const r = el("span", "ph-bicons"); r.innerHTML = '<svg viewBox="0 0 18 12" width="17" height="11" aria-hidden="true"><g fill="currentColor"><rect x="0" y="8" width="3" height="4" rx="1"/><rect x="5" y="5.5" width="3" height="6.5" rx="1"/><rect x="10" y="3" width="3" height="9" rx="1"/><rect x="15" y="0" width="3" height="12" rx="1"/></g></svg><span class="ph-net">4G</span><svg viewBox="0 0 27 13" width="25" height="12" aria-hidden="true"><rect x=".5" y=".5" width="22" height="12" rx="3.5" fill="none" stroke="currentColor" opacity=".45"/><rect x="2" y="2" width="15" height="9" rx="2" fill="currentColor"/><rect x="24" y="4" width="2" height="5" rx="1" fill="currentColor" opacity=".5"/></svg>';
  b.append(r); return b;
}
function openPhone(id) {
  const ph0 = (window.PHONES || {})[id]; if (!ph0) return;
  if (id === "tess_now") { if ((S.tphone || {}).withdrawn) { toast("Tess took her phone back. You'd need her consent again, or a warrant."); return; } tessPhoneLooked(); }
  // a phone in someone's hand shows the time now, and nothing that hasn't happened yet.
  // The test link jumps straight into her interview at 8am, so there the phone reads as Saturday evening, when she'd really be seen.
  const now = () => TRY ? Math.max(outerNow(), 19 * 60 + 30) : outerNow();
  const phoneShows = at => { if (!ph0.live) return true; const m = /^(Sat|Sun|Mon|Tue|Wed|Thu|Fri) (\d\d):(\d\d)/.exec(at || ""); return !m || DAYS.indexOf(m[1]) * 1440 + (+m[2]) * 60 + (+m[3]) <= now(); };
  const ph = ph0.live ? (() => { const t = now(), w = at => { const m = /^(Sat|Sun|Mon|Tue|Wed|Thu|Fri) (\d\d):(\d\d)/.exec(at || ""); return !m || DAYS.indexOf(m[1]) * 1440 + (+m[2]) * 60 + (+m[3]) <= t; };
    return { ...ph0, time: fmt(t, 1).slice(4), messages: ph0.messages.map(th => ({ ...th, msgs: th.msgs.filter(x => w(x.at)) })).filter(th => th.msgs.length), calls: ph0.calls.filter(c => w(c.at)) }; })() : ph0;
  S.phoneSeen = S.phoneSeen || {}; S.phoneSeen[id] = S.phoneSeen[id] || []; save();
  sheet(box => {
    const hd = el("div", "row ph-head"); const tb = el("button", "btn2", "Put the phone down"); tb.onclick = closeSheet; hd.append(el("h2", null, ph.label || ph.owner + "'s phone"), tb); box.append(hd);
    box.classList.add("ph-box");
    const fr = el("div", "phone"); fr.style.setProperty("--wp", ph.wallpaper || "#334");
    const bar = phStatus(ph.time); const isl = el("div", "ph-punch");
    const scr = el("div", "ph-screen"); const hb = el("button", "ph-homebar"); hb.type = "button"; hb.setAttribute("aria-label", "Swipe up to go home"); hb.onclick = () => { if (!scr.classList.contains("ph-lock") && !scr.classList.contains("ph-exam-view")) home(); };
    fr.append(isl, bar, scr, hb); box.append(fr);
    // the status bar goes dark over light screens, like a real one
    if (window.MutationObserver) new MutationObserver(() => { bar.classList.toggle("dark", !/ph-home|ph-lock|ph-exam-view|ph-snapview|ph-in-loopr|ph-photoview/.test(scr.className)); }).observe(scr, { attributes: true, attributeFilter: ["class"] });
    const close = el("div", "row"); const cb = el("button", "btn2", "Put the phone down"); cb.onclick = closeSheet; close.append(cb); box.append(close);
    const tp = S.tphone = S.tphone || {};
    // looking at the handset itself: the back, the screen when it dims, the SIM (only while she's letting you look, in the interview)
    if (id === "tess_now") { const ex = el("div", "row ph-exam");
      const look = el("button", "btn2", "Examine the phone"); look.onclick = () => examine("front"); ex.append(look);
      if (cur === "tess" && S.P.tess.inSession) { const sim = el("button", "btn2", "Ask to check the SIM"); sim.onclick = () => showSim(); ex.append(sim); }
      box.insertBefore(ex, close); }
    // looking the handset over: front, back and edges. The side button locks it; the dark glass holds whatever her fingers left.
    let dark = false;
    const examine = view => { scr.replaceChildren(); scr.className = "ph-screen ph-exam-view"; scr.style.backgroundImage = "";
      scr.append(top("Examining the phone", home));
      const vs = el("div", "ph-views"); for (const [v, n] of [["front", "Front"], ["back", "Back"], ["edges", "Edges"]]) { const b = el("button", "ph-tab" + (v === view ? " on" : ""), n); b.type = "button"; b.onclick = () => examine(v); vs.append(b); } scr.append(vs);
      const stage = el("div", "ph-stage"); scr.append(stage);
      if (view === "front") { const body = el("div", "ph-body"); const glass = el("button", "ph-glassbtn" + (dark ? " dark" : "")); glass.type = "button"; glass.setAttribute("aria-label", dark ? "The phone's screen, dark" : "The phone's screen");
        if (dark) { glass.append(prints()); glass.onclick = () => { dark = false; examine("front"); }; }
        else { glass.append(el("span", "ph-glasstime", ph.time || ""), el("span", "ph-glassdate", "Saturday")); glass.onclick = home; }
        body.append(el("span", "ph-speaker"), glass); stage.append(body);
        if (dark) { const r = el("div", "row"); const pb = el("button", "btn3", S.pinned.includes("TSMUDGE") ? "Photographed" : "Photograph it"); pb.disabled = S.pinned.includes("TSMUDGE"); pb.onclick = () => { pin("TSMUDGE"); pb.textContent = "Photographed"; pb.disabled = true; }; r.append(pb); scr.append(r); } }
      else if (view === "back") { const b = el("div", "ph-backplate"); b.append(el("div", "ph-cam"), el("div", "ph-label", "NV-7  A2219\nIMEI 35 209611 482713 4")); stage.append(b);
        const r = el("div", "row"); const pb = el("button", "btn3", S.pinned.includes("TBACK") ? "Photographed" : "Photograph it"); pb.disabled = S.pinned.includes("TBACK"); pb.onclick = () => { pin("TBACK"); pb.textContent = "Photographed"; pb.disabled = true; }; r.append(pb); scr.append(r); }
      else { const side = el("div", "ph-side"); side.append(el("span", "ph-vol up"), el("span", "ph-vol down"), el("span", "ph-tray"));
        const pw = el("button", "ph-power"); pw.type = "button"; pw.setAttribute("aria-label", "Button on the right edge"); pw.onclick = () => { dark = true; examine("front"); };
        side.append(pw); stage.append(side); } };
    const prints = phonePrints;
    const showSim = () => { tp.simAsked = 1; save(); scr.replaceChildren(); scr.className = "ph-screen ph-app-screen"; scr.style.backgroundImage = "";
      scr.append(top("SIM tray", home)); scr.append(el("p", "ph-sub", "She shrugs and pops the tray out with an earring.")); const c = el("div", "ph-simcard"); c.append(el("div", "ph-chip"), el("div", "ph-iccid", "89 64 01 0123 4567 8901 2")); scr.append(c);
      const r = el("div", "row"); const pb = el("button", "btn3", S.pinned.includes("TSIM") ? "Photographed" : "Photograph it"); pb.disabled = S.pinned.includes("TSIM"); pb.onclick = () => { pin("TSIM"); pb.textContent = "Photographed"; pb.disabled = true; }; r.append(pb); scr.append(r); };
    // the seized phone is locked: her pattern opens it, or the forensics unit breaks in, which takes a day
    const unlocked = () => tp.unlocked || (tp.bruteAt && outerNow() >= tp.bruteAt);
    const lockScreen = () => { scr.replaceChildren(); scr.className = "ph-screen ph-lock"; scr.style.backgroundImage = "";
      scr.append(el("div", "ph-locktime", ph.time || ""), el("p", "ph-sub", tp.bruteAt ? "With the forensics unit. They expect to be in by " + fmt(tp.bruteAt) + "." : "Draw pattern to unlock"));
      const grid = el("div", "ph-dots"); let seq = "";
      const line = patternSvg("", "ph-drawn"); grid.append(line);
      for (let n = 1; n <= 9; n++) { const d = el("button", "ph-dot"); d.type = "button"; d.setAttribute("aria-label", "Dot " + n); d.onclick = () => { if (seq.includes(String(n))) return; seq += n; d.classList.add("on"); line.replaceWith(patternSvg(seq, "ph-drawn")); }; grid.append(d); }
      scr.append(grid);
      const r = el("div", "row"); const go = el("button", "btn", "Unlock"); go.onclick = () => { tp.tries = (tp.tries || 0) + 1;
        if (seq === TESS_PATTERN) { tp.unlocked = outerNow(); save(); toast("It opened."); home(); } else { save(); toast(tp.tries >= 5 ? "Wrong pattern. Too many tries: the phone has locked for a while." : "Wrong pattern."); lockScreen(); } };
      go.disabled = (tp.tries || 0) >= 5 && !tp.unlocked; const clr = el("button", "btn2", "Clear"); clr.onclick = lockScreen; r.append(go, clr);
      if (!tp.bruteAt) { const fu = el("button", "btn2", "Send it to the forensics unit to get in"); fu.onclick = () => { tp.bruteAt = outerNow() + 1440; save(); toast("The forensics unit has it. They expect to be in by " + fmt(tp.bruteAt) + "."); lockScreen(); }; r.append(fu); }
      scr.append(r); };
    const seen = k => { if (!S.phoneSeen[id].includes(k)) { S.phoneSeen[id].push(k); save(); } };
    const top = (title, back) => { const h = el("div", "ph-top"); if (back) { const b = el("button", "ph-back", "‹ Back"); b.type = "button"; b.onclick = back; h.append(b); } h.append(el("strong", null, title)); return h; };
    const home = () => {
      scr.replaceChildren(); scr.className = "ph-screen ph-home";
      scr.style.backgroundImage = ph.photo ? `linear-gradient(rgba(0,0,0,.2),rgba(0,0,0,.5)), url("${ph.photo}"), linear-gradient(160deg,var(--wp),#111)` : "";
      // a home screen like a real one: a clock widget, the apps, and a dock along the bottom
      const wg = el("div", "ph-widget"); wg.append(el("div", "ph-wtime", ph.time || ""), el("div", "ph-wdate", ph.live ? fmt(now(), 1).slice(0, 3) === "Sat" ? "Saturday" : fmt(now(), 1).slice(0, 3) : "Saturday"), el("div", "ph-wweather", "Ashby  \u2601 14\u00b0")); scr.append(wg);
      const DOCK = ["calls", "messages", "camera", "photos"], appBtn = a => { const b = el("button", "ph-app"); b.type = "button"; b.setAttribute("aria-label", a.n);
        const ic = phIcon(a); b.append(ic, el("span", "ph-name", a.n)); if (a.badge) b.append(el("span", "ph-badge", a.badge)); b.onclick = () => openApp(a); return b; };
      const g = el("div", "ph-grid"); for (const a of ph.apps) if (!DOCK.includes(a.id)) g.append(appBtn(a)); scr.append(g);
      scr.append(el("div", "ph-pagedots", "\u25cf \u25cb"));
      const dk = el("div", "ph-dock"); for (const a of ph.apps) if (DOCK.includes(a.id)) dk.append(appBtn(a)); scr.append(dk);
    };
    const openApp = a => {
      seen(a.id); scr.replaceChildren(); scr.className = "ph-screen ph-app-screen ph-opening ph-in-" + a.id; scr.style.backgroundImage = ""; setTimeout(() => scr.classList.remove("ph-opening"), 320); scr.append(top(a.n, home));
      if (a.acct) { const gear = el("button", "ph-gear", "\u2699"); gear.type = "button"; gear.setAttribute("aria-label", a.n + " settings"); gear.onclick = () => appSettings(a); scr.firstChild.append(gear); }
      const list = el("div", "ph-list"); scr.append(list);
      if (a.id === "messages") {
        if (!ph.messages.length) list.append(el("p", "ph-empty", "No messages"));
        const tAt = at => { const m = /^(Sat|Sun|Mon|Tue|Wed|Thu|Fri) (\d\d):(\d\d)/.exec(at || ""); return m ? (DAYS.indexOf(m[1]) || 7) * 1440 + (+m[2]) * 60 + (+m[3]) : -1; };
        for (const th of [...ph.messages].sort((x, y) => tAt(y.msgs[y.msgs.length - 1].at) - tAt(x.msgs[x.msgs.length - 1].at))) { const last = th.msgs[th.msgs.length - 1]; const r = el("button", "ph-row"); r.type = "button";
          r.append(el("strong", null, th.with), el("span", "ph-sub", last.t.slice(0, 48) + (last.t.length > 48 ? "..." : "")), el("span", "ph-at", last.at)); r.onclick = () => thread(th, a); list.append(r); }
      } else if (a.id === "calls") {
        if (!ph.calls.length) list.append(el("p", "ph-empty", "No recent calls"));
        for (const c of ph.calls) { const r = el("div", "ph-row" + (c.dir === "missed" ? " ph-missed" : ""));
          r.append(el("strong", null, c.who), el("span", "ph-sub", (c.dir === "in" ? "Incoming" : c.dir === "out" ? "Outgoing" : "Missed") + (c.len ? " · " + c.len : "")), el("span", "ph-at", c.at)); list.append(r); }
      } else if (a.id === "notes") {
        if (!ph.notes.length) list.append(el("p", "ph-empty", "No notes"));
        for (const n of ph.notes) { const r = el("button", "ph-row"); r.type = "button"; r.append(el("strong", null, n.title || n.t.split("\n")[0]), el("span", "ph-at", n.at));
          r.onclick = () => { seen("note:" + (n.title || n.at)); scr.replaceChildren(); scr.append(top(n.title || "Note", () => openApp(a))); const d = el("div", "ph-note", n.t); scr.append(d); }; list.append(r); }
      } else if (a.id === "photos") {
        // like the real Photos app: a square grid grouped by day; tap one to fill the screen, swipe between them, (i) for the details
        const ps = (ph.photos || []).filter(x => !ph.live || phoneShows(x.at));
        if (!ps.length) list.append(el("p", "ph-empty", "No photos"));
        let lastDay = null, grid = null;
        ps.forEach((x, k) => { const d = phDay(x.at); if (d !== lastDay) { lastDay = d; list.append(el("div", "ph-photoday", d)); grid = el("div", "ph-photos"); list.append(grid); }
          const b = el("button", "ph-thumb"); b.type = "button"; b.setAttribute("aria-label", "Photo, " + x.at); b.style.backgroundImage = 'url("' + x.src + '")'; b.onclick = () => photoView(ps, k, a); grid.append(b); });
        if (ps.length) list.append(el("div", "ph-photocount", ps.length + " Photo" + (ps.length > 1 ? "s" : "")));
      } else if (a.id === "mail") {
        // an inbox like a real one: newest first, unread in bold, tap to read
        const tAt2 = at => { const m = /^(Sat|Sun|Mon|Tue|Wed|Thu|Fri) (\d\d):(\d\d)/.exec(at || ""); return m ? (DAYS.indexOf(m[1]) || 7) * 1440 + (+m[2]) * 60 + (+m[3]) : -1; };
        const ms = (ph.mail || []).filter(x => !ph.live || phoneShows(x.at)).sort((x, y) => tAt2(y.at) - tAt2(x.at));
        list.append(el("div", "ph-search", "\u2315  Search mail"));
        if (!ms.length) list.append(el("p", "ph-empty", "No mail"));
        for (const m of ms) { const r = el("button", "ph-row ph-mailrow" + (m.unread && !tp["mail:" + m.at] ? " unread" : "")); r.type = "button";
          r.append(el("strong", null, m.from), el("span", "ph-at", m.at.replace(/^Sat /, ph.live ? "" : "Sat ")), el("span", "ph-subj", m.sub), el("span", "ph-sub", m.body.replace(/\s+/g, " ").slice(0, 70) + "\u2026"));
          r.onclick = () => { tp["mail:" + m.at] = 1; save(); seen("mail:" + m.at); scr.replaceChildren(); scr.append(top("Inbox", () => openApp(a)));
            const v = el("div", "ph-mail"); v.append(el("h3", null, m.sub)); const hd3 = el("div", "ph-mailhead"); const av = el("span", "ph-av", m.from[0]); av.style.background = "#64748b";
            const who = el("div"); who.append(el("strong", null, m.from), el("div", "ph-sub", m.addr), el("div", "ph-sub", "to me \u00b7 " + m.at)); hd3.append(av, who); v.append(hd3, el("div", "ph-mailbody", m.body)); scr.append(v); };
          list.append(r); }
      } else if (a.id === "maps") {
        // a map of the valley, a search box, saved places, recents and the timeline setting
        const mp = a.maps || {}; const map = el("div", "ph-map"); map.innerHTML = '<svg viewBox="0 0 300 200" aria-hidden="true"><rect width="300" height="200" fill="#e8efe3"/><path d="M0 150 C60 140 90 160 150 120 S240 60 300 70" stroke="#9ec5e8" stroke-width="8" fill="none"/><path d="M10 40 L120 90 L180 100 L290 160" stroke="#fff" stroke-width="7" fill="none"/><path d="M10 40 L120 90 L180 100 L290 160" stroke="#f5c542" stroke-width="3" fill="none"/><path d="M120 90 L110 190" stroke="#fff" stroke-width="5" fill="none"/><rect x="200" y="20" width="60" height="40" fill="#cfe3c3"/><rect x="30" y="120" width="50" height="30" fill="#d9d4cc"/><circle cx="150" cy="105" r="6" fill="#2563eb" stroke="#fff" stroke-width="2"/></svg>';
        map.append(el("span", "ph-maplbl l1", "Ashby"), el("span", "ph-maplbl l2", "Ashby Valley Rd"), el("span", "ph-maplbl l3", "Ashby River")); list.append(map);
        list.append(el("div", "ph-search", "\u2315  Search here"));
        const sec2 = t => list.append(el("div", "ph-sec", t)), r2 = (k2, v) => { const r = el("div", "ph-row"); r.append(el("span", null, k2), el("span", "ph-sub", v)); list.append(r); };
        sec2("Saved"); r2("\u2302 Home", mp.home ? "Saved" : "Set location"); r2("\u25a3 Work", mp.work || "Set location");
        sec2("Recent"); if (!(mp.recent || []).length) list.append(el("p", "ph-empty", "No recent places")); for (const [n2, d] of (mp.recent || [])) r2(n2, d);
        sec2("Your timeline"); list.append(el("p", "ph-empty", mp.timeline || ""));
      } else if (a.id === "bank") {
        for (const ac of ph.bank.accounts) { const r = el("button", "ph-row"); r.type = "button"; r.append(el("strong", null, ac.n), el("span", "ph-at", ac.bal));
          r.onclick = () => { seen("bank:" + ac.n); scr.replaceChildren(); scr.append(top(ac.n, () => openApp(a))); scr.append(el("div", "ph-bal", ac.bal));
            const l2 = el("div", "ph-list"); for (const [d, t, amt] of ac.tx) { const x = el("div", "ph-row"); x.append(el("span", null, t), el("span", "ph-at" + (amt[0] === "+" ? " ph-in" : ""), amt), el("span", "ph-sub", d)); l2.append(x); } scr.append(l2); }; list.append(r); }
      } else if (a.feed) {
        // social apps: a list of posts, chats or videos, each with who, what and when
        if (a.tabs) { const tb = el("div", "ph-tabs"); for (const t of a.tabs) tb.append(el("span", "ph-tab", t)); list.append(tb); }
        const fs = a.feed.filter(x => !ph.live || !x.at || phoneShows(x.at));
        if (!fs.length) list.append(el("p", "ph-empty", a.empty || "Nothing here yet"));
        const kind = a.id === "facepage" ? "social" : a.id === "loopr" ? "video" : a.id === "snapz" ? "snap" : "";
        const initials = n => n.split(/\s+/).filter(w => /^[A-Z]/.test(w)).slice(0, 2).map(w => w[0]).join("") || n[0];
        for (const f of fs) {
          if (kind === "social") { const card = el("div", "ph-post"); const hd2 = el("div", "ph-posthead"); const av = el("span", "ph-av", initials(f.who)); av.style.background = "hsl(" + ([...f.who].reduce((x, ch) => x + ch.charCodeAt(0), 0) % 360) + ",45%,55%)";
            const nm = el("div"); nm.append(el("strong", null, f.who), el("div", "ph-at", f.at || "")); hd2.append(av, nm); card.append(hd2, el("div", "ph-posttext", f.t.replace(/ \u00b7 \d+ (likes|comments)$/, "")));
            const m = f.t.match(/(\d+) (likes|comments)$/); card.append(el("div", "ph-postfoot", (m ? m[1] + " " + m[2] + "  \u00b7  " : "") + "Like   Comment   Share")); list.append(card); }
          else if (kind === "video") { const v = el("div", "ph-vid"); const th = el("div", "ph-thumb2"); th.style.background = "linear-gradient(135deg,hsl(" + ([...f.t].reduce((x, ch) => x + ch.charCodeAt(0), 0) % 360) + ",40%,35%),#111)"; th.append(el("span", "ph-play", "\u25b6"));
            v.append(th, el("div", "ph-vidtitle", f.t), el("div", "ph-at", (f.who === "Watch history" ? "Watched " : f.who + " \u00b7 ") + (f.at || ""))); list.append(v); }
          else if (kind === "snap") { const r = el("button", "ph-row ph-snaprow"); r.type = "button"; const isNew = /New (snap|chat)/i.test(f.t) && !tp["snap:" + f.who + f.at];
            const sq = el("span", "ph-snapsq" + (isNew ? " new" : "")); r.append(sq, el("strong", null, f.who), el("span", "ph-sub", isNew ? (f.chat ? "New chat \u00b7 tap to view" : "New snap \u00b7 tap to view") : (/New (snap|chat)/.test(f.t) ? (f.chat ? "Chat \u00b7 Opened" : "Sent you a snap \u00b7 Opened") : f.t)), el("span", "ph-at", f.at || ""));
            r.onclick = ev => { ev.stopPropagation(); if (!isNew) { toast(f.who === "Map" ? f.t : "Opened snaps can't be viewed again."); return; } tp["snap:" + f.who + f.at] = 1; save(); openSnap(f, a); }; list.append(r); }
          else { const r = el("div", "ph-row"); r.append(el("strong", null, f.who), el("span", "ph-sub", f.t), el("span", "ph-at", f.at || "")); list.append(r); }
        }
        if (a.foot) list.append(el("p", "ph-empty", a.foot));
      } else if (a.stub) {
        for (const t of a.stub) list.append(el("div", "ph-row", t));
      } else if (a.id === "settings") {
        const pages = ph.pages || [{ n: "General", rows: ph.settings }];
        const SICON = { "Nimbus account": ["\u2601", "#3b82f6"], "Backup": ["\u21bb", "#0ea5e9"], "Wi-Fi": ["\u25cd", "#2563eb"], "Mobile network": ["\u2759", "#16a34a"], "Battery": ["\u25ae", "#22c55e"], "Screen lock": ["\u25a3", "#6b7280"], "About phone": ["i", "#6b7280"] };
        for (const pg of pages) { const r = el("button", "ph-row ph-setrow"); r.type = "button"; const [ic, col] = SICON[pg.n] || ["\u2022", "#888"]; const i2 = el("span", "ph-sicon", ic); i2.style.background = col;
          r.append(i2, el("span", null, pg.n), el("span", "ph-at", "\u203a")); r.onclick = () => settingsPage(pg, a); list.append(r); }
      }
    };
    const photoView = (ps, k, a) => { const x = ps[k]; seen("photo:" + x.src);
      scr.replaceChildren(); scr.className = "ph-screen ph-photoview"; scr.style.backgroundImage = "";
      const hd = el("div", "ph-pvtop"); const bk = el("button", "ph-back", "\u2039 All Photos"); bk.type = "button"; bk.onclick = () => openApp(a);
      const tl = el("div", "ph-pvtitle"); tl.append(el("strong", null, phDay(x.at)), el("span", null, (/\d\d:\d\d/.exec(x.at || "") || [""])[0]));
      hd.append(bk, tl); scr.append(hd);
      const wrap = el("div", "ph-pvimg"); const im = el("img"); im.src = x.src; im.alt = "Photo, " + x.at; im.draggable = false; wrap.append(im); scr.append(wrap);
      let zoomed = false; im.ondblclick = () => { zoomed = !zoomed; im.classList.toggle("zoom", zoomed); };
      let x0 = null; wrap.onpointerdown = e => { x0 = e.clientX; }; wrap.onpointerup = e => { if (x0 == null || zoomed) return; const dx = e.clientX - x0; x0 = null; if (dx < -40 && k < ps.length - 1) photoView(ps, k + 1, a); else if (dx > 40 && k > 0) photoView(ps, k - 1, a); };
      const info = el("div", "ph-pvinfo"); info.hidden = true; info.append(el("strong", null, phDay(x.at) + ", " + ((/\d\d:\d\d/.exec(x.at || "") || [""])[0])), el("div", null, "Taken on this phone"));
      if (x.cap) info.append(el("div", "ph-pvcap", x.cap));
      const tb = el("div", "ph-pvbar"); const ib = el("button", "ph-pvi", "\u24d8"); ib.type = "button"; ib.setAttribute("aria-label", "Photo details"); ib.onclick = () => { info.hidden = !info.hidden; };
      tb.append(el("span", "ph-pvi", "\u2b06"), el("span", "ph-pvi", "\u2661"), ib, el("span", "ph-pvi", "\u2715"));
      if (ps.length > 1) { const nav = el("div", "ph-pvnav"); const pv = el("button", "ph-pvarrow", "\u2039"); pv.type = "button"; pv.disabled = k === 0; pv.setAttribute("aria-label", "Previous photo"); pv.onclick = () => photoView(ps, k - 1, a); const nx = el("button", "ph-pvarrow", "\u203a"); nx.type = "button"; nx.disabled = k === ps.length - 1; nx.setAttribute("aria-label", "Next photo"); nx.onclick = () => photoView(ps, k + 1, a); nav.append(pv, el("span", null, (k + 1) + " of " + ps.length), nx); scr.append(nav); }
      scr.append(info, tb);
      if (x.cap) scr.append(el("p", "ph-sub ph-pvcapline", x.cap));
    };
    const openSnap = (f, a) => { if (f.chat) { scr.replaceChildren(); scr.className = "ph-screen ph-app-screen ph-in-snapz"; scr.append(top(f.who, () => openApp(a))); const l = el("div", "ph-thread"); const w = el("div", "ph-msg ph-them"); w.append(el("span", "ph-bubble", f.chat), el("span", "ph-time", f.at)); l.append(w); scr.append(l, el("div", "ph-snapreply ph-dark", "Send a chat")); return; }
      scr.replaceChildren(); scr.className = "ph-screen ph-snapview"; scr.style.backgroundImage = f.img ? 'url("' + f.img + '")' : "linear-gradient(160deg,#3a4a5a,#111)";
      const bar = el("div", "ph-snapbar"); const fill = el("span"); bar.append(fill); scr.append(bar, el("div", "ph-snapfrom", f.who + " \u00b7 " + (f.at || "")), el("div", "ph-snappic", f.pic || ""), el("div", "ph-snapcap", f.snap || ""), el("div", "ph-snapreply", "Send a chat"));
      requestAnimationFrame(() => { fill.style.width = "100%"; }); const back = () => { clearTimeout(t); scr.onclick = null; if (scr.classList.contains("ph-snapview") && scr.isConnected) openApp(a); }; const t = setTimeout(back, 8000); scr.onclick = back; };
    // each app's own settings: the account, privacy, and a download of the account's data (sent to the account's email, like the real ones)
    const appSettings = a => { seen("appset:" + a.id); scr.replaceChildren(); scr.className = "ph-screen ph-app-screen"; scr.append(top(a.n + " settings", () => openApp(a)));
      const l = el("div", "ph-list"); scr.append(l); const ac = a.acct;
      const sec = t => l.append(el("div", "ph-sec", t)), row = (k2, v) => { const r = el("div", "ph-row"); r.append(el("span", null, k2), el("span", "ph-sub", v)); l.append(r); };
      sec("Account"); row("Username", ac.user); row("Email", ac.email); row("Mobile", ac.mobile || "Not added"); row("Joined", ac.since); row("Signed in on this phone", ac.signedIn || "");
      sec("Privacy"); for (const [k2, v] of (ac.privacy || [])) row(k2, v);
      sec("Notifications"); row("Push notifications", "On");
      sec("Your data"); const key = "takeout:" + a.id, done = tp[key];
      const dl = el("button", "ph-row ph-dl"); dl.type = "button"; dl.append(el("strong", null, "Download your data"), el("span", "ph-sub", done ? "Requested " + fmt(done) + ". We'll email a link to " + ac.email + " when it's ready, usually within 48 hours." : "Get a copy of your " + a.n + " data: posts, messages, logins, location, more."));
      dl.onclick = () => { if (tp[key]) return; tp[key] = outerNow(); save(); appSettings(a); }; l.append(dl);
      sec(""); row("Log out", ""); };
    const settingsPage = (pg, a) => { seen("settings:" + pg.n); scr.replaceChildren(); scr.append(top(pg.n, () => openApp(a))); const l = el("div", "ph-list"); scr.append(l);
      const open = !pg.locked || tp.pwReset;
      for (const [k2, v] of pg.rows) { const r = el("div", "ph-row"); r.append(el("span", null, k2), el("span", "ph-sub" + (open ? "" : " ph-hidden"), open ? v : "\u2022\u2022\u2022\u2022\u2022\u2022\u2022\u2022")); l.append(r); }
      if (open) return;
      // her account: she won't give the password. Reset it with the code the account texts to this phone
      const f = el("div", "ph-signin"); const pw = el("input"); pw.type = "password"; pw.placeholder = "Password"; pw.setAttribute("aria-label", "Account password");
      const sg = el("button", "btn2", "Sign in"); sg.onclick = () => toast("Incorrect password.");
      const fg = el("button", "ph-link", "Forgot password?"); fg.type = "button";
      fg.onclick = () => { const code = String(100000 + Math.floor(Math.random() * 900000)); tp.code = code; save();
        f.replaceChildren(el("div", "ph-banner", "Messages \u00b7 now\nNimbus: your reset code is " + code.slice(0, 3) + " " + code.slice(3) + ". Don't share this code."));
        const ci = el("input"); ci.inputMode = "numeric"; ci.placeholder = "Code"; ci.setAttribute("aria-label", "Reset code"); const ok = el("button", "btn2", "Reset password");
        ok.onclick = () => { if (ci.value.replace(/\D/g, "") !== tp.code) { toast("That code isn't right."); return; }
          tp.pwReset = { at: outerNow(), lawful: phoneAuthOK(), inInterview: cur === "tess" && S.P.tess.inSession }; save(); settingsPage(pg, a); };
        f.append(ci, ok); };
      f.append(pw, sg, fg); scr.append(f); };
    const thread = (th, a) => {
      seen("msg:" + th.with); scr.replaceChildren(); scr.append(top(th.with, () => openApp(a)));
      const l = el("div", "ph-thread");
      for (const m of th.msgs) { const w = el("div", "ph-msg " + (m.from === "me" ? "ph-me" : "ph-them")); if (m.from !== "me" && m.from !== "them") w.append(el("span", "ph-from", m.from)); w.append(el("span", "ph-bubble", m.t), el("span", "ph-time", m.at + (m.read ? " · " + m.read : ""))); l.append(w); }
      scr.append(l);
    };
    if (id === "tess_restored" && !unlocked()) lockScreen(); else home();
  });
}

/* ---------- her phone, examined by hand ---------- */
// the card Tess writes on when she gives her details
function tessCard() { const d = el("div", "tcard"); d.setAttribute("role", "img"); d.setAttribute("aria-label", "A tasting card with Tess's handwriting: her email and the cellar door number");
  d.append(el("div", "tcard-head", "KALE ESTATE  \u00b7  TASTING NOTES"), el("div", "tcard-hand", "Tess Haddon"), el("div", "tcard-hand", "t.haddon@nimbus.mail"), el("div", "tcard-hand", "Cellar door 06 555 0172")); return d; }
// her swipe pattern, as dots 1 to 9 on a 3 by 3 grid
// Latent fingerprints on dark glass, drawn pixel by pixel: real ridge flow (whorls, loops with arches round them),
// ridges that break and wander, pores, an uneven partial edge where the finger only half touched, one dragged into a smear,
// all faint and brighter in the band where the light catches the glass. W x H pixels for a 120 x 220 screen.
function latentPrintPixels(W, H) {
  const S = W / 120, out = new Uint8ClampedArray(W * H * 4);
  const hash = (x, y, s) => { let h = (x * 374761393 + y * 668265263 + s * 2147483647) | 0; h = (h ^ (h >>> 13)) * 1274126177 | 0; return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const sm = t => t * t * (3 - 2 * t);
  const vnoise = (x, y, s) => { const xi = Math.floor(x), yi = Math.floor(y), xf = sm(x - xi), yf = sm(y - yi);
    const a = hash(xi, yi, s), b = hash(xi + 1, yi, s), c = hash(xi, yi + 1, s), d = hash(xi + 1, yi + 1, s);
    return a + (b - a) * xf + (c - a) * yf + (a - b - c + d) * xf * yf; };
  const fbm = (x, y, s) => vnoise(x, y, s) * 0.6 + vnoise(x * 2.1, y * 2.1, s + 7) * 0.3 + vnoise(x * 4.3, y * 4.3, s + 13) * 0.1;
  const acc = new Float32Array(W * H);
  // x, y: centre in screen units; r: finger half-width; rot in degrees; kind; seed; cut: which side is missing; a: strength; smear: drag in units
  const PR = [{ x: 31, y: 184, r: 9, rot: -22, kind: "whorl", seed: 3, cut: [0.5, -0.4], a: 1 },
    { x: 87, y: 171, r: 8.5, rot: 18, kind: "loop", seed: 8, cut: [-0.6, 0.2], a: 0.85 },
    { x: 61, y: 40, r: 8, rot: 78, kind: "loop", seed: 13, cut: [0.3, 0.6], a: 0.7, smear: [5, 1.5] },
    { x: 99, y: 117, r: 7.5, rot: -64, kind: "whorl", seed: 21, cut: [-0.2, 0.7], a: 0.6 },
    { x: 38, y: 98, r: 7, rot: 8, kind: "loop", seed: 34, cut: [0.7, -0.3], a: 0.5, smear: [-2, 6] },
    { x: 79, y: 64, r: 7.5, rot: -35, kind: "whorl", seed: 55, cut: [-0.5, -0.5], a: 0.35 }];
  const period = 0.85; // ridge spacing in screen units (about half a millimetre)
  for (const f of PR) {
    f.r *= 1.3; const ca = Math.cos(f.rot * Math.PI / 180), sa = Math.sin(f.rot * Math.PI / 180), R = f.r * 1.45;
    const x0 = Math.max(0, Math.floor((f.x - R - 8) * S)), x1 = Math.min(W - 1, Math.ceil((f.x + R + 8) * S));
    const y0 = Math.max(0, Math.floor((f.y - R - 8) * S)), y1 = Math.min(H - 1, Math.ceil((f.y + R + 8) * S));
    const ridge = (px, py) => { // px, py in screen units; returns ridge brightness 0..1
      const dx = px - f.x, dy = py - f.y; let u = (dx * ca + dy * sa) / f.r, v = (-dx * sa + dy * ca) / f.r; // finger frame, tip towards -v
      const w = fbm(u * 1.6 + 9, v * 1.6, f.seed); u += (fbm(u * 2.2, v * 2.2 + 4, f.seed + 2) - 0.5) * 0.12; v += (w - 0.5) * 0.12;
      const e = (u * u) / 0.62 + (v * v) / 0.95; if (e > 1.15) return 0;
      let ph; const r = Math.hypot(u, v * 0.82);
      if (f.kind === "whorl") ph = Math.hypot(u + 0.05 * Math.sin(v * 3), v * 0.8);
      else { const p = -v * 0.9 + 0.15, q = u; ph = p < 0 ? Math.hypot(p, q) : Math.abs(q) * (1 - 0.18 * p) + 0.04 * p * p; } // a loop: ridges come in from one side, turn round the core and go back out
      const c = Math.cos(2 * Math.PI * ph * f.r / period);
      let val = Math.max(0, (c - 0.15) / 0.85); val = Math.pow(val, 0.8);
      // breaks, pores, edge and partial contact
      if (vnoise(px * 3.2, py * 3.2, f.seed + 40) < 0.22) val *= 0.15;
      if (hash(Math.floor(px * 7), Math.floor(py * 7), f.seed) < 0.06) val *= 0.2;
      const edge = 1 - sm(Math.min(1, Math.max(0, (e - 0.55 + (fbm(u * 3, v * 3, f.seed + 9) - 0.5) * 0.5) / 0.5)));
      const part = sm(Math.min(1, Math.max(0, 0.75 + (u * f.cut[0] + v * f.cut[1]) * 1.3 + (fbm(u * 2.5 + 3, v * 2.5, f.seed + 17) - 0.5) * 0.9)));
      const press = 0.55 + 0.45 * fbm(u * 1.3 + 5, v * 1.3 + 5, f.seed + 23);
      return val * edge * part * press; };
    for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
      const px = x / S, py = y / S; let v;
      if (f.smear) { v = 0; const n = 7; for (let k = 0; k < n; k++) { const t = k / (n - 1); v += ridge(px - f.smear[0] * t * 0.6, py - f.smear[1] * t * 0.6) * (1 - t * 0.6); } v /= 3.2; }
      else v = ridge(px, py);
      if (v > 0) acc[y * W + x] = Math.max(acc[y * W + x], v * f.a);
    }
  }
  for (let y = 0, i = 0; y < H; y++) for (let x = 0; x < W; x++, i++) {
    const v = acc[i]; if (!v) continue;
    const px = x / S, py = y / S, band = Math.exp(-Math.pow((px * 0.9 + py * 0.45 - 105) / 55, 2)); // where the light catches
    const a = v * (0.09 + 0.13 * band);
    out[i * 4] = 222; out[i * 4 + 1] = 218; out[i * 4 + 2] = 208; out[i * 4 + 3] = Math.round(a * 255);
  }
  return out;
}
let _printTex = null;
// faint prints and a swipe smudge, as you'd see on a dark screen: not obvious, and nothing labels it
function phonePrints() { const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"); svg.setAttribute("viewBox", "0 0 120 220"); svg.setAttribute("class", "ph-prints");
      const add = (tag, at) => { const e = document.createElementNS(ns, tag); for (const k2 in at) e.setAttribute(k2, at[k2]); svg.append(e); return e; };
      // latent prints, drawn once as a picture (see latentPrintPixels) and laid on the glass
      const mk = (tag, at, parent) => { const e = document.createElementNS(ns, tag); for (const k2 in at) e.setAttribute(k2, at[k2]); (parent || svg).append(e); return e; };
      const defs = mk("defs", {});
      const sheen = mk("linearGradient", { id: "fpSheen", x1: "0", y1: "0", x2: "1", y2: "1" }, defs);
      for (const [o, a] of [["0", ".35"], [".45", "1"], [".7", ".45"], ["1", ".25"]]) mk("stop", { offset: o, "stop-color": "#fff", "stop-opacity": a }, sheen);
      const img = mk("image", { x: 0, y: 0, width: 120, height: 220, class: "fp", preserveAspectRatio: "none" }); const tex = latentPrintTexture(); if (tex) img.setAttribute("href", tex);
      const pt = n => [30 + ((n - 1) % 3) * 30, 110 + Math.floor((n - 1) / 3) * 30];
      // the pattern as a real greasy trace: wobbly, broken in places, heavier where the finger pressed, mixed in with other smears
      let seed = 7; const rnd = () => { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
      const pts = TESS_PATTERN.split("").map(n => pt(+n));
      for (let pass = 0; pass < 3; pass++) { let d = ""; for (let i = 0; i < pts.length - 1; i++) { const [x1, y1] = pts[i], [x2, y2] = pts[i + 1];
          if (rnd() < 0.25 && pass) continue; const mx = (x1 + x2) / 2 + (rnd() - 0.5) * 7, my = (y1 + y2) / 2 + (rnd() - 0.5) * 7;
          d += "M" + (x1 + (rnd() - 0.5) * 4).toFixed(1) + " " + (y1 + (rnd() - 0.5) * 4).toFixed(1) + " Q" + mx.toFixed(1) + " " + my.toFixed(1) + " " + (x2 + (rnd() - 0.5) * 4).toFixed(1) + " " + (y2 + (rnd() - 0.5) * 4).toFixed(1) + " "; }
        add("path", { d, class: "sm s" + pass }); }
      for (let i = 0; i < 9; i++) { const x = 10 + rnd() * 100, y = 20 + rnd() * 190; add("path", { d: "M" + x.toFixed(0) + " " + y.toFixed(0) + " q" + ((rnd() - 0.5) * 30).toFixed(0) + " " + ((rnd() - 0.5) * 20).toFixed(0) + " " + ((rnd() - 0.5) * 40).toFixed(0) + " " + ((rnd() - 0.5) * 10).toFixed(0), class: "wipe" }); }
      add("rect", { x: 0, y: 0, width: 120, height: 220, class: "glare" });
  return svg; }
function latentPrintTexture() {
  if (_printTex !== null) return _printTex;
  _printTex = "";
  try { if (/jsdom/i.test(navigator.userAgent)) return _printTex;
    const W = 540, H = 990, c = document.createElement("canvas"); c.width = W; c.height = H; const ctx = c.getContext("2d"); if (!ctx) return _printTex;
    const im = ctx.createImageData(W, H); im.data.set(latentPrintPixels(W, H)); ctx.putImageData(im, 0, 0); _printTex = c.toDataURL("image/png"); } catch (e) { _printTex = ""; }
  return _printTex; }
const TESS_PATTERN = "1235789";
function patternSvg(seq, cls) { const pt = n => [20 + ((n - 1) % 3) * 40, 20 + Math.floor((n - 1) / 3) * 40];
  const ns = "http://www.w3.org/2000/svg", svg = document.createElementNS(ns, "svg"); svg.setAttribute("viewBox", "0 0 120 120"); svg.setAttribute("class", cls || "");
  const pl = document.createElementNS(ns, "polyline"); pl.setAttribute("points", seq.split("").map(n => pt(+n).join(",")).join(" ")); pl.setAttribute("fill", "none"); svg.append(pl); return svg; }
function phoneAuthOK() { const td = S.orders.find(o => o.id === "TDL" && o.status !== "refused"); const tl = S.orders.find(o => o.id === "TLOC" && o.status !== "refused"); const ok = o => o && !["asking", "refused"].includes(o.status); return !!((ok(td) && (td.auth === "warrant" || td.auth === "wpower")) || (ok(tl) && tl.ap)); }

function markSeen(code) { if (!S.seenDocs.includes(code)) { S.seenDocs.push(code); if (code === "DOORKNOCK") { toast("Hine Walker can now be interviewed."); } save(); renderTabs(); } }
function pin(code) { if (!S.pinned.includes(code)) S.pinned.push(code); markSeen(code); for (const a of S.alerts) if (a.doc === code) a.read = true; save(); renderAll(); }
function teamOf(o) {
  if (o.id === "PM") return "scene";
  const rt = RTYPES.find(r => r.id === o.type) || RTYPES.find(r => r.c.includes(o.id));
  const tm = rt && C.TEAMS.find(t => t.types.includes(rt.id));
  return tm ? tm.id : "intel";
}
/* ---------- the ending: the charge, what happened after, and a replay of the night on the valley map ---------- */
const REPLAY_AT = { "Thu 16:00": [645, 290, "Martin's office"], "Fri 21:00": [640, 262, "Cellar door"], "Fri 21:30": [645, 290, "Ferment room"], "Fri 21:40": [600, 205, "Estate gate"], "Fri 21:55": [190, 318, "Settler's Arms"], "Fri 21:58": [645, 290, "Winery"], "Fri 22:05": [212, 360, "Tess's home"], "Fri 22:10": [687, 290, "Bond shed"], "Fri 22:40": [120, 372, "Owen's unit"], "Fri 23:01": [645, 290, "Winery"], "Fri 23:05": [645, 290, "Ferment room"], "Fri 23:15": [421, 276, "Service station"], "Fri 23:38": [520, 230, "Valley road"], "Fri 23:41": [632, 302, "Rear loading door"], "Fri 23:46": [645, 290, "Ferment room"], "Fri 23:50": [645, 290, "Gas panel"], "Fri 23:53": [645, 290, "Ferment room door"], "Fri 23:58": [645, 290, "Martin's office"], "Sat 00:08": [212, 360, "Tess's home"], "Sat 00:45": [645, 290, "Ferment room"], "Sat 07:31": [645, 290, "Ferment room"], "Sat 08:00": [212, 360, "Tess's home"] };
/* Recorded narration for the ending: public/clips/narrator/<ID>.mp3 (R01..R22 for the replay, E_* for Months later).
   Until the files exist, the ending works silently. */
let narEl = null;
const narration = () => ((window.PHOTO_FILES || {}).clips || {}).narrator || {};
function stopNarration() { if (narEl) { try { narEl.onended = null; narEl.pause(); } catch (e) {} narEl = null; } }
function playNarration(src, done) { stopNarration(); try { narEl = new Audio(src); narEl.onended = () => { narEl = null; if (done) done(); }; const pr = narEl.play(); if (pr && pr.catch) pr.catch(() => { narEl = null; if (done) setTimeout(done, 4500); }); } catch (e) { if (done) setTimeout(done, 4500); } }
function playChain(list, box) { let k = 0; const go = () => { if (k >= list.length || !document.body.contains(box)) return; playNarration(list[k++], () => setTimeout(go, 700)); }; go(); }
function openReplay() {
  sheet(box => {
    box.append(el("h2", null, "What really happened"));
    const wrap = el("div", "vmap"); wrap.innerHTML = VALLEY_MAP; const dot = el("span", "rp-dot"); const lab = el("span", "rp-lab"); wrap.append(dot, lab); box.append(wrap);
    const cap = el("div", "card rp-cap"); box.append(cap);
    let i = 0, tm = 0; const steps = C.TRUTH;
    const show = () => { const [t, x] = steps[i]; cap.replaceChildren(el("div", "meta", t + "  (" + (i + 1) + " of " + steps.length + ")"), el("p", null, x));
      const p = REPLAY_AT[t]; if (p) { dot.hidden = lab.hidden = false; dot.style.left = (p[0] / 8) + "%"; dot.style.top = (p[1] / 5.2) + "%"; lab.style.left = (p[0] / 8) + "%"; lab.style.top = (p[1] / 5.2) + "%"; lab.textContent = p[2]; } else dot.hidden = lab.hidden = true;
    };
    const fileFor = k => narration()["R" + String(k + 1).padStart(2, "0")];
    const r = el("div", "row"); const back = el("button", "btn2", "Back"); const play = el("button", "btn", "Play"); const next = el("button", "btn2", "Next");
    let on = false;
    const halt = () => { on = false; clearTimeout(tm); tm = 0; stopNarration(); play.textContent = "Play"; };
    const step = () => { if (!on || !document.body.contains(box)) { halt(); return; } show(); const f = fileFor(i);
      const after = () => { if (!on) return; if (i >= steps.length - 1) { halt(); return; } i++; step(); };
      if (f && f.a) playNarration(f.a, () => { tm = setTimeout(after, 700); }); else tm = setTimeout(after, 4500); };
    back.onclick = () => { halt(); if (i > 0) { i--; show(); } }; next.onclick = () => { halt(); if (i < steps.length - 1) { i++; show(); } };
    play.onclick = () => { if (on) { halt(); return; } on = true; play.textContent = "Pause"; step(); };
    r.append(back, play, next); box.append(r);
    const rr = el("div", "row"); const cl = el("button", "btn3", "Close"); cl.onclick = () => { halt(); closeSheet(); }; rr.append(cl); box.append(rr);
    show();
  });
}
/* Arresting Tess (Steve, 2 Jan): the climax before the charge. You arrest her at home, caution her, she asks for her
   lawyer, and in the last interview the order you put your evidence to her matters. Show her the evidence before she
   has committed to an account and she fits her story round it; lock her account in first and she has nowhere to go. */
const ARREST_LINES = {
  T_ARR_DOOR: ["scared", "(in her dressing gown, looking past you at the patrol car) Callum's still asleep. Can I at least tell him?"],
  T_ARR_ACCT: ["tight", "I've told you. I went home about ten, and I stayed home."],
  T_ARR_ADAPT: ["guarded", "(a long look at it) All right, I went back. I'd left my charger in the office. Martin was fine when I left."],
  T_ARR_NC: ["cold", "(glances at her lawyer) No comment."],
  T_ARR_NC2: ["quiet", "(very quietly) No comment."],
  T_ARR_MONEY: ["breaking", "(her voice cracks) I was going to pay it all back. Every cent. He wouldn't even let me explain."],
  T_ARR_END: ["tired", "(to her lawyer) Can I go home now?"]
};
const ARR_PLACE = ["GATE", "TLOC", "ROUTER", "IPESTATE", "TDUMP", "TPHONE", "SERVO", "HINE", "CB_HINE", "WCAR", "RECON"], ARR_PHYS = ["PRINT", "LBOOT", "LMAT", "TCAR"], ARR_MONEY = ["COMPANY", "CLIENTS", "MONEY", "HBANK", "MCAR"];
function arrestLine(id) { const L = ARREST_LINES[id], a = (((((window.PHOTO_FILES || {}).clips || {}).ending) || {})[id] || {}).a; const p = el("div", "arr-line"); p.append(el("p", "doc", "\u201c" + L[1] + "\u201d")); if (a) { const b = el("button", "btn3", "Hear her"); b.onclick = () => playNarration(a); p.append(b); } return p; }
function arrestSheet() {
  const cc = cleanCodes(), items = boardItems().filter(i => !i.taint && cc.has(i.code) && [...ARR_PLACE, ...ARR_PHYS, ...ARR_MONEY].includes(i.code));
  const seq = [];
  sheet(box => {
    box.append(el("h2", null, "Arresting Tess Haddon"));
    box.append(el("p", "muted", "06:10, Kowhai Street. A patrol car waits at the kerb. Tess opens the door."), arrestLine("T_ARR_DOOR"));
    box.append(el("p", "muted", "You arrest her for Martin's death, tell her why, and caution her: she doesn't have to say anything, anything she says is recorded and may be used in evidence, and she can talk to a lawyer first, for free."), el("p", "doc", "\u201cThen I want a lawyer before I say anything else.\u201d"));
    box.append(el("h3", null, "The last interview"), el("p", "muted", "Her lawyer sits beside her. Build your interview: pick what you'll do, in the order you'll do it. Up to six steps."));
    const ACC = { code: "ACCT", n: "Ask her to go over her account of Friday night, start to finish" };
    const opts = [ACC, ...items];
    const list = el("ol", "list arr-seq"), pick = el("div", "arr-pick");
    const paint = () => { list.replaceChildren(); for (const s of seq) list.append(el("li", null, s.n)); pick.replaceChildren();
      for (const o of opts) { if (seq.includes(o)) continue; const b = el("button", "btn3", o.n); b.disabled = seq.length >= 6; b.onclick = () => { seq.push(o); paint(); }; pick.append(b); }
      go.disabled = !seq.length; };
    const r = el("div", "row"); const go = el("button", "btn", "Run the interview"); const undo = el("button", "btn2", "Take the last one off"); undo.onclick = () => { seq.pop(); paint(); };
    r.append(go, undo); box.append(list, pick, r); paint();
    go.onclick = () => runArrest(seq, box);
  });
}
function runArrest(seq, box) {
  const out = el("div", "card"); out.append(el("h3", null, "Interview under caution"));
  let locked = false, adapted = false, place = 0, phys = 0, broke = false;
  seq.forEach((s, i) => {
    out.append(el("p", "muted", (i + 1) + ". " + (s.code === "ACCT" ? "You ask her to take you through Friday night, start to finish." : "You put it to her: " + s.n + ".")));
    if (s.code === "ACCT") { out.append(arrestLine("T_ARR_ACCT")); if (!adapted) locked = true; return; }
    if (!locked && !adapted && ARR_PLACE.includes(s.code)) { adapted = true; out.append(arrestLine("T_ARR_ADAPT")); place++; return; }
    if (ARR_PLACE.includes(s.code)) { place++; out.append(arrestLine("T_ARR_NC")); return; }
    if (ARR_PHYS.includes(s.code)) { phys++; out.append(arrestLine("T_ARR_NC2")); return; }
    if (ARR_MONEY.includes(s.code) && locked && place && phys && !broke) { broke = true; out.append(arrestLine("T_ARR_MONEY")); return; }
    out.append(arrestLine("T_ARR_NC"));
  });
  out.append(arrestLine("T_ARR_END"));
  S.arrest = { done: 1, locked, adapted, broke, at: now() };
  if (locked) { S.craft += 3; S.craftLog.push(["Tess", "Locked in her account before showing the evidence", 3]); }
  if (adapted) { S.craft -= 2; S.craftLog.push(["Tess", "Showed her the evidence before her account, and she fitted her story to it", -2]); }
  if (broke) { S.craft += 3; S.craftLog.push(["Tess", "Built the case so she had nowhere to go on the money", 3]); }
  save();
  box.replaceChildren(); box.append(el("h2", null, "Arresting Tess Haddon"), out);
  const r = el("div", "row"); const b = el("button", "btn", "Charge her"); b.onclick = () => { closeSheet(); chargeSheet(); }; r.append(b); box.append(r);
}
function chargeSheet() {
  const o = S.outcome, murder = o.kind === "strong";
  sheet(box => {
    box.append(el("h2", null, "The charge"));
    box.append(el("p", "muted", "The custody suite at Ashby station. Tess Haddon is brought to the counter. Her lawyer stands beside her. You read the charge."));
    box.append(el("p", "doc", "\u201cTess Haddon, you are charged that on the night of Friday into Saturday, at Kale Estate, Ashby Valley, you " + (murder ? "murdered Martin Kale" : "killed Martin Kale, and so committed manslaughter") + ". You're not obliged to say anything, but anything you do say will be written down and may be given in evidence. Do you understand?\u201d"));
    const said = heardCode("tess", "TADMIT");
    const tc = (((window.PHOTO_FILES || {}).clips || {}).ending || {})[said ? "T_CHARGE_ADMIT" : "T_CHARGE_NC"];
    if (tc && tc.a) { const l = el("button", "btn2", "Hear her answer"); l.onclick = () => playNarration(tc.a); box.append(l); }
    box.append(el("p", "doc", said ? "(She looks at the floor for a long time.) \u201cI only wanted him to listen. I didn't think he'd...\u201d Her lawyer puts a hand on her arm, and she stops." : "(She stares past you at the wall.) \u201cNo comment.\u201d Her lawyer asks for a copy of the charge sheet."));
    box.append(el("p", "muted", "She's held in custody to appear in the Ashby District Court in the morning."));
    const r = el("div", "row"); const b = el("button", "btn", "Months later"); b.onclick = () => { stopNarration(); S.chargeSeen = 1; save(); closeSheet(); epilogueSheet(); }; r.append(b); box.append(r);
  });
}
function epilogueSheet() {
  const o = S.outcome, cc = cleanCodes();
  sheet(box => {
    box.append(el("h2", null, "Months later"));
    const ps = [];
    if (o.kind === "strong") ps.push(["E_STRONG", "At trial, the jury hears the gate log, the gas panel, the valley phone mast and the deposit book from her spare wheel well. Guilty of murder."]);
    else if (o.kind === "workable") ps.push(["E_WORK", "The Crown can't show she meant him to die. Tess pleads guilty to manslaughter. The judge calls muting the alarm and pegging the door \u201ccold and deliberate\u201d."]);
    else ps.push(["E_NONE", "No one is charged. The file sits open in the CIB office. Martin's death is still listed as unexplained."]);
    if (cc.has("COMPANY") || cc.has("CLIENTS") || cc.has("TLEDGER")) ps.push(["E_REPAR", "The court orders reparation from what's left in the Ashby Events account. Most of the fourteen couples and clubs get some of their deposits back."]);
    if (cc.has("OCAR") || cc.has("SHED")) ps.push(["E_OWEN", "Owen Lisle admits stealing six cases of Reserve. He gets community work and leaves the estate."]);
    ps.push(["E_NADIA", "Nadia Kerr runs the next vintage. The ferment room has a new gas panel. Its alarm can't be muted for more than ten minutes."]);
    ps.push(["E_JORDY", "Jordy Mason still works the vintage. He never misses a plunge."]);
    for (const p of ps) box.append(el("p", null, p[1]));
    const nar = narration(), files = ps.map(p => nar[p[0]]).filter(Boolean);
    const r = el("div", "row");
    if (files.length) { const l = el("button", "btn2", "Listen"); l.onclick = () => playChain(files.map(f => f.a), box); r.append(l); }
    const b = el("button", "btn", "Watch what really happened"); b.onclick = () => { stopNarration(); closeSheet(); openReplay(); }; const c = el("button", "btn2", "Back to the debrief"); c.onclick = () => { stopNarration(); closeSheet(); }; r.append(b, c); box.append(r);
  });
}
/* ---------- the press: a media release in your own words. What you put out can bring people forward, and can warn the person you're after. ---------- */
const MEDIA_KEYS = { light: /head ?light|one (front )?light|one-eyed|single light|light (was |is )?out/i, fan: /\bfan\b|alarm|gas panel|extract|ventilat|co2|carbon dioxide|muted/i, print: /boot|foot ?print|footwear|gumboot|tread/i, money: /deposit|money|accounts?|fraud|bank|ashby events/i, time: /\b(1[01]|2[23])[:.]?\d{2}\b|11 ?pm|midnight|friday night|late (on )?friday/i, plea: /anyone|contact|call|ring|information|come forward|seen|saw|appeal/i };
function mediaCard(v) {
  if (S.closedAcc || S.outcome) return;
  const c = el("div", "card"); c.append(el("h3", null, "The press"));
  const m = S.media;
  if (!m) { c.append(el("p", "muted", "The Ashby Times and the local radio want something for the news. You can put out a media release in your own words, or say nothing for now.")); const b = el("button", "btn2", "Write a media release"); b.onclick = mediaSheet; const r = el("div", "row"); r.append(b); c.append(r); }
  else { c.append(el("div", "meta", "Your media release, " + fmt(m.at))); c.append(el("p", "doc", "\u201c" + m.text + "\u201d")); }
  v.append(c);
}
function mediaSheet() {
  sheet(box => {
    box.append(el("h2", null, "Media release"), el("p", "muted", "Write what you want the public to know, and what you want from them. Once it's out, everyone reads it, including whoever did this. You get one."));
    const ta = el("textarea"); ta.rows = 6; ta.style.width = "100%"; ta.placeholder = "Police are investigating the death of..."; ta.setAttribute("aria-label", "Your media release"); box.append(ta);
    const note = el("p", "sysline"); note.hidden = true; box.append(note);
    const r = el("div", "row"); const go = el("button", "btn", "Send it to the press"); const no = el("button", "btn2", "Not now"); no.onclick = closeSheet;
    go.onclick = () => { const t = ta.value.trim(); if (t.length < 20) { note.hidden = false; note.textContent = "Write a little more than that."; return; } releaseMedia(t); closeSheet(); renderAll(); };
    r.append(go, no); box.append(r);
  });
}
function releaseMedia(text) {
  const t = now(), k = {}; for (const [key, re] of Object.entries(MEDIA_KEYS)) k[key] = re.test(text);
  const m = S.media = { at: t, text: text.slice(0, 1200), ...k, intelAt: {} };
  const soon = x => Math.max(t + x, 8 * 60);
  // an appeal that asks for help brings people forward sooner
  if (k.plea && (k.light || k.time)) { m.intelAt.CS_4 = Math.min(C.INTEL.find(i => i.id === "CS_4").at, soon(5 * 60)); m.intelAt.CB_HINE = Math.min(C.INTEL.find(i => i.id === "CB_HINE").at, soon(3 * 60)); }
  if (k.money) m.intelAt.CB_PRIYA = Math.min(C.INTEL.find(i => i.id === "CB_PRIYA").at, soon(4 * 60));
  // whoever did it reads the paper too: what's still out there gets dealt with
  const searched = id => !!((S.search || {})[id] || {}).opened && ((S.search || {})[id] || {}).opened.length;
  if (k.light && !searched("TCAR")) m.fixed = 1;
  if ((k.light || k.print) && !searched("TCAR")) m.scrubbed = 1;
  if (k.print && !searched("THOME")) m.binned = 1;
  save();
  alert_("Your media release is out. It runs on the radio this evening and in tomorrow's Ashby Times.");
}
function mediaView(id, pl) {
  const m = S.media || {};
  if (id === "OCAR" && worldDid("wine_gone")) {
    if (pl.id === "boot") return { ...pl, x: "The boot lifts easily. A grey moving blanket lies flat on the floor.", acts: [["Pull the blanket back", "cases"]] };
    if (pl.id === "cases") return { ...pl, x: "Nothing under the blanket. Six neat squares in the dust on the carpet, where boxes sat, and a strip of torn packing tape.", items: [] };
  }
  if (id === "TCAR" && m.fixed) {
    if (pl.id === "dwell" && m.scrubbed) return { ...pl, pic: "dwell-clean", x: "The rubber mat under the pedals has been scrubbed. A little dust has settled on it since, but the ridges are clean.", items: [{ id: "lees", n: "Mat under the pedals", x: "Scrubbed, but not well enough. Under the examiner's torch, a few dried purple flecks and a split grape seed are still wedged deep in the ridges at the heel end. Enough for the lab to test.", code: "TLEES" }] };
    if (pl.id === "lights") return { ...pl, x: "The scene examiner switches the lights on. Both headlights come on. The left bulb looks brand new, cleaner than the right one.", items: [{ id: "bulb", n: "Left headlight", x: "A brand new bulb in the left headlight. The old one is gone.", noise: true }] };
    if (pl.id === "glove") { const dn = ["Saturday", "Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday"][(Math.floor(m.at / 1440) + 1) % 7]; return { ...pl, items: pl.items.concat([{ id: "bulbrcpt", n: "Parts receipt", x: "Ashby Auto Parts, " + dn + " 10:14. One headlight bulb, paid in cash.", code: "TBULBR" }]) }; }
  }
  return pl;
}
function mediaItem(id, it) {
  const m = S.media || {};
  if (id === "THOME" && m.binned && it.id === "gumboots") return { ...it, n: "Wheelie bin by the back door", x: "No gumboots on the rack by the back door. In the wheelie bin outside, under a bag of kitchen rubbish: a pair of women's green gumboots, freshly washed. Size 7, Fieldmaster. Ribbed tread; the left heel is worn down on the outside edge." };
  return it;
}
function mediaDebrief() {
  const m = S.media; if (!m) return ["You never put out a media release. That kept every detail back, but nobody came forward because of an appeal."];
  const out = [];
  if (m.plea) out.push("Your media release asked the public for help" + (m.intelAt && (m.intelAt.CS_4 || m.intelAt.CB_HINE) ? ", and people who'd seen things on the valley road came forward sooner." : "."));
  if (m.light) out.push(m.fixed ? "You told the press about a car with one headlight before you'd examined Tess's car. She read it and fitted a new bulb the next morning. The parts receipt in her glove box was all that was left of it." : "You mentioned the one-headlight car, but by then you'd already examined Tess's car.");
  if (m.scrubbed) out.push("Tess cleaned her car after your media release. The driver's mat had been scrubbed, and only a few flecks of lees were left for the lab.");
  if (m.print) out.push(m.binned ? "You told the press about the boot print before you searched Tess's home. Her gumboots went from the back door rack to the wheelie bin." : "You mentioned the boot print after you'd already searched Tess's home.");
  if (m.fan) out.push("Your release gave away how he died: the fan and the alarm. Details like that are usually held back, so that only the person who did it knows them.");
  if (m.money) out.push("Your release mentioned the money. It brought the accountant forward sooner, and it also warned whoever had been taking it.");
  if (!out.length) out.push("Your media release gave nothing away that the person you were after could use.");
  return out;
}
/* ---------- map of the valley: places, roads, drive times and phone masts. Pins are the player's own. ---------- */
const VALLEY_MAP = `<svg viewBox="0 0 800 520" xmlns="http://www.w3.org/2000/svg" class="vmap-svg">
<rect width="800" height="520" fill="#e9eedf"/>
<path d="M0 470 C120 440 200 470 300 430 S520 330 800 300" fill="none" stroke="#9ec5e8" stroke-width="10"/><text x="40" y="500" class="vm-l vm-w">Ashby River</text>
<rect x="30" y="250" width="200" height="150" rx="16" fill="#ddd6c8"/><text x="60" y="275" class="vm-t">ASHBY</text>
<path d="M40 330 H220 M130 260 V395" stroke="#fff" stroke-width="6"/><text x="150" y="325" class="vm-l">Main St</text><text x="136" y="290" class="vm-l" transform="rotate(90 136 290)">Station Rd</text>
<path d="M150 360 L225 360" stroke="#fff" stroke-width="5"/><text x="168" y="377" class="vm-l">Kowhai St</text>
<circle cx="95" cy="320" r="5" class="vm-p"/><text x="48" y="312" class="vm-l">The Oak Room</text>
<circle cx="190" cy="318" r="5" class="vm-p"/><text x="160" y="310" class="vm-l">Settler's Arms</text>
<circle cx="120" cy="372" r="5" class="vm-p"/><text x="70" y="390" class="vm-l">Owen's unit</text>
<circle cx="212" cy="360" r="5" class="vm-p"/><text x="190" y="348" class="vm-l">Tess's home</text>
<path d="M225 330 C320 320 380 300 450 260 S600 190 760 150" fill="none" stroke="#fff" stroke-width="9"/><path d="M225 330 C320 320 380 300 450 260 S600 190 760 150" fill="none" stroke="#f0c24a" stroke-width="3"/>
<text x="560" y="140" class="vm-l" transform="rotate(-18 560 140)">Ashby Valley Road</text>
<rect x="410" y="268" width="22" height="16" fill="#c0392b"/><text x="380" y="300" class="vm-l">Service station (camera)</text>
<path d="M600 205 L640 250" stroke="#fff" stroke-width="6"/><circle cx="600" cy="205" r="6" fill="#333"/><text x="560" y="196" class="vm-l">Estate gate</text>
<rect x="615" y="250" width="110" height="80" rx="6" fill="#cfe0bf" stroke="#8aa070"/><text x="628" y="268" class="vm-t2">KALE ESTATE</text>
<rect x="630" y="280" width="34" height="22" fill="#a7a296"/><text x="628" y="315" class="vm-l">Winery</text><rect x="675" y="282" width="24" height="16" fill="#a7adb0"/><text x="672" y="276" class="vm-l">Bond shed</text>
<path d="M640 250 C610 275 615 300 632 302" stroke="#b9ad96" stroke-width="3" stroke-dasharray="5 4" fill="none"/><text x="560" y="300" class="vm-l">Side track to rear loading door</text>
<path d="M615 340 H725" stroke="#7a5a3a" stroke-width="3" stroke-dasharray="8 5"/><text x="640" y="355" class="vm-l">Back boundary (deer fence)</text>
<rect x="610" y="365" width="130" height="70" fill="#d7e6c4" stroke="#9ab07a"/><text x="640" y="400" class="vm-l">Tuck farm</text>
<circle cx="588" cy="185" r="5" class="vm-h"/><text x="500" y="178" class="vm-l">1171 (Walker)</text>
<circle cx="560" cy="212" r="5" class="vm-h"/><text x="500" y="230" class="vm-l">1176</text>
<circle cx="660" cy="190" r="5" class="vm-h"/><text x="640" y="180" class="vm-l">1192 (Brennan)</text>
<circle cx="690" cy="178" r="5" class="vm-h"/><text x="696" y="190" class="vm-l">1203</text>
<circle cx="712" cy="168" r="5" class="vm-h"/><text x="700" y="160" class="vm-l">1218</text>
<circle cx="742" cy="158" r="5" class="vm-h"/><text x="700" y="140" class="vm-l">1290 (Kerr cottage)</text>
<g class="vm-mast"><path d="M110 268 l6 -18 l6 18z"/><text x="62" y="248" class="vm-l">Mast ASH-01</text></g>
<g class="vm-mast"><path d="M222 382 l6 -18 l6 18z"/><text x="236" y="392" class="vm-l">Mast ASH-02</text></g>
<g class="vm-mast"><path d="M330 330 l6 -18 l6 18z"/><text x="300" y="350" class="vm-l">Mast VLY-01</text></g>
<g class="vm-mast"><path d="M520 120 l6 -18 l6 18z"/><text x="470" y="96" class="vm-l">Mast VLY-03, Ridge Rd</text></g>
<path d="M526 110 L760 120 L700 330 Z" fill="#7aa0d0" opacity=".12"/><text x="610" y="236" class="vm-l vm-w" opacity=".9">VLY-03 sector 3</text>
<path d="M336 316 L585 196 L560 300 Z" fill="#d0a07a" opacity=".13"/><text x="430" y="252" class="vm-l" opacity=".9" transform="rotate(-20 430 252)">VLY-01 sector 1</text>
<text x="240" y="440" class="vm-l">Drive times: Ashby town to the service station 19 min.</text>
<text x="240" y="456" class="vm-l">Service station to the estate gate 7 min. Ashby town to the gate about 26 min.</text>
<text x="10" y="20" class="vm-l">← City (Leigh's apartment) about 1 h. Regional airport 40 min.</text>
<text x="10" y="36" class="vm-l">Scale and masts approximate. Mast coverage overlaps; a phone can use more than one.</text>
</svg>`;
function openMap() {
  S.mapPins = S.mapPins || [];
  sheet(box => {
    box.append(el("h2", null, "Map of the valley"), el("p", "muted", "Tap the map to drop your own pin, with a note. Pins are yours: nothing checks them."));
    const wrap = el("div", "vmap"); wrap.innerHTML = VALLEY_MAP; box.append(wrap);
    const pins = el("div", "vmap-pins"); wrap.append(pins);
    const paint = () => { pins.replaceChildren(); S.mapPins.forEach((p, i) => { const d = el("span", "vmap-pin", String(i + 1)); d.style.left = p.x + "%"; d.style.top = p.y + "%"; d.title = p.t; pins.append(d); });
      list.replaceChildren(); S.mapPins.forEach((p, i) => { const li = el("li", "loe"); li.append(el("span", null, (i + 1) + ". " + p.t)); const rm = el("button", "btn3", "Remove"); rm.onclick = () => { S.mapPins.splice(i, 1); save(); paint(); }; li.append(rm); list.append(li); }); };
    const form = el("div", "row"); const inp = el("input"); inp.type = "text"; inp.placeholder = "Your note for the pin"; inp.maxLength = 80; inp.setAttribute("aria-label", "Note for the new pin"); form.hidden = true;
    let at = null; const add = el("button", "btn2", "Drop pin"); add.onclick = () => { if (!at) return; S.mapPins.push({ ...at, t: inp.value.trim() || "Pin" }); inp.value = ""; form.hidden = true; save(); paint(); };
    form.append(inp, add); box.append(form);
    wrap.onclick = e => { const r = wrap.getBoundingClientRect(); if (!r.width) return; at = { x: Math.round((e.clientX - r.left) / r.width * 1000) / 10, y: Math.round((e.clientY - r.top) / r.height * 1000) / 10 }; form.hidden = false; inp.focus(); };
    const list = el("ul", "list"); box.append(list); paint();
    const rr = el("div", "row"); const b = el("button", "btn", "Close the map"); b.onclick = closeSheet; rr.append(b); box.append(rr);
  });
}
const OPNAME = "Operation Tannin";
function viewBoard(v) {
  if (S.closedAcc) v.append(el("div", "sysline", "You've treated this as an accident. The post-mortem lands tomorrow at 07:00."));
  const cc = cleanCodes();
  const inbox = S.orders.filter(o => o.status === "landed" && !o.nil && !searchDef(o.id) && !S.pinned.includes(o.id) && o.id !== "DOORKNOCK");
  const dk = S.orders.find(o => o.id === "DOORKNOCK" && o.status === "landed");
  const hd = el("div", "card wb-head"); hd.append(el("h2", null, OPNAME));
  hd.append(el("div", "meta", "Death of Martin Kale, Kale Estate, Ashby Valley. Case officer: " + (S.me ? meName() : "you") + ". " + left() + " of " + total() + " team hours left."));
  { const mb = el("button", "btn2", "Map of the valley"); mb.onclick = openMap; const db = el("button", "btn2", "Analyst's desk"); db.onclick = openDesk; const mr = el("div", "row"); mr.append(mb, db);
    if (S.phase === "open" && !S.outcome) { const rb = el("button", "btn2", S.recon && !S.recon.live ? "Night reconstruction (done)" : "Night reconstruction"); rb.disabled = !!(S.recon && !S.recon.live); rb.onclick = openRecon; mr.append(rb); } hd.append(mr); }
  if (S.phase === "open") mediaCard(v);
  v.append(hd); remindCard(v);
  if (S.job && !jobDone(S.job.id)) {
    const jc = el("div", "card wb-job"); jc.append(el("h3", null, "Your job: " + jobName(S.job)));
    jc.append(el("div", "meta", "From the morning briefing, " + fmt(S.job.at).replace(/^Day \d+ /, "") + ". Takes your time, not team hours."));
    jc.append(el("p", null, S.job.order ? "The scene team is examining the car. Go with them and you'll have the findings straight away." : C.JOBS[S.job.id].ask));
    const go = el("button", "btn", "Start"); go.onclick = startJob; jc.append(el("div", "row")); jc.lastChild.append(go); if (!S.job.order) supHear(jc.lastChild, "SUP_JOB_" + S.job.id); v.append(jc);
  }
  { const cars = carOrders(); if (cars.length) { const cc0 = el("div", "card"); cc0.append(el("h3", null, "Searches to do"));
    for (const o of cars) { const car = searchDef(o.id), st = (S.search || {})[o.id]; const r = el("div", "row"); r.append(el("span", null, car.n + (st && st.done ? ": searched" : st && st.opened.length ? ": search started" : ": not searched yet")));
      const b = el("button", st && st.done ? "btn2" : "btn", st && st.done ? "Look again" : st && st.opened.length ? "Carry on" : "Search it"); b.onclick = () => HOMES[o.id] ? openHomeSearch(o.id) : openCarSearch(o.id); r.append(b); cc0.append(r); }
    v.append(cc0); } }
  if (inbox.length) { v.append(el("h3", null, "New results")); for (const o of inbox) v.append(docCard(o.id, { isNew: true })); }
  if (dk && !S.seenDocs.includes("DOORKNOCK")) { const c = el("div", "card"); c.append(el("h3", null, "Door-knock is back")); c.append(el("div", "doc", C.DOCS.DOORKNOCK.text)); const b = el("button", "btn3", "Noted"); b.onclick = () => { markSeen("DOORKNOCK"); if (!S.pinned.includes("DOORKNOCK")) S.pinned.push("DOORKNOCK"); save(); renderAll(); }; c.append(el("div", "row")); c.lastChild.append(b); v.append(c); }
  const intelNew = (S.intel || []).filter(i => !S.pinned.includes(i.id) && !S.seenDocs.includes(i.id));
  if (intelNew.length) { v.append(el("h3", null, "Information received")); for (const i of [...intelNew].reverse()) v.append(docCard(i.id, { isNew: true })); }

  // Victim
  const vc = el("div", "card wb-victim"); vc.append(el("h3", null, "Victim"));
  { const mp = ((window.PHOTO_FILES || {}).people || {}).martin; if (mp) { const im = el("img"); im.src = mp; im.alt = "Martin Kale"; im.className = "victimphoto"; im.style.cssText = "width:96px;height:106px;object-fit:cover;border-radius:10px;float:right;margin:0 0 8px 10px"; vc.append(im); } }
  const pmIn = cc.has("PM"), pmBack = S.orders.some(o => o.id === "PM" && o.status === "landed");
  const vl = el("ul", "list");
  vl.append(el("li", null, "Martin Kale, 58. Owner and winemaker, Kale Estate."));
  vl.append(el("li", null, "Found Saturday morning by Jordy Mason, in the ferment room doorway."));
  vl.append(el("li", null, "Next of kin: Leigh Morgan, his partner."));
  if (S.scene.seen.includes("cellar")) vl.append(el("li", null, "Ran the estate from its first vintage in March 2011 (the slate sign at the cellar door)."));
  if (S.scene.seen.includes("house")) vl.append(el("li", null, "His bed hadn't been slept in."));
  { const vm = S.jobs && S.jobs.VEH_MARTIN, cs = S.jobs && S.jobs.CCTV_SERVO, bits = [];
    if (vm && vm.checked.includes("diary")) bits.push("logbook shows his last trip was to town for parts on Friday");
    if (cs && cs.done && cs.martin) bits.push("camera shows it heading home at 16:52 Friday and not again");
    if (bits.length) vl.append(el("li", null, "His ute: " + bits.join("; ") + ".")); }
  vl.append(el("li", null, "Last known alive: " + (cc.has("TABLET") ? "Fri 23:05, logging tank 6 on the tablet." : "not established yet.")));
  vl.append(el("li", null, "Cause of death: " + (pmIn ? "carbon dioxide asphyxia, with a blow to the forehead." : pmBack ? "the post-mortem is back but not on the board." : "waiting on the post-mortem.")));
  if (pmIn) vl.append(el("li", null, "Time of death: between Fri 23:30 and Sat 02:00."));
  vc.append(vl); v.append(vc);

  // People
  const pc = el("div", "card wb-people"); pc.append(el("h3", null, "People"));
  const groups = { "Suspect": [], "Person of interest": [], "Witness": [] };
  for (const k of PEOPLE_ORDER) { if (personAvail(k).unknown) continue; groups[statusOf(k)].push(k); }
  for (const g of ["Suspect", "Person of interest", "Witness"]) {
    pc.append(el("div", "wb-sub", g === "Person of interest" ? "Persons of interest" : g === "Witness" ? "Witnesses" : "Suspects"));
    if (!groups[g].length) { pc.append(el("p", "muted", "None.")); continue; }
    const ul = el("ul", "list");
    for (const k of groups[g]) { const c = C.PEOPLE[k], P = S.P[k]; ul.append(el("li", null, c.n + ": " + c.role.replace(/\.$/, "") + ". " + (P.sessions ? "Seen " + P.sessions + " time" + (P.sessions > 1 ? "s" : "") + "." : "Not seen yet."))); }
    pc.append(ul);
  }
  v.append(pc);

  // Lines of enquiry (the player's own)
  S.loe = S.loe || [];
  const lc = el("div", "card wb-loe"); lc.append(el("h3", null, "Lines of enquiry"));
  lc.append(el("p", "muted", "Your own list. Add each thing you need to find out, and close it when it's answered or ruled out."));
  const lu = el("ul", "list");
  S.loe.forEach((l, i) => {
    const li = el("li", "loe"); li.append(el("span", "loe-n", "LOE " + (i + 1) + ": "), el("span", l.state === "open" ? null : "loe-closed", l.text));
    const sel = el("select"); for (const [val, lab] of [["open", "Open"], ["done", "Answered"], ["out", "Ruled out"]]) { const o = el("option", null, lab); o.value = val; sel.append(o); }
    sel.value = l.state; sel.setAttribute("aria-label", "Status of line " + (i + 1)); sel.onchange = () => { l.state = sel.value; save(); renderAll(); };
    li.append(sel); lu.append(li);
  });
  if (!S.loe.length) lc.append(el("p", "muted", "No lines of enquiry yet."));
  lc.append(lu);
  const add = el("div", "row"); const inp = el("input"); inp.type = "text"; inp.placeholder = "e.g. Martin's movements on Friday night"; inp.setAttribute("aria-label", "New line of enquiry"); inp.id = "loeIn";
  const ab = el("button", "btn2", "Add"); ab.onclick = () => { const t = inp.value.trim(); if (!t) return; S.loe.push({ text: t.slice(0, 140), state: "open", at: now() }); save(); renderAll(); };
  inp.onkeydown = e => { if (e.key === "Enter") ab.onclick(); };
  add.append(inp, ab); lc.append(add); v.append(lc);

  // Exhibits: what's physically held in the store
  { const ex = [];
    for (const id of (S.scene.bagged || [])) { const it = C.SCENE.find(x => x.id === id); if (it) ex.push(it.n + (id === "mphone" ? " (Faraday bag)" : "") + ", from the scene" + (contam() ? ", scene not secured when seized" : "")); }
    for (const t of searchExhibits()) ex.push(t);
    for (const [jid, st] of Object.entries(S.jobs || {})) if (jid !== "VEH_MARTIN") for (const code of (st.seized || [])) if (C.DOCS[code]) ex.push(C.DOCS[code].n + ", seized at " + (jid === "VEH_MARTIN" ? "the exam of Martin's ute" : "a vehicle exam"));
    const ec = el("details", "card wb-ex"); { const sm = el("summary"); sm.append(el("h3", null, "Exhibits" + (ex.length ? " (" + ex.length + ")" : ""))); ec.append(sm); }
    if (!ex.length) ec.append(el("p", "muted", "Nothing seized yet."));
    else { const ul = el("ul", "list"); ex.forEach((t, i) => ul.append(el("li", null, "EX" + String(i + 1).padStart(2, "0") + ": " + t))); ec.append(ul); }
    v.append(ec); }

  // Things that don't add up (the player's own; never checked during play)
  S.clashes = S.clashes || [];
  const xc = el("div", "card wb-clash"); xc.append(el("h3", null, "Doesn't add up"));
  xc.append(el("p", "muted", "Link two things on your board that can't both be true. Nobody checks these for you. Put both to the person in interview and see what they say."));
  if (!S.clashes.length) xc.append(el("p", "muted", "Nothing linked yet."));
  const xu = el("ul", "list");
  S.clashes.forEach((x, i) => { const li = el("li", "loe"); li.append(el("span", null, itemName(x.a) + " vs " + itemName(x.b) + (x.why ? ": " + x.why : "")));
    const rm = el("button", "btn3", "Remove"); rm.setAttribute("aria-label", "Remove link " + (i + 1)); rm.onclick = () => { S.clashes.splice(i, 1); save(); renderAll(); }; li.append(rm); xu.append(li); });
  xc.append(xu);
  { const r = el("div", "row"); const b = el("button", "btn2", "Link two items"); b.disabled = boardItems().length < 2; b.onclick = clashSheet; r.append(b); xc.append(r); }
  v.append(xc);

  // Teams
  const tc = el("details", "card wb-teams"); { const sm = el("summary"); sm.append(el("h3", null, "Teams")); tc.append(sm); }
  for (const tm of C.TEAMS) {
    const os = S.orders.filter(o => teamOf(o) === tm.id && o.status !== "refused");
    const row = el("div", "team"); row.append(el("div", "wb-sub", tm.n)); row.append(el("div", "meta", tm.does));
    const ul = el("ul", "list");
    for (const o of os) ul.append(el("li", null, o.n + ": " + (o.status === "running" ? "working, due " + fmt(o.due) : o.status === "asking" ? "with the duty boss" : o.nil ? "nothing useful" : "back " + fmt(o.landedAt))));
    if (tm.id === "intel") { const n = (S.intel || []).length; if (n) ul.append(el("li", null, n + " call" + (n > 1 ? "s and tips" : " or tip") + " from the public logged.")); }
    if (!ul.childNodes.length) row.append(el("p", "muted", "Standing by.")); else row.append(ul);
    tc.append(row);
  }
  { const done = Object.keys(C.JOBS).filter(jobDone); const row = el("div", "team"); row.append(el("div", "wb-sub", "Your own jobs")); row.append(el("div", "meta", "Jobs the duty boss gave you at briefing"));
    const ul2 = el("ul", "list");
    for (const id of done) { const st = S.jobs[id]; ul2.append(el("li", null, (id === "VEH_ATTEND" ? "Attended the vehicle exam" : C.JOBS[id].n) + ": done " + fmt(st.at) + (st.flagged ? ", " + st.flagged.length + " frame" + (st.flagged.length === 1 ? "" : "s") + " logged" : "") + ".")); }
    if (S.job && !jobDone(S.job.id)) ul2.append(el("li", null, jobName(S.job) + ": not started."));
    row.append(ul2.childNodes.length ? ul2 : el("p", "muted", "Nothing yet. Jobs come at the morning briefing.")); tc.append(row); }
  { const seen = PEOPLE_ORDER.filter(k => S.P[k].sessions); const row = el("div", "team"); row.append(el("div", "wb-sub", "Interview team")); row.append(el("div", "meta", "Interviews you run yourself"));
    row.append(seen.length ? el("p", null, seen.map(k => C.PEOPLE[k].short + " (" + S.P[k].sessions + ")").join(", ")) : el("p", "muted", "Nobody interviewed yet.")); tc.append(row); }
  v.append(tc);

  // Evidence
  v.append(el("h3", null, "Evidence on the board"));
  if (!S.pinned.length) v.append(el("p", "muted", "Nothing pinned yet. Walk the scene and make requests, then pin what comes back."));
  for (const c of S.pinned) v.append(docCard(c));
  for (const id of ["CCTV_SERVO", "CCTV_BARS"]) { const st = S.jobs && S.jobs[id]; if (!st || !st.done) continue;
    const c = el("div", "card"); c.append(el("h3", null, "Your footage log: " + (id === "CCTV_SERVO" ? "service station" : "town bars")));
    c.append(el("div", "meta", "Your own review, " + fmt(st.at)));
    const ul3 = el("ul", "list"); for (const f of st.flagged) ul3.append(el("li", null, f)); c.append(st.flagged.length ? ul3 : el("p", "muted", "You didn't flag anything.")); v.append(c); }
  const intelOld = (S.intel || []).filter(i => !S.pinned.includes(i.id) && S.seenDocs.includes(i.id));
  if (intelOld.length) { const dd = el("details", "wb-old"); dd.append(el("summary", null, "Calls and tips you've read (" + intelOld.length + ")")); for (const i of [...intelOld].reverse()) dd.append(docCard(i.id)); v.append(dd); }
  v.append(el("h3", null, "Interview notes on the board"));
  if (!S.logged.length) v.append(el("p", "muted", "In an interview, tap a point under an answer to note it, then ask a who, what, where or when question about it to put it here."));
  const ul = el("ul", "list");
  for (const l of S.logged) { const li = el("li", null, l.text + (l.time ? " (" + l.time + ")" : "")); if (l.taint) li.append(el("span", "tag bad", l.taint === "weak" ? "weak" : "won't count: " + taintWhy(l.taint))); else if (l.ex === "minor") li.append(el("span", "tag", "weighed")); ul.append(li); }
  v.append(ul);
  if (S.marked.length) { v.append(el("h3", null, "Noted, not followed up yet")); const u2 = el("ul", "list"); for (const m of S.marked) u2.append(el("li", null, m.text)); v.append(u2); }
}
function viewScene(v) {
  v.append(el("h2", null, "Kale Estate scene"));
  const day1 = now() < 1440 + 420 && S.scene.walks === 0;
  if (S.scene.locked) v.append(el("p", null, "Scene shut down at " + fmt(S.scene.lockedAt, true) + " for a homicide investigation. Cordon and scene log in place."));
  else if (S.scene.contam && S.phase !== "intro") v.append(el("p", null, "The scene wasn't shut down on Day 1, so people walked through it before the forensic team arrived."));
  if (!S.scene.walking) {
    v.append(el("p", "muted", S.scene.walks === 0 ? "Walk the scene once for free on Day 1. Look around and tap anything that might matter. Nothing is logged until you photograph it: select Camera, then take the photo. A second walk costs 2 team hours." : "You've walked the scene. What you examined is below. A second walk costs 2 team hours."));
    const b = el("button", "btn", S.scene.walks === 0 ? (day1 ? "Walk the scene (free)" : "Walk the scene (2 h)") : "Walk it again (2 h)");
    b.onclick = () => { const cost = S.scene.walks === 0 && day1 ? 0 : 2; if (cost > left()) return toast("Not enough team hours."); if (cost) spend(cost, "Second scene walk"); S.scene.walking = true; S.scene.walks++; save(); renderAll(); openScene(); };
    v.append(el("div", "row")); v.lastChild.append(b);
  } else {
    v.append(el("p", "muted", "You're still at the scene."));
    const r = el("div", "row"); const ob = el("button", "btn", "Back into the scene"); ob.onclick = () => openScene();
    const lb = el("button", "btn2", "Leave the scene"); lb.onclick = () => { S.scene.walking = false; save(); renderAll(); }; r.append(ob, lb); v.append(r);
  }
  const seen = C.SCENE.filter(it => S.scene.seen.includes(it.id));
  if ((S.scene.photos || []).length) v.append(el("p", "muted", S.scene.photos.length + " scene photo" + (S.scene.photos.length === 1 ? "" : "s") + " taken."));
  if (seen.length) v.append(el("h3", null, "What you examined"));
  for (const it of seen) {
    const c = el("div", "card"); c.append(el("h3", null, it.n));
    const body = el("div", "doc", it.x + (it.id === "body" && S.scene.head ? " " + it.head : "")); { const ph = photoOf(it.id); const hp = it.head && photoOf("head"); body.append(el("span", ph ? "tag ok" : "tag", it.head ? "Whole body: " + (ph ? "photo " + ph.n : "not photographed") + " \u00b7 Injury close-up: " + (hp ? "photo " + hp.n : "not photographed") : ph ? "Photo " + ph.n + (it.pin ? ", on the board" : "") : "Not photographed")); } if ((S.scene.bagged || []).includes(it.id)) body.append(el("span", "tag ok", "Bagged as an exhibit"));
    c.append(body); v.append(c);
  }
  const ex = (S.scene.photos || []).filter(ph => !ph.id);
  if (ex.length) { v.append(el("h3", null, "Other photos")); const ul = el("ul", "list"); for (const ph of ex) ul.append(el("li", null, "Photo " + ph.n + ": " + ph.name)); v.append(ul); }
}

/* ---------- look-around scene ---------- */
const SV = { place: null, x: 0, y: 0, zoom: 1, gyro: false, a0: 0, b0: 0, x0: 0, y0: 0, tx: 0, ty: 0, raf: 0, looked: new Set(), drag: null, onOri: null };
function placeById(id) { return (SV.set || window.SCENEART).places.find(p => p.id === id); }
/* The constable who meets you at the tape. A drawn face until a photo is saved as public/photos/people/constable.jpg. */
const CONSTABLE_SVG = '<svg viewBox="0 0 120 132" width="84" height="92" xmlns="http://www.w3.org/2000/svg" aria-hidden="true"><rect width="120" height="132" rx="14" fill="#cfd8dc"/><path d="M18 132c2-26 18-38 42-38s40 12 42 38z" fill="#1f2a44"/><path d="M30 132l6-30 24 8 24-8 6 30z" fill="#d8f02a"/><path d="M36 112h48v6H36z" fill="#c9cfd6"/><text x="60" y="126" text-anchor="middle" font-size="9" font-weight="700" fill="#1f2a44">POLICE</text><circle cx="60" cy="62" r="22" fill="#b98863"/><path d="M36 48h48v-8c0-8-10-14-24-14s-24 6-24 14z" fill="#1f2a44"/><path d="M36 46h48v6H36z" fill="#fff"/><g fill="#1f2a44"><rect x="36" y="46" width="6" height="3"/><rect x="48" y="46" width="6" height="3"/><rect x="60" y="46" width="6" height="3"/><rect x="72" y="46" width="6" height="3"/><rect x="42" y="49" width="6" height="3"/><rect x="54" y="49" width="6" height="3"/><rect x="66" y="49" width="6" height="3"/><rect x="78" y="49" width="6" height="3"/></g><path d="M32 52h56l-4 4H36z" fill="#111"/><circle cx="52" cy="64" r="2.4" fill="#222"/><circle cx="68" cy="64" r="2.4" fill="#222"/><path d="M53 74q7 4 14 0" stroke="#5a3a28" stroke-width="2" fill="none"/></svg>';
function openScene(placeId, set) {
  SV.set = set || null; if (!set && SV.place && !window.SCENEART.places.includes(SV.place)) SV.place = null;
  const A = set || window.SCENEART; if (!A) return toast("The scene didn't load.");
  let host = $("sv"); if (host) host.remove();
  host = el("section"); host.id = "sv"; host.setAttribute("aria-label", "Scene");
  const head = el("header", "svhead");
  const title = el("div", "svtitle"); const nm = el("strong"); const sub = el("span", "muted"); title.append(nm, sub);
  const close = el("button", "btn2", A.home ? "Finish the search" : "Leave the scene"); close.onclick = () => A.home ? finishCarSearch(A.home) : closeScene(true);
  const back = el("button", "btn3", "Pause"); back.title = A.home ? "Go back to the case and come back to this search later" : "Go back to the case and stay at the scene"; back.onclick = () => closeScene(false);
  head.append(title, back, close);
  const stage = el("div", "svstage"); const track = el("div", "svtrack"); stage.append(track);
  const hint = el("div", "svhint", A.home ? "Drag to look around, or use your phone to look. Pinch or use Zoom in to look closer. Tap anything to open it or look closer. Doorways take you to other rooms." : "Drag to look around, or use your phone to look. Pinch or use Zoom in to look closer. Tap anything worth a closer look. To log something, select Camera and take a photo."); stage.append(hint);
  const bar = el("div", "svbar");
  const zr = el("div", "row"); const zo = el("button", "btn3", "Zoom out"); const zi = el("button", "btn3", "Zoom in"); const gy = el("button", "btn3", "Look with phone");
  const cam = el("button", "btn3 cambtn", "Camera"); cam.setAttribute("aria-pressed", "false"); cam.onclick = () => setCam(!SV.cam);
  const finder = el("div", "svfinder"); finder.append(el("span", "svfinder-l", "CAMERA \u00b7 tap what you want to photograph")); stage.append(finder);
  zo.onclick = () => setZoom(SV.zoom / 1.5); zi.onclick = () => setZoom(SV.zoom * 1.5); gy.onclick = () => toggleGyro(gy);
  zr.append(cam, zo, zi, gy); if (A.home) cam.hidden = true;
  const pr = el("div", "row svplaces");
  for (const p of A.places) { const b = el("button", "btn3", p.n); b.dataset.place = p.id; b.onclick = () => goPlace(p.id); pr.append(b); }
  bar.append(zr, pr);
  host.append(head, stage, bar); document.body.append(host);
  SV.els = { host, stage, track, nm, sub, hint, pr, gy, cam };
  if (!set && !S.scene.met) {
    const card = el("div", "sv-meet"); card.setAttribute("role", "dialog"); card.setAttribute("aria-label", "At the tape");
    const ph = ((window.PHOTO_FILES || {}).people || {}).constable, face = el("div", "sv-meet-face");
    const hv = ((((window.PHOTO_FILES || {}).clips || {}).constable || {}).C_HANDOVER || {}).v;
    if (hv) card.classList.add("sv-meet-full");
    face.innerHTML = hv ? '<video src="' + hv + '" playsinline preload="auto"' + (ph ? ' poster="' + ph + '"' : '') + ' aria-label="Constable Rhys Tamatea"></video>' : ph ? '<img src="' + ph + '" alt="Constable Rhys Tamatea" width="84" height="92">' : CONSTABLE_SVG;
    const who = el("div", "sv-meet-who"); who.append(face, el("div", null, ""));
    who.lastChild.append(el("h3", null, "At the tape"), el("p", "muted", "Constable Rhys Tamatea, from the patrol car, meets you at the cordon tape by the cellar door."));
    card.append(who);
    for (const t of ["Morning. We got the job at quarter to eight and were here just before eight. Fire were already setting up. They went in with breathing gear, ventilated the building and told us the air was safe.",
      "I went in with the ambulance crew. He was on the floor just inside the ferment room door, face up. They checked him over and confirmed he's dead. We didn't move him.",
      "The young fella who found him is Jordy Mason, the cellar hand. He's the one who rang it in. He's sitting in the back of our car with a blanket round him, pretty shaken. I've got his details, but I haven't taken a statement.",
      "I've put tape across the front so nobody new comes in. Fire and the ambulance crew have been in and out of that room."]) card.append(el("p", "doc", "\u201c" + t + "\u201d"));
    { const v0 = face.querySelector("video"); if (v0) { // captions follow his words, a paragraph at a time
        const ps = [...card.querySelectorAll("p.doc")], lens = ps.map(p => p.textContent.length), tot = lens.reduce((a, b) => a + b, 0);
        const mark = () => { const d = v0.duration || 0; if (!d) return; let at = v0.currentTime / d * tot, i = 0; while (i < lens.length - 1 && at > lens[i]) { at -= lens[i]; i++; } ps.forEach((p, j) => p.classList.toggle("now", j === i && !v0.paused)); };
        v0.addEventListener("timeupdate", mark); v0.addEventListener("pause", mark); v0.addEventListener("ended", () => ps.forEach(p => p.classList.remove("now"))); } }
    const vid = face.querySelector("video"), r = el("div", "row");
    if (vid) {
      const hear = el("button", "btn3", "Hear him"); hear.dataset.handover = "1";
      hear.onclick = () => { if (vid.paused) { vid.currentTime = vid.ended ? 0 : vid.currentTime; const pp = vid.play(); if (pp && pp.catch) pp.catch(() => {}); hear.textContent = "Pause"; } else { vid.pause(); hear.textContent = "Hear him"; } };
      vid.onended = () => { hear.textContent = "Hear him again"; };
      r.append(hear);
      setTimeout(() => { try { const pp = vid.play(); if (pp && pp.then) pp.then(() => { hear.textContent = "Pause"; }).catch(() => {}); } catch (e) {} }, 300);
    }
    const ok = el("button", "btn", "Thanks"); ok.onclick = () => { if (vid) vid.pause(); S.scene.met = 1; save(); card.remove(); checkNewPeople(); toast("You can now speak to Jordy Mason. He's on your People list."); };
    r.append(ok); card.append(r); stage.append(card);
  }
  setCam(false);
  stage.addEventListener("pointerdown", svDown); stage.addEventListener("pointermove", svMove); stage.addEventListener("pointerup", svUp); stage.addEventListener("pointercancel", svUp); stage.addEventListener("wheel", svWheel, { passive: false }); SV.pts.clear(); SV.pinch = null;
  host.addEventListener("keydown", e => { if (e.key === "ArrowLeft") { SV.x -= 60; svPaint(); } if (e.key === "ArrowRight") { SV.x += 60; svPaint(); } if (e.key === "Escape") closeScene(false); });
  window.addEventListener("resize", svLayout);
  goPlace(placeId || (SV.place && A.places.includes(SV.place) && SV.place.id) || A.open);
  close.focus();
}
function closeScene(leave) {
  stopGyro(); window.removeEventListener("resize", svLayout);
  const h = $("sv"); if (h) h.remove(); ambi("");
  if (SV.set) { SV.set = null; SV.place = null; save(); renderAll(); return; }
  if (leave) S.scene.walking = false;
  save(); renderAll();
}
function goPlace(id) {
  const p = placeById(id); if (!p) return;
  const moving = SV.place && SV.place.id !== id;
  SV.place = p; SV.zoom = 1; SV.y = 0; SV.x = id === "ferment" ? 0 : 200; SV.back = null; if (!SV.set) ambi(AMBI_FOR[id] || "");
  const E = SV.els; if (moving) { E.stage.classList.remove("arrive"); void E.stage.offsetWidth; E.stage.classList.add("arrive"); sfx("steps"); } E.nm.textContent = p.n; E.sub.textContent = " · " + fmt(now(), true);
  for (const b of E.pr.children) b.classList.toggle("on", b.dataset.place === id);
  svBuild(); svLayout();
  if (SV.gyro) { SV.x0 = SV.x; SV.a0 = null; }
}
function svPanel() {
  const p = SV.place, A = SV.set || window.SCENEART;
  const d = el("div", "svpano");
  if (p.img) { const im = el("img"); im.src = p.img; im.alt = p.n; im.draggable = false; d.append(im); }
  else d.innerHTML = p.art;
  p.spots.forEach((s, i) => {
    const b = el("button", "svspot"); b.dataset.spot = i; b.tabIndex = -1;
    const [x, y, w, h] = s.r; b.style.left = (x / A.W * 100) + "%"; b.style.top = (y / A.H * 100) + "%"; b.style.width = (w / A.W * 100) + "%"; b.style.height = (h / A.H * 100) + "%";
    const key = p.id + ":" + i; if (SV.looked.has(key) || (s.id && S.scene.seen.includes(s.id)) || (s.item && A.home && carSt(A.home).opened.includes(s.item.id))) b.classList.add("looked");
    b.setAttribute("aria-label", s.go ? "Go to " + placeById(s.go).n : "Look closer");
    d.append(b);
  });
  return d;
}
function svBuild() { const t = SV.els.track; t.replaceChildren(svPanel(), svPanel()); }
function svLayout() {
  if (!SV.els) return; const st = SV.els.stage, A = SV.set || window.SCENEART;
  SV.sh = st.clientHeight || 400; SV.sw = st.clientWidth || 360;
  SV.ph = SV.sh * SV.zoom; SV.pw = SV.ph * A.W / A.H;
  for (const d of SV.els.track.children) { d.style.width = SV.pw + "px"; d.style.height = SV.ph + "px"; }
  svPaint();
}
function svPaint() {
  if (!SV.els) return;
  SV.x = ((SV.x % SV.pw) + SV.pw) % SV.pw;
  SV.y = Math.max(0, Math.min(SV.ph - SV.sh, SV.y));
  SV.els.track.style.transform = "translate3d(" + (-SV.x) + "px," + (-SV.y) + "px,0)";
}
function setZoom(z, fx, fy) {
  // fx, fy: the point on screen (inside the stage) that stays put, the middle by default
  if (fx == null) { fx = SV.sw / 2; fy = SV.sh / 2; }
  z = Math.max(1, Math.min(SV_MAXZOOM, z)); const cx = SV.x + fx, cy = SV.y + fy, k = z / SV.zoom;
  SV.zoom = z; svLayout(); SV.x = cx * k - fx; SV.y = cy * k - fy; svPaint();
}
const SV_MAXZOOM = 6;
// two fingers pinch to zoom; a mouse wheel or trackpad pinch zooms too
SV.pts = new Map();
function svPinchStart() { const [a, b] = [...SV.pts.values()]; SV.pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, z: SV.zoom }; SV.drag = null; }
function svWheel(e) {
  e.preventDefault(); const r = SV.els.stage.getBoundingClientRect();
  setZoom(SV.zoom * Math.exp(-e.deltaY * (e.ctrlKey ? 0.01 : 0.0025)), e.clientX - r.left, e.clientY - r.top);
}
function svDown(e) { SV.pts.set(e.pointerId, { x: e.clientX, y: e.clientY }); try { SV.els.stage.setPointerCapture(e.pointerId); } catch (er) {} SV.els.hint.hidden = true; if (SV.pts.size === 2) { svPinchStart(); return; } if (SV.pts.size > 2 || SV.pinch) return; SV.drag = { x: e.clientX, y: e.clientY, sx: SV.x, sy: SV.y, moved: 0 }; }
function svMove(e) {
  if (SV.pts.has(e.pointerId)) SV.pts.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (SV.pinch && SV.pts.size >= 2) { const [a, b] = [...SV.pts.values()]; const r = SV.els.stage.getBoundingClientRect(); setZoom(SV.pinch.z * Math.hypot(a.x - b.x, a.y - b.y) / SV.pinch.d, (a.x + b.x) / 2 - r.left, (a.y + b.y) / 2 - r.top); return; }
  const d = SV.drag; if (!d) return; const dx = e.clientX - d.x, dy = e.clientY - d.y; d.moved = Math.max(d.moved, Math.abs(dx) + Math.abs(dy)); SV.x = d.sx - dx; SV.y = d.sy - dy; if (SV.gyro) { SV.x0 = SV.x; SV.y0 = SV.y; SV.a0 = null; } svPaint(); }
function svUp(e) {
  SV.pts.delete(e.pointerId);
  if (SV.pinch) { if (!SV.pts.size) SV.pinch = null; SV.drag = null; return; }
  const d = SV.drag; SV.drag = null; if (!d || d.moved > 18 || e.type === "pointercancel") return;
  let t = null; try { SV.els.stage.releasePointerCapture(e.pointerId); } catch (er) {}
  const hit = document.elementFromPoint(e.clientX, e.clientY); if (hit) t = hit.closest(".svspot");
  // a tap that lands just off a spot, or under something laid over it, still counts: take the nearest spot within a finger's width
  if (!t) { let best = null, bd = 1e9; for (const b of SV.els.track.querySelectorAll(".svspot")) { const r = b.getBoundingClientRect(); const dx = Math.max(r.left - e.clientX, 0, e.clientX - r.right), dy = Math.max(r.top - e.clientY, 0, e.clientY - r.bottom), dd = Math.hypot(dx, dy); if (dd < bd) { bd = dd; best = b; } } if (best && bd <= 14) t = best; }
  if (t) svTap(+t.dataset.spot, t);
}
function svTap(i, btn) {
  const p = SV.place, s = p.spots[i]; if (!s) return;
  if (s.go) return goPlace(s.go);
  if (SV.set && SV.set.home) { SV.looked.add(p.id + ":" + i); for (const b of SV.els.track.querySelectorAll('.svspot[data-spot="' + i + '"]')) b.classList.add("looked"); if (s.dud) return toast(s.dud); if (s.item) return svFly(s, () => searchItemSheet(SV.set.home, mediaItem(SV.set.home, s.item), p)); return; }
  SV.looked.add(p.id + ":" + i); S.scene.looks = (S.scene.looks || 0) + 1;
  for (const b of SV.els.track.querySelectorAll('.svspot[data-spot="' + i + '"]')) b.classList.add("looked");
  if (SV.cam) return takePhoto(p, s, i);
  if (s.dud) return toast(s.dud);
  const it = C.SCENE.find(x => x.id === s.id); if (!it) return;
  const first = !S.scene.seen.includes(it.id);
  if (first) { S.scene.seen.push(it.id); save(); }
  svFly(s, () => closeUp(p, s, it, first));
}
/* Tapping something flies the camera in to it before its close-up opens, and back out when you close it,
   so the scene feels like a place you move through, not a page of buttons (Steve, 28 Dec). */
const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
function svTween(ms, step, done) {
  const quiet = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (quiet || !window.requestAnimationFrame || !SV.els) { step(1); return done && done(); }
  const tok = SV.tw = (SV.tw || 0) + 1, t0 = performance.now(); const tick = t => { if (tok !== SV.tw || !SV.els) return; const k = Math.min(1, (t - t0) / ms); step(ease(k)); if (k < 1) requestAnimationFrame(tick); else if (done) done(); }; requestAnimationFrame(tick);
}
function svFly(s, done) {
  if (!SV.els || !SV.pw) return done();
  const A = SV.set || window.SCENEART, [x, y, w, h] = s.r, sw = SV.sw, sh = SV.sh;
  SV.back = { zoom: SV.zoom, fx: (SV.x + sw / 2) / SV.pw, fy: (SV.y + sh / 2) / SV.ph };
  const z0 = SV.zoom, z1 = Math.max(z0, Math.min(SV_MAXZOOM, 3.2, 0.5 * A.H / h, 0.6 * sw * A.H / (w * sh)));
  let cx = (x + w / 2) / A.W * SV.pw; while (cx - (SV.x + sw / 2) > SV.pw / 2) cx -= SV.pw; while ((SV.x + sw / 2) - cx > SV.pw / 2) cx += SV.pw;
  const u = cx / SV.pw, v = (y + h / 2) / A.H, sx0 = cx - SV.x, sy0 = v * SV.ph - SV.y;
  SV.flying = true; svPulse(s);
  // the close-up opens straight away and the camera carries on moving in behind it
  svTween(520, e => { SV.zoom = z0 + (z1 - z0) * e; svLayout(); const sx = sx0 + (sw / 2 - sx0) * e, sy = sy0 + (sh / 2 - sy0) * e; SV.x = u * SV.pw - sx; SV.y = v * SV.ph - sy; svPaint(); }, () => { SV.flying = false; });
  done();
}
function svFlyBack() {
  const b = SV.back; SV.back = null; if (!b || !SV.els) return;
  const sw = SV.sw, sh = SV.sh, z0 = SV.zoom, fx0 = (SV.x + sw / 2) / SV.pw, fy0 = (SV.y + sh / 2) / SV.ph;
  let fx1 = b.fx; while (fx1 - fx0 > .5) fx1 -= 1; while (fx0 - fx1 > .5) fx1 += 1;
  svTween(420, e => { SV.zoom = z0 + (b.zoom - z0) * e; svLayout(); SV.x = (fx0 + (fx1 - fx0) * e) * SV.pw - sw / 2; SV.y = (fy0 + (b.fy - fy0) * e) * SV.ph - sh / 2; svPaint(); });
}
function svPulse(s) { for (const b of SV.els.track.querySelectorAll(".svspot")) if (SV.place.spots[+b.dataset.spot] === s) { b.classList.remove("pulse"); void b.offsetWidth; b.classList.add("pulse"); } }
// scene sounds: quiet loops recorded for the ferment room, the fan in the corridor and the wind outside (files in sfx/)
const AMBI_FOR = { ferment: "ferment", corridor: "fan", office: "", grounds: "wind" };
let ambiEl = null, ambiKey = "", ambiRecon = false;
function ambi(key, recon) {
  key = key || ""; ambiRecon = !!(key && recon);
  if (key === ambiKey) return; ambiKey = key;
  try {
    if (ambiEl) { ambiEl.pause(); ambiEl = null; }
    if (!key || /jsdom/i.test(navigator.userAgent)) return;
    const a = new Audio("sfx/" + key + ".mp3"); a.loop = true; a.volume = key === "fan" ? .18 : .25;
    a.onerror = () => { if (ambiEl === a) ambiEl = null; }; ambiEl = a; const pr = a.play(); if (pr && pr.catch) pr.catch(() => {});
  } catch (e) {}
}
// soft sounds made in code: footsteps between places, paper when a document opens
function sfx(kind) {
  try {
    actx = actx || new (window.AudioContext || window.webkitAudioContext)(); if (actx.state !== "running") return;
    const steps = kind === "steps" ? [0, .32, .64] : [0];
    for (const at of steps) {
      const len = kind === "steps" ? .09 : .22, n = Math.floor(actx.sampleRate * len), buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0);
      for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, kind === "steps" ? 4 : 1.5) * (kind === "paper" ? (0.6 + 0.4 * Math.sin(i / 90)) : 1);
      const src = actx.createBufferSource(); src.buffer = buf; const f = actx.createBiquadFilter(); f.type = kind === "steps" ? "lowpass" : "bandpass"; f.frequency.value = kind === "steps" ? 380 : 3200; f.Q.value = .7;
      const g = actx.createGain(); g.gain.value = kind === "steps" ? .5 : .08; src.connect(f); f.connect(g); g.connect(actx.destination); src.start(actx.currentTime + at);
    }
  } catch (e) {}
}
/* Things with writing on them open as a close-up you can read: the note on the monitor, the tank tablet,
   the roster, the gas panel's screen, the diary, the plate on the photo, the slate sign, the phone's lock screen. */
const esc = t => String(t).replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const PROPS = {
  office: [
    { n: "Note on the monitor", h: '<div class="prop postit"><span>Deposit book<br>Mon 8am<br>Priya</span></div>' },
    { n: "The drawer", h: '<div class="prop drawer"><div class="drawer-lbl">EVENTS DEPOSITS</div><div class="drawer-in">empty</div></div>' },
    { n: "Router on the shelf", h: '<div class="prop router"><div class="rt-box"><span class="rt-led on"></span><span class="rt-led on"></span><span class="rt-led"></span></div><div class="rt-lbl">Wi-Fi: KaleEstate-Staff<br>KaleEstate-Guest</div></div>' },
    { n: "Camera recorder", h: '<div class="prop rec"><div class="rec-tile"><b>CAM-01</b><span class="rec-yard"></span><i>FRONT YARD</i></div><div class="rec-tile off"><b>CAM-02</b><span></span><i>NO SIGNAL</i></div></div>' }],
  tablet: [{ n: "Tank tablet", h: '<div class="prop tablet"><div class="tab-h">TANK 6 · Syrah</div><div class="tab-r"><b>MK</b> 23:05 &nbsp;Brix 14.2 · 28°C · plunged</div><div class="tab-f">Last entry</div></div>' }],
  roster: [{ n: "Roster", h: '<div class="prop roster"><div class="ros-h">PLUNGE ROSTER</div><div class="ros-r"><span>Fri 21:30</span><span>plunge</span><span class="hand">Jordy</span></div></div>' }],
  panel: [{ n: "Panel screen", h: '<div class="prop lcd"><div>FERMENT ROOM · CO2</div><div>07:30 &nbsp;floor 15.6%</div><div>07:42 &nbsp;fan ON manual</div><div>07:45 &nbsp;floor 9.0%</div><div>07:50 &nbsp;mute expired</div><div>07:50 &nbsp;floor 3.2% &nbsp;ALARM</div></div>' }],
  diary: [{ n: "Inside the front cover", h: '<div class="prop diary"><span>New phone PIN:<br>month and year of<br>our first vintage.</span></div>' }],
  vphoto: [{ n: "The brass plate", h: '<div class="prop plate"><span>Our first vintage</span></div>' }],
  cellar: [{ n: "Slate sign", h: '<div class="prop slate"><b>Kale Estate</b><span>Family grown since our first vintage</span><span>March 2011</span></div>' }],
  mphone: [{ n: "Lock screen", h: '<div class="prop lock"><div class="lk-t">07:58</div><div class="lk-n"><b>Missed call</b> 23:38</div><div class="lk-p">Enter passcode</div><div class="lk-d">○ ○ ○ ○ ○ ○</div></div>' }]
};
function propBig(pr) {
  sfx("paper");
  const o = el("div", "prop-big"); o.setAttribute("role", "dialog"); o.setAttribute("aria-label", pr.n); o.innerHTML = pr.h; o.append(el("div", "prop-cap", pr.n + " · tap to close"));
  o.onclick = () => { o.classList.add("out"); setTimeout(() => o.remove(), 200); }; document.body.append(o);
}
function photoOf(id) { return (S.scene.photos || []).find(ph => ph.key === id); }
function setCam(on) {
  SV.cam = !!on; const E = SV.els; if (!E) return;
  E.stage.classList.toggle("cam", SV.cam); E.cam.setAttribute("aria-pressed", String(SV.cam)); E.cam.textContent = SV.cam ? "Put camera away" : "Camera";
  if (SV.cam) E.hint.hidden = true;
}
function shutter() { const st = SV.els && SV.els.stage; const f = el("div", "svflash"); (st || document.body).append(f); setTimeout(() => f.remove(), 260); shutterClick(); }
function shutterClick() { try { actx = actx || new (window.AudioContext || window.webkitAudioContext)(); const n = Math.floor(actx.sampleRate * 0.04), buf = actx.createBuffer(1, n, actx.sampleRate), d = buf.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3); const src = actx.createBufferSource(); src.buffer = buf; const gn = actx.createGain(); gn.gain.value = 0.25; src.connect(gn); gn.connect(actx.destination); src.start(); } catch (e) {} }
function takePhoto(p, s, i) {
  S.scene.photos = S.scene.photos || [];
  const it = s.id ? C.SCENE.find(x => x.id === s.id) : null;
  const key = it ? it.id : p.id + ":" + i;
  const had = S.scene.photos.find(ph => ph.key === key);
  if (had) { toast("You've already photographed that (photo " + had.n + ")."); return had; }
  const name = it ? it.n : (s.dud || "").split(/[.:]/)[0];
  const ph = { key, id: it ? it.id : null, name, n: S.scene.photos.length + 1, at: now() };
  S.scene.photos.push(ph); shutter();
  let extra = "";
  if (it) {
    if (!S.scene.seen.includes(it.id)) { S.scene.seen.push(it.id); if (it.unlock && !(S.known || []).includes("priya")) extra = " You can now interview Priya Nair, the accountant."; }
    if (it.pin && !S.pinned.includes(it.pin)) S.pinned.push(it.pin);
  }
  save();
  toast("Photo " + ph.n + ": " + name + "." + (it && it.pin ? " Logged and pinned to the board." : " Logged in your scene photos.") + extra);
  return ph;
}
function photoHead() {
  S.scene.photos = S.scene.photos || [];
  const had = photoOf("head"); if (had) { toast("You've already photographed that (photo " + had.n + ")."); return had; }
  const ph = { key: "head", id: null, name: "Close-up of Martin's forehead injury", n: S.scene.photos.length + 1, at: now() };
  S.scene.photos.push(ph); shutter(); save();
  toast("Photo " + ph.n + ": close-up of the forehead injury. Logged in your scene photos.");
  return ph;
}
function closeUp(p, s, it, first) {
  const A = window.SCENEART;
  sheet(box => {
    const [x, y, w, h] = s.r; const cx = x + w / 2, cy = y + h / 2; let vw = Math.max(w * 2.2, 360), vh = vw * 0.66; if (vh < h * 1.8) { vh = h * 1.8; vw = vh / 0.66; }
    const fr = el("div", "svclose");
    const near = (A.close || {})[it.id];
    if (near) { fr.style.backgroundImage = "url(" + near + ")"; fr.style.backgroundSize = "cover"; fr.style.backgroundPosition = "35% 50%"; }
    else if (p.img) { fr.style.backgroundImage = "url(" + p.img + ")"; fr.style.backgroundSize = (A.W / vw * 100) + "% auto"; fr.style.backgroundPosition = ((cx - vw / 2) / (A.W - vw) * 100) + "% " + ((cy - vh / 2) / (A.H - vh) * 100) + "%"; }
    else { fr.innerHTML = p.art.replace(/viewBox="[^"]*"/, 'viewBox="' + (cx - vw / 2) + " " + (cy - vh / 2) + " " + vw + " " + vh + '"').replace('preserveAspectRatio="none"', 'preserveAspectRatio="xMidYMid slice"'); }
    box.append(fr, el("h2", null, it.n), el("div", "doc", it.gone && S.phase !== "intro" ? it.gone : it.x));
    if (PROPS[it.id] && !(it.gone && S.phase !== "intro")) { const pr = el("div", "props"); for (const x of PROPS[it.id]) { const b = el("button", "propbtn"); b.type = "button"; b.innerHTML = x.h; b.append(el("span", "prop-n", x.n)); b.setAttribute("aria-label", "Read: " + x.n); b.onclick = () => propBig(x); pr.append(b); } box.append(pr); }
    const r = el("div", "row");
    if (it.note && S.phase === "intro") r.append(el("span", "tag", it.note));
    box.append(r);
    const cr = el("div", "row camrow"); box.append(cr);
    const paintCam = (raised) => {
      cr.replaceChildren(); const ph = photoOf(it.id);
      if (ph) { cr.append(el("span", "tag ok", "Photo " + ph.n + " taken" + (it.pin ? ", on the board" : ", in your scene photos"))); fr.classList.remove("finder"); return; }
      if (!raised) { fr.classList.remove("finder"); cr.append(el("span", "muted", (it.head ? "No photo of the body yet." : "Not photographed.") + " Nothing is logged until you take a photo.")); const cb = el("button", "btn2", "Camera"); cb.onclick = () => paintCam(true); cr.append(cb); return; }
      fr.classList.add("finder");
      const tb = el("button", "btn", "Take photo"); tb.onclick = () => { takePhoto(p, s, p.spots.indexOf(s)); paintCam(false); };
      const pb = el("button", "btn3", "Put camera away"); pb.onclick = () => paintCam(false); cr.append(tb, pb);
    };
    paintCam(false);
    if (it.head) {
      const hd = el("div"); box.append(hd);
      const showHead = () => {
        hd.replaceChildren();
        const hf = el("div", "svclose");
        if (near) { hf.style.backgroundImage = "url(" + near + ")"; hf.style.backgroundSize = "260% auto"; hf.style.backgroundPosition = "33% 42%"; }
        else if (p.img) { const [bx, by, , bh] = s.r; hf.style.backgroundImage = fr.style.backgroundImage; hf.style.backgroundSize = (A.W / 120 * 100) + "% auto"; hf.style.backgroundPosition = ((bx + 40 - 60) / (A.W - 120) * 100) + "% " + ((by + bh / 3 - 40) / (A.H - 80) * 100) + "%"; }
        else hf.innerHTML = p.art.replace(/viewBox="[^"]*"/, 'viewBox="222 562 80 53"').replace('preserveAspectRatio="none"', 'preserveAspectRatio="xMidYMid slice"');
        hd.append(hf, el("div", "doc", it.head));
        const hc = el("div", "row camrow"); hd.append(hc);
        const paintHC = () => { hc.replaceChildren(); const hp = photoOf("head"); if (hp) { hc.append(el("span", "tag ok", "Photo " + hp.n + " taken: close-up of the forehead injury only, in your scene photos")); return; } if (S.phase !== "intro") return; const hb2 = el("button", "btn2", "Photograph the injury"); hb2.onclick = () => { photoHead(); paintHC(); }; hc.append(hb2); };
        paintHC();
        const tr = el("div", "row"); const tb = el("button", "btn2", "Think it through"); tb.onclick = () => thinkItThrough(); tr.append(tb); hd.append(tr);
      };
      if (S.scene.head) showHead();
      else { const hb = el("button", "btn2", "Look closer at his head"); hb.onclick = () => { S.scene.head = 1; save(); showHead(); }; const hr = el("div", "row"); hr.append(hb); hd.append(hr); }
    }
    if (it.exhibit) {
      S.scene.bagged = S.scene.bagged || [];
      const er = el("div", "row"); box.append(er);
      const paint = () => { er.replaceChildren(); if (S.scene.bagged.includes(it.id)) er.append(el("span", "tag ok", it.seize ? "Seized as an exhibit and sealed in a Faraday bag, so nobody can wipe or lock it remotely. Decide how to examine it when you ask for a phone download on the Requests tab." : "Bagged as an exhibit. Ask for a lab test on the Requests tab if you want it tested.")); else { const eb = el("button", "btn2", it.seize ? "Seize it as an exhibit" : "Bag it as an exhibit"); eb.onclick = () => { S.scene.bagged.push(it.id); save(); toast(it.seize ? "Seized, labelled and sealed in a Faraday bag so it can't be wiped remotely. It goes to the exhibits store, still switched on, until you decide how to examine it." : "Bagged and labelled. It goes to the exhibits store until you ask for a test."); paint(); }; er.append(eb); } };
      paint();
    }
    if (first && it.unlock && !(S.known || []).includes("priya")) toast("You can now interview Priya Nair, the accountant.");
    const b = el("button", "btn", "Back to the scene"); b.onclick = closeSheet; const rr = el("div", "row"); rr.append(b); box.append(rr);
  });
}
function lockScene(after) {
  if (S.scene.locked || S.phase !== "intro") return;
  S.scene.locked = 1; S.scene.lockedAt = now(); save();
  toast("Scene shut down. Cordon up, scene log started, everyone out, scene examiner called. Staff are kept apart as witnesses.");
  if (after) after(); else renderAll();
}
const REASON = [
  { q: "Does that injury fit a man who collapsed from the gas?", o: [
    ["Yes, people hit their heads when they collapse", 0], ["No, I don't think a fall to the floor did that", 1], ["I can't say yet", 0]] },
  { q: "Is he lying where he died?", o: [
    ["Yes, he's where the crew found him", 0], ["Maybe not. He may have been moved", 1], ["I can't say yet", 0]] }
];
function thinkItThrough() {
  S.think = S.think || {};
  sheet(box => {
    box.append(el("h2", null, "Think it through"), el("p", "muted", "Nothing here orders anything, and nobody tells you whether you're right. Your calls go in your notes for the debrief."));
    REASON.forEach((t, qi) => {
      const c = el("div", "card"); c.append(el("h3", null, t.q)); const fb = el("div"); const picks = new Set();
      const show = () => { fb.replaceChildren(); if (picks.size) fb.append(el("p", "sysline", "Noted. You can change your mind.")); };
      t.o.forEach((o, i) => {
        const b = el("button", "chip", o[0]); b.type = "button";
        b.onclick = () => { if (t.multi) { picks.has(i) ? picks.delete(i) : picks.add(i); } else { picks.clear(); picks.add(i); for (const x of c.querySelectorAll(".chip")) x.setAttribute("aria-pressed", "false"); } b.setAttribute("aria-pressed", picks.has(i)); S.think[qi] = [...picks]; save(); show(); };
        c.append(b);
      });
      c.append(fb); box.append(c);
    });
    const r = el("div", "row"); const b = el("button", "btn", "Back"); b.onclick = closeSheet; r.append(b); box.append(r);
  });
}
function toggleGyro(btn) { if (SV.gyro) { stopGyro(); btn.textContent = "Look with phone"; return; } startGyro(btn); }
function startGyro(btn) {
  const go = () => {
    let got = false; SV.a0 = null;
    SV.onOri = e => { if (e.alpha == null) return; got = true; if (SV.a0 == null) { SV.a0 = e.alpha; SV.b0 = e.beta || 80; SV.x0 = SV.x; SV.y0 = SV.y; } let da = e.alpha - SV.a0; if (da > 180) da -= 360; if (da < -180) da += 360; SV.tx = SV.x0 - da / 360 * SV.pw; SV.ty = SV.y0 + ((SV.b0 - (e.beta || 0)) * SV.ph / 120); };
    window.addEventListener("deviceorientation", SV.onOri);
    SV.gyro = true; btn.textContent = "Stop phone look"; SV.els.hint.hidden = true;
    const step = () => { if (!SV.gyro) return; if (SV.a0 != null && !SV.drag) { let dx = SV.tx - SV.x; if (dx > SV.pw / 2) dx -= SV.pw; if (dx < -SV.pw / 2) dx += SV.pw; SV.x += dx * 0.25; SV.y += (SV.ty - SV.y) * 0.25; svPaint(); } SV.raf = requestAnimationFrame(step); };
    SV.raf = requestAnimationFrame(step);
    setTimeout(() => { if (SV.gyro && !got) { stopGyro(); btn.textContent = "Look with phone"; toast("Your phone isn't sharing its movement here, so drag to look around instead."); } }, 1800);
  };
  const DOE = window.DeviceOrientationEvent;
  if (!DOE) return toast("This device can't use phone movement here, so drag to look around.");
  if (typeof DOE.requestPermission === "function") {
    DOE.requestPermission().then(r => r === "granted" ? go() : toast("Motion access wasn't allowed, so drag to look around.")).catch(() => toast("Motion access isn't available here, so drag to look around."));
  } else go();
}
function stopGyro() { SV.gyro = false; cancelAnimationFrame(SV.raf); if (SV.onOri) window.removeEventListener("deviceorientation", SV.onOri); SV.onOri = null; }

/* ---------- requests: the player decides what to ask for ---------- */
const RTYPES = [
  { id: "cam", n: "Camera footage", h: 3, d: 20, ph: "Which cameras, where, and what times?", c: ["SERVO", "BARS", "LCAM", "WCAM"] },
  { id: "logs", n: "System or device logs", h: 1, d: 6, ph: "Which system or device, and what period?", c: ["GATE", "PANEL", "PCODES", "ROUTER"] },
  { id: "phonerec", n: "Phone records", h: 3, d: 24, ap: "phone", ph: "Whose phone, and why? The duty boss applies to the court for a production order.", c: ["TPHONE", "OPHONE", "NPHONE", "LPHONE", "GPHONE"] },
  { id: "download", n: "Phone download", h: 4, d: 30, ph: "Whose phone, and what are you looking for?", c: ["MPHONE", "JPHONE", "TDL"] },
  { id: "cloud", n: "Online account data", h: 2, d: 36, ap: "phone", ph: "Whose account, with which company, and what data? The duty boss applies to the court for a production order.", c: ["TLOC"] },
  { id: "social", n: "Social media account data", h: 2, d: 48, ap: "phone", ph: "Whose account, on which app, and what do you want from it? A username or email helps. The duty boss applies to the court for a production order.", c: ["TSOC", "NSOC", "OSOC", "GSOC"] },
  { id: "dump", n: "Tower dump", h: 3, d: 36, ap: "phone", ph: "Which mast, and what time window? The duty boss applies to the court for a production order, and wants the window kept tight.", c: ["TDUMP"] },
  { id: "ip", n: "IP address check", h: 1, d: 12, ph: "Which IP address, and the date and time it was used? The team asks the internet company whose it was.", c: ["IPESTATE", "IPHOME", "IPOAK", "IPGRANT"] },
  { id: "lab", n: "Lab test on an exhibit", h: 2, d: 30, ph: "Which exhibit, and what should the lab test it for?", c: ["GLASS", "LBOOT", "LMAT", "LBULB", "LTOOL"] },
  { id: "forensic", n: "Forensic examination", h: 6, d: 24, ph: "What should the scene examiner look at?", c: ["PRINT"] },
  { id: "vehicle", n: "Vehicle examination", h: 2, d: 10, ap: "car", ph: "Which vehicle, and why?", c: ["TCAR", "OCAR", "NCAR"] },
  { id: "search", n: "Search warrant", h: 4, d: 10, ap: "search", ph: "Whose address, and what are you looking for?", c: ["THOME", "OHOME", "NHOME"] },
  { id: "finance", n: "Financial records", h: 3, d: 12, ph: "Whose records, and what are you looking for?", c: ["MONEY", "CLIENTS"] },
  { id: "knock", n: "Area enquiries (door-knock)", h: 4, d: 8, ph: "Where, and what should the team ask?", c: ["DOORKNOCK"] },
  { id: "check", n: "Records check", h: 0, d: 0, ph: "Who or what should be checked?", c: ["LICENCE", "GTRAVEL", "HUNT", "COMPANY", "STAFF", "SUBS"] }
];
const RDESC = { TDUMP: "a tower dump: every phone one mast handled in a time window", SUBS: "subscriber checks: who a phone number belongs to", TSOC: "Tess Haddon's social media accounts (Facepage, Snapz, Loopr): account details and login addresses", NSOC: "Nadia Kerr's social media account details and login addresses", OSOC: "Owen Lisle's social media account details and login addresses", GSOC: "Grant Whitfield's social media account details and login addresses", IPESTATE: "who the IP address 203.0.113.58 belongs to", IPHOME: "who the IP address 198.51.100.214 belonged to at a given time", IPOAK: "who the IP address 203.0.113.201 belongs to", IPGRANT: "who the IP address 198.51.100.150 belonged to at a given time", ROUTER: "the estate office router's Wi-Fi log of devices joining and leaving", TLOC: "an export of Tess Haddon's cloud account data from the provider, such as her saved location history", TDL: "seizing Tess Haddon's own phone (she let them look at it, and it had been factory reset) and having the digital forensics unit restore it from her cloud backup", STAFF: "the estate's staff list and the staff sign-in book from the office, showing who works there and who was working on Friday", WCAM: "the estate's own cameras at the winery (front yard and rear loading door), on the recorder in Martin's office", SERVO: "the camera at the valley service station, on the road between the estate and Ashby town", BARS: "cameras at the bars in Ashby town, including The Oak Room and The Settler's Arms", GATE: "the estate gate keypad entry log", PANEL: "the gas panel log for the ferment room (fan and alarm)", PCODES: "the gas panel installer's records of which codes exist on the ferment room panel and who holds them", TPHONE: "Tess Haddon's phone records", OPHONE: "Owen Lisle's phone records", NPHONE: "Nadia Kerr's phone records", MPHONE: "Martin Kale's own phone", JPHONE: "Jordy Mason's own phone, by his consent", PRINT: "a forensic examination of the ferment room scene", GLASS: "a lab test of the wine glass from the bench (poison, drugs, prints)", TCAR: "Tess Haddon's red hatchback", OCAR: "Owen Lisle's silver sedan", NCAR: "Nadia Kerr's white ute", THOME: "a search of Tess Haddon's home", OHOME: "a search of Owen Lisle's home", NHOME: "a search of Nadia Kerr's home", MONEY: "the estate's bank statements and its event bookings list", CLIENTS: "asking the event clients how and where they paid their deposits", COMPANY: "a Companies Office search of a company and its directors", DOORKNOCK: "door-knocking houses along the valley road near the estate gate", LICENCE: "driver licence checks on the people involved", LCAM: "the cameras at Leigh Morgan's apartment building in the city", LPHONE: "Leigh Morgan's phone records", GPHONE: "Grant Whitfield's phone records (the buyer from Te Awa Wine Group)", GTRAVEL: "airline and hotel records for Grant Whitfield", HUNT: "council permit records for night shooting or spotlighting near the estate" };
const WHO = { tess: /\btess|haddon/i, owen: /\bowen|lisle/i, nadia: /\bnadia|\bkerr\b/i, martin: /\bmartin|victim|deceased|\bkale\b/i, jordy: /\bjordy|\bmason\b/i, callum: /\bcallum/i, hine: /\bhine\b|walker/i, priya: /\bpriya|\bnair\b|accountant/i, leigh: /\bleigh|\bmorgan\b|partner|girlfriend/i, grant: /\bgrant\b|whitfield|te awa|\bbuyer/i };
const STAFF_ASK = /sign.?in|sign.?out|staff (list|records?|book|register|roster|details)|employees?|employment|who (was |were )?(working|on shift|rostered|employed)|who works|work(ing)? roster|staff roster|timesheets?|time ?sheets?|wage|payroll|\brota\b|shifts? (list|roster)|list of (staff|workers|employees)|workers/i;
/* Tower dump on a mast and subscriber checks (Steve, 31 Dec). The dump lists every phone the Ridge Road mast
   (VLY-03) handled in the window the player asked for; most numbers are nobody, two are dead ends by design.
   A subscriber check turns a number into a name, an unregistered prepaid or a foreign network. */
const DUMP_ROWS = [ // [minutes from Friday 00:00, number, network, event, other party]
  [1290, "+44 7700 900461", "Roaming (UK)", "DATA", ""],
  [1291, "027 512 6630", "Southlink", "DATA", ""],
  [1297, "021 552 8034", "Southlink", "SMS in", "021 330 5582"],
  [1309, "021 552 8034", "Southlink", "SMS in", "021 774 3920"],
  [1312, "021 552 8034", "Southlink", "SMS out", "021 774 3920"],
  [1313, "027 512 6630", "Southlink", "DATA", ""],
  [1318, "027 211 4485", "Southlink", "VOICE in", "027 211 9070"],
  [1323, "021 448 2190", "Southlink", "SMS out", "021 552 8034"],
  [1325, "021 552 8034", "Southlink", "SMS out", "021 448 2190"],
  [1332, "022 190 6648", "Southlink", "DATA", ""],
  [1350, "021 330 1187", "Pacific Wireless", "DATA", ""],
  [1360, "021 552 8034", "Southlink", "SMS out", "022 190 6648"],
  [1365, "+44 7700 900461", "Roaming (UK)", "DATA", ""],
  [1374, "027 655 0193", "Southlink", "VOICE out", "0800 274 4636"],
  [1390, "021 330 1187", "Pacific Wireless", "VOICE out", "06 877 4120"],
  [1400, "022 417 9056", "Pacific Wireless", "SMS out", "022 417 3381"],
  [1401, "022 417 9056", "Pacific Wireless", "SMS in", "022 417 3381"],
  [1415, "021 448 2190", "Southlink", "DATA", ""],
  [1418, "021 448 2190", "Southlink", "VOICE out", "021 552 8034"],
  [1418, "021 552 8034", "Southlink", "VOICE in (no answer)", "021 448 2190"],
  [1426, "027 655 0193", "Southlink", "DATA", ""],
  [1432, "021 448 2190", "Southlink", "DATA", ""],
  [1438, "+44 7700 900461", "Roaming (UK)", "DATA", ""],
  [1452, "021 448 2190", "Southlink", "DATA", ""],
  [1480, "022 417 9056", "Pacific Wireless", "DATA", ""],
  [1490, "+44 7700 900461", "Roaming (UK)", "DATA", ""],
  [1512, "027 655 0193", "Southlink", "VOICE out", "0800 274 4636"],
  [1531, "027 512 6630", "Southlink", "DATA", ""]
];
const SUBS_BOOK = {
  "021 448 2190": "Southlink, on a monthly plan. Tess Haddon, 14 Kowhai Street, Ashby.",
  "021 552 8034": "Southlink, on a monthly plan. Martin Kale, Kale Estate, 1184 Ashby Valley Road.",
  "022 190 6648": "Southlink, on a monthly plan. Owen Lisle, Unit 3, 41 Totara Road, Ashby.",
  "021 774 3920": "Southlink, on a monthly plan. Nadia Kerr, Ashby Valley Road.",
  "021 663 0571": "Southlink, on a monthly plan. Callum Haddon, 14 Kowhai Street, Ashby.",
  "027 512 6630": "Southlink, prepaid, registered to Jordy Mason, Ashby.",
  "027 655 0193": "Southlink, on a monthly plan. Wade Corrigan, Corrigan Pest Control, Ashby.",
  "027 211 4485": "Southlink, prepaid, registered to Hine Walker, Ashby Valley Road.",
  "027 211 9070": "Southlink, on a monthly plan. Mere Walker, Hastings Road, Ashby.",
  "021 330 1187": "Pacific Wireless, on a monthly plan. Ray Tuck, Tuck Farm, Ridge Road.",
  "021 330 5582": "Southlink, business plan. Te Awa Wine Group Ltd (user: Grant Whitfield).",
  "021 908 4417": "Southlink, on a monthly plan. Leigh Morgan, Harbour Street, Wellington.",
  "027 309 1146": "Southlink, on a monthly plan. Ann Robertson, Napier.",
  "027 448 1102": "Southlink, on a monthly plan. Kate Morgan, Wellington.",
  "022 417 9056": "Pacific Wireless, prepaid. No name registered. Topped up with cash, most recently at an Ashby dairy on 20 March.",
  "022 417 3381": "Pacific Wireless, prepaid. No name registered. Topped up with cash.",
  "0800 274 4636": "Regional council after-hours line.",
  "06 877 4120": "Landline. Tuck Farm, Ridge Road.",
  "+44 7700 900461": "A United Kingdom SIM roaming in New Zealand. No New Zealand company holds the customer's details. They'd need a request to the UK network between governments."
};
const fmtM = m => (m >= 1440 ? "Sat " : "Fri ") + String(Math.floor(m % 1440 / 60)).padStart(2, "0") + ":" + String(m % 60).padStart(2, "0");
function dumpText() {
  const o = S && S.orders.find(x => x.id === "TDUMP" && x.win); const w = o ? o.win : [1350, 1470];
  const rows = DUMP_ROWS.filter(r => r[0] >= w[0] && r[0] <= w[1]);
  return "TOWER DUMP - VLY-03, Ridge Rd mast, Ashby Valley (rural shared site, all networks) - returned under production order\n" +
    "Window: " + fmtM(w[0]) + " to " + fmtM(w[1]) + ". Every phone the mast handled for a call, text or data in that window.\n\n" +
    "Day Time   Number            Network           Event                 Other party\n" +
    (rows.length ? rows.map(r => fmtM(r[0]) + "  " + r[1].padEnd(17) + " " + r[2].padEnd(17) + " " + r[3].padEnd(21) + " " + r[4]).join("\n") : "No activity on this mast in that window.") +
    "\n\nNumbers are not identified. Ask for subscriber checks on any you want to know about.";
}
function subsText() {
  const ns = (S && S.subs) || [];
  return "SUBSCRIBER CHECKS - from the phone companies\n\n" + (ns.length ? ns.map(n => n + "  " + (SUBS_BOOK[n] || "No New Zealand phone company has that number in use.")).join("\n") : "None asked for yet.");
}
function netDocs() {
  if (C.DOCS.TDUMP && Object.getOwnPropertyDescriptor(C.DOCS.TDUMP, "text").get) return;
  C.DOCS.TDUMP = { n: "Tower dump: Ridge Road mast (VLY-03)", src: "Phone companies, under a production order" };
  Object.defineProperty(C.DOCS.TDUMP, "text", { get: dumpText, enumerable: true });
  Object.defineProperty(C.DOCS.TDUMP, "brief", { get: () => "A tower dump from the Ridge Road mast: every phone it handled in the window asked for, " + dumpText().split("\n")[1].replace(/^Window: /, "").replace(/\. .*$/, "") + ".", enumerable: true });
  { const d = C.DOCS.TSOC, base = d.text; // her Snapz and Loopr, once she's deleted them with nothing preserved
    Object.defineProperty(d, "text", { enumerable: true, get: () => !(S && S.world && S.world.tsoc_gone) ? base : base.replace(/SNAPZ   user tessh_88[\s\S]*?\n\nLOOPR   user @tesshaddon[\s\S]*?\n\n/, "SNAPZ   user tessh_88\nAccount deleted by the user on Sunday 29 March at 14:02. No preservation request was in place, so the provider holds no records.\n\nLOOPR   user @tesshaddon\nAccount deleted by the user on Sunday 29 March at 14:03. No preservation request was in place, so the provider holds no records.\n\n") }); }
  C.DOCS.RECON = { n: "Night reconstruction at the scene", src: "You and the team, with a test car" };
  Object.defineProperty(C.DOCS.RECON, "text", { get: () => reconText(), enumerable: true });
  Object.defineProperty(C.DOCS.RECON, "brief", { get: () => "Your night reconstruction at the estate: what can and can't be seen from " + (((S && S.recon && S.recon.spots) || []).map(id => RECON_SPOTS.find(p => p.id === id).n.toLowerCase()).join("; ") || "nowhere yet") + ".", enumerable: true });
  C.DOCS.SUBS = { n: "Subscriber checks", src: "Phone companies" };
  Object.defineProperty(C.DOCS.SUBS, "text", { get: subsText, enumerable: true });
  Object.defineProperty(C.DOCS.SUBS, "brief", { get: () => subsText().replace(/^SUBSCRIBER CHECKS - from the phone companies\n\n/, "Subscriber checks: ").replace(/\n/g, "; "), enumerable: true });
  if (!C.ENQ.some(e => e.id === "TDUMP")) C.ENQ.push({ id: "TDUMP", n: "Tower dump: Ridge Road mast", h: 3, d: 36, ap: "phone", who: "dump" }, { id: "SUBS", n: "Subscriber checks", h: 0, d: 0 });
  C.GROUNDS.phone.dump = ["GATE", "PANEL", "PM", "TABLET", "MPHONE", "TPHONE", "OPHONE", "WCAR", "TLOC", "HINE", "CB_HINE"];
}
netDocs();
// the times in a request: "23:00", "11pm", "11.30 pm", "midnight"; hours before noon are read as after midnight
function reqTimes(txt) {
  const out = []; const re = /\b(\d{1,2})(?:[:.](\d{2}))?\s*(am|pm)?\b|\bmidnight\b/gi; let m;
  while ((m = re.exec(txt))) {
    if (/midnight/i.test(m[0])) { out.push(1440); continue; }
    if (!m[2] && !m[3]) continue;
    let h = +m[1], mi = +(m[2] || 0); if (h > 23 || mi > 59) continue;
    if (m[3]) { if (/pm/i.test(m[3]) && h < 12) h += 12; if (/am/i.test(m[3]) && h === 12) h = 0; }
    let t = h * 60 + mi; if (t < 12 * 60) t += 1440; out.push(t);
  }
  return out;
}
/* Night reconstruction at the scene (Steve, 2 Jan): from 21:00 on any night, the team drives a test car over the
   routes with one headlight taped over, and you stand where the witnesses stood. You see for yourself what could and
   couldn't be seen. It tests the witnesses; it tells you nothing they couldn't have seen. */
const RECON_SPOTS = [
  { id: "hine", n: "Hine Walker's kitchen window, across the road", x: "The gate and the first stretch of the valley road sit under the gate light, in plain view from her sink. The test car turns in with its left headlight taped over, and it's easy to see there's only one light. Beyond the gate, the shelter belt hides the winery buildings and the side track completely.",
    art: '<rect width="320" height="180" fill="#0b0e13"/><rect x="0" y="120" width="320" height="60" fill="#14171c"/><circle cx="170" cy="92" r="28" fill="#f7e9a8" opacity=".12"/><rect x="164" y="96" width="12" height="26" fill="#2a2d33"/><circle cx="170" cy="92" r="5" fill="#f7e9a8"/><circle cx="120" cy="128" r="5" fill="#fff7d0"/><path d="M120 128 l60 -8 v16z" fill="#fff7d0" opacity=".25"/><circle cx="104" cy="128" r="4" fill="#333"/><rect x="200" y="60" width="120" height="60" fill="#0f1a10"/><rect x="0" y="0" width="320" height="180" fill="none" stroke="#3a2e22" stroke-width="18"/>' },
  { id: "gate", n: "The estate gate", x: "The gate light shows the keypad and the first few metres of drive. The side track leaves the drive just inside, past a bend. A car on it with its lights off is lost in the dark within twenty metres.",
    art: '<rect width="320" height="180" fill="#0a0c10"/><circle cx="90" cy="70" r="40" fill="#f7e9a8" opacity=".1"/><rect x="84" y="74" width="12" height="40" fill="#2a2d33"/><rect x="60" y="110" width="200" height="8" fill="#555"/><path d="M180 180 C200 140 240 130 300 120" stroke="#2a2a22" stroke-width="18" fill="none"/>' },
  { id: "back", n: "The rear loading door, behind the winery", x: "Round the back there's no light but a faint spill from the yard. The yard camera only covers the front yard, and camera 2 on the recorder shows no signal. The test car parks by the loading door with its lights off: it can't be seen from the road, the gate or the yard camera. The ferment room door is about ten steps away.",
    art: '<rect width="320" height="180" fill="#07090c"/><rect x="40" y="40" width="220" height="110" fill="#12151a"/><rect x="150" y="80" width="50" height="70" fill="#1b1f25"/><rect x="60" y="120" width="60" height="28" rx="6" fill="#1a1c20"/><circle cx="268" cy="36" r="6" fill="#222"/>' },
  { id: "boundary", n: "The Tuck farm boundary, where Wade Corrigan was shooting", x: "Across the deer fence, the side track and the rear loading door are about 150 metres away, with nothing between. The test car's single headlight is plain to see coming up the side track, and you can tell it's one light, not two. Once it parks round the back with its lights off, the brake lights flash once and it's a dark shape in the yard light's spill.",
    art: '<rect width="320" height="180" fill="#080b0f"/><path d="M0 130 H320" stroke="#3b2f22" stroke-width="3" stroke-dasharray="8 6"/><rect x="170" y="60" width="110" height="50" fill="#12151a"/><circle cx="130" cy="96" r="4" fill="#fff7d0"/><path d="M130 96 l50 -6 v12z" fill="#fff7d0" opacity=".25"/><circle cx="118" cy="96" r="3" fill="#333"/>' }
];
function reconText() {
  const seen = (S && S.recon && S.recon.spots) || [];
  return "NIGHT RECONSTRUCTION - Kale Estate and the valley road, " + (S && S.recon ? fmt(S.recon.at) : "") + "\nA test car the same size as a small hatchback, left headlight taped over, driven in by the gate and round the side track to the rear loading door.\n\n" +
    (seen.length ? RECON_SPOTS.filter(p => seen.includes(p.id)).map(p => p.n.toUpperCase() + "\n" + p.x).join("\n\n") : "No viewpoints done yet.");
}
function reconOpen() {
  const h = Math.floor(now()) % 1440 / 60, night = h >= 21 || h < 5;
  return S.phase === "open" && !S.outcome && (night || (S.recon && S.recon.live));
}
function openRecon() {
  if (!reconOpen()) { toast("The team can set up a reconstruction after dark, from 21:00."); return; }
  if (!S.recon) { if (left() < 2) return toast("A reconstruction takes 2 team hours, and you don't have them."); spend(2, "Night reconstruction at the scene"); S.recon = { at: now(), spots: [], live: 1 }; if (!S.pinned.includes("RECON")) S.pinned.push("RECON"); save(); }
  sheet(box => {
    ambi("wind", 1);
    box.append(el("h2", null, "Night reconstruction"), el("p", "muted", "The test car runs the routes with its left headlight taped over. Pick where you stand. Each spot takes about half an hour."));
    for (const p of RECON_SPOTS) {
      const c = el("div", "card"); c.append(el("h3", null, p.n));
      if (S.recon.spots.includes(p.id)) { const f = el("div", "recon-pic"); f.innerHTML = '<svg viewBox="0 0 320 180" aria-hidden="true">' + p.art + '</svg>'; c.append(f, el("div", "doc", p.x)); }
      else { const b = el("button", "btn2", "Stand here"); b.onclick = () => { S.recon.spots.push(p.id); skip(30); save(); closeSheet(); openRecon(); }; c.append(b); }
      box.append(c);
    }
    const r = el("div", "row"); const d = el("button", "btn", "Finish for tonight"); d.onclick = () => { S.recon.live = 0; save(); closeSheet(); renderAll(); }; r.append(d); box.append(r);
  });
}
function localMatch(type, txt) {
  const who = Object.keys(WHO).filter(k => WHO[k].test(txt)), has = r => r.test(txt);
  const one = (map, vague, nilMsg) => { const ids = who.map(k => map[k]).filter(x => x !== undefined); const good = ids.filter(Boolean); if (good.length) return { ids: [...new Set(good)] }; if (ids.length || who.length) return { nil: nilMsg }; return { vague }; };
  switch (type) {
    case "cam": {
      const ids = [];
      if (has(/service station|servo|petrol|fuel|gas station|garage|valley road|the road|route|on the way|between/i)) ids.push("SERVO");
      if (has(/\bbars?\b|\bpubs?\b|oak room|settler|hotel|town|ashby|main street|council/i) && !has(/leigh|apartment|harbour/i)) ids.push("BARS");
      if (who.includes("leigh") || has(/apartment|harbour street|her (flat|building)|city/i)) ids.push("LCAM");
      if (has(/winery|estate|yard|roller door|cellar|ferment|shed|loading|recorder|dvr|cam-?0?[12]/i) && !has(/gate camera|at the gate/i)) ids.push("WCAM");
      if (ids.length) return { ids };
      if (has(/vineyard|gate|house|home|street|shop|office|road/i) || who.length) return { nil: "The team checked. No cameras cover that." };
      return { vague: "The team needs a place to start. Which cameras, and where?" };
    }
    case "logs": {
      const ids = [];
      const codeAsk = has(/installer|technician|service (company|records?)|code (list|holders?|records?)|who (holds|has|had)|user codes?|manager codes?|panel codes?|codes? (on|for) the (gas )?panel|which codes/i) && has(/panel|gas|\bfan\b|alarm|manager|installer|technician/i);
      const net = has(/router|wi-?fi|wireless|modem|broadband|internet|network|connected devices|mac address/i);
      if (net) ids.push("ROUTER");
      if (has(/gate|keypad|entry|entries/i) || (has(/access/i) && !net) || (has(/code/i) && !codeAsk)) ids.push("GATE");
      if (codeAsk) ids.push("PCODES");
      if (has(/panel|gas|\bfan\b|alarm|co2|vent|extract/i) && (!codeAsk || has(/\blogs?\b|event|history|download/i))) ids.push("PANEL");
      if (ids.length) return { ids };
      if (STAFF_ASK.test(txt)) return { ids: ["STAFF"] };
      if (has(/tablet|plunge|roster/i)) return { redirect: "That's at the scene. Have a look at it when you walk the winery." };
      if (has(/phone|call|text/i)) return { redirect: "For phones, ask for phone records or a phone download." };
      return { vague: "Which system or device? Name it, so the team knows where to go." };
    }
    case "social": {
      // providers return account details and login addresses only; content needs a request between governments (Steve, 31 Dec)
      const app = has(/facepage|facebook|snapz|snapchat|loopr|tiktok|instagram|social|account|app\b|apps\b|username|@\w|t\.?haddon|tessh_88|tesshaddon/i);
      const ids = [];
      if (who.includes("tess") || has(/tessh_88|@?tesshaddon|t\.?haddon/i)) {
        const seen = S.P.tess.hist.some(h => h.t === "a" && h.k === "T_PHONE_YES") || S.orders.some(o => o.id === "TDL" && o.landedAt != null) || has(/tessh_88|@?tesshaddon|t\.?haddon@?/i);
        if (!seen && !has(/facepage|facebook|snapz|snapchat|loopr|tiktok/i)) return { redirect: "The providers need to know which accounts. Find out which apps Tess uses, or her username or email." };
        ids.push("TSOC"); }
      if (who.includes("nadia")) ids.push("NSOC"); if (who.includes("owen")) ids.push("OSOC"); if (who.includes("grant")) ids.push("GSOC");
      if (ids.length && !app) return { vague: "Which app or account? Name it, so the team knows which company to ask." };
      if (ids.length) return { ids };
      if (who.includes("martin")) return { redirect: "Martin's accounts are on his own phone. Seize it at the scene and ask for a phone download." };
      if (who.length) return { nil: "The team checked the big providers. Nothing came back for that person that would help." };
      return { vague: "Whose account, and on which app?" };
    }
    case "dump": {
      if (has(/ash-?0?[12]|town|ashby\b(?! valley)|kowhai|main st|water tower/i) && !has(/ridge|vly-?0?3/i)) return { nil: "The town masts handle thousands of phones an hour. The team couldn't make anything of it." };
      if (has(/vly-?0?1|lower valley/i) && !has(/ridge|vly-?0?3/i)) return { nil: "The lower valley mast faces the valley road. The dump was cars passing on the road, and nothing the team could tie to anyone." };
      if (!has(/ridge|vly-?0?3|valley floor|mast|tower|cell site|estate|winery/i)) return { vague: "Which mast? The cell site key on a set of phone records names them." };
      const ts = reqTimes(txt);
      if (ts.length < 2) return { vague: "Give the window: a start time and an end time." };
      const a = Math.min(...ts), b = Math.max(...ts);
      if (b - a > 180) return { vague: "The duty boss won't put a whole night of everyone's phones to a judge. Keep it to three hours or less, around the time that matters." };
      return { ids: ["TDUMP"], win: [a, b] };
    }
    case "ip": {
      const ips = txt.match(/\b\d{1,3}(?:\.\d{1,3}){3}\b/g) || [];
      if (!ips.length) return { vague: "The internet company needs the IP address itself, and when it was used." };
      const when = has(/\b\d{1,2}[:.]\d{2}\b|friday|saturday|\bfri\b|\bsat\b|night|morning|evening|\bam\b|\bpm\b/i);
      const ids = []; let msg = "";
      for (const ip of [...new Set(ips)]) {
        if (ip === "203.0.113.58") ids.push("IPESTATE");
        else if (ip === "203.0.113.201") ids.push("IPOAK");
        else if (ip === "198.51.100.214" || ip === "198.51.100.150") { if (!when) return { vague: "That's a home address that changes hands. Give the date and time it was used." }; ids.push(ip === "198.51.100.214" ? "IPHOME" : "IPGRANT"); }
        else if (/^192\.0\.2\./.test(ip)) msg = msg || "Southlink Mobile: " + ip + " is one of their shared mobile addresses. Thousands of phones use it at the same moment. Without the source port and the exact second, they can't say whose phone it was.";
        else if (ip === "198.51.100.7") msg = msg || "Pacific Wireless: 198.51.100.7 belongs to the rural shared network in the Ashby Valley. Phones from every company roam onto it out there and share the address, and nothing in its records leads back to one phone.";
        else msg = msg || "No New Zealand internet company has " + ip + " on its books.";
      }
      if (ids.length) return { ids };
      return { nil: msg };
    }
    case "cloud": {
      // her cloud account and that it saved her location only show on her restored phone (Steve, 23 Dec)
      const tessAsk = who.includes("tess") || has(/t\.?haddon|nimbus/i);
      if (!tessAsk) return who.length ? { nil: "The team checked. They can't find an online account for that person that would help." } : { vague: "Whose account, and what are you after?" };
      if (!S.orders.some(o => o.id === "TDL" && o.landedAt != null)) return { redirect: "The team needs to know which account Tess uses, and that it saves anything worth asking for. Her phone, restored from its backup, would show both." };
      return { ids: ["TLOC"] };
    }
    case "phonerec":
      if (who.length === 1 && who[0] === "martin") return { redirect: "Martin's phone is at the scene. Seize it and ask for a phone download instead." };
      return one({ tess: "TPHONE", owen: "OPHONE", nadia: "NPHONE", leigh: "LPHONE", grant: "GPHONE", martin: null, jordy: null, callum: null, hine: null, priya: null }, "Whose phone records do you want?", "");
    case "download":
      { const mp = () => (S.scene.bagged || []).includes("mphone") ? { ids: ["MPHONE"] } : { redirect: "Martin's phone is still on the charger in his office. Seize it as an exhibit at the scene first." };
        const jp = () => S.P.jordy.hist.some(h => h.t === "a" && h.k === "J_PHONE_YES") ? { ids: ["JPHONE"] } : { redirect: "Jordy's phone is his own. While he's a witness, you can ask him in an interview whether he'll let you download it." };
        if (has(/martin'?s (own )?phone|victim'?s phone/i)) return mp();
        if (has(/jordy'?s (own )?phone/i) || (who.includes("jordy") && !who.some(x => x !== "jordy" && x !== "martin"))) return who.includes("jordy") ? jp() : mp();
        if (who.includes("tess") && !who.some(x => x !== "tess" && x !== "martin") && !has(/martin'?s (own )?phone|victim'?s phone/i)) return S.P.tess.hist.some(h => h.t === "a" && h.k === "T_PHONE_YES") ? { ids: ["TDL"] } : { redirect: "Tess's phone is her own. Ask her in an interview whether you can look at it first." };
        if (who.includes("martin") || has(/his phone/i)) return mp(); }
      if (who.length) return { redirect: "You don't hold their phone. To see who they called, ask the duty boss for phone records." };
      return { vague: "Whose phone do you want downloaded?" };
    case "lab":
      { const sz = id => (((S.search || {})[id] || {}).seized || []), bag = id => (S.scene.bagged || []).includes(id);
        if (has(/\bmats?\b|floor ?mat|\blees\b|sludge|pedal/i)) return sz("TCAR").includes("lees") ? { ids: ["LMAT"] } : { redirect: "There's no exhibit like that in the store. Seize it first." };
        if (has(/bulb|headlight|head light|filament/i)) return sz("TCAR").includes("bulb") ? { ids: ["LBULB"] } : { redirect: "There's no exhibit like that in the store. Seize it first." };
        if (has(/ledger|deposit book|\bbook\b/i)) return sz("TCAR").includes("ledger") ? { nil: "The lab looked over the deposit book. It adds nothing to what the book itself shows." } : { redirect: "There's no exhibit like that in the store. Seize it first." };
        if (has(/plung|\btool\b|paddle/i)) return bag("tool") ? { ids: ["LTOOL"] } : { redirect: "There's no exhibit of that. Someone has to bag it at the scene before the lab can test it." };
        if (has(/\bnails?\b|scraping/i)) return { redirect: "The pathologist takes fingernail scrapings at the post-mortem as a matter of course. The lab found only Martin's own DNA under his nails." };
        if (has(/phone/i) && bag("mphone")) return { redirect: "For what's on Martin's phone, ask for a phone download." };
        if (has(/script|papers/i)) return sz("THOME").includes("script") ? { nil: "The lab looked over the tour script. It adds nothing to what the papers themselves show." } : { redirect: "There's no exhibit like that in the store. Seize it first." }; }
      if (has(/glass|wine|drink|cup/i)) return (S.scene.bagged || []).includes("glass") ? { ids: ["GLASS"] } : { redirect: "There's no exhibit of that. Someone has to bag it at the scene before the lab can test it." };
      if (has(/boots?\b|gumboots?|footwear|shoes?\b|tread/i)) return ((S.search || {}).THOME || { seized: [] }).seized.includes("gumboots") ? { ids: ["LBOOT"] } : { redirect: "There's no footwear in the exhibit store to test. Seize it first." };
      if (has(/cloth|clothes|shirt|jacket|trousers|jeans|fibre|fiber/i) && (who.includes("martin") || has(/\bhis\b|body|victim/i))) return { redirect: "Martin's clothes went with his body to the post-mortem, so the pathologist deals with them." };
      if (has(/body|blood alcohol|toxicolog|stomach/i) || (who.includes("martin") && !has(/glass|wine/i))) return { redirect: "The pathologist does toxicology on the body as part of the post-mortem." };
      if (has(/blood|boot|print|foot|hair|fibre|fiber|dna|platform|tool|peg/i)) return { redirect: "For marks and traces at the scene, ask for a forensic examination." };
      if (who.length || has(/knife|weapon|bottle|clothes|clothing|phone|book|ledger|cloth/i)) return { redirect: "There's no exhibit like that in the store. Bag it at the scene first." };
      return { vague: "Which exhibit do you want tested, and for what?" };
    case "forensic":
      if (has(/\bcar\b|vehicle|hatchback|sedan|\bute\b/i)) return { redirect: "For a car, ask for a vehicle examination." };
      if (has(/\bhome\b|\bhouse\b|address/i) && who.length && !who.includes("martin")) return { redirect: "To go into someone's home you need a search warrant." };
      if (has(/scene|room|ferment|winery|door|peg|platform|tank|floor|boot|print|foot|blood|tool|body|corridor|panel|office|drawer|lees|dna|finger/i)) return { ids: ["PRINT"] };
      return { vague: "Where should the scene examiner focus?" };
    case "vehicle": {
      if (who.includes("martin") && !who.some(k => ["tess", "owen", "nadia"].includes(k))) return { redirect: "Martin's ute is his own, parked at his house, so it needs no duty boss. The team puts it on the whiteboard as a job at the next morning briefing." };
      const ids = []; if (has(/hatchback|red car/i)) ids.push("TCAR"); if (has(/sedan|silver/i)) ids.push("OCAR"); if (has(/\bute\b|white/i) && who.includes("nadia")) ids.push("NCAR");
      if (!ids.length && has(/\bute\b|white/i) && !who.length) return { vague: "Whose ute do you mean?" };
      if (ids.length) return { ids: [...new Set(ids)] };
      return one({ tess: "TCAR", owen: "OCAR", nadia: "NCAR", martin: null, jordy: null, callum: null, hine: null, priya: null }, "Which vehicle? Say whose it is.", "");
    }
    case "search": if (who.includes("martin") && !who.some(k => ["tess", "owen", "nadia", "callum"].includes(k))) return { redirect: "Martin's house is on the estate and inside your scene, so no warrant is needed. Walk it from the scene." };
      return one({ tess: "THOME", callum: "THOME", owen: "OHOME", nadia: "NHOME", jordy: null, hine: null, priya: null, martin: null }, "Whose address do you want to search?", "");
    case "finance":
      { const ids = [];
        if (has(/client|customer|couple|receipt|invoice|who (they|the clients|people) paid|payee|where (the |did the )?(deposits|money) (go|went)|paid (to|into)|account 06|0347712/i)) ids.push("CLIENTS");
        if (has(/estate|events|deposit|bank|books|money|financ|transaction|booking|statement|trading/i) && !(ids.length && !has(/statement|estate'?s (bank|account)|bookings? (list|system)|financial records/i)) || who.includes("tess") || who.includes("martin")) ids.push("MONEY");
        if (ids.length) return { ids }; }
      if (who.length) return { nil: "Nothing in their records stands out." };
      return { vague: "Whose financial records, and what are you looking for?" };
    case "knock":
      if (has(/town|ashby/i) && !has(/valley|road|gate|neighbou?r|opposite|across|near/i)) return { nil: "The team knocked on doors in town. Nobody saw anything useful." };
      return { ids: ["DOORKNOCK"] };
    case "check": {
      const nums = (txt.match(/(?:\+44 ?7700 ?900 ?\d{3}|\+?\b0?(?:2\d|6|800) ?\d{3} ?\d{4}\b)/g) || []).map(n => { const d = n.replace(/\s/g, ""); const k = Object.keys(SUBS_BOOK).find(x => x.replace(/\s/g, "") === d); return k || n.trim(); });
      if (nums.length) return { ids: ["SUBS"], nums: [...new Set(nums)] };
      const ids = [];
      if (who.includes("grant") || has(/flight|airline|airport|hotel|travel/i)) ids.push("GTRAVEL");
      if (has(/companies office|company|ashby events|director|registered|shareholder|\bltd\b/i)) ids.push("COMPANY");
      if (has(/spotlight|hunt|shoot|shooting|pest|possum|rabbit|permit|dog ?box|light ?bar|4wd|four[- ]wheel|hilux|boundary/i)) ids.push("HUNT");
      if (STAFF_ASK.test(txt)) ids.push("STAFF");
      if (ids.length) return { ids };
    }
      if (has(/licen|driv|disqual|nzta|rego|regist|vehicle/i) || who.some(k => ["tess", "owen", "nadia", "jordy"].includes(k))) return { ids: ["LICENCE"] };
      if (who.length) return { nil: "Nothing of note on record." };
      return { vague: "Who or what do you want checked?" };
  }
  return null;
}
async function matchRequest(type, txt) {
  const r = localMatch(type.id, txt);
  if (r && !r.vague && !(r.nil !== undefined && !r.nil && type.ap)) return r;
  if (!sample) return r || { nil: "" };
  try {
    const opts = type.c.map(id => id + ": " + RDESC[id]).join("\n");
    const out = await sample.json(`A detective in an investigation game typed a request. Decide what it asks for. Reply with JSON only.

REQUEST TYPE: ${type.n}
REQUEST: ${txt}

WHAT THE TEAM COULD GET FOR THIS TYPE
${opts}

Rules: pick an id only if the request clearly asks for it or plainly covers it (a request for cameras "on the road to town" covers the service station). "vague" is true if it doesn't say who, what or where clearly enough to act on. If it is clear but asks for something none of these cover, return no ids and vague false.
Return only: {"ids":[ids],"vague":true|false}`, { modelTier: "default", cache: false });
    const ids = (Array.isArray(out && out.ids) ? out.ids : []).filter(id => type.c.includes(id));
    if (ids.length) return { ids };
    if (out && out.vague) return r && r.vague ? r : { vague: "The team needs more to go on. Who, what or where?" };
    return r && r.nil !== undefined ? r : { nil: "" };
  } catch (e) { return r || { nil: "" }; }
}
function viewEnq(v) {
  v.append(el("h2", null, "Requests"));
  v.append(el("p", "muted", left() + " of " + total() + " team hours left. Ask for anything you think will help, in your own words. A request that turns up nothing still costs the hours. Phone records, vehicle exams and searches need the duty boss, who wants grounds." + (S.pace === "real" ? " Results come back in real time, so plan around the wait." : "")));
  const b = el("button", "btn", "Make a request"); b.onclick = () => newRequest(); v.append(el("div", "row")); v.lastChild.append(b);
  const mine = S.orders.filter(o => o.id !== "PM");
  v.append(el("h3", null, "Your requests"));
  const pm = S.orders.find(o => o.id === "PM");
  if (pm) { const c = el("div", "card"); c.append(el("h3", null, "Post-mortem")); c.append(el("div", "meta", "Booked when you opened the enquiry.")); const r = el("div", "row"); r.append(el("span", pm.status === "landed" ? "tag ok" : "tag", pm.status === "landed" ? "Back " + fmt(pm.landedAt) : "Due " + fmt(pm.due))); c.append(r); v.append(c); }
  if (!mine.length) v.append(el("p", "muted", "Nothing asked for yet."));
  for (const o of [...mine].reverse()) {
    const c = el("div", "card"); const h = el("h3", null, o.n); if (o.ap) h.append(el("span", "tag", "duty boss")); c.append(h);
    if (o.ask) c.append(el("div", "meta", "You asked: \u201c" + (o.ask.length > 120 ? o.ask.slice(0, 117) + "..." : o.ask) + "\u201d"));
    c.append(el("div", "meta", (o.h ? o.h + " team hour" + (o.h > 1 ? "s" : "") : "No hours") + (o.status === "refused" ? " (not spent)" : "")));
    const r = el("div", "row");
    if (o.status === "running") r.append(el("span", "tag", "Due " + fmt(o.due)));
    else if (o.status === "asking") r.append(el("span", "tag", "With the duty boss"));
    else if (o.status === "landed") r.append(el("span", o.nil ? "tag" : "tag ok", (o.nil ? "Nothing useful, " : CARS[o.id] ? "In the vehicle bay since " : HOMES[o.id] ? "Warrant ready since " : "Back ") + fmt(o.landedAt)));
    else if (o.status === "refused") r.append(el("span", "tag bad", "Refused"));
    c.append(r); v.append(c);
  }
  const sp = S.notes.filter(n => n.h); if (sp.length) { v.append(el("h3", null, "Other hours spent")); const ul = el("ul", "list"); for (const n of sp) ul.append(el("li", null, n.why + ": " + n.h + " h")); v.append(ul); }
}
function newRequest() {
  let type = null;
  sheet(box => {
    box.append(el("h2", null, "Make a request"));
    box.append(el("p", "muted", "What kind of request?"));
    const chips = el("div", "chips"); box.append(chips);
    const form = el("div"); box.append(form);
    for (const t of RTYPES) {
      const ch = el("button", "chip", t.n); ch.type = "button";
      ch.onclick = () => { type = t; for (const x of chips.children) x.setAttribute("aria-pressed", x === ch); fill(); };
      chips.append(ch);
    }
    function fill() {
      form.replaceChildren();
      form.append(el("p", "muted", type.ap ? "This needs the duty boss. If approved, it costs about " + type.h + " team hours." : type.h ? "Usually about " + type.h + " team hours. A request that finds nothing still costs them." : "Free and quick."));
      const ta = el("textarea"); ta.rows = 3; ta.placeholder = type.ph; ta.setAttribute("aria-label", "Your request"); ta.style.width = "100%"; form.append(ta);
      const pick = new Set();
      const ph = { auth: "", pin: "" };
      if (type.id === "download") {
        form.append(el("p", "muted", "For someone's own phone, ask them in an interview whether you can look at it first. To take it away, they have to agree or you need a search warrant."));
        form.append(el("p", null, "For Martin's phone: how will you examine it?"));
        { const po = phoneOrder(); if (po && po.auth === "power") form.append(el("p", "muted", "You've already looked through it with no consent or warrant. Choose consent or a warrant and the team will re-examine it lawfully (about 2 team hours).")); }
        const ac = el("div", "chips"); const ad = el("p", "muted"); const gr = el("div"); form.append(ac, ad, gr);
        // seizing someone's own phone (after they've let you look) needs a search warrant: grounds for the duty boss
        if ((S.intel || []).some(i => i.id === "TNOW") && S.P.tess.played.includes("T_PHONE_TAKE_YES")) form.append(el("p", null, "Tess agreed in interview to you taking her phone, so it can go to the forensics unit without a warrant."));
        else if ((S.intel || []).some(i => i.id === "TNOW")) {
          const g2 = el("div"); g2.append(el("p", null, "To seize Tess's phone and restore her cloud backup without her agreement, you need a search warrant. Your grounds: tick what you hold that justifies it."));
          const items = boardItems().filter(i => !i.taint); if (!items.length) g2.append(el("p", null, "Your board is empty, so there's nothing to cite yet."));
          for (const it of items) { const l = el("label", "chk"); const i = el("input"); i.type = "checkbox"; i.dataset.g2 = it.code; i.onchange = () => i.checked ? pick.add(it.code) : pick.delete(it.code); l.append(i, document.createTextNode(it.n)); g2.append(l); }
          form.append(g2);
        }
        const DESC = { consent: "Someone from your team drives to the city and asks Leigh to sign a consent form. About 1 extra team hour.", warrant: "Put your grounds to the duty boss, who wants something that says this death is suspicious. About 1 extra team hour if approved.", power: "You hold the phone from the scene, but looking through it is a separate search. With no consent or warrant it's quick and free, but the defence will call it unlawful and the judge decides whether to keep it out. You can still get consent or a warrant later and re-examine it." };
        for (const k of Object.keys(AUTH)) { const b = el("button", "chip", AUTH[k]); b.type = "button"; b.dataset.auth = k; b.onclick = () => { ph.auth = k; for (const x of ac.children) x.setAttribute("aria-pressed", String(x === b)); ad.textContent = DESC[k]; paintGr(); }; ac.append(b); }
        const paintGr = () => { gr.replaceChildren(); pick.clear(); for (const x of form.querySelectorAll("input[data-g2]")) if (x.checked) pick.add(x.dataset.g2); if (ph.auth !== "warrant") return; const items = boardItems().filter(i => !i.taint); gr.append(el("p", "muted", "Your grounds: tick what you hold that justifies this.")); if (!items.length) gr.append(el("p", null, "Your board is empty, so there's nothing to cite yet.")); for (const it of items) { const l = el("label", "chk"); const i = el("input"); i.type = "checkbox"; i.onchange = () => i.checked ? pick.add(it.code) : pick.delete(it.code); l.append(i, document.createTextNode(it.n)); gr.append(l); } };
        const pl = el("label", "field"); pl.append(el("span", null, "PIN, if you know it"));
        const pi = el("input"); pi.type = "text"; pi.inputMode = "numeric"; pi.maxLength = 8; pi.placeholder = "6 digits"; pi.id = "pinIn"; pi.autocomplete = "off"; pi.oninput = () => { ph.pin = pi.value; }; pl.append(pi); form.append(pl);
        form.append(el("p", "muted", "Without the right PIN the lab has to break into the phone, which takes days."));
      }
      if (type.ap) {
        const items = boardItems().filter(i => !i.taint);
        form.append(el("p", "muted", "Your grounds: tick what you hold that justifies this."));
        if (!items.length) form.append(el("p", null, "Your board is empty, so there's nothing to cite yet."));
        for (const it of items) { const l = el("label", "chk"); const i = el("input"); i.type = "checkbox"; i.onchange = () => i.checked ? pick.add(it.code) : pick.delete(it.code); l.append(i, document.createTextNode(it.n)); form.append(l); }
      }
      const note = el("p", "sysline"); note.hidden = true; form.append(note);
      const r = el("div", "row"); const go = el("button", "btn", type.ap ? "Send to the duty boss" : "Send request"); const no = el("button", "btn2", "Cancel"); no.onclick = closeSheet; r.append(go, no); form.append(r);
      go.onclick = async () => {
        const txt = ta.value.trim(); if (txt.length < 4) { note.hidden = false; note.textContent = "Say what you want and why."; return; }
        go.disabled = true; go.textContent = "Checking...";
        const m = await matchRequest(type, txt);
        go.disabled = false; go.textContent = type.ap ? "Send to the duty boss" : "Send request";
        if (m.vague || m.redirect) { note.hidden = false; note.textContent = "Your team: " + (m.vague || m.redirect); return; }
        if ((m.ids || []).includes("JPHONE") && !S.P.jordy.hist.some(h => h.t === "a" && h.k === "J_PHONE_YES")) { note.hidden = false; note.textContent = "Your team: Jordy's phone is his own. While he's a witness, you can ask him in an interview whether he'll let you download it."; return; }
        if ((m.ids || []).includes("MPHONE") && !ph.auth) { note.hidden = false; note.textContent = "Choose how you'll examine the phone."; return; }
        closeSheet(); submitRequest(type, txt, m, [...pick], ph);
      };
      ta.focus();
    }
  });
}
function submitRequest(type, txt, m, cited, ph) {
  const ids = m.ids || [], fresh = [];
  for (const id of ids) {
    { const po = phoneOrder();
      if (id === "MPHONE" && po && po.auth === "power" && ph && ph.auth && ph.auth !== "power") {
        if (S.orders.some(o => o.id === "MPHONE_RE" && o.status !== "refused")) { toast("Your team is already putting the phone right."); continue; }
        fresh.push({ id: "MPHONE_RE", n: "Re-examination of Martin's phone", h: 2, d: 4, ask: txt, type: type.id, auth: ph.auth, ap: ph.auth === "warrant" ? "warrant" : undefined });
        continue;
      } }
    if (id === "SUBS") { S.subs = [...new Set([...(S.subs || []), ...(m.nums || [])])];
      if (S.orders.some(o => o.id === "SUBS")) { save(); renderAll(); alert_("Subscriber check back: " + (m.nums || []).map(n => n + " " + (SUBS_BOOK[n] || "No New Zealand phone company has that number in use.")).join(" "), { doc: "SUBS" }); continue; } }
    if (S.pinned.includes(id) && !S.orders.some(o => o.id === id)) { toast("That's already on the board from your own work."); continue; }
    if (S.orders.some(o => o.id === id && o.status !== "refused")) { toast("Your team already has " + C.ENQ.find(e => e.id === id).n.toLowerCase() + " in hand."); continue; }
    const e = { ...C.ENQ.find(e => e.id === id), ask: txt, type: type.id };
    if (id === "TDUMP" && m.win) e.win = m.win;
    if (id === "TDL" && S.P.tess.played.includes("T_PHONE_TAKE_YES")) { delete e.ap; e.auth = "consent"; toast("Tess agreed to you taking her phone, so no warrant is needed."); }
    if (id === "MPHONE" && ph && ph.auth) {
      e.auth = ph.auth; if (ph.auth !== "power") e.h += 1; if (ph.auth === "warrant") e.ap = "warrant";
      const pin = String(ph.pin || "").replace(/\D/g, "");
      if (pin === PHONE_PIN) { e.pinOk = 1; e.d = e.dPin; } else if (pin) e.pinBad = 1;
    }
    fresh.push(e);
  }
  if (!ids.length) fresh.push({ id: "NIL" + Date.now().toString(36), n: type.n, h: type.h, d: type.d, ap: type.ap, ask: txt, type: type.id, nil: true, nilMsg: m.nil || "The team looked into it. Nothing useful came back." });
  const need = fresh.filter(e => !e.ap).reduce((a, e) => a + e.h, 0);
  if (need > left()) { toast("Not enough team hours left for that."); return; }
  for (const e of fresh) order(e, cited);
}
function itemName(code) { const it = boardItems().find(i => i.code === code); return it ? it.n : (C.STATE[code] || C.DOCS[code] || { n: code }).n; }
function clashSheet() {
  sheet(box => {
    box.append(el("h2", null, "Doesn't add up"));
    box.append(el("p", "muted", "Pick two things on your board that can't both be true."));
    const items = boardItems(), sel = [];
    for (const lab of ["First item", "Second item"]) { const l = el("label", "field"); l.append(el("span", null, lab)); const s = el("select"); s.append(Object.assign(el("option", null, "Choose"), { value: "" })); for (const it of items) { const o = el("option", null, it.n); o.value = it.code; s.append(o); } l.append(s); box.append(l); sel.push(s); }
    const ta = el("textarea"); ta.rows = 2; ta.placeholder = "Why they clash"; ta.setAttribute("aria-label", "Why they clash"); ta.style.width = "100%"; box.append(ta);
    const note = el("p", "sysline"); note.hidden = true; box.append(note);
    const r = el("div", "row"); const go = el("button", "btn", "Save link"); const no = el("button", "btn2", "Cancel"); no.onclick = closeSheet; r.append(go, no); box.append(r);
    go.onclick = () => { const x = sel[0].value, y = sel[1].value;
      if (!x || !y || x === y) { note.hidden = false; note.textContent = "Pick two different items."; return; }
      if (S.clashes.some(c => (c.a === x && c.b === y) || (c.a === y && c.b === x))) { note.hidden = false; note.textContent = "You've already linked those two."; return; }
      S.clashes.push({ a: x, b: y, why: ta.value.trim().slice(0, 200), at: now() }); save(); closeSheet(); renderAll(); };
  });
}
function realClash(x, y) { return (C.CLASHES || []).find(c => (c.a.includes(x) && c.b.includes(y)) || (c.a.includes(y) && c.b.includes(x))); }
function defenceNotes() {
  const out = [];
  for (const k of PEOPLE_ORDER) {
    const c = C.PEOPLE[k], P = S.P[k], pre = (c.ids && c.ids.pretext) || [];
    const tn = P.hist.filter(h => h.t === "a" && h.taint && !pre.includes(h.k));
    if (tn.length) { const kinds = [...new Set(tn.map(h => h.taint))]; out.push(c.short + ": " + tn.length + " answer" + (tn.length > 1 ? "s" : "") + " the defence will challenge (" + kinds.join("; ") + ")."); }
    if (P.hist.some(h => h.t === "a" && pre.includes(h.k))) out.push(c.short + ": questioned about Martin while arrested only for driving, with no caution for his death. Expect those answers to be kept out.");
  }
  const po = phoneOrder();
  if (po && po.status !== "asking" && po.status !== "refused") { if (po.auth === "power") out.push("Martin's phone was searched with no consent or warrant. Expect a challenge to everything from the download."); else if (po.reAuth) out.push("Martin's phone was first looked through with no consent or warrant. It was re-examined lawfully, but the first look still has to be disclosed."); }
  { const pr = (S.tphone || {}).pwReset; if (pr && !pr.lawful) out.push("Tess's cloud account password was reset with no warrant or power to do it. Expect a challenge to anything taken from her account."); }
  if (contam()) out.push("The scene wasn't shut down straight away. Expect questions about who walked through it.");
  { const st = {}, att = S.file.att || {}, clean = cleanCodes(); for (const p of C.PARTS) st[p.id] = partStatus(p, new Set((att[p.id] || []).filter(c => clean.has(c))));
    for (const id of openHerrings(st)) { const p = C.PARTS.find(x => x.id === id); out.push("They'll point at " + (p.rn ? p.rn.replace(/^The /, "the ") : C.PEOPLE[id].short) + ": " + p.fail.replace(/ (Where was (she|he)|Who, and could they have got in)\?$/, "") + " Nothing in your file rules that out."); } }
  if (S.media && S.media.fan) out.push("The way he died (the fan and the alarm) was in your media release, so knowing it proves nothing about who did it.");
  out.push("Everything you gathered goes to the defence, including the Crime Stoppers tips, the call-backs and anything that pointed at someone else.");
  return out;
}
function sheet(fill) { const h = $("sheetHost"); h.replaceChildren(); const s = el("div", "sheet"); const b = el("div"); b.setAttribute("role", "dialog"); b.setAttribute("aria-modal", "true"); s.append(b); s.onclick = e => { if (e.target === s) closeSheet(); }; fill(b); h.append(s); holdScroll(s, b); holdBack("sheet"); }
// On a phone, a drag that reaches the top or bottom of a sheet must not carry on to the page behind it:
// in an app's built-in browser that drag can pull the whole browser down and close the game.
function holdScroll(s, b) {
  let y0 = 0;
  s.addEventListener("touchstart", e => { y0 = e.touches[0].clientY; }, { passive: true });
  s.addEventListener("touchmove", e => {
    const dy = e.touches[0].clientY - y0, inBox = b.contains(e.target);
    if (!inBox) { e.preventDefault(); return; }
    // let anything inside that scrolls on its own (a message list) scroll first
    for (let n = e.target; n && n !== b; n = n.parentElement) { if (n.scrollHeight > n.clientHeight + 1 && /auto|scroll/.test(getComputedStyle(n).overflowY)) { if ((dy > 0 && n.scrollTop > 0) || (dy < 0 && n.scrollTop + n.clientHeight < n.scrollHeight - 1)) return; } }
    if ((dy > 0 && b.scrollTop <= 0) || (dy < 0 && b.scrollTop + b.clientHeight >= b.scrollHeight - 1)) e.preventDefault();
  }, { passive: false });
}
function closeSheet() { $("sheetHost").replaceChildren(); if (ambiRecon) ambi(""); if (SV.back) svFlyBack(); if (backHeld.sheet) { backHeld.sheet = false; try { history.back(); } catch (e) {} } }
/* Back (a swipe from the edge, or the browser's back) closes what's open in the game instead of leaving
   the page: an open sheet such as her phone first, then a warning in an interview. In an app's built-in
   browser, back with nothing to go back to closes the whole browser. */
const backHeld = { sheet: false, iv: false, spare: false };
// an entry left over from an interview that ended is reused by the next sheet, so no stray back is needed
function holdBack(kind) { if (backHeld[kind]) return; try { if (backHeld.spare) { backHeld.spare = false; history.replaceState({ enquiry: kind }, ""); } else history.pushState({ enquiry: kind }, ""); backHeld[kind] = true; } catch (e) {} }
window.addEventListener("popstate", () => {
  if (backHeld.spare && !backHeld.sheet && !backHeld.iv) { backHeld.spare = false; return; }
  if (backHeld.sheet) { backHeld.sheet = false; $("sheetHost").replaceChildren(); return; }
  if (backHeld.iv) { backHeld.iv = false; if (cur) { holdBack("iv"); toast("To leave the interview, use End interview."); } }
});
function personAvail(k) {
  const P = S.P[k], c = C.PEOPLE[k];
  // someone stays off the list until you find them, but once found (or already interviewed) they stay on it
  if (LATER[k] && !LATER[k].ok() && !(S.known || []).includes(k) && !P.sessions) return { ok: false, unknown: true, why: "Not known yet." };
  if (P.unavail > now()) return { ok: false, why: "Not available until " + fmt(P.unavail) + "." };
  if (S.closedAcc && k !== "jordy") return { ok: false, why: "You've treated this as an accident, so there's no reason to see " + c.short + " yet." };
  return { ok: true };
}
function freeChat(k) { return C.PEOPLE[k].free && !S.P[k].freeUsed && now() < 1440 + 420; }
function viewPeople(v) {
  v.append(el("h2", null, "People"));
  v.append(el("p", "muted", "A formal interview costs 1 team hour. A short first account from a staff member is free until 07:00 on Day 2."));
  let hidden = 0;
  for (const k of PEOPLE_ORDER) {
    const c = C.PEOPLE[k], P = S.P[k], a = personAvail(k);
    if (a.unknown) { hidden++; continue; }
    const card = el("div", "card"); const h = el("h3", null, c.n); h.append(el("span", "tag", statusOf(k))); card.append(h);
    card.append(el("div", "meta", c.role + (P.sessions ? " · seen " + P.sessions + " time" + (P.sessions > 1 ? "s" : "") : "")));
    const r = el("div", "row");
    if (!a.ok) r.append(el("span", "muted", a.why));
    else {
      const free = freeChat(k);
      const b = el("button", "btn", free ? "Talk now (free)" : "Interview (1 h)"); b.disabled = !free && left() < 1; b.onclick = () => startIV(k, ""); r.append(b);
      if (S.P[k] && S.P[k].hist.some(h => h.t === "q")) { const tb = el("button", "btn3", "Transcripts"); tb.onclick = () => showTranscript(k, 0); r.append(tb); }
      if (c.driving && S.pinned.includes("LICENCE")) {
        const d1 = el("button", "btn2", "Arrest for driving while disqualified (1 h)"); d1.disabled = left() < 1; d1.onclick = () => startIV(k, "pretext"); r.append(d1);
        const d2 = el("button", "btn2", "Arrest and fully inform (1 h)"); d2.disabled = left() < 1; d2.onclick = () => startIV(k, "arrest"); r.append(d2);
      }
    }
    card.append(r);
    if (statusOf(k) !== "Suspect") { const mr = el("div", "row"); S.poiMarks = S.poiMarks || []; const marked = S.poiMarks.includes(k); const mb = el("button", "btn3", marked ? "Back to witness" : "Mark as person of interest"); mb.onclick = () => { const i = S.poiMarks.indexOf(k); i < 0 ? S.poiMarks.push(k) : S.poiMarks.splice(i, 1); save(); renderAll(); }; mr.append(mb); card.append(mr); }
    if (c.driving && S.pinned.includes("LICENCE")) card.append(el("p", "muted", c.short + " is " + c.driving + ". Driving-only means you can't question about Martin without a caution for his death. Fully informing means a caution for both from the start."));
    v.append(card);
  }
  if (hidden) v.append(el("p", "muted", "Other people may come to light as your enquiry goes on."));
}
const DAYIDX = { Thu: -2, Fri: -1, Sat: 0, Sun: 1, Mon: 2 };
function tlKey(t) { const m = /^(\w{3}) (\d\d):(\d\d)/.exec(t); return m ? (DAYIDX[m[1]] || 0) * 1440 + (+m[2]) * 60 + (+m[3]) : 0; }
/* The timeline is the player's own: they read the evidence and put each moment where they think it goes. */
const TL_DAYS = ["Thu", "Fri", "Sat", "Sun", "Mon"];
function viewTime(v) {
  v.append(el("h2", null, "Timeline"));
  v.append(el("p", "muted", "Your own timeline. Read your evidence and add each moment you think matters, with the time and where it comes from. Nothing goes on here unless you put it here. In any document, tap a line with a time in it to add it with its source filled in."));
  S.mytl = S.mytl || [];
  const rows = S.mytl.map((e, i) => ({ ...e, i })).sort((a, b) => tlKey(a.t) - tlKey(b.t));
  if (!rows.length) v.append(el("p", null, "Nothing yet."));
  const ul = el("ul", "list tl");
  for (const e of rows) {
    const li = el("li"); li.append(el("span", "t", e.t)); const d = el("span"); d.append(document.createTextNode(e.x));
    const it = e.src && boardItems().find(b => b.code === e.src); d.append(el("div", "src", it ? it.n : e.src ? e.src : "Your own reasoning"));
    const rm = el("button", "btn3", "Remove"); rm.type = "button"; rm.onclick = () => { S.mytl.splice(e.i, 1); save(); renderAll(); }; d.append(rm);
    li.append(d); ul.append(li);
  }
  v.append(ul);
  const c = el("div", "card"); c.append(el("h3", null, "Add a moment"));
  const day = el("select"); day.setAttribute("aria-label", "Day"); for (const dd of TL_DAYS) { const o = el("option", null, dd); o.value = dd; day.append(o); } day.value = "Fri";
  const tm = el("input"); tm.type = "text"; tm.placeholder = "14:05"; tm.maxLength = 5; tm.setAttribute("aria-label", "Time, 24-hour");
  const tx = el("input"); tx.type = "text"; tx.placeholder = "What happened"; tx.maxLength = 120; tx.setAttribute("aria-label", "What happened"); tx.className = "full";
  const src = el("select", "full"); src.setAttribute("aria-label", "Where it comes from"); { const o = el("option", null, "Your own reasoning"); o.value = ""; src.append(o); }
  for (const it of boardItems()) { const o = el("option", null, it.n); o.value = it.code; src.append(o); }
  const add = el("button", "btn", "Add"); add.type = "button";
  add.onclick = () => {
    const m = /^(\d{1,2})[:.]?(\d{2})$/.exec(tm.value.trim()); if (!m || +m[1] > 23 || +m[2] > 59) return toast("Give the time as 24-hour, like 23:41.");
    if (!tx.value.trim()) return toast("Say what happened.");
    S.mytl.push({ t: day.value + " " + m[1].padStart(2, "0") + ":" + m[2], x: tx.value.trim(), src: src.value }); save(); renderAll();
  };
  const r1 = el("div", "row"); r1.append(day, tm); c.append(r1, tx, src); const r2 = el("div", "row"); r2.append(add); c.append(r2); v.append(c);
}
/* Debrief: which of the real key moments the player put on their own timeline, within 10 minutes. */
function tlCaught(t) { const k = tlKey(t); return (S.mytl || []).some(e => Math.abs(tlKey(e.t) - k) <= 10); }
/* The case file is the same for whoever you charge: the reviewer's questions only name the person you choose. */
const ACCUSABLE = ["jordy", "nadia", "owen", "tess", "leigh", "callum"];
function fileParts(f) {
  return C.PARTS.filter(p => {
    if (p.rule) return !!f && f !== p.rule;
    if (p.acc) return !!f && f !== "accident";
    return true;
  });
}
/* A red herring counts once something the player has read raises it. */
function herringRaised(id) { const h = (C.HERRINGS || {})[id]; return !!h && h.raise.some(c => S.seenDocs.includes(c) || S.pinned.includes(c)); }
function openHerrings(st) { return Object.keys(C.HERRINGS || {}).filter(id => herringRaised(id) && !st[id].full); }
function partLabel(txt, f) { const who = f && C.PEOPLE[f] ? C.PEOPLE[f].short : "them"; return txt.replace(/\{who\}/g, who); }
function viewFile(v) {
  if (S.outcome) return viewDebrief(v);
  v.append(el("h2", null, "Case file"));
  const pend = S.reviews.find(r => !r.done && r.kind === "file");
  const last = [...S.reviews].reverse().find(r => r.done && r.kind === "file");
  if (last) { const c = el("div", "card"); c.append(el("h3", null, (/^Sent back/i.test(last.verdict || "") ? "DS Rowe: " : "Crown prosecutor: ") + last.verdict)); for (const l of last.lines) c.append(el("p", null, "\u201c" + l + "\u201d")); v.append(c); }
  if (pend) { v.append(el("div", "sysline", "DS Rowe has your file. Answer due by about " + fmt(pend.at) + ".")); }
  const fc0 = el("div", "card"); fc0.append(el("h3", null, "Your finding"));
  fc0.append(el("p", "muted", "Who are you putting forward for Martin's death? The file then shows what DS Rowe and the prosecutor will want about them, and who else you need to rule out."));
  const sel = el("select", "full");
  const opts = [["", "Choose"]];
  for (const k of ACCUSABLE) if (!personAvail(k).unknown) opts.push([k, C.PEOPLE[k].n + " caused his death"]);
  opts.push(["accident", "It was an accident"]);
  for (const [val, lab] of opts) { const o = el("option", null, lab); o.value = val; sel.append(o); }
  sel.value = S.file.finding; sel.onchange = () => { S.file.finding = sel.value; save(); renderAll(); }; sel.disabled = !!pend; sel.setAttribute("aria-label", "Your finding");
  fc0.append(sel); v.append(fc0);
  const f = S.file.finding;
  S.file.rule = S.file.rule || [];
  if (!f) { v.append(el("p", "muted", "Work the case first. Once you choose a finding, the file shows the points any homicide file has to prove. It won't tell you where to look.")); }
  else if (f === "accident") v.append(el("p", "muted", "DS Rowe will test an accident finding against everything you've found. Say why in your summary."));
  else v.append(el("p", "muted", "For each point, tap the evidence that proves it. DS Rowe and the prosecutor only credit what you attach, and wants two independent sources for each point."));
  const items = boardItems();
  const card = p => {
    const c = el("div", "card"); c.append(el("h3", null, partLabel(p.n, f))); c.append(el("div", "meta", partLabel(p.q, f) + (p.opt ? " " + p.opt : "")));
    const ch = el("div", "chips"); const att = S.file.att[p.id] || (S.file.att[p.id] = []);
    if (!items.length) ch.append(el("span", "muted", "Nothing on your board yet."));
    for (const it of items) { const b = chipFor(it); b.setAttribute("aria-pressed", att.includes(it.code)); b.disabled = !!pend; b.onclick = () => { const i = att.indexOf(it.code); i < 0 ? att.push(it.code) : att.splice(i, 1); save(); b.setAttribute("aria-pressed", att.includes(it.code)); }; ch.append(b); }
    c.append(ch); return c;
  };
  const parts = f && f !== "accident" ? fileParts(f) : [];
  for (const p of parts.filter(p => !p.rule)) v.append(card(p));
  const rules = parts.filter(p => p.rule && (p.rn ? herringRaised(p.rule) : !personAvail(p.rule).unknown));
  if (rules.length) {
    const rc = el("div", "card"); rc.append(el("h3", null, "Anyone else you've ruled out"));
    rc.append(el("div", "meta", "Who else could have done it? Add each person you've ruled out, then attach why."));
    const ch = el("div", "chips");
    for (const p of rules) { const b = el("button", "chip", p.rn || C.PEOPLE[p.rule].n); b.type = "button"; b.disabled = !!pend; b.setAttribute("aria-pressed", S.file.rule.includes(p.rule));
      b.onclick = () => { const i = S.file.rule.indexOf(p.rule); if (i < 0) S.file.rule.push(p.rule); else { S.file.rule.splice(i, 1); delete S.file.att[p.id]; } save(); renderAll(); }; ch.append(b); }
    rc.append(ch); v.append(rc);
    for (const p of rules) if (S.file.rule.includes(p.rule)) v.append(card(p));
  }
  const fc = el("div", "card"); fc.append(el("h3", null, "Weak points and summary"));
  fc.append(el("p", "muted", "Weak points: what the file can't prove and why it still holds."));
  const wk = el("textarea"); wk.value = S.file.weak; wk.oninput = () => { S.file.weak = wk.value; save(); }; wk.disabled = !!pend; wk.setAttribute("aria-label", "Weak points"); fc.append(wk);
  fc.append(el("p", "muted", "What happened, in your words (optional)."));
  const sm = el("textarea"); sm.value = S.file.summary; sm.oninput = () => { S.file.summary = sm.value; save(); }; sm.disabled = !!pend; sm.setAttribute("aria-label", "Summary"); fc.append(sm);
  const r = el("div", "row"); const go = el("button", "btn", "Submit to DS Rowe"); go.disabled = !!pend || !f; go.onclick = submitFile; r.append(go); fc.append(r);
  v.append(fc);
}
function viewDebrief(v) {
  const o = S.outcome;
  v.append(el("h2", null, S.me ? "Result for " + meName() : "Result"));
  { const er = el("div", "row"); if (o.kind !== "nocharge") { if (!S.arrest) { const ab = el("button", "btn", "Arrest Tess Haddon"); ab.onclick = arrestSheet; er.append(ab); } const cb = el("button", S.chargeSeen || !S.arrest ? "btn2" : "btn", S.chargeSeen ? "The charge" : "Charge Tess Haddon"); cb.onclick = chargeSheet; er.append(cb); }
    const eb = el("button", "btn2", "Months later"); eb.onclick = epilogueSheet; const rb = el("button", "btn2", "Watch what really happened"); rb.onclick = openReplay; er.append(eb, rb); v.append(er); }
  const c = el("div", "card");
  c.append(el("div", "grade", o.kind === "strong" ? "Murder: strong file" : o.kind === "workable" ? "Manslaughter: workable file" : "No charge"));
  const eff = used();
  const craft = S.craft;
  const f = el("ul", "list");
  f.append(el("li", null, "Proof: " + (o.kind === "strong" ? "top" : o.kind === "workable" ? "middle" : "low") + (o.first ? ", accepted first time" : "")));
  f.append(el("li", null, "Efficiency: " + eff + " of " + total() + " team hours" + (o.kind === "strong" && eff <= 36 ? " (top band)" : "")));
  f.append(el("li", null, "Interview craft: " + (craft > 0 ? "+" : "") + craft + (craft >= 25 ? " (excellent)" : craft >= 10 ? " (good)" : craft >= 0 ? " (fair)" : " (needs work)")));
  { let sd = 0, pr = 0; for (const k of PEOPLE_ORDER) { const said = saidSet(k), probed = new Set(S.P[k].probed || []); for (const pid in (PT[k] || {})) if (stated(k, pid, said)) { sd++; if (probed.has(pid)) pr++; } }
    if (sd) f.append(el("li", null, "Statements you followed up: " + pr + " of " + sd + (pr / sd >= .7 ? ". You tested what people told you." : ". Asking how someone knows a time, or who else was there, is where accounts firm up or fall apart."))); }
  { const th = S.think || {}, asked = [0, 1].filter(i => (th[i] || []).length); if (asked.length) { const right = asked.filter(i => REASON[i].o[th[i][0]] && REASON[i].o[th[i][0]][1]).length; f.append(el("li", null, right === asked.length ? "When you thought it through at the scene, you read " + (asked.length === 2 ? "both the injury and where he lay" : asked[0] === 0 ? "the injury" : "where he lay") + " the right way." : right ? "When you thought it through at the scene, you got one of the two calls right. The other is worth another look next time." : "When you thought it through at the scene, your first calls on the injury and where he lay didn't fit what the body showed.")); } }
  f.append(el("li", null, S.scene.head ? "You looked closely at his head at the scene" + (photoOf("head") ? " and photographed the injury" : "") + ", where the forehead injury was the first sign this wasn't an accident." : "You didn't look closely at his head at the scene. The forehead injury was the first sign this wasn't an accident."));
  f.append(el("li", null, S.scene.locked ? "You shut the scene down before anyone else walked through, so the boot print in the lees survived for the forensic team." : S.pinned.includes("PRINTPHOTO") ? "The scene wasn't shut down, so the boot print was trampled. Your own photo of it was all the forensic team had to match." : "The scene wasn't shut down, so the boot print in the lees was trampled before anyone could match it."));
  if (S.pinned.includes("GLASS")) f.append(el("li", null, "You had the wine tested and ruled out poison."));
  { const cc2 = cleanCodes(); if (cc2.has("PCODES")) f.append(el("li", null, "You checked with the panel installer who holds a manager code, rather than relying on a staff member's word.")); else if (cc2.has("NCODES") || cc2.has("CB_NADIA")) f.append(el("li", null, "You relied on Nadia's word for who holds the manager code. The panel installer's records would have confirmed it, and closed off the old technician code.")); }
  { const xs = S.clashes || [], real = xs.filter(x => realClash(x.a, x.b)), seen = new Set(real.map(x => realClash(x.a, x.b)));
    const have = new Set(boardItems().map(i => i.code)), missed = (C.CLASHES || []).filter(c => !seen.has(c) && c.a.some(x => have.has(x)) && c.b.some(x => have.has(x)));
    if (real.length) f.append(el("li", null, "Contradictions you spotted: " + [...seen].map(c => c.n).join(" ")));
    if (xs.length > real.length) { const nr = xs.length - real.length; f.append(el("li", null, nr + " of your links " + (nr === 1 ? "wasn't a real contradiction" : "weren't real contradictions") + ": the two items fit together.")); }
    if (missed.length) f.append(el("li", null, "On your board but not linked: " + missed.map(c => c.n).join(" "))); }
  { const phs = S.scene.photos || [], unshot = C.SCENE.filter(it => it.pin && S.scene.seen.includes(it.id) && !photoOf(it.id));
    f.append(el("li", null, "You took " + phs.length + " photo" + (phs.length === 1 ? "" : "s") + " at the scene." + (unshot.length ? " You looked at " + unshot.map(it => it.n.toLowerCase()).join(", ") + " but didn't photograph " + (unshot.length === 1 ? "it" : "them") + ", so " + (unshot.length === 1 ? "it" : "they") + " never reached your board." : ""))); }
  { const po = phoneOrder();
    if (po && po.status !== "asking") f.append(el("li", null, "You examined Martin's phone " + (po.reAuth ? "first with no consent or warrant, then put it right and re-examined it " + (po.auth === "consent" ? "with Leigh Morgan's consent" : "under a search warrant") + ". The defence can still raise the first look, but the evidence now rests on a lawful search" : po.auth === "consent" ? "with Leigh Morgan's consent" : po.auth === "warrant" ? "under a search warrant" : "with no consent or warrant, which the defence will call an unlawful search of his texts") + ". " + (po.pinOk ? "You worked out the PIN from his office, so the download came back in hours." : "Without the PIN, the lab had to break in, which took days. The answer was in his office: his diary and the first vintage photo.")));
    else if (!(S.scene.bagged || []).includes("mphone")) f.append(el("li", null, "You didn't seize Martin's phone, so his texts from Friday night never reached your file.")); }
  { const tp = S.tphone || {};
    if ((S.intel || []).some(i => i.id === "TNOW")) {
      const how = tp.consent === "form" ? "she signed a consent form" : "you told her it was voluntary and she could withdraw her consent at any time";
      if (tp.lookedBare && tp.consent) f.append(el("li", null, "You looked through Tess's phone before " + how + ". You put it right afterwards, but the defence can still argue her consent wasn't informed for that first look."));
      else if (tp.lookedBare) f.append(el("li", null, "You looked through Tess's phone without a signed consent form, and without telling her it was voluntary and she could withdraw. The defence will argue her consent wasn't informed, and the judge may keep out what you saw on it."));
      else if (tp.consent) f.append(el("li", null, "Before you looked through Tess's phone, " + how + "."));
      if (tp.withdrawn) f.append(el("li", null, "Tess took her phone back once she was caught out over the reset. What you'd already seen still counts."));
    } }
  { const DB = { CB_HINE: "Nobody door-knocked the valley, so Hine Walker rang in herself on Sunday. Area enquiries would have found her sooner.", CB_NADIA: "Nadia only told you who holds the manager code when she rang back on Sunday. Asking who could switch off the fan would have got it in interview.", CB_OWEN: "Owen only told you about passing a car on the road when he rang on Sunday. You hadn't asked what he saw.", CB_PRIYA: "Priya only reached you when she rang on Monday. Talking to the estate's accountant early would have shown the money sooner.", CB_JORDY: "Jordy only mentioned the pegged door when he rang on Monday. Asking how he got into the room would have got it in interview." };
    for (const i of (S.intel || []).filter(i => i.kind === "call")) if (DB[i.id]) f.append(el("li", null, DB[i.id]));
    const tips = (S.intel || []).filter(i => i.kind === "tip");
    if (tips.length) f.append(el("li", null, "Crime Stoppers passed on " + tips.length + " tip" + (tips.length > 1 ? "s" : "") + "." + (tips.some(i => i.id === "CS_4") ? " The one about a red car with one headlight pulling out of the drive around midnight was the useful one. The rest were noise." : "")));
    { const tg = S.triage || {}, t4 = tg.CS_4, chased = tips.filter(i => i.id !== "CS_4" && tg[i.id] === "follow").length;
      if (tips.some(i => i.id === "CS_4") && t4) f.append(el("li", null, t4 === "noise" ? "You marked the red car tip as noise. It was the one real lead, and it fitted the service station camera." : "You marked the red car tip " + (t4 === "follow" ? "for follow-up" : "as needing checking") + ". Good call: it was the one real lead."));
      if (chased) f.append(el("li", null, "You marked " + chased + " of the other tips for follow-up. " + (chased === 1 ? "It was" : "They were") + " noise.")); } }
  { const cs = S.jobs && S.jobs.CCTV_SERVO, bs = S.jobs && S.jobs.CCTV_BARS, vm = S.jobs && S.jobs.VEH_MARTIN;
    if (cs && cs.done) f.append(el("li", null, cs.got ? "On your service station review you caught the one-headlight red hatchback going back toward the estate at 23:34 and out again at 00:15." : cs.tooMany ? "You flagged nearly every frame of the service station footage, so your log didn't single out the red hatchback going back toward the estate at 23:34." : "On your service station review you missed the one-headlight red hatchback going back toward the estate at 23:34 and out again at 00:15."));
    if (bs && bs.done) f.append(el("li", null, bs.got ? "Your bar footage review put Jordy and Nadia in town." : "Your bar footage review didn't pin down when Jordy and Nadia got to the bars."));
    if (bs && bs.done) f.append(el("li", null, (bs.flaggedAt || bs.flagged).some(x => /^Fri 23:20/.test(x)) ? "You also caught Nadia going out of camera view from 23:20 to 00:12, so the bar footage alone couldn't clear her." : "Nadia was out of camera view in the courtyard from 23:20 to 00:12, which your review didn't log."));
    if (vm && vm.done) f.append(el("li", null, vm.seized.includes("MCAR") ? "In Martin's ute you found his printout of the 14 deposits to Ashby Events Ltd." : vm.checked.includes("glovebox") ? "You looked in the glovebox of Martin's ute but didn't seize the bank printout of the 14 deposits." : "You examined Martin's ute but didn't open the glovebox, where his printout of the missing deposits was."));
    for (const l of searchDebrief()) f.append(el("li", null, l));
    for (const l of mediaDebrief()) f.append(el("li", null, l)); }
  if (S.orders.some(o => o.id === "JPHONE" && o.status !== "refused")) f.append(el("li", null, "You built enough rapport for Jordy to consent to a download of his phone while he was still a witness. It backed up his pub alibi and showed Martin's last text to him."));
  else if (S.P.jordy.hist.some(h => h.t === "a" && h.k === "J_PHONE_NO")) f.append(el("li", null, "Jordy declined when you asked for his phone. Witnesses tend to agree once you've built some rapport first."));
  if (S.arrest) f.append(el("li", null, S.arrest.adapted ? "In the last interview you showed Tess where she'd been before she'd committed to an account, so she fitted her story round it: she went back for a charger." : S.arrest.locked ? "In the last interview you locked in her account before showing her anything, so the evidence had nowhere to go." + (S.arrest.broke ? " With her account pinned, being there and the boot print, the money was what broke her." : "") : "In the last interview you never asked for her account, so it was evidence against silence."));
  c.append(f); v.append(c);
  const last = [...S.reviews].reverse().find(r => r.done && r.kind === "file");
  if (last && last.lines && last.lines.length) { const n = el("div", "card"); n.append(el("h3", null, "Notes on your file")); for (const l of last.lines) n.append(el("p", null, "\u201c" + l + "\u201d")); v.append(n); }
  if (last && last.defence && last.defence.length) { const n = el("div", "card"); n.append(el("h3", null, "Defence and disclosure")); n.append(el("p", "muted", "What the defence will see, and what they're likely to challenge.")); const ul = el("ul", "list"); for (const l of last.defence) ul.append(el("li", null, l)); n.append(ul); v.append(n); }
  { // routes to the truth the player never took (Steve, 2 Jan): only shown once the case is over
    const got = new Set([...cleanCodes(), ...S.pinned, ...S.seenDocs, ...S.orders.filter(o => o.status === "landed").map(o => o.id)]);
    const ROUTES = [["GATE", "The gate keypad log: Tess's own code opened the gate at 23:41."], ["SERVO", "The service station camera: her one-headlight hatchback going up the valley at 23:34 and back at 00:15."],
      ["TLOC", "Her cloud location history: at the winery buildings from 23:44 to 00:06."], ["ROUTER", "The estate router's Wi-Fi log: her phone, model NV-7, back on the staff Wi-Fi from 23:43 to 00:06."],
      ["IPESTATE", "Her Snapz records, then the internet company: the app opened at 23:46 on the estate's own internet."], ["TDUMP", "A tower dump on the Ridge Road mast: her phone calling Martin at 23:38, from the valley."],
      ["TPHONE", "Her phone records: on the Ridge Road mast from 23:35 to 00:12."], ["LMAT", "The lab on her floor mat: ferment lees, like the floor by tank 6."], ["LBULB", "The lab on her old headlight bulb: it had worn out, which fits the one-headlight car."],
      ["HBANK", "The bank's letter in her kitchen drawer: NZ$9,640 overdue."], ["CLIENTS", "The event clients' payments: 14 deposits paid to an \"Ashby Events\" account."], ["COMPANY", "The Companies Office: Ashby Events Ltd is hers."],
      ["PRINT", "The forensic scene exam: a women's size 7 gumboot print in the lees."], ["MPHONE", "Martin's phone: his texts from Friday night."], ["WCAR", "Wade Corrigan, out shooting on the boundary: a one-headlight car round the back at 23:45."]];
    const miss = ROUTES.filter(([c]) => !got.has(c));
    const lost = [worldDid("tsoc_gone") && "Tess deleted her Snapz and Loopr accounts at 14:02 on Sunday. A request for her accounts before then would have preserved them.", worldDid("wine_gone") && "Owen sold the Reserve at the rugby club on Sunday evening, before his car was searched."].filter(Boolean);
    if (miss.length || lost.length) { const n = el("div", "card"); n.append(el("h3", null, "Routes you never took"), el("p", "muted", miss.length ? miss.length + " of " + ROUTES.length + " ways into the case went untouched." : "You found every main route."));
      const ul0 = el("ul", "list"); for (const [, x] of miss) ul0.append(el("li", null, x)); for (const x of lost) ul0.append(el("li", null, x)); n.append(ul0); v.append(n); } }
  v.append(el("h3", null, "What really happened"));
  const have = cleanCodes(); for (const l of S.logged) if (l.code) have.add(l.code);
  const ul = el("ul", "list tl");
  let caught = 0; const timed = C.TRUTH.filter(([t]) => /^\w{3} \d\d:\d\d/.test(t));
  for (const [t, x, codes] of C.TRUTH) { const li = el("li"); li.append(el("span", "t", t)); const d = el("span", null, x); const got = codes.some(c => have.has(c)); d.append(el("span", "tag " + (got ? "ok" : "bad"), got ? "found" : "missed")); if (/^\w{3} \d\d:\d\d/.test(t) && tlCaught(t)) { caught++; d.append(el("span", "tag ok", "on your timeline")); } li.append(d); ul.append(li); }
  v.append(el("p", "muted", "Your own timeline had " + caught + " of the " + timed.length + " key moments within 10 minutes."));
  v.append(ul);
  const r = el("div", "row"); const b = el("button", "btn2", "Play again from the start"); b.onclick = restart; r.append(b); v.append(r);
}

/* ---------- menu ---------- */
function openMenu() {
  sheet(box => {
    box.append(el("h2", null, "More"));
    box.append(el("p", "muted", "Team hours used: " + used() + " of " + total() + ". Interview craft so far: " + S.craft + "."));
    const al = el("button", "btn2", "Alerts"); al.onclick = () => { closeSheet(); openAlerts(); };
    if (S.pace === "real" && S.phase !== "intro") { const qp = el("button", "btn3", "Switch to quick play"); qp.onclick = () => { S.pace = "quick"; save(); closeSheet(); renderAll(); toast("Quick play: you can now skip ahead to the next result. This can't be switched back."); }; box.append(el("div", "row")); box.lastChild.append(qp); }
    const rs = el("button", "btn2", "Start the case again"); rs.onclick = () => { if (rs.dataset.sure) { closeSheet(); restart(); } else { rs.dataset.sure = 1; rs.textContent = "Tap again to wipe this case and start over"; } };
    const cl = el("button", "btn", "Close"); cl.onclick = closeSheet;
    { const g = el("details", "glossary"); g.append(el("summary", null, "Police terms"), glossList(GLOSS)); box.append(g); }
    const rl = el("label", "row"); rl.append(el("span", null, "Interview rules: ")); const sel = el("select"); for (const [v, n] of Object.entries(RULES_NAME)) { const o = el("option", null, n + " (" + CAUTION_NAME[v] + ")"); o.value = v; if ((S.rules || "nz") === v) o.selected = true; sel.append(o); }
    sel.onchange = () => { S.rules = sel.value; save(); legalBtns(); }; rl.append(sel); box.append(rl);
    if (window.Opening) { const wo = el("button", "btn3", "Watch the opening"); wo.type = "button"; wo.onclick = () => { closeSheet(); window.Opening.play(); }; box.append(el("div", "row")); box.lastChild.append(wo); }
    const r = el("div", "row"); r.append(al, rs, cl); box.append(r);
    box.append(el("p", "muted", "Alerts show here while the game is open."));
  });
}
function openAlerts() {
  sheet(box => {
    box.append(el("h2", null, "Alerts"));
    if (!S.alerts.length) box.append(el("p", "muted", "No alerts yet."));
    const ul = el("ul", "list");
    for (const a of S.alerts) { const li = el("li"); li.append(el("div", "meta", fmt(a.at))); li.append(el("div", null, a.text)); if (a.doc) { const b = el("button", "btn2", "Open"); b.onclick = () => { closeSheet(); S.tab = "board"; save(); renderAll(); }; li.append(b); } ul.append(li); a.read = true; }
    box.append(ul); const cl = el("button", "btn", "Close"); cl.onclick = () => { closeSheet(); renderClock(); }; box.append(el("div", "row")); box.lastChild.append(cl);
    save();
  });
}
function restart() { stopVoice(); cur = null; $("iv").hidden = true; S = fresh(); save(); renderAll(); }
function skip(mins) { S.skip += mins; tick(true); save(); renderAll(); }
function skipNext() {
  const t = now(); const cands = [];
  for (const o of S.orders) { if (o.status === "running" && o.due > t) cands.push(o.due); if (o.status === "asking" && o.decideAt > t) cands.push(o.decideAt); }
  for (const r of S.reviews) if (!r.done && r.at > t) cands.push(r.at);
  if (S.bonusAt && S.bonusAt > t) cands.push(S.bonusAt);
  if (!cands.length) return toast("Nothing is waiting to land.");
  skip(Math.min(...cands) - t + 0.1);
}

/* ================= INTERVIEWS ================= */
const BROWS = { scared: ["M72 82 Q80 76 90 72", "M128 82 Q120 76 110 72"], guarded: ["M72 79 Q81 79 90 82", "M128 79 Q119 79 110 82"], upset: ["M72 84 Q81 76 90 70", "M128 84 Q119 76 110 70"], relieved: ["M72 80 Q81 75 90 77", "M128 80 Q119 75 110 77"], calm: ["M72 81 Q81 77 90 78", "M128 81 Q119 77 110 78"], thinking: ["M72 80 Q81 77 90 79", "M128 78 Q119 73 110 74"] };
const MOUTH = { scared: "M88 132 Q100 128 112 132", guarded: "M89 131 Q100 131 111 131", upset: "M88 134 Q100 126 112 134", relieved: "M88 129 Q100 136 112 129", calm: "M88 130 Q100 133 112 130", thinking: "M90 131 Q100 129 110 132" };
const LOOK = { scared: [0, 0], guarded: [-2.5, 1], upset: [-1.5, 2.5], relieved: [0, 0], calm: [0, 0], thinking: [2, -2] };
function moodOf(w) {
  w = (w || "").toLowerCase();
  if (/scared|frighten|panic|alarm|nervous|shak|uneasy|fluster/.test(w)) return "scared";
  if (/tear|cry|broken|crumpl|griev|upset|defeat|ashamed|guilty|low|very quiet|hurt|resigned/.test(w)) return "upset";
  if (/warm|fond|cheerful|chatty|reliev|open|settled|confid|casual|rueful|polite/.test(w)) return "relieved";
  if (/puzzl|confus|unsure|doubt|taken aback|frown|thrown|careful|thinking/.test(w)) return "thinking";
  if (/guard|evasive|defensive|cold|hard|sharp|tight|dismiss|stiff|annoy|angry|sulky|blunt|indignant|impatient|fed up|wary|shifty|closed|protective|frustrat|tense|loud|firm/.test(w)) return "guarded";
  return "calm";
}
function shade(hex, f) { const n = parseInt(hex.slice(1), 16); let r = n >> 16, g = (n >> 8) & 255, b = n & 255; r = Math.round(r * f); g = Math.round(g * f); b = Math.round(b * f); const c = v => Math.max(0, Math.min(255, v)).toString(16).padStart(2, "0"); return "#" + c(r) + c(g) + c(b); }
function faceSVG(k) {
  const p = C.PEOPLE[k], f = p.face, hair = f.hair, sk = f.skin, dark = shade(hair, .8), ear = shade(sk, .95);
  const back = { long: `<path d="M50 80 C46 140 52 186 62 200 L138 200 C148 186 154 140 150 80 Z" fill="${hair}"/>`, bob: `<path d="M52 82 C48 120 52 140 60 148 L140 148 C148 140 152 120 148 82 Z" fill="${hair}"/>`, pulled: `<circle cx="100" cy="40" r="0" fill="${hair}"/>` }[f.style] || "";
  const top = {
    spiky: `<path d="M55 86 C52 50 74 34 100 34 C130 32 150 50 146 86 C140 70 132 62 122 60 C118 66 106 66 100 60 C94 68 80 68 74 62 C66 66 60 74 55 86 Z" fill="${hair}"/><path d="M74 44 L66 36 M96 36 L94 26 M118 38 L126 28" stroke="${hair}" stroke-width="6" stroke-linecap="round"/>`,
    long: `<path d="M54 92 C50 52 74 36 100 36 C128 36 150 52 146 92 C138 70 120 58 100 58 C86 62 70 70 54 92 Z" fill="${hair}"/>`,
    bob: `<path d="M54 90 C50 52 74 36 100 36 C128 36 150 52 146 90 C144 72 126 60 100 60 C80 60 62 70 54 90 Z" fill="${hair}"/>`,
    messy: `<path d="M55 84 C50 48 76 32 102 34 C130 34 152 52 145 84 C138 66 126 58 112 60 C104 54 92 56 84 62 C72 60 62 70 55 84 Z" fill="${hair}"/><path d="M70 42 L62 40 M90 34 L86 26 M112 34 L116 25 M132 44 L140 40" stroke="${hair}" stroke-width="5" stroke-linecap="round"/>`,
    neat: `<path d="M55 84 C52 50 74 36 100 36 C128 36 150 50 146 84 C140 64 120 56 92 58 C80 60 64 66 55 84 Z" fill="${hair}"/><path d="M92 40 C88 48 86 54 88 58" stroke="${dark}" stroke-width="2" fill="none"/>`,
    bun: `<circle cx="100" cy="30" r="15" fill="${hair}"/><path d="M55 84 C52 50 74 38 100 38 C128 38 150 50 146 84 C138 64 122 56 100 56 C80 56 62 66 55 84 Z" fill="${hair}"/>`,
    pulled: `<path d="M56 82 C52 50 74 38 100 38 C128 38 150 50 144 82 C136 64 120 54 100 54 C80 54 64 64 56 82 Z" fill="${hair}"/><circle cx="146" cy="58" r="11" fill="${hair}"/>`
  }[f.style];
  const extra = (f.glasses ? `<g fill="none" stroke="#2a1d1d" stroke-width="2.5"><circle cx="82" cy="94" r="12"/><circle cx="118" cy="94" r="12"/><path d="M94 94 L106 94"/></g>` : "") +
    (f.stubble ? `<path d="M64 116 C70 142 86 150 100 150 C114 150 130 142 136 116 C128 132 116 138 100 138 C84 138 72 132 64 116 Z" fill="${dark}" opacity=".35"/>` : "") +
    (f.freckles ? `<g fill="${shade(sk, .8)}" opacity=".7"><circle cx="76" cy="110" r="1.4"/><circle cx="82" cy="113" r="1.2"/><circle cx="72" cy="115" r="1.1"/><circle cx="124" cy="110" r="1.4"/><circle cx="118" cy="113" r="1.2"/><circle cx="128" cy="115" r="1.1"/></g>` : "") +
    (f.earrings ? `<circle cx="55" cy="112" r="3" fill="#d4af37"/><circle cx="145" cy="112" r="3" fill="#d4af37"/>` : "");
  return `<svg class="face" id="face" viewBox="0 0 200 220" role="img" aria-label="${p.n}, placeholder face">
<defs><linearGradient id="bgG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a2a3a"/><stop offset="1" stop-color="#2a1119"/></linearGradient></defs>
<rect width="200" height="220" fill="url(#bgG)"/>${back}
<path d="M20 220 C24 182 52 170 78 166 L122 166 C148 170 176 182 180 220 Z" fill="${f.shirt}"/>
<path d="M78 166 L100 190 L122 166 L114 162 L100 176 L86 162 Z" fill="${shade(f.shirt, .8)}"/>
<rect x="86" y="140" width="28" height="30" rx="8" fill="${shade(sk, .92)}"/>
<ellipse cx="55" cy="98" rx="8" ry="12" fill="${ear}"/><ellipse cx="145" cy="98" rx="8" ry="12" fill="${ear}"/>
<ellipse cx="100" cy="94" rx="45" ry="54" fill="${sk}"/>${top}
<g id="eyes"><ellipse cx="82" cy="94" rx="8.5" ry="5.8" fill="#fff"/><ellipse cx="118" cy="94" rx="8.5" ry="5.8" fill="#fff"/><g id="pupils"><circle cx="82" cy="94" r="3.4" fill="#3a2a1d"/><circle cx="118" cy="94" r="3.4" fill="#3a2a1d"/></g></g>
<g id="brows" stroke="${dark}" stroke-width="4" fill="none" stroke-linecap="round"><path id="browL" d="M72 82 Q81 77 90 76"/><path id="browR" d="M128 82 Q119 77 110 76"/></g>
<path d="M100 98 Q96 112 94 116 Q100 120 106 116" stroke="${shade(sk, .75)}" stroke-width="2.5" fill="none" stroke-linecap="round"/>
${extra}
<path id="mouthLine" d="M88 131 Q100 128 112 131" stroke="#8a3b38" stroke-width="3.5" fill="none" stroke-linecap="round"/>
<ellipse id="mouthOpen" cx="100" cy="131" rx="10" ry="6" fill="#5a1e22"/>
<path id="sweat" d="M140 70 Q144 78 140 82 Q136 78 140 70 Z" fill="#bfe3f2" opacity="0"/></svg>`;
}
function face(m) {
  if (!$("browL")) return;
  if (!BROWS[m]) m = "calm";
  $("browL").setAttribute("d", BROWS[m][0]); $("browR").setAttribute("d", BROWS[m][1]);
  $("mouthLine").setAttribute("d", MOUTH[m]);
  $("pupils").setAttribute("transform", "translate(" + LOOK[m][0] + " " + LOOK[m][1] + ")");
  $("sweat").setAttribute("opacity", (cur && S.P[cur].pre >= 1) || m === "upset" || m === "scared" ? ".9" : "0");
}
let isTalking = false, sawTalk = false;
function talking(on) { const was = isTalking; isTalking = !!on; if (on) sawTalk = true; const f = $("face"); if (f) f.classList.toggle("talking", !!on); if (on && typeof stopListen === "function") stopListen(); if (was && !on && typeof drainQueue === "function" && (queuedQ || micAfter)) drainQueue(); else if (was && !on && cur && !busy && typeof scheduleListen === "function") { quietSince = Date.now(); scheduleListen(600); } }
/* Talking over them never cuts them off: a question asked, or Talk tapped, while they're still speaking
   waits until they've finished (all of a several-part answer), then goes. The mic stays shut while they talk,
   so it can't hear their own voice from the speaker. Tapping the face is the one way to cut in. */
let queuedQ = null, queuedK = null, micAfter = false, queueT = null, queuedAt = 0;
/* How long the line she's saying still has to run, if we can tell (ms), else null. */
function lineLeft() {
  const m = clipEl; if (!m) return null;
  // on the sound's own clock, which stops if the phone pauses the sound, so a paused line is never counted as over
  if (m._src && m._src.buffer && m._ac0 != null && actx) return (m._ac0 + m._src.buffer.duration - actx.currentTime) * 1000;
  const v = m._voice || m;
  if (isFinite(v.duration) && v.duration > 0) return (v.duration - (v.currentTime || 0)) * 1000;
  return null;
}
/* The queue must never hang: on some phones the end of a line is never reported (the sound gets paused
   by the system, say). Once the line should have finished, or 15 s at most with nothing to go by, she's done. */
function voiceStuck() {
  if (!queuedAt) return false;
  const waited = Date.now() - queuedAt, left = lineLeft();
  if (left != null) {
    // the sound's clock has run past the end of the line: its end just wasn't reported
    if (left < -1500) return true;
    // the phone has held the sound still for a long time and won't let it go on
    const m = clipEl, v = m && (m._voice || m), held = m && ((m._src && actx && actx.state !== "running") || (!m._src && v.paused && !v.ended));
    if (held) { m._heldSince = m._heldSince || Date.now(); return Date.now() - m._heldSince > 8000; }
    if (m) m._heldSince = 0;
    return false;
  }
  return waited > 20000;
}
const theirTurn = () => $("voice").value !== "off" && (isTalking || voiceBusy()); // with the voice off there is nothing to cut off
function drainQueue() {
  clearTimeout(queueT);
  queueT = setTimeout(() => {
    if (!queuedQ && !micAfter) return;
    if (theirTurn() && voiceStuck()) { dbg("her line never reported its end; moving on"); stopChain(); stopVoice(); }
    if (theirTurn() || busy) { drainQueue(); return; }
    queuedAt = 0;
    const P = cur && S.P[cur];
    if (!P || P.over || P.paused || $("iv").hidden || (queuedQ && queuedK !== cur)) { queuedQ = null; micAfter = false; return; }
    if (queuedQ) { const q = queuedQ; queuedQ = null; micAfter = false; ask(q); return; }
    micAfter = false; if (SR && !srBroken && !dict) { quietSince = Date.now(); startListen(); } else $("q").focus();
  }, 450);
}

/* ---------- Claude, voice, listening ---------- */
let sample = null, tts = null, dict = null;
const VKEY = "enquiry-voice";
let voicePick = (() => { try { return localStorage.getItem(VKEY) || ""; } catch (e) { return ""; } })();
let synthUnlocked = false;
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
let srBroken = false, rec = null, listening = false, heard = "", partial = "";
function phoneVoiceFor(g) {
  if (!("speechSynthesis" in window)) return null;
  const vs = speechSynthesis.getVoices(); if (!vs.length) return null;
  const male = ["Lee", "Gordon", "Aaron", "Arthur", "Daniel", "Oliver", "Fred", "Ralph", "Tom", "Rishi", "Male"];
  const fem = ["Karen", "Catherine", "Samantha", "Moira", "Tessa", "Serena", "Kate", "Fiona", "Martha", "Nicky", "Female", "Isha"];
  const want = g === "m" ? male : fem;
  for (const lang of ["en-NZ", "en-AU", "en-GB", "en-IE", "en-US", "en"]) {
    const set = vs.filter(v => v.lang && v.lang.replace("_", "-").startsWith(lang));
    const m = set.find(v => want.some(n => v.name.includes(n))); if (m) return m;
  }
  return vs.find(v => v.lang && v.lang.startsWith("en")) || vs[0];
}
if ("speechSynthesis" in window) speechSynthesis.onvoiceschanged = () => {};
function fillVoices() {
  const sel = $("voice"); sel.replaceChildren();
  const opts = [];
  const F = window.PHOTO_FILES || {};
  if (Object.keys(F.clips || {}).some(k => k !== "radio")) opts.push(["clips", "Voice: recorded"]);
  if (tts) opts.push(["claude", "Voice: Claude"]);
  if ("speechSynthesis" in window) opts.push(["phone", "Voice: phone"]);
  opts.push(["off", "Voice off"]);
  for (const [v, l] of opts) { const o = el("option", null, l); o.value = v; sel.append(o); }
  sel.value = opts.some(o => o[0] === voicePick) ? voicePick : opts[0][0];
}
$("voice").addEventListener("change", e => { voicePick = e.target.value; try { localStorage.setItem(VKEY, voicePick); } catch (x) {} stopVoice(); });
/* iPhones only let a page play sound that a tap started. Interview answers arrive later, so the first tap
   primes one audio player that every recorded voice line then reuses. */
let clipAudio = null, clipAudioPrimed = false;
const SILENT_WAV = "data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";
function primeClipAudio() {
  if (clipAudioPrimed || typeof Audio === "undefined") return;
  try { clipAudio = clipAudio || new Audio(); clipAudio.src = SILENT_WAV; const pr = clipAudio.play(); clipAudioPrimed = true; if (pr && pr.catch) pr.catch(() => { clipAudioPrimed = false; }); } catch (e) {}
}
document.addEventListener("pointerdown", primeClipAudio, { capture: true });
document.addEventListener("touchend", primeClipAudio, { capture: true });
document.addEventListener("pointerdown", e => { if (synthUnlocked || isTalking || (e.target && e.target.closest && e.target.closest(".startbtn"))) return; try { unlockPhoneVoice(); } catch (x) {} }, { capture: true });
function unlockPhoneVoice() { primeClipAudio(); if (synthUnlocked || !("speechSynthesis" in window)) return; try { const u = new SpeechSynthesisUtterance(" "); u.volume = 0; speechSynthesis.speak(u); synthUnlocked = true; } catch (e) {} }
function stopVoice() { stopClip(); try { if (tts) tts.stop(); } catch (e) {} try { if ("speechSynthesis" in window) speechSynthesis.cancel(); } catch (e) {} talking(false); }
/* Recorded clips. Drop public/clips/<person>/<CLIP_ID>.mp4 (talking face) or .mp3 (voice only) and the
   line plays that file; a line with no file falls back to Claude's or the phone's voice. */
let clipEl = null;
/* The face stage. Underneath sits a still taken from the person's own video (same framing,
   same room), and on top two video players take turns. The next line loads in the hidden
   player and only fades in over the current one once its first frame is really on screen,
   so the face never goes black, empty or back to a different photo. After a line ends, that
   last frame stays up with a slow breath until the next line fades in over it. */
let stage = null;
function faceStill(k) { return (((window.PHOTO_FILES || {}).stills) || {})[k] || ""; }
function hasVideo(k) { const c = ((window.PHOTO_FILES || {}).clips || {})[k] || {}; return Object.values(c).some(f => f && f.v); }
function buildFace(k) {
  const box = $("faceBox"); dropStage();
  if (!hasVideo(k)) { box.innerHTML = faceSVG(k); return; }
  const st = faceStill(k) || (((window.PHOTO_FILES || {}).people) || {})[k] || "";
  box.replaceChildren();
  const w = el("div", "face stage"); w.id = "face"; w.setAttribute("role", "img"); w.setAttribute("aria-label", C.PEOPLE[k].n);
  if (st) { const still = el("img", "still"); still.src = st; still.alt = ""; w.append(still); }
  const v = [0, 1].map(() => { const m = el("video", "clip"); m.playsInline = true; m.setAttribute("playsinline", ""); m.preload = "auto"; w.append(m); return m; });
  box.append(w); stage = { k, w, v, front: -1 };
  if (DEBUG) v.forEach((m, n) => ["play", "playing", "pause", "ended", "error", "waiting", "stalled"].forEach(ev => m.addEventListener(ev, () => dbg("face" + n + " " + ev + " " + (m.currentSrc || m.src || "").split("/").pop() + (m.muted ? " (muted)" : "") + " t=" + (m.currentTime || 0).toFixed(1)))));
}
/* iPhones only let a video play with sound if a tap once started that same player. The stage swaps between
   two players, so the Start tap (and any later tap) wakes both, with a tiny silent clip. */
function blessStage() {
  if (!stage) return;
  for (const m of stage.v) {
    if (m._blessed || m === clipEl || m === idleEl || m.classList.contains("shown")) continue;
    m._blessed = true; m.muted = false; m.src = "blank.mp4";
    try { const pr = m.play(); if (pr && pr.then) pr.then(() => { if (m.src.endsWith("blank.mp4")) { m.pause(); m.removeAttribute("src"); } }).catch(() => { m._blessed = false; }); } catch (e) { m._blessed = false; }
  }
}
// never while a line plays: starting another sound on an iPhone pauses the one playing
document.addEventListener("pointerdown", e => { if (e.target && e.target.closest && e.target.closest(".startbtn")) return; if (!actx || actx.state !== "running") { if (!listening) wakeAudio(); } if (isTalking || clipEl || listening) return; blessStage(); }, { capture: true });
function releaseVideo(m) { try { m.pause(); m.removeAttribute("src"); m.load(); } catch (e) {} }
function dropStage() { if (stage) { for (const m of stage.v) releaseVideo(m); stage = null; } }
// kept for older callers: leaving an interview lets go of every video
function dropHeld() { dropStage(); }
function clipFile(k, id) { const c = ((window.PHOTO_FILES || {}).clips || {})[k]; return c && id ? c[id] || null : null; }
function stopClip() {
  const m = clipEl; if (!m) return; clipEl = null;
  if (m._src) { const src = m._src; m._src = null; src.onended = null; try { src.stop(); } catch (e) {} }
  try { m.pause(); } catch (e) {}
  if (m._voice) { try { m._voice.pause(); } catch (e) {} m._voice = null; }
  // a video on the stage stays on its last frame; a voice-only clip just stops
  if (stage && stage.v.includes(m)) { if (m.classList.contains("shown")) m.classList.add("held"); else releaseVideo(m); }
  talking(false);
}
function showOnStage(m) {
  if (!stage || (clipEl !== m && idleEl !== m) || m.classList.contains("shown")) return;
  const i = stage.v.indexOf(m), old = stage.front >= 0 && stage.front !== i ? stage.v[stage.front] : null;
  m.style.zIndex = "2"; if (old) old.style.zIndex = "1";
  m.classList.remove("held"); m.classList.add("shown"); stage.front = i; stage.w.classList.add("live");
  if (old) setTimeout(() => { if (stage && stage.front === i) { old.classList.remove("shown", "held"); old.style.zIndex = "0"; releaseVideo(old); } }, 300);
}
// show a player once a real frame is on screen; some phones never report the frame, so also go by the clock
function showWhenPainted(m) {
  let done = false; const go = () => { if (done) return; done = true; m.removeEventListener("timeupdate", tu); showOnStage(m); };
  const tu = () => { if (m.currentTime > 0.04) go(); };
  if (!m.requestVideoFrameCallback) { setTimeout(go, 60); return; }
  m.requestVideoFrameCallback(go); m.addEventListener("timeupdate", tu); setTimeout(go, 300);
}
/* After a line, a recorded idle clip (silent, natural small movements, about 15 seconds) fades in, then
   holds its last frame, so the face keeps living while the player thinks of the next question. */
let idleEl = null;
function playIdle() {
  if (!stage || !cur || $("voice").value === "off") return;
  const P = S.P[cur], ids = ((C.PEOPLE[cur].habits || {}).idle || []).filter(id => (clipFile(cur, id) || {}).v); if (!ids.length) return;
  // Idle clips start and end on her resting face, so play each from the start: a random pick keeps it varied.
  const id = ids[Math.floor(Math.random() * ids.length)];
  const i = stage.front === 0 ? 1 : 0, m = stage.v[i];
  m.classList.remove("shown", "held"); m.style.zIndex = "3"; m.muted = true; m.src = clipFile(cur, id).v; idleEl = m;
  m.onplaying = () => showWhenPainted(m);
  m.onplay = null; m.onerror = () => { if (idleEl === m) idleEl = null; };
  // keep her face living for as long as the player takes: idle clips start and end on her resting face, so it loops without a jump (Steve, 23 Dec: the animation never stops between questions)
  m.onended = () => { if (idleEl !== m) return; if (clipEl || isTalking || !stage || !cur) { if (m.classList.contains("shown")) m.classList.add("held"); idleEl = null; return; } m.currentTime = 0; const pl = m.play(); if (pl && pl.catch) pl.catch(() => { if (m.classList.contains("shown")) m.classList.add("held"); if (idleEl === m) idleEl = null; }); };
  m._resumes = 0; m.onpause = () => { if (idleEl !== m || m.ended || m._resumes >= 2) return; m._resumes++; dbg("idle paused by the phone, restarting"); setTimeout(() => { if (idleEl === m && m.paused && !m.ended) { const p2 = m.play(); if (p2 && p2.catch) p2.catch(() => {}); } }, 150); };
  const pr = m.play(); if (pr && pr.catch) pr.catch(() => { if (idleEl === m) idleEl = null; });
}
/* Her voice on phones. On iPhones a video player's sound fights with the mic: opening the mic pauses it,
   and a player a tap never started can't make sound at all. So where the phone allows it, her voice plays
   through Web Audio, which the Start tap wakes once, and her face plays beside it as muted video, which
   phones always allow. The old way (the video's own sound) stays as the fallback. */
const abuf = new Map();
function wakeAudio() {
  try {
    const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
    if (!actx) actx = new AC();
    if (!actx.onstatechange) actx.onstatechange = () => { dbg("sound " + actx.state); if (actx.state !== "running" && actx.state !== "closed" && clipEl && clipEl._src) { const p = actx.resume(); if (p && p.catch) p.catch(() => {}); } };
    if (actx.state !== "running") { const p = actx.resume(); if (p && p.catch) p.catch(() => {}); }
    const b = actx.createBuffer(1, 1, 22050), src = actx.createBufferSource(); src.buffer = b; src.connect(actx.destination); src.start(0);
  } catch (e) { dbg("sound wake failed " + e); }
}
function voiceBuffer(url) {
  if (!abuf.has(url)) {
    const pr = fetch(url).then(r => { if (!r.ok) throw new Error("fetch " + r.status); return r.arrayBuffer(); })
      .then(b => new Promise((ok, no) => { const d = actx.decodeAudioData(b, ok, no); if (d && d.then) d.then(ok, no); }));
    abuf.set(url, pr); pr.catch(() => abuf.delete(url));
  }
  return abuf.get(url);
}
function videoReady(m) {
  return new Promise(ok => { if (m.readyState >= 2) return ok(); const done = () => { m.removeEventListener("loadeddata", done); ok(); }; m.addEventListener("loadeddata", done); setTimeout(done, 1500); });
}
function playClip(file, fallback, plain, plain2) {
  stopClip(); idleEl = null; let m;
  if (file.v && stage && actx && !plain) {
    const i = stage.front === 0 ? 1 : 0; m = stage.v[i];
    m.classList.remove("shown", "held"); m.style.zIndex = "3"; m.muted = true; m._voice = null; m._src = null; m.src = file.v;
    m.onplaying = () => showWhenPainted(m);
    clipEl = m; const tok = m._tok = (m._tok || 0) + 1; let gaveUp = false;
    const usePlain = why => { if (gaveUp || clipEl !== m || m._tok !== tok) return; gaveUp = true; dbg("voice the old way: " + why); playClip(file, fallback, true); };
    m.onplay = null; m.onerror = () => usePlain("video error");
    m.onended = () => { if (clipEl === m && m.classList.contains("shown")) m.classList.add("held"); };
    m._resumes = 0;
    m.onpause = () => { if (clipEl !== m || m.ended || !m._src || m._resumes >= 3) return; m._resumes++; dbg("face paused by the phone, restarting"); setTimeout(() => { if (clipEl === m && m.paused && !m.ended) { const p2 = m.play(); if (p2 && p2.catch) p2.catch(() => {}); } }, 150); };
    const slow = setTimeout(() => usePlain("too slow"), 5000);
    const woke = actx.state === "running" ? null : Promise.race([actx.resume().catch(() => {}), sleep(600)]);
    Promise.all([voiceBuffer(file.v), woke, videoReady(m)]).then(([buf]) => {
      clearTimeout(slow); if (gaveUp || clipEl !== m || m._tok !== tok) return;
      if (actx.state !== "running") return usePlain("sound is " + actx.state);
      const src = actx.createBufferSource(); src.buffer = buf; src.connect(actx.destination); m._src = src;
      src.onended = () => { if (clipEl === m && m._src === src) { m._src = null; dbg("line ended"); stopClip(); if (stage && stage.v.includes(m)) playIdle(); } };
      const pv = m.play(); if (pv && pv.catch) pv.catch(e => dbg("face refused " + (e && e.name)));
      src.start(0); m._ac0 = actx.currentTime; talking(true); dbg("line playing " + file.v.split("/").pop());
    }).catch(e => { clearTimeout(slow); usePlain("decode " + (e && (e.message || e.name))); });
    return;
  }
  if (file.v && stage && clipAudio && !plain2) {
    /* Her voice on its own sound player and her face as a muted video beside it. A phone pauses a video
       once it scrolls out of view, and that used to stop her voice mid-line (Steve, 23 Dec); a sound
       player keeps going whatever is on screen, and its end, not the video's, ends the line. */
    const i = stage.front === 0 ? 1 : 0; m = stage.v[i];
    m.classList.remove("shown", "held"); m.style.zIndex = "3"; m.muted = true; m._src = null; m.src = file.v;
    m.onplaying = () => showWhenPainted(m);
    const a = clipAudio; a.src = file.a || file.v; m._voice = a; clipEl = m;
    m.onended = () => { if (clipEl === m && m.classList.contains("shown")) m.classList.add("held"); };
    m.onerror = null; m.onplay = null; m._resumes = 0;
    m.onpause = () => { if (clipEl !== m || m.ended || m._resumes >= 3) return; m._resumes++; setTimeout(() => { if (clipEl === m && m.paused && !m.ended) { const p2 = m.play(); if (p2 && p2.catch) p2.catch(() => {}); } }, 250); };
    a.onplay = () => { if (clipEl === m) talking(true); };
    a.onended = () => { if (clipEl === m) { stopClip(); if (stage && stage.v.includes(m)) playIdle(); } };
    a.onerror = () => { if (clipEl === m) { dbg("voice player error, using the video's sound"); stopClip(); playClip(file, fallback, true, true); } };
    a._resumes = 0;
    a.onpause = () => { if (clipEl !== m || a.ended || a._resumes >= 5) return; a._resumes++; setTimeout(() => { if (clipEl === m && a.paused && !a.ended) { const p2 = a.play(); if (p2 && p2.catch) p2.catch(() => {}); } }, 300); };
    const pv = m.play(); if (pv && pv.catch) pv.catch(() => {});
    const pa = a.play(); if (pa && pa.catch) pa.catch(() => { if (clipEl === m) { dbg("voice player refused, using the video's sound"); stopClip(); playClip(file, fallback, true, true); } });
    return;
  }
  if (file.v && stage) {
    const i = stage.front === 0 ? 1 : 0; m = stage.v[i];
    m.classList.remove("shown", "held"); m.style.zIndex = "3"; m.muted = false; m._voice = null; m.src = file.v;
    // show it only once a real frame is painted, never an empty player
    m.onplaying = () => showWhenPainted(m);
  } else if (file.a) { m = clipAudio || (clipAudio = new Audio()); m.src = file.a; }
  else return fallback();
  clipEl = m;
  m.onplay = () => { if (clipEl === m) talking(true); };
  m.onended = () => { if (clipEl === m) { stopClip(); if (stage && stage.v.includes(m)) playIdle(); } };
  m.onerror = () => { if (clipEl === m) { stopClip(); fallback(); } };
  // if the phone pauses a line by itself (another sound took over), carry on from where it stopped
  m._resumes = 0;
  m.onpause = () => { if (clipEl !== m || m.ended || m._resumes >= 3) return; m._resumes++; setTimeout(() => { if (clipEl === m && m.paused && !m.ended) { const p2 = m.play(); if (p2 && p2.catch) p2.catch(() => {}); } }, 200); };
  const pr = m.play(); if (pr && pr.catch) pr.catch(err => {
    if (clipEl !== m) return;
    // the phone refused sound on this player: keep her face moving (muted video is always allowed) and play her voice through the player a tap woke
    if (file.v && stage && err && err.name === "NotAllowedError" && !m.muted) {
      m.muted = true; const a = clipAudio || (clipAudio = new Audio()); a.src = file.v; m._voice = a;
      const p2 = m.play(); if (p2 && p2.catch) p2.catch(() => { if (clipEl === m) { stopClip(); fallback(); } });
      const pa = a.play(); if (pa && pa.catch) pa.catch(() => {});
      return;
    }
    stopClip(); fallback();
  });
}
/* While she talks, fetch the lines that follow on from this one, so her next answer starts without a wait. */
function prefetchAfter(k, id) {
  try {
    if (!actx || !k || !id || !D.clips[k]) return;
    const P = S.P[k], next = D.clips[k].filter(l => l.on === id && !(P.played || []).includes(l.id)).slice(0, 6);
    for (const l of next) { const f = clipFile(k, l.id); if (f && f.v) voiceBuffer(f.v).catch(() => {}); }
  } catch (e) {}
}
const spokenPart = t => t.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
let speakTok = 0;
async function speak(text, id) {
  dbg("say " + (id || "(phone voice)"));
  if (!/_UM_\d/.test(id || "")) clearTimeout(umT); // her answer is coming: no "um" after it starts
  const v = $("voice").value, p = C.PEOPLE[cur] || {}, tok = ++speakTok;
  stopClip();
  // on iPhones the sound only comes back a moment after the mic closes, so let it close first
  if (listening) { stopListen(); await sleep(350); if (tok !== speakTok) return; }
  const words = spokenPart(text); if (!words || v === "off") return;
  const file = clipFile(cur, id); if (file) { const who = cur; setTimeout(() => prefetchAfter(who, id), 1200); return playClip(file, () => speak(text)); }
  if ((v === "claude" || v === "clips") && tts) {
    try { await tts.speak(words.slice(0, 2000), { voice: p.voice || "rounded", language: "en" }); }
    catch (e) { if (e && e.code === "not_granted") { tts = null; fillVoices(); sys("Claude's voice was turned off for this page, so your phone's voice will be used."); speak(text); } }
    return;
  }
  if ("speechSynthesis" in window) {
    const u = new SpeechSynthesisUtterance(words); const pv = phoneVoiceFor(p.g);
    if (pv) { u.voice = pv; u.lang = pv.lang; } else u.lang = "en-NZ";
    u.rate = p.rate || 1; u.pitch = p.pitch || 1;
    u.onstart = () => talking(true); u.onend = u.onerror = () => talking(false);
    speechSynthesis.cancel(); speechSynthesis.speak(u);
  }
}
async function connectClaude() {
  for (let i = 0; i < 20 && !window.claude; i++) await sleep(250);
  fillVoices();
  if (!window.claude) return;
  claude.use("sample").then(s => { sample = s; }).catch(() => {});
  claude.use("tts").then(t => { tts = t; if (t) t.onState(({ state }) => talking(state === "speaking")); fillVoices(); }).catch(() => {});
  claude.use("dictation").then(d => {
    dict = d; if (d) {
      d.onPartial(({ text }) => { partial = text; $("q").value = (heard + " " + partial).trim(); });
      d.onFinal(({ text }) => { heard = (heard + " " + text).trim(); partial = ""; $("q").value = heard; });
      d.onState(({ state }) => { if (state === "idle" && listening) { listening = false; micUI(); finishTalk(); } });
    } micUI();
  }).catch(() => {});
}
function micUI() {
  const m = $("mic"), P = cur && S.P[cur], blocked = busy || !P || P.over || P.paused;
  m.classList.toggle("on", listening); m.setAttribute("aria-pressed", listening);
  m.textContent = listening ? "Done" : "Talk"; m.disabled = blocked;
  const who = cur ? C.PEOPLE[cur].short : "them";
  const g = cur && C.PEOPLE[cur] ? C.PEOPLE[cur].g : ""; $("hint").textContent = listening && canHandsFree() ? "Listening. Just speak to " + who + ". Tap " + (g === "f" ? "her face to cut in while she talks" : g === "m" ? "his face to cut in while he talks" : "their face to cut in while they talk") + ", or type." : listening ? "Listening. Speak to " + who + ", then tap Done." : canHandsFree() && cur && !blocked ? "Tap Talk when you're ready, or type. Once you've started, just speak." : (dict || (SR && !srBroken)) ? "Tap Talk and speak to " + who + ", or type. Tap evidence to put it first." : "Tap Talk, then the microphone on your keyboard and speak. Tap Ask when you've finished.";
}
function finishTalk() { const q = $("q").value.trim(); const P = cur && S.P[cur]; if (q && !busy && P && !P.over && !P.paused) { $("q").value = ""; heard = ""; partial = ""; ask(q); } }
$("mic").addEventListener("click", () => {
  const P = cur && S.P[cur]; if (busy || !P || P.over || P.paused) return; cancelSilence(true);
  if (listening) { listening = false; micUI(); if (dict) { dict.stop().then(finishTalk).catch(finishTalk); return; } if (rec) { try { rec.stop(); } catch (e) { finishTalk(); } setTimeout(() => { if ($("q").value.trim() && !busy) finishTalk(); }, 1500); } return; }
  heard = ""; partial = ""; $("q").value = "";
  if (theirTurn()) { if (!micAfter) sys("The mic opens as soon as " + C.PEOPLE[cur].short + " finishes."); micAfter = true; queuedAt = queuedAt || Date.now(); drainQueue(); return; }
  if (dict) { stopVoice(); dict.start().catch(e => { listening = false; micUI(); if (e && e.code === "not_granted") { dict = null; micUI(); sys("The microphone wasn't allowed. You can still type, or use your keyboard's microphone."); } }); listening = true; micUI(); return; }
  if (SR && !srBroken) { stopVoice(); unlockPhoneVoice(); quietSince = Date.now(); if (startListen()) return; }
  unlockPhoneVoice(); micUI(); $("q").focus();
});
/* Hands-free talking, with the phone's own free speech recognition. After each of their lines the
   microphone opens by itself; when the player stops talking, the phone ends the turn and the question
   goes. The mic is never open while they talk (the phone would hear them through its own speaker), so
   to cut in, the player taps the face. Typing is always there instead. */
let handsFree = (() => { try { return localStorage.getItem("enquiry-handsfree") !== "off"; } catch (e) { return true; } })();
let autoT = null, quietSince = 0, umT = null;
const canHandsFree = () => handsFree && !!SR && !srBroken && !dict;
let autoBlocked = false, micDog = null;
const MIC_HELP = {
  "not-allowed": "The microphone wasn't allowed. If you opened this inside another app, open it in Safari instead. In Safari, tap the aA button, then Website Settings, and set Microphone to Allow. You can still type.",
  "service-not-allowed": "Your phone's speech recognition is switched off. On iPhone, open the game in Safari, and check Settings, General, Keyboard, Enable Dictation is on. You can still type.",
  "audio-capture": "The phone couldn't hear the microphone. Check nothing else is using it. You can still type."
};
// a line still loading or queued counts as talking: on iPhones, opening the mic cuts any sound off
function voiceBusy() { return !!clipEl || chainOn || ("speechSynthesis" in window && (speechSynthesis.speaking || speechSynthesis.pending)); }
function startListen(auto) {
  try {
    heard = ""; partial = "";
    rec = new SR(); rec.lang = "en-NZ"; rec.interimResults = true; rec.continuous = false;
    rec.onstart = () => dbg("mic open"); rec.onaudiostart = () => dbg("mic hearing");
    // iPhones sometimes leave the mic "listening" but deaf after a line has played: if nothing at all comes
    // back for a while, start it afresh (the player sees nothing; it just hears them again)
    const me = rec; clearTimeout(micDog);
    const dog = () => { micDog = setTimeout(() => { if (rec !== me || !listening || $("q").value.trim()) return; dbg("mic stuck, restarting"); listening = false; me.onend = null; me.onerror = null; try { me.abort(); } catch (e) {} if (cur && canHandsFree() && Date.now() - quietSince < 120000) startListen(auto); else micUI(); }, 9000); };
    dog();
    rec.onresult = e => { dog(); let f = "", p = ""; for (const r of e.results) { if (r.isFinal) f += r[0].transcript; else p += r[0].transcript; } heard = f.trim(); $("q").value = (f + " " + p).trim(); if ($("q").value) cancelSilence(true); };
    rec.onerror = e => {
      dbg("mic error " + e.error);
      if (!MIC_HELP[e.error]) return;
      listening = false;
      // some phones only open the mic from a tap: then the player taps Talk each time, and nothing else changes
      if (auto && e.error === "not-allowed" && !autoBlocked) { autoBlocked = true; micUI(); sys("Your phone only opens the mic when you tap, so tap Talk each time you want to speak. Inside another app's browser it may not listen at all: open it in Safari."); return; }
      srBroken = true; micUI(); sys(MIC_HELP[e.error]);
    };
    rec.onend = () => { dbg("mic closed, heard: " + ($("q").value.trim() || "(nothing)")); const was = listening; if (listening) { listening = false; micUI(); } if (srBroken) return; const q = $("q").value.trim(); if (q) finishTalk(); else if (was) scheduleListen(250); };
    rec.start(); listening = true; micUI(); return true;
  } catch (e) { srBroken = true; listening = false; micUI(); return false; }
}
function stopListen() { clearTimeout(autoT); clearTimeout(micDog); if (!listening) return; listening = false; try { rec && rec.abort(); } catch (e) {} micUI(); }
// open the mic once they've finished talking; after two quiet minutes, stop and wait for a tap to save the battery
function scheduleListen(ms) {
  clearTimeout(autoT); if (!canHandsFree()) return;
  autoT = setTimeout(() => {
    const P = cur && S.P[cur];
    if (!P || busy || listening || isTalking || voiceBusy() || P.over || P.paused || $("iv").hidden || document.activeElement === $("q")) return;
    if (Date.now() - quietSince > 120000 || autoBlocked) { micUI(); return; }
    startListen(true);
  }, ms);
}
// tap the face to cut in: they stop mid-line and the mic opens
$("faceBox").addEventListener("click", e => {
  if (e.target.closest(".startbtn")) return;
  const P = cur && S.P[cur]; if (!P || busy || P.over || P.paused || !isTalking) return;
  stopChain(); stopVoice(); cancelSilence(false);
  P.hist.push({ t: "s", x: "You cut in." });
  const tg = (C.PEOPLE[cur].habits || {}).tangent, last = [...P.hist].reverse().find(h => h.t === "a");
  if (tg && last && last.k === tg.line && CLIP[cur][tg.cutIn]) {
    // cutting off a tangent brings them back: they apologise and wait for the question again
    const l = CLIP[cur][tg.cutIn]; S.craft += 1; S.craftLog.push([C.PEOPLE[cur].short, "Brought back on topic", 1]);
    P.hist.push({ t: "a", x: l.line, k: l.id, p: "Brought back on topic: +1 craft.", c: "You cut the tangent short and steered back. Ask your question again." });
    save(); renderIV(); speak(l.line, l.id); return;
  }
  save(); renderIV();
  if (canHandsFree()) { quietSince = Date.now(); startListen(); } else $("q").focus();
});
// typing takes over from the mic
$("q").addEventListener("focus", () => { if (listening && !dict) stopListen(); });

/* ---------- interview screen ---------- */
function sys(t) { const d = el("div", "sysline", t); $("sysbox").replaceChildren(d); }
function startIV(k, mode, opts) {
  const P = S.P[k], c = C.PEOPLE[k];
  const free = !mode && freeChat(k);
  if (!free) { if (left() < 1) return toast("No team hours left for an interview."); spend(1, (mode === "pretext" ? "Driving arrest: " : mode === "arrest" ? "Arrest and interview: " : "Interview: ") + c.short); }
  else P.freeUsed = true;
  if (window.ENQ_EMBED && !window.ENQ_EMBED.failed) window.ENQ_EMBED.warm(k);
  cur = k; P.inSession = true; P.sessions++; P.pre = 0; P.closedRun = 0; P.over = false; P.paused = false; P.dumpNC = false; P.pending = []; P.sulkyN = 0; P.pretextN = 0; P.limbs = []; P.toppedUp = false;
  P.mode = mode || ""; if (mode !== "arrest") P.cautionGiven = false;
  if (P.unavail && P.unavail <= now()) P.unavail = 0;
  P.hist.push({ t: "s", x: "Session " + P.sessions + ", " + fmt(now()) + (mode === "pretext" ? ". Arrested for driving while disqualified only." : mode === "arrest" ? ". Arrested and told why: driving while disqualified, and questions about Martin Kale's death. Cautioned for both." : "") });
  let first = null;
  if (mode === "arrest") { P.cautionGiven = true; P.status = "SUSPECT"; S.craft += 2; S.craftLog.push([c.short, "Caution given on arrest", 2]); first = CLIP[k][c.ids.caut[0]]; }
  else first = CLIP[k][P.lawyer && c.ids.greetLaw ? c.ids.greetLaw : c.ids.greet];
  if (first) { P.hist.push({ t: "a", x: first.line, k: first.id }); P.mood = moodOf(first.mood); addPoints(k, first.id, 0, false); }
  $("iv").hidden = false; buildFace(k); holdBack("iv");
  save(); renderIV();
  // in-app browsers (inside another app) often can't listen: say so plainly, once
  if (!SR && !dict) { sys("This browser can't listen to you. To just speak, open this page in Safari or Chrome. You can still type here."); }
  else { const n = Object.keys((((window.PHOTO_FILES || {}).clips || {})[k]) || {}).length;
    if (n) sys(c.short + " has a recorded voice for " + n + " lines in this test, with the Replay button to hear a line again. Other lines use the phone's voice." + ($("voice").value === "off" ? " Voice is off: turn it on at the top to hear it." : "")); }
  // A phone only plays sound after a tap, so when nothing was tapped to get here (a test link), she waits for Start.
  if (first) { if (opts && opts.wait) waitForStart(() => speak(first.line, first.id)); else speak(first.line, first.id); }
}
function waitForStart(go) {
  const b = el("button", "btn startbtn", "Start interview");
  // On iPhones, waking the phone's voice on the same tap cuts a recorded clip off after a word, so the
  // Start tap only starts the line; the phone's voice wakes on the next tap.
  b.onclick = () => { b.remove(); try { wakeAudio(); blessStage(); primeClipAudio(); } catch (e) {} go(); };
  $("faceBox").append(b);
}
function endIV() {
  if (busy) return; stopChain(); cancelSilence(false); stopVoice(); dropHeld();
  if (listening) { listening = false; try { dict ? dict.stop() : rec && rec.abort(); } catch (e) {} }
  const P = S.P[cur], k = cur; if (P) { P.inSession = false; P.paused = false; }
  cur = null; $("iv").hidden = true; save(); renderAll();
  if (backHeld.iv) { backHeld.iv = false; if (!backHeld.sheet) backHeld.spare = true; }
  if (P && sessionHist(P, P.sessions).some(h => h.t === "q")) showTranscript(k, P.sessions);
}
/* The interview transcript: shown when an interview ends, and any time from the person's card.
   Every answer can be noted from here, the same as in the room, so a point missed live isn't lost. */
function sessionHist(P, n) {
  const out = []; let s = 0;
  for (const h of P.hist) { if (h.t === "s" && /^Session \d+,/.test(h.x)) s = +h.x.match(/^Session (\d+)/)[1]; if (!n || s === n) out.push(h); }
  return out;
}
function showTranscript(k, n) {
  const P = S.P[k], c = C.PEOPLE[k];
  sheet(box => {
    box.append(el("h2", null, "Transcript: " + c.n + (n ? ", interview " + n : "")));
    box.append(el("p", "muted", "Read back through it. Note any answer you missed in the room; noted points wait on your board to be followed up."));
    const t = el("div", "transcript");
    for (const h of sessionHist(P, n)) {
      if (h.t === "s" && /^Session \d+,/.test(h.x)) t.append(el("p", "ts-sess", h.x));
      else if (h.t === "q") { const d = el("p", "ts-q"); d.append(el("strong", null, "You: "), document.createTextNode(h.x)); t.append(d); }
      else if (h.t === "e") t.append(el("p", "ts-e", "You put to " + c.short + ": " + h.x));
      else if (h.t === "a") { const d = el("p", "ts-a"); d.append(el("strong", null, c.short + ": "), document.createTextNode(h.x)); t.append(d); markRow(k, h.k, false, null, t); }
    }
    box.append(t);
    const r = el("div", "row"); const cb = el("button", "btn", "Done"); cb.onclick = closeSheet; r.append(cb); box.append(r);
  });
}
$("ivEnd").onclick = endIV;
$("replayBtn").onclick = () => {
  const P = cur && S.P[cur]; if (!P || busy) return;
  const a = [...P.hist].reverse().find(h => h.t === "a"); if (!a) return;
  if ($("voice").value === "off") { toast("Voice is off. Their last line is in the caption."); return; }
  stopVoice(); speak(a.x, a.k);
};
// a phone handed over in the interview can be looked through there and then, and the interview carries on
const IV_PHONE = { tess: [
  { btn: "ivPhone", code: "TNOW", phone: "tess_now", have: () => (S.intel || []).some(i => i.id === "TNOW") && !(S.tphone || {}).withdrawn },
  { btn: "ivPhone2", code: "TDL", phone: "tess_restored", have: () => S.orders.some(o => o.id === "TDL" && o.landedAt != null) } ] };
function ivPhones(k) { for (const ph of [].concat(...Object.values(IV_PHONE))) $(ph.btn).hidden = !((IV_PHONE[k] || []).includes(ph) && ph.have()); }
for (const ph of [].concat(...Object.values(IV_PHONE))) $(ph.btn).onclick = () => { cancelSilence(false); markSeen(ph.code); openPhone(ph.phone); };
// the legal steps, as buttons: nothing says when to use them (Steve, 23 Dec). Wording follows the rules the player picks.
const CAUTION_TEXT = {
  nz: "You have the right to remain silent. You don't have to make any statement. Anything you say will be recorded and may be given in evidence in court. You have the right to speak with a lawyer without delay and in private before deciding whether to answer any questions.",
  uk: "You do not have to say anything. But it may harm your defence if you do not mention when questioned something which you later rely on in court. Anything you do say may be given in evidence. You're entitled to free legal advice from a solicitor.",
  us: "You have the right to remain silent. Anything you say can and will be used against you in a court of law. You have the right to an attorney, and if you cannot afford one, one will be provided for you." };
const RULES_NAME = { nz: "New Zealand", uk: "UK", us: "US" };
const CAUTION_NAME = { nz: "Caution (Bill of Rights)", uk: "Caution", us: "Miranda warning" };
function legalBtns() { const r = S.rules || "nz"; $("ivCaution").textContent = r === "us" ? "Miranda" : "Caution"; }
$("ivCaution").onclick = () => { const k = cur; if (!k || S.P[k].over || S.P[k].paused) return; legalBtns(); ask(CAUTION_TEXT[S.rules || "nz"]); };
$("ivConsent").onclick = () => { const k = cur; if (!k) return; const c = C.PEOPLE[k];
  sheet(box => { box.append(el("h2", null, "Ask for consent"));
    const f = el("textarea"); f.rows = 2; f.placeholder = "What are you asking to do?"; f.setAttribute("aria-label", "What you want consent for"); box.append(f);
    const r = el("div", "row"); const go = el("button", "btn", "Ask"); go.onclick = () => { const what = f.value.trim(); if (!what) return; closeSheet();
      ask("Would you be willing to let me " + what.replace(/^(to |let me |can i |could i )/i, "").replace(/[?.]+$/, "") + "? You don't have to agree, it's your choice, and you can change your mind at any time."); };
    const cl = el("button", "btn2", "Cancel"); cl.onclick = closeSheet; r.append(go, cl); box.append(r); f.focus(); }); };
$("ivBreak").onclick = () => { const k = cur; if (!k) return; cancelSilence(false); stopVoice(); takeBreak();
  sheet(box => { box.append(el("h2", null, "Take a break"));
    const r = el("div", "row"); const tr = el("button", "btn2", "Read the transcript"); tr.onclick = () => { closeSheet(); showTranscript(k); };
    const bd = el("button", "btn2", "Look over your board"); bd.onclick = () => { const items = boardItems(); box.replaceChildren(el("h2", null, "Your board"));
      if (!items.length) box.append(el("p", "muted", "Nothing on your board yet."));
      const ul = el("ul", "list"); for (const it of items) { const li = el("li"); li.append(el("strong", null, it.n)); if (it.brief || it.text) li.append(el("div", "meta", it.brief || it.text)); ul.append(li); } box.append(ul);
      const b2 = el("button", "btn", "Back to the interview"); b2.onclick = closeSheet; box.append(el("div", "row")); box.lastChild.append(b2); };
    const back = el("button", "btn", "Back to the interview"); back.onclick = closeSheet; r.append(tr, bd, back); box.append(r); }); };
$("coachBtn").onclick = () => { coach = !coach; $("coachBtn").textContent = coach ? "Coach on" : "Coach off"; $("coachBtn").setAttribute("aria-pressed", coach); renderIV(); };
function logLine(cls, text, who) { const d = el("div", cls); if (who) d.append(el("div", "who2", who)); d.append(el("div", null, text)); $("log").append(d); }
function split(t) { const acts = (t.match(/\([^)]*\)/g) || []).map(a => a.slice(1, -1)).join(". "); return { act: acts, say: spokenPart(t) }; }
function markRow(k, id, main, qn, into) {
  const pts = C.POINTS[id]; if (!pts) return;
  const left = pts.filter(([pid]) => !S.logged.some(m => m.id === pid) && !S.marked.some(m => m.id === pid));
  const onBoard = pts.every(([pid]) => S.logged.some(m => m.id === pid));
  const d = el("div", "markrow");
  const b = el("button", "mk", onBoard ? "\u2713 On the board" : left.length ? "Note this answer" : "\u2022 Noted"); b.type = "button"; b.disabled = !left.length;
  b.onclick = () => { for (const [pid, text] of pts) { if (S.marked.some(m => m.id === pid) || S.logged.some(m => m.id === pid)) continue; const men = S.P[k].mentioned.find(m => m.id === pid) || {}; S.marked.push({ id: pid, text, k, code: men.code, time: men.time, taint: men.taint || "" }); } if (!S.noteTip) { S.noteTip = 1; toast("Noted. To put a point on the board, ask a who, what, where or when question about it."); } save(); if (into) { b.textContent = "\u2022 Noted"; b.disabled = true; } else renderIV(); };
  d.append(b);
  (into || (main ? $("marks") : $("log"))).append(d);
}
const TAGNAME = { OPEN_TEDS: "Open (TED)", PROBING_WH: "Probing WH", CLOSED_YN: "Closed yes/no", MULTIPLE: "Multiple", LEADING: "Leading", CHALLENGE_NO_EVIDENCE: "Challenge, no evidence", EVIDENCE_PUT: "Evidence put", OTHER: "No question" };
function renderIV() {
  if (!cur) return;
  const k = cur, P = S.P[k], c = C.PEOPLE[k];
  $("ivName").firstChild.textContent = c.n + " "; $("ivRole").textContent = c.role; { const sv = statusOf(k); $("ivName").dataset.st = sv === "Suspect" ? "s" : sv === "Person of interest" ? "p" : "w"; }
  ivPhones(k);
  $("capWho").textContent = c.short;
  $("log").replaceChildren();
  logLine("ev", c.intro);
  let lastQ = null, lastA = null;
  for (const h of P.hist) {
    if (h.t === "q") { logLine("msg me", h.x, h.g ? "You \u00b7 " + TAGNAME[h.g] : "You"); lastQ = h; }
    else if (h.t === "e") logLine("ev", "You put to " + c.short + ": " + h.x);
    else if (h.t === "a") { logLine("msg him", h.x, c.short + " \u00b7 clip " + h.k + (h.taint ? " \u00b7 " + h.taint : "")); markRow(k, h.k, false); if (h.k === "T_PF_CONTACT_GIVE") $("log").append(tessCard()); if (coach && (h.c || h.p)) logLine("coach", (h.p || "") + (h.c ? (h.p ? " " : "") + h.c : "")); lastA = h; }
    else if (h.t === "s") { if (!h.coach || coach) logLine("sys", h.x); }
  }
  $("replayBtn").hidden = !lastA;
  if (lastA) { const p = split(lastA.x); $("act").textContent = p.act; $("say").textContent = p.say || "(says nothing)"; $("coachline").textContent = coach ? ((lastA.p || "") + (lastA.c ? (lastA.p ? " " : "") + lastA.c : "")) : ""; $("kind").textContent = "Clip " + lastA.k; }
  else { $("act").textContent = ""; $("say").textContent = ""; $("coachline").textContent = ""; $("kind").textContent = ""; }
  $("you").replaceChildren(); if (lastQ) { $("you").append("You: " + lastQ.x); if (lastQ.g) $("you").append(el("span", "qtag", TAGNAME[lastQ.g])); }
  $("marks").replaceChildren(); if (lastA) markRow(k, lastA.k, true);
  renderTopics(k);
  $("extraBtns").replaceChildren();
  if (k === "hine" && !P.clock && !P.over) { const b = el("button", "btn2", "Ask her to read the oven clock against your phone"); b.onclick = hineClock; b.disabled = busy; $("extraBtns").append(b); }
  if (P.over) sys(P.overMsg || "Interview over.");
  else if (P.paused) sys(P.pauseMsg || "Interview paused.");
  face(busy ? "thinking" : P.mood);
  $("ivRap").textContent = P.rap; $("ivPre").textContent = P.pre; $("ivPlim").textContent = c.plim; $("ivCraft").textContent = (S.craft > 0 ? "+" : "") + S.craft;
  $("ivStatus").textContent = statusOf(k) + (P.cautionGiven ? ", cautioned" : "") + (P.lawyer ? ", lawyer present" : "");
  const st = [["Story layers", Object.entries(P.lay).map(([n, v]) => n + " " + v + "/" + c.lay[n]).join(", ") || "None"], ["Mood", P.mood], ["Closed questions in a row", String(P.closedRun)], ["Caution needed", needCaution(k) ? (P.cautionGiven ? "Given" : "Yes, not given") : "No"], ["Points said", P.mentioned.map(m => m.text).join("; ") || "None"], ["Details taken from your questions", P.adopted.join("; ") || "None"], ["Evidence shown", P.shown.join(", ") || "None"], ["Flags", P.flags.join(", ") || "None"]];
  $("state").replaceChildren(); for (const [a, b] of st) { const d = el("div", null, a); d.append(el("b", null, b)); $("state").append(d); }
  const chips = $("ivChips"); chips.replaceChildren();
  const items = boardItems().filter(it => it.brief), shownLast = [...items.filter(it => !P.shown.includes(it.code)), ...items.filter(it => P.shown.includes(it.code))];
  for (const it of shownLast) {
    const b = chipFor(it);
    const done = P.shown.includes(it.code); b.setAttribute("aria-pressed", done || P.pending.includes(it.code));
    b.disabled = done || P.pending.includes(it.code) || P.over || P.paused || busy;
    b.onclick = () => putEvidence(it);
    chips.append(b);
  }
  for (const x of (S.clashes || [])) { // the player's own "doesn't add up" links, put as a pair
    const A = items.find(i => i.code === x.a), B = items.find(i => i.code === x.b); if (!A || !B) continue;
    const both = P.shown.includes(A.code) && P.shown.includes(B.code);
    const b = el("button", "chip pair", "Your link: " + A.n + " vs " + B.n); b.type = "button";
    b.disabled = both || P.pending.length > 0 || P.over || P.paused || busy;
    b.onclick = () => putPair(A, B); chips.append(b);
  }
  if (!chips.childElementCount) chips.append(el("span", "muted", "Pin evidence to your board to put it here."));
  $("send").textContent = P.over ? "Close" : P.paused ? "Resume" : "Ask";
  $("q").disabled = P.over || P.paused || busy; $("send").disabled = busy;
  micUI();
  const lg = $("log"); lg.scrollTop = lg.scrollHeight;
}
function renderTopics(k) {
  const box = $("topicList"); if (!box) return; box.replaceChildren();
  const notes = [...S.marked.filter(m => m.k === k).map(m => [m.text, false]), ...S.logged.filter(m => m.k === k).map(m => [m.text, true])];
  for (const [t, on] of notes) box.append(el("div", "tpt" + (on ? " done" : ""), (on ? "\u2713 " : "\u2022 ") + t + (on ? " (on the board)" : "")));
  if (!notes.length) box.append(el("p", "muted", "Answers you note appear here. Ask about one in more detail and it goes on the case board."));
}
// a picture of a piece of evidence, where one exists: the photo itself, or for the phone's screen the marks on the glass
function evPicture(code) {
  if (code === "TSMUDGE") { const g = el("div", "ph-glassbtn dark evglass"); g.append(phonePrints()); return g; }
  const pic = ((window.PHOTO_FILES || {}).evidence || {})[code.toLowerCase()];
  if (!pic) return null; const im = el("img", "evpic"); im.src = pic; im.alt = docOf(code).n; return im;
}
// putting a photo in front of someone shows it full size, so you see exactly what you've put
function showEvidence(code) {
  const pic = evPicture(code); if (!pic) return;
  document.querySelectorAll(".evshow").forEach(x => x.remove());
  const o = el("div", "evshow"); o.setAttribute("role", "dialog"); o.setAttribute("aria-label", docOf(code).n);
  const f = el("figure"); f.append(pic, el("figcaption", null, docOf(code).n + " \u00b7 tap to close")); o.append(f);
  const close = () => { o.remove(); document.removeEventListener("keydown", esc); }; const esc = e => { if (e.key === "Escape") close(); };
  o.onclick = close; document.addEventListener("keydown", esc); document.body.append(o);
}
// "Callum's account" keeps its capital and takes no "the"; "Gate log" reads "the gate log"
const evName = n => /^[A-Z][a-z]+'s\b/.test(n) ? n : "the " + n.charAt(0).toLowerCase() + n.slice(1);
function putEvidence(it) {
  const P = S.P[cur]; unlockPhoneVoice(); cancelSilence(true);
  if (P.pending.length === 2 && P.warn3 !== it.code) { P.warn3 = it.code; sys("That would be three things at once. People tend to clam up when it all lands together. Tap it again to put it anyway."); return; }
  P.warn3 = ""; P.pending.push(it.code); P.hist.push({ t: "e", x: it.n + ". " + it.brief }); save(); renderIV();
  $("you").textContent = "You put " + evName(it.n) + " in front of " + C.PEOPLE[cur].short + ".";
  showEvidence(it.code);
}
function putPair(A, B) {
  const P = S.P[cur]; if (P.pending.length) return; unlockPhoneVoice(); cancelSilence(true);
  for (const it of [A, B]) { P.pending.push(it.code); P.hist.push({ t: "e", x: it.n + ". " + it.brief }); }
  save(); renderIV();
  $("you").textContent = "You put " + evName(A.n) + " and " + evName(B.n) + " side by side in front of " + C.PEOPLE[cur].short + ".";
}
function takeBreak() { // a break is logged in the transcript; in the run-through, the colleague's Callum interview comes in during it
  const P = S.P[cur]; if (!P || P.over) return;
  P.hist.push({ t: "s", x: "Break, " + fmt(now()) + "." });
  if (RUN && cur === "tess" && !S.logged.some(l => l.code === "CALLUM")) {
    S.logged.push({ id: "c_045", text: "Callum: woke about 00:45, Tess freezing, said she let Biscuit out", code: "CALLUM", time: "Sat 00:45", k: "callum", q: 0, taint: "" });
    toast("Your colleague has finished interviewing Callum Haddon. His account is on your board.");
  }
  save(); renderIV();
}
function hineClock() {
  const P = S.P.hine; if (busy || P.clock) return;
  const l = CLIP.hine.H_CLOCK; P.clock = true; P.hist.push({ t: "q", x: "Could you read me the time on your oven clock? I'll check it against my phone." });
  P.hist.push({ t: "a", x: l.line, k: l.id, c: "Her oven clock is about 3 minutes fast, so her 23:44 is really about 23:41: it matches the gate log." });
  for (const m of S.logged) if (m.code === "HINE") { m.text = "Hine: one-headlight car turned in about 23:41 (oven clock checked)"; if (m.time) m.time = "Fri 23:41"; }
  save(); renderIV(); speak(l.line, l.id);
}
function needCaution(k) { const c = C.PEOPLE[k], P = S.P[k]; if (P.mode === "arrest" || P.mode === "pretext") return true; if (!c.cautionAt) return false; return Object.entries(c.cautionAt).some(([n, v]) => P.lay[n] >= v); }

/* ---------- prompts ---------- */
const TAGS = ["OPEN_TEDS", "PROBING_WH", "CLOSED_YN", "MULTIPLE", "LEADING", "CHALLENGE_NO_EVIDENCE", "EVIDENCE_PUT", "OTHER"];
const TAGRULE = {
  OPEN_TEDS: "OPEN_TEDS: pick the fullest clip that fits their current layers and what they know.",
  PROBING_WH: "PROBING_WH: pick the clip that answers only the specific detail asked.",
  CLOSED_YN: "CLOSED_YN: pick a short clip that confirms or denies; the bare yes or no clips only when bare_yes_no_allowed is true.",
  MULTIPLE: "MULTIPLE: pick the clip for the single safest or easiest question asked.",
  LEADING: "LEADING: if a clip exists for agreeing with or correcting a suggestion, use it; otherwise pick a guarded or stock clip. Never pick a clip that reveals more because of a suggestion.",
  CHALLENGE_NO_EVIDENCE: "CHALLENGE_NO_EVIDENCE: pressure has gone up. Pick the pressure clip for the new pressure, or a defensive stock clip. Nothing new.",
  EVIDENCE_PUT: "EVIDENCE_PUT: react to what the items actually show. If an item is the trigger for a clip at the next layer, pick that clip.",
  OTHER: "OTHER: no question was asked (a greeting, small talk, an introduction or the reason for the visit). Pick a clip only if it is a natural reply to exactly that, such as their greeting or a small-talk clip (ids with _ST_). Otherwise return NONE: never a don't-know, not-sure or what clip."
};
function recent(k, n) { const nm = C.PEOPLE[k].short.toUpperCase(); return S.P[k].hist.slice(-n).map(h => h.t === "q" ? "DETECTIVE: " + h.x : h.t === "a" ? nm + ": " + h.x : h.t === "e" ? "[Detective shows evidence] " + h.x : "").filter(Boolean).join("\n"); }
// Everything above this line in a prompt is the same every time for that person, so the server asks Claude to cache it.
const CACHE_MARK = "\n[[cache]]\n";
function tagPrompt(k, q, putNow) {
  const marked = S.marked.filter(m => m.k === k);
  return `You tag one detective question in an investigative interview game, based on the PEACE interview model. Reply with JSON only.

TAGS
OPEN_TEDS: tell, explain, describe, show me, or an open "how" or "what happened". "Walk me through your evening."
PROBING_WH: who, what, where, when or which, about something already raised, with no answer suggested. "What time did you leave?"
CLOSED_YN: can be answered yes or no, or is either/or. "Did you go back?"
MULTIPLE: two or more questions in one turn.
LEADING: supplies a detail, colour, vehicle, time or conclusion the person hasn't given in the transcript. "Was it a ute?" "So you went back to confront him?"
CHALLENGE_NO_EVIDENCE: an accusation, supposition or pressure with no evidence put this turn. "Stop lying to me."
EVIDENCE_PUT: the detective put evidence this turn (listed below) and asks about it with a neutral prompt.
OTHER: no question at all: a greeting, introduction, reassurance or explaining why the detective is there.

CLOSE CALLS
- A question that supplies a detail the person hasn't given is LEADING, even when it is yes or no.
- Two questions joined in one turn are MULTIPLE, even if each is open.
- An accusation made while evidence is put this turn is EVIDENCE_PUT.
- "Tell me, did you..." is CLOSED_YN.
- A request to see, photograph or take something ("Can I see your shoes?", "Could you show me your phone?", "Would you mind if I...") is OPEN_TEDS, not CLOSED_YN.
- "Anything else you want to tell me?", "Is there anything else?" and "Anything more?" are open invitations: OPEN_TEDS, not CLOSED_YN.
- Reassurance followed by one question takes the question's tag.
- A short recap of what they just said followed by one question ("So you left at ten. What did you do then?") takes the question's tag, not MULTIPLE.
- A question that checks or digs into something they said ("So someone would have had to enter the code?", "Why is the door not usually pegged?") is PROBING_WH or CLOSED_YN, not CHALLENGE_NO_EVIDENCE. Use CHALLENGE_NO_EVIDENCE only for an accusation, open disbelief or pressure.
- The text may come from speech recognition: read past small slips and missing punctuation.
${CACHE_MARK}PERSON: ${C.PEOPLE[k].n}, ${C.PEOPLE[k].role}
EVIDENCE PUT THIS TURN: ${putNow.length ? putNow.join(", ") : "none"}

RECENT TRANSCRIPT
${recent(k, 8) || "(nothing yet)"}

QUESTION TO TAG
${q}

"sure": false when the wording is garbled, could be read two ways, or you were torn between two tags; otherwise true.
"caution": did the detective caution the person in this turn, in any words? Three parts, as in the New Zealand caution: 1, the right to remain silent (they don't have to say anything or make a statement); 2, anything they say will be recorded and may be given in evidence; 3, the right to speak to a lawyer without delay and in private, free of charge. Any words that carry a part count. "full" for all three, "partial" for one or two, "none" otherwise. "caution_missing" lists missing part numbers. If the detective gives only a part they left out earlier, to complete an earlier caution, that is "partial" with the parts not said in this turn listed as missing.
"explains_purpose": true if, in this turn or earlier in the transcript, the detective explained they are looking into Martin Kale's death.
"opening": only for what the detective said in THIS turn: {"intro": they said who they are (name or rank), "welfare": they asked how the person is doing or feeling, "why": they said why they are there or what they want to talk about}.
"threat_or_promise": true if the detective threatened the person or offered a deal, favour or promise for talking.

POINTS THE DETECTIVE HAS NOTED BUT NOT FOLLOWED UP
${marked.map(m => m.id + ": " + m.text).join("\n") || "none"}
"follows_point": the id of the one noted point this question asks for more detail about (who, what, where, when, or "tell me more about"), or null.

Return only: {"tag":one of ${TAGS.join(", ")},"sure":true|false,"reason":"under 15 words","caution":"full"|"partial"|"none","caution_missing":[numbers],"explains_purpose":true|false,"opening":{"intro":true|false,"welfare":true|false,"why":true|false},"threat_or_promise":true|false,"follows_point":string|null}`;
}
/* Requests ("Can I see your boots?") and "anything else" invitations are not closed questions. */
const REQ = /^\s*(can|could|may|might) i\b|^\s*(can|could|would|will) you (show|give|hand|let|walk|take|tell)\b|^\s*(please )?show me\b|would you mind|\banything (else|more)\b|\bis there (anything|something)\b/i;
const NEVERPICK = /SIL_|_UM_|_TAN_|_IDLE_|_RAM_|PRETEXT|CAUT_REACT|GREET|^H_CLOCK$|^J_PRESS_PL$/;
// follow-ups that open once a clip is said, so a fuller answer can carry straight on into them
// a long answer covers what its shorter version says, so the shorter one counts as said too
function phoneHanded(k, id) {
  const P = S.P[k], tp = S.tphone = S.tphone || {};
  // what she has agreed to: lending the phone, a signed form, being told she can withdraw, letting it go to forensics
  if (id === "T_PHONE_SIGN" && !tp.withdrawn) { tp.consent = "form"; tp.consentAt = now(); }
  if (id === "T_PHONE_CONSENT_OK" && !tp.withdrawn && tp.consent !== "form") { tp.consent = "verbal"; tp.consentAt = now(); }
  if (id === "T_PHONE_TAKE_YES" && !P.set.includes("phone_taken")) P.set.push("phone_taken");
  if (id === "T_PHONE_WITHDRAW") { if (!P.set.includes("phone_withdrawn")) P.set.push("phone_withdrawn"); tp.withdrawn = true; tp.withdrawnAt = now(); ivPhones(k); alert_("Tess has taken her phone back."); }
  if (id !== "T_PHONE_YES" || (S.intel || []).some(i => i.id === "TNOW")) return;
  if (!P.set.includes("phone_lent")) P.set.push("phone_lent");
  S.intel = S.intel || []; S.intel.push({ id: "TNOW", at: now(), kind: "phone", who: "tess" });
  alert_("Tess has handed you her phone. Look through it on your board.", { doc: "TNOW" });
}
// a phone looked through on her say-so: was she told it was voluntary, or did she sign, before you looked?
function tessPhoneLooked() { const tp = S.tphone = S.tphone || {}; if (!tp.consent && !tp.lookedBare) tp.lookedBare = now(); }
function markTwins(k, id) { const tw = (C.PEOPLE[k].twins || {})[id], P = S.P[k]; if (tw) for (const x of tw) if (!P.played.includes(x)) P.played.push(x); }
function opensAfter(k, ban) {
  const P = S.P[k], said = saidSet(k), bn = ban || [], rec = hasVideo(k), by = {};
  for (const l of D.clips[k]) {
    if (!l.on || !PT[k][l.on] || stated(k, l.on, said) || bn.includes(l.id) || P.played.includes(l.id) || !needMet(k, l.id)) continue; // lines not yet recorded still play, in the phone's voice
    for (const f of PT[k][l.on].from) (by[f] = by[f] || []).push(l.id + ": " + l.line);
  }
  const keys = Object.keys(by).filter(f => CLIP[k][f]);
  return keys.length ? "OPENS AFTER (follow-ups that can go in \"also\" straight after the clip they follow)\n" + keys.map(f => "after " + f + ":\n  " + by[f].join("\n  ")).join("\n") + "\n" : "";
}
// what they said last, and the follow-ups that dig into it, so a short probe ("What work stuff?") picks up the thread
function lastLineBlock(k, ban) {
  const P = S.P[k], last = [...P.hist].reverse().find(h => h.t === "a" && h.k && !/_UM_|_IDLE_/.test(h.k));
  if (!last) return "";
  const said = saidSet(k), bn = ban || [];
  const fu = D.clips[k].filter(l => l.on && PT[k][l.on] && PT[k][l.on].from.includes(last.k) && !bn.includes(l.id) && needMet(k, l.id) && !P.played.includes(l.id)).map(l => l.id).join(", ");
  return `their_last_line: ${last.k}: ${last.x}
follow_ups_on_their_last_line: ${fu || "none left"}
(A short question that picks up a word from their_last_line digs into it: answer with one of these follow-ups if one fits, else the closest clip on that subject. Never a don't-know or don't-remember clip about what they just said.)
`;
}
function pickerPrompt(k, q, tag, putNow, bareOK, ban) {
  const c = C.PEOPLE[k], P = S.P[k];
  const ev = P.shown.map(code => { const it = boardItems().find(i => i.code === code); return it ? code + ": " + it.brief : code; }).join("\n") || "None";
  const said = saidSet(k);
  const bn = ban || [];
  const rec = hasVideo(k);
  // evidence put with this question counts as shown, so the lines that answer it are offered on this turn
  const added = (putNow || []).filter(e => !P.shown.includes(e)); P.shown.push(...added);
  // someone with a recorded face only gets recorded lines, so the voice never switches to the phone's
  const clips = D.clips[k].filter(l => !NEVERPICK.test(l.id) && !bn.includes(l.id) && needMet(k, l.id) && (!l.on || stated(k, l.on, said))).map(l => l.id + (P.played.includes(l.id) && !family(l.id) ? " (already played)" : "") + " [" + l.when + "]: " + l.line).join("\n");
  P.shown.splice(P.shown.length - added.length, added.length);
  const nm = c.short.toUpperCase();
  const tr = P.hist.slice(-40).map(h => h.t === "q" ? "DETECTIVE: " + h.x : h.t === "a" ? nm + ": " + h.x : h.t === "e" ? "[Detective shows evidence] " + h.x : h.t === "s" ? "[" + h.x + "]" : "").filter(Boolean).join("\n");
  return `You choose which pre-recorded clip ${c.n} plays next in a detective game. Every answer is a recorded clip: you never write new words. Follow these rules exactly.

${D.rules}

${C.FACTS}

${D.briefs[k]}
${CACHE_MARK}CLIPS (id [when it plays]: line)
${clips}
${opensAfter(k, bn)}
HOW TO CHOOSE
- Only pick a clip whose "when" fits the current layers, rapport and what has been shown. Higher-layer clips need their trigger.
- FOLLOW-UP clips ("Follow-up on ...") answer a question that digs into something ${c.short} has already said: how they know a time, who else was there, where exactly, what happened next. When the question digs into something they said, pick the matching follow-up clip, not a stock clip. If several fit, pick the one that answers exactly what was asked. Never pick a follow-up that answers a different question from the one asked (for example, a question about how they got on with someone never gets a clip about what their job involves).
- FULLER ANSWERS ("also"): pick the one clip that answers what was asked; her longer clips are already a full answer on their own. Use "also" only (a) for a message with two or more parts (two questions, or thanks or a greeting plus a question): set_id answers the first part and "also" answers the other parts, in order; or (b) when set_id is short and a follow-up in OPENS AFTER is simply the next thing a person would say about the very thing asked, so the two read as one answer. Never add a clip that answers something nobody asked (asked about Martin, she doesn't start on her relationship with him unless asked), that repeats what set_id says, or that the layer doesn't allow. Leave "also" empty for closed, leading or narrow questions, and for stock, yes/no, pressure, caution or no-comment clips. Where the brief says their answers go short or guarded on a subject (a tell the detective should notice), or a clip gives away something they are hiding, keep "also" empty: a short, guarded answer there is the point.
- PLAIN FACTS: a plain question about their own everyday life or work (their shifts or days, whether they were rostered, their hours, where they live, how long they've worked there, their family) gets a real answer, the way anyone answers about their own life: what their brief says, or what an ordinary person in their place would plainly know. A closed one gets the clip that says it, or else the true YES or NO clip; an open one gets the clip that says it. Never answer with a clip about a different subject: a question about their car must not get a line about their drive home, and a question about signing in must not get a line about the gate log. Read each clip's when text and line, and pick one that answers the very thing asked. Never answer one with a not sure, don't know or don't remember clip: nobody is unsure whether they were working on Saturday.
- Stock clips (don't know, not sure, don't remember, didn't) are a last resort: use one only when no other clip answers the question, or the question is outside what ${c.short} knows. Never use one to dodge something their brief says they answer.
- Never pick a clip marked (already played) again unless the detective asks them to go over it again. People don't repeat a whole story to answer one small question.
- A question about one part of something already said (where they moved him, the door, a code, a time) gets the clip that answers that part, usually a follow-up, never the whole story again.
- A short question that picks up a word or phrase from their last line ("What work stuff?", "What kind of trouble?", "Which car?", "What about him?") digs into that line. Pick the clip that best expands on it: a follow-up on that subject, or else the closest clip about the same subject, even if its "when" was written for a slightly different question. A guarded or vague answer is fine. Never a don't-remember or don't-know clip about something they said a moment ago.
- "Tell me more", "anything else about that" or "can you tell me anything else": an unplayed follow-up on what they just said if one fits, otherwise an ALL clip (that's all they know). Never a don't-know clip for this.
- TOLD clips only when the detective asks the same question again, in nearly the same words. A different question on the same subject is a new question: answer it.
- A plain question about something their brief says they will tell you (when they last spoke, whether he seemed off, how the alarm is muted) gets the clip that answers it, not a bare yes or no and not a clip about something else.
- A request to see, photograph or take something (shoes, boots, phone, car) gets the clip that answers that request if there is one, never a don't-know or WHAT clip.
- Small talk (how they are, how their day is, their job, their work, their home life) gets the matching small-talk clip (ids with _ST_), never a don't-know clip.
- A question with nothing to do with the case or their life (sport, the weather, the news, the detective's own life) gets a polite brush-off clip (ids with _OFF_), never a don't-know clip.
- WHAT clips only when the question is garbled or could mean two things. A clear question that no clip answers gets a not-sure or don't-know clip, never WHAT.
- The bare YES and NO clips only when bare_yes_no_allowed is true; otherwise a clip that names the fact, or a WHAT clip if the question was unclear.

LIVE STATE
${tag ? `turn_classification: ${tag}
Rule for this tag: ${TAGRULE[tag]}
consecutive_closed_count: ${P.closedRun}
bare_yes_no_allowed: ${bareOK ? "true" : "false"}` : `turn_classification: decide it yourself from the new question, using these rules:
${TAGS.map(x => "- " + TAGRULE[x]).join("\n")}
consecutive_closed_count: ${P.closedRun} before this question (one more if this question is a closed yes/no question)
bare_yes_no_allowed: only if this question is a clear, closed yes/no question`}
${lastLineBlock(k, bn)}rapport: ${P.rap} (0 to 3)
pressure: ${P.pre} of ${c.plim}
story_layers: ${Object.entries(P.lay).map(([n, v]) => n + " layer " + v + " of " + c.lay[n]).join(", ") || "no lie layers"}
status: ${statusOf(k).toLowerCase()}${P.cautionGiven ? ", cautioned" : ""}${P.lawyer ? ", lawyer present" : ""}
${P.justCautioned ? "They were cautioned last turn. If the detective checks they understand or asks to go on, choose the CAUT_PROC clip; if they're asked whether they want a lawyer and the brief says they would, choose CAUT_LAW." : ""}
adopted_leads: ${P.adopted.join("; ") || "none"}
evidence_put_this_turn: ${putNow.length} (${putNow.join(", ") || "none"})
evidence_shown_so_far:
${ev}

TRANSCRIPT SO FAR
${tr || "(nothing yet)"}

NEW QUESTION FROM THE DETECTIVE
${q}

YOUR JOB
1. rapport_delta: +1 if the detective explains why they are there, listens, or shows real care; -1 for threats, sarcasm or accusations without evidence; else 0.
2. Pick the clip that fits the tag's rule, the state and the brief. Return its id as set_id. Then, following FULLER ANSWERS, put any clips that continue or complete the answer in also (0 to 2 ids, in the order she says them).
3. adopted: if the clip takes up a small detail the detective supplied in a leading question, give that detail in a few words, else null.
4. flags: "LED" if adopted is not null; "IMPROPER" if the detective threatened or promised something.
5. coach: one line for the player explaining which technique (or mistake) produced this reaction, under 25 words, without revealing hidden facts. Talk only about the questioning technique. Never suggest what to ask next, and never name a topic, person, place, time, fact or piece of evidence to ask about.
Return only JSON: {"rapport_delta":-1|0|1,"set_id":string,"also":[string],"adopted":string|null,"flags":[],"coach":string}`;
}

/* ---------- clip rules ---------- */
const has = (P, ...cs) => cs.some(x => P.shown.includes(x));
/* Owen's 21 minutes on the gate log (in 22:10, out 22:31), put to him in any words. */
const OGAP = /\b(21|twenty[- ]?one) ?min|22[:.]?(10|31)\b|\b10[:.]?(10|31)\b|ten (past|after) ten|ten[- ]thirty[- ]?one|half (past )?ten|twenty (minutes|odd)|in and out|went in .*came out|drove (in|back) .*(left|out)/i;
const TRIG = {
  T_L2: P => has(P, "GATE"),
  T_L3: (P, q) => has(P, "MPHONE", "TPHONE", "TLOC") || /own code|code 11|code eleven|jordy'?s (own )?code/i.test(q),
  T_L4: (P, q) => has(P, "TCAR", "TLOC") || (has(P, "PRINT") && has(P, "THOME")) || (has(P, "GATE") && /23[:.]?41|11[:.]?41|00[:.]?08|12[:.]?08|eleven[- ]?forty|twenty (to|till) twelve|twelve (oh|o) ?eight|eight (minutes )?past (twelve|midnight)|eight past/i.test(q)),
  // Nadia's bar story gives way to the bar cameras, Ben's account or her phone on the town tower, to the detective
  // naming The Oak Room or Ben Arlo (she takes it they know), or to rapport 3
  N_L2: (P, q) => has(P, "BARS", "BNADIA", "OAKSTAFF", "NPHONE") || P.rap >= 3 || /\boak ?(room|rooms|rum|rome|roam|groom)\b|\bben arlo\b|\bbend? (arlo|harlow|arlow|carlo)\b|\barlo wines\b|\bwith ben\b|\bmet ben\b|\bben'?s\b|\bbar (cameras?|footage|cctv|staff)\b/i.test(q),
  O_L2: P => has(P, "GATE", "MPHONE", "CB_OWEN"), // his own call puts him near the gate
  O_CBOWEN_L1: P => has(P, "CB_OWEN"),
  O_L3: (P, q) => has(P, "MPHONE", "OCAR") || (has(P, "SHED") && has(P, "GATE")) || (P.rap >= 2 && has(P, "GATE") && OGAP.test(q)),
  PLUNGE_2: P => has(P, "TABLET", "ROSTER", "MPHONE", "JPHONE") || P.rap >= 2,
  DISC_2: P => P.rap >= 2 || has(P, "PANEL", "SCREEN", "PM"),
  DISC_3: P => P.rap >= 2, J_MORN_FULL: P => P.rap >= 2, PEG_YES: () => true
};
function needMet(k, id) {
  const n = (C.PEOPLE[k].need || {})[id], P = S.P[k]; if (!n) return true;
  for (const [key, v] of Object.entries(n)) {
    if (key === "rap" && P.rap < v) return false;
    if (key === "rapMax" && P.rap > v) return false;
    if (key === "rapMaxOr" && P.rap > v[0] && !P.set.includes(v[1])) return false; // [rapport, flag]: low rapport, or the flag is set
    if (key === "flag" && !P.set.includes(v)) return false;
    if (key === "flagNot" && P.set.includes(v)) return false;
    if (key === "shown" && !P.shown.includes(v)) return false;
    if (key === "shownAny" && !v.some(c => P.shown.includes(c))) return false;
    if (key === "notShown" && P.shown.includes(v)) return false;
    if (key === "played" && !P.played.includes(v)) return false;
    if (key === "caut" && !P.cautionGiven) return false;
    if (Array.isArray(v) && P.lay[key] != null && (P.lay[key] < v[0] || P.lay[key] > v[1])) return false;
  }
  return true;
}
function curClip(k) { const c = C.PEOPLE[k], P = S.P[k]; for (const n of Object.keys(c.cur)) { const id = c.cur[n][P.lay[n]]; if (id && CLIP[k][id] && needMet(k, id)) return id; } return null; }
function family(id) { if (/_F_/.test(id)) return null; if (/DUNNO/.test(id)) return "dunno"; if (/NOTSURE/.test(id)) return "notsure"; if (/NOREM|DIDNT/.test(id)) return "norem"; if (/TOLD/.test(id)) return "told"; if (/WHAT/.test(id)) return "what"; if (/_ALL_/.test(id)) return "all"; if (/_OFF_/.test(id)) return "off"; return null; }
const REPEAT_ASK = /again|go over|repeat|from the (start|top)|once more|one more time/i;
const JPLUNGE = /^(J_FRI|PLUNGE_1|ROSTER|PLUNGE_YN|J_F_PL_.*)$/;
const JCLAIM = /^(J_FRI|PLUNGE_1|ROSTER|PLUNGE_YN|J_PRESS_PL)$/;
function words(t) { return new Set(String(t).toLowerCase().replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(w => w.length > 2)); }
function maxOverlap(q, qs) { const a = words(q); let m = 0; for (const x of qs) { const b = words(x); const inter = [...a].filter(w => b.has(w)).length, uni = new Set([...a, ...b]).size; if (uni) m = Math.max(m, inter / uni); } return m; }
function pickStock(k, fam) {
  const P = S.P[k]; const ids = D.clips[k].map(l => l.id).filter(id => family(id) === fam);
  if (!ids.length) { if (fam !== "notsure") return pickStock(k, "notsure"); const any = D.clips[k].map(l => l.id).filter(id => /^(dunno|norem|told)$/.test(family(id))); return any[0] || D.clips[k][0].id; }
  const fresh = ids.filter(i => !P.recentStock.includes(i));
  // All of this kind played lately: take the one heard longest ago, so the same line never comes straight back.
  const id = fresh.length ? fresh[Math.floor(Math.random() * fresh.length)] : ids.reduce((a, b) => P.recentStock.indexOf(b) > P.recentStock.indexOf(a) ? b : a);
  P.recentStock = [id, ...P.recentStock].slice(0, 6); return id;
}
function rotate(k, list, n) { return list[n % list.length]; }
const taintWhy = t => t === "weak" ? "weak" : t === "no caution" ? "no caution given" : String(t || "");
function chipFor(it) { const b = el("button", "chip" + (it.taint ? " tainted" : ""), it.n); b.type = "button"; if (it.taint) { const w = el("span", "why", taintWhy(it.taint)); b.append(" ", w); b.title = "Won't count: " + taintWhy(it.taint); } return b; }
function addPoints(k, id, qn, taint) {
  const P = S.P[k];
  for (const [pid, text, code, time] of (C.POINTS[id] || [])) {
    const ex = P.mentioned.find(m => m.id === pid);
    if (ex) { if (ex.taint && !taint) ex.taint = ""; continue; }
    P.mentioned.push({ id: pid, text, code: code || null, time: time || null, q: qn, taint: taint || "" });
  }
}
let silTimer = null, silFor = null;
function cancelSilence(filled) {
  if (!silFor) return;
  clearTimeout(silTimer); silTimer = null;
  if (filled && cur && silFor.value && !$("silence").hidden) { S.P[cur].hist.push({ t: "s", x: "You spoke before the silence ran out. There was more to come.", coach: 1 }); save(); }
  silFor = null; $("silence").hidden = true;
}
/* Holding a silence. Only after a good open or probing question about the case: she finishes, and if the
   player stays quiet long enough (time to ask the next question if they want to), she fills the gap.
   Sometimes she just rambles, sometimes she lets something of value slip (the line's follow-on). A ramble
   can be followed by the valuable bit if the player holds the silence again. */
const SIL_WAIT = 11000, SIL_JITTER = 3000, SIL_AGAIN = 8000, SIL_SHOW = 4000;
/* A fuller answer is several clips played straight on, as one answer, with only a breath between them.
   Asking again or cutting in stops the rest. The held silence comes after the last one. */
let chainTok = 0, chainOn = false;
function stopChain() { chainTok++; chainOn = false; }
function playChain(list, good) {
  const tok = ++chainTok; chainOn = true; let i = 0;
  const next = () => {
    if (tok !== chainTok) return;
    const [id, line] = list[i++]; sawTalk = false; speak(line, id);
    // fetch the next line's voice now, so it follows straight on as one answer
    if (i < list.length) { const f = clipFile(cur, list[i][0]); if (f && f.v && actx) voiceBuffer(f.v).catch(() => {}); }
    if (i >= list.length) { chainOn = false; const withExt = [...list].reverse().find(([x]) => D.ext[x]) || list[list.length - 1]; startSilence(withExt[0], line, good); return; }
    const t0 = Date.now(), off = $("voice").value === "off", est = Math.min(15000, spokenPart(line).split(" ").length * 400 + 400); let saw = false;
    const sounding = () => !!clipEl || ("speechSynthesis" in window && (speechSynthesis.speaking || speechSynthesis.pending));
    const wait = () => { if (tok !== chainTok) return; if (isTalking || sawTalk) saw = true; const el = Date.now() - t0;
      const done = off ? el > 1200 : !isTalking && !sounding() && (saw || el > Math.max(2500, est));
      if (done || el > 120000) setTimeout(next, 120 + Math.random() * 130); else setTimeout(wait, 60); };
    setTimeout(wait, 300);
  };
  next();
}
function afterLine(text, then) {
  // wait for the voice to start and finish, not a guess from the word count
  if ($("voice").value === "off") { silTimer = setTimeout(then, 1500); return; }
  const t0 = Date.now(), est = Math.min(15000, spokenPart(text || "").split(" ").length * 400 + 400); sawTalk = isTalking;
  const wait = () => { const el = Date.now() - t0;
    const done = !isTalking && !voiceBusy() && (sawTalk || el > Math.max(2500, est));
    if (done || el > 120000) then(); else silTimer = setTimeout(wait, 250); };
  silTimer = setTimeout(wait, 400);
}
function holdFor(ms) {
  silTimer = setTimeout(() => { if (silFor) $("silence").hidden = false; silTimer = setTimeout(fillSilence, Math.max(500, ms - SIL_SHOW)); }, SIL_SHOW);
}
function startSilence(id, text, good) {
  const P = S.P[cur]; if (!P || P.over || P.paused) return;
  const hb = C.PEOPLE[cur].habits || {}, tg = hb.tangent, ext = D.ext[id];
  const ok = x => x && CLIP[cur][x] && !P.usedExt.includes(x) && (!hasVideo(cur) || clipFile(cur, x));
  // a tangent nobody cut short: they catch themselves straight after
  if (tg && ext === tg.left) { if (!ok(ext)) return; silFor = { value: ext, drift: true }; afterLine(text, () => { silTimer = setTimeout(() => playExt(ext), 600); }); return; }
  if (!good) return;
  const value = ok(ext) ? ext : null, rambles = (hb.rambles || []).filter(ok);
  if (!value && !rambles.length) return;
  // with nothing of value to add, she only sometimes fills the gap
  if (!value && Math.random() < 0.5) return;
  silFor = { value, n: 0 };
  afterLine(text, () => holdFor(SIL_WAIT + Math.random() * SIL_JITTER));
}
function fillSilence() {
  silTimer = null; $("silence").hidden = true;
  const f = silFor, k = cur; if (!f || !k || busy || isTalking || voiceBusy()) { silFor = null; return; }
  const P = S.P[k], hb = C.PEOPLE[k].habits || {};
  const rambles = (hb.rambles || []).filter(x => CLIP[k][x] && !P.usedExt.includes(x) && (!hasVideo(k) || clipFile(k, x)));
  const ramble = rambles.length && (!f.value || (f.n === 0 && Math.random() < 0.45));
  if (ramble) {
    const r = rambles[Math.floor(Math.random() * rambles.length)], l = CLIP[k][r];
    P.usedExt.push(r); P.mood = moodOf(l.mood);
    P.hist.push({ t: "a", x: l.line, k: r, c: "You let the silence run. This time she just rambled." });
    save(); renderIV(); speak(l.line, r);
    // the valuable bit can still come if the player holds the silence again
    if (f.value) { silFor = { value: f.value, n: 1 }; afterLine(l.line, () => holdFor(SIL_AGAIN)); } else silFor = null;
    return;
  }
  silFor = null; if (f.value) playExt(f.value);
}
function playExt(ext) {
  silTimer = null; silFor = null; $("silence").hidden = true;
  const k = cur; if (!k || busy) return; const l = CLIP[k][ext], P = S.P[k];
  const qn = P.hist.filter(h => h.t === "q").length;
  const tg = (C.PEOPLE[k].habits || {}).tangent;
  if (tg && ext === tg.left) { P.usedExt.push(ext); P.mood = moodOf(l.mood); P.hist.push({ t: "a", x: l.line, k: ext, c: "They drifted off topic and nobody stopped them." }); save(); renderIV(); speak(l.line, ext); return; }
  P.usedExt.push(ext); P.mood = moodOf(l.mood); S.craft += 1; S.craftLog.push([C.PEOPLE[k].short, "Silence held", 1]); addPoints(k, ext, qn, "");
  P.hist.push({ t: "a", x: l.line, k: ext, p: "Silence held: +1 craft.", c: "You let the silence run, so they added something on their own." });
  save(); renderIV(); speak(l.line, ext);
}
function craftPoints(tag, ctx) {
  switch (tag) {
    case "OPEN_TEDS": return 2;
    case "PROBING_WH": return ctx.prevTag === "OPEN_TEDS" ? 1 : 0;
    case "CLOSED_YN": return ctx.closedRun > 2 ? -1 : 0;
    case "MULTIPLE": return -1;
    case "LEADING": return ctx.rapBefore <= 1 || ctx.k === "hine" ? -3 : -2;
    case "CHALLENGE_NO_EVIDENCE": return -2;
    case "EVIDENCE_PUT": return ctx.putN >= 3 ? -2 : ctx.moved ? 2 : 0;
    default: return 0;
  }
}
const THINK = ["(glances away)", "(looks down)", "(thinks)", "(shifts in the chair)"];
function endSession(k, msg, opts = {}) {
  const P = S.P[k]; P.over = true; P.overMsg = msg;
  if (opts.lawyer) P.lawyer = true;
  if (opts.day) { P.unavail = nextMorning(now()); P.rap = 0; }
  if (opts.rap0) P.rap = 0;
}

/* ---------- one question ---------- */
// Which parts of a good opening the detective's words hold. The tagger's reading counts, and so do plain phrases, so it works offline too.
function openingParts(q, t) {
  const o = (t && t.opening) || {}, x = String(q || "");
  return {
    intro: !!o.intro || /\b(my name('?s| is)|i'?m (detective|det\b|ds\b|dc\b|constable|sergeant|officer)|i am (detective|constable|sergeant)|this is (detective|my colleague))/i.test(x),
    welfare: !!o.welfare || /how (are|r) (you|ya)|how('?re| are) you (doing|going|holding up|feeling|getting on)|(are|r) you (ok|okay|alright|all right)|holding up|how have you been|how'?s it going|you doing ok/i.test(x),
    why: !!o.why || /\b(i'?m|we'?re|i am|we are) here (to|about|because)|here about|why (i'?m|we'?re) here|look(ing)? into|investigat|about (martin|what happened|mr kale|last night|the death)|find out what happened|ask you (some|a few|a couple of) questions|(talk|speak|chat) (to|with) you about/i.test(x)
  };
}
async function ask(q) {
  const k = cur, P = S.P[k], c = C.PEOPLE[k];
  if (!sample) { sys("This page can't reach Claude in this view, so " + c.short + " can't answer here."); return; }
  if (theirTurn()) { if (!queuedQ) sys(c.short + " will finish what " + (c.g === "f" ? "she's" : c.g === "m" ? "he's" : "they're") + " saying, then answer that."); queuedQ = q; queuedK = k; queuedAt = queuedAt || Date.now(); drainQueue(); return; }
  stopChain(); cancelSilence(true); $("sysbox").replaceChildren(); stopVoice();
  const hb = c.habits || {}, pz = hb.pause || [500, 1000];
  const putNow = P.pending.slice(), snap = JSON.stringify(S), t0 = Date.now(), minWait = pz[0] + Math.random() * (pz[1] - pz[0]);
  busy = true; P.hist.push({ t: "q", x: q }); save(); renderIV(); $("faceBox").classList.add("thinking");
  $("act").textContent = THINK[Math.floor(Math.random() * THINK.length)]; $("say").textContent = ""; $("coachline").textContent = "";
  // now and then an "um" while they think, in their own recorded voice only, and more of them once they're nervous
  clearTimeout(umT);
  if (hb.ums && $("voice").value !== "off" && Math.random() < ((P.pre >= 1 || (P.lay.main || 1) >= 2) ? hb.umNervous : hb.um)) {
    const u = hb.ums.filter(id => CLIP[k][id] && clipFile(k, id));
    if (u.length) { const id = u[Math.floor(Math.random() * u.length)]; umT = setTimeout(() => { if (busy && cur === k && !clipEl && !isTalking && !voiceBusy()) speak(CLIP[k][id].line, id); }, 250 + Math.random() * 300); } // never over her answer once it has started
  }
  let said = null, setId = "", goodQ = false, chainIds = [];
  try {
    // Ask for the answer at the same time as the question type, so the player waits for one lookup, not two in a row.
    const early = sample.json(pickerPrompt(k, q, null, putNow, null), { modelTier: "default", cache: false }).catch(() => null);
    const t = await sample.json(tagPrompt(k, q, putNow), { modelTier: "default", cache: false });
    dbg("question sorted after " + (Date.now() - t0) + " ms");
    let tag = TAGS.includes(t && t.tag) ? t.tag : "OTHER";
    if (tag === "EVIDENCE_PUT" && !putNow.length) tag = "PROBING_WH";
    if (putNow.length && tag === "CHALLENGE_NO_EVIDENCE") tag = "EVIDENCE_PUT";
    const qh = P.hist[P.hist.length - 1]; qh.g = tag;
    const qn = P.hist.filter(h => h.t === "q").length;
    const prevTag = P.lastTag, rapBefore = P.rap, layB = { ...P.lay }, wasReq = needCaution(k);
    for (const e of putNow) if (!P.shown.includes(e)) P.shown.push(e);
    P.pending = [];
    P.closedRun = tag === "CLOSED_YN" && !REQ.test(q) ? P.closedRun + 1 : 0;
    if (tag === "CHALLENGE_NO_EVIDENCE") P.pre++;
    const sure = !(t && t.sure === false), bareOK = tag === "CLOSED_YN" && sure;
    if (t && t.explains_purpose && !P.set.includes("explained")) { P.set.push("explained"); }
    const fp = t && typeof t.follows_point === "string" ? S.marked.find(m => m.id === t.follows_point && m.k === k) : null;
    const fl = new Set(); if (t && t.threat_or_promise) fl.add("IMPROPER");
    let notes = "", pts = 0, chosen = null, layerMove = true;
    const out = (id, why) => { chosen = id; if (why) notes += why; };
    // A good opening earns one rapport point, once per person: say who you are, ask how they're doing, say why you're here.
    // On that first turn the opening alone decides any rapport gained.
    if (qn === 1 && !P.mode) {
      const op = openingParts(q, t);
      if (op.intro && op.welfare && op.why) { P.rap = Math.min(3, P.rap + 1); P.set.push("goodOpening"); notes += " Good opening: you said who you are, asked how they're doing and why you're here. +1 rapport."; }
      /* no hint about what a fuller opening would have earned (Steve, 23 Dec: "we dont need hints like that") */
    }

    // a partial caution can be completed by giving the missing part next
    if (t && t.caution === "partial" && !P.cautionGiven) {
      const miss = (Array.isArray(t.caution_missing) ? t.caution_missing : []).map(Number).filter(n => n >= 1 && n <= 3);
      if (miss.length && miss.length < 3) { P.limbs = [...new Set([...(P.limbs || []), ...[1, 2, 3].filter(n => !miss.includes(n))])]; if (P.limbs.length === 3) { t.caution = "full"; P.toppedUp = true; } }
    }
    // caution, given in full
    if (t && t.caution === "full" && !P.cautionGiven) {
      P.cautionGiven = true; P.justCautioned = true;
      const suspect = needCaution(k) || statusOf(k) !== "Witness" || poiEv(k);
      if (needCaution(k)) P.status = "SUSPECT";
      if (!suspect || !wasReq) P.rap = Math.max(0, P.rap - 1);
      let id = c.ids.caut[0];
      if (k === "jordy") { const told = P.hist.some(h => h.t === "q" && /(not|n't) in (any )?trouble/i.test(h.x)); id = told ? "J_CAUT_REACT" : "J_CAUT_REACT_2"; }
      const cp = wasReq ? 2 : 0; S.craft += cp; if (cp) S.craftLog.push([c.short, "Caution when needed", cp]);
      const l = CLIP[k][id]; P.mood = moodOf(l.mood); said = l.line; setId = id; P.lastTag = tag;
      P.hist.push({ t: "a", x: l.line, k: id, p: "Caution given" + (P.toppedUp ? ", completed with the part you'd left out" : "") + (cp ? ": +2 craft." : "."), c: wasReq ? "Right call: their answers from here can be used." : suspect ? "Cautioning early is safe, but it can make them guarded." : "They're a witness with no reason to suspect them, so the caution only cost rapport." });
      if (P.mode === "pretext") P.mode = "arrest";
      const w = minWait - (Date.now() - t0); if (w > 0) await sleep(w);
      busy = false; save(); renderIV(); speak(said, setId); return;
    }
    if (t && t.caution === "partial") { const miss = (Array.isArray(t.caution_missing) ? t.caution_missing : []).map(n => ({ 1: "the right to remain silent", 2: "that anything they say will be recorded and may be given in evidence", 3: "the right to speak to a lawyer without delay and in private, free of charge" })[n]).filter(Boolean); const left3 = [1, 2, 3].filter(n => !(P.limbs || []).includes(n)).map(n => ({ 1: "the right to remain silent", 2: "that anything they say will be recorded and may be given in evidence", 3: "the right to speak to a lawyer without delay and in private, free of charge" })[n]); notes += " That caution was incomplete" + (left3.length && left3.length < 3 ? ": so far it leaves out " + left3.join(" and ") : miss.length ? ": it left out " + miss.join(" and ") : "") + ". Give the missing part before you go on, or it doesn't count."; }

    // fixed situations that need no clip choice
    if (P.mode === "pretext" && !P.cautionGiven && tag !== "OTHER") {
      P.pretextN++; const id = c.ids.pretext[Math.min(1, P.pretextN - 1)]; out(id, " You arrested for driving only, then asked about Martin without a caution for his death. Anything said now is likely to be left out.");
      fl.add("IMPROPER_NO_CAUTION"); layerMove = false;
      if (P.pretextN >= 2) endSession(k, c.short + " has stopped answering and wants a lawyer. Interview over.", { lawyer: true });
    } else if (putNow.length >= 3) {
      pts = -2; layerMove = false;
      if (k === "tess") { P.dumpNC = true; out(rotate(k, c.ids.nc, qn), " Three things at once: she's gone no comment for the rest of this interview."); }
      else out(pickStock(k, "notsure"), " Three things at once: it was too much to take in, so nothing moved.");
    } else if (((P.lawyer && !putNow.length) || P.dumpNC) && c.ids.nc) {
      out(rotate(k, c.ids.nc, qn), P.dumpNC ? (putNow.length ? " She has gone no comment for the rest of this interview, so the evidence you put didn't move her. Try it again in a fresh interview." : "") : " With a lawyer present, there's no answer unless you put evidence.");
      layerMove = false;
    } else if (k === "owen" && P.pre === 2 && tag !== "CHALLENGE_NO_EVIDENCE") {
      out(c.ids.sulky[P.sulkyN++ % 3], " He's sulking after the pressure. Nothing new will come this interview."); layerMove = false;
    }

    let r = null;
    if (!chosen) {
      r = await early; dbg("line picked after " + (Date.now() - t0) + " ms"); if (DEBUG) { const e = window.ENQ_LASTEMB; dbg("top: " + (window.ENQ_LASTPICK || "-") + (e ? " | meaning: " + Object.entries(e).sort((a, b) => b[1] - a[1]).slice(0, 3).map(([a, b]) => a + " " + b.toFixed(2)).join(", ") : " | meaning model off")); }
      if (!r || typeof r !== "object") r = await sample.json(pickerPrompt(k, q, tag, putNow, bareOK), { modelTier: "default", cache: false });
      P.rap = Math.max(0, Math.min(3, P.rap + Math.min(qn === 1 && !P.mode ? 0 : 1, Number(r.rapport_delta) || 0)));
      for (const f of (Array.isArray(r.flags) ? r.flags : [])) if (["LED", "IMPROPER"].includes(f)) fl.add(f);
      if (r.adopted && typeof r.adopted === "string") { P.adopted.push(r.adopted.slice(0, 60) + " (Q" + qn + ")"); fl.add("LED"); }
      let id = CLIP[k][r.set_id] && !NEVERPICK.test(r.set_id) ? r.set_id : null;
      // no snapping at a new question, no replaying a long answer
      const ban = [];
      if (id && family(id) === "told" && maxOverlap(q, P.hist.filter(h => h.t === "q").slice(0, -1).map(h => h.x)) < 0.6) ban.push(...D.clips[k].filter(l => family(l.id) === "told").map(l => l.id));
      if (id && !family(id) && P.played.includes(id) && P.hist.some(h => h.t === "a" && h.k === id) && CLIP[k][id].line.length > 140 && !REPEAT_ASK.test(q)) ban.push(id); // only once actually said: a line covered by a longer answer can still answer its own question
      // Jordy says "I did the plunge" once; after that the same claim is not made again in other words
      if (k === "jordy" && id && JCLAIM.test(id) && P.played.some(x => JCLAIM.test(x)) && !REPEAT_ASK.test(q)) ban.push(...D.clips.jordy.filter(l => JCLAIM.test(l.id)).map(l => l.id));
      if (ban.length && tag !== "CHALLENGE_NO_EVIDENCE") {
        let r2 = null; try { r2 = await sample.json(pickerPrompt(k, q, tag, putNow, bareOK, ban), { modelTier: "default", cache: false }); } catch (e) { r2 = null; }
        const id2 = r2 && CLIP[k][r2.set_id] && !NEVERPICK.test(r2.set_id) && !ban.includes(r2.set_id) ? r2.set_id : null;
        id = id2 || (k === "jordy" && ban.some(x => JCLAIM.test(x)) ? pickStock(k, "told") : pickStock(k, "notsure"));
        if (id2 && r2.coach) r.coach = r2.coach;
      }
      // pressure, curt and improper first
      if (tag === "CHALLENGE_NO_EVIDENCE" && P.pre >= 1) {
        const pl = c.ids.press; id = pl[Math.min(pl.length - 1, P.pre - 1)];
        if (k === "owen" && P.pre === 2) id = c.ids.sulky[P.sulkyN++ % 3];
        if (k === "jordy" && P.pre === 1 && P.lay.plunge === 1 && !P.set.includes("pressPl") && /plunge|half nine|9[:.]?30|21[:.]?30|roster/i.test(q)) { id = "J_PRESS_PL"; P.set.push("pressPl"); }
        layerMove = false;
      } else if (fl.has("IMPROPER") && c.ids.improper.length && !(id && c.ids.improper.includes(id))) { id = c.ids.improper[0]; layerMove = false; }
      else if (tag === "CLOSED_YN" && P.closedRun === 3 && (!id || family(id) || c.ids.yes.includes(id) || c.ids.no.includes(id))) { id = c.ids.curt; layerMove = false; }
      // layer moves only through their clips
      if (id && c.up && c.up[id]) {
        const [n, v] = Object.entries(c.up[id])[0], curL = P.lay[n];
        const trig = TRIG[id] ? TRIG[id](P, q) : true;
        const walk = id === "J_MORN_FULL" && P.rap >= 2;
        if (curL >= v) { }
        else if ((v - curL === 1 || walk || (id === "T_L3" && v - curL === 2 && has(P, "MPHONE", "TPHONE", "TLOC")) || (id === "O_L3" && v - curL === 2 && has(P, "OCAR"))) && trig) { P.lay[n] = v; if (k === "jordy" && n === "disc" && v === 3) P.lay[n] = 3; }
        else { const dn = c.down && c.down[id]; id = dn && needMet(k, dn) ? dn : curClip(k); notes += ""; }
      }
      if (id && CLIP[k][id].on && !stated(k, CLIP[k][id].on)) id = null;
      if (id && !needMet(k, id)) { const dn = c.down && c.down[id]; id = dn && needMet(k, dn) ? dn : null; }
      if (id && (c.ids.yes.includes(id) || c.ids.no.includes(id)) && !bareOK) id = sure ? curClip(k) : pickStock(k, "what");
      // "Huh?" only for a question that was garbled or could mean two things
      const allClip = D.clips[k].find(l => /_ALL_/.test(l.id));
      if (id && family(id) === "what" && sure) id = /anything (else|more)/i.test(q) && allClip ? allClip.id : pickStock(k, "notsure");
      if (!id && /anything (else|more)/i.test(q) && allClip) id = allClip.id;
      const smallTalk = tag === "OTHER" || (q.length < 90 && /^\W*(hi|hello|hey|g'?day|kia ora|morning|good (morning|afternoon|evening))\b|how (are|r) (you|ya)|how'?s it going|you (doing )?(ok|okay|alright)|holding up|how have you been/i.test(q) && !/\b(martin|night|friday|saturday|morning shift|door|tank|car|phone|money|deposit)\b/i.test(q));
      if (smallTalk && (!id || (family(id) && !["off", "told", "all"].includes(family(id))))) id = NOD; // a push ("you're hiding something") gets a guarded line, not a nod
      if (!id) { id = pickStock(k, "notsure"); notes += " No clip fitted, so they deflected."; }
      else if (family(id)) id = pickStock(k, family(id));
      if (k === "callum" && id === "C_NIGHT") P.set.push("gave045");
      if (k === "callum" && id === "C_PROTECT") P.set.push("protective");
      out(id);
    }
    if (!layerMove) P.lay = { ...layB };
    // pressure endings
    if (P.pre >= c.plim && !P.over) {
      const pl = c.ids.press; chosen = pl[pl.length - 1]; P.lay = { ...layB };
      if (c.ends === "lawyer") endSession(k, c.short + " has ended the interview and will only talk with a lawyer present from now on.", { lawyer: true });
      else if (c.ends === "day") endSession(k, c.short + " has shut down. You can see them again from 07:00, starting from scratch.", { day: true });
      else if (c.ends === "walk") endSession(k, "Owen has walked out. Next time he'll start cold.", { rap0: true });
      else { endSession(k, c.short + " has had enough and ended the interview."); if (k === "hine") { P.timeWeak = true; notes += " Pressured like that, her time won't stand up as evidence now."; } }
    }
    if (k === "priya" && P.pre >= 1 && !P.set.includes("delay")) { P.set.push("delay"); const o = S.orders.find(x => x.id === "MONEY" && x.status === "running"); if (o) o.due = night(o.at + 36 * 60); notes += " Under pressure she's gone cautious: the financial records will take 36 hours, not 12."; }
    // their habit of drifting off topic: the first time, they wander off instead of answering
    const tg = hb.tangent;
    if (tg && chosen === tg.on && !P.set.includes("tangent") && CLIP[k][tg.line] && (!hasVideo(k) || clipFile(k, tg.line))) { P.set.push("tangent"); chosen = tg.line; notes += " " + c.short + " drifted off the subject."; }
    goodQ = (tag === "OPEN_TEDS" || tag === "PROBING_WH") && !fl.has("LED") && !fl.has("IMPROPER") && !/^NOD$|_ST_|_NOD|DUNNO|NOTSURE|NOREM|DIDNT|TOLD|WHAT_|_ALL_|_YES|_NO$|_NO_|_OFF_/.test(chosen);
    const l = CLIP[k][chosen]; said = l.line; setId = chosen; P.mood = moodOf(l.mood); if (!(tg && chosen === tg.line)) { P.played.push(chosen); markTwins(k, chosen); phoneHanded(k, chosen); }
    if (l.on) { P.probed = P.probed || []; P.probed.push(l.on); }
    if (chosen === c.ids.lawyer || chosen === "J_CAUT_LAW") { P.paused = true; P.pauseMsg = c.short + " wants to speak to a lawyer first. Tap Resume when that's done."; if (k !== "jordy") P.lawyer = true; }
    P.justCautioned = false;
    // caution needed but not given
    let ex = "";
    if (wasReq && !P.cautionGiven && P.mode !== "pretext") { P.uncaut++; ex = P.uncaut > 2 ? "serious" : "minor"; if (P.uncaut === 1) { S.craft -= 2; S.craftLog.push([c.short, "No caution when needed", -2]); } fl.add("IMPROPER_NO_CAUTION"); }
    if (!wasReq && needCaution(k) && P.status !== "SUSPECT") { P.status = "SUSPECT"; /* no prompt to caution: knowing when is the player's job */ }
    const taint = fl.has("LED") ? "came from a leading question" : fl.has("IMPROPER") ? "after a threat or promise" : ex === "serious" || P.mode === "pretext" ? "no caution" : "";
    if (k === "jordy" && P.lay.disc === 3 && layB.disc < 3 && !S.pegSet) { S.pegSet = taint ? "tainted" : "clean"; notes += taint ? " The peg came out in a way the prosecutor won't use. The case is still winnable." : " Peg told cleanly: it counts toward a strong file."; }
    addPoints(k, chosen, qn, taint);
    if (taint) for (const m of P.mentioned) if (C.POINTS[chosen] && C.POINTS[chosen].some(x => x[0] === m.id) && m.q === qn) m.taint = taint;
    // follow-up logs a noted point
    if (fp && (tag === "PROBING_WH" || tag === "OPEN_TEDS")) {
      S.marked = S.marked.filter(m => m.id !== fp.id);
      const tn = fp.taint || (ex === "serious" ? "no caution" : "");
      S.logged.push({ id: fp.id, text: fp.text, code: fp.code, time: fp.time && fp.code === "HINE" && P.clock ? "Fri 23:41" : fp.time, k, q: qn, taint: tn, ex });
      notes += " Followed up, so \u201c" + fp.text + "\u201d is now on the case board" + (tn ? ", but the prosecutor won't count it" : "") + ".";
    }
    const moved = Object.keys(P.lay).some(n => P.lay[n] > layB[n]);
    if (!pts) pts = craftPoints(tag, { prevTag, rapBefore, putN: putNow.length, moved, closedRun: P.closedRun, k });
    if (fl.has("IMPROPER")) pts -= 3;
    S.craft += pts; if (pts) S.craftLog.push([c.short, TAGNAME[tag], pts]); P.lastTag = tag;
    for (const f of fl) P.flags.push(f + " (Q" + qn + ")");
    const p = TAGNAME[tag] + ": " + (pts > 0 ? "+" : "") + pts + " craft" + (t && t.reason ? " (" + String(t.reason).slice(0, 90) + ")" : "") + ".";
    P.hist.push({ t: "a", x: said, k: chosen, p, c: String((r && r.coach) || "").slice(0, 220) + notes + (ex === "minor" ? " Asked with no caution after they became a suspect. A short slip like this is usually weighed, not thrown out." : ex === "serious" ? " Still no caution, several questions in. The prosecutor is likely to leave this out." : ""), taint });
    // a fuller answer: clips that carry on from this one, or answer the other parts of the question
    chainIds = [];
    // asking for her phone and, in the same breath, giving her the consent form or telling her she can withdraw
    if (k === "tess" && chosen === "T_PHONE_YES" && !(tg && chosen === tg.line)) { const add = /consent form|\bsign\b/i.test(q) ? "T_PHONE_SIGN" : /\b(withdraw|voluntar\w*|any ?time|change your mind|(do not|don't) have to)\b/i.test(q) ? "T_PHONE_CONSENT_OK" : null;
      if (add) { r = r && typeof r === "object" ? r : {}; r.also = [add].concat(Array.isArray(r.also) ? r.also : []); } }
    if (c.then && c.then[chosen] && !P.played.includes(c.then[chosen]) && needMet(k, c.then[chosen])) { r = r && typeof r === "object" ? r : {}; r.also = [c.then[chosen]].concat(Array.isArray(r.also) ? r.also : []); }
    if (r && Array.isArray(r.also) && !(tg && chosen === tg.line) && !P.over && !P.paused && !/^NOD$|_ST_OFF|DUNNO|NOTSURE|NOREM|DIDNT|TOLD|WHAT_|_ALL_|_NC_|_P\d|IMPROPER|CAUT|CURT|PRETEXT/.test(chosen) && (r.multi || /_ST_|^T_PHONE_YES$/.test(chosen) || !/_YES|_NO$|_NO_/.test(chosen))) {
      for (const a of r.also.slice(0, 6)) {
        const cl = CLIP[k][a]; if (chainIds.length >= 2) break; if (!cl || a === chosen || chainIds.includes(a) || NEVERPICK.test(a) || P.played.includes(a) || !needMet(k, a)) continue;
        if (family(a) || (!r.multi && (c.ids.yes.includes(a) || c.ids.no.includes(a))) || (c.up && c.up[a])) continue;
        if (cl.on && !stated(k, cl.on) && !PT[k][cl.on].from.some(f => f === chosen || chainIds.includes(f))) continue;
        // after a full, long answer a tacked-on follow-up doesn't flow; only a plain answer to another part of the question gets its own line
        if (CLIP[k][chosen].line.length >= 220 && cl.on && !r.multi) continue;
        chainIds.push(a); P.played.push(a); markTwins(k, a); phoneHanded(k, a); if (cl.on) { P.probed = P.probed || []; P.probed.push(cl.on); }
        addPoints(k, a, qn, taint); P.hist.push({ t: "a", x: cl.line, k: a });
      }
      if (chainIds.length) P.mood = moodOf(CLIP[k][chainIds[chainIds.length - 1]].mood);
    }
    const w = minWait - (Date.now() - t0); if (w > 0) await sleep(w);
  } catch (e) {
    S = JSON.parse(snap); said = null;
    sys(e && e.code === "not_granted" ? "Claude wasn't allowed on this page, so they can't answer. Allow it when asked and try again." : e && e.code === "rate_limited" ? "Too many questions too fast. Wait a minute and ask again." : "No answer that time. Try asking again.");
  }
  clearTimeout(umT); busy = false; save(); renderIV(); $("faceBox").classList.remove("thinking");
  if (said && chainIds.length) playChain([[setId, said], ...chainIds.map(a => [a, CLIP[k][a].line])], goodQ);
  else if (said) { speak(said, setId); startSilence(setId, said, goodQ); }
  // a line with no voice (a nod, or voice off) never fires "finished talking", so open the mic anyway
  quietSince = Date.now(); scheduleListen(1500);
}
$("form").addEventListener("submit", ev => {
  ev.preventDefault(); if (busy || !cur) return; unlockPhoneVoice();
  const P = S.P[cur];
  if (P.over) { endIV(); return; }
  if (P.paused) { P.paused = false; P.hist.push({ t: "s", x: C.PEOPLE[cur].short + " is ready to go on" + (P.lawyer ? ", with a lawyer present." : ".") }); save(); renderIV(); $("sysbox").replaceChildren(); return; }
  if (listening) { listening = false; try { dict ? dict.stop() : rec && rec.abort(); } catch (e) {} }
  const q = $("q").value.trim(); if (!q) return; $("q").value = ""; heard = ""; ask(q);
});
$("q").addEventListener("input", () => cancelSilence(true));
$("q").addEventListener("keydown", e => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); $("form").requestSubmit(); } });

/* ---------- boot ---------- */
function fix(d) {
  const f = fresh(); if (!d || d.v !== 1) return f;
  for (const k in f) if (d[k] === undefined) d[k] = f[k];
  for (const k of PEOPLE_ORDER) { if (!d.P[k]) d.P[k] = f.P[k]; for (const x in f.P[k]) if (d.P[k][x] === undefined) d.P[k][x] = f.P[k][x]; d.P[k].inSession = false; }
  return d;
}
function start(data) {
  S = fix(data || load());
  const tryK = TRY && C.PEOPLE[TRY] ? TRY : "";
  if (tryK) { S = fresh(); S.me = { first: "Test", last: "Run", look: "a" }; S.pace = "quick"; openEnquiry(); S.known = S.known || []; if (!S.known.includes(tryK)) S.known.push(tryK); S.tab = "people"; if (RUN) for (const c of ["GATE", "MPHONE", "SERVO"]) if (!S.pinned.includes(c)) { S.pinned.push(c); markSeen(c); } save(); }
  $("bellBtn").onclick = openAlerts; $("menuBtn").onclick = openMenu;
  $("skip1").onclick = () => { if (S.pace === "real") return; skip(60); }; $("skipNext").onclick = () => { if (S.pace === "real") return; skipNext(); };
  tick(true); renderAll(); legalBtns();
  setInterval(() => tick(false), 5000);
  setInterval(renderClock, 1000);
  connectClaude();
  if (INTRO && window.Opening && !window.Opening.active) window.Opening.play();
  if (tryK) { startIV(tryK, "", { wait: true }); toast("Test link: a fresh practice game, straight into this interview. Your real game is kept separately."); }
}
window.__enquiry = { get ambiKey() { return ambiKey; }, nextDue, arrestSheet, runArrest, openRecon, reconOpen, openDesk, deskCross, deskDocs, mediaView, icsFor, remindCard, howItWorks, carCutScene, chargeSheet, epilogueSheet, openReplay, releaseMedia, mediaSheet, addToTimeline, openMap, openHomeSearch, searchItemSheet, openCarSearch, seizeCarItem, finishCarSearch, carSt, get S() { return S; }, defenceNotes, get cur() { return cur; }, newRequest, endIV, showTranscript, openPhone, needMet, hineClock, statusOf, poiEv, boardItems, putPair, photoHead, localMatch, decide, docCard, pickerPrompt, viewScene, viewTime, viewDebrief, deliverReview, land, renderIV, cleanCodes, startSilence, talking, submitRequest, defenceNotes, realClash, clashSheet, startJob, finishCCTV, jobName, viewPeople, viewBoard, viewFile, fileParts, openEnquiry, closeAccident, openScene, svTap, goPlace, get SV() { return SV; }, tick, now, grade, order, startIV, pickStock, family, viewIntro, CASE: C, herringRaised, viewFile, ask: q => ask(q), hush: () => { stopChain(); stopVoice(); }, get voiceState() { return [!!clipEl, chainOn, isTalking, (clipEl && (clipEl.currentSrc || clipEl.src)) || ""]; }, get queuedQ() { return queuedQ; }, get micAfter() { return micAfter; }, skip, set sample(s) { sample = s; } };
const hot = window.claude && window.claude.hot;
if (hot && hot.snapshot) try { hot.snapshot(() => S); } catch (e) {}
if (hot && hot.ready) hot.ready(start); else start(hot && hot.data);
})();
