#!/usr/bin/env node
/* ==========================================================================
   build-share.js — generate the shareable, teachable landing page of every
   technique, so a name can be sent through WhatsApp and arrive with a rich
   preview and a 30-second lesson inside it.

   For each technique in data.js it writes (and the same shape for every
   glossary term, under w/):

       <out>/<slug>/index.html      a landing page, Spanish
       <out>/<slug>/en/index.html   the same page in English
       <out>/<slug>/og.jpg          a 1200x630 share card, rendered by Chrome
                                    (and <out>/<slug>/en/og.jpg)

   plus <out>/index.html and <out>/en/index.html, an index of every
   technique in each language (the same pair for every glossary term, under
   WORD_OUT/w).

   Two files per technique rather than one bilingual page because the link
   preview is read by a crawler that never runs the language switch: the URL
   itself has to commit to a language.

   The pages are static files on purpose: WhatsApp (and every link preview)
   does not run JavaScript, so the title, the description and the image have to
   be real markup, not something the app renders afterwards.

   No dependencies. The only external tool is Chrome, and only for the images;
   --no-images skips them and still writes every page.

   Usage:
     node scripts/build-share.js                 # techniques + words, es + en
     node scripts/build-share.js --only=o-soto-gari
     node scripts/build-share.js --only-word=gari
     node scripts/build-share.js --no-images
     node scripts/build-share.js --base=https://example.com/repo/

   The frames are stills from the credited YouTube sources and are kept out of
   these public pages; the share card is drawn from type and the belt colour
   instead. See README, "Share pages".
   ========================================================================== */

"use strict";

const fs = require("fs");
const path = require("path");
const os = require("os");
const { execFileSync } = require("child_process");

const ROOT = path.resolve(__dirname, "..");
const ARGS = parseArgs(process.argv.slice(2));
const OUT = path.resolve(ROOT, ARGS.out || "t");
/* Glossary terms get the same treatment and live beside the technique pages. */
const WORD_OUT = path.resolve(ROOT, ARGS["word-out"] || "w");
const BASE = withSlash(ARGS.base || "https://enthalpystudios.github.io/jiujitsu-atlas/");
const WITH_IMAGES = !ARGS["no-images"];
const OG_WIDTH = 1200;
const OG_HEIGHT = 630;
const SIPS = fs.existsSync("/usr/bin/sips") ? "/usr/bin/sips" : null;
/* JPEG keeps the cards around 6 MB instead of 25 MB; PNG if sips is not
   available to convert. Both are fine for link previews. */
let IMAGE_EXT = String(ARGS.format || "jpg").replace(/^\./, "").replace(/^jpeg$/, "jpg");
if (IMAGE_EXT === "jpg" && !SIPS) IMAGE_EXT = "png";

const DATA = loadData();
const GLOSSARY = DATA.glossary || [];
const TECHNIQUES = (DATA.techniques || [])
  .slice()
  .sort((a, b) => (a.order || 0) - (b.order || 0));
const CATEGORY = Object.fromEntries((DATA.categories || []).map((c) => [c.id, c]));

/* Which techniques use each atom — so a page can turn the words it repeats
   into a way of browsing sideways. */
const ATOM_TECH = {};
for (const t of TECHNIQUES) {
  for (const a of atoms(t, "es")) {
    const key = a.word.toLowerCase();
    (ATOM_TECH[key] = ATOM_TECH[key] || []).push(t);
  }
}

/* The techniques that use each glossary term: the word is either an atom of
   the name (o-soto-gari → "o", "soto", "gari") or the name of its family. */
const WORD_TECH = {};
for (const entry of GLOSSARY) {
  const term = String(entry.term || "").toLowerCase();
  WORD_TECH[wordSlug(entry)] = TECHNIQUES.filter((t) => {
    const cat = CATEGORY[t.category];
    if (cat && String(cat.name).toLowerCase() === term) return true;
    return atoms(t, "es").some((a) => String(a.word).toLowerCase() === term);
  });
}

/* A colour for the word page. Category words borrow their family's colour;
   the rest get one per glossary group. */
const GROUP_COLOR = { basics: "#a41b12", categories: "#4fa97a", "name-parts": "#a06a12" };
function wordColor(entry) {
  if (entry.group === "categories") {
    const cat = (DATA.categories || []).find(
      (c) => String(c.name).toLowerCase() === String(entry.term || "").toLowerCase()
    );
    if (cat) return cat.color;
  }
  return GROUP_COLOR[entry.group] || "#a41b12";
}

/* The kana map and the Spanish phase names live in app.js; read them from
   there so the share page and the app can never disagree. */
const HIRAGANA = extractObject(appJsSource(), "HIRAGANA") || {};
const PHASE_ES = extractObject(appJsSource(), "PHASE_ES") || {};
/* The belt names ("5º kyu · Amarillo") live in i18n.js too; use them verbatim
   rather than gluing an English data field to a Spanish word. */
const I18N = loadI18n();

const UI = {
  es: {
    brand: "Atlas de Nombres de Jiu-Jitsu",
    techKicker: "Técnica del programa",
    techDesc: "{name} — {trans}: técnica del programa RFEJYDA.",
    formDesc: "{name} — {trans}: forma del programa RFEJYDA en {n} pasos.",
    mistakesTitle: "Errores comunes",
    hubTech: "Ver todas las técnicas",
    homeLabel: "{brand} — inicio",
    guessTitle: "¿Qué crees que significa?",
    guessHint: "Elige. No pasa nada si fallas: justo debajo lo desmontamos.",
    words: "Las palabras que la forman",
    literal: "Literal",
    howTitle: "Cómo se hace",
    shape: "La forma",
    watchVideo: "Mírala en vídeo",
    openApp: "Aprende los {n} nombres",
    openAppSub: "Los {n} nombres, en tu móvil y sin conexión",
    openCta: "Abrir la técnica",
    recapKicker: "Resumen de clase",
    recapCta: "Añadir esta clase",
    recapNote: "Se añade a la app sin borrar tu progreso.",
    recapCount: "{n} técnicas",
    recapPrev: "Anterior",
    recapNext: "Siguiente",
    recapPos: "{i} de {n}",
    recapNav: "Técnicas de la clase",
    also: "También con",
    familyEyebrow: "La familia",
    familyIs: "<b>{name}</b> es una técnica de <b>{family}</b>.",
    familyOthers: "Otras de la familia en este cinturón",
    familyOthersAll: "Otras de la familia",
    wordKicker: "Una palabra del atlas",
    wordDesc: "{term} — {meaning}. Palabra del atlas: {group}.",
    wordDetail: "La palabra, en detalle",
    wordUsedIn: "Dónde aparece",
    wordUsedInNone: "Todavía no aparece en el nombre de una técnica.",
    wordSameGroup: "En el mismo grupo",
    wordAppSub: "Consúltala en el glosario de la app, con su audio y sus ejemplos",
    openWord: "Abrir la palabra",
    wordCount: "{n} técnicas la usan",
    allWords: "Ver todo el glosario",
    glossary: "Glosario",
    hubTechDesc: "Todas las técnicas del atlas: el nombre, lo que significa y cómo se hace.",
    hubWordDesc: "Todas las palabras del atlas: su lectura, su significado y las técnicas que forman.",
    wordGroups: { basics: "Fundamentos", categories: "Categorías", "name-parts": "Partes del nombre" },
    appLink: "Abrir la app",
    share: "Compartir",
    whatsapp: "WhatsApp",
    copy: "Copiar enlace",
    copied: "Copiado",
    source: "Fuente del vídeo",
    private: "Estudio privado. Sigue el enlace para ver el vídeo completo.",
    techniques: "técnicas",
    readMore: "Y otras {n} más",
    langLabel: "Cambiar idioma",
    langOther: "Cambiar a inglés",
    speak: "Escuchar",
    correct: "¡Eso es!",
    wrong: "Casi. Mira:",
    formKicker: "Kata · {grade}",
    formSequence: "La secuencia",
    formStep: "Paso",
    formAttack: "Ataque",
    formDefence: "Defensa",
    formNoQuiz: "Una kata no es una técnica: se estudia por su secuencia, no por una sola imagen.",
    formChoice: "Una de dos en el examen",
    formSafety: "Solo con instructor cualificado y réplicas de madera.",
  },
  en: {
    brand: "Jiu-Jitsu Name Atlas",
    techKicker: "A syllabus technique",
    techDesc: "{name} — {trans}: an RFEJYDA syllabus technique.",
    formDesc: "{name} — {trans}: an RFEJYDA form in {n} steps.",
    mistakesTitle: "Common mistakes",
    hubTech: "All techniques",
    homeLabel: "{brand} — home",
    guessTitle: "What do you think it means?",
    guessHint: "Pick one. Nothing is lost if you are wrong — it is taken apart right below.",
    words: "The words it is made of",
    literal: "Literally",
    howTitle: "How it is done",
    shape: "The shape",
    watchVideo: "Watch the video",
    openApp: "Learn all {n} names",
    openAppSub: "All {n} names, on your phone and offline",
    openCta: "Open the technique",
    recapKicker: "Class recap",
    recapCta: "Add this class",
    recapNote: "Adds to the app without resetting your progress.",
    recapCount: "{n} techniques",
    recapPrev: "Previous",
    recapNext: "Next",
    recapPos: "{i} of {n}",
    recapNav: "Class techniques",
    also: "Also with",
    familyEyebrow: "The family",
    familyIs: "<b>{name}</b> is a <b>{family}</b> technique.",
    familyOthers: "Also in the family at this belt",
    familyOthersAll: "Also in the family",
    wordKicker: "A word in the atlas",
    wordDesc: "{term} — {meaning}. A word in the atlas: {group}.",
    wordDetail: "The word, in detail",
    wordUsedIn: "Where it appears",
    wordUsedInNone: "It is not in the name of a technique yet.",
    wordSameGroup: "In the same group",
    wordAppSub: "Look it up in the app's glossary, with audio and examples",
    openWord: "Open the word",
    wordCount: "{n} names use it",
    allWords: "See the whole glossary",
    glossary: "Glossary",
    hubTechDesc: "Every technique in the atlas: the name, what it means and how it is done.",
    hubWordDesc: "Every word in the atlas: its reading, its meaning and the techniques it builds.",
    wordGroups: { basics: "Basics", categories: "Categories", "name-parts": "Parts of a name" },
    appLink: "Open the app",
    share: "Share",
    whatsapp: "WhatsApp",
    copy: "Copy link",
    copied: "Copied",
    source: "Video source",
    private: "Private study. Follow the link to watch the full video.",
    techniques: "techniques",
    readMore: "And {n} more",
    langLabel: "Change language",
    langOther: "Switch to Spanish",
    speak: "Listen",
    correct: "That is it!",
    wrong: "Almost. Look:",
    formKicker: "Kata · {grade}",
    formSequence: "The sequence",
    formStep: "Step",
    formAttack: "Attack",
    formDefence: "Defence",
    formNoQuiz: "A form is not a single technique: it is studied through its sequence, not one image.",
    formChoice: "One of two at the exam",
    formSafety: "With a qualified instructor and wooden replicas only.",
  },
};

/* ------------------------------------------------------------------ run */

function main() {
  if (!TECHNIQUES.length) fail("data.js has no techniques");
  const only = ARGS.only ? String(ARGS.only).replace(/\.html$/, "") : null;
  const onlyWord = ARGS["only-word"] ? wordSlug({ term: String(ARGS["only-word"]) }) : null;
  const gradeFilter = ARGS.grade ? String(ARGS.grade) : null;
  const graded = gradeFilter
    ? TECHNIQUES.filter((tech) => tech.grade_id === gradeFilter)
    : TECHNIQUES;
  if (gradeFilter && !graded.length) fail("no technique matches --grade=" + gradeFilter);
  const list = onlyWord ? [] : only ? graded.filter((t) => slugOf(t) === only || t.id === only) : graded;
  const words = only || gradeFilter
    ? []
    : onlyWord
      ? GLOSSARY.filter((entry) => wordSlug(entry) === onlyWord)
      : GLOSSARY;
  if (only && !list.length) fail("no technique matches --only=" + only);
  if (onlyWord && !words.length) fail("no glossary term matches --only-word=" + ARGS["only-word"]);

  fs.mkdirSync(OUT, { recursive: true });
  if (words.length) fs.mkdirSync(WORD_OUT, { recursive: true });
  writeAtlasMap();

  let images = 0;
  let kept = 0;
  const chrome = WITH_IMAGES ? findChrome() : null;
  const profile = chrome ? fs.mkdtempSync(path.join(os.tmpdir(), "jj-share-")) : null;
  const ogHtml = profile ? path.join(profile, "og.html") : null;
  /* A card only needs redrawing when the content changes; otherwise keep the
     existing PNG and skip Chrome entirely. Use --force-images after changing
     the card design itself. */
  const fresh = [mtime(path.join(ROOT, "data.js"))];

  /* A page per language: the preview (og:) is read by a crawler that never
     runs the language switch, so the URL itself has to commit to a tongue. */
  const LANGS = ["es", "en"];
  for (const tech of list) {
    const slug = slugOf(tech);
    for (const lang of LANGS) {
      const dir = path.join(OUT, slug, lang === "en" ? "en" : "");
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "index.html"), renderPage(tech, slug, lang));
      if (!chrome) continue;
      const img = path.join(dir, "og." + IMAGE_EXT);
      if (!ARGS["force-images"] && isNewerThan(img, fresh)) {
        kept += 1;
        continue;
      }
      fs.writeFileSync(ogHtml, renderOg(tech, lang));
      const shot = path.join(profile, "shot.png");
      screenshot(chrome, profile, ogHtml, shot);
      if (IMAGE_EXT === "jpg") toJpeg(shot, img);
      else fs.copyFileSync(shot, img);
      images += 1;
    }
  }

  for (const entry of words) {
    const slug = wordSlug(entry);
    for (const lang of LANGS) {
      const dir = path.join(WORD_OUT, slug, lang === "en" ? "en" : "");
      fs.mkdirSync(dir, { recursive: true });
      fs.writeFileSync(path.join(dir, "index.html"), renderWordPage(entry, slug, lang));
      if (!chrome) continue;
      const img = path.join(dir, "og." + IMAGE_EXT);
      if (!ARGS["force-images"] && isNewerThan(img, fresh)) {
        kept += 1;
        continue;
      }
      fs.writeFileSync(ogHtml, renderWordOg(entry, lang));
      const shot = path.join(profile, "shot.png");
      screenshot(chrome, profile, ogHtml, shot);
      if (IMAGE_EXT === "jpg") toJpeg(shot, img);
      else fs.copyFileSync(shot, img);
      images += 1;
    }
  }

  /* The index is cheap and gives the whole set one shareable front door. It is
     only written on a full run; --only must not shrink it to one entry. One
     hub per language: a crawler that reads a Spanish word page must not be
     handed an English front door, and vice versa. */
  if (list.length && !only && !gradeFilter) {
    fs.writeFileSync(path.join(OUT, "index.html"), renderHub(list, "es"));
    fs.mkdirSync(path.join(OUT, "en"), { recursive: true });
    fs.writeFileSync(path.join(OUT, "en", "index.html"), renderHub(list, "en"));
  }
  if (words.length && !onlyWord && !gradeFilter) {
    fs.writeFileSync(path.join(WORD_OUT, "index.html"), renderWordHub(words, "es"));
    fs.mkdirSync(path.join(WORD_OUT, "en"), { recursive: true });
    fs.writeFileSync(path.join(WORD_OUT, "en", "index.html"), renderWordHub(words, "en"));
  }

  /* The crawler front door: robots.txt points at sitemap.xml, and the sitemap
     lists every generated page in both languages (with hreflang alternates).
     A partial build must not shrink either file to one entry. */
  if (!only && !onlyWord && !gradeFilter) writeCrawlFiles();

  if (profile) rmrf(profile);

  const note = chrome
    ? `${list.length} techniques, ${words.length} words, ${images} cards drawn${kept ? `, ${kept} kept` : ""}`
    : `${list.length} techniques, ${words.length} words (images skipped)`;
  process.stdout.write(`share: wrote ${note} to ${path.relative(ROOT, OUT)}/\n`);
  if (!chrome && WITH_IMAGES) {
    process.stdout.write("share: Chrome not found — pages are complete, share cards were not rendered.\n");
  }
}

/* --------------------------------------------------------------- models */

function slugOf(tech) {
  const id = String(tech.id || "");
  return id.indexOf(".") >= 0 ? id.slice(id.indexOf(".") + 1) : id;
}

/* Same slug as the app's glossary deep link (app.js learnSlug). */
function wordSlug(entry) {
  return String((entry && entry.term) || "")
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/* "soto (outside) + uke (receive, block)" -> [{word, meaning}, ...] */
function atoms(tech, lang) {
  const literal = field(tech, "literal", lang) || "";
  return String(literal)
    .split("+")
    .map((part) => part.trim().match(/^(.+?)\s*\((.+)\)$/))
    .filter(Boolean)
    .map((m) => ({ word: m[1].trim(), meaning: m[2].trim() }))
    .filter((a) => a.word);
}

function glossFor(word) {
  const key = String(word || "").toLowerCase();
  const exact = GLOSSARY.filter((g) => String(g.term).toLowerCase() === key);
  if (exact.length) return exact.find((g) => g.group === "name-parts") || exact[0];
  const loose = GLOSSARY.filter((g) =>
    String(g.term).toLowerCase().split(/[/\s]+/).filter(Boolean).indexOf(key) >= 0
  );
  return loose.find((g) => g.group === "name-parts") || loose[0] || null;
}

/* Reading written under the word: the same romaji->hiragana map the app speaks. */
function kanaFor(text) {
  const raw = String(text || "").trim();
  if (!raw) return "";
  const first = raw.split("/")[0].trim();
  const direct = HIRAGANA[first.toLowerCase()];
  if (direct) return direct;
  const words = first.split(/\s+/).filter(Boolean);
  const mapped = words.map((w) => HIRAGANA[w.toLowerCase()]);
  if (mapped.length && mapped.every(Boolean)) return mapped.join("");
  return "";
}

function kanjiFor(word) {
  const term = glossFor(word);
  if (!term) return "";
  const reading = String(term.reading || "").trim();
  /* Only show a reading that is actually kanji, not a duplicate romaji. */
  return /[\u3400-\u9fff]/.test(reading) ? reading : "";
}

function videoId(url) {
  const m = String(url || "").match(/(?:[?&]v=|youtu\.be\/|\/embed\/|\/shorts\/)([A-Za-z0-9_-]{6,})/);
  return m ? m[1] : "";
}

function phaseLabel(frame, lang) {
  if (lang === "es") return frame.phase_es || PHASE_ES[frame.phase] || frame.phase;
  return frame.phase;
}

/* A stable pseudo-random number from a string, so a page never changes art
   between builds. */
function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i += 1) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return (h >>> 0) / 4294967295;
}

/* The same 5-char technique code as learn.js. A recap code carries only these
   short codes; the generated atlas-map.js turns them into slug + name. */
const TECH_CODE_CHARS = "0123456789abcdefghijklmnopqrstuvwxyz";
const TECH_CODE_SPACE = 60466176; /* 36^5 */
function techCode(id) {
  const text = String(id || "");
  let h = 2166136261;
  for (let i = 0; i < text.length; i += 1) {
    h ^= text.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  h = (h >>> 0) % TECH_CODE_SPACE;
  let out = "";
  for (let j = 0; j < 5; j += 1) {
    out = TECH_CODE_CHARS[h % 36] + out;
    h = Math.floor(h / 36);
  }
  return out;
}

function writeAtlasMap() {
  const map = {};
  const seen = {};
  for (const tech of TECHNIQUES) {
    const code = techCode(tech.id);
    if (seen[code] && seen[code] !== tech.id) fail("technique code collision: " + seen[code] + " / " + tech.id);
    seen[code] = tech.id;
    map[code] = [slugOf(tech), String(tech.japanese || "")];
  }
  fs.writeFileSync(
    path.join(OUT, "atlas-map.js"),
    "window.ATLAS_SHARE_MAP=" + JSON.stringify(map) + ";\n"
  );
}

function distractors(tech) {
  const answer = String(tech.japanese || "").toLowerCase();
  const pool = TECHNIQUES.filter((t) => String(t.japanese || "").toLowerCase() !== answer);
  const picked = [];
  let n = 0;
  while (picked.length < 2 && n < 400) {
    const idx = Math.floor(hash(tech.id + "|" + n) * pool.length);
    const cand = pool[idx];
    if (cand && picked.indexOf(cand) < 0) picked.push(cand);
    n += 1;
  }
  return picked;
}

function optionsFor(tech) {
  const correct = { tech, isAnswer: true };
  const others = distractors(tech).map((t) => ({ tech: t, isAnswer: false }));
  const all = [correct].concat(others);
  /* Deterministic shuffle. */
  for (let i = all.length - 1; i > 0; i -= 1) {
    const j = Math.floor(hash(tech.id + "shuffle" + i) * (i + 1));
    const tmp = all[i];
    all[i] = all[j];
    all[j] = tmp;
  }
  return all;
}

/* ----------------------------------------------------------- page render */

/* Every generated page has a Spanish URL and an English twin; point search
   engines at both so they are treated as translations, not duplicates. */
function hreflang(esUrl, enUrl) {
  return (
    '<link rel="alternate" hreflang="es" href="' + esc(esUrl) + '">\n' +
    '<link rel="alternate" hreflang="en" href="' + esc(enUrl) + '">\n' +
    '<link rel="alternate" hreflang="x-default" href="' + esc(esUrl) + '">\n'
  );
}

/* Structured data in a <script type="application/ld+json"> block. Keep it to
   plain schema.org types so search engines can describe each page without
   needing rich-result extras (dates, authors) the atlas does not have. */
function jsonLd(data) {
  return (
    '<script type="application/ld+json">' +
    JSON.stringify(data).replace(/</g, "\\u003c") +
    "</script>\n"
  );
}

function renderPage(tech, slug, lang) {
  const isEn = lang === "en";
  const loc = isEn ? "en" : "es";
  const isForm = tech.kind === "form";
  const seq = Array.isArray(tech.sequence) ? tech.sequence : [];
  /* A page lives at t/<slug>/ (es) or t/<slug>/en/ (en): the way back to the
     root, the way to a sibling, and the preview all depend on the language. */
  const base = isEn ? "../../../" : "../../";
  const sibling = (other) => base + "t/" + other + "/" + (isEn ? "en/" : "");
  /* This same page in the other language: where the ES/EN toggle goes. */
  const alt = base + "t/" + slug + "/" + (isEn ? "" : "en/");
  /* The hub of the language being read: every technique page links back to it. */
  const techHub = base + "t/" + (isEn ? "en/" : "");
  const cat = CATEGORY[tech.category] || { name: "", color: "#a41b12", kanji: "" };
  const parts = atoms(tech, "es");
  const options = optionsFor(tech);
  const canonical = BASE + "t/" + slug + "/" + (isEn ? "en/" : "");
  const ogImage = canonical + "og." + IMAGE_EXT;
  /* ?from=share tells the app this tab was opened just to read this technique,
     so closing the card can give the tab back to this page. */
  const appDeep = base + "?from=share";
  const appHash = "#card/" + encodeURIComponent(tech.id);
  const clueEs = field(tech, "translation", "es");
  const clueEn = field(tech, "translation", "en");
  const clue = trimStop(isEn ? clueEn : clueEs);
  const titleName = String(tech.japanese || "") + " — " + clue;
  const pageTitle = titleName + " · " + UI[loc].brand;
  const desc = (isForm
    ? fill(UI[loc].formDesc, { name: String(tech.japanese || ""), trans: clue, n: seq.length })
    : fill(UI[loc].techDesc, { name: String(tech.japanese || ""), trans: clue })).slice(0, 300);
  const gradeKickerEs = isForm ? fill(UI.es.formKicker, { grade: formGradeLabel(tech, "es") }) : UI.es.techKicker;
  const gradeKickerEn = isForm ? fill(UI.en.formKicker, { grade: formGradeLabel(tech, "en") }) : UI.en.techKicker;
  const phases = (tech.frames || []).filter((f) => f.phase);
  const seqRows = seq
    .map((step) => {
      /* The Spanish page prefers the `_es` fields, the English page `_en`, each
         falling back to the shared field. Both languages ship in both files,
         hidden by html[lang], like every other string on the page. */
      const row = (code) => {
        const attack = stepText(step, "attack", code);
        const defence = stepText(step, "defence", code);
        const note = stepText(step, "note", code);
        return "<b>" + esc(attack) + "</b> → " + esc(defence) +
          (note ? ' <i class="seq-note">' + esc(note) + "</i>" : "");
      };
      return '<li><span class="seq-n">' + esc(String(step.n)) + '</span><span>' +
        '<span class="es-only">' + row("es") + '</span><span class="en-only">' + row("en") + "</span></span></li>";
    })
    .join("");
  const sequenceCard = isForm
    ? '<section class="card" id="sequence"><h2><span class="es-only">' + esc(UI.es.formSequence) +
      '</span><span class="en-only">' + esc(UI.en.formSequence) + "</span>" +
      (tech.examChoiceGroup
        ? ' <span class="badge ghost"><span class="es-only">' + esc(UI.es.formChoice) + '</span><span class="en-only">' + esc(UI.en.formChoice) + "</span></span>"
        : "") +
      '</h2><ol class="form-seq">' + seqRows + "</ol>" +
      '<p class="hint"><span class="es-only">' + esc(UI.es.formNoQuiz) + '</span><span class="en-only">' + esc(UI.en.formNoQuiz) + "</span></p>" +
      '<p class="hint"><span class="es-only">' + esc(UI.es.formSafety) + '</span><span class="en-only">' + esc(UI.en.formSafety) + "</span></p></section>\n"
    : "";

  const atomRows = parts
    .map((a) => {
      const g = glossFor(a.word);
      const es = (g && g.meaning_es) || a.meaning;
      const en = (g && g.meaning) || a.meaning;
      const kanji = kanjiFor(a.word);
      const kana = kanaFor(a.word);
      const kin = (ATOM_TECH[a.word.toLowerCase()] || []).filter((t) => t.id !== tech.id).slice(0, 4);
      const kinHtml = kin.length
        ? '<div class="also"><span class="also-label"><i class="es-only">' +
          esc(UI.es.also) + '</i><i class="en-only">' + esc(UI.en.also) + '</i>:</span>' +
          kin.map((t) => '<a href="' + sibling(slugOf(t)) + '">' + esc(t.japanese) + "</a>").join("") +
          "</div>"
        : "";
      return (
        '<li class="atom">' +
        '<button type="button" class="say" data-say="' + esc(a.word) + '" aria-label="' + esc(UI[loc].speak) + '">' +
        '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11 5 6.5 9H3v6h3.5L11 19z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>' +
        "</button>" +
        '<div class="atom-text">' +
        /* The word links to its glossary page, when it has one. */
        (g
          ? '<a class="atom-word" href="' + base + "w/" + wordSlug(g) + "/" + (isEn ? "en/" : "") + '">'
          : '<span class="atom-word">') + esc(a.word) +
        (kanji ? '<span class="atom-kanji">' + esc(kanji) + "</span>" : "") +
        (kana ? '<span class="atom-kana">' + esc(kana) + "</span>" : "") +
        (g ? "</a>" : "</span>") +
        '<span class="atom-meaning"><i class="es-only">' + esc(es) + '</i><i class="en-only">' + esc(en) + "</i></span>" +
        kinHtml +
        "</div>" +
        "</li>"
      );
    })
    .join("");

  const optionHtml = options
    .map((o) => {
      const t = o.tech;
      const labelEs = field(t, "translation", "es");
      const labelEn = field(t, "translation", "en");
      return (
        '<button type="button" class="opt' + (o.isAnswer ? " correct" : "") + '" data-correct="' + (o.isAnswer ? "1" : "0") + '">' +
        '<span class="opt-mean"><i class="es-only">' + esc(labelEs) + '</i><i class="en-only">' + esc(labelEn) + "</i></span>" +
        "</button>"
      );
    })
    .join("");

  /* Both lists ship in both files: the stylesheet shows the one that matches
     <html lang>, so an English page keeps its key points (and a Spanish one
     never loses them if the file is copied without its twin). */
  const pointsEs = pickArray(tech, "key_points", "es").slice(0, 3);
  const pointsEn = pickArray(tech, "key_points", "en").slice(0, 3);
  /* Two mistakes are enough on a share page: the app teaches the full list. */
  const mistakesEs = pickArray(tech, "mistakes", "es").slice(0, 2);
  const mistakesEn = pickArray(tech, "mistakes", "en").slice(0, 2);
  const pointsHtml =
    (pointsEs.length ? '<ul class="points es-only">' + pointsEs.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul>" : "") +
    (pointsEn.length ? '<ul class="points en-only">' + pointsEn.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul>" : "");
  const mistakesCard = mistakesEs.length || mistakesEn.length
    ? '<section class="card" id="mistakes">' +
      '<h2><span class="es-only">' + esc(UI.es.mistakesTitle) + '</span><span class="en-only">' + esc(UI.en.mistakesTitle) + "</span></h2>" +
      (mistakesEs.length ? '<ul class="points es-only">' + mistakesEs.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul>" : "") +
      (mistakesEn.length ? '<ul class="points en-only">' + mistakesEn.map((p) => "<li>" + esc(p) + "</li>").join("") + "</ul>" : "") +
      "</section>\n"
    : "";
  const phaseHtml = phases
    .map((f) => '<li><i class="es-only">' + esc(phaseLabel(f, "es")) + '</i><i class="en-only">' + esc(phaseLabel(f, "en")) + "</i></li>")
    .join("");

  const vid = tech.source && tech.source.url && !tech.source.noEmbed ? videoId(tech.source.url) : "";
  const videoSection = vid
    ? '<section class="card">' +
      '<h2><span class="es-only">' + esc(UI.es.watchVideo) + '</span><span class="en-only">' + esc(UI.en.watchVideo) + "</span></h2>" +
      '<div class="video"><iframe src="https://www.youtube.com/embed/' + esc(vid) +
      "?rel=0&start=" + Number((tech.source && tech.source.start) || 0) +
      '" title="' + esc(tech.japanese) + '" loading="lazy" ' +
      'allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe></div>' +
      "</section>\n"
    : tech.source && tech.source.url && tech.source.noEmbed
      ? '<section class="card"><h2><span class="es-only">' + esc(UI.es.watchVideo) + '</span><span class="en-only">' + esc(UI.en.watchVideo) + "</span></h2>" +
        '<p class="hint"><span class="es-only">El vídeo no permite incrustarse; ábrelo en YouTube.</span><span class="en-only">This video cannot be embedded; open it on YouTube.</span></p>' +
        '<a class="cta" href="' + esc(tech.source.url) + '" target="_blank" rel="noopener">YouTube ↗</a></section>\n'
      : "";

  const source = tech.source && tech.source.url
    ? '<a href="' + esc(tech.source.url) + '" target="_blank" rel="noopener">' + esc(tech.source.title || tech.source.channel || "YouTube") + " ↗</a>"
    : "";

  /* Placing the technique names its neighbours: the other techniques in the
     same family at the same belt, or the rest of the family when this belt
     has no others yet. */
  const siblings = TECHNIQUES.filter(
    (t) => t.category === tech.category && t.id !== tech.id && t.grade_id === tech.grade_id
  );
  const peers = (siblings.length
    ? siblings
    : TECHNIQUES.filter((t) => t.category === tech.category && t.id !== tech.id)
  ).slice(0, 6);
  const peerLabel = siblings.length ? "familyOthers" : "familyOthersAll";
  const peersHtml = peers.length
    ? '<div class="family-others">' +
      '<p class="family-others-label"><span class="es-only">' + esc(UI.es[peerLabel]) +
      '</span><span class="en-only">' + esc(UI.en[peerLabel]) + "</span></p>" +
      "<ul>" +
      peers.map((t) => '<li><a href="' + sibling(slugOf(t)) + '">' + esc(t.japanese) + "</a></li>").join("") +
      "</ul></div>"
    : "";

  return (
    "<!doctype html>\n" +
    '<html lang="' + loc + '">\n' +
    "<head>\n" +
    '<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(pageTitle) + "</title>\n" +
    '<link rel="icon" type="image/png" sizes="64x64" href="' + base + 'favicon.png">\n' +
    '<link rel="icon" type="image/png" sizes="512x512" href="' + base + 'icon-512.png">\n' +
    '<link rel="apple-touch-icon" sizes="180x180" href="' + base + 'apple-touch-icon.png">\n' +
    '<meta name="description" content="' + esc(desc) + '">\n' +
    '<link rel="canonical" href="' + esc(canonical) + '">\n' +
    hreflang(BASE + "t/" + slug + "/", BASE + "t/" + slug + "/en/") +
    jsonLd({
      "@context": "https://schema.org",
      "@type": "LearningResource",
      name: titleName,
      description: desc,
      inLanguage: loc,
      url: canonical,
      about: { "@type": "Thing", name: cat.name },
      isPartOf: { "@type": "WebSite", name: UI[loc].brand, url: BASE },
    }) +
    '<meta property="og:type" content="article">\n' +
    '<meta property="og:site_name" content="' + esc(UI[loc].brand) + '">\n' +
    '<meta property="og:title" content="' + esc(titleName) + '">\n' +
    '<meta property="og:description" content="' + esc(desc) + '">\n' +
    '<meta property="og:url" content="' + esc(canonical) + '">\n' +
    '<meta property="og:image" content="' + esc(ogImage) + '">\n' +
    '<meta property="og:image:width" content="' + OG_WIDTH + '">\n' +
    '<meta property="og:image:height" content="' + OG_HEIGHT + '">\n' +
    '<meta property="og:image:alt" content="' + esc(desc) + '">\n' +
    '<meta property="og:locale" content="' + (isEn ? "en_GB" : "es_ES") + '">\n' +
    '<meta property="og:locale:alternate" content="' + (isEn ? "es_ES" : "en_GB") + '">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<meta name="twitter:image" content="' + esc(ogImage) + '">\n' +
    '<meta name="theme-color" content="#0c0f11">\n' +
    "<style>\n" + pageCss(cat.color) + "</style>\n" +
    "</head>\n" +
    '<body style="--cat:' + esc(cat.color) + '">\n' +
    '<header class="bar">' +
    '<a class="mark" href="' + base + '" aria-label="' + esc(fill(UI[loc].homeLabel, { brand: UI[loc].brand })) + '">' +
    '<img class="mark-logo" src="' + base + 'apple-touch-icon.png" alt="">' +
    '<span class="mark-text">' +
    '<span class="mark-art">Jiu-Jitsu</span>' +
    '<span class="mark-name">' + esc(tech.japanese) + "</span>" +
    "</span>" +
    "</a>" +
    '<span class="bar-right">' +
    '<a class="applink" href="' + base + '" target="_blank" rel="noopener"><img class="applink-icon" src="' + base + 'favicon.png" alt="" width="18" height="18"><span class="es-only">' + esc(UI.es.appLink) + '</span><span class="en-only">' + esc(UI.en.appLink) + "</span> ↗</a>" +
    '<a class="lang" id="lang" href="' + esc(alt) + '" aria-label="' + esc(UI[loc].langOther) + '"><b>ES</b><span>/</span>EN</a>' +
    "</span>" +
    "</header>\n" +

    "<main>\n" +
    '<section class="hero">' +
    '<p class="kicker"><span class="es-only">' + esc(gradeKickerEs) + '</span><span class="en-only">' + esc(gradeKickerEn) + "</span></p>" +
    '<div style="display:flex;align-items:center;gap:14px;flex-wrap:wrap">' +
    "<h1 style=\"margin:0\">" + esc(tech.japanese) + "</h1>" +
    '<button type="button" class="say" data-say="' + esc(tech.japanese) + '" aria-label="' + esc(UI[loc].speak) + '">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11 5 6.5 9H3v6h3.5L11 19z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>' +
    "</button></div>" +
    '<p class="trans"><i class="es-only">' + esc(clueEs) + '</i><i class="en-only">' + esc(clueEn) + "</i></p>" +
    '<p class="meta"><span class="badge"><i class="es-only">' + esc(gradeLabel(tech, "es")) + '</i><i class="en-only">' + esc(gradeLabel(tech, "en")) + "</i></span>" +
    '<span class="badge ghost">' + esc(cat.name) + "</span></p>" +
    "</section>\n" +

    /* What the family itself means — the last word of the name names it, so it
       is the one word the breakdown cannot explain on its own. */
    '<section class="card family">' +
    '<p class="family-eyebrow"><span class="es-only">' + esc(UI.es.familyEyebrow) + '</span><span class="en-only">' + esc(UI.en.familyEyebrow) + "</span></p>" +
    '<div class="family-head">' +
    '<span class="family-kanji" aria-hidden="true">' + esc(cat.kanji || "") + "</span>" +
    "<div>" +
    "<h2>" + esc(cat.name) + "</h2>" +
    '<p class="family-meaning"><i class="es-only">' + esc(cat.meaning_es || cat.meaning || "") + '</i><i class="en-only">' + esc(cat.meaning || "") + "</i></p>" +
    "</div>" +
    "</div>" +
    '<p class="family-lead"><i class="es-only">' +
    fill(UI.es.familyIs, { name: esc(tech.japanese), family: esc(cat.name) }) +
    '</i><i class="en-only">' +
    fill(UI.en.familyIs, { name: esc(tech.japanese), family: esc(cat.name) }) +
    "</i></p>" +
    '<p class="family-desc"><i class="es-only">' + esc(cat.description_es || cat.description || "") + '</i><i class="en-only">' + esc(cat.description || "") + "</i></p>" +
    peersHtml +
    "</section>\n" +

    (isForm
      ? sequenceCard
      : '<section class="card quiz" id="quiz">' +
        '<h2><span class="es-only">' + esc(UI.es.guessTitle) + '</span><span class="en-only">' + esc(UI.en.guessTitle) + "</span></h2>" +
        '<p class="hint"><span class="es-only">' + esc(UI.es.guessHint) + '</span><span class="en-only">' + esc(UI.en.guessHint) + "</span></p>" +
        '<div class="opts">' + optionHtml + "</div>" +
        '<p class="verdict" id="verdict" aria-live="polite"></p>' +
        "</section>\n") +

    '<section class="card" id="words">' +
    '<h2><span class="es-only">' + esc(UI.es.words) + '</span><span class="en-only">' + esc(UI.en.words) + "</span></h2>" +
    '<p class="literal"><span class="es-only"><b>' + esc(UI.es.literal) + ":</b> " + esc(field(tech, "literal", "es")) + '</span>' +
    '<span class="en-only"><b>' + esc(UI.en.literal) + ":</b> " + esc(field(tech, "literal", "en")) + "</span></p>" +
    '<ul class="atoms">' + atomRows + "</ul>" +
    "</section>\n" +

    '<section class="card">' +
    '<h2><span class="es-only">' + esc(UI.es.howTitle) + '</span><span class="en-only">' + esc(UI.en.howTitle) + "</span></h2>" +
    '<p class="cue"><i class="es-only">' + esc(field(tech, "cue", "es")) + '</i><i class="en-only">' + esc(field(tech, "cue", "en")) + "</i></p>" +
    pointsHtml +
    (phaseHtml ? '<div class="shape"><span class="shape-label"><i class="es-only">' + esc(UI.es.shape) + '</i><i class="en-only">' + esc(UI.en.shape) + "</i></span><ol>" + phaseHtml + "</ol></div>" : "") +
    "</section>\n" +

    mistakesCard +
    videoSection +
    '<section class="band" style="--cat:' + esc(cat.color) + '">' +
    '<h2><span class="es-only">' + esc(fill(UI.es.openApp, { n: DATA.techniques.length })) + '</span><span class="en-only">' + esc(fill(UI.en.openApp, { n: DATA.techniques.length })) + "</span></h2>" +
    '<p class="band-sub"><span class="es-only">' + esc(fill(UI.es.openAppSub, { n: DATA.techniques.length })) + '</span><span class="en-only">' + esc(fill(UI.en.openAppSub, { n: DATA.techniques.length })) + "</span></p>" +
    /* New tab, so the shared page stays put behind the app: closing the app
       returns the reader exactly where they were. */
    '<a class="cta" href="' + esc(appDeep + "&lang=" + loc + appHash) + '" data-app="' + esc(appDeep) + '" data-app-hash="' + esc(appHash) + '" target="_blank" rel="noopener"><span class="es-only">' + esc(UI.es.openCta) + '</span><span class="en-only">' + esc(UI.en.openCta) + "</span> ↗</a>" +
    '<div class="share">' +
    '<span class="share-label"><span class="es-only">' + esc(UI.es.share) + '</span><span class="en-only">' + esc(UI.en.share) + "</span></span>" +
    '<button type="button" class="sbtn wa" id="wa"><span class="es-only">' + esc(UI.es.whatsapp) + '</span><span class="en-only">' + esc(UI.en.whatsapp) + "</span></button>" +
    '<button type="button" class="sbtn" id="share"><span class="es-only">' + esc(UI.es.share) + '</span><span class="en-only">' + esc(UI.en.share) + "</span></button>" +
    '<button type="button" class="sbtn" id="copy"><span class="es-only">' + esc(UI.es.copy) + '</span><span class="en-only">' + esc(UI.en.copy) + "</span></button>" +
    "</div>" +
    "</section>\n" +
    "</main>\n" +

    '<footer class="foot">' +
    /* The hub of the language being read: the way back into the atlas. */
    '<p class="foot-hub"><a href="' + techHub + '"><span class="es-only">' + esc(UI.es.hubTech) + '</span><span class="en-only">' + esc(UI.en.hubTech) + "</span> →</a></p>" +
    '<p class="foot-brand"><a href="' + base + '" target="_blank" rel="noopener"><span class="es-only">' + esc(UI.es.brand) + '</span><span class="en-only">' + esc(UI.en.brand) + "</span> ↗</a></p>" +
    (source ? '<p><span class="es-only">' + esc(UI.es.source) + '</span><span class="en-only">' + esc(UI.en.source) + "</span>: " + source + "</p>" : "") +
    '<p><span class="es-only">' + esc(UI.es.private) + '</span><span class="en-only">' + esc(UI.en.private) + "</span></p>" +
    "</footer>\n" +

    '<script src="' + esc(base + "t/atlas-map.js") + '"></script>\n' +
    "<script>\n" +
    clientJs(tech.japanese, {
      quiz: !isForm,
      audioBase: base + "audio/",
      alt: alt,
      recap: {
        base: base,
        loc: loc,
        selfSlug: slug,
        kicker: UI[loc].recapKicker,
        cta: UI[loc].recapCta,
        note: UI[loc].recapNote,
        count: UI[loc].recapCount,
        prev: UI[loc].recapPrev,
        next: UI[loc].recapNext,
        pos: UI[loc].recapPos,
        nav: UI[loc].recapNav,
      },
    }) +
    "</script>\n" +
    "</body>\n</html>\n"
  );
}

/* ------------------------------------------------------------- hub render */

function renderHub(list, lang) {
  const isEn = lang === "en";
  const loc = isEn ? "en" : "es";
  /* A hub lives at t/index.html (es) or t/en/index.html (en): one directory
     deeper, so every path back to the site root gains a level. */
  const base = isEn ? "../../" : "../";
  const canonical = BASE + "t/" + (isEn ? "en/" : "");
  /* The other-language hub, a sibling directory away. */
  const alt = isEn ? "../" : "en/";
  const gradeOrder = {};
  (DATA.grades || []).forEach((grade) => {
    gradeOrder[grade.id] = grade.order || 0;
  });
  const grades = {};
  for (const t of list) {
    const id = t.grade_id || "other";
    (grades[id] = grades[id] || []).push(t);
  }
  const gradeName = (id) => {
    const grade = (DATA.grades || []).find((entry) => entry.id === id);
    if (!grade) return id;
    const dict = I18N[loc] || {};
    return dict["grade." + grade.id] || grade.label + " · " + grade.belt;
  };
  const sections = Object.keys(grades)
    .sort((a, b) => (gradeOrder[a] || 99) - (gradeOrder[b] || 99))
    .map((gradeId) => {
      const items = grades[gradeId]
        .slice()
        .sort((a, b) => (a.order || 0) - (b.order || 0))
        .map((t) => {
          const form = t.kind === "form";
          /* From t/en/ a technique is one level up, then into its en/ twin. */
          const href = (isEn ? "../" : "./") + slugOf(t) + "/" + (isEn ? "en/" : "");
          return '<li><a href="' + esc(href) + '"><b>' + esc(t.japanese) + (form ? " · Kata" : "") +
            '</b> <span>' + esc(stripTags(field(t, "translation", loc) || "")) + "</span></a></li>";
        })
        .join("");
      return '<section class="hub-sec"><h2><span class="hub-dot" style="background:#1c1c1c"></span>' +
        esc(gradeName(gradeId)) + ' <span class="hub-n">' + grades[gradeId].length + "</span></h2><ul>" + items + "</ul></section>";
    })
    .join("");

  return (
    "<!doctype html>\n<html lang=\"" + loc + "\">\n<head>\n<meta charset=\"utf-8\">\n" +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(UI[loc].brand) + " · " + esc(UI[loc].share) + "</title>\n" +
    '<link rel="icon" type="image/png" sizes="64x64" href="' + base + 'favicon.png">\n' +
    '<link rel="icon" type="image/png" sizes="512x512" href="' + base + 'icon-512.png">\n' +
    '<link rel="apple-touch-icon" sizes="180x180" href="' + base + 'apple-touch-icon.png">\n' +
    '<meta name="description" content="' + esc(UI[loc].hubTechDesc) + '">\n' +
    '<link rel="canonical" href="' + esc(canonical) + '">\n' +
    hreflang(BASE + "t/", BASE + "t/en/") +
    jsonLd({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: UI[loc].brand + " · " + UI[loc].share,
      description: UI[loc].hubTechDesc,
      inLanguage: loc,
      url: canonical,
      isPartOf: { "@type": "WebSite", name: UI[loc].brand, url: BASE },
    }) +
    '<meta property="og:type" content="website">\n' +
    '<meta property="og:site_name" content="' + esc(UI[loc].brand) + '">\n' +
    '<meta property="og:title" content="' + esc(UI[loc].brand) + " · " + esc(UI[loc].share) + '">\n' +
    '<meta property="og:description" content="' + esc(UI[loc].hubTechDesc) + '">\n' +
    '<meta property="og:url" content="' + esc(canonical) + '">\n' +
    '<meta property="og:image" content="' + esc(BASE + "icon-512.png") + '">\n' +
    '<meta property="og:image:width" content="512">\n' +
    '<meta property="og:image:height" content="512">\n' +
    '<meta property="og:image:alt" content="' + esc(UI[loc].hubTechDesc) + '">\n' +
    '<meta property="og:locale" content="' + (isEn ? "en_GB" : "es_ES") + '">\n' +
    '<meta property="og:locale:alternate" content="' + (isEn ? "es_ES" : "en_GB") + '">\n' +
    "<style>\n" + hubCss() + "</style>\n</head>\n<body>\n" +
    '<header class="bar">' +
    '<a class="mark" href="' + base + '"><img class="mark-logo" src="' + base + 'apple-touch-icon.png" alt="">' + esc(UI[loc].brand) + "</a>" +
    '<a class="lang" href="' + alt + '" aria-label="' + esc(UI[loc].langOther) + '"><b>' + (isEn ? "EN" : "ES") +
    "</b><span>/</span>" + (isEn ? "ES" : "EN") + "</a></header>\n" +
    "<main>\n<h1>" + esc(UI[loc].techniques) + " — " + list.length + "</h1>\n" +
    sections +
    "</main>\n" +
    '<footer class="foot"><p><a href="' + base + '">← ' + esc(UI[loc].brand) + "</a></p></footer>\n" +
    "</body>\n</html>\n"
  );
}

/* -------------------------------------------------------- word page render */

function renderWordPage(entry, slug, lang) {
  const isEn = lang === "en";
  const loc = isEn ? "en" : "es";
  const base = isEn ? "../../../" : "../../";
  const prefix = base + "w/";
  /* Each language's hub, not one shared bilingual one: the reader who switched
     to English must not land on a page with no English twin. */
  const wordHub = prefix + (isEn ? "en/" : "");
  const techHub = base + "t/" + (isEn ? "en/" : "");
  /* The sibling of this page in the other language: what the toggle goes to. */
  const alt = prefix + slug + "/" + (isEn ? "" : "en/");
  const siblingWord = (other) => prefix + wordSlug(other) + "/" + (isEn ? "en/" : "");
  const siblingTech = (tech) => base + "t/" + slugOf(tech) + "/" + (isEn ? "en/" : "");
  const color = wordColor(entry);
  const canonical = BASE + "w/" + slug + "/" + (isEn ? "en/" : "");
  const ogImage = canonical + "og." + IMAGE_EXT;
  const appDeep = base + "?from=share";
  const appHash = "#word/" + slug;
  const english = entry.meaning || "";
  const spanish = entry.meaning_es || entry.meaning || "";
  const noteEs = entry.note_es || entry.note || "";
  const noteEn = entry.note || "";
  const meaning = isEn ? english : spanish;
  const kana = kanaFor(entry.term);
  const group = entry.group || "name-parts";
  const groupLabel = UI[loc].wordGroups[group] || "";
  /* The gloss already ends in a full stop more often than not: drop it before
     gluing a sentence to it, or the preview reads "Grande..". */
  const meaningClean = trimStop(meaning);
  const term = String(entry.term || "");
  const pageTitle = term + " — " + meaningClean + " · " + UI[loc].brand;
  const desc = fill(UI[loc].wordDesc, { term: term, meaning: meaningClean, group: groupLabel }).slice(0, 300);
  const allUsed = WORD_TECH[slug] || [];
  const used = allUsed.slice(0, 12);
  const more = allUsed.length - used.length;
  const usedHtml = used.length
    ? '<div class="family-others"><ul>' +
      used.map((t) => '<li><a href="' + siblingTech(t) + '">' + esc(t.japanese) + "</a></li>").join("") +
      (more > 0
        ? '<li class="more"><a href="' + techHub + '">' + esc(fill(UI[loc].readMore, { n: more })) + "</a></li>"
        : "") +
      "</ul></div>"
    : '<p class="family-desc">' + esc(UI[loc].wordUsedInNone) + "</p>";
  const sameGroup = GLOSSARY.filter((e) => e.group === group && wordSlug(e) !== slug).slice(0, 10);
  const groupHtml = sameGroup.length
    ? '<div class="family-others"><ul>' +
      sameGroup.map((e) => '<li><a href="' + siblingWord(e) + '">' + esc(e.term) + "</a></li>").join("") +
      "</ul></div>"
    : "";

  return (
    "<!doctype html>\n" +
    '<html lang="' + loc + '">\n' +
    "<head>\n" +
    '<meta charset="utf-8">\n' +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(pageTitle) + "</title>\n" +
    '<link rel="icon" type="image/png" sizes="64x64" href="' + base + 'favicon.png">\n' +
    '<link rel="icon" type="image/png" sizes="512x512" href="' + base + 'icon-512.png">\n' +
    '<link rel="apple-touch-icon" sizes="180x180" href="' + base + 'apple-touch-icon.png">\n' +
    '<meta name="description" content="' + esc(desc) + '">\n' +
    '<link rel="canonical" href="' + esc(canonical) + '">\n' +
    hreflang(BASE + "w/" + slug + "/", BASE + "w/" + slug + "/en/") +
    jsonLd({
      "@context": "https://schema.org",
      "@type": "DefinedTerm",
      name: term,
      description: desc,
      inLanguage: loc,
      url: canonical,
      inDefinedTermSet: {
        "@type": "DefinedTermSet",
        name: UI[loc].brand + " · " + UI[loc].glossary,
        url: BASE + "w/" + (isEn ? "en/" : ""),
      },
    }) +
    '<meta property="og:type" content="article">\n' +
    '<meta property="og:site_name" content="' + esc(UI[loc].brand) + '">\n' +
    '<meta property="og:title" content="' + esc(term) + " — " + esc(meaningClean) + '">\n' +
    '<meta property="og:description" content="' + esc(desc) + '">\n' +
    '<meta property="og:url" content="' + esc(canonical) + '">\n' +
    '<meta property="og:image" content="' + esc(ogImage) + '">\n' +
    '<meta property="og:image:width" content="' + OG_WIDTH + '">\n' +
    '<meta property="og:image:height" content="' + OG_HEIGHT + '">\n' +
    '<meta property="og:image:alt" content="' + esc(desc) + '">\n' +
    '<meta property="og:locale" content="' + (isEn ? "en_GB" : "es_ES") + '">\n' +
    '<meta property="og:locale:alternate" content="' + (isEn ? "es_ES" : "en_GB") + '">\n' +
    '<meta name="twitter:card" content="summary_large_image">\n' +
    '<meta name="twitter:image" content="' + esc(ogImage) + '">\n' +
    '<meta name="theme-color" content="#0c0f11">\n' +
    "<style>\n" + pageCss(color) + wordCss() + "</style>\n" +
    "</head>\n" +
    '<body style="--cat:' + esc(color) + '">\n' +
    '<header class="bar">' +
    '<a class="mark" href="' + base + '" aria-label="' + esc(fill(UI[loc].homeLabel, { brand: UI[loc].brand })) + '">' +
    '<img class="mark-logo" src="' + base + 'apple-touch-icon.png" alt="">' +
    '<span class="mark-text">' +
    '<span class="mark-art">Jiu-Jitsu</span>' +
    '<span class="mark-name">' + esc(entry.term) + "</span>" +
    "</span>" +
    "</a>" +
    '<span class="bar-right">' +
    '<a class="applink" href="' + base + '" target="_blank" rel="noopener"><img class="applink-icon" src="' + base + 'favicon.png" alt="" width="18" height="18"><span class="es-only">' + esc(UI.es.appLink) + '</span><span class="en-only">' + esc(UI.en.appLink) + "</span> ↗</a>" +
    '<a class="lang" id="lang" href="' + esc(alt) + '" aria-label="' + esc(UI[loc].langOther) + '"><b>ES</b><span>/</span>EN</a>' +
    "</span>" +
    "</header>\n" +

    "<main>\n" +
    '<section class="hero">' +
    '<p class="kicker"><span class="es-only">' + esc(UI.es.wordKicker) + '</span><span class="en-only">' + esc(UI.en.wordKicker) + "</span></p>" +
    '<p class="word-reading" aria-hidden="true">' + esc(entry.reading || "") + "</p>" +
    '<div class="word-title"><h1>' + esc(entry.term) + "</h1>" +
    '<button type="button" class="say" data-say="' + esc(entry.term) + '" aria-label="' + esc(UI[loc].speak) + '">' +
    '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M11 5 6.5 9H3v6h3.5L11 19z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg></button>' +
    "</div>" +
    (kana ? '<p class="word-kana">' + esc(kana) + "</p>" : "") +
    '<p class="trans"><i class="es-only">' + esc(spanish) + '</i><i class="en-only">' + esc(english) + "</i></p>" +
    '<p class="meta"><span class="badge ghost">' + esc(groupLabel) + "</span></p>" +
    "</section>\n" +

    '<section class="card">' +
    '<h2><span class="es-only">' + esc(UI.es.wordDetail) + '</span><span class="en-only">' + esc(UI.en.wordDetail) + "</span></h2>" +
    '<p class="family-desc"><i class="es-only">' + esc(noteEs) + '</i><i class="en-only">' + esc(noteEn) + "</i></p>" +
    "</section>\n" +

    '<section class="card">' +
    "<h2><span class=\"es-only\">" + esc(UI.es.wordUsedIn) + '</span><span class="en-only">' + esc(UI.en.wordUsedIn) + "</span></h2>" +
    usedHtml +
    "</section>\n" +

    (groupHtml ? '<section class="card">' +
      "<h2><span class=\"es-only\">" + esc(UI.es.wordSameGroup) + '</span><span class="en-only">' + esc(UI.en.wordSameGroup) + "</span></h2>" +
      groupHtml +
      '<p class="word-all"><a href="' + wordHub + '">' +
      '<span class="es-only">' + esc(UI.es.allWords) + '</span><span class="en-only">' + esc(UI.en.allWords) + "</span> →</a></p>" +
      "</section>\n" : "") +

    '<section class="band" style="--cat:' + esc(color) + '">' +
    '<h2><span class="es-only">' + esc(UI.es.brand) + '</span><span class="en-only">' + esc(UI.en.brand) + "</span></h2>" +
    '<p class="band-sub"><span class="es-only">' + esc(UI.es.wordAppSub) + '</span><span class="en-only">' + esc(UI.en.wordAppSub) + "</span></p>" +
    '<a class="cta" href="' + esc(appDeep + "&lang=" + loc + appHash) + '" data-app="' + esc(appDeep) + '" data-app-hash="' + esc(appHash) + '" target="_blank" rel="noopener"><span class="es-only">' + esc(UI.es.openWord) + '</span><span class="en-only">' + esc(UI.en.openWord) + "</span> ↗</a>" +
    '<div class="share">' +
    '<span class="share-label"><span class="es-only">' + esc(UI.es.share) + '</span><span class="en-only">' + esc(UI.en.share) + "</span></span>" +
    '<button type="button" class="sbtn wa" id="wa"><span class="es-only">' + esc(UI.es.whatsapp) + '</span><span class="en-only">' + esc(UI.en.whatsapp) + "</span></button>" +
    '<button type="button" class="sbtn" id="share"><span class="es-only">' + esc(UI.es.share) + '</span><span class="en-only">' + esc(UI.en.share) + "</span></button>" +
    '<button type="button" class="sbtn" id="copy"><span class="es-only">' + esc(UI.es.copy) + '</span><span class="en-only">' + esc(UI.en.copy) + "</span></button>" +
    "</div>" +
    "</section>\n" +
    "</main>\n" +

    '<footer class="foot">' +
    '<p class="foot-brand"><a href="' + base + '" target="_blank" rel="noopener"><span class="es-only">' + esc(UI.es.brand) + '</span><span class="en-only">' + esc(UI.en.brand) + "</span> ↗</a></p>" +
    "</footer>\n" +

    "<script>\n" + clientJs(entry.term, { audioBase: base + "audio/", alt: alt }) + "</script>\n" +
    "</body>\n</html>\n"
  );
}

function wordCss() {
  return (
    ".word-reading{font-size:64px;line-height:1;font-weight:800;color:var(--cat);margin:0 0 14px}\n" +
    ".word-title{display:flex;align-items:center;gap:14px;flex-wrap:wrap}\n" +
    ".word-title h1{margin:0}\n" +
    ".word-kana{font-size:16px;color:var(--muted);margin:6px 0 0;letter-spacing:.08em}\n" +
    ".word-all{margin:14px 0 0;font-size:14px}\n" +
    ".word-all a{color:var(--accent);text-decoration:none;font-weight:600}\n"
  );
}

function renderWordOg(entry, lang) {
  const isEn = lang === "en";
  const loc = isEn ? "en" : "es";
  const color = wordColor(entry);
  const groupLabel = UI[loc].wordGroups[entry.group] || "";
  const kana = kanaFor(entry.term);
  const used = (WORD_TECH[wordSlug(entry)] || []).length;
  const meaning = (isEn ? entry.meaning : entry.meaning_es) || entry.meaning || "";
  return (
    "<!doctype html><meta charset=\"utf-8\"><style>\n" +
    "*{margin:0;box-sizing:border-box}\n" +
    "html,body{width:" + OG_WIDTH + "px;height:" + OG_HEIGHT + "px;overflow:hidden}\n" +
    "body{background:#0c0f11;color:#f2efe8;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Helvetica,Arial,sans-serif;" +
    "position:relative;display:flex;flex-direction:column;padding:64px 72px}\n" +
    ".wash{position:absolute;inset:0;background:radial-gradient(120% 140% at 12% 0%, " + esc(color) + "55, transparent 58%)}\n" +
    ".kanji{position:absolute;right:40px;bottom:-40px;font-size:420px;line-height:1;color:#ffffff;opacity:.05;font-weight:700}\n" +
    ".top{display:flex;align-items:center;gap:16px;z-index:1}\n" +
    ".dot-l{width:14px;height:14px;border-radius:50%;background:" + esc(color) + "}\n" +
    ".kicker{font-size:20px;letter-spacing:.32em;text-transform:uppercase;color:#b0aaa0}\n" +
    ".mid{margin-top:auto;margin-bottom:auto;z-index:1}\n" +
    "h1{font-size:130px;line-height:1.02;font-weight:800;letter-spacing:-.02em}\n" +
    ".kana{font-size:34px;color:#8a847a;margin-top:10px;letter-spacing:.1em}\n" +
    ".tr{font-size:40px;color:" + esc(color) + ";font-weight:600;margin-top:18px}\n" +
    ".bot{display:flex;justify-content:space-between;align-items:center;z-index:1;color:#8a847a;font-size:24px;letter-spacing:.06em}\n" +
    "</style>\n" +
    '<div class="wash"></div><div class="kanji">' + esc(entry.reading || "") + "</div>" +
    '<div class="top"><span class="dot-l"></span><span class="kicker">' + esc(UI[loc].brand) + " · " + esc(groupLabel) + "</span></div>" +
    '<div class="mid"><h1>' + esc(entry.term) + '</h1>' +
    (kana ? '<div class="kana">' + esc(kana) + "</div>" : "") +
    '<div class="tr">' + esc(meaning) + "</div></div>" +
    '<div class="bot"><span>' + esc(fill(UI[loc].wordCount, { n: used })) + '</span><span>' + esc(UI[loc].brand) + "</span></div>"
  );
}

function renderWordHub(list, lang) {
  const isEn = lang === "en";
  const loc = isEn ? "en" : "es";
  const base = isEn ? "../../" : "../";
  const canonical = BASE + "w/" + (isEn ? "en/" : "");
  const alt = isEn ? "../" : "en/";
  const groups = {};
  for (const entry of list) {
    const id = entry.group || "name-parts";
    (groups[id] = groups[id] || []).push(entry);
  }
  const order = ["basics", "categories", "name-parts"];
  const sections = order
    .filter((id) => groups[id])
    .map((id) => {
      const items = groups[id]
        .map((e) => '<li><a href="' + (isEn ? "../" : "./") + wordSlug(e) + "/" + (isEn ? "en/" : "") + '"><b>' +
          esc(e.term) + "</b> <span>" + esc(stripTags(field(e, "meaning", loc) || "")) + "</span></a></li>")
        .join("");
      return '<section class="hub-sec"><h2><span class="hub-dot" style="background:' + esc(GROUP_COLOR[id] || "#a41b12") + '"></span>' +
        esc(UI[loc].wordGroups[id] || id) + "</h2><ul>" + items + "</ul></section>";
    })
    .join("");

  return (
    "<!doctype html>\n<html lang=\"" + loc + "\">\n<head>\n<meta charset=\"utf-8\">\n" +
    '<meta name="viewport" content="width=device-width, initial-scale=1">\n' +
    "<title>" + esc(UI[loc].brand) + " · " + esc(UI[loc].glossary) + "</title>\n" +
    '<link rel="icon" type="image/png" sizes="64x64" href="' + base + 'favicon.png">\n' +
    '<link rel="icon" type="image/png" sizes="512x512" href="' + base + 'icon-512.png">\n' +
    '<link rel="apple-touch-icon" sizes="180x180" href="' + base + 'apple-touch-icon.png">\n' +
    '<meta name="description" content="' + esc(UI[loc].hubWordDesc) + '">\n' +
    '<link rel="canonical" href="' + esc(canonical) + '">\n' +
    hreflang(BASE + "w/", BASE + "w/en/") +
    jsonLd({
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: UI[loc].brand + " · " + UI[loc].glossary,
      description: UI[loc].hubWordDesc,
      inLanguage: loc,
      url: canonical,
      isPartOf: { "@type": "WebSite", name: UI[loc].brand, url: BASE },
    }) +
    '<meta property="og:type" content="website">\n' +
    '<meta property="og:site_name" content="' + esc(UI[loc].brand) + '">\n' +
    '<meta property="og:title" content="' + esc(UI[loc].brand) + " · " + esc(UI[loc].glossary) + '">\n' +
    '<meta property="og:description" content="' + esc(UI[loc].hubWordDesc) + '">\n' +
    '<meta property="og:url" content="' + esc(canonical) + '">\n' +
    '<meta property="og:image" content="' + esc(BASE + "icon-512.png") + '">\n' +
    '<meta property="og:image:width" content="512">\n' +
    '<meta property="og:image:height" content="512">\n' +
    '<meta property="og:image:alt" content="' + esc(UI[loc].hubWordDesc) + '">\n' +
    '<meta property="og:locale" content="' + (isEn ? "en_GB" : "es_ES") + '">\n' +
    '<meta property="og:locale:alternate" content="' + (isEn ? "es_ES" : "en_GB") + '">\n' +
    "<style>\n" + hubCss() + "</style>\n</head>\n<body>\n" +
    '<header class="bar">' +
    '<a class="mark" href="' + base + '"><img class="mark-logo" src="' + base + 'apple-touch-icon.png" alt="">' + esc(UI[loc].brand) + "</a>" +
    '<a class="lang" href="' + alt + '" aria-label="' + esc(UI[loc].langOther) + '"><b>' + (isEn ? "EN" : "ES") +
    "</b><span>/</span>" + (isEn ? "ES" : "EN") + "</a></header>\n" +
    "<main>\n<h1>" + esc(UI[loc].glossary) + " — " + list.length + "</h1>\n" +
    sections +
    "</main>\n" +
    '<footer class="foot"><p><a href="' + base + '">← ' + esc(UI[loc].brand) + "</a></p></footer>\n" +
    "</body>\n</html>\n"
  );
}

/* ---------------------------------------------------------- crawl files */

/* robots.txt and sitemap.xml at the site root. The sitemap lists every
   generated page in both languages so a crawler discovers the whole tree
   without having to run the app, and carries the same hreflang alternates
   as each page head. */
function writeCrawlFiles() {
  const pairs = [
    { es: BASE + "t/", en: BASE + "t/en/" },
    { es: BASE + "w/", en: BASE + "w/en/" },
  ];
  for (const tech of TECHNIQUES) {
    const slug = slugOf(tech);
    pairs.push({ es: BASE + "t/" + slug + "/", en: BASE + "t/" + slug + "/en/" });
  }
  for (const entry of GLOSSARY) {
    const slug = wordSlug(entry);
    pairs.push({ es: BASE + "w/" + slug + "/", en: BASE + "w/" + slug + "/en/" });
  }

  const urlNode = (loc, pair) => {
    let out = "  <url>\n    <loc>" + esc(loc) + "</loc>\n";
    if (pair) {
      out +=
        '    <xhtml:link rel="alternate" hreflang="es" href="' + esc(pair.es) + '"/>\n' +
        '    <xhtml:link rel="alternate" hreflang="en" href="' + esc(pair.en) + '"/>\n' +
        '    <xhtml:link rel="alternate" hreflang="x-default" href="' + esc(pair.es) + '"/>\n';
    }
    return out + "  </url>\n";
  };

  let urls = "";
  urls += urlNode(BASE, null);
  urls += urlNode(BASE + "guide.html", null);
  for (const pair of pairs) {
    urls += urlNode(pair.es, pair);
    urls += urlNode(pair.en, pair);
  }

  const sitemap =
    '<?xml version="1.0" encoding="UTF-8"?>\n' +
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n' +
    urls +
    "</urlset>\n";
  fs.writeFileSync(path.join(ROOT, "sitemap.xml"), sitemap);

  const robots =
    "User-agent: *\nAllow: /\n\nSitemap: " + BASE + "sitemap.xml\n";
  fs.writeFileSync(path.join(ROOT, "robots.txt"), robots);
}

/* ------------------------------------------------------ OG card (Chrome) */

function renderOg(tech, lang) {
  const isEn = lang === "en";
  const loc = isEn ? "en" : "es";
  const isForm = tech.kind === "form";
  const cat = CATEGORY[tech.category] || { name: "", color: "#a41b12", kanji: "" };
  const parts = atoms(tech, isEn ? "en" : "es");
  const grade = (DATA.grades || []).find((entry) => entry.id === tech.grade_id);
  const stripes = grade && grade.stripes
    ? '<span class="stripes">' + Array.from({ length: grade.stripes }, () => "<i></i>").join("") + "</span>"
    : "";
  const chips = isForm
    ? '<span class="chip"><b>' + esc((tech.sequence || []).length + " " + (isEn ? "steps" : "pasos")) + "</b> " +
      esc(tech.examChoiceGroup ? (isEn ? "one of two at the exam" : "una de dos en el examen") : (isEn ? "complete" : "completa")) + "</span>"
    : parts
        .map((a) => '<span class="chip"><b>' + esc(a.word) + "</b> " + esc(a.meaning) + "</span>")
        .join('<span class="dot">·</span>');
  const trans = field(tech, "translation", loc);
  const kicker = isForm
    ? fill(UI[loc].formKicker, { grade: gradeLabel(tech, loc) })
    : UI[loc].brand + " · " + cat.name;
  return (
    "<!doctype html><meta charset=\"utf-8\"><style>\n" +
    "*{margin:0;box-sizing:border-box}\n" +
    "html,body{width:" + OG_WIDTH + "px;height:" + OG_HEIGHT + "px;overflow:hidden}\n" +
    "body{background:#0c0f11;color:#f2efe8;font-family:-apple-system,BlinkMacSystemFont,'Helvetica Neue',Helvetica,Arial,sans-serif;" +
    "position:relative;display:flex;flex-direction:column;padding:64px 72px}\n" +
    ".wash{position:absolute;inset:0;background:radial-gradient(120% 140% at 12% 0%, " + esc(cat.color) + "55, transparent 58%)}\n" +
    ".kanji{position:absolute;right:40px;bottom:-40px;font-size:420px;line-height:1;color:#ffffff;opacity:.05;font-weight:700}\n" +
    ".top{display:flex;align-items:center;gap:16px;z-index:1}\n" +
    ".dot-l{width:14px;height:14px;border-radius:50%;background:" + esc(cat.color) + "}\n" +
    ".kicker{font-size:20px;letter-spacing:.32em;text-transform:uppercase;color:#b0aaa0}\n" +
    ".mid{margin-top:auto;margin-bottom:auto;z-index:1}\n" +
    "h1{font-size:110px;line-height:1.02;font-weight:800;letter-spacing:-.02em}\n" +
    ".tr{font-size:40px;color:" + esc(cat.color) + ";font-weight:600;margin-top:18px}\n" +
    ".chips{display:flex;flex-wrap:wrap;align-items:baseline;gap:14px;margin-top:34px;font-size:30px;color:#d8d3c9}\n" +
    ".chip b{color:#fff;font-weight:800}\n" +
    ".dot{color:#6e6e6e}\n" +
    ".bot{display:flex;justify-content:space-between;align-items:center;z-index:1;color:#8a847a;font-size:24px;letter-spacing:.06em}\n" +
    ".bot b{color:#f2efe8}\n" +
    ".stripes{display:inline-flex;gap:5px;margin-left:14px;vertical-align:middle}\n" +
    ".stripes i{display:block;width:8px;height:26px;border-radius:2px;background:#f2efe8;opacity:.9}\n" +
    "</style>\n" +
    '<div class="wash"></div><div class="kanji">' + esc(cat.kanji || "") + "</div>" +
    '<div class="top"><span class="dot-l"></span><span class="kicker">' + esc(kicker) + "</span></div>" +
    '<div class="mid"><h1>' + esc(tech.japanese) + '</h1><div class="tr">' + esc(trans) + '</div><div class="chips">' + chips + "</div></div>" +
    '<div class="bot"><span>' + esc(gradeLabel(tech, loc)) + stripes + "</span><span>" + esc(fill(UI[loc].openAppSub, { n: DATA.techniques.length })) + "</span></div>"
  );
}

function toJpeg(src, dst) {
  try {
    execFileSync(SIPS, ["-s", "format", "jpeg", "-s", "formatOptions", "82", src, "--out", dst], { stdio: "ignore" });
  } catch (_) {
    /* LAST RESORT: keep the PNG bytes under the requested name is invalid, so
       fail loudly rather than write a broken card. */
    fail("could not convert share card to JPEG (" + path.basename(dst) + ")");
  }
}

function screenshot(chrome, profile, htmlPath, pngPath) {  try {
    execFileSync(
      chrome,
      [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--no-first-run",
        "--no-default-browser-check",
        "--force-device-scale-factor=1",
        "--user-data-dir=" + profile,
        "--window-size=" + OG_WIDTH + "," + OG_HEIGHT,
        "--screenshot=" + pngPath,
        "file://" + htmlPath,
      ],
      { stdio: "ignore" }
    );
  } catch (err) {
    fail("Chrome failed to render " + path.basename(path.dirname(pngPath)) + ": " + err.message);
  }
}

function findChrome() {
  if (ARGS.chrome && fs.existsSync(ARGS.chrome)) return ARGS.chrome;
  const candidates = [
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Chromium.app/Contents/MacOS/Chromium",
    "/Applications/Google Chrome Canary.app/Contents/MacOS/Google Chrome Canary",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/chromium-browser",
  ];
  return candidates.find((c) => { try { return fs.existsSync(c); } catch (_) { return false; } }) || null;
}

/* --------------------------------------------------------------- css ---- */

function pageCss(accent) {
  return (
    ":root{color-scheme:light;--bg:#f5f5f4;--bg2:#fdfdfc;--panel:#fff;--panel2:#f0f0ee;" +
    "--text:#1a1a1a;--soft:#3c3c3c;--muted:#5d5d5d;--line:rgba(0,0,0,.1);--accent:" + accent + ";" +
    "--ink:#1a1a1a;--ink-ink:#fff;--shadow:0 16px 40px rgba(28,26,23,.1);--radius:18px;" +
    "--sans:-apple-system,BlinkMacSystemFont,'Segoe UI',Inter,Roboto,Helvetica,Arial,sans-serif}\n" +
    ":root[data-theme='dark']{color-scheme:dark;--bg:#0a0b0c;--bg2:#101214;--panel:#15181a;--panel2:#1d2023;" +
    "--text:#f2efe8;--soft:#d8d3c9;--muted:#b0aaa0;--line:rgba(255,255,255,.1);--ink:#f2af40;--ink-ink:#241705;--shadow:0 22px 60px rgba(0,0,0,.5)}\n" +
    "*{box-sizing:border-box}\n" +
    "html{-webkit-text-size-adjust:100%}\n" +
    "body{margin:0;background:var(--bg);color:var(--text);font-family:var(--sans);line-height:1.5;" +
    "background-image:radial-gradient(120% 120% at 10% -10%, color-mix(in srgb, var(--cat) 12%, transparent), transparent 60%)}\n" +
    "html[lang='es'] .en-only,html[lang='en'] .es-only{display:none!important}\n" +
    "a{color:inherit}\n" +
    ".bar{position:sticky;top:0;z-index:5;display:flex;align-items:center;justify-content:space-between;" +
    "gap:12px;padding:12px 18px;background:color-mix(in srgb, var(--bg) 82%, transparent);backdrop-filter:saturate(1.4) blur(10px);border-bottom:1px solid var(--line)}\n" +
    ".mark{display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:var(--soft);min-width:0}\n" +
    ".mark-logo{flex:none;width:30px;height:30px;border-radius:9px;display:block}\n" +
    ".mark-text{display:flex;flex-direction:column;line-height:1.15;min-width:0}\n" +
    ".mark-art{font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}\n" +
    ".mark-name{font-size:15px;font-weight:700;color:var(--text);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}\n" +
    ".bar-right{display:inline-flex;align-items:center;gap:8px;flex:none}\n" +
    ".applink{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:600;text-decoration:none;color:var(--text);background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:6px 13px 6px 8px;white-space:nowrap}\n" +
    ".applink-icon{width:18px;height:18px;border-radius:5px;display:block}\n" +
    ".applink:hover{border-color:var(--line-strong)}\n" +
    ".lang{border:1px solid var(--line);background:var(--panel);color:var(--muted);border-radius:999px;padding:7px 12px;font:inherit;font-size:13px;cursor:pointer;display:inline-flex;gap:3px;text-decoration:none}\n" +
    ".lang b{color:var(--text)}\n" +
    "main{max-width:720px;margin:0 auto;padding:18px 18px 64px}\n" +
    ".hero{padding:26px 4px 20px}\n" +
    ".kicker{text-transform:uppercase;letter-spacing:.22em;font-size:12px;color:var(--muted);margin:0 0 12px}\n" +
    "h1{font-size:clamp(40px,11vw,72px);line-height:1.02;letter-spacing:-.02em;margin:0;font-weight:800}\n" +
    ".trans{font-size:clamp(19px,4.6vw,26px);color:var(--accent);font-weight:600;margin:12px 0 18px}\n" +
    ".meta{display:flex;flex-wrap:wrap;gap:8px;margin:0}\n" +
    ".badge{font-size:13px;font-weight:600;padding:6px 12px;border-radius:999px;background:color-mix(in srgb,var(--cat) 16%,transparent);border:1px solid color-mix(in srgb,var(--cat) 34%,transparent)}\n" +
    ".badge.ghost{background:transparent;border-color:var(--line);color:var(--muted);font-weight:500}\n" +
    ".card{background:var(--panel);border:1px solid var(--line);border-radius:var(--radius);box-shadow:var(--shadow);padding:22px;margin:14px 0}\n" +
    ".card h2,.band h2{font-size:17px;letter-spacing:.01em;margin:0 0 6px}\n" +
    ".family-head{display:flex;align-items:center;gap:14px}\n" +
    ".family-kanji{flex:none;font-size:34px;line-height:1;font-weight:800;color:var(--cat);width:1.5em;text-align:center}\n" +
    ".family-head h2{margin:0;font-size:18px}\n" +
    ".family-meaning{color:var(--accent);font-weight:600;font-size:14px;margin:2px 0 0}\n" +
    ".family-desc{color:var(--soft);font-size:14.5px;margin:12px 0 0}\n" +
    ".family-eyebrow{margin:0 0 10px;font-size:10.5px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:var(--muted)}\n" +
    ".family-lead{margin:14px 0 0;font-size:15px;color:var(--text)}\n" +
    ".family-lead b{color:var(--accent)}\n" +
    ".family-others{margin:16px 0 0;padding-top:14px;border-top:1px solid var(--line)}\n" +
    ".family-others-label{margin:0 0 8px;font-size:11px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:var(--muted)}\n" +
    ".family-others ul{display:flex;flex-wrap:wrap;gap:8px;margin:0;padding:0;list-style:none}\n" +
    ".family-others a{display:inline-block;padding:5px 11px;border-radius:999px;background:var(--panel2);border:1px solid var(--line);font-size:13.5px;text-decoration:none;color:var(--text)}\n" +
    ".family-others a:hover{border-color:color-mix(in srgb,var(--accent) 45%,transparent);color:var(--accent)}\n" +
    ".hint{color:var(--muted);font-size:14px;margin:0 0 14px}\n" +
    ".opts{display:grid;gap:10px}\n" +
    ".opt{display:flex;flex-direction:column;gap:2px;text-align:left;cursor:pointer;font:inherit;color:inherit;" +
    "background:var(--panel2);border:1.5px solid var(--line);border-radius:14px;padding:13px 15px;transition:transform .12s ease,border-color .12s ease}\n" +
    ".opt:hover{transform:translateY(-1px)}\n" +
    ".opt-name{font-weight:700;font-size:16px}\n" +
    ".opt-mean{color:var(--muted);font-size:14px;font-style:italic}\n" +
    ".opt.wrong{border-color:#b23a2e;opacity:.7}\n" +
    ".opt[disabled]{cursor:default}\n" +
    ".opt.picked-good{background:color-mix(in srgb,var(--accent) 14%,transparent)}\n" +
    ".verdict{margin:12px 0 0;font-weight:700;min-height:1.1em}\n" +
    ".literal{font-size:14px;color:var(--muted);margin:0 0 14px}\n" +
    ".literal b{color:var(--text)}\n" +
    ".atoms{list-style:none;margin:0;padding:0;display:grid;gap:8px}\n" +
    ".atom{display:flex;align-items:center;gap:12px;background:var(--panel2);border-radius:14px;padding:10px 12px}\n" +
    ".say{flex:none;width:40px;height:40px;border-radius:50%;border:1px solid var(--line);background:var(--panel);color:var(--accent);cursor:pointer;display:grid;place-items:center}\n" +
    ".say svg{width:20px;height:20px;fill:none;stroke:currentColor;stroke-width:1.9;stroke-linecap:round;stroke-linejoin:round}\n" +
    ".atom-text{display:flex;flex-direction:column;gap:1px;min-width:0}\n" +
    ".atom-word{font-weight:800;font-size:18px;display:flex;align-items:baseline;gap:8px;text-decoration:none;color:inherit}\n" +
    "a.atom-word{border-bottom:1px solid color-mix(in srgb,var(--accent) 30%,transparent)}\n" +
    "a.atom-word:hover{border-bottom-color:var(--accent)}\n" +
    ".atom-kanji{font-size:18px;color:var(--muted);font-weight:500}\n" +
    ".atom-kana{font-size:13px;color:var(--muted);font-weight:400}\n" +
    ".atom-meaning{color:var(--soft);font-size:14px}\n" +
    ".also{display:flex;flex-wrap:wrap;align-items:baseline;gap:8px;margin-top:5px;font-size:12.5px}\n" +
    ".also-label{color:var(--muted)}\n" +
    ".also a{color:var(--accent);text-decoration:none;border-bottom:1px solid color-mix(in srgb,var(--accent) 32%,transparent)}\n" +
    ".cue{font-size:16px;color:var(--soft);margin:6px 0 12px}\n" +
    ".video{position:relative;width:100%;aspect-ratio:16/9;margin-top:10px;border-radius:14px;overflow:hidden;background:#000}\n" +
    ".video iframe{position:absolute;inset:0;width:100%;height:100%;border:0}\n" +
    ".points{margin:0;padding-left:20px;color:var(--soft);font-size:14.5px;display:grid;gap:6px}\n" +
    ".shape{margin-top:16px;padding-top:14px;border-top:1px dashed var(--line)}\n" +
    ".shape-label{font-size:12px;text-transform:uppercase;letter-spacing:.18em;color:var(--muted)}\n" +
    ".shape ol{list-style:none;display:flex;flex-wrap:wrap;gap:8px;margin:10px 0 0;padding:0;counter-reset:s}\n" +
    ".shape li{counter-increment:s;font-size:13px;background:var(--panel2);border:1px solid var(--line);border-radius:999px;padding:6px 12px 6px 10px;display:inline-flex;align-items:center;gap:7px;color:var(--soft)}\n" +
    ".shape li::before{content:counter(s);display:grid;place-items:center;width:18px;height:18px;border-radius:50%;background:var(--cat);color:#fff;font-size:11px;font-weight:700}\n" +
    ".form-seq{list-style:none;margin:8px 0 12px;padding:0;display:grid;gap:8px}\n" +
    ".form-seq li{display:flex;gap:10px;align-items:flex-start;background:var(--panel2);border:1px solid var(--line);border-radius:12px;padding:10px 12px;font-size:14.5px}\n" +
    ".seq-n{flex:none;display:grid;place-items:center;width:24px;height:24px;border-radius:50%;background:var(--accent);color:#fff;font-size:12px;font-weight:700}\n" +
    ".seq-note{display:block;color:var(--muted);font-size:13px;margin-top:2px}\n" +
    ".band{margin-top:18px;padding:26px 22px;border-radius:var(--radius);color:#fff;background:linear-gradient(150deg,var(--cat),#000);background:linear-gradient(150deg,color-mix(in srgb,var(--cat) 92%,#000),color-mix(in srgb,var(--cat) 62%,#000));box-shadow:var(--shadow)}\n" +
    ".band h2{color:#fff}\n" +
    ".band-sub{color:rgba(255,255,255,.82);font-size:14px;margin:0 0 16px}\n" +
    ".cta{display:inline-block;background:#fff;color:#111;font-weight:700;text-decoration:none;padding:13px 20px;border-radius:999px}\n" +
    ".share{display:flex;flex-wrap:wrap;align-items:center;gap:8px;margin-top:18px}\n" +
    ".share-label{font-size:12px;text-transform:uppercase;letter-spacing:.16em;color:rgba(255,255,255,.7);margin-right:2px}\n" +
    ".sbtn{font:inherit;font-size:14px;font-weight:600;cursor:pointer;border-radius:999px;padding:9px 15px;border:1px solid rgba(255,255,255,.34);background:rgba(255,255,255,.1);color:#fff}\n" +
    ".sbtn.wa{background:#25d366;border-color:#25d366;color:#04220f}\n" +
    ".foot{max-width:720px;margin:0 auto;padding:0 18px 60px;color:var(--muted);font-size:13px}\n" +
    ".foot a{color:var(--accent)}\n" +
    ".foot-hub{margin:0 0 8px;font-size:14px;font-weight:600}\n" +
    ".foot-brand{margin:0 0 8px;font-weight:700;font-size:14px}\n" +
    ".foot-brand a{color:var(--text);text-decoration:none;border-bottom:1px solid var(--line-strong)}\n" +
    ".recap{margin:6px 0 16px;padding:22px;border:1px solid color-mix(in srgb, var(--accent) 36%, var(--line));border-radius:var(--radius);background:linear-gradient(155deg, color-mix(in srgb, var(--accent) 11%, var(--panel)), var(--panel) 72%);box-shadow:var(--shadow)}\n" +
    ".recap-kicker{margin:0 0 8px;color:var(--accent);font-size:11px;font-weight:700;letter-spacing:.18em;text-transform:uppercase}\n" +
    ".recap-title{margin:0;font-size:clamp(25px,6vw,34px);line-height:1.08;letter-spacing:-.02em;font-weight:800;overflow-wrap:anywhere}\n" +
    ".recap-meta{margin:7px 0 0;color:var(--muted);font-size:14px}\n" +
    ".recap-list{list-style:none;display:grid;gap:6px;margin:16px 0 0;padding:0}\n" +
    ".recap-list a{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:11px 13px;border:1px solid var(--line);border-radius:12px;background:var(--panel2);color:var(--text);font-size:15px;font-weight:650;text-decoration:none;overflow-wrap:anywhere}\n" +
    ".recap-list a::after{content:'↗';flex:none;color:var(--muted);font-weight:500}\n" +
    ".recap-list a:hover{border-color:color-mix(in srgb, var(--accent) 46%, transparent)}\n" +
    ".recap-list a.is-current{border-color:color-mix(in srgb, var(--accent) 55%, transparent);background:color-mix(in srgb, var(--accent) 13%, var(--panel2))}\n" +
    ".recap-list.is-rail{display:flex;gap:8px;margin:14px -22px 0;padding:2px 22px 6px;overflow-x:auto;scroll-snap-type:x proximity;scrollbar-width:none;-webkit-overflow-scrolling:touch}\n" +
    ".recap-list.is-rail::-webkit-scrollbar{display:none}\n" +
    ".recap-list.is-rail li{flex:0 0 auto;min-width:0;scroll-snap-align:center}\n" +
    ".recap-list.is-rail a{justify-content:flex-start;gap:8px;min-width:120px;max-width:210px;min-height:48px;padding:9px 12px;font-size:14px;font-weight:650;text-align:left}\n" +
    ".recap-list.is-rail a::after{display:none}\n" +
    ".recap-num{display:grid;flex:0 0 24px;place-items:center;width:24px;height:24px;border:1px solid var(--line);border-radius:50%;background:var(--panel);color:var(--accent);font-size:11px;font-weight:700;font-variant-numeric:tabular-nums}\n" +
    ".recap-list.is-rail a.is-current .recap-num{background:var(--accent);border-color:var(--accent);color:#fff}\n" +
    ".recap-name{display:block;line-height:1.25;overflow-wrap:anywhere}\n" +
    ".recap-memo{margin:12px 0 0;color:var(--soft);font-size:14px;line-height:1.45;white-space:pre-line}\n" +
    ".recap-actions{display:flex;flex-wrap:wrap;align-items:center;gap:10px;margin-top:16px}\n" +
    ".recap-cta{display:inline-block;padding:12px 19px;border-radius:999px;background:var(--text);color:var(--bg);font-size:15px;font-weight:700;text-decoration:none}\n" +
    ".recap-note{margin:12px 0 0;color:var(--muted);font-size:13px;line-height:1.4}\n" +
    ".recap-pager{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;gap:12px;margin:18px 0 4px;padding:12px 16px;border:1px solid var(--line);border-radius:var(--radius);background:var(--panel);box-shadow:var(--shadow-soft)}\n" +
    ".recap-step{display:grid;gap:2px;min-width:0;color:var(--text);text-decoration:none}\n" +
    ".recap-step span{color:var(--accent);font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase}\n" +
    ".recap-step b{font-size:15px;font-weight:700;overflow-wrap:anywhere}\n" +
    ".recap-step.next{text-align:right}\n" +
    ".recap-step:hover b{color:var(--accent)}\n" +
    ".recap-pos{color:var(--muted);font-size:12px;white-space:nowrap;font-variant-numeric:tabular-nums}\n" +
    ".recap-pager-add{grid-column:1/-1;width:100%;padding-top:10px;border-top:1px solid var(--line);color:var(--accent);font-size:13px;font-weight:700;text-align:center;text-decoration:none}\n" +
    ".recap-pager-add:hover{text-decoration:underline}\n" +
    "@media (min-width:720px){.recap-list.is-rail{flex-wrap:wrap;overflow:visible;margin:14px 0 0;padding:0}.recap-list.is-rail li{flex:1 1 190px}.recap-list.is-rail a{max-width:none}}\n" +
    "@media (max-width:600px){.bar{padding:10px 12px;gap:8px}.mark-art{display:none}.mark-name{font-size:14px}.mark-logo{width:26px;height:26px}.bar-right{gap:6px}.applink{padding:6px 10px 6px 7px;font-size:12px;gap:5px}.applink-icon{width:16px;height:16px}.lang{padding:6px 9px;font-size:12px}.recap{padding:18px}.recap-list.is-rail{margin-left:-18px;margin-right:-18px;padding-left:18px;padding-right:18px}.recap-pager{padding:12px;gap:8px}}\n" +
    "@media (prefers-reduced-motion:reduce){.opt{transition:none}}"
  );
}

function hubCss() {
  return (
    ":root{color-scheme:light dark}*{box-sizing:border-box}\n" +
    "body{margin:0;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Helvetica,Arial,sans-serif;background:#f5f5f4;color:#1a1a1a;line-height:1.5}\n" +
    "@media (prefers-color-scheme:dark){body{background:#0a0b0c;color:#f2efe8}}\n" +
    ".bar{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 18px;border-bottom:1px solid rgba(128,128,128,.25);font-weight:700}\n" +
    ".lang{display:inline-flex;gap:3px;text-decoration:none;color:#5d5d5d;border:1px solid rgba(128,128,128,.35);border-radius:999px;padding:5px 12px;font-size:13px;font-weight:600}\n" +
    ".lang b{color:#1a1a1a}\n" +
    "@media (prefers-color-scheme:dark){.lang b{color:#f2efe8}}\n" +
    ".mark{display:inline-flex;align-items:center;gap:10px;text-decoration:none;color:inherit}\n" +
    ".mark-dot{width:12px;height:12px;border-radius:50%;background:#a41b12}\n" +
    ".mark-logo{width:24px;height:24px;border-radius:7px;display:block}\n" +
    "main{max-width:820px;margin:0 auto;padding:20px 18px 60px}\n" +
    "h1{font-size:22px}\n" +
    ".hub-sec{margin:22px 0}\n" +
    ".hub-sec h2{font-size:15px;display:flex;align-items:center;gap:9px;color:#5d5d5d}\n" +
    ".hub-dot{width:11px;height:11px;border-radius:50%;display:inline-block}\n" +
    ".hub-n{font-size:12px;color:#8a847a;font-weight:500}\n" +
    ".hub-sec ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:4px}\n" +
    ".hub-sec a{display:flex;justify-content:space-between;gap:10px;text-decoration:none;padding:9px 12px;border-radius:10px;background:rgba(128,128,128,.09);font-size:14px}\n" +
    ".hub-sec a span{color:#8a847a;font-size:12.5px;text-align:right}\n" +
    ".foot{max-width:820px;margin:0 auto;padding:0 18px 60px;color:#8a847a;font-size:13px}\n" +
    ".foot a{color:inherit}"
  );
}

/* ----------------------------------------------------------- client js -- */

function clientJs(title, options) {
  /* No template literals in the output, so nothing needs escaping here. */
  const opts = options || {};
  const head = [
    "(function(){",
    "  var root=document.documentElement;",
    /* The same page in the other language. Switching language navigates to it
       rather than only repainting: a reader who shares or copies after
       switching must send the URL of the language they are reading. */
    "  var alt=" + JSON.stringify(String(opts.alt || "")) + ";",
    /* A recap link carries the class in ?r=. Language switches keep it. */
    "  var rcode=null;",
    "  try{ rcode=new URLSearchParams(location.search).get('r'); }catch(e){}",
    "  if(rcode && !/^[A-Za-z0-9_-]+$/.test(rcode)) rcode=null;",
    "  var keep=rcode?'?r='+rcode:'';",
    "  function current(){ return root.lang==='en'?'en':'es'; }",
    "  var want=null;",
    "  try{ want=new URLSearchParams(location.search).get('lang'); }catch(e){}",
    "  if((want==='en'||want==='es')&&want!==current()&&alt){ location.replace(alt+keep+location.hash); return; }",
    "  var lang=document.getElementById('lang');",
    "  function paintLang(){",
    "    var es=current()!=='en';",
    "    lang.innerHTML='<b>'+(es?'ES':'EN')+'</b><span>/</span>'+(es?'EN':'ES');",
    "    lang.setAttribute('aria-label', es?'Cambiar idioma':'Change language');",
    "  }",
    "  function paintApp(){",
    "    var a=document.querySelector('[data-app]');",
    "    if(a) a.href=a.getAttribute('data-app')+'&lang='+current()+a.getAttribute('data-app-hash');",
    "  }",
    "  lang.addEventListener('click',function(ev){",
    "    if(alt){ if(ev&&ev.preventDefault) ev.preventDefault(); location.href=alt+keep+location.hash; return; }",
    "    root.lang=root.lang==='en'?'es':'en'; paintLang(); paintApp();",
    "  });",
    "  paintLang(); paintApp();",
    "  if(window.matchMedia){",
    "    var dark=window.matchMedia('(prefers-color-scheme: dark)');",
    "    function theme(){ root.setAttribute('data-theme', dark.matches?'dark':'light'); }",
    "    theme(); dark.addEventListener&&dark.addEventListener('change',theme);",
    "  }",
  ];
  /* Only the technique pages carry the guess-the-meaning quiz. */
  const quiz = opts.quiz
    ? [
        "  var quiz=document.getElementById('quiz');",
        "  if(quiz) quiz.addEventListener('click',function(ev){",
        "    var btn=ev.target.closest('.opt'); if(!btn) return;",
        "    var good=btn.getAttribute('data-correct')==='1';",
        "    var o=quiz.querySelectorAll('.opt');",
        "    for(var i=0;i<o.length;i++){ o[i].disabled=true; o[i].classList.remove('picked-good'); }",
        "    if(good){ btn.classList.add('picked-good'); } else { btn.classList.add('wrong'); quiz.querySelector('.opt.correct').classList.add('picked-good'); }",
        "    var v=document.getElementById('verdict');",
        "    var es=document.documentElement.lang!=='en';",
        "    v.textContent=(good?(es?'¡Eso es! Ahora las palabras:':'That is it! Now the words:'):(es?'Casi. Aquí está el desglose:':'Almost. Here is the breakdown:'));",
        "    var words=document.getElementById('words'); if(words&&words.scrollIntoView) words.scrollIntoView({behavior:'smooth',block:'start'});",
        "  });",
      ]
    : [];
  const recap = opts.recap ? recapJs(opts.recap) : [];
  const tail = [
    /* The committed clip in the language being read (English voice in the
       English page, Spanish phonetics in the Spanish one); the live synth is
       only the fallback when the clip is missing or blocked. */
    "  var audioBase=" + JSON.stringify(opts.audioBase || "") + ";",
    "  function audioSlug(t){return String(t||'').split('/')[0].trim().toLowerCase().normalize('NFD').replace(/[\\u0300-\\u036f]/g,'').replace(/[^a-z0-9]+/g,'-').replace(/^-+|-+$/g,'');}",
    "  var speakingClip=null;",
    "  function synthFallback(text){",
    "    try{",
    "      if(!('speechSynthesis' in window)) return;",
    "      var u=new SpeechSynthesisUtterance(text); u.lang='ja-JP'; u.rate=0.9;",
    "      var voices=speechSynthesis.getVoices()||[];",
    "      for(var i=0;i<voices.length;i++){ if(/^ja/i.test(voices[i].lang)){ u.voice=voices[i]; break; } }",
    "      speechSynthesis.cancel(); speechSynthesis.speak(u);",
    "    }catch(e){}",
    "  }",
    "  function speak(text){",
    "    var slug=audioSlug(text);",
    "    if(!audioBase||!slug){ synthFallback(text); return; }",
    "    var lang=document.documentElement.lang==='en'?'en':'es';",
    "    if(speakingClip){ try{speakingClip.pause();}catch(e){} speakingClip=null; }",
    "    var clip=new Audio(audioBase+lang+'/'+slug+'.mp3');",
    "    clip.playbackRate=(lang==='es'?1.08:1);",
    "    if('preservesPitch' in clip) clip.preservesPitch=true;",
    "    speakingClip=clip;",
    "    clip.onended=function(){ if(speakingClip===clip) speakingClip=null; };",
    "    clip.onerror=function(){ if(speakingClip===clip) speakingClip=null; synthFallback(text); };",
    "    var started=clip.play();",
    "    if(started&&started.catch) started.catch(function(){ synthFallback(text); });",
    "  }",
    "  var says=document.querySelectorAll('.say');",
    "  for(var s=0;s<says.length;s++){ says[s].addEventListener('click',function(){ speak(this.getAttribute('data-say')); }); }",
    "  var url=location.href.split('#')[0];",
    "  var title=" + JSON.stringify(String(title || "")) + ";",
    "  var wa=document.getElementById('wa');",
    "  wa&&wa.addEventListener('click',function(){ window.open('https://wa.me/?text='+encodeURIComponent(title+' — '+url),'_blank'); });",
    "  var copy=document.getElementById('copy');",
    "  copy&&copy.addEventListener('click',function(){",
    "    var done=function(){ var o=copy.innerHTML; copy.textContent=(document.documentElement.lang==='en'?'Copied':'Copiado'); setTimeout(function(){copy.innerHTML=o;},1500); };",
    "    if(navigator.clipboard&&navigator.clipboard.writeText){ navigator.clipboard.writeText(url).then(done,done); }",
    "    else{ var t=document.createElement('textarea'); t.value=url; document.body.appendChild(t); t.select(); try{document.execCommand('copy');}catch(e){} document.body.removeChild(t); done(); }",
    "  });",
    "  var share=document.getElementById('share');",
    "  share&&share.addEventListener('click',function(){",
    "    if(navigator.share){ navigator.share({title:title,url:url}).catch(function(){}); }",
    "    else{ var c=document.getElementById('copy'); c&&c.click(); }",
    "  });",
    "})();",
  ];
  return head.concat(quiz, recap, tail).join("\n");
}

/* Draw the class recap above the host technique when the URL carries ?r=.
   The code carries short technique codes; atlas-map.js turns them into names
   and slugs, so this script needs no data.js and every text goes in through
   textContent. Older long-form links still decode. */
function recapJs(opts) {
  return [
    "  (function(){",
    "    if(!rcode || rcode.charAt(0)!=='u') return;",
    "    var data=null;",
    "    try{",
    "      var body=rcode.slice(1).replace(/-/g,'+').replace(/_/g,'/');",
    "      while(body.length%4) body+='=';",
    "      var bin=atob(body);",
    "      var bytes=new Uint8Array(bin.length);",
    "      for(var i=0;i<bin.length;i++) bytes[i]=bin.charCodeAt(i);",
    "      var text;",
    "      if(typeof TextDecoder==='function'){ text=new TextDecoder().decode(bytes); }",
    "      else { var enc=''; for(var j=0;j<bytes.length;j++) enc+='%'+('00'+bytes[j].toString(16)).slice(-2); text=decodeURIComponent(enc); }",
    "      data=JSON.parse(text);",
    "    }catch(e){ return; }",
    "    if(!data) return;",
    "    var items=[];",
    "    var atlasMap=window.ATLAS_SHARE_MAP||{};",
    /* Current payload: short technique codes; atlas-map.js holds slug + name. */
    "    if(Array.isArray(data.c)){",
    "      for(var kc=0;kc<data.c.length && items.length<30;kc++){",
    "        var entry=atlasMap[String(data.c[kc]||'')];",
    "        if(!entry) continue;",
    "        var slugc=String(entry[0]||'');",
    "        var nmc=String(entry[1]||'').trim().slice(0,90);",
    "        if(!nmc || !/^[a-z0-9-]+$/.test(slugc)) continue;",
    "        items.push({name:nmc,slug:slugc});",
    "      }",
    "    } else if(Array.isArray(data.techIds) && Array.isArray(data.names)){",
    "      for(var k=0;k<data.techIds.length && items.length<30;k++){",
    "        var id=String(data.techIds[k]||'');",
    "        var dot=id.indexOf('.');",
    "        var slug=dot>=0?id.slice(dot+1):id;",
    "        var nm=String(data.names[k]||'').trim().slice(0,90);",
    "        if(!nm || !/^[a-z0-9-]+$/.test(slug)) continue;",
    "        items.push({name:nm,slug:slug});",
    "      }",
    "    } else if(Array.isArray(data.items)){",
    "      for(var k2=0;k2<data.items.length && items.length<30;k2++){",
    "        var it=data.items[k2]||{};",
    "        var slug2=Array.isArray(it)?String(it[0]||''):String(it.slug||'');",
    "        var nm2=(Array.isArray(it)?String(it[1]||''):String(it.name||'')).trim().slice(0,90);",
    "        if(!nm2 || !/^[a-z0-9-]+$/.test(slug2)) continue;",
    "        items.push({name:nm2,slug:slug2});",
    "      }",
    "    }",
    "    if(!items.length) return;",
    "    var selfSlug=" + JSON.stringify(String(opts.selfSlug || "")) + ";",
    "    var currentIndex=-1;",
    "    for(var c=0;c<items.length;c++){ if(items[c].slug===selfSlug){ currentIndex=c; break; } }",
    "    var date=/^\\d{4}-\\d{2}-\\d{2}$/.test(String(data.date||''))?String(data.date):'';",
    "    var title=String(data.title||'').trim().slice(0,80);",
    "    var teacher=String(data.teacher||'').trim().slice(0,60);",
    "    var memo=String(data.note||'').trim().slice(0,240);",
    "    var base=" + JSON.stringify(String(opts.base || "")) + ";",
    "    var loc=" + JSON.stringify(String(opts.loc || "es")) + ";",
    "    function fmtDate(iso){",
    "      var d=new Date(iso+'T12:00:00');",
    "      if(isNaN(d.getTime())) return iso;",
    "      try{ return new Intl.DateTimeFormat(loc==='en'?'en-GB':'es-ES',{weekday:'short',day:'numeric',month:'short'}).format(d); }catch(e){ return iso; }",
    "    }",
    "    function countText(n){ return " + JSON.stringify(String(opts.count || "{n}")) + ".replace('{n}',String(n)); }",
    "    var main=document.querySelector('main');",
    "    if(!main) return;",
    "    var sec=document.createElement('section');",
    "    sec.className='recap';",
    "    sec.setAttribute('aria-labelledby','recap-title');",
    "    var kicker=document.createElement('p');",
    "    kicker.className='recap-kicker';",
    "    kicker.textContent=" + JSON.stringify(String(opts.kicker || "")) + ";",
    "    sec.appendChild(kicker);",
    "    var h=document.createElement('h2');",
    "    h.className='recap-title';",
    "    h.id='recap-title';",
    "    h.textContent=title || (date ? fmtDate(date) : countText(items.length));",
    "    sec.appendChild(h);",
    "    var metaParts=[];",
    "    if(title && date) metaParts.push(fmtDate(date));",
    "    if(teacher) metaParts.push(teacher);",
    "    metaParts.push(countText(items.length));",
    "    var meta=document.createElement('p');",
    "    meta.className='recap-meta';",
    "    meta.textContent=metaParts.join(' · ');",
    "    sec.appendChild(meta);",
    "    var useRail=items.length>4;",
    "    var list=document.createElement('ol');",
    "    list.className='recap-list'+(useRail?' is-rail':'');",
    "    for(var m=0;m<items.length;m++){",
    "      var li=document.createElement('li');",
    "      var a=document.createElement('a');",
    "      a.href=base+'t/'+items[m].slug+'/'+(loc==='en'?'en/':'')+'?r='+encodeURIComponent(rcode);",
    "      if(m===currentIndex){ a.className='is-current'; a.setAttribute('aria-current','page'); }",
    "      if(useRail){",
    "        var num=document.createElement('span');",
    "        num.className='recap-num';",
    "        num.textContent=String(m+1);",
    "        a.appendChild(num);",
    "        var nm3=document.createElement('b');",
    "        nm3.className='recap-name';",
    "        nm3.textContent=items[m].name;",
    "        a.appendChild(nm3);",
    "      } else {",
    "        a.textContent=items[m].name;",
    "      }",
    "      li.appendChild(a);",
    "      list.appendChild(li);",
    "    }",
    "    sec.appendChild(list);",
    "    if(memo){ var memoP=document.createElement('p'); memoP.className='recap-memo'; memoP.textContent=memo; sec.appendChild(memoP); }",
    "    var actions=document.createElement('div');",
    "    actions.className='recap-actions';",
    "    var cta=document.createElement('a');",
    "    cta.className='recap-cta';",
    "    cta.href=base+'?from=recap&lang='+loc+'&l='+encodeURIComponent(rcode);",
    "    cta.textContent=" + JSON.stringify(String(opts.cta || "")) + ";",
    "    actions.appendChild(cta);",
    "    sec.appendChild(actions);",
    "    var noteP=document.createElement('p');",
    "    noteP.className='recap-note';",
    "    noteP.textContent=" + JSON.stringify(String(opts.note || "")) + ";",
    "    sec.appendChild(noteP);",
    "    main.insertBefore(sec,main.firstChild);",
    /* Keep the current chip in view in the horizontal rail without scrolling
       the page itself. */
    "    if(useRail){",
    "      var cur=list.querySelector('a.is-current');",
    "      if(cur && list.scrollWidth>list.clientWidth){",
    "        var rr=list.getBoundingClientRect();",
    "        var cr=cur.getBoundingClientRect();",
    "        list.scrollLeft += (cr.left-rr.left)-(rr.width-cr.width)/2;",
    "      }",
    "    }",
    /* The class travels with the session: previous/next and the list links all
       keep ?r= so the reader can move through the class and add it at any point. */
    "    if(items.length>1 && currentIndex>=0){",
    "      function stepLink(item,dir){",
    "        var link=document.createElement('a');",
    "        link.className='recap-step '+dir;",
    "        link.href=base+'t/'+item.slug+'/'+(loc==='en'?'en/':'')+'?r='+encodeURIComponent(rcode);",
    "        var label=document.createElement('span');",
    "        label.textContent=dir==='prev'?'← '+dirLabel('prev'):dirLabel('next')+' →';",
    "        var name=document.createElement('b');",
    "        name.textContent=item.name;",
    "        link.appendChild(label);",
    "        link.appendChild(name);",
    "        return link;",
    "      }",
    "      function dirLabel(dir){",
    "        return dir==='prev'?" + JSON.stringify(String(opts.prev || "")) + ":" + JSON.stringify(String(opts.next || "")) + ";",
    "      }",
    "      var pager=document.createElement('nav');",
    "      pager.className='recap-pager';",
    "      pager.setAttribute('aria-label'," + JSON.stringify(String(opts.nav || "")) + ");",
    "      if(currentIndex>0){ pager.appendChild(stepLink(items[currentIndex-1],'prev')); } else { pager.appendChild(document.createElement('span')); }",
    "      var pos=document.createElement('span');",
    "      pos.className='recap-pos';",
    "      pos.textContent=" + JSON.stringify(String(opts.pos || "{i}/{n}")) + ".replace('{i}',String(currentIndex+1)).replace('{n}',String(items.length));",
    "      pager.appendChild(pos);",
    "      if(currentIndex<items.length-1){ pager.appendChild(stepLink(items[currentIndex+1],'next')); } else { pager.appendChild(document.createElement('span')); }",
    "      var pagerAdd=document.createElement('a');",
    "      pagerAdd.className='recap-pager-add';",
    "      pagerAdd.href=base+'?from=recap&lang='+loc+'&l='+encodeURIComponent(rcode);",
    "      pagerAdd.textContent=" + JSON.stringify(String(opts.cta || "")) + ";",
    "      pager.appendChild(pagerAdd);",
    "      var band=main.querySelector('.band');",
    "      if(band){ main.insertBefore(pager,band); } else { main.appendChild(pager); }",
    "    }",
    "  })();",
  ];
}

/* --------------------------------------------------------------- helpers */

function field(obj, name, lang) {
  if (lang === "es" && obj[name + "_es"]) return obj[name + "_es"];
  return obj[name];
}

function pickArray(obj, name, lang) {
  if (lang === "es" && Array.isArray(obj[name + "_es"])) return obj[name + "_es"];
  return obj[name] || [];
}

/* A form step's field in one language, falling back to the shared field. */
function stepText(step, name, lang) {
  if (lang === "es") return String(step[name + "_es"] || step[name] || "");
  return String(step[name + "_en"] || step[name] || "");
}

/* "Grande." and "Major outer reap" are glosses, not sentences: drop the final
   stop before the builder glues its own sentence to them ("Grande.."). */
function trimStop(value) {
  return String(value == null ? "" : value).trim().replace(/[.!?\s]+$/, "");
}

/* UI strings carry {placeholders}; values are escaped before they land here. */
function fill(template, vars) {
  return String(template).replace(/\{(\w+)\}/g, (_, key) =>
    vars[key] == null ? "" : String(vars[key])
  );
}

function esc(value) {
  return String(value == null ? "" : value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function stripTags(value) {
  return String(value || "").replace(/<[^>]*>/g, "");
}

function withSlash(url) {
  return String(url).replace(/\/+$/, "") + "/";
}

function mtime(file) {
  try {
    return fs.statSync(file).mtimeMs;
  } catch (_) {
    return 0;
  }
}

function isNewerThan(file, times) {
  const t = mtime(file);
  if (!t) return false;
  return times.every((x) => t > x);
}

function loadI18n() {
  const src = fs.readFileSync(path.join(ROOT, "i18n.js"), "utf8");
  try {
    /* i18n.js uses bare keys (`en: {`), so run it with a window shim. */
    return Function("window", src + "\nreturn window.ATLAS_I18N;")({}) || { en: {}, es: {} };
  } catch (_) {
    return { en: {}, es: {} };
  }
}

/* "5th kyu · Yellow" / "5º kyu · Amarillo", straight from the interface
   strings, so the page cannot invent its own belt name. */
function gradeLabel(tech, lang) {
  const dict = I18N[lang] || {};
  if (tech.grade_id && dict["grade." + tech.grade_id]) return dict["grade." + tech.grade_id];
  return tech.belt || "";
}

/* Just the grade part of "5th dan · Black": the form kicker is "Kata · 5th dan",
   not "Kata · 5th dan · Black". */
function formGradeLabel(tech, lang) {
  return String(gradeLabel(tech, lang)).split(" · ")[0];
}

function loadData() {
  const src = fs.readFileSync(path.join(ROOT, "data.js"), "utf8");
  const start = src.indexOf("{");
  const end = src.lastIndexOf("}");
  if (start < 0 || end < 0) fail("data.js is not a JSON literal");
  return JSON.parse(src.slice(start, end + 1));
}

function appJsSource() {
  return fs.readFileSync(path.join(ROOT, "app.js"), "utf8");
}

/* Read a `const NAME = { ... };` object literal straight out of app.js, so the
   kana map and the Spanish phase names have one source. */
function extractObject(source, name) {
  const key = "const " + name + " = {";
  const at = source.indexOf(key);
  if (at < 0) return null;
  const open = source.indexOf("{", at);
  let depth = 0;
  for (let i = open; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === "{") depth += 1;
    else if (ch === "}") {
      depth -= 1;
      if (depth === 0) {
        const text = source.slice(open, i + 1);
        try {
          return Function("return (" + text + ")")();
        } catch (_) {
          return null;
        }
      }
    }
  }
  return null;
}

function parseArgs(argv) {
  const out = {};
  for (const raw of argv) {
    if (raw.slice(0, 2) !== "--") continue;
    const eq = raw.indexOf("=");
    if (eq < 0) out[raw.slice(2)] = true;
    else out[raw.slice(2, eq)] = raw.slice(eq + 1);
  }
  return out;
}

function fail(message) {
  process.stderr.write("build-share: " + message + "\n");
  process.exit(1);
}

/* fs.rmSync is Node 14.14+; the app's scripts run on older Node too. */
function rmrf(dir) {
  try {
    fs.rmdirSync(dir, { recursive: true });
  } catch (_) {
    /* nothing to clean up */
  }
}

main();
