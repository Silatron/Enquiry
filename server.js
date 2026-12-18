// Local server: serves the game from public/ and the /api/sample endpoint.
// Run: npm start   (then open http://localhost:3000)
const http = require("http");
const fs = require("fs");
const path = require("path");
const { handle, MODEL, EFFORT } = require("./lib/claude");
const { manifestJS } = require("./tools/build-photo-manifest");

// Read a .env file if there is one (KEY=value lines), without needing a package.
try {
  for (const line of fs.readFileSync(path.join(__dirname, ".env"), "utf8").split(/\r?\n/)) {
    const m = line.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
    if (m && !line.trim().startsWith("#") && process.env[m[1]] === undefined) process.env[m[1]] = m[2].replace(/^["']|["']$/g, "");
  }
} catch (e) {}

const PORT = Number(process.env.PORT) || 3000;
const ROOT = path.join(__dirname, "public");
const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript; charset=utf-8", ".css": "text/css", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".svg": "image/svg+xml", ".mp4": "video/mp4", ".webm": "video/webm", ".mp3": "audio/mpeg", ".m4a": "audio/mp4", ".ico": "image/x-icon" };

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  if (url.pathname === "/api/sample") {
    if (req.method !== "POST") { res.writeHead(405, { Allow: "POST" }); return res.end(); }
    let raw = ""; req.on("data", c => { raw += c; if (raw.length > 2e6) req.destroy(); });
    req.on("end", async () => {
      let body = {}; try { body = JSON.parse(raw || "{}"); } catch (e) {}
      const r = await handle(body);
      res.writeHead(r.status, { "Content-Type": "application/json", "Cache-Control": "no-store" });
      res.end(JSON.stringify(r.data));
    });
    return;
  }
  // The photo list is worked out fresh on every load, so a new photo shows up on refresh.
  if (url.pathname === "/photos/manifest.js") {
    res.writeHead(200, { "Content-Type": TYPES[".js"], "Cache-Control": "no-store" });
    return res.end(manifestJS());
  }
  let p = decodeURIComponent(url.pathname);
  if (p.endsWith("/")) p += "index.html";
  const file = path.normalize(path.join(ROOT, p));
  if (!file.startsWith(ROOT)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    if (err) { res.writeHead(404); return res.end("Not found"); }
    res.writeHead(200, { "Content-Type": TYPES[path.extname(file).toLowerCase()] || "application/octet-stream", "Cache-Control": "no-cache" });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`The Enquiry is running at http://localhost:${PORT}`);
  console.log(`Model: ${MODEL} (effort ${EFFORT}). API key ${process.env.ANTHROPIC_API_KEY ? "found" : "NOT set, so interviews won't answer"}. Access code ${process.env.ACCESS_CODE ? "on" : "off"}.`);
});
