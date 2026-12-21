// Server-side only. Takes one prompt from the game and asks Claude for a JSON reply.
// The game only uses Claude to sort a question and pick one of the pre-written lines,
// so each call is short. The API key never leaves the server.
const Anthropic = require("@anthropic-ai/sdk");

const MODEL = process.env.ENQUIRY_MODEL || "claude-opus-5-5";
const EFFORT = process.env.ENQUIRY_EFFORT || "low"; // low keeps answers quick in an interview
const MAX_PROMPT_CHARS = Number(process.env.MAX_PROMPT_CHARS) || 120000;

const SYSTEM = "You are the game engine for an interview game. Follow the instructions in the user message exactly. Reply with one JSON object only: no code fences, no words before or after it.";

let client = null;
function getClient() {
  if (!client) client = new Anthropic(); // reads ANTHROPIC_API_KEY from the environment
  return client;
}

// Pull the first JSON object out of the reply, in case the model adds anything around it.
function parseJSON(text) {
  const t = String(text || "").trim().replace(/^```(?:json)?\s*/i, "").replace(/```$/, "").trim();
  try { return JSON.parse(t); } catch (e) {}
  const a = t.indexOf("{"), b = t.lastIndexOf("}");
  if (a >= 0 && b > a) { try { return JSON.parse(t.slice(a, b + 1)); } catch (e) {} }
  return null;
}

// Checks the shared access code, so a public link can't spend the key owner's money.
function accessOK(code) {
  const want = process.env.ACCESS_CODE;
  if (!want) return true; // no code set (local testing)
  return typeof code === "string" && code.trim() === want;
}

// The game marks where the unchanging start of a prompt ends. That start is cached, so Claude
// reads only the new part on later turns, which is quicker. A prompt with no mark goes as it is.
const CACHE_MARK = "\n[[cache]]\n";
function promptContent(prompt) {
  const i = prompt.indexOf(CACHE_MARK);
  if (i < 0) return prompt;
  return [
    { type: "text", text: prompt.slice(0, i), cache_control: { type: "ephemeral" } },
    { type: "text", text: prompt.slice(i + CACHE_MARK.length) }
  ];
}

async function sampleJSON(prompt) {
  if (typeof prompt !== "string" || !prompt.trim()) { const e = new Error("Empty prompt"); e.status = 400; throw e; }
  if (prompt.length > MAX_PROMPT_CHARS) { const e = new Error("Prompt too long"); e.status = 413; throw e; }
  if (!process.env.ANTHROPIC_API_KEY) { const e = new Error("ANTHROPIC_API_KEY is not set on the server"); e.status = 500; throw e; }
  const params = {
    model: MODEL,
    max_tokens: 4000,
    system: SYSTEM,
    output_config: { effort: EFFORT },
    messages: [{ role: "user", content: promptContent(prompt) }]
  };
  let msg;
  if (/^claude-(opus-5-5|opus-5|fable-5-[12]|sonnet-5-5)$/.test(MODEL)) {
    // If a safety check declines a request, the API retries it on a fallback model in the same call.
    msg = await getClient().beta.messages.create({ ...params, betas: ["server-side-fallback-2026-07-01"], fallbacks: "default" });
  } else {
    msg = await getClient().messages.create(params);
  }
  if (msg.stop_reason === "refusal") { const e = new Error("Claude declined this request"); e.status = 422; throw e; }
  const text = msg.content.filter(b => b.type === "text").map(b => b.text).join("");
  const json = parseJSON(text);
  if (!json || typeof json !== "object") { const e = new Error("Claude's reply wasn't JSON"); e.status = 502; throw e; }
  return { json, usage: msg.usage, model: msg.model };
}

// One handler for both the local server and the Vercel function.
async function handle(body) {
  body = body || {};
  if (!accessOK(body.code)) return { status: 401, data: { error: "access_code" } };
  try {
    const r = await sampleJSON(body.prompt);
    if (process.env.LOG_USAGE) console.log("claude", r.model, JSON.stringify(r.usage));
    return { status: 200, data: { json: r.json } };
  } catch (e) {
    const status = e.status && e.status >= 400 && e.status < 600 ? e.status : 500;
    console.error("sample failed:", status, e.message);
    return { status, data: { error: e.message || "failed" } };
  }
}

module.exports = { handle, parseJSON, accessOK, promptContent, MODEL, EFFORT };
