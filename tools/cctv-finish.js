/* Turns raw AI clips into CCTV footage the game plays, and adds the camera name and a ticking clock
   ourselves, so no AI ever draws (and garbles) the timestamp.
     node tools/cctv-finish.js              (finish every raw clip it finds, then build the reels)
     node tools/cctv-finish.js S07 W07      (just these)
   Raw clips:   production/cctv/raw/<SHOT>.mp4   (or W07a.mp4, W07b.mp4 ... joined in letter order)
   Writes:      production/cctv/finished/<SHOT>.mp4
                public/photos/evidence/<cam>-<fri2212>.mp4   one per service station / bar frame (the review job plays it)
                public/photos/evidence/wcam.mp4, servo.mp4, bars.mp4   reels for the evidence cards
   Shot list:   docs/production/cctv-shots.json */
const fs = require("fs"), path = require("path"), os = require("os");
const { ff, dur } = require("./ff");
const ROOT = path.join(__dirname, "..");
const LIST = JSON.parse(fs.readFileSync(path.join(ROOT, "docs", "production", "cctv-shots.json"), "utf8"));
const RAW = process.env.CCTV_RAW || path.join(ROOT, "production", "cctv", "raw");
const FIN = process.env.CCTV_FIN || path.join(ROOT, "production", "cctv", "finished");
const EVID = process.env.CCTV_EVID || path.join(ROOT, "public", "photos", "evidence");
const FONT = ["/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf", "C:/Windows/Fonts/consola.ttf", "/System/Library/Fonts/Menlo.ttc"].find(f => fs.existsSync(f));
const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "cctv-"));

const epoch = at => { const [d, t] = at.split(" "), [Y, M, D] = d.split("-").map(Number), [h, m, s] = t.split(":").map(Number); return Date.UTC(Y, M - 1, D, h, m, s) / 1000; };
const frameKey = s => s.frame ? s.cam.replace(/^(oak|settlers)$/, "bars") + "-" + s.frame.toLowerCase().replace(/[^a-z0-9]/g, "") : null;
const fontArg = FONT ? "fontfile='" + FONT.replace(/\\/g, "/").replace(/:/g, "\\:") + "':" : "";

function overlay(s, cam) {
  // The label and clock go in text files so nothing needs escaping in the filter itself.
  const fmt = cam.style === "servo" ? "%d-%m-%Y %H\\:%M\\:%S" : "%d/%m/%Y %H\\:%M\\:%S";
  const lab = path.join(tmp, s.id + "-label.txt"), clk = path.join(tmp, s.id + "-clock.txt");
  fs.writeFileSync(lab, cam.label); fs.writeFileSync(clk, "%{pts:gmtime:" + epoch(s.at) + ":" + fmt + "}");
  const fsz = Math.round(cam.size[1] / 22), pad = Math.round(fsz * 0.7);
  const esc = f => f.replace(/\\/g, "/").replace(/:/g, "\\:");
  const right = cam.style !== "servo";
  const x = right ? `w-tw-${pad}` : `${pad}`;
  return [
    `drawtext=${fontArg}textfile='${esc(lab)}':fontsize=${fsz}:fontcolor=white@0.92:shadowcolor=black@0.8:shadowx=1:shadowy=1:x=${x}:y=${pad}`,
    `drawtext=${fontArg}textfile='${esc(clk)}':expansion=normal:fontsize=${fsz}:fontcolor=white@0.92:shadowcolor=black@0.8:shadowx=1:shadowy=1:x=${x}:y=${pad + Math.round(fsz * 1.35)}`
  ];
}

function look(s, cam) {
  const [w, h] = cam.size;
  const f = [`scale=${w}:${h}:force_original_aspect_ratio=increase`, `crop=${w}:${h}`, `fps=${cam.fps}`];
  const night = /night|predawn/.test(s.light);
  if (cam.style === "cam01" && night) f.push("hue=s=0", "eq=contrast=1.08:brightness=-0.02");   // IR night: black and white, like the still
  else if (cam.style === "servo") f.push(night ? "eq=saturation=0.8:contrast=1.06" : "eq=saturation=0.7:contrast=1.04");
  else f.push("eq=saturation=0.75:contrast=1.05");
  f.push("gblur=sigma=0.7", "noise=alls=10:allf=t", "format=yuv420p");
  return f.concat(overlay(s, cam)).join(",");
}

function videoLoss(s, cam, out) {
  const [w, h] = cam.size, fsz = Math.round(h / 12);
  const lab = path.join(tmp, s.id + "-loss.txt"); fs.writeFileSync(lab, "VIDEO LOSS");
  const esc = f => f.replace(/\\/g, "/").replace(/:/g, "\\:");
  const vf = [`drawtext=${fontArg}textfile='${esc(lab)}':fontsize=${fsz}:fontcolor=white:x=(w-tw)/2:y=(h-th)/2`].concat(overlay(s, cam)).join(",");
  ff(["-f", "lavfi", "-i", `color=c=0x0a1a3a:s=${w}x${h}:r=${cam.fps}`, "-t", String(s.secs || 3), "-vf", vf, "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-pix_fmt", "yuv420p", "-an", "-movflags", "+faststart", out]);
}

function finish(s) {
  const cam = LIST.cameras[s.cam]; const out = path.join(FIN, s.id + ".mp4");
  if (s.light === "loss") { videoLoss(s, cam, out); return out; }
  let parts = [path.join(RAW, s.id + ".mp4")].filter(fs.existsSync);
  if (!parts.length) parts = fs.existsSync(RAW) ? fs.readdirSync(RAW).filter(n => new RegExp("^" + s.id + "[a-z]\\.(mp4|mov|webm)$", "i").test(n)).sort().map(n => path.join(RAW, n)) : [];
  if (!parts.length) { const one = fs.existsSync(RAW) && fs.readdirSync(RAW).find(n => new RegExp("^" + s.id + "\\.(mov|webm)$", "i").test(n)); if (one) parts = [path.join(RAW, one)]; }
  if (!parts.length) return null;
  let src = parts[0];
  if (parts.length > 1) {   // join W07a + W07b into one shot first
    const norm = parts.map((p, i) => { const o = path.join(tmp, s.id + "-p" + i + ".mp4"); ff(["-i", p, "-vf", `scale=${cam.size[0]}:${cam.size[1]}:force_original_aspect_ratio=increase,crop=${cam.size[0]}:${cam.size[1]},fps=25,format=yuv420p`, "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", o]); return o; });
    const lf = path.join(tmp, s.id + "-list.txt"); fs.writeFileSync(lf, norm.map(f => "file '" + f + "'").join("\n"));
    src = path.join(tmp, s.id + "-joined.mp4"); ff(["-f", "concat", "-safe", "0", "-i", lf, "-c", "copy", src]);
  }
  ff(["-i", src, "-vf", look(s, cam), "-an", "-c:v", "libx264", "-preset", "veryfast", "-crf", "27", "-pix_fmt", "yuv420p", "-movflags", "+faststart", out]);
  return out;
}

function reel(name, ids) {
  const have = ids.map(id => path.join(FIN, id + ".mp4")).filter(fs.existsSync);
  if (!have.length) return;
  const cam = LIST.cameras[LIST.shots.find(s => s.id === ids[0]).cam], [w, h] = cam.size;
  const gap = path.join(tmp, name + "-gap.mp4");
  ff(["-f", "lavfi", "-i", `color=c=black:s=${w}x${h}:r=25`, "-t", "0.4", "-c:v", "libx264", "-preset", "veryfast", "-pix_fmt", "yuv420p", gap]);
  const norm = have.map((f, i) => { const o = path.join(tmp, name + i + ".mp4"); ff(["-i", f, "-vf", `scale=${w}:${h},fps=25,format=yuv420p`, "-c:v", "libx264", "-preset", "veryfast", "-crf", "26", "-an", o]); return o; });
  const lf = path.join(tmp, name + "-reel.txt"); fs.writeFileSync(lf, norm.flatMap((f, i) => i ? [gap, f] : [f]).map(f => "file '" + f + "'").join("\n"));
  const out = path.join(EVID, name + ".mp4");
  ff(["-f", "concat", "-safe", "0", "-i", lf, "-c", "copy", "-movflags", "+faststart", out]);
  console.log("reel", path.relative(ROOT, out), have.length + " shots, " + dur(out).toFixed(1) + " s");
}

fs.mkdirSync(FIN, { recursive: true }); fs.mkdirSync(EVID, { recursive: true });
const want = process.argv.slice(2);
let n = 0;
for (const s of LIST.shots) {
  if (want.length && !want.includes(s.id)) continue;
  const out = finish(s); if (!out) continue; n++;
  const k = frameKey(s);
  if (k) fs.copyFileSync(out, path.join(EVID, k + ".mp4"));
  console.log("finished", s.id, k ? "-> photos/evidence/" + k + ".mp4" : "");
}
for (const [name, r] of Object.entries(LIST.reels)) reel(name, r.shots);
fs.rmSync(tmp, { recursive: true, force: true });
console.log(n ? n + " shots finished." : "No raw clips found in " + path.relative(ROOT, RAW) + " (name them by shot id, e.g. S07.mp4).");
