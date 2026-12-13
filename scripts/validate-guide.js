/* Integrity checks for the read-before-you-train guide.
   Run: node scripts/validate-guide.js */

const path = require("path");

global.window = global;
require(path.join(__dirname, "..", "data.js"));
require(path.join(__dirname, "..", "learn-data.js"));
require(path.join(__dirname, "..", "guide-data.js"));
require(path.join(__dirname, "..", "i18n.js"));

const DATA = global.ATLAS_DATA;
const GUIDE = global.ATLAS_GUIDE;
const I18N = global.ATLAS_I18N || { en: {}, es: {} };
const problems = [];

function check(label, condition, detail) {
  if (condition) return true;
  problems.push(label + (detail ? " — " + detail : ""));
  return false;
}

function hasLang(value) {
  return value && String(value.es || "").trim() && String(value.en || "").trim();
}

function blockText(block) {
  if (!block) return true;
  if (block.type === "p" || block.type === "h" || block.type === "note") return hasLang(block.text);
  if (block.type === "cta") return hasLang(block.label);
  if (block.type === "list") return (block.items || []).every(hasLang);
  return true;
}

const ids = new Set();
(GUIDE.chapters || []).forEach((chapter, index) => {
  check("chapter id is unique", !ids.has(chapter.id), chapter.id);
  ids.add(chapter.id);
  check("chapter has a title", hasLang(chapter.title), chapter.id);
  check("chapter has minutes", Number(chapter.minutes) > 0, chapter.id);
  check("chapter has blocks", Array.isArray(chapter.blocks) && chapter.blocks.length > 0, chapter.id);
  (chapter.blocks || []).forEach((block, blockIndex) => {
    const label = chapter.id + "[" + blockIndex + "] " + block.type;
    check("block has ES and EN", blockText(block), label);
    if (block.type === "terms") {
      (block.ids || []).forEach((id) => {
        const found = DATA.glossary.some(
          (term) =>
            String(term.term || "")
              .split("/")[0]
              .trim()
              .toLowerCase()
              .normalize("NFD")
              .replace(/[\u0300-\u036f]/g, "")
              .replace(/[^a-z0-9]+/g, "-")
              .replace(/^-+|-+$/g, "") === id
        );
        check("guide term resolves", found, id);
      });
    }
    if (block.type === "techniques") {
      (block.ids || []).forEach((id) => {
        check("guide technique resolves", Boolean(DATA.techniques.find((tech) => tech.id === id)), id);
      });
    }
    if (block.type === "grades") {
      check(
        "guide grade kind has a grade",
        DATA.grades.some((grade) => (grade.kind || "kyu") === block.kind),
        block.kind
      );
    }
  });
});

check("the guide has chapters", (GUIDE.chapters || []).length >= 8, String((GUIDE.chapters || []).length));
check(
  "every kyu has a chapter entry",
  DATA.grades
    .filter((grade) => (grade.kind || "kyu") === "kyu")
    .every((grade) => GUIDE.chapters.some((chapter) => chapter.id === "kyus"))
);
check(
  "every dan has a chapter entry",
  DATA.grades
    .filter((grade) => grade.kind === "dan")
    .every((grade) => GUIDE.chapters.some((chapter) => chapter.id === "dan"))
);
check(
  "every grade has ES and EN strings",
  DATA.grades.every(
    (grade) =>
      I18N.es["grade." + grade.id] &&
      I18N.en["grade." + grade.id] &&
      I18N.es["kyu." + grade.id] &&
      I18N.en["kyu." + grade.id]
  )
);
check(
  "every dan has a guide note",
  DATA.grades
    .filter((grade) => grade.kind === "dan")
    .every((grade) => hasLang(GUIDE.gradeNotes && GUIDE.gradeNotes[grade.id]))
);
const esKeys = Object.keys(I18N.es || {}).sort();
const enKeys = Object.keys(I18N.en || {}).sort();
check(
  "ES and EN key sets match",
  esKeys.length === enKeys.length && esKeys.every((key, index) => key === enKeys[index]),
  esKeys.filter((key) => !I18N.en[key]).concat(enKeys.filter((key) => !I18N.es[key])).join(", ")
);

if (problems.length) {
  console.error("Guide validation failed (" + problems.length + ")");
  problems.forEach((problem) => console.error("  ✗ " + problem));
  process.exit(1);
}

console.log(
  "Guide OK: " + GUIDE.chapters.length + " chapters · " +
  GUIDE.chapters.reduce((n, chapter) => n + (chapter.blocks || []).length, 0) + " blocks"
);
