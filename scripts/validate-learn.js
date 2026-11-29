/* Integrity and coverage checks for the learning content pack.
   Run: node scripts/validate-learn.js
   Exits non-zero when a check fails, so it can gate a commit. */

const path = require("path");

global.window = global;
require(path.join(__dirname, "..", "data.js"));
require(path.join(__dirname, "..", "learn-data.js"));
const Core = require(path.join(__dirname, "..", "learn.js"));

const pack = Core.PACK;
const problems = [];
const notes = [];

function check(label, condition, detail) {
  if (condition) return true;
  problems.push(label + (detail ? " — " + detail : ""));
  return false;
}

/* ---------- structural validation ---------- */

const result = Core.validate(pack);
if (!result.ok) result.errors.forEach((error) => problems.push(error));

console.log("Pack:", pack.id, "v" + pack.version);
console.log("Techniques:", result.stats.techniques);
console.log("Terms:", result.stats.terms, "· senses:", result.stats.senses, "· parts:", result.stats.parts);
console.log("Families:", result.stats.families, "· minimal pairs:", result.stats.contrasts);
console.log("Starter items:", result.stats.starter);
console.log("Primer steps:", Core.primerItems(pack).length);

/* ---------- grammar examples must be real techniques ---------- */

(pack.grammar || []).forEach((rule) => {
  (rule.examples || []).forEach((name) => {
    const found = pack.techniques.some((tech) => tech.name === name);
    check("grammar example missing", found, rule.id + " → " + name);
  });
});

/* ---------- atom definitions must resolve ---------- */

const extra = (global.ATLAS_LEARN_DATA && global.ATLAS_LEARN_DATA.termExtra) || {};
Object.keys(extra).forEach((id) => {
  check("termExtra names an unknown term", Boolean(pack.termById[id]), id);
});
console.log(
  "\nAtom definitions:",
  pack.terms.filter((term) => term.definition).length,
  "· confusion links:",
  pack.terms.reduce((n, term) => n + (term.confusedWith || []).length, 0)
);

/* ---------- families must resolve ---------- */

pack.families.forEach((family) => {
  check("family term missing", Boolean(pack.termById[family.termId]), family.id);
  const members = pack.techniques.filter((tech) => tech.familyId === family.id);
  if (!members.length) notes.push("family '" + family.id + "' has no techniques (fine if intentional)");
});

/* ---------- coverage curve: which atoms unlock the most names ---------- */

const atomCount = {};
pack.techniques.forEach((tech) => {
  tech.parts.forEach((part) => {
    atomCount[part.senseId] = (atomCount[part.senseId] || 0) + 1;
  });
});
const ranked = Object.keys(atomCount).sort((a, b) => atomCount[b] - atomCount[a]);
const totalParts = ranked.reduce((sum, id) => sum + atomCount[id], 0);

function coverageAt(n) {
  const share = ranked.slice(0, n).reduce((sum, id) => sum + atomCount[id], 0) / totalParts;
  const readable = pack.techniques.filter((tech) =>
    tech.parts.every((part) => ranked.slice(0, n).indexOf(part.senseId) >= 0)
  ).length;
  return { share: share, readable: readable };
}

console.log("\nCoverage (distinct atoms → % of word occurrences → fully readable names)");
[15, 30, 50, 75, 102].forEach((n) => {
  const c = coverageAt(n);
  console.log(
    "  top " + String(n).padStart(3) + ": " +
    (c.share * 100).toFixed(1).padStart(5) + "%  · " +
    String(c.readable).padStart(3) + "/" + pack.techniques.length + " names"
  );
});

/* ---------- starter set sanity ---------- */

check(
  "starter techniques have media",
  (pack.starter.techniqueIds || []).every((id) => {
    const tech = pack.techById[id];
    return tech && tech.media && tech.media.length;
  })
);
const orphanStarterTerms = (pack.starter.termIds || []).filter(
  (id) => !pack.techniques.some((tech) => tech.parts.some((part) => part.termId === id))
);
check(
  "starter terms exist",
  (pack.starter.termIds || []).every((id) => Boolean(pack.termById[id]))
);
if (orphanStarterTerms.length) {
  notes.push(
    "starter class words that are not name parts (taught as vocabulary): " +
    orphanStarterTerms.join(", ")
  );
}

/* ---------- ambiguous senses carry a distinguishing sense id ---------- */

pack.senses
  .filter((sense) => sense.ambiguous)
  .forEach((sense) => {
    check("ambiguous sense has no distinct senseId", sense.id !== sense.termId, sense.id);
  });

/* ---------- report ---------- */

if (notes.length) {
  console.log("\nNotes:");
  notes.forEach((note) => console.log("  · " + note));
}

if (problems.length) {
  console.error("\nFAILED (" + problems.length + ")");
  problems.forEach((problem) => console.error("  ✗ " + problem));
  process.exit(1);
}

console.log("\nAll checks passed.");
