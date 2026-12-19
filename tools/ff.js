// Small ffmpeg helpers shared by the production tools. Needs ffmpeg and ffprobe on the PATH.
const { execFileSync } = require("child_process");
function ff(args) { execFileSync("ffmpeg", ["-v", "error", "-y", ...args], { stdio: ["ignore", "ignore", "inherit"] }); }
function dur(file) { return parseFloat(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "default=nw=1:nk=1", file], { encoding: "utf8" })); }
function size(file) { const [w, h] = execFileSync("ffprobe", ["-v", "error", "-select_streams", "v:0", "-show_entries", "stream=width,height", "-of", "csv=p=0", file], { encoding: "utf8" }).trim().split(",").map(Number); return { w, h }; }
module.exports = { ff, dur, size };
