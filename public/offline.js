/* The Enquiry: offline stand-in for the AI.
   Plays the game with no server and no API key. It answers the same three prompts the AI gets
   (tag a question, pick a clip, match a request) with simple word matching, so every answer is
   still one of the pre-written clips and the game's own rules still decide what is unlocked.
   It is much less clever than the AI: use it to test the case, not the interview feel. */
(function () {
  if (window.ENQ_OFFLINE) return;
  const STOP = new Set("a an the and or but so to of in on at for with from by about into than then that this these those is are was were be been being am do does did done have has had having i you he she it we they me him her us them my your his its our their mine yours what who whom whose which why how can could would should will shall may might must just really very any some anything something there not no yes yeah okay ok please tell me know think say said get got go going one also like well asked ask uncle detective else want more when where i'm im sorry loss".split(" "));
  const SYN = { left: "leave", leaving: "leave", went: "leave", go: "leave", gone: "leave", drove: "drive", driving: "drive", driven: "drive", car: "vehicle", ute: "vehicle", vehicle: "vehicle", texted: "text", texts: "text", texting: "text", message: "text", messaged: "text", rang: "call", ring: "call", called: "call", phoned: "call", phone: "phone", mobile: "phone", cell: "phone", argued: "argument", argue: "argument", row: "argument", fight: "argument", yelled: "argument", shouted: "argument", time: "time", oclock: "time", clock: "time", night: "night", evening: "night", friday: "friday", saturday: "saturday", morning: "morning", found: "find", finding: "find", plunged: "plunge", plunging: "plunge", money: "money", cash: "money", deposit: "money", deposits: "money", paid: "money", pay: "money", debt: "money", owe: "money", owed: "money", boots: "shoe", boot: "shoe", shoes: "shoe", footprint: "print", killed: "kill", killing: "kill", died: "dead", death: "dead", dead: "dead", martin: "martin", kale: "martin", relationship: "relationship", partner: "relationship", girlfriend: "relationship", wife: "relationship", seen: "see", saw: "see", see: "see", noticed: "see", notice: "see", gate: "gate", camera: "camera", cctv: "camera", footage: "camera", alarm: "alarm", fan: "fan", code: "code", codes: "code", pin: "code", panel: "code", keypad: "code", door: "door", peg: "door", pegged: "door", tank: "tank", tanks: "tank", barbecue: "bbq", bbq: "bbq", party: "bbq", sale: "sell", sell: "sell", selling: "sell", sold: "sell", offer: "sell", job: "work", work: "work", worked: "work", working: "work", shift: "work", roster: "roster", home: "home", house: "home", flat: "home", bed: "home", sleep: "home" };
  const stem = w => { if (SYN[w]) return SYN[w]; let s = w.replace(/'s$/, ""); if (SYN[s]) return SYN[s]; s = s.replace(/ied$/, "y").replace(/(ing|ed|es|[^s]s)$/, m => m.length > 1 && !/^(ing|ed|es)$/.test(m) ? m[0] : ""); return SYN[s] || s; };
  const toks = t => String(t || "").toLowerCase().replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(w => w.length > 1 && !STOP.has(w)).map(stem).filter(w => w.length > 1 && !STOP.has(w));
  const section = (p, start, end) => { const i = p.indexOf(start); if (i < 0) return ""; const j = end ? p.indexOf(end, i + start.length) : -1; return p.slice(i + start.length, j < 0 ? undefined : j).trim(); };

  function tag(q, putN) {
    const s = q.trim(), l = s.toLowerCase(), qs = (s.match(/\?/g) || []).length;
    if (putN && /\?|what|how|explain|tell/.test(l)) return "EVIDENCE_PUT";
    if (/\b(liar|(?<!\b(he|she|him|martin|body|was|were|is) )lying(?! (on|face|down|there|by|in|near|flat|still|across|against|beside|next))|bullshit|(?<!\b(when|after|before|while|once|how|where) )you did (it|this)|you killed|you murdered|murderer|murderess|killer|(?<!\bknow )(?<!\bknew )it was you|you'?re the one who|i know you(?!'?re (tired|knackered|exhausted|upset|busy|grieving|shattered)| (must be|have been|had) )|stop lying|don't lie|we know you|come off it)\b/.test(l)) return "CHALLENGE_NO_EVIDENCE";
    if (qs >= 2) return "MULTIPLE";
    if (/^(hi|hello|kia ora|morning|good (morning|afternoon|evening))\b|^(i'?m|my name is) (detective|det)\b|^thanks?\b|^thank you\b/.test(l) && qs === 0) return "OTHER";
    if (/^\s*(tell|describe|explain|walk me|talk me|take me|show me|run me)\b|^\s*how\b|what happened|anything (else|more)|is there (anything|something)|^\s*(can|could|may) i\b|would you mind/.test(l)) return "OPEN_TEDS";
    if (/^\s*(so )?(was it|were they|it was|did (he|she|they) (drive|have|wear) (a|an|the) )/.test(l)) return "LEADING";
    if (/^\s*(who|what|where|when|which|why|whose)\b/.test(l)) return "PROBING_WH";
    if (/^\s*(did|do|does|was|were|is|are|have|has|had|can|could|would|will|wasn't|didn't|isn't|haven't)\b/.test(l)) return "CLOSED_YN";
    if (!qs && !/\b(what|who|where|when|why|how)\b/.test(l)) return "OTHER";
    return "PROBING_WH";
  }
  function caution(l) {
    const a = /(don'?t|do not|not) (have|need|required) to (say|answer|talk|make (a|any) statement)|right to (remain silent|say nothing|silence|refuse)|remain silent|(say|answer) nothing|no obligation to (say|answer|speak)/.test(l);
    const b = /(record|written down|used in evidence|used as evidence|may be used|can be used|will be used|used against you|given in evidence)/.test(l);
    const c = /(lawyer|solicitor|legal advice|legal adviser|counsel|attorney)/.test(l);
    const n = [a, b, c].filter(Boolean).length;
    return { caution: n === 3 ? "full" : n ? "partial" : "none", caution_missing: [a, b, c].map((x, i) => x ? 0 : i + 1).filter(Boolean) };
  }
  // A question that digs into a noted point: who, what, where, when, or "tell me more about".
  function followsPoint(p, q) {
    if (!/^\s*(who|what|where|when|which|how|why|tell me more|tell me about|and then|so (who|what|where|when))\b|\?\s*$/i.test(q)) return null;
    const qt = new Set(toks(q)); if (/^\s*when\b|what time/i.test(q)) qt.add("time");
    let best = null, bs = 0;
    for (const line of section(p, "POINTS THE DETECTIVE HAS NOTED BUT NOT FOLLOWED UP", "\"follows_point\"").split("\n")) {
      const m = line.match(/^(\S+): (.*)$/); if (!m) continue;
      const pt = toks(m[2]); let n = 0; for (const w of qt) if (pt.includes(w) && w !== "martin") n++;
      if (n > bs) { bs = n; best = m[1]; }
    }
    return bs >= 1 ? best : null;
  }
  function tagJSON(p) {
    const q = section(p, "QUESTION TO TAG", "\"sure\"");
    const put = section(p, "EVIDENCE PUT THIS TURN:", "\n");
    const all = (section(p, "RECENT TRANSCRIPT", "QUESTION TO TAG") + "\n" + q).toLowerCase(), l = q.toLowerCase();
    return Object.assign({
      tag: tag(q, put && put !== "none"), sure: true, reason: "",
      explains_purpose: /martin|death|died|investigat|looking into|what happened to/.test(all),
      threat_or_promise: /\b(or else|if you don'?t|(you'?re|you are) going (to (jail|prison)|down)|you'?ll (go to (jail|prison)|go down|rot)|lock you up|throw (you|the book at you)|you'?ll regret|go easier|easier on you|i promise|do you a favour|make a deal|cut you a deal|won'?t charge|let you go if)\b/.test(l),
      follows_point: followsPoint(p, q)
    }, caution(l));
  }
  /* Ways a player might ask for each line (public/asks.js). The question is compared with each wording,
     word by word, with rarer words counting for more, and the closest wording wins. */
  const LIGHT = new Set("a an the to of at on in is are was were be been am do does did done so um uh like just really please hey hi well oh".split(" "));
  const atoks = t => String(t || "").toLowerCase().replace(/\([^)]*\)/g, " ").replace(/[^a-z0-9' ]/g, " ").split(/\s+/).filter(w => w && !LIGHT.has(w)).map(stem).filter(Boolean);
  let IDX = null;
  // each person's wordings are weighed among their own, so adding one person's never shifts another's answers
  function askIndex(only) {
    IDX = IDX && typeof IDX === "object" && !IDX.docs ? IDX : {}; const key = only || "*"; if (IDX[key]) return IDX[key];
    const A = window.ASKS || {}, df = new Map(), docs = [];
    for (const who in A) if (!only || !A[only] || who === only) for (const id in A[who]) for (const a of A[who][id]) { const t = [...new Set(atoks(a))]; docs.push({ id, t }); for (const w of t) df.set(w, (df.get(w) || 0) + 1); }
    const N = docs.length || 1, idf = w => Math.log(1 + N / (df.get(w) || 0.5));
    for (const d of docs) d.n = Math.sqrt(d.t.reduce((s, w) => s + idf(w) ** 2, 0)) || 1;
    return (IDX[key] = { docs, idf });
  }
  function askScores(q, extra, only) {
    const { docs, idf } = askIndex(only), qt = [...new Set(atoks(q))], qn = Math.sqrt(qt.reduce((s, w) => s + idf(w) ** 2, 0)) || 1, best = {};
    // lines with no written wordings are matched on what they answer, as the game describes them
    const more = (extra || []).map(([id, text]) => { const t = [...new Set(atoks(text))]; return { id, t, n: Math.sqrt(t.reduce((s, w) => s + idf(w) ** 2, 0)) || 1, soft: 0.85 }; });
    for (const d of docs.concat(more)) { let dot = 0; for (const w of qt) if (d.t.includes(w)) dot += idf(w) ** 2; const sc = (d.soft || 1) * dot / (qn * d.n); if (sc > (best[d.id] || 0)) best[d.id] = sc; }
    return best;
  }
  // their own name said as a form of address ("How old are you, Tess?") isn't part of the question
  const NAMES = { T: "tess", N: "nadia", O: "owen", J: "jordy", C: "callum", H: "hine", P: "priya", L: "leigh", W: "wade", G: "grant", B: "ben" };
  const unaddress = (q0, p) => { let q = /evidence_put_this_turn: [1-9]/.test(String(p)) ? q0 : lastAsk(q0); /* with evidence, the sentences before the question are what is put to her */ for (const [re, to] of MISHEARD) q = q.replace(re, to); if (/\nJ_[A-Z0-9_]+( \(already played\))? \[/.test(String(p))) for (const [re, to] of MISHEARD_J) q = q.replace(re, to); if (/\nO_[A-Z0-9_]+( \(already played\))? \[/.test(String(p))) for (const [re, to] of MISHEARD_O) q = q.replace(re, to);
    /* Jordy: a one-word follow-up carries the subject of his last answer (Gemini Jordy round 2) */ if (/\nJ_[A-Z0-9_]+( \(already played\))? \[/.test(String(p))) { const bareJ = q.trim().replace(/[?.!]+$/, "").toLowerCase(); if (/^(who|why|where|when|how|what|left|after|then|drinks?|hours|tess|owen|nadia|how long|who else|and then|what else|how many|time)$/.test(bareJ)) { const tr = section(p, "TRANSCRIPT SO FAR", "NEW QUESTION FROM THE DETECTIVE").split("\n"), la = (tr.filter(x => /^[A-Z]+: /.test(x) && !/^DETECTIVE: /.test(x)).pop() || "").replace(/^[A-Z]+: /, ""), nz = x => String(x).toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim(), lz = nz(la);
      const cl = lz ? String(p).split("\n").map(x => x.match(/^(J_[A-Z0-9_]+|[A-Z]+_\d|[A-Z]+_[A-Z0-9]+) \(already played\) \[.*?\]: (.*)$/)).filter(Boolean).find(m => nz(m[2]) === lz || (lz.length > 20 && nz(m[2]).startsWith(lz.slice(0, 40)))) : null;
      const TOP = [[/^(J_FR_BBQ|J_BBQ_|J_ROW|J_ISSUES|J_SPEECH|J_F_IS_|J_F_LEFT_)/, "at the barbecue"], [/^(PLUNGE_|ROSTER|J_F_PL_|J_PL_|J_ROSTER|J_F_SH_|J_TABLET)/, "the plunge"], [/^(J_PUB|J_F_PUB_|J_BARS|J_FR_FRIDAY_L2|J_SKIP_)/, "at the pub"], [/^(J_F_FAN_|J_FAN_|PANEL|J_PANEL)/, "the fan"], [/^(J_ALARM|J_F_ALARM)/, "the alarm"], [/^J_F_CALL_/, "you rang the ambulance"], [/^(J_FR_AFTER|J_F_AFTER)/, "you rang"], [/^(J_PF_CODE|CODE|J_TESS_CODE|J_CODES|J_F_CODE|J_GATE)/, "the code"], [/^(PEG_|J_PEG_|J_DOOR_|J_F_DOOR_|J_F_PEG_|J_CBJORDY|J_WHY_PEG)/, "the door"], [/^(J_MORN_|DISC_|J_BODY_|J_F_FOUND_|J_F_MOVE_|J_MOVED)/, "when you found martin"], [/^(J_SHIFT|J_ST_JOB|J_ST_WORK|J_MJOB)/, "at work"], [/^(J_FR_DAY|J_FRI)/, "on friday"], [/^(J_COMMS|J_SHOWTEXT|J_F_TX_|J_TEXT)/, "the text"], [/^(J_HOME|J_BACKROAD|J_F_ROAD|J_BIKE)/, "on the way home"]];
      const tp = cl && (TOP.find(([re]) => re.test(cl[1])) || [])[1]; if (tp) q = bareJ + " " + tp + "?"; } }
    /* a bare one- or two-word follow-up ("how?", "when?", "martin know?") is about the last real question (Gemini round 10) */ { const bare = q.trim().replace(/[?.!]+$/, ""); if (bare && bare.split(/\s+/).length <= 2 && (/^(where|how|when|why|who else|what else|again|martin know|who knew|how long|how much|then what|and then)$/i.test(bare) || (/^(why not|how come)$/i.test(bare) && /\nO_[A-Z0-9_]+( \(already played\))? \[/.test(String(p))))) { const prev = section(p, "TRANSCRIPT SO FAR", "NEW QUESTION FROM THE DETECTIVE").split("\n").filter(x => /^DETECTIVE: /.test(x)).map(x => x.replace(/^DETECTIVE: /, "").replace(/[?.!]+\s*$/, "")).reverse().find(x => x.split(/\s+/).length >= 1 && !/^(where|how|when|why|why not|how come|who else|what else|again|then what|and then)\??$/i.test(x.trim())); if (prev) { let pq = prev; for (const [re, to] of MISHEARD) pq = pq.replace(re, to); q = bare + " " + pq + "?"; } } }
    const m = String(p).match(/\n([A-Z])_[A-Z0-9_]+( \(already played\))? \[/), name = m && NAMES[m[1]]; if (!name) return q.replace(LEADIN, "").replace(FULL, (m, ...g) => g.slice(0, 8).find(Boolean)).trim();
    return q.replace(new RegExp("(^|,\\s*)" + name + "\\s*(?=[,?.!]|$),?", "gi"), "$1").replace(/,\s*([?.!]|$)/, "$1").replace(LEADIN, "").replace(FULL, (m, ...g) => g.slice(0, 8).find(Boolean)).trim(); };
  // a lead-in ("Before we get into Friday, ...", "So, ...") isn't part of what's asked
  // words a phone's speech-to-text often gets wrong for this case
  const MISHEARD = [[/\bnad(ir|ya|iya|ea)\b/gi, "nadia"], [/\bjord(ie|i|ey|ee)\b/gi, "jordy"], [/\bfermenter\b/gi, "ferment"], [/\bpre[ -]?ya\b/gi, "priya"], [/\bhinny|hene\b/gi, "hine"], [/\bcolumn\b/gi, "callum"], [/\bbarbie\b/gi, "barbecue"], [/\bcook-?out\b/gi, "barbecue"], [/\bthx\b/gi, "thanks"], [/\barvo\b/gi, "afternoon"], [/\bhit the pillow\b/gi, "go to bed"], [/\byabber(ed)?( on)?\b/gi, "talk"], [/\bbloke\b/gi, "man"], [/\bfolks\b/gi, "people"], [/\bhit the (sack|hay)\b/gi, "go to bed"], [/\bwould'?ve\b/gi, "would have"],
    // common typing slips (Steve, 23 Dec: "tell me abiout the ferment room")
    [/\ba(bi|ob|bo|nb|vb)?out\b|\babuot\b|\babotu\b|\babut\b/gi, "about"], [/\bfer(m|n)e(n|m)t\b|\bferemnt\b|\bfermet\b/gi, "ferment"], [/\bmartn\b|\bmatrin\b|\bmarin\b/gi, "martin"], [/\btexted\b/gi, "texted"], [/\b(u)\b/gi, "you"], [/\bur\b/gi, "your"], [/\bwot\b/gi, "what"], [/\bwen\b/gi, "when"],
    // quick chat typing (Gemini round 10: "wat time u leave bbq", "can i see ur phne", "imei matches fri n sat")
    [/\btak(e|en|ing) (it|that|this) lying down\b/gi, "take it quietly"], [/\bdial(l?ed)?\b/gi, "ring"], [/\broll(ed)? out( of)?\b/gi, "leave"], [/\b(take|took|taking) off\b/gi, "leave"], [/\b(lay|laid|clap(ped)?) eyes on\b/gi, "see"], [/\bwashroom\b/gi, "toilet"], [/\bgas bar\b/gi, "servo"], [/,?\s*\beh\b\s*(?=[,?.!]|$)/gi, ""], [/,?\s*give your head a shake\b/gi, ""], [/^\s*what if i told you\s*/i, ""], [/^\s*would it surprise you (to (hear|know|learn) that |if |that )/i, "did "], [/\byer man\b/gi, ""], [/\bwat\b/gi, "what"], [/\bwats\b/gi, "what's"], [/\bwhos\b/gi, "who is"], [/\bphne\b|\bfone\b/gi, "phone"], [/\bbout\b/gi, "about"], [/\b(\w+)in\b(?=\s)/gi, (m, a) => /^(go|com|lea|driv|argu|do|hav|tak|mak|sit)$/i.test(a) ? a + "ing" : m], [/\bn\b(?= \w)/gi, "and"], [/\s\+\s/g, " and "], [/\bfri\b/gi, "friday"], [/\bsat\b(?= (night|morning)|\s*(,|$))/gi, "saturday"], [/\bmgr\b/gi, "manager"], [/\bpm\b(?=\s+(arm|report|result|results|shows|says|found|bruis\w*|head))/gi, "post-mortem"], [/\bbbq\b/gi, "barbecue"], [/\b1 (head)?light\b/gi, "one $1light"], [/\bpls\b|\bplz\b/gi, "please"], [/\bcos\b|\bcuz\b/gi, "because"], [/\bya\b/gi, "you"], [/\btho\b/gi, "though"],
    // US, UK and Australian words for the same things, and voice-to-text slips (Gemini round 9)
    [/\bash(bie|bee|by's|bey)\b/gi, "ashby"], [/\bcal(lam|um|lem)\b/gi, "callum"], [/\bbiskit\b/gi, "biscuit"], [/\bcell ?phone\b|\bcell\b(?= (number|records|phone))/gi, "phone"],
    [/\bparking lot\b|\bparking garage\b/gi, "car park"], [/\b(gas station|petrol station|service station)\b/gi, "servo"], [/\btrunk\b/gi, "boot"], [/\bhood\b(?= of (the|your) car)/gi, "bonnet"],
    [/\blawyer(ed)? up\b|\bsolicitor\b/gi, "lawyer"], [/\bmiranda( rights| warning)?\b|\bpace caution\b/gi, "caution"], [/\b(911|999|000|triple zero|triple nine)\b/gi, "111"], [/\bautopsy\b/gi, "post-mortem"], [/\bcarrier\b(?= (records|log|says))/gi, "phone company"], [/\btelco\b/gi, "phone company"],
    // Irish, Scottish, Indian and South African wording, and more voice-to-text slips (Gemini Nadia round 2)
    [/\boak (rum|rome|roam|groom|rooms)\b/gi, "oak room"], [/\bbend? (arlo|harlow|arlow|carlo)\b/gi, "ben arlo"], [/\bco ?two\b|\bc o (2|two)\b/gi, "co2"], [/\bgraft\b/gi, "work"], [/\bknackered\b/gi, "tired"], [/\bpolis\b/gi, "police"], [/\bbakkies?\b/gi, "ute"], [/\brobots?\b/gi, "traffic lights"], [/,?\s*is it\s*\?/gi, "?"], [/\bkindly do the needful and\s*/gi, ""], [/\bdo the needful\b/gi, "help"], [/\bkindly\b/gi, "please"], [/\byour good name\b/gi, "your name"], [/\byer man\b/gi, "he"], [/\bshout(ed|s)? (the |a |you a |me a |us a )?(rounds?|drinks?|dinner|tab)\b/gi, "paid for the $3"], [/\bshoot through\b|\bshot through\b/gi, "leave"], [/\bcold ones\b/gi, "drinks"], [/\bsneakers\b|\btrainers\b/gi, "shoes"], [/\bbottle-?o\b/gi, "liquor store"], [/\bsnags\b/gi, "sausages"], [/\bwhen you'?re (both )?under the pump\b/gi, "under pressure"], [/\bwhere does (\w+) fit (in|into)\b/gi, "how does $1 fit into"], [/\bgave (him|her) both barrels\b/gi, "had a go at $1"]];
  // a chatty run-up ("Fair enough, vintage sounds flat out. Who's at home?"): the question is the last sentence that asks one
  // "You said Jordy 'slipped off'. How do you know he'd gone?" (Gemini round 10): the quote says what "he" is, the frame around it says nothing
  const lastAsk = q => { const parts = String(q).split(/(?<=[.!]["'”’]?)\s+/).map(x => x.trim()).filter(Boolean); if (parts.length < 2 || !/\?\s*$/.test(q)) return q; const a = parts.filter(x => /\?\s*$/.test(x)); if (!(a.length === 1 && a[0].length > 12)) return q;
    const lead = parts.slice(0, parts.indexOf(a[0])).join(" "), quoted = (lead.match(/["“”]([^"“”]{3,})["“”]/g) || []).join(" ").replace(/["“”]/g, "");
    const frame = /^(so |and |earlier |before )?(you (said|mentioned|told (us|me)|described (yourself|it|him|her) as|claim(ed)?|reckon(ed)?|called (it|him|her))|you'?ve said)\b/i.test(lead);
    if (frame && /\b(he|him|his|she|her|it|that|this|there|they|them|those|you two|you both)\b/i.test(a[0])) return lead.replace(/^(so |and |earlier |before )?(you (said|mentioned|told (us|me)|described (yourself|it|him|her) as|claim(ed)?|reckon(ed)?|called (it|him|her))|you'?ve said)\s*(that\s*)?/i, "").replace(/["“”.]/g, "") + ". " + a[0];
    return a[0]; };
  // full names ("Nadia Kerr") read as the first name, the way she'd talk about them
  const FULL = /\b(martin) kale\b|\b(nadia) kerr\b|\b(jordy) mason\b|\b(owen) lisle\b|\b(priya) nair\b|\b(hine) walker\b|\b(leigh) morgan\b|\b(callum) haddon\b/gi;
  const LEADIN = /^\s*((cut the (waffle|crap|bs|bull\w*)|cut to the chase|enough( of the)? (waffle|chat|small talk)|stop (waffling|stalling)|spare me( the \w+)?|never mind (that|all that)|forget (that|all that))\s*[,—–:.!-]*\s*|before we (get|go|start|move) (in)?to [^,]*,|(just )?(quickly|briefly),|ok(ay)?,? so,?|so,|right,|now,|and so,?|(ok(ay)?,?\s*)?(fair enough,?\s*)?(let'?s get |let'?s go |anyway,?\s*)?back to (the case|friday|business)\s*[,—–:-]*)\s*/i;
  function pickJSON(p, emb) {
    const q = unaddress(section(p, "NEW QUESTION FROM THE DETECTIVE", "YOUR JOB"), p), l = q.toLowerCase();
    const tagv = (section(p, "turn_classification:", "\n") || "").trim();
    const put = section(p, "evidence_put_this_turn:", "\n");
    const lastA = (section(p, "TRANSCRIPT SO FAR", "NEW QUESTION FROM THE DETECTIVE").split("\n").filter(x => /^[A-Z]+: /.test(x) && !/^DETECTIVE: /.test(x)).pop() || "");
    // the offer of a drink is only answered near the start, and only once: a bare "yes" later is about something else
    // a short "yes please" or "no thanks" answers whatever she last offered (Steve, 23 Dec: "yes please" to her writing her number down got the tea line)
    const writeDown = /\bwrite (it|them|that|those|(it|them|that|those) down|down|your (details|number|email|contact)|me your)\b|\bjot (it|them) down\b/.test(l); const offerTea = /get you a (tea|cuppa|coffee|drink)|cup of tea\?|tea or (anything|coffee)/i.test(lastA), offerNumber = /write my (number|email)/i.test(lastA);
    const teaGone = section(p, "TRANSCRIPT SO FAR", "NEW QUESTION FROM THE DETECTIVE").split("\n").filter(x => /^DETECTIVE: /.test(x)).length > 4 || /^\S+_TEA_(YES|NO) \(already played\)/m.test(p) || (!!lastA && !offerTea && !/\b(tea|coffee|cuppa|drink|water|milk|sugar|jug)\b/.test(l) && (offerNumber || /\?\s*$/.test(lastA) || section(p, "TRANSCRIPT SO FAR", "NEW QUESTION FROM THE DETECTIVE").split("\n").filter(x => /^DETECTIVE: /.test(x)).length > 3));
    const clips = section(p, "CLIPS (id [when it plays]: line)", "HOW TO CHOOSE").split("\n").map(x => x.match(/^(\S+)( \(already played\))? \[(.*?)\]: (.*)$/)).filter(Boolean).map(m => ({ id: m[1], played: !!m[2], when: m[3], line: m[4] }));
    const askWho = NAMES[((clips.find(c => /^[A-Z]_/.test(c.id)) || {}).id || "")[0]];
    const qt = toks(q); if (put && !/^0/.test(put)) qt.push(...toks(put));
    if (/^\s*when\b|what time/.test(l)) qt.push("time"); if (/^\s*where\b/.test(l)) qt.push("place");
    const detailRe = /\bwhat (colou?r|size|brand|make|model|number|shoes|clothes|shirt)\b|\b(wearing|had on|dressed in)\b|\bhow (many|tall|heavy|big)\b/, detail = detailRe.test(l), detailW = detail ? l.match(detailRe)[0] : "";
    // a remark or accusation rather than a question
    let statement = !/\?\s*$/.test(q) && !/^\s*(who|what|where|when|which|why|how|whose|did|do|does|was|were|is|are|have|has|had|can|could|would|will|should|tell|describe|explain|walk|talk|take|run|show|go on|and|please|sign|give|hand|let|have a|sit|look|come|any chance|mind if|would you mind|is it ok(ay)?|ok(ay)? if|might)\b/.test(l) && !/(^|[,;]\s*)(have|has|had|did|do|does|are|is|was|were|will|would|can|could)\s+(you|he|she|they|anyone|anybody|ben)\b/.test(l) /* "you mentioned he offered you a role, have you accepted it" asks a question (Gemini Nadia round 1) */;
    if (askWho === "jordy" && statement && (/[,;:—–-]\s*(why|how come|how|what|who|where|when|which|did|do|does|can|could|would|is|are|was|were|have|has)\b/.test(l) || (/^\s*(so |and |but )?you('re| are| were| was| went| left| rang| told| said| did| didn'?t| found| hate| play| took| ride| never| lost| knew| know|'ve| have| had)\b/.test(l) && !/\b(you did (the right thing|nothing wrong|everything|well|good)|no need to|not in (any )?trouble)\b/.test(l)))) statement = false;
    const qset = new Set(qt), again = /again|go over|repeat|from the (start|top)|once more/.test(l);
    const stockRe = /^[A-Z]_(DUNNO|NOTSURE|NOREM|DIDNT|TOLD|WHAT)(_\d+)?$|^(DUNNO|NOTSURE|NOREMEMBER|TOLD|WHATMEAN)$/;
    let best = null, bs = 0;
    for (const c of clips) {
      if (stockRe.test(c.id) || /_ALL_|^(YES|NO|[A-Z]_YES|[A-Z]_NO)$|_CURT$|CURT/.test(c.id)) continue; if (GATE[c.id] && !GATE[c.id].test(l)) continue; if (/_TEA_(YES|NO)$/.test(c.id) && teaGone) continue;
      const wt = toks(c.when), lt = toks(c.line);
      if (/\bwhere\b/i.test(c.when)) wt.push("place"); if (/\bwhen\b|what time/i.test(c.when)) wt.push("time");
      if (/CAUT(?!_EXPLAIN)|_NC_|_NC$|_P\d|PRESS|IMPROPER|SULKY|PRETEXT/.test(c.id)) continue;
      let s = 0; for (const w of qset) { const f = w === "martin" ? 0.5 : 1, nw = wt.filter(x => x === w).length; s += f * (2 * Math.min(nw, w === "martin" ? 1 : 2) + (lt.includes(w) ? 0.4 : 0)); }
      s = 3 * s / (2 * Math.max(qset.size, 1)) - 0.02 * wt.length;
      if (/^Follow-up on/.test(c.when) && s > 0) s += statement ? -9 : 0.6;
      if (/\b(tell me about|describe|explain|walk me|talk me|take me)\b/.test(l) && /Open question/.test(c.when) && s > 0) s += 1;
      if (/Open question|Asked about|Asked when|Asked if|Asked to|Asked how|Asked what|Asked who|Asked where|Asked for/.test(c.when) && s > 0) s += 0.3;
      if (put && !/^0/.test(put) && /Shown|shown|put|evidence/.test(c.when) && s > 0) s += 0.8;
      if (c.played && !again) s -= 2;
      if (s > bs) { bs = s; best = c; }
    }
    let id = best && bs >= (askWho === "owen" || askWho === "jordy" ? 1.4 : 0.9) ? best.id : null; // Owen: a loose word overlap alone is worse than an honest "not sure"
    // a close match to one of the written ways of asking beats the word count above
    { const A = (window.ASKS || {}), have = id => Object.values(A).some(x => x[id]);
      const extra = clips.filter(c => !have(c.id) && !stockRe.test(c.id)).map(c => [c.id, c.when.replace(/^Follow-up on [^:]*:\s*/, "")]);
      // with the meaning model: its closeness, nudged by the word match so exact wordings still count
      const raw = section(p, "NEW QUESTION FROM THE DETECTIVE", "YOUR JOB"), ws = askScores(q, extra, askWho); if (raw.length > q.length + 15) { const wf = askScores(raw, extra, askWho); for (const k in wf) if (wf[k] > (ws[k] || 0)) ws[k] = wf[k]; } { /* a long, rambling question: its last clause is usually the real ask ("sorry to bother you, ..., how are you holding up?") */ const parts = q.split(/[,;:—–]|\.\s/).map(x => x.trim()).filter(x => x.split(/\s+/).length >= 3); if (q.split(/\s+/).length > 11 && parts.length > 1 && !/evidence_put_this_turn: [1-9]/.test(String(p))) { const wt = askScores(parts[parts.length - 1], extra, askWho); for (const k in wt) if (0.95 * wt[k] > (ws[k] || 0)) ws[k] = 0.95 * wt[k]; } } { /* a bare follow-up ("why?", "who?", "the job?", "and then?") is about what she just said: lines that follow on from her last answer get a lift (Gemini Nadia round 2) */ const rawQ = section(p, "NEW QUESTION FROM THE DETECTIVE", "YOUR JOB").trim().replace(/^(um+|uh+|so|and|ok(ay)?|right)[, ]+/i, ""); if (rawQ.split(/\s+/).length <= 3 && lastA && !(askWho === "jordy" && /\bwhat'?s (\w+ )?like\b|\btell me about\b|\bwho is\b/i.test(rawQ))) { const nrm = x => String(x).toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim(); const la = nrm(lastA.replace(/^[A-Z]+: /, "")), lc = la && (clips.find(c => c.played && nrm(c.line) === la) || clips.find(c => c.played && la.length > 20 && nrm(c.line).startsWith(la.slice(0, 40)))); if (lc) { const C = window.CASE && window.CASE.PEOPLE && window.CASE.PEOPLE[askWho], aft = new Set(); for (const g of ((window.FOLLOW || {})[askWho] || [])) for (const pt of g.pts || []) if ((pt.from || []).includes(lc.id) || (pt.q || []).some(f => f[0] === lc.id)) for (const f of pt.q || []) aft.add(f[0]); ws[lc.id] = (ws[lc.id] || 0) - 0.3; const bw = toks(rawQ.toLowerCase()).filter(w => !/^(the|a|and|so|then|um|uh|ok|okay|right)$/.test(w)), wh = (rawQ.toLowerCase().match(/^(why|who|where|when|how|what)\b/) || [])[1]; for (const k of aft) { if (k === lc.id) continue; const c = clips.find(x => x.id === k); if (!c) continue; const w = c.when.replace(/^Follow-up on [^:]*:\s*/, "").toLowerCase(); const hit = (wh && (new RegExp("\\b" + wh + "\\b").test(w) || (wh === "when" && /what time/.test(w)) || (wh === "why" && /how come/.test(w)) || (wh === "who" && /\b(anyone|anybody|someone|whose)\b/.test(w)) || (/^how (much|many)\b/i.test(rawQ) && /\b(worth|paid|cost|price|money|much|many)\b/.test(w)))) || bw.some(t => t.length > 2 && !/^(why|who|where|when|how|what)$/.test(t) && new RegExp("\\b" + t).test(w)); ws[k] = (ws[k] || 0) + (hit ? 0.75 : 0.15); } } } } const sc = emb ? Object.fromEntries(Object.keys(emb).map(k => [k, emb[k] + 0.3 * (ws[k] || 0)])) : ws; let bi = null, bv = 0;
      // "Did Nadia do it?" asks her to point at someone else, the same as a leading question does
      // a line about someone answers a question about them ("what's Nadia like?"), not one that only names them
      const aboutQ = !/\b(when|what time|where|why|how come|what did|did (she|he|they|nadia|owen|jordy|priya|leigh|hine|callum) \w+|(nadia|owen|jordy|priya|leigh|hine|callum) (rang|called|said|told|left|went|did|was doing|had on)|(were|was) \w+ (actually |really )?(and \w+ )?(there|at|around|in)|is \w+ (there|around))\b/.test(l) || /\b(how well do you know|do you know (her|him|nadia|owen|jordy|priya|leigh|hine|callum)\b|what do you know about|tell (me|us) (a bit |more )?about)\b/.test(l);
      const earlyTalk = section(p, "TRANSCRIPT SO FAR", "NEW QUESTION FROM THE DETECTIVE").split("\n").filter(x => /^DETECTIVE: /.test(x)).length < 3 || /\b(i'?m (a |the )?(detective|det|from the)|my name is)\b/.test(l);
      const pointsAway = /\b(nadia|owen|jordy|someone else|anyone else)\b/.test(l) && /\b(do(ne)? (it|this)|did (it|this)|kill\w*|hurt|responsible|involved|angry enough|behind)\b/.test(l);
      // evidence put with this question: her line for that evidence is the designed answer
      const layNow = +((section(p, "story_layers:", "\n") || "").match(/layer (\d)/) || [])[1] || 0;
      const shownCodes = (section(p, "evidence_shown_so_far:", "\n\n") || "").split("\n").map(x => x.split(":")[0].trim());
      // "MONEY before MPHONE" / "with MPHONE": the line written for what has already been shown
      const evFits = w => { let v = 0; const shownCodes2 = shownCodes.concat(putCodes); const b = w.match(/\bbefore ([A-Z]{3,})\b/); if (b && shownCodes2.includes(b[1])) v -= 0.3; const m = w.match(/\bwith ([A-Z]{3,})\b/); if (m && shownCodes2.includes(m[1])) v += 0.2; return v; };
      // among lines for that evidence, the one written for the layer she's at now
      const layFits = w => { if (!layNow) return false; let m = w.match(/layer (\d) breaks/i); if (m) return +m[1] === layNow;
        m = w.match(/layers? (\d) (?:to|and) (\d)/i); if (m) return layNow >= +m[1] && layNow <= +m[2];
        m = w.match(/(?:at|before|,) layer (\d)\b/i); if (m) return /before/i.test(m[0]) ? layNow < +m[1] : +m[1] === layNow; return false; };
      const putCodes = put && !/^0/.test(put) ? ((put.match(/\(([^)]*)\)/) || [])[1] || "").split(/,\s*/).filter(x => /^[A-Z]{2,}$/.test(x) || ((askWho === "owen" || askWho === "jordy") && /^[A-Z]+_[A-Z0-9]+$/.test(x))) : [];
      const putHit = c => putCodes.some(cd => new RegExp("\\b" + cd + "\\b").test(c.when));
      const ranked = [];
      for (const c of clips) { if (askWho === "jordy" && /^(CURT|YES|NO|PRESS_\d|J_PRESS_PL|J_IMPROPER|J_AGREE_\d|LOCKED_NO)$/.test(c.id) && !(c.id === "LOCKED_NO" && /\block\w*\b/.test(l))) continue; if (/^A leading question/i.test(c.when) && tagv !== "LEADING" && !(/_HELPS$/.test(c.id) && pointsAway)) continue; if (GATE[c.id] && !GATE[c.id].test(l) && (!putHit(c) || GATE_STRICT.has(c.id))) continue; if (/_TEA_(YES|NO)$/.test(c.id) && teaGone) continue; { const lb = c.when.match(/layer (\d) breaks/i); if (layNow && lb && +lb[1] !== layNow && !(+lb[1] === layNow + 1 && putHit(c))) continue; } // her story only breaks one step at a time if (/_TEA_(YES|NO)$/.test(c.id) && teaGone) continue;
        // a statement ("I think you wiped your phone") doesn't ask a follow-up's question, so follow-ups only answer it on a written wording
        if (statement && /^Follow-up on/.test(c.when) && (ws[c.id] || 0) < 0.6) continue;
        if (pointsAway && /_ABOUT_/.test(c.id)) continue;
        if (/_ABOUT_/.test(c.id) && !aboutQ) continue;
        if (EVID_ONLY.test(c.id) && !(put && !/^0/.test(put))) continue;
        if (/_ST_THANKS$/.test(c.id) && earlyTalk) continue; if (c.id === "N_PANEL_NAME" && !shownCodes.concat(putCodes).includes("PANEL")) continue; // her code on the list only bites once the panel log is out
        const v = (sc[c.id] || 0) - (c.played && !again ? 0.1 : 0) + (GATE[c.id] && sc[c.id] ? 0.1 : 0) + (pointsAway && /_HELPS$/.test(c.id) ? 0.15 : 0) + (putCodes.length && putCodes.some(cd => new RegExp("\\b" + cd + "\\b").test(c.when)) ? 0.6 + (layFits(c.when) ? (/layer \d breaks/i.test(c.when) ? 0.4 : 0.2) : /layers? \d/i.test(c.when) ? -0.3 : 0) + evFits(c.when) : 0); ranked.push([c.id, v]); if (v > bv) { bv = v; bi = c.id; } } // a line whose key words the question uses gets a small lift
      ranked.sort((a, b) => b[1] - a[1]); window.ENQ_LASTPICK = ranked.slice(0, 3).map(([k, v]) => k + " " + v.toFixed(2)).join(", ");
      // a weak match is worse than an honest "I'm not sure": below the bar she gives a stock answer instead
      if (emb) id = bi && bv >= (statement ? EMB_STATEMENT : EMB_MIN) ? bi : null;
      else if (bi && bv >= 0.42) id = bi;
      // a small detail she has no line for (what colour, what he was wearing, how many) gets "I didn't notice", not a nearby line about the same night
      if (emb && id && detail && !Object.values(window.ASKS || {}).some(x => (x[id] || []).some(a => a.includes(detailW)))) id = (clips.find(c => /_DIDNT_/.test(c.id) && !c.played) || clips.find(c => /_DIDNT_/.test(c.id)) || {}).id || null;
    // things she has no way of knowing (Martin's PIN, the sale price, other people's evenings away from the estate): an honest "I don't know", not a nearby line
    const nadiaQ = /^N_/.test(id || ""), outside = nadiaQ ? OUTSIDE_N : askWho === "jordy" ? OUTSIDE_J : /^O_/.test(id || "") ? new RegExp(OUTSIDE.source + "|" + OUTSIDE_O.source) : OUTSIDE;
    if (id && (outside.test(l) || (!nadiaQ && /\b(leigh|wade|grant|ben)\b/.test(l) && /\b(what time|when|did|was|were|had|has)\b/.test(l))) && !((ws[id] || 0) >= 0.6)) id = (clips.find(c => /_DUNNO_/.test(c.id) && !c.played) || clips.find(c => /_DUNNO_/.test(c.id)) || {}).id || id; }
    // a bare "yes" or "okay" once the small talk is over isn't a question: she just waits for the next one
    const shortYes = /^\s*(yes|yeah|yep|yup|ok(ay)?|right|sure|cool|mm+|uh[- ]?huh|go on|alright|please|cheers|thanks|thank you|if you (could|don'?t mind)|that'?d be (great|good|lovely|handy)|that would be (great|good|lovely|handy))\b[\w\s,'.!]{0,24}$/.test(l) && !/\?\s*$/.test(q) && !/\b(no|nah|nope)\b/.test(l);
    const shortNo = /^\s*(no|nah|nope|i'?m (good|fine|right|ok(ay)?|sweet))\b[\w\s,'.!]{0,24}$/.test(l) && !/\?\s*$/.test(q);
    if (offerNumber && shortYes) id = (clips.find(c => /_PF_CONTACT_GIVE$/.test(c.id)) || {}).id || "NOD";
    else if (offerNumber && shortNo) id = "NOD";
    else if (writeDown && !/^\S+_PF_CONTACT_GIVE \(already played\)/m.test(p)) id = (clips.find(c => /_PF_CONTACT_GIVE$/.test(c.id)) || {}).id || id;
    else if (teaGone && /^\s*(yes|yeah|yep|yup|ok(ay)?|right|sure|cool|mm+|uh[- ]?huh|go on|alright)\W*$/.test(l)) id = "NOD";
    else if (/^\s*((ok(ay)?|right|alright|fine),?\s*)?(noted|moving on|let'?s move on|got it|understood|fair enough|carry on)\W*$/.test(l)) id = "NOD"; // "okay, noted", "right, moving on" (Gemini round 11)
    if (/They were cautioned last turn/.test(p) && /understand|go on|carry on|continue|ok to|happy to/.test(l)) id = (clips.find(c => /CAUT_PROC/.test(c.id)) || {}).id || id;
    const pickU = re => (clips.find(c => re.test(c.id) && !c.played) || clips.find(c => re.test(c.id)) || {}).id;
    if (/\b(catch you (later|soon)|see you (later|soon|round(?! (there|here|the|that|back)))|give you a (yell|call|ring|bell|buzz)|that'?ll do (us|me)?|that'?s all for (now|today)|we'?ll be in touch|i'?ll be in touch|thanks for your time|cheers for (that|your time))\b/.test(l) && !/\?\s*$/.test(q)) id = pickU(/_ST_THANKS$/) || id;
    else if (/\b(did|were|was|have|are|do) (you|u|ya) (two )?(ever )?(fuck\w*|shag\w*|bang\w*|screw\w*|root\w*|bonk\w*|sleep\w* with|slept with|hook\w* up with|get it on with|do it with)\b/.test(l) || /\b(fuck\w*|shag\w*|bang\w*|screw\w*|root\w*|bonk\w*) (martin|him|your boss)\b/.test(l)) id = pickU(/_PF_AFFAIR$/) || id; // crude affair question (Steve, 23 Dec: "did you fuck martin")
    else if (/\b(sorry (to hear|for your loss|about (martin|what happened|everything))|(my|our) condolences|sorry he'?s gone|sorry about your (boss|friend))\b/.test(l) && !/\?\s*$/.test(q)) id = pickU(/_ST_CONDOL$/) || pickU(/_ST_GOON$/) || id; // "I'm sorry to hear about Martin": she takes it, not a fact line
    else if (/\b(rugby|cricket|league|warriors|wahs|all blacks|black caps|silver ferns|netball|footy|super rugby|weather|brisk|chilly|freezing|rain(ing|y)?|sunny|nice day|vote[ds]?|election|holiday plans|christmas plans|church|religio\w*|pray\w*|salary|wages?|(how much|what) do (they|you) (actually )?(pay|earn)\w*|mug|locally made|movies?|films?|tv shows?)\b/.test(l) && !/\b(martin|friday|saturday|night|barbecue|bbq|winery|estate|ferment|phone|car|bed|callum|biscuit|dog|gate|home|tank|co2|police)\b/.test(l) && !(askWho === "jordy" && /\b(pub|settler'?s|bar|boys|seconds|team|club|telly|tv|mates|drink\w*|beers?|watch\w*)\b/.test(l)) || /\bfavou?rite\b/.test(l) && !/\b(martin|friday|night|ferment|tank|barbecue|bbq)\b/.test(l) && !/evidence_put_this_turn: [1-9]/.test(p)) id = pickU(/_ST_OFF_/) || id;
    if (askWho === "jordy" && !/\?\s*$/.test(q) && /^\s*(ok(ay)?,?\s*|right,?\s*)?that'?s (the|your) [\w ]{2,20}[,.]? ?(now|next|and now)\b/.test(l)) id = "NOD";
    if (askWho === "jordy" && !/evidence_put_this_turn: [1-9]/.test(p) && (/\b(before we (wrap|finish|go(?! (any )?(further|on|through|over|back|in)))|wrap (it |things )?up|get you anything|let you go|you can (go|head|leave)|you'?re (free|grand|good|right) to (go|head|leave)|free to go|head (off|home)|get out of here|off you go|on your way)\b/.test(l) || /^\s*(done|all done|that'?s it|that'?s all)\W*$/.test(l))) id = pickU(/_ST_THANKS$/) || id;
    if (askWho === "jordy") { const rest = l.replace(/^\s*(hi|hello|hey|g'?day|kia ora|(good )?(morning|afternoon|evening))\b[\s,!.]*(jordy\b[\s,!.]*)?/, "").replace(/^(i'?m|my name is|this is|it'?s)\s+(detective|det|sergeant|sgt|constable|officer|inspector)(\s+(senior|sergeant|constable))?\s+\w+[\s,!.]*/, "").replace(/^(and )?(i'?m |we'?re )?(from|with) the (police|enquiry|investigation|cid)\b[\s,!.]*/, "").trim();
      if (rest === "" && /^\s*(hi|hello|hey|g'?day|kia ora|(good )?(morning|afternoon|evening))\b/.test(l)) id = "NOD";
      else if (/\b(cricket|netball|all blacks|black caps|weather|election|church|super rugby)\b/.test(l) && !/\b(martin|friday|saturday|pub|settler'?s|winery|estate|ferment|plunge|door|tank|barbecue|bbq|boys)\b/.test(l)) id = pickU(/_ST_OFF_/) || id; } // Jordy
    if ((askWho === "jordy" && !(/evidence_put_this_turn: [1-9]/.test(p) && id && !stockRe.test(id)) && /^\s*anything\W*$|\b(do you have|have you got|is there) anything (else )?(left|to add|you want to add)\b|\banything (you want|you'?d like|else you want|else you'?d like) to add\b|\banything to add\b/.test(l)) || /anything (else|more)|is there (anything|something)|what('?s| is) the main thing (we'?re|we are) missing|anything we'?(ve)? missed/.test(l) && !/\bif anything\b|\b(need|want|have) anything (else|more)\b/.test(l) && !(askWho === "jordy" && /evidence_put_this_turn: [1-9]/.test(p) && id && !stockRe.test(id)) && !(askWho === "jordy" && /\banything else (\w+ )?(on|in|at|near|under|by|about the|sitting|lying|there|left out)\b|\bget you anything\b/.test(l)) && !(best && /^Follow-up on/.test(best.when) && bs >= 2)) id = (clips.find(c => /_ALL_/.test(c.id) && !c.played) || clips.find(c => /_ALL_/.test(c.id)) || {}).id || id;
    if (!id && statement) {
      // pushed without a question: a guarded line, or "what do you mean?"
      const pick = re => (clips.find(c => re.test(c.id) && !c.played) || clips.find(c => re.test(c.id)) || {}).id;
      if (/\b(hiding|holding (something )?back|not telling|haven'?t told|more to (it|this))\b/.test(l)) id = pick(/_ALL_/);
      else if (/\b(don'?t believe|not true|doesn'?t add up|lying|lie|bullshit|rubbish|that'?s not (right|what))\b/.test(l)) id = pick(/_TOLD_/);
      else if (/^\s*(you('?ve| have| had| were| was| went| drove| took| stole| wiped| deleted| reset| lied| know| killed| did| must)|\w+ (told|said to) us you|i (think|know|reckon) you)\b/.test(l)) id = pick(/_TOLD_/);
    }
    if (!id) {
      if (tagv === "CLOSED_YN" && /bare_yes_no_allowed: true/.test(p)) id = (clips.find(c => /(^|_)NOTSURE/.test(c.id)) || {}).id;
      id = id || (clips.find(c => /(^|_)DUNNO/.test(c.id)) || clips.find(c => /(^|_)NOTSURE/.test(c.id)) || clips[0] || {}).id;
    }
    // a leading question with a wrong detail ("You left at ten-thirty, didn't you?"): she corrects it, then gives the right fact (Gemini Nadia round 3)
    if (askWho === "nadia" && !(put && !/^0/.test(put))) {
      const confirm = /(,\s*|\s)(right|correct|yeah|eh|yes|no)\s*\?\s*$|\b(didn'?t|don'?t|doesn'?t|wasn'?t|weren'?t|haven'?t|hasn'?t|isn'?t|aren'?t|won'?t|can'?t|did|was|were|is|are|have|do) (you|he|she|it|they|i|there)\s*\??\s*$|^\s*(so |and )?(you|martin|he|owen|jordy|tess|the \w+)\b[^?]*\?\s*$/.test(l);
      const num = "(\\d+(:\\d\\d)?|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|fifteen|twenty|thirty|fifty|midnight|noon)";
      const W = [
        [/\b(years?)\b/, new RegExp("\\b" + num + " years\\b"), /\bnine years\b|\b9 years\b/, "N_ST_JOB"],
        [/\b(barbecue|bbq|barbie)\b/, /\b(start\w*|kick\w*|began|begin)\b/, /\b(half (past )?five|five[- ]?thirty|5:?30|17:?30)\b/, "N_PF_BBQ_START"],
        [/\b(left|leave|went home|head(ed)? off)\b/, new RegExp("\\b(" + num + "|half past|quarter (past|to))\\b"), /\b(twenty to ten|9:?40|nine[- ]?forty|21:?40)\b/, "N_LEFT"],
        [/\b(sedan|suv|hatch\w*|van|wagon|car|motorbike)\b/, /\b(blue|red|black|silver|green|gr[ae]y|sedan|suv|hatch\w*|van|wagon|motorbike)\b/, /\b(white|ute|pickup)\b/, "N_PF_CAR"],
        [/\b(stake|share|percent|%)\b/, new RegExp("\\b" + num + " ?(percent|%)"), /\b(two|2) ?(percent|%)/, "N_PF_SHARE"],
        [/\bmut\w*\b/, new RegExp("\\b" + num + " hours?\\b"), /\b(eight|8) hours?\b/, "N_FAN"],
        [/\b(tablet|last entry|last log)\b/, new RegExp("\\b(" + num + "|o'?clock)\\b"), /\b(23:?05|11:?05|eleven[- ]?oh[- ]?five|five past eleven)\b/, null],
        [/\b(gumboots?|boots?|shoes?|wellies)\b/, /\bsize[- ]?(\d+|five|six|eight|nine|ten|eleven)\b|\byou wear (gumboots|wellies)\b/, /\bsize[- ]?(7|seven)\b/, "N_PF_BOOTS"],
        [/\b(rang|called|phoned|rung|ring|call)\b/, /\b(owen|tess|leigh|priya|hine|callum|ben|grant|your sister|ruth)\b(?=.*\bsaturday\b)|\bsaturday\b.*\b(owen|tess|leigh|priya|hine|callum|ben|grant)\b (rang|called|phoned)/, /\bjordy\b/, "N_F_SAT_WHO"],
        [/\b(codes?)\b/, /\b(jordy|owen|priya|leigh|hine|callum|grant|ben)\b/, /\bno\b/, "N_CODES"],
        [/\b(sell\w*|sale|buyer)\b/, /\b(sydney|melbourne|auckland|american|french|chinese|japanese|overseas|foreign|brisbane|perth)\b/, /\bte awa\b/, null]
      ];
      const hit = confirm && W.find(([t, wr, ok]) => t.test(l) && wr.test(l) && !ok.test(l));
      if (hit) { const wid = (clips.find(c => /_WRONG_/.test(c.id) && !c.played) || clips.find(c => /_WRONG_/.test(c.id)) || {}).id;
        if (wid) { const fact = hit[3] && clips.find(c => c.id === hit[3] && !c.played) ? hit[3] : null; const kind0 = 0; return { rapport_delta: kind0, set_id: wid, also: fact ? [fact] : [], multi: !!fact, adopted: null, flags: [], coach: "A wrong detail: she corrects it." }; } }
    }
    if (askWho === "jordy" && /\bsorry (for|about) (what|everything) you'?ve\b|\bsorry you had to\b|\bthat must have been (awful|horrible|terrible|hard|a shock)\b|\b(terrible|awful|horrible) thing to (come across|find|walk into|see)\b/.test(l) && !/\?\s*$/.test(q) && (!id || id === "NOD" || /_ST_/.test(id) || stockRe.test(id))) id = (clips.find(c => c.id === "J_ST_CONDOL") || {}).id || id;
    if (askWho === "jordy" && !/\?\s*$/.test(q) && /^\s*(no need to|don'?t (beat|worry|stress|blame)|you did (the right thing|nothing wrong|everything you could|well)|it'?s (ok|okay|alright|fine)|that'?s (ok|okay|alright|fine|understandable))\b/.test(l) && !/\b(why|what|who|how|when|where|did you|were you|can you|could you)\b/.test(l)) id = "NOD";
    if (askWho === "jordy" && /\b(caution|cautioned|your rights)\b/.test(l) && !/CAUT/.test(id || "") && !clips.some(c => /CAUT_EXPLAIN/.test(c.id))) id = pickU(/(^|_)WHAT(MEAN|_\d)/) || pickU(/_DUNNO_/) || id;
    const kind = /\b(sorry for your loss|must be hard|take your time|i understand|thank you|thanks|appreciate|i'?m here because|looking into)\b/.test(l) ? 1 : /\b(liar|lying|bullshit|stupid|idiot|or else)\b/.test(l) ? -1 : 0;
    const kindJ = askWho === "jordy" && kind === 0 && /\bnot in (any )?(trouble|bother|strife)\b|\byou did (the right thing|everything you could|nothing wrong)\b|\bsorry (for|about) (what|everything) you'?ve\b|\bsorry you had to\b|\bnobody'?s blaming you\b/.test(l) ? 1 : kind;
    return { rapport_delta: kindJ, set_id: id, adopted: null, flags: [], coach: emb ? "Answer picked on the phone, by meaning." : "Answer picked on the phone, by word matching (the meaning model hasn't loaded)." };
  }
  function requestJSON(p) {
    const req = section(p, "REQUEST:", "\n"), qt = new Set(toks(req));
    const opts = section(p, "WHAT THE TEAM COULD GET FOR THIS TYPE", "Rules:").split("\n").map(x => x.match(/^(\S+): (.*)$/)).filter(Boolean);
    const ids = []; for (const [, id, d] of opts) { const dt = toks(d); let s = 0; for (const w of qt) if (dt.includes(w)) s++; if (s >= 2 || (s >= 1 && dt.length <= 6)) ids.push(id); }
    return { ids, vague: qt.size < 2 };
  }
  // the meaning model, when it has loaded: scores each line offered by closeness in meaning to the question
  const OUTSIDE = /\b(pin( number)?|passcode|what breed|how much (is|are|was|were) \w+ (offering|paying|worth)|offer(ing|ed)? to buy|insurance|life policy|beneficiar\w*|brix|oak room|takeaway)\b/;
  const OUTSIDE_N = /\b(pin( number)?|passcode|what breed|insurance|life policy|beneficiar\w*|takeaway)\b/; // Nadia knows the Oak Room, Ben and the sugar readings
  const EMB_MIN = 0.52, EMB_STATEMENT = 0.6, EVID_ONLY = /^(T_(DOG_1|L2|BOOK_1|PM)|N_(PCODES|GATE_NONE|SERVO_UTE|NCAR|TABLET|PRINT|NHOME_L1|NHOME_L2|MPHONE_TEXT))$/;
  // a few lines only make sense if the question says so in words: a flat denial needs the question to be about
  // killing or hurting him, the tours answer needs tours. Without this a close-sounding question can pull them in.
  const GATE_STRICT = new Set(["N_NOSALE", "N_MPHONE_TEXT", "N_NPHONE_L2", "N_PANEL_NAME"]); // Martin's phone holds both: the question's words say which part is meant
  const GATE = {
    // Nadia (25 Dec)
    N_F_TEXT: /\b(a word|word with|text\w*|txt\w*|messag\w*|contact\w*|reach(ed)? out|call\w*|rang|ring|phon\w*|hear from|heard from|touch|speak|spoke|talk\w*|in touch|sms|wrote|write)\b/, N_F_OAK_WHO: /\b(who|anyone|anybody|saw|seen|see|witness\w*|place you)\b/,
    // round 2 (Gemini): the 22:22 text is its own follow-up; a plain "did you ...?" isn't an accusation; going in isn't describing the room
    N_NPHONE_L2: /^(?!.*\b(22:?22|10:?22|ten twenty[- ]?two|unidentified|unknown (number|line))\b)(?!.*\bwho\b.*\b(text|sms|messag)\w*)(?=.*\b(phone|tower|mast|pings?|pinged|records?|cell|mobile|handset|gap|dark|signal|town|jumped|logs?)\b)/,
    N_ACCUSED: /^(?!\s*(what|when|where|how long|which)\b)(?!.*\b(didn'?t|did not) know\b)(?!\s*(did|do|have|were|was|are|can|could) you\b(?!.*\b(didn'?t you|kill\w*|murder\w*|hurt)\b))/, N_ACCUSED_2: /^(?!\s*(what|when|where|how long|which)\b)(?!\s*(did|do|have|were|was|are|can|could) you\b(?!.*\b(didn'?t you|kill\w*|murder\w*|hurt)\b))/,
    N_PF_FERM_ABOUT: /^(?!.*\b(go|goes|went|gone|been|were you|was you|did you|enter\w*|inside|again)\b)/,
    N_PF_TESS_LAST: /\btess\b/, N_PF_GATE_SHUT: /\bgate\b/, N_PF_ALONE: /\b(with you|riding|passenger|on your own|alone|by yourself)\b/,
    N_LEFT: /^(?!.*\b(bar|oak ?room|pub|courtyard|went back|go back|back to|came back|who|text\w*|messag\w*|where (did|were|was)|take you|line of sight)\b)/, N_TESS_MARTIN_0: /\b(between|getting on|get on|got on|treat\w*|fall(en)? out|fell out|relationship|going on|frosty)\b/,
    N_OWEN: /\b(owen|nephew|he|him|his)\b/,
    N_F_OWEN_CALLS: /\b(owen|he|him|his|trouble|bad calls?|nephew|liability)\b/, N_F_PEG_WHO: /\b(peg\w*|door)\b/, N_ROOM: /\b(happened|think|theory|reckon|room|guess|idea)\b/,
    N_F_START_WAY: /\b(how did you get in|early|quarter to seven|6 ?4[58]|six forty|sign\w*|gate log|8 ?1[02]|eight|which way|first thing|before the gate)\b/,
    N_ST_DAY: /^(?!.*\b(courtyard|friday|night|bar|there|then|after|when|equity|codes?|phone|back|share)\b).*\b(how|holding up|ok|okay|alright|feeling|coping|going|doing)\b/,
    N_ST_CONDOL: /^(?!.*\bsorry,? (to (bother|trouble|interrupt|keep|disturb|drag)|the |i mean|i meant|my mistake|that'?s (all|it)))(?!.*\b(that'?s all|all i (had|have|need)|that'?s it for)\b)(?=.*\b(sorry|condolence\w*|loss|passing|passed)\b)/, N_ST_GOON: /^(?!.*\b(how|what|where|who|why|news|friday|martin|tell|heard?)\b)/,
    N_PF_BBQ_START: /\b(barbecue|bbq|start\w*|kick\w*|party|get there|got there|arrive\w*|begin|began)\b/,
    N_PF_FRISTART: /^(?!.*\bhome\b).*\b(start\w*|get in|got in|arrive\w*|morning|to work|sign\w*|clock\w*)\b/,
    N_PF_SIGNED_IN: /\b(sign\w*|clock\w*|swipe\w*|book)\b/, N_PF_SIGNIN: /\b(sign\w*|clock\w*|book|timesheet|log (your|their) hours|record (your|their) hours)\b/,
    N_PF_PANEL: /\b(panel|codes?|manager|fan|alarm|gas)\b/, N_PF_CODE: /^(?!.*\btop gate\b).*\b(gate|codes?|keypad|get in|swipe)\b/,
    N_PF_PARK: /\bwhere (did|do) you (usually |normally )?park\b|\bwhere was (your|the) (ute|car) parked\b|\bpark(ed)? (it|the ute|your ute)\b/,
    N_PF_CAR: /^(?!.*\b(to the bar|over to the bar|get a lift|got a lift|oak ?room|get there|got there)\b)(?=.*(\b(car|vehicle|ute|truck|wheels)\b|\bwhat (do|did) you drive\b))/,
    N_PF_ORDER: /\b(left (first|before|after)|who left|before (you|jordy|her)|after (you|jordy|her) left|first or|what order|in order|still there when you left)\b/,
    N_F_LEFT_HOW: /\b(how do you know|how did you know|how are you sure|sure|clock|watch|time right|how d(o|id) you get the time|pin (it )?down|dash\w*)\b/, N_F_LEFT_WHO: /\b(who|anyone|still (there|going|standing))\b/,
    N_FR_JOB: /^(?!.*\b(offer\w*|alibi|rival|ben|arlo)\b).*\b(job|work|role|winemaker|vintage|day to day|what you do|duties|involve)\b/,
    N_ABOUT_BEN_L2: /^(?!.*\b(offer\w*|job|take|accept\w*|pitch\w*|table|confirm|back (you|that) up)\b)/, N_ABOUT_BEN: /^(?!.*\b(offer\w*|job|take|accept\w*|pitch\w*|table)\b)/,
    N_PANEL_M: /\b(martin|himself|he|him)\b/, N_F_FAN_ALARM: /^(?!.*\b(who|how long)\b)/, N_F_SALE_JOB: /\b(job|kept (you )?on|keep you|work|employ\w*|role|position)\b/,
    N_F_SHOUT_TIME: /^(?!.*\bwhen you\b)(?=.*\b(time|when|nine|how do you know|o'?clock)\b)/, N_OWEN_WHERE: /\b(owen|nephew|he|him)\b/,
        N_DENY: /^(?!.*\bwho\b).*\b(kill(ed|ing)?|a hand in|hurt|harm(ed)?|murder(ed)?|involved|responsible|did (it|this)|do (it|this)|to do with)\b/,
    N_L2: /\boak ?room\b|\btower\b|\bphone records\b|\bin town\b|\bben\b|\barlo\b|\bbar\b|\bpub\b|\bcamera|\blie\b|\blied\b|\blying\b|\btruth\b|rule you out|eliminate|where were you really|actually were|with (a man|someone|ben)|\bcourtyard\b/,
    N_L2_WHY: /\b(lie|lied|lying|why|keep (it|that) (quiet|secret)|didn'?t you (say|tell|mention)|hid(e|ing)?|cover\w*)\b/,
    N_KILL: /\bkill\w*\b|\bthreat\w*\b|everything (we|you) built/, N_KILL_2: /\bkill\w*\b|\bthreat\w*\b|everything (we|you) built/,
    N_PF_OWN_MONEY: /\b(money|cash|skint|hard up|debt|debts|bills|financ\w*|broke|owe|mortgage|struggl\w*)\b/, N_PF_SALE_WHO: /^(?=.*\b(who|whom|which|buyer|buying|bought|te awa|knew|know|told)\b).*\b(sale|sell\w*|te awa|buyer|buying|bought)\b/,
    N_PHONE_L1: /\b(phone|mobile|handset|cell|texts?)\b/, N_PHONE_L2: /\b(phone|mobile|handset|cell|texts?)\b/,
    N_ST_WHY: /^(?!\s*(who|what|where|when|which|why|how|did|do|does|was|were|is|are|could|would|can|will|have|has)\b)(?!.*\?\s*$)/,
    N_PF_CO2: /\b(co2|gas|carbon|dioxide|deadly|danger\w*|fumes?|breathe)\b/,
    N_LANE: /\btop gate\b|\bpadlock\b|\bchain\b|\btop way\b|\bother than\b.*\bgate\b|\bapart from the (front|main) gate\b|\bonto the estate\b|\bhow else\b|\bother way\b|\bback (way|gate|road|entrance|lane|track)\b|\blane\b|\bridge road\b|\banother (way|entrance|gate|road)\b|\bwithout (using |going through )?the (front )?gate\b|\bway in\b|\bentrances?\b/,
    N_ABOUT_WADE: /\b(wade|possum\w*|tuck|hunter|corrigan|spotlight\w*|rabbit\w*)\b/, N_ABOUT_GRANT: /\b(grant|te awa|buyer|whitfield)\b/,
    N_PF_INHERIT: /\b(inherit\w*|gets? (the|his|it)|his will|estate now|benefit\w*|owns? it now|left to)\b/,
    N_PF_SHARE: /\b(a share|your share|shares|stake|part[- ]?own\w*|own (any|a) (part|bit|piece)|equity|percent|piece of the)\b/,
    N_NOSALE: /\b(not selling|wasn'?t selling|call(ed|ing)? (it |the sale |the deal )?off|changed his mind|pulled out|(said|say|saying) no|walked (it )?back|wasn'?t going to sell|no sale|off the table|buyer|te awa|back(ed)? out|backing out)\b/, N_MPHONE_TEXT: /^(?!.*\b(then what|and then|after that|what next|call(ed|ing)? (it |the sale |the deal )?off|te awa|not selling|backed out|pulled out|no sale)\b).*\b(text\w*|message\w*|nine forty|9 ?49|21 ?49|noted|sleep|you sent|last thing)\b/,
    N_PANEL_NAME: /\b(code|codes|list|means|could have|your name (is |'?s )?on|one of (only )?three)\b/,
    N_PF_HOWDIED: /\b(how (he|martin) died|how did (he|martin) die|been told|cause of death|what (killed|happened to) (him|martin)|what do you know about (his|martin'?s) death)\b/,
    N_PF_ALARM_HEAR: /\b(hear|heard|loud|siren)\b/, N_PF_CAMS: /^(?!.*\b(courtyard|bar|oak ?room|pub)\b).*\b(camera\w*|cctv|footage|recorder|security)\b/,
    N_PF_BOOTS: /\b(boots?|shoes?|gumboots?|wellies|wellingtons|size|footwear|rubber boots)\b/,
    N_PF_KIDS: /\b(kids?|children|child|partner|married|husband|wife|seeing anyone|boyfriend|girlfriend)\b/,
    N_PF_PANEL: /\b(you|your)\b/, N_PF_ORDER: /\b(first|before|after|order|still there)\b/,
    T_F_RANG_TIME: /^(?!.*\b(111|911|999|000|ambulance|emergency|help|(hope|hoping|want\w*|going|mean\w*) to say|what did you (say|tell|want))\b)(?=.*\b(ring\w*|rang|call\w*|phone\w*)\b).*\b(time|when|o'?clock|what hour)\b/, T_F_RANG_WHY: /^(?!.*\b(111|911|999|000|ambulance|emergency|help|police)\b).*\b(why|how come|what for|reason)\b/,
    T_F_RANG_WHERE: /\b(where|place|spot|pulled over|pull over|parked|stopped)\b/,
    T_F_RANG_CALLUM: /\b(callum|husband)\b/, T_F_RANG_DOGLIE: /\b(dog|biscuit|lie|lied|lying|story|let (her|the dog) out)\b/,
    // round 9 (Gemini)
    T_PF_ORDER: /\b(first|before|after|order)\b/,
    T_PHONE_SIM: /\b(sim|iccid)\b/, T_F_DOG_TIME: /\b(dog|biscuit|let (her|the dog) out)\b/, T_F_ME_DOG: /\b(dog|biscuit|pet|pup\w*)\b/, T_PF_SIGNIN: /^(?!.*\bout\b)/,
    T_F_HOME_CALLUM: /^(?!.*\bwho is (your )?(callum|husband)\b)(?!\s*callum\s*\??\s*$).*\b(callum|husband|partner)\b/, T_ST_CONDOL: /\b(sorry|condolence\w*|loss|passing|passed)\b/, T_F_HOME_TIME: /^(?!.*\b(drive (from|to|in)|how long is the drive|commute)\b)(?=.*\b(time|when|o'?clock|what hour|how long)\b)/,
    T_F_LEFT_HOW: /\b(how do you know|how did you know|how'?d you know|how are you sure|sure|clock|dash)\b/,
    T_NOHELP_DENY: /\b(111|911|999|000|ambulance|emergency|help|call (someone|anyone)|ring (someone|anyone))\b/, T_DOG_WHY: /\b(dog|biscuit|story|let (her|the dog) out)\b/,
    T_F_GATE_LONG: /\b(gate|sit|sat|sitting|wait\w*|there|parked)\b/, T_F_NEWPH_WHERE: /\b(phone|old one|mobile|handset|lose|lost|it)\b/, T_F_SHOUT_WHAT: /^(?!\s*who (else )?(was|were|is)\b)(?=.*\b(argu\w*|shout\w*|row|nadia|angry|about|fight|blow\w*|went off|having a go|had a go|go at)\b)/,
    T_F_ARG_DOOR: /\b(door|shut|close|closed|lock\w*)\b/,
    // round 8 (Gemini): words that only look like these lines
    T_PF_PANEL_WHO: /\b(who|whose|anyone|anybody|else|which (people|staff))\b/, T_PF_FERM_ABOUT: /^(?!.*\b(go|goes|went|gone|been|were you|was you|did you|enter\w*|inside)\b)/,
    T_F_ME_CALLUM: /\b(job|work|do for (a )?living|teach\w*|does (he|callum) do|who is (your )?(callum|husband))\b|^\s*callum\s*\??\s*$/, T_FR_SAT: /\b(find out|found out|hear|heard|saturday|morning|news|who told you|learn\w*)\b/,
    T_PF_FRISTART: /^(?!.*\b(home|get back|got back|got in|get in)\b)/, T_F_JORDY_TIME: /\b(jordy|he|him)\b/, T_F_MONEY_BOOK: /\b(book|ledger|diary)\b/, T_F_GATE_IN: /\b(gate|code|keypad|drive|drove|through|in|go)\b/, T_F_SHOUT_WHO: /^(?!.*\b(mood|chairs?|tidy\w*|pack\w*|stack\w*|clean\w*)\b)/, T_PHONE_YES: /^(?!.*\b(keep|kept) (checking|looking at)\b)(?=.*\b(phone|mobile|cell|handset|device)\b)/,
    T_PF_CODE: /^(?!.*\b(how long|sit|sat|wait\w*|drive through|drove through|go in|went in|punch(ed)? (your|the) code in and)\b)/, T_F_SHOUT_TIME: /^(?!\s*who\b)(?=.*\b(time|when|nine|how do you know|o'?clock|how long)\b)/, T_F_SHOUT_REACT: /^(?!.*\b(after you left|you left|you do after)\b)/,
    T_F_LEFT_MARTIN: /^(?!.*\b(mood|before|still there|who was|who else)\b).*\b(martin|he|him|boss)\b/,
    T_WHO_ISSUES: /^(?!.*\b(whether you|did you|you hurt)\b).*\b(who|anyone|anybody|someone|any ?one|enem\w*|grudge|martin and nadia|nadia and martin|between them|did they get on|get on with each other)\b/,
    T_PF_CONTACT_GIVE: /^\b$/, T_PF_NEWNUM: /\bnew\b(?=.*\b(number|digits)\b)|\b(number|digits)\b(?=.*\bnew\b)/, T_FR_JOB: /\b(job|work|role|responsib\w*|day to day|what you do|duties)\b/, T_F_SPEECH: /\b(speech|said|say|toast|talk\w*|spoke|words)\b/, T_F_BED_LATER: /\b(bed|sleep|slept|turn(ed)? in|time|when|o'?clock)\b/, T_F_DAY_TEXT: /\b(text\w*|messag\w*|call\w*|rang|ring|phon\w*|hear from|heard from|contact\w*)\b/, T_PF_MARTIN_MOOD: /\b(seem\w*|mood|off|act\w*|strange|weird|upset|stress\w*|quiet|happy|alright|ok|okay|like|himself|normal|worried)\b/, T_PF_LASTSAW: /\b(saw|see|seen|last (time|saw|see))\b/, T_PF_CONTACT: /^(?!.*\bnew (mobile|cell|phone|number)\b)/, T_PF_PANEL: /^(?!.*\b(what('?s| is| was)|tell me|give me|read me)\b.*\bcode\b).*\b(code|panel|alarm|fan)\b/, T_PF_PANEL_ASK: /\b(what('?s| is| was)|tell me|give me|read me|say)\b.*\bcode\b/, T_PF_AFFAIR: /^(?!.*\bthe fuck\b).*\b(affair|sleep\w*|slept|sex\w*|fuck\w*|shag\w*|bang\w*|screw\w*|root\w*|bonk\w*|romantic\w*|seeing (each other|him)|together|relationship|involved|hook\w*|fling|thing going|an item|on the side|something going on|intimate|feelings|in love|love)\b/, T_PF_GUESTLIST: /\b(list|everyone|everybody|who (was|were)|people|guests?|names|present|there|attend\w*)\b/, T_ST_OTHERQ: /^\b$/, T_TEXT_MARTIN: /^(?!.*\b(from the (road|gate)|pulled over|who|sex\w*|affair|sleep\w*|romantic|seeing each other|together|intimate|sorry|condolences|when|last|111|911|999|000|ambulance|emergency|help)\b)/, T_PF_AGE: /\b(how old|age|born|birthday|year)\b/, T_ST_JOB: /^(?!.*\b(after|left|leave|time|did you do|number|mobile|phone|cell|line|email|walk|through|responsibilit\w*|callum|husband|partner|he|his)\b)/, T_ST_TEA_YES: /^(?!\s*(no|nah|nope)\b)(?!.*\b(no need|no thanks|no thank you|not for me|without|i'?m (fine|good|right|sweet)))/, T_ST_TEA_NO: /\b(no|nah|nope|not|without|fine|good|right|sweet|ok(ay)?|pass)\b/,
    T_DENY: /^(?!.*\bwho\b).*\b(kill(ed|ing)?|a hand in|hurt|harm(ed)?|murder(ed)?|involved|responsible|did (it|this)|do (it|this)|to do with)\b/,
    T_PHONE_WITHDRAW: /(?!)/, // the game plays this itself
    T_ST_WHY: /^(?!\s*(who|what|where|when|which|why|how|did|do|does|was|were|is|are|could|would|can|will|have|has)\b)(?!.*\?\s*$)/,
    T_ABOUT_NADIA: /nadia|winemaker/, T_ABOUT_OWEN: /owen|nephew/, T_ABOUT_JORDY: /jordy|cellar hand/, T_ABOUT_PRIYA: /priya|accountant|\baccounts\b|(does|do|keeps?) the books|bookkeep/, T_ABOUT_LEIGH: /leigh|partner/, T_ABOUT_HINE: /hine|neighbour|across the road/,
    T_PF_OWN_MONEY: /^(?!.*\b(shift\w*|mov\w*|took|take|taking|skim\w*|transfer\w*|deposits?)\b).*\b(money|debt|debts|bills|financ\w*|broke|owe|mortgage|struggl\w*)\b/, T_PF_SALE_WHO: /\b(sale|sell\w*|te awa|buyer)\b/,
    T_PF_FERM: /\bferment\b(?=.*\b(go|goes|went|gone|been|were you|was you|in there|enter\w*|inside|step\w*|set foot|near|touch\w*)\b)|\b(go|goes|went|gone|been|were you|was you|in there|enter\w*|inside|step\w*|set foot|near|touch\w*)\b.*\bferment/, T_MONEY_1: /\b(money|account|deposits?|bank\w*|company|ashby events)\b/,
    T_PANEL: /\b(fans?|panel|extract\w*)\b|(turn|switch)(ed|ing)? (it |them |the \w+ )?off/, T_DOG_1: /\b(out|night|late|friday|went|left|wander\w*|walk\w*|let)\b/,
    T_PF_SIGNED_IN: /\bsign(ed|ing)?\b(?!.*\bout\b)|\bsign[- ]?in\b|clock(ed)? in|swipe(d)? in|\bswipe\b/, T_PF_SIGNOUT: /\bsign(ed|ing)?\b.*\bout\b|\bsign[- ]?out\b|log(ged)? out|clock(ed)? out/, T_PF_BBQ_START: /^(?!.*\b((walk|talk|take|run) (me|us) through|swipe\w*|sign(ed)? in|clock(ed)? in)\b)(?=.*\b(what time|when|start\w*|arriv\w*|turn\w* up|kick\w* off|roll\w* in|get there|got there)\b).*\b(everyone|people|roll\w* in|barbecue|bbq|staff do|the do|party|function|turn(ing|ed)? up|arriv\w*|kick(ed)? off)\b/,
    // Nadia round 3 (Gemini): these come last so they win over earlier entries for the same line
    N_ST_GOON: /^(?!.*\b(how|what|where|who|why|news|friday|martin|tell|heard?)\b)|\b(mind if|can|could|may|ok if|okay if|alright if) (we|i) (get started|start|begin|kick off|ask( you)?)\b/,
    N_PF_DAYS: /^(?!.*\b(like )?day to day\b)(?=.*\b(days?|hours?|shifts?|roster\w*|weekends?|vintage|harvest|rush)\b)/,
    N_F_CODES_SHARE: /\b(codes?|pin|share\w*|pass\w*|hand\w*|give|gave|lend|lent|told|someone else)\b/, N_F_CODES_HOW: /\b(codes?|panel|manager|list|holds?)\b/,
    N_NEVER_BACK: /\b(back|return\w*|again|set foot|later|after)\b/, N_F_HOME_WHO: /\b(who|anyone|anybody|someone|alone|with you|see you|saw you|nobody|on your own)\b/,
    N_F_HOME_BED: /^(?!.*\btonight\b)(?=.*\b(bed|sleep|slept|turn(ed)? in|crash\w*|hit the (sack|hay|pillow)|time)\b)/,
    N_F_OAK_COURT: /\b(courtyard|out there|outside|out back|smok\w*|ben|bar|hour)\b/,
    N_F_SHOUT_REACT: /^(?!.*\b(tess|she|her)\b)(?=.*\b(martin|he|him|react\w*|respond\w*|say back|take it)\b)/,
    N_PF_BBQ_START: /^(?!.*\bwho (was|were|else)\b)(?=.*\b(barbecue|bbq|start\w*|kick\w*|party|get there|got there|arrive\w*|begin|began)\b)/,
    N_PF_LASTSAW: /^(?!.*\blast (text|message|thing he said)\b)(?=.*\b(saw|see|seen|glimpse|last (time|saw|see))\b)/,
    N_F_LANE_TIME: /\b(top gate|ridge|track|lane|walk\w*|on foot|far|distance|minutes|down from|up from|that way|from town|how long)\b/,
    N_ST_THANKS: /\b(thank\w*|thanks|cheers|appreciate\w*|goodbye|bye|that'?s (all|it|everything)|that covers|done for|wrap\w*|for now|be in touch|see you|let you (go|get back))\b/,
    N_PF_PANEL: /^(?!.*\bbar manager\b)(?=.*\b(you|your)\b)/,
    N_F_SALE_MARTIN: /\b(martin|he|him|his)\b.*\b(sell\w*|sale)\b|\b(sell\w*|sale)\b.*\b(martin|he|him|his)\b/,
    N_DENY: /^(?!.*\b(who|someone|somebody|anyone|anybody)\b).*\b(kill(ed|ing)?|a hand in|hurt|harm(ed)?|murder(ed)?|involved|responsible|did (it|this)|do (it|this)|to do with)\b/,
    N_F_LEFT_HOW: /^(?!.*\b(she|tess|briefing|tours?|panel)\b)(?=.*\b(how do you know|how did you know|how are you sure|sure|clock|watch|time right|how d(o|id) you get the time|pin (it )?down|dash\w*)\b)/,
    N_PF_FERM_ABOUT: /^(?!.*\b(go|goes|went|gone|been|were you|was you|did you|enter\w*|inside|again)\b)(?=.*\b(ferment\w*|room|tanks?|cellar|in there|layout|inside)\b)/,
    N_F_TEXT: /^(?=.*\b(martin|him|he)\b)(?=.*\b(speak|spoke|talk\w*) (to|with)\b)|\b(martin|him|he)\b.*\b(a word|word with|text\w*|txt\w*|messag\w*|contact\w*|reach(ed)? out|call\w*|rang|ring|phon\w*|hear from|heard from|touch|speak|spoke|talk\w*|in touch|sms|wrote|write|apolog\w*)\b|\b(a word|text\w*|txt\w*|messag\w*|apolog\w*|reach(ed)? out|in touch)\b/,
    N_PF_CAR: /^(?!.*\b(to the bar|over to the bar|get a lift|got a lift|oak ?room|get there|got there|what time|when)\b)(?=.*(\b(car|vehicle|ute|truck|wheels|pickup)\b|\bwhat (do|did) you (actually |really |usually )?drive\b))/,
    N_LEFT: /^(?!.*\b(bar|oak ?room|pub|courtyard|went back|go back|back to|came back|who|text\w*|messag\w*|where (did|were|was)|take you|line of sight|duck(ed)? in|code|punch\w*|keypad|gate)\b)/,
    N_ST_DAY: /^(?!.*\b(courtyard|friday|night|bar|there|then|after|when|equity|codes?|phone|back|share|money|financ\w*|debt\w*|broke)\b).*\b(how|holding up|ok|okay|alright|feeling|coping|going|doing)\b/,
    N_F_TEXT_WHERE: /\b(text\w*|messag\w*|sent|send|tapped|wrote|typed)\b/, N_F_HOME_TIME: /\b(time|when|what time|get home|got home|reach\w*|arriv\w*|o'?clock|how long)\b/,
    N_F_SHOUT_TIME: /^(?!.*\bwhen you\b)(?=.*\b(shout\w*|said|say|argu\w*|row|speech|outburst|blew|lost (it|your temper))\b)(?=.*\b(time|when|nine|how do you know|o'?clock)\b)/,
    N_F_OAK_HOME: /\b(home|back|leave|left|leaving|drive|drove|after|bed|straight)\b/, N_ABOUT_PRIYA: /\b(priya|accountant|accounts|bookkeep\w*|ledgers?|(who|does|keeps?|handles?) (does |keeps |handles )?the books)\b/,
    N_NEVER_BACK: /\b(back|return\w*|again|set foot|later)\b/, N_F_CODES_SHARE: /\b(codes?|pins?)\b/, N_F_CODES_TECH: /\b(tech\w*|installer|service|fitter|contractor|other codes?|another code|engineer|old code)\b/,
    N_ACCUSED: /^(?!.*\bback then\b)(?!\s*(what|when|where|how long|which)\b)(?!.*\b(didn'?t|did not) know\b)(?!\s*(did|do|have|were|was|are|can|could) you\b(?!.*\b(didn'?t you|kill\w*|murder\w*|hurt)\b))(?=.*\b(back|return\w*|went|go|kill\w*|did (it|this)|there|estate|winery|lying|lie|lied|story|after the bar|ferment|murder\w*|hurt|easy|blame)\b)/,
    N_ACCUSED_2: /^(?!.*\bback then\b)(?!\s*(what|when|where|how long|which)\b)(?!\s*(did|do|have|were|was|are|can|could) you\b(?!.*\b(didn'?t you|kill\w*|murder\w*|hurt)\b))(?=.*\b(back|return\w*|went|go|kill\w*|did (it|this)|there|estate|winery|lying|lie|lied|story|after the bar|ferment|murder\w*|hurt|capable|budge)\b)/,
    N_F_SALE_WHEN: /\b(sale|sell\w*|announc\w*|speech|told (everyone|them))\b/, N_F_SALE_KNEW: /\b(sale|sell\w*|know|knew|told|find out|found out|first hear\w*|heard)\b/,
    N_NEVER_BACK: /^(?!.*\bback then\b)(?!.*\b(speak|spoke|talk\w*|text\w*|call\w*|rang|ring|messag\w*|contact\w*|hear from|heard from)\b)(?=.*\b(back|return\w*|again|set foot|later)\b)/,
    N_F_SHOUT_TIME: /^(?!.*\bwhen you\b)(?=.*\b(shout\w*|said|say|argu\w*|row|speech|outburst|blew|blow(ing)? up|went off|go at|had a go|fight|lost (it|your temper))\b)(?=.*\b(time|when|nine|how do you know|o'?clock)\b)/,
    N_F_CODES_HOW: /\b(codes?|panel|manager|list|holds?|three|have it|only)\b/, N_F_CODES_SHARE: /\b(codes?|pins?|theirs|pass(ed|ing)? (it|them|theirs|codes?)? ?(on|along)|shar(e|ed|ing) (it|them|codes?|theirs))\b/,
    N_F_LEFT_GATE: /\b(gate|code|keypad|punch\w*|swipe\w*|log(ged)?)\b/,
    N_L1: /^(?!.*\b(speak|spoke|talk(ed)?) (to|with)\b)/,
    T_F_JOB_TOURS: /\b(tours?|ferment|safety|groups?|show (people|visitors))\b/
  };
  /* JORDY GATES START (from /mnt/project-files/enquiry/jordy/jordy_gates.js; only Jordy's lines) */
  Object.assign(GATE, {
    J_GLASS: /\b(glass|torch|bench|wine|in the room|in there|on the floor|anything else (in|on))\b/,
    J_FERM: /\b(like|describe|what'?s in|what is in|look like|layout|tell me about the ferment)\b/,
    J_ST_DAY: /^(?!.*\b(mum|mother|family|dad|time|left|leave|know|how long|friday|night|saturday|door|tank|plunge|fan|peg|morning shift|panel|phone|code|pub|barbecue|bbq)\b).*\b(how|holding up|ok|okay|alright|feeling|coping|going|doing|sleep|shaken|pale)\b/,
    J_WENTBACK: /\b(back|return\w*|again|later|midnight|twelve|23|11 ?pm|eleven|ten to twelve|that night)\b/,
    J_HOME: /^(?!.*\b(on the way|way home|see anyone|saw anyone)\b)(?=.*\b(home|bed|house|mum|place|flat|yours)\b)/,
    J_ALARM: /\b(alarm|siren|beep\w*)\b/,
    J_BIKE: /^(?!.*\b(route|which way|what way|road)\b)(?=.*\b(drive|ride|car|bike|motorbike|vehicle|get to work|get here|get there|transport|get around|get about)\b)/,
    J_ST_ME: /^(?!.*\b(martin|nadia|tess|owen|leigh|priya|hine|callum)\b)/,
    J_PL_DEF: /\b(what (is|'?s) (a |the )?plung\w*|what does (a )?plung\w*|why (do|would) you plunge|point of|explain|involve|actually is)\b/,
    J_SKIP_WHY: /\b(why|how come|what made|reason)\b/,
    J_TESS_CODE: /\b(tess|lost|lose|losing)\b/,
    J_BLAME: /\b(blame|guilty|fault|guilt)\b/,
    J_ST_WORK: /^(?!.*\bmartin\b)(?!.*\bhow long\b)(?=.*\b(do you like|enjoy\w*|love|hate|good (place|job)|is it (good|ok|okay|alright)|like working|like it|what'?s it like|what is it like|happy)\b)/,
    J_BBQ_START: /^(?=.*\b(barbecue|bbq|party|people|guests|everyone)\b)(?=.*\b(time|when|start\w*|kick\w*|get(ting)? going|began|begin|turn(ed)? up)\b)/,
    PEG_YES: /\b(peg\w*|hasp|shut from (the )?outside|locked from (the )?outside|bolted|latched)\b/,
    PEG_LOW: /\b(peg\w*|hasp|shut from (the )?outside|locked from (the )?outside|bolted|latched)\b/,
    J_PEG_D3: /\b(peg\w*|hasp|shut from (the )?outside|locked from (the )?outside|bolted|latched)\b/,
    J_PUB: /^(?!.*\b(martin|nadia|tess|owen|she|her|peg|door|who|when|what time|tell|told|tool|him)\b)(?!.*\bhe (go|went)\b)(?=.*\b(go|goes|went|head\w*|pub|bar|out|left|leave|after work|after the barbecue|drinking)\b)/,
    NOSEE: /^(?!.*\b(martin|him|again|cars?|vehicles?|utes?|motor|tell|told|know|knew|rough time|problem|issue|argu\w*)\b)(?=.*\b(see|saw|seen|spot\w*|around|about|way home|on the way)\b)/,
    J_FR_AFTER: /^(?!.*\b(martin|nadia|tess|owen|he|she|plung\w*|tool|next to|nine thirty|know|knew|missed|skip\w*|peg\w*|tell you|told you|say|said)\b)/,
    PANEL: /^(?!.*\bwho\b)(?=.*\b(panel|code|mute\w*|fan|alarm)\b)/,
    J_ST_ME: /^(?!.*\b(martin|nadia|tess|owen|leigh|priya|hine|callum|blame|guilt\w*|fault|peg|door|code|grog|drink\w*|pub|bar)\b)/,
    DISC_1: /^(?!.*\b(reckon|think|killed|cause of|left|leave|what time|the time)\b)/,
    DISC_2: /^(?!.*\b(reckon|think happened|killed|cause of)\b)/,
    PLUNGE_2: /^(?!.*\b(before|ever|again|who writes|who does the roster)\b)(?=.*\b(plung\w*|tank|half nine|nine ?thirty|9 ?:?30|21 ?:?30|roster|logged|tablet|text\w*|skip\w*|sickie|did (you|it)|didn'?t (do|you)|do it|done it|really|truth|honest|straight|what happened|explain)\b)/,
    J_BBQ_TESS: /\b(tess|she|her)\b/,
    J_WHY_PEG: /\b(peg\w*|hasp|door|monday|ring|rang|call)\b/,
    J_WHYHIDE_D: /\b(drag\w*|mov\w*|fan|button|pull\w*|touch\w*|left (that|it) out|leave (that|it) out)\b/,
    J_F_MOVE_HIDE: /\b(drag\w*|mov\w*|pull\w*)\b/,
    J_BBQ_WHO: /\b(barbecue|bbq|party|cookout|there|turn\w* up|show\w* up|guests|came)\b/,
    J_MORN_1: /^(?!.*\b(friday (morning|during|at work|day)|clock\w* in|last night)\b)/,
    J_MORN_FULL: /^(?!.*\b(friday (morning|during|at work|day)|clock\w* in|last night)\b)/,
    J_ST_JOB: /\b(how long|first vintage|when did you (start|begin)|end up|get the job|come to work|started|since when|years|months)\b/,
    J_BBQ_DRINK: /^(?!.*\b(pub|bar|settler'?s|grog|drinks|the boys)\b)(?=.*\b(drink\w*|beers?|drunk|alcohol|had a few|how much did you have)\b)/,
    J_F_CALL_WHEN: /\b(when|what time|time)\b/,
    J_FRI: /^(?!.*\b(got in|get in|sign\w*|clock\w* in|this morning|saturday morning)\b)/,
    J_FR_FRIDAY_L2: /^(?!.*\b(this morning|saturday morning)\b)(?=.*\b(tell me|walk me|talk me|take me|run me|what did you do|what happened|where were you|start again|real story|your (night|evening))\b)/,
    J_F_SKIP_MORN: /\b(when|plan\w*|going to|first thing|later|instead)\b/,
    J_NADIA_MARTIN: /\b(get on|got on|get along|got along|relationship|close|tight|like together|between them|how were)\b/,
    J_FR_MARTIN: /\b(martin|him|he|his|boss)\b/,
    J_SOUND: /^(?!.*\b(nadia|tess|owen|what (she|he) did|after (she|he) left)\b)(?=.*\b(hear|heard|smell\w*|noise|sound\w*)\b)/,
    J_ROW: /^(?!.*\bowen\b)(?=.*\b(nadia|argu\w*|row|fight|yell\w*|shout\w*|react\w*|take it|took it|noted|said to (him|martin))\b)/,
    J_F_ALARM_DO: /\b(alarm|siren|beep\w*|went off)\b/,
    J_ALARM: /^(?!.*\bwhat did you do\b)(?=.*\b(alarm|siren|beep\w*)\b)/,
    J_HOWDIED: /\b(him|martin|he|died|death|killed|kill|happened to)\b/,
    J_PF_SIGNIN: /\b(sign\w*|start\w*|got in|get in|book|clock\w* in)\b/,
    J_F_PL_TIME: /^(?!.*\b(left|leave|leaving)\b)/,
    J_F_DOOR_AIR: /\b(air|inside|in there|like|smell\w*|feel|felt|breath\w*|happened after|happened when)\b/,
    J_F_FAN_CODE: /^(?!.*\bwho (has|holds|knows|else has|can)\b)(?=.*\b(fan|mute\w*|alarm|turn\w* (it )?off|switch\w* (it )?off)\b)/,
    J_F_AFTER_WHO: /\b(who|anyone|anybody|mum|nadia)\b/,
    J_F_IS_OWEN: /\bowen\b/,
    J_F_FAN_TIME: /\b(time|when)\b/,
    J_PHONE_YES: /^(?!.*\b(we'?ve got|here'?s|this is|confirms|shows)\b)/,
    J_PHONE_NO: /^(?!.*\b(we'?ve got|here'?s|this is|confirms|shows)\b)/,
    PLUNGE_1: /^(?!.*\b(not in (any )?(trouble|bother|strife)|won'?t (get )?(in )?trouble|(nobody|no one)'?s (going to|gonna) (sack|fire)|it'?s ok(ay)? if you|be (honest|straight)|the truth|really|who writes|who does the roster|who puts)\b)/,
    J_ABOUT_TESS: /\btess\b/, J_ABOUT_NADIA: /\b(nadia|winemaker)\b/, J_ABOUT_OWEN: /\b(owen|nephew)\b/, J_ABOUT_LEIGH: /\b(leigh|partner|girlfriend)\b/, J_ABOUT_PRIYA: /\b(priya|accountant|accounts|books)\b/, J_ABOUT_HINE: /\b(hine|neighbou?r|across the road|over the road)\b/, J_ABOUT_CALLUM: /\b(callum|husband)\b/, J_ABOUT_OTHERS: /\b(grant|wade|ben|whitfield|corrigan|arlo)\b/, J_ABOUT_MUM: /\b(mum|mother|mom|family|parents)\b/,
    J_LASTSAW: /^(?!.*\b(when you did|did it|plung\w*|ferment|down there)\b)(?=.*\b(see|saw|seen|last|speak|spoke|talk\w*|said)\b)/,
    J_F_SKIP_TELL: /\b(tell|told|know|knew|anyone|anybody|someone|mention\w*)\b/,
    J_SKIP_BEFORE_2: /\b(skip\w*|miss\w*|before|caught|first time|ever)\b/,
    J_SKIP_BEFORE_1: /\b(skip\w*|miss\w*|before|caught|first time|ever)\b/,
    // round 2 (Gemini): words that only look like these lines
    J_F_SKIP_TELL: /^(?!.*\b(ambulance|emergency|you to do)\b)(?=.*\b(tell|told|know|knew|anyone|anybody|someone|mention\w*)\b)(?=.*\b(skip\w*|miss\w*|plung\w*|pub|boys|mates|rugby|sickie|it)\b)/,
    J_F_ARR_HOW: /^(?!.*\b(left|leave|leaving|barbecue|bbq|friday|helmet)\b)/,
    J_BBQ_TESS: /^(?!.*\bnadia\b)(?=.*\b(tess|she|her)\b)/,
    J_PHONE_YES: /^(?!.*\b(we'?ve got|here'?s|this is|confirms|shows|see (that|the|his|martin'?s) text|let you go)\b)(?=.*\b(phone|mobile|handset|device|download\w*|look at it|have a look)\b)/,
    J_PHONE_NO: /^(?!.*\b(we'?ve got|here'?s|this is|confirms|shows|see (that|the|his|martin'?s) text|let you go)\b)(?=.*\b(phone|mobile|handset|device|download\w*|look at it|have a look)\b)/,
    J_F_PEG_WHY: /\b(peg\w*|door|hasp|shut|lock\w*)\b/,
    J_PL_DEF: /^(?=.*\bplung\w*)(?=.*\b(what (is|'?s)|what does|why (do|would) you|point of|explain|involve|actually is|mean)\b)/,
    J_F_DOOR_AIR: /^(?!.*\b(peg\w*|why wouldn'?t|normally)\b)(?=.*\b(air|inside|in there|smell\w*|feel|felt|breath\w*|stuffy|happened after|happened when|stepping in|stepped in)\b)/,
    J_F_CODE_SINCE: /\b(codes?|keypad|gate)\b/,
    J_SKIP_WHY: /^(?=.*\b(why|how come|what made|reason)\b)(?=.*\b(skip\w*|miss\w*|plung\w*|pub|go out|went out|sickie|bail\w*|didn'?t (do|you)|not do)\b)/,
    J_WENTBACK: /^(?!.*\b(owen|nadia|tess|martin|he|she)('?s)? (was|were|did|went|doing)\b)(?=.*\b(back|return\w*|again|later|midnight|twelve|23|11 ?pm|eleven|ten to twelve|that night)\b)/,
    J_ABOUT_TESS: /^(?!.*\b(rang|ring|call\w*|phon\w*|codes?)\b)(?=.*\btess\b)/,
    J_ALARM: /^(?!.*\b(what did you do|codes?|who'?s got|who has|who can|mute)\b)(?=.*\b(alarm|siren|beep\w*)\b)/,
    J_F_CALL_WHAT: /^(?!.*\bwho (else )?(did|do|have) you\b)(?!.*\bwho else\b)/,
    J_F_CALL_WHEN: /^(?!.*\bwhat did you (say|tell)\b)(?=.*\b(what time|the time|time did|when did you|when was|how long|check|on your phone)\b)/,
    J_PEG_D3: /^(?!.*\b(friday|when you left|last night)\b)(?=.*\b(peg\w*|hasp|shut from (the )?outside|locked from (the )?outside|bolted|latched|wedged)\b)/,
    PEG_LOW: /\b(peg\w*|hasp|shut from (the )?outside|locked from (the )?outside|bolted|latched|wedged)\b/,
    PEG_YES: /\b(peg\w*|hasp|shut from (the )?outside|locked from (the )?outside|bolted|latched|wedged)\b/,
    J_F_PEG_TOUCH: /\b(touch\w*|hold|held|handle\w*|grab\w*|pull\w*|where is|now|hanging|prints?)\b/,
    J_F_PUB_WHO: /^(?!.*\b(mention\w*|tell|told) .*\b(skip\w*|miss\w*)\b)/,
    J_SHIFT: /^(?!.*\b(how long|for years|first vintage is it)\b)/,
    J_ST_JOB: /\b(how long|first vintage|new to|when did you (start|begin)|end up|get the job|come to work|started|since when|years|months)\b/,
    J_MOFF: /^(?!\s*after\b)/,
    J_F_FOUND_TOOL: /\b(near|next to|by (him|martin)|floor|lying|around (him|martin)|tool|anything)\b/,
    J_WHYHIDE_D: /^(?=.*\b(why|how come|hid\w*|quiet|keep|kept|didn'?t (say|tell|mention)|left (that|it) out|leave (that|it) out|cover\w*|lie|lied)\b)(?=.*\b(drag\w*|mov\w*|fan|button|pull\w*|touch\w*|it|that|him)\b)/,
    NOSEE: /^(?!.*\b(martin|him|again|cars?|vehicles?|utes?|motor|tell|told|know|knew|rough time|problem|issue|argu\w*|barbecue|bbq|tables|row)\b)(?=.*\b(see|saw|seen|spot\w*|around|about|way home|on the way|wave\w*|cross\w* (your|my) path|pass\w* (anyone|anybody|someone))\b)/,
    J_FR_AFTER: /^(?!.*\b(martin|owen|he|she|plung\w*|tool|next to|nine thirty|know|knew|missed|skip\w*|peg\w*|tell you|told you|say|said)\b)(?=.*\b(rang|ring\w*|rung|call\w*|phon\w*|after|while|next|then|wait\w*)\b|(?!.*\b(nadia|tess)\b))/,
    J_BBQ_TESS: /^(?!.*\b(nadia|rang|ring|rung|call\w*|phon\w*|ambulance)\b)(?=.*\b(tess|she|her)\b)/,
    J_BBQ_DRINK: /\b(drink\w*|beers?|drunk|alcohol|had a few|how much did you have|spirits)\b/,
    J_F_PL_TIME: /^(?!.*\b(left|leave|leaving|or skip|skip\w*)\b)(?=.*\b(how|know|sure|time|certain|when)\b)/,
    J_ABOUT_OWEN: /^(?!.*\b(was owen|owen (was|ever|been)|owen'?s nephew stuff)\b)(?=.*\b(owen|nephew)\b)/,
    J_FR_AFTER: /^(?!.*\b(martin|owen|he|she|plung\w*|tool|next to|nine thirty|know|knew|missed|skip\w*|peg\w*|tell you|told you|say|said|codes?|access)\b)(?=.*\b(rang|ring\w*|rung|call\w*|phon\w*|after|while|next|then|wait\w*|did you do)\b)/,
    CODE: /\b(codes?|keypad|tess'?s|gate|pin|access)\b/,
    J_OWEN_MARTIN: /\b(get on|got on|get along|got along|relationship|between|close|sort\w*|help\w*|money|like each other|how were|feel about)\b/,
    J_SHIFT: /^(?!.*\b(how long|for years|first vintage is it|friday|saturday|that day)\b)/,
    DISC_1: /^(?!.*\b(reckon|think|killed|cause of|left|leave|what time|the time|peg\w*|hasp)\b)/,
    J_F_DOOR_AIR: /^(?!.*\b(peg\w*|why wouldn'?t|normally|hear|heard|sound\w*|noise)\b)(?=.*\b(air|inside|in there|smell\w*|feel|felt|breath\w*|stuffy|happened after|happened when|stepping in|stepped in)\b)/,
    J_BACKROAD: /^(?!\s*(why|how come)\b(?!.*\b(servo|service station|camera)\b))/,
    J_BBQ_DRINK: /^(?!.*\b(pub|bar|settler'?s|the boys)\b)(?=.*\b(drink\w*|beers?|drunk|alcohol|had a few|how much did you have|spirits)\b)/,
    J_HOWDIED: /^(?!.*\b(texts?|messag\w*|plung\w*|tank|did it himself|did the plunge)\b)(?=.*\b(him|martin|he|died|death|killed|kill|happened to)\b)/,
    J_F_PEG_TOUCH: /\b(touch\w*|hold|held|handle\w*|grab\w*|where is|hanging|prints?)\b/,
    J_F_FAN_WHY: /\b(fan|button|panel|switch\w*|turn\w* (it|that) on|hit (it|that))\b/,
    DISC_1: /^(?!.*\b(reckon|think|killed|cause of|left|leave|what time|the time|peg\w*)\b)/,
    J_F_ARR_WHY: /\b(why|how come|reason|early|what for)\b/,
    J_BBQ_DRINK: /\b(drink\w*|beers?|drunk|alcohol|had a few|how much did you have|spirits)\b/,
    J_SHIFT: /^(?!.*\b(how long|for years|first vintage is it|friday|saturday|that day|left|leave|leaving|the time)\b)/,
    J_F_DOOR_AIR: /^(?!.*\b(why wouldn'?t|normally|hear|heard|sound\w*|noise)\b)(?=.*\b(air|inside|in there|smell\w*|feel|felt|breath\w*|stuffy|happened after|happened when|stepping in|stepped in)\b)/,
    J_F_MOVE_WHY: /\b(mov\w*|drag\w*|pull\w*|him|martin|out|doorway|door)\b/,
    J_F_DOOR_HOW3: /\b(how|peg\w*|open\w*|get (it|the door|in)|hasp|pull\w*|took)\b/,
    J_F_MOVE_WHY: /^(?=.*\b(why|how come|reason|what made|what for)\b)(?=.*\b(mov\w*|drag\w*|pull\w*|him|martin|out|doorway|door)\b)/,
  });
  const MISHEARD_J = [[/\b(how|what|where|why|who|when)'d\b/gi, "$1 did"], [/\b(911|999|000|111)\b/g, "the ambulance"], [/\bfib(bed|bing)?\b/gi, "lie"], [/\b(blow|blew|blown) (it|that) off\b|\bbail(ed)? on (it|that)\b|\bbunk(ed)? (it|that) off\b|\bskive(d)? (it |that )?off\b|\bflake(d)? on (it|that)\b/gi, "skip it"], [/\b(wrote|write|written|texted|text|messaged) (him )?back\b/gi, "reply"], [/\bnot in any (bother|strife)\b/gi, "not in trouble"], [/\bpolis\b/gi, "police"], [/\bmotor\b/gi, "car"], [/\bthe guy\b/gi, "martin"], [/\bcops?\b/gi, "police"], [/\btook off\b/gi, "left"], [/\bthe (party|shindig|do|get-together|cookout)\b/gi, "the barbecue"], [/\bwat\b/gi, "what"], [/\bu\b/gi, "you"], [/\bur\b/gi, "your"], [/\br\b/gi, "are"], [/\bplungers?\b/gi, "plunge"], [/\bpig\b/gi, "peg"], [/\brm\b/gi, "room"], [/\bdidnt\b/gi, "didn't"], [/\bjordys\b/gi, "jordy"], [/\bsettlers\b/gi, "settler's"], [/&/g, " and "], [/\bon the (lash|piss|turps|grog|sauce)\b/gi, "drinking"], [/\bgrog\b/gi, "drinks"], [/\b(rock|rocked|rocks) up\b/gi, "got here"], [/\bchuck(ed|ing)? a sickie on\b/gi, "skip"], [/\bapartment\b/gi, "home"], [/\b(operator|dispatcher|call taker)\b/gi, "ambulance"], [/\bcell( phone)?\b/gi, "phone"], [/\bseven forty[- ]?two\b/gi, "07:42"], [/\bseven forty[- ]?four\b/gi, "07:44"], [/\bseven fifty\b/gi, "07:50"], [/\bseven thirty[- ]?one\b/gi, "07:31"], [/\bseven thirty[- ]?two\b/gi, "07:32"], [/\beleven nineteen\b/gi, "23:19"], [/\b(twenty[- ]?three|eleven) oh[- ]?six\b/gi, "23:06"], [/\b(twenty[- ]?three|eleven) oh[- ]?five\b/gi, "23:05"], [/\b(twenty[- ]?three|eleven) oh[- ]?one\b/gi, "23:01"], [/\beleven fifty[- ]?one\b/gi, "23:51"], [/\beleven fifty\b/gi, "23:50"], [/\bnine fifty[- ]?four\b/gi, "21:54"], [/\bnine fifty[- ]?five\b/gi, "21:55"], [/\byer man\s+/gi, ""], [/\bon the motor\b/gi, "on the bike"], [/\bmotors\b/gi, "cars"], [/\bboss code\b/gi, "manager code"], [/\bknock (the fan|it) off\b/gi, "turn the fan off"], [/\b(corridor )?display\b/gi, "panel screen"], [/\bpinnacle\b/gi, "panel"], [/\bleave (him|martin) hanging\b/gi, "not reply"], [/\bon the bevvy\b/gi, "drinking"], [/\bpolis\b/gi, "police"], [/\bthe craic with\b/gi, "what's"], [/\bwee\s+/gi, ""], [/\baye\b/gi, "yeah"], [/\bbakkie\b/gi, "ute"], [/\bsettle us arms\b/gi, "settler's arms"], [/\bgeorgie\b/gi, "jordy"], [/\bare you knowing\b/gi, "do you know"], [/^\s*kindly\s+/i, ""]];
  const OUTSIDE_J = /\bwhat (tess|nadia|owen|she|he) (was|were) doing\b|\b(was|were) (owen|nadia|tess) (ever |often |usually |normally )?(in|at|down|around|near)\b|\b(pin( number)?|passcode|what breed|insurance|life policy|beneficiar\w*|takeaway)\b|\bwho (actually )?(muted|switched off|turned off|shut off)\b|\b(what|where) did (tess|nadia|owen) (do|go) (after|later|when she left|when he left)\b|\b(what|where) (was|did) (tess|nadia|owen) (doing|do|go|up to)\b.*\bafter\b|\b(what|where) (tess|nadia|owen) (did|went) after\b/; // Jordy knows the pubs, the plunges and the sugar readings
  /* JORDY GATES END */
  /* OWEN GATES START (from /mnt/project-files/enquiry/owen/owen_gates.js; only O_ ids) */
  Object.assign(GATE, {
    O_ST_DAY: /^(?!.*\b(how long|locked|key|cheers|thanks?|thank you|ta|friday|night|there|then|after|when|done|for now|leave it|money|phone|car|boot|jacket|shift|vines|vineyard|do (out|for|at))\b).*\b(how|holding up|ok|okay|alright|feeling|coping|going|doing|rough|good)\b/,
    O_ST_WORK: /\b(do you like|enjoy\w*|love|hate|good (place|job)|is it (good|ok|okay|alright)|like working|like it|what'?s it like|what is it like|happy|grounded)\b/,
    O_F_GAME_HOW: /\b(how|know|sure|when|what time|log\w*|stop\w*|finish\w*|call(ed)? it|pack\w*)\b/,
    O_F_CASES_BACK: /\b(why|how come|didn'?t|did not|keep|kept|hang\w* on|give (it|them) back|return\w*)\b/,
    O_F_TEXT_WHAT: /\b(say|said|says|read (me|it out)|word\w*|exactly|what was in|what did it)\b/,
    O_FR_MARTIN: /^(?!.*\b(sell\w*|sale|house|lights?|anything to do|kill\w*|hurt|dying|death|die|died|murder\w*|reckon about|think about the debt)\b)/,
    O_F_CASES_MATE: /\b(who|name|identify|tell me (who|his))\b/,
    O_F_CASES_WHAT: /\b(which|what (wine|kind|type|was it|was in)|what did you take)\b/,
    O_F_CASES_HOW: /\b(how|carr(y|ied)|load\w*|haul\w*|21|twenty|long|trips?)\b/,
    O_F_CASES_WHEN: /\b(when|what time|what night|which night)\b/,
    O_F_CASES_DEBT: /^(?!.*\b(martin|uncle|he|him) (reckon|think|thought|say|said|feel)\b)(?!.*\b(fan|panel|mut\w*|alarm|inside the)\b)(?=.*\b(why|how|what (for|did you|pushed)|bet\w*|debts?|owe\w*|punt\w*|gambl\w*|take them|do it|rack\w*|run (it|that) up|into him)\b)/,
    O_NOMARTIN: /\b(martin|uncle|him|he|his)\b/,
    O_PF_MARTIN_MOOD: /\b(martin|uncle|him|he|his)\b/,
    O_PF_PARK: /^(?!.*\bpull(ed)? out\b)(?!.*\bcar park\b)(?=.*\b(park\w*|leave (the|your) car|left (the|your) car|pull(ed)? up|stop(ped)? the car)\b)/,
    O_PF_ALONE: /\b(with you|alone|on your own|by yourself|in the car|go with|come with|anyone with|nobody else|over at)\b/,
    O_WENTBACK: /^(?!.*\b(tess|she|her|nadia|jordy|anyone|anybody|someone|somebody|text\w*|ring|rang|call\w*|repl\w*|messag\w*|jacket|headset)\b)(?=.*\b(back|return\w*|again|later)\b)/,
    O_PF_FERM: /^(?!.*\bhappened\b)(?=.*\b(go|goes|ever|often|like|in there|describe|work)\b)/,
    O_ROOM: /^(?!.*\bwhat happened\b)(?!.*\bwho\b)(?=.*\b(go|went|gone|inside|in the|into|enter\w*|near|been)\b)/,
    O_L1: /^(?!.*\b(afternoon|during the day|morning|at work)\b)(?!.*\b(top gate|padlock|ridge road)\b(?!.*\b(that night|friday night)\b))(?=.*\b(where|home|out|friday|night|go|went|leave|left|at the|between|anywhere|flat|house|lying|estate|winery)\b)/,
    O_FR_DAY: /^(?!.*\b(night|evening|after you got home|knocking off)\b)(?=.*\b(friday|day|work\w*|doing|up to|block\w*|vineyard|morning|afternoon|lunch|up there)\b)/,
    O_F_MARTIN_SORRY: /\b(let (him )?down|sorry|mean|meant)\b/,
    O_F_CASES_BEFORE: /\b(stole|steal\w*|stolen|nick\w*|taken|took|first time|done this)\b/,
    O_CASES: /^(?!.*\brepl\w*)(?=.*\b(cases?|wine|reserve|boot|car|them|they|where|sold|still got|grog)\b)/,
    O_F_CASES_SELL: /\b(sell\w*|sold|buy\w*|flog\w*|club|lined up|who (was|were) (going|gonna)|take them off)\b/,
    O_TESS: /^(?!.*\b(tess|she|her|nadia|jordy) (go|goes|went|come|came|back|return\w*|do|did)\b)(?!.*\bdid (tess|she|nadia|jordy)\b)(?!.*\b(see|saw|seen|spot\w*|notice\w*) (you|ya)\b)(?=.*\b(see|saw|seen|pass\w*|spot\w*|cross\w*|run into|ran into|anyone|anybody|cars?|road|way|lane|her|tess)\b)/,
    O_F_CASES_HOWKNEW: /\b(how|know|knew|find out|found out|work(ed)? it out)\b/,
    O_MOTIVE: /^(?!.*\bpolice (left|came|told|turned up|knocked|had gone)\b)/,
    O_DARK: /^(?!.*\b(tess|she|her|nadia|jordy) (go|goes|went|come|came|back|return\w*|do|did)\b)(?!.*\bdid (tess|she|nadia|jordy)\b)(?!.*\bhow did you (haul|carry|get|load|move)\b)(?!.*\b(tell|told|with you|in the car|passenger)\b)/,
    O_ABOUT_TESS: /^(?!.*\b(told|did you tell|you tell|tell (anyone|anybody|your|him|her|jordy|nadia|tess|them))\b)(?!.*\b(tess|she|her|nadia|jordy) (go|goes|went|come|came|back|return\w*|do|did)\b)(?!.*\bdid (tess|she|nadia|jordy)\b)/,
    O_F_CASES_TIME: /^(?!.*\b(police|cops|your lot)\b)(?!.*\b(tess|she|her|nadia|jordy) (go|goes|went|come|came|back|return\w*|do|did)\b)(?!.*\bdid (tess|she|nadia|jordy)\b)(?!.*\b(text\w*|repl\w*|ring|rang|call\w*)\b)(?=.*\b(time|when|leave|left|pull(ed)? out|get home|got home|get back|got back|home|drive out)\b)/,
    O_ACCUSED_L2: /^(?!.*\bwhat happened (in|inside)\b)(?!.*\b(anyone|anybody|someone|somebody)\b)(?=.*\b(i think you|you (killed|went|were in|shut|did|hurt|murder\w*|saw martin)|didn'?t you|caught you|swear\w*)\b)/,
    O_ACCUSED_L3: /^(?!.*\bwhat happened (in|inside)\b)(?!.*\b(anyone|anybody|someone|somebody)\b)(?=.*\b(i think you|you (killed|went|were in|shut|did|hurt|murder\w*|saw martin)|didn'?t you|caught you|swear\w*)\b)/,
    O_PF_FERM_FRI: /^(?!.*\bwhat happened (in|inside)\b)/,
    O_PF_CO2: /^(?!.*\bwhat happened (in|inside)\b)/,
    O_F_MARTIN_JOB: /\b(job|work\w*|come to|came to|end(ed)? up|get the job|got the job|how did you|take you on|took you on)\b/,
    O_ABOUT_CALLUM: /\b(callum|husband)\b/,
    O_ABOUT_NADIA: /^(?!.*\b(told|did you tell|you tell|tell (anyone|anybody|your|him|her|jordy|nadia|tess|them))\b)(?!.*\b(and martin|martin and|between|history|get on|got on)\b).*\b(nadia|winemaker)\b/,
    O_ABOUT_JORDY: /^(?!.*\b(told|did you tell|you tell|tell (anyone|anybody|your|him|her|jordy|nadia|tess|them))\b)(?=.*\b(jordy|cellar hand)\b)/,
    O_ABOUT_LEIGH: /\b(leigh|partner)\b/,
    O_ABOUT_PRIYA: /\b(priya|accountant|books)\b/,
    O_ABOUT_HINE: /\b(hine|neighbou?r|across the road)\b/,
    O_ABOUT_MUM: /^(?!.*\b(wine|cases?|took|taking|stole|nick\w*|swear\w*)\b).*\b(mum|mom|mother|family|perth)\b/,
    O_ABOUT_OTHERS: /\b(grant|wade|te awa|possum\w*|whitfield|corrigan|possum shooter|rabbit\w*)\b/,
    O_ABOUT_BEN: /\b(ben|arlo)\b/,
    O_F_CASES_OWE: /\b(how much|owe\w*|debts?|into (him|this guy)|in the hole|deep)\b/,
    O_F_CASES_SEEN: /\b(see|saw|seen|spot\w*|anyone|anybody|notice\w*|clock\w*|around|witness\w*)\b/,
    O_TESS_MARTIN: /\b(martin|uncle|him|between|get on|got on|together|relationship)\b/,
    O_F_CASES_JACKET: /\b(jacket|coat|puffer|made (it|that) up)\b/,
    O_F_GAME_WHAT: /^(?!.*\b(hear|background)\b)(?=.*\b(game|play\w*|kind of|shooter)\b)/,
    O_F_GAME_WHO: /\b(who|with|crew|boys|mates|buddies|anyone)\b/,
    O_PF_LEFTHOME: /^(?!.*\b(police|cops|they|your lot)\b)(?=.*\b(leave|left|go out|went out|head(ed)? out|set off|leaving)\b)/,
    O_F_GAME_START: /\b(start\w*|when|what time|log(ged)? on|get on|got on|begin|began)\b/,
    O_F_GAME_START2: /\b(start\w*|when|what time|log(ged)? on|get on|got on|begin|began)\b/,
    O_F_SHED_WHEN: /^(?!.*\b(police|cops|your lot)\b)(?=.*\b(when|what time|time)\b)/,
    O_PF_DISKS: /\b(floppy|floppies|disks?|discs?)\b/,
    O_JOB: /^(?!.*\b(friday night|headset|that night|the room|get (in|into|onto|on to) the (property|estate|place|vineyard))\b)/,
    O_L3: /\b(took|take|taken|taking|stole|steal\w*|nick\w*|cases?|wine|reserve|truth|really|story now|six|boot|minutes?|long time)\b/,
    O_PF_LICENCE: /^(?!.*\bhow (do|did) you get\b)(?!.*\bwhy (were|was) you driving\b)/,
    O_PF_FRISTART: /\b(start\w*|get in|got in|arriv\w*|sign\w*|time|when|clock\w*)\b/,
    O_OHOME: /^(?!.*\b(boots?|steel|size|11|eleven|floppy|floppies|disks?|discs?)\b)/,
    O_ST_THANKS: /^(?!.*\b(why|what|how|where|who|when|did you|do you)\b)/,
    O_F_TESS_WHICH: /\b(which|light|headlight|lamp|left|right)\b/,
    O_WHYLIE_L2: /\b(lie|lied|lying|home all night|jacket|story|truth|make (it|that) up|made (it|that) up|say you were home)\b/,
    O_WHYLIE_L3: /\b(lie|lied|lying|home all night|jacket|story|truth|make (it|that) up|made (it|that) up|say you were home)\b/,
    O_FRI_L1: /^(?!.*\b(morning|during the day|get onto|get in|got in)\b)/,
    O_F_TESS_SURE: /\b(sure|certain|could it have been|definitely|positive)\b/,
    O_PF_DAYS: /^(?!.*\bhow (do|did) you get\b)(?!.*\bget (to|out to) work\b)/,
    O_PF_TOPWAY: /\b(gate|log|logged|which way|how did you (actually )?get (in|into|onto|on|through)|top|ridge|back way|no (entry|record)|not on|isn'?t on|doesn'?t (show|have)|code|keypad|swipe)\b/,
    O_PF_LASTSAW: /^(?!.*\b(her|she|tess|car|hatch\w*)\b).*\b(last|when|friday|at work|during the day|morning|in person|that day|day ?time|while you were working)\b/,
    O_ST_JOB: /\b(how long|how did you|get the job|got the job|years?|start(ed)?|end up|ended up|come to|how come you work)\b/,
    O_PF_BBQ: /^(?!.*\b(why|how come)\b).*\b(barbecue|bbq|cookout|do|party|drinks|function|event|speech)\b/,
    O_PF_CODES: /^(?!.*\b(muted?|switched|turned|shut|who did|actually)\b)(?=.*\b(codes?|panel|manager|have it|has it|holds?|gas|fan|alarm)\b)/,
    O_PF_LEFTWORK: /^(?!.*\b(tell me|walk me|talk me|take me|evening|night|pull(ed)? out of the estate)\b).*\b(finish\w*|knock\w*|leave|left|clock\w*|get off|got off|pack\w* up|what time|when|go home|went home|head\w* (home|off)|stop(ped)? work)\b/,
    O_CONTACT: /^(?!.*\b(us|the police|the enquiry|in about|crime stoppers)\b).*\b(text\w*|ring|rang|call\w*|touch|contact\w*|talk|speak|phone|hear|messag\w*)\b/,
    O_FR_SAT: /^(?!.*\bwhat happened (in|inside)\b)(?!.*\b(martin|he|uncle) (find|found|know|knew)\b)(?!.*\b(drop|bring|brought|take|took|give|gave|put|return\w*)\b.*\bback\b)(?!.*\breturn\w*)/,
    O_SHOES: /^(?!.*\b(in|into|inside) (your|the|his) boot\b|.*\bboot of\b|.*\b(car|trunk)\b)/,
    O_F_SHED_KEY: /^(?!.*\b(hear|heard|hearing|see|saw|notice\w*|smell\w*)\b)/,
    O_DRIVE_L1: /^(?!.*\bhow (far|long)\b)(?!.*\bgate log\b).*\b(driv\w*|car|get (to work|around|about|out there)|lifts?|licen[cs]e|disqualif\w*|banned|wheels|how (do|did) you get (to work|around|about|out|there))\b/,
    O_DRIVE_L2: /^(?!.*\bgate log\b).*\b(driv\w*|car|get (to work|around|about|out there)|lifts?|licen[cs]e|disqualif\w*|banned|wheels|how (do|did) you get (to work|around|about|out|there))\b/,
    O_PF_HOWDIED: /^(?!.*\b(did you|you) (kill|hurt|murder|do it|do this)\w*)(?=.*\b(die|died|death|dead|kill\w*|cause|gas|happened to (him|martin|your uncle)|told|tell)\b)/,
  });
  // Owen's own slang and the forms people use with him (only when Owen is answering)
  ["O_OHOME"].forEach(x => GATE_STRICT.add(x)); // the flat search reaction never answers a boots or disks question
  const MISHEARD_O = [[/\b(how|what|where|why|who|when)'d\b/gi, "$1 did"], [/\bsaloon( car)?\b/gi, "sedan"], [/\bhead ?lamps?\b/gi, "headlight"], [/\bsquiz\b/gi, "look"], [/\bclock(ed)? (you|him|me)\b/gi, "see $2"],
    [/\bdob(bed)? (you|him|me) in\b/gi, "report $2"], [/\b(grog|booze|plonk|piss)\b/gi, "wine"], [/\bnick(ed)? for\b/gi, "caught for"], [/\bnick(ed|ing)?\b(?= (the|six|it|them|wine|from|cases?|stuff|off))/gi, "stole"], [/\bknock(ed)? off\b/gi, "finish"], [/\bpack(ed)? it in\b/gi, "stop"],
    [/\bya\b/gi, "you"], [/\bbanned from driving\b/gi, "disqualified"], [/\bgonna\b/gi, "going to"], [/\bcops\b/gi, "police"], [/\bowens\b/gi, "owen"], [/\blicense\b/gi, "licence"], [/\bapartment\b/gi, "flat"], [/\btrunk\b/gi, "boot"], [/\bpunt(ed)?\b/gi, "bet"], [/\byer\b/gi, "your"], [/\bmotor\b/gi, "car"], [/\bown in\b/gi, "owen"], [/\bbond said\b/gi, "bond shed"], [/\bbonds? head\b/gi, "bond shed"], [/\bgate long\b/gi, "gate log"], [/\bserve oh\b/gi, "servo"]];
  // what someone else did, which Owen can't know: an honest "I don't know"
  const OUTSIDE_O = /\bdid (tess|nadia|jordy|she)\b(?! (drive|driving|have|pass|look|seem))|\b(tess|nadia|jordy|she) (went|go|goes|come|came|return\w*) back\b|\bwho (actually )?(muted|switched off|turned off|shut off)\b/;
  /* OWEN GATES END */
  async function embScores(p) {
    const M = window.ENQ_EMBED; if (!M || M.failed) return null;
    if (!M.ready) { M.load().catch(() => {}); return null; } // still downloading: the word matcher answers this one
    const q = unaddress(section(p, "NEW QUESTION FROM THE DETECTIVE", "YOUR JOB"), p);
    const clips = section(p, "CLIPS (id [when it plays]: line)", "HOW TO CHOOSE").split("\n").map(x => x.match(/^(\S+)( \(already played\))? \[(.*?)\]: (.*)$/)).filter(Boolean).map(m => ({ id: m[1], played: !!m[2], when: m[3] }))
      .filter(c => !/^[A-Z]_(DUNNO|NOTSURE|NOREM|DIDNT|TOLD|WHAT)(_\d+)?$|_ALL_|CURT|CAUT(?!_EXPLAIN)|_NC_|_NC$|_P\d|PRESS|IMPROPER|SULKY|PRETEXT/.test(c.id));
    if (!clips.length) return null;
    const A = window.ASKS || {}, who = Object.keys(A).find(k => clips.some(c => A[k][c.id])) || "";
    const lastA = (section(p, "TRANSCRIPT SO FAR", "NEW QUESTION FROM THE DETECTIVE").split("\n").filter(x => /^[A-Z]+: /.test(x) && !/^DETECTIVE: /.test(x)).pop() || "").replace(/^[A-Z]+: /, "");
    // what she just said: a clip that only makes sense straight after it gets a small lift
    const norm = s => String(s).toLowerCase().replace(/\([^)]*\)/g, "").replace(/[^a-z0-9 ]/g, "").replace(/\s+/g, " ").trim();
    const all = section(p, "CLIPS (id [when it plays]: line)", "HOW TO CHOOSE").split("\n").map(x => x.match(/^(\S+)( \(already played\))? \[(.*?)\]: (.*)$/)).filter(Boolean);
    const la = norm(lastA), lastId = la ? (all.find(m => m[2] && norm(m[4]) === la) || all.find(m => m[2] && la.length > 20 && norm(m[4]).startsWith(la.slice(0, 40))) || [])[1] : null;
    const after = new Set();
    const isVague = t => { const x = String(t).toLowerCase(); return /^\s*and\b/.test(x) || toks(x).length <= 1 || (/\b(it|that|this|then|there|he|him|she|her|they|them|back|else)\b/.test(x) && toks(x).length <= 3); };
    const vague = isVague(q);
    let ctx = lastA;
    if (vague) { const dq = section(p, "TRANSCRIPT SO FAR", "NEW QUESTION FROM THE DETECTIVE").split("\n").filter(x => /^DETECTIVE: /.test(x)).map(x => x.replace(/^DETECTIVE: /, "")).reverse().find(x => !isVague(x)); if (dq) ctx = dq + ". " + lastA; }
    if (lastId) {
      const C = window.CASE && window.CASE.PEOPLE && window.CASE.PEOPLE[who], need = (C && C.need) || {};
      for (const k in need) if (need[k].played === lastId) after.add(k);
      for (const g of ((window.FOLLOW || {})[who] || [])) for (const pt of g.pts || []) if ((pt.from || []).includes(lastId) || (pt.q || []).some(f => f[0] === lastId)) for (const f of pt.q || []) after.add(f[0]);
    }
    try { const sc = await Promise.race([M.scores(q, who, clips, ctx), new Promise(r => setTimeout(() => r(null), 8000))]);
      if (sc) for (const k of after) if (k in sc && k !== lastId) sc[k] += vague ? 0.2 : 0.1;
      window.ENQ_LASTEMB = sc; return sc; } catch (e) { return null; }
  }
  // "what car do you drive? did you swipe in?" or "where were you, and who was with you?" -> two parts; a recap then one question stays whole
  const QW = "(what|what's|whats|when|where|who|whose|why|how|which|did|do|does|were|was|are|is|have|has|had|can|could|would|will)";
  const Q1 = new RegExp("^(\\w+,\\s*)?(ok(ay)?,?\\s*|right,?\\s*|and\\s+)?" + QW + "\\b", "i"), Q2 = new RegExp("^(and |also |plus |oh,? )?" + QW + "\\b", "i");
  function splitTwo(q) {
    const s = String(q || "").trim(); let m = s.match(/^(.{6,}?\?)\s*(\S.{4,})$/);
    if (!(m && Q1.test(m[1]) && Q2.test(m[2]))) { m = s.match(new RegExp("^(.{8,}?)(?:,\\s*and\\s+(?:also\\s+)?|\\s+and\\s+(?:also\\s+)?|,\\s+)(" + QW + "\\b.{4,})$", "i")); if (!(m && Q1.test(m[1]) && /\b(you|your|he|she|they|it|martin|there)\b/i.test(m[2]))) return null; }
    const a = m[1].trim(), b = m[2].trim().replace(/^(and|also|plus|oh,?)\s+/i, "");
    if (a.split(/\s+/).length < 3 || b.split(/\s+/).length < 2) return null; if (/^(when|if|after|before|since|once|while|as)\b/i.test(a) && !/\?\s*$/.test(a)) return null;
    return [a, b];
  }
  const sample = { json: async p => {
    p = String(p).replace("\n[[cache]]\n", "\n");
    if (p.indexOf("You tag one detective question") === 0) return tagJSON(p);
    if (p.indexOf("You choose which pre-recorded clip") === 0) {
      // two questions in one go (Steve, 23 Dec: "what vehicle do you drive? did you swipe in when you arrived?" only got the car):
      // pick for each part, play both back to back, or answer the one she can and ask what the other was
      const parts = splitTwo(/\nJ_[A-Z0-9_]+( \(already played\))? \[/.test(p) ? section(p, "NEW QUESTION FROM THE DETECTIVE", "YOUR JOB").replace(/\s*&\s*/g, " and ").replace(/^\s*and\s+/i, "").replace(/\bwat\b/gi, "what").replace(/\bu\b/gi, "you") : section(p, "NEW QUESTION FROM THE DETECTIVE", "YOUR JOB"));
      if (!parts) return pickJSON(p, await embScores(p));
      const withQ = q => p.replace(/(NEW QUESTION FROM THE DETECTIVE\n)[\s\S]*?(\n+YOUR JOB)/, (m, a, b) => a + q + b);
      const p1 = withQ(parts[0]), p2 = withQ(parts[1].split(/\s+/).length < 4 ? parts[0].replace(/\?\s*$/, "") + ", " + parts[1] : parts[1]);
      const r1 = pickJSON(p1, await embScores(p1)), r2 = pickJSON(p2, await embScores(p2));
      const real = id => !!id && !/^NOD$|DUNNO|NOTSURE|NOREM|DIDNT|TOLD|WHAT_|_ALL_|_OFF_|_NC_|CURT|_PHONE_(YES|NO|SIGN)|_CONSENT|_TEA_|_ST_(GOON|THANKS|WHY|CONDOL)/.test(id);
      const other = (section(p, "CLIPS (id [when it plays]: line)", "HOW TO CHOOSE").match(/^(\S+_ST_OTHERQ)\b/m) || [])[1];
      if (real(r1.set_id) && real(r2.set_id)) { if (r2.set_id !== r1.set_id) { r1.also = [r2.set_id]; r1.multi = true; } return r1; }
      if (real(r1.set_id)) { if (other) { r1.also = [other]; r1.multi = true; } return r1; }
      if (real(r2.set_id)) { if (other) { r2.also = [other]; r2.multi = true; } return r2; }
      return pickJSON(p, await embScores(p));
    }
    if (p.indexOf("A detective in an investigation game typed a request") === 0) return requestJSON(p);
    throw new Error("offline mode can't answer this prompt");
  } };
  // on the site this stands by: when Claude can't be reached (or ?offline=1), the shim uses it instead
  window.ENQ_OFFLINE = sample;
  if (!window.claude && !document.querySelector('script[src*="claude-shim"]')) window.claude = { offline: true, _pick: pickJSON, use: async name => name === "sample" ? sample : null };
})();
