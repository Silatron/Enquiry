/* The Enquiry: runs the meaning model away from the page, so the game never freezes while it works.
   embed.js sends it lists of short texts and gets back one vector for each. */
import { pipeline } from "https://cdn.jsdelivr.net/npm/@huggingface/transformers@3.7.1";
let ex = null;
self.onmessage = async e => {
  const { id, texts } = e.data || {};
  try {
    if (!ex) ex = await pipeline("feature-extraction", "Xenova/all-MiniLM-L6-v2", { dtype: "q8" });
    if (!texts || !texts.length) { self.postMessage({ id, out: [] }); return; }
    const out = (await ex(texts, { pooling: "mean", normalize: true })).tolist();
    self.postMessage({ id, out });
  } catch (err) { self.postMessage({ id, err: String((err && err.message) || err) }); }
};
