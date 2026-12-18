// Vercel serverless function: POST /api/sample  { prompt, code }  ->  { json }
const { handle } = require("../lib/claude");

module.exports = async (req, res) => {
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "POST only" }); }
  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = {}; } }
  const r = await handle(body);
  res.setHeader("Cache-Control", "no-store");
  res.status(r.status).json(r.data);
};
