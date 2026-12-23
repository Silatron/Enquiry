/* The Enquiry: matching questions by meaning, on the phone itself.
   A small free sentence model (all-MiniLM-L6-v2, about 25 MB) is downloaded once by the browser and
   kept in its cache, so it costs nothing per question and keeps working without the internet afterwards.
   Each of a person's lines is described by the ways a player might ask for it (asks.js) and by what it
   answers (its "when"); a question goes to the line whose descriptions are closest in meaning. The game's
   own rules still decide which lines are allowed at each point, exactly as before.
   If the model can't load, the word matcher in offline.js answers instead. */
(() => {
  const LIB = "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.1";
  const MODEL = "Xenova/all-MiniLM-L6-v2";
  let ex = null, loading = null, failed = false;
  const vecs = new Map();
  // The model runs in a background worker where the browser allows it, so the page stays responsive
  // (on a phone, working on the page itself froze taps like Start interview for many seconds).
  let worker = null, seq = 0; const waiting = new Map();
  function viaWorker(texts) { return new Promise((res, rej) => { const id = ++seq; waiting.set(id, { res, rej }); worker.postMessage({ id, texts }); }); }
  function startWorker() {
    if (typeof Worker === "undefined" || !document.querySelector('script[src*="embed.js"]')) return false;
    try {
      worker = new Worker("embed-worker.js", { type: "module" });
      worker.onmessage = e => { const { id, out, err } = e.data || {}, w = waiting.get(id); if (!w) return; waiting.delete(id); err ? w.rej(new Error(err)) : w.res(out); };
      worker.onerror = () => { for (const w of waiting.values()) w.rej(new Error("worker failed")); waiting.clear(); };
      return true;
    } catch (e) { worker = null; return false; }
  }
  async function load() {
    if (ex) return ex; if (failed) throw new Error("model unavailable");
    if (!loading) loading = (async () => {
      if (startWorker()) { await viaWorker([]); ex = texts => viaWorker(texts); return ex; }
      const T = await import(LIB), p = await T.pipeline("feature-extraction", MODEL, { dtype: "q8" });
      ex = async texts => (await p(texts, { pooling: "mean", normalize: true })).tolist(); return ex;
    })().catch(e => { failed = true; loading = null; if (worker) { try { worker.terminate(); } catch (x) {} worker = null; } throw e; });
    return loading;
  }
  // small batches, with a breather between them, so nothing else waits long
  async function embed(texts) {
    const need = [...new Set(texts.filter(t => !vecs.has(t)))];
    for (let i = 0; i < need.length; i += 16) {
      const chunk = need.slice(i, i + 16), out = await ex(chunk);
      chunk.forEach((t, j) => vecs.set(t, out[j]));
      if (!worker) await new Promise(r => setTimeout(r, 0));
    }
    return texts.map(t => vecs.get(t));
  }
  const clean = t => String(t || "").replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim().toLowerCase();
  // what each line is for: the written ways of asking, and its description with the game's notes taken off
  function anchors(who, id, when) {
    const A = ((window.ASKS || {})[who] || {})[id] || [];
    const w = clean(String(when || "").replace(/^Follow-up on [^:]*:\s*/i, "").replace(/^(Small talk|Plain fact|Plain question):\s*/i, "").replace(/\b(layers?|rapport) [0-9][^,.;]*/gi, "").replace(/\b[A-Z]{3,}\b/g, ""));
    return [...A.map(clean), ...(w.length > 6 ? [w] : [])];
  }
  window.ENQ_EMBED = {
    get ready() { return !!ex; }, get failed() { return failed; }, load,
    // best closeness (0 to 1) of the question to each line offered: { id: score }
    // ctx is what they said last: a short follow-up ("how come there's nothing on here?") is read with it
    async scores(q, who, clips, ctx) {
      await load();
      const list = []; for (const c of clips) for (const a of anchors(who, c.id, c.when)) list.push([c.id, a]);
      const qs = [clean(q)]; if (ctx) qs.push(clean(ctx + ". " + q));
      const qv = await embed(qs), av = await embed(list.map(x => x[1])), best = {};
      const dot = (a, b) => { let d = 0; for (let k = 0; k < a.length; k++) d += a[k] * b[k]; return d; };
      list.forEach(([id], i) => { const v = av[i], d1 = dot(v, qv[0]), d = qv[1] ? Math.max(d1, (d1 + dot(v, qv[1])) / 2) : d1; if (d > (best[id] || -1)) best[id] = d; });
      return best;
    },
    // embed every line of a person ahead of time, so the first question isn't slow
    async warm(who) {
      try { await load(); const D = window.CASE_DATA || {}, F = (window.FOLLOWUPS || {})[who] || [], list = [];
        for (const c of (D.clips || {})[who] || []) list.push(...anchors(who, c.id, c.when));
        for (const g of ((window.FOLLOW || {})[who] || [])) for (const pt of g.pts || []) for (const f of pt.q || []) list.push(...anchors(who, f[0], f[2]));
        await embed(list); } catch (e) {}
    }
  };
})();
