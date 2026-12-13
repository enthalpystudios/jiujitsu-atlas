/* Frame audit: the cheap checks that do not need an image decoder.
   Run: node scripts/audit-frames.js

   It catches missing files, exact duplicate files, repeated phase labels,
   frames out of source order, and techniques with fewer than three stills.
   It cannot tell whether a frame is the right moment; the visual audit for
   that is in FRAME_AUDIT.md. */

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

global.window = global;
require(path.join(__dirname, "..", "data.js"));
const DATA = global.ATLAS_DATA;

const problems = [];
const notes = [];

function hash(file) {
  return crypto.createHash("md5").update(fs.readFileSync(file)).digest("hex");
}

const seen = {};
let frames = 0;

DATA.techniques.forEach((tech) => {
  const list = tech.frames || [];
  frames += list.length;
  const hashes = list.map((frame) => {
    const file = path.join(__dirname, "..", frame.src);
    if (!fs.existsSync(file)) {
      problems.push(tech.id + ": missing " + frame.src);
      return null;
    }
    const digest = hash(file);
    if (!seen[digest]) seen[digest] = [];
    seen[digest].push(tech.id + " " + frame.phase);
    return digest;
  });

  if (list.length < 3) {
    notes.push(tech.id + ": only " + list.length + " frame(s)");
  }

  const phases = list.map((frame) => frame.phase || "");
  phases.forEach((phase, index) => {
    if (phase && phases.indexOf(phase) !== index) {
      problems.push(tech.id + ": repeated phase '" + phase + "'");
    }
  });

  const times = list.map((frame) => Number(frame.source_time)).filter((n) => Number.isFinite(n));
  for (let i = 1; i < times.length; i += 1) {
    if (times[i] < times[i - 1]) {
      problems.push(tech.id + ": source_time goes backwards at frame " + (i + 1));
    }
  }

  if (tech.kind === "form") {
    const steps = tech.sequence || [];
    const stepNumbers = new Set(steps.map((step) => Number(step.n)));
    const seenSteps = new Set();
    list.forEach((frame) => {
      if (frame.step == null) return;
      const n = Number(frame.step);
      if (!Number.isFinite(n) || !stepNumbers.has(n)) {
        problems.push(tech.id + ": frame step does not resolve: " + frame.step);
      }
      if (seenSteps.has(n)) problems.push(tech.id + ": repeated frame step " + n);
      seenSteps.add(n);
      if (frame.phase && !String(frame.phase).startsWith(String(n))) {
        problems.push(tech.id + ": form phase does not start with step " + n + " (" + frame.phase + ")");
      }
    });
  }
});

Object.keys(seen).forEach((digest) => {
  if (seen[digest].length > 1) {
    problems.push("exact duplicate frame: " + seen[digest].join(" | "));
  }
});

console.log(
  "Frames: " + frames + " across " + DATA.techniques.length + " techniques"
);
const okCount = DATA.techniques.filter((tech) => tech.frames_ok === "ok").length;
const reviewCount = DATA.techniques.filter((tech) => tech.frames_ok === "review").length;
const pendingCount = DATA.techniques.filter((tech) => tech.frames_ok === "pending").length;
console.log("frames_ok: " + okCount + " ok · " + reviewCount + " review · " + pendingCount + " pending");
console.log("Exact duplicate files: " + Object.keys(seen).filter((key) => seen[key].length > 1).length);
if (notes.length) {
  console.log("\nNotes:");
  notes.forEach((note) => console.log("  · " + note));
}
if (problems.length) {
  console.error("\nFrame audit failed (" + problems.length + ")");
  problems.forEach((problem) => console.error("  ✗ " + problem));
  process.exit(1);
}
console.log("\nCheap frame checks passed. Visual audit: FRAME_AUDIT.md.");
