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

/* ---------- dan grades must be honest ---------- */

pack.grades.forEach((grade) => {
  check("grade has a kind", grade.kind === "kyu" || grade.kind === "dan", grade.id);
  check("grade has a stripe count", Number(grade.stripes || 0) >= 0, grade.id);
});

const danGrades = pack.grades.filter((grade) => grade.kind === "dan");
if (pack.grades.some((grade) => grade.id === "dan6")) {
  check("there are six dan grades", danGrades.length === 6, String(danGrades.length));
}
danGrades.forEach((grade, index) => {
  check("dan grade has a syllabus source", Boolean(grade.source && grade.source.url), grade.id);
  check("dan grade has a source page", Number(grade.source && grade.source.page) >= 7, grade.id);
  check("dan grade has a programme page", [4, 5].indexOf(Number(grade.source && grade.source.programmePage)) >= 0, grade.id);
  check("dan grade is cumulative", grade.cumulative === true, grade.id);
  check("dan grade has a syllabus", Boolean(grade.syllabus), grade.id);
  check("dan grade requirements exist", Array.isArray(grade.requirements) && grade.requirements.length > 0, grade.id);
  check("dan grade stripes match its place", Number(grade.stripes) === index + 1, grade.id + " stripes " + grade.stripes);
});

const orders = new Set();
pack.techniques.forEach((tech) => {
  if (tech.order == null) return;
  check("technique order is unique", !orders.has(tech.order), tech.id + " order " + tech.order);
  orders.add(tech.order);
});

const danRows = pack.techniques.filter((tech) => String(tech.gradeId || "").indexOf("dan") === 0);
check("dan rows exist", danRows.length > 0, String(danRows.length));
const choiceGroups = {};
danRows.forEach((tech) => {
  check("dan row has a kind", tech.kind === "technique" || tech.kind === "form", tech.id);
  check("dan row has frames", tech.media.length > 0, tech.id);
  check("dan row has a credited source", Boolean(tech.source && tech.source.url && tech.source.title), tech.id);
  check("dan row has a cue", Boolean(tech.cue.en && tech.cue.es), tech.id);
  check("dan row has key points", tech.keyPoints.en.length > 0 && tech.keyPoints.es.length > 0, tech.id);
  check("dan row has mistakes", tech.mistakes.en.length > 0 && tech.mistakes.es.length > 0, tech.id);
  check("dan row examinedAt includes its grade", (tech.examinedAt || []).indexOf(tech.gradeId) >= 0, tech.id);
  const own = pack.grades.find((grade) => grade.id === tech.gradeId);
  (tech.examinedAt || []).forEach((id) => {
    const sheet = pack.grades.find((grade) => grade.id === id);
    check("examinedAt is not earlier than the row's grade", !sheet || !own || sheet.order >= own.order, tech.id + " " + id);
  });
  if (tech.kind === "form") {
    check("form has no learned atoms", tech.parts.length === 0, tech.id);
    check("form has a sequence", (tech.sequence || []).length > 0, tech.id);
    check("form has at least six frames", tech.media.length >= 6, tech.id);
    (tech.sequence || []).forEach((step, stepIndex) => {
      check("form step number is unique", step.n === stepIndex + 1, tech.id + " step " + step.n);
      check("form step has attack and defence", Boolean(step.attack && step.defence), tech.id + " step " + step.n);
      [step.techId, step.relatedTechId].filter(Boolean).forEach((id) => {
        check("form step link resolves", Boolean(pack.techById[id]), tech.id + " -> " + id);
      });
    });
    if (tech.examChoiceGroup) {
      choiceGroups[tech.examChoiceGroup] = (choiceGroups[tech.examChoiceGroup] || []).concat([tech]);
    }
  } else {
    check("technique has parts", tech.parts.length > 0, tech.id);
    check("technique has three to five frames", tech.media.length >= 3 && tech.media.length <= 5, tech.id + " " + tech.media.length);
    const phases = tech.media.map((frame) => frame.phase).filter(Boolean);
    check("technique phases are distinct", new Set(phases).size === phases.length, tech.id);
  }
});

Object.keys(choiceGroups).forEach((id) => {
  const members = choiceGroups[id];
  check("exam choice group has at least two members", members.length >= 2, id);
  check(
    "exam choice group stays in one grade",
    members.every((tech) => tech.gradeId === members[0].gradeId),
    id
  );
});

const sixth = pack.grades.find((grade) => grade.id === "dan6");
if (sixth) {
  const sixthTechs = pack.techniques.filter((tech) => tech.gradeId === "dan6");
  const sixthForms = sixthTechs.filter((tech) => tech.kind === "form");
  check("6th dan has no named techniques", sixthTechs.filter((tech) => tech.kind === "technique").length === 0);
  check("6th dan has exactly one form", sixthForms.length === 1, String(sixthForms.length));
  check("6th dan has requirements", (sixth.requirements || []).length > 0);
}

check(
  "dan material does not leak into the starter set",
  !(pack.starter.techniqueIds || []).some((id) => {
    const tech = pack.techById[id];
    return tech && /^dan/.test(tech.gradeId || "");
  })
);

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
