/* Test aid (not part of the game): scores the on-phone matcher in a real browser, with the meaning model.
   Open the game with ?try=tess&offline=1, then in the console: (await import("/dev/score.js")).run("tess-questions-fresh.txt")
   Results also land in window.__score. */
export async function run(file, opts = {}) {
  const E = window.__enquiry, txt = await fetch("/dev/" + file, { cache: "no-store" }).then(r => r.text());
  E.sample = window.ENQ_OFFLINE; document.getElementById("voice").value = "off";
  if (!opts.words) { await window.ENQ_EMBED.load(); await window.ENQ_EMBED.warm("tess"); }
  else window.ENQ_EMBED.load = () => Promise.reject(new Error("off"));
  E.startIV("tess", "");
  const P = () => E.S.P.tess; let n = 0, right = 0; const rows = [];
  window.__score = { done: false, rows, n: 0, right: 0 };
  for (const raw of txt.split("\n")) {
    const line = raw.trim(); if (!line || line.startsWith("#")) continue;
    if (line.startsWith("!put ")) { const c = line.slice(5).trim(); const st = (window.CASE.STATE || {})[c]; if (st) { if (!E.S.logged.some(l => l.code === c)) E.S.logged.push({ id: "dev_" + c, text: st.n, code: c, k: "other" }); } else if (!E.S.pinned.includes(c)) E.S.pinned.push(c); if (!P().pending.includes(c)) P().pending.push(c); continue; } // put to her with the next question
    const [q, exp] = line.split("|").map(x => x.trim()); const ok = exp.split(/\s+/);
    const before = P().hist.length; await E.ask(q);
    const STOCK = /^[A-Z]_(DUNNO|NOTSURE|NOREM|WHAT|DIDNT|ALL|TOLD)_\d+$|^NOD$|_CURT$/;
    const tg = ((window.CASE.PEOPLE.tess || {}).habits || {}).tangent || {};
    const got = P().hist.slice(before).filter(h => h.t === "a").map(h => h.k === tg.line ? tg.on : h.k), rnd = ok.every(x => x === "STOCK" || /_ST_OFF_/.test(x)), hit = got.some(k => ok.includes(k) || ((ok.includes("STOCK") || ok.includes("GAP")) && STOCK.test(k)) || (rnd && (/_ST_OFF_/.test(k) || (STOCK.test(k) && k !== "NOD")))); // a random question: any polite brush-off or honest "don't know" is right (Steve, 23 Dec)
    const stock = !hit && got.length && got.every(k => STOCK.test(k)); window.__score.stock = (window.__score.stock || 0) + (stock ? 1 : 0);
    const top = window.ENQ_LASTPICK || ""; window.ENQ_LASTPICK = "";
    n++; if (hit) right++; rows.push((hit ? "ok   " : stock ? "STOCK" : "MISS ") + q + " -> " + (got.join(",") || "nothing") + (hit ? "" : " (wanted " + ok.join("/") + ")") + " [" + top + "]");
    window.__score.n = n; window.__score.right = right;
  }
  window.__score.done = true; E.endIV && E.endIV(); document.getElementById("sheetHost").replaceChildren();
  return "score " + right + "/" + n + ", honest stock " + (window.__score.stock || 0) + ", wrong " + (n - right - (window.__score.stock || 0));
}
