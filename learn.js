/* Jiu-Jitsu Name Atlas — learning mode.
   The core (pack, scheduler, items, queue) is pure and testable in Node.
   The UI is only initialised when a document exists. */
(function (global) {
  "use strict";

  const DATA = global.ATLAS_DATA;
  const EXTRA = global.ATLAS_LEARN_DATA || {};
  const DAY = 86400000;
  const STORAGE_KEY = "jj_atlas_learn_v1";
  const SESSION_KEY = "jj_atlas_learn_session_v1";
  const SESSION_VERSION = 1;
  const MAX_CLASS_TECHS = 16;

  /* ---------------- small helpers ---------------- */

  function slug(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  function todayISO(date) {
    const d = date ? new Date(date) : new Date();
    const y = d.getFullYear();
    const m = String(d.getMonth() + 1).padStart(2, "0");
    const day = String(d.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + day;
  }

  function addDays(iso, days) {
    const d = new Date(iso + "T12:00:00");
    d.setDate(d.getDate() + days);
    return todayISO(d);
  }

  function daysBetween(a, b) {
    const da = new Date(a + "T12:00:00");
    const db = new Date(b + "T12:00:00");
    return Math.round((db - da) / DAY);
  }

  function clamp(value, min, max) {
    return Math.max(min, Math.min(max, value));
  }

  /* Typed answers are compared after stripping case, accents, spaces and
     punctuation, so "O-Soto Gari", "osotogari" and "O Soto gari" all match.
     One letter of slack absorbs the rendaku learners hear (harai/barai,
     koshi/goshi) without accepting a genuinely different word. */
  function normalizeAnswer(value) {
    return String(value == null ? "" : value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "");
  }

  /* A short, stable 5-char code per technique (FNV-1a → base36). Both the app
     and the share pages use the same function; build-share writes the lookup
     map the static page needs, so a 16-technique recap link stays tiny. */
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

  function levenshtein(a, b) {
    const m = a.length;
    const n = b.length;
    if (!m) return n;
    if (!n) return m;
    let prev = new Array(n + 1);
    let curr = new Array(n + 1);
    for (let j = 0; j <= n; j += 1) prev[j] = j;
    for (let i = 1; i <= m; i += 1) {
      curr[0] = i;
      for (let j = 1; j <= n; j += 1) {
        const cost = a[i - 1] === b[j - 1] ? 0 : 1;
        curr[j] = Math.min(prev[j] + 1, curr[j - 1] + 1, prev[j - 1] + cost);
      }
      const swap = prev;
      prev = curr;
      curr = swap;
    }
    return prev[n];
  }

  function matchTyped(target, value) {
    const a = normalizeAnswer(target);
    const b = normalizeAnswer(value);
    if (!a || !b) return { correct: false, close: false, target: target };
    if (a === b) return { correct: true, close: false, target: target };
    if (a.length >= 4 && b.length >= 4 && levenshtein(a, b) <= 1) {
      return { correct: true, close: true, target: target };
    }
    return { correct: false, close: false, target: target };
  }

  /* Same-slot siblings: how a word is confused with its neighbours. */
  function sameSlotPool(pack, sense, lang) {
    const slotOf = (s) => (pack.slots || {})[s.termId] || "other";
    const slot = slotOf(sense);
    const pool = pack.senses.filter((s) => s.id !== sense.id && s.word);
    const same = pool.filter((s) => slotOf(s) === slot);
    return same.length >= 3 ? same : pool;
  }

  function shuffle(items, rng) {
    const copy = items.slice();
    const random = rng || Math.random;
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(random() * (i + 1));
      const tmp = copy[i];
      copy[i] = copy[j];
      copy[j] = tmp;
    }
    return copy;
  }

  function pickDistinct(pool, count, keyFn, exclude, rng) {
    const seen = new Set(exclude || []);
    const out = [];
    for (const item of shuffle(pool, rng)) {
      const key = keyFn ? keyFn(item) : item;
      if (seen.has(key)) continue;
      seen.add(key);
      out.push(item);
      if (out.length >= count) break;
    }
    return out;
  }

  function normText(value) {
    if (value == null) return { en: "", es: "" };
    if (typeof value === "string") return { en: value, es: value };
    if (Array.isArray(value)) return { en: value.join(" "), es: value.join(" ") };
    return { en: value.en || value.es || "", es: value.es || value.en || "" };
  }

  /* Lists of steps and mistakes: keep them as arrays in both languages. */
  function normList(value) {
    if (value == null) return { en: [], es: [] };
    if (Array.isArray(value)) {
      return {
        en: value.map((item) => (typeof item === "string" ? item : item && (item.en || item.es) || "")).filter(Boolean),
        es: value.map((item) => (typeof item === "string" ? item : item && (item.es || item.en) || "")).filter(Boolean)
      };
    }
    if (typeof value === "object") {
      const en = Array.isArray(value.en) ? value.en.slice() : value.en ? [String(value.en)] : [];
      const es = Array.isArray(value.es) ? value.es.slice() : value.es ? [String(value.es)] : en.slice();
      return { en: en, es: es };
    }
    return { en: [String(value)], es: [String(value)] };
  }

  function textOf(value, lang) {
    if (value == null) return "";
    if (typeof value === "string") return value;
    if (typeof value !== "object") return String(value);
    return value[lang] || value.en || value.es || "";
  }

  function normalizeCategories(list) {
    return (list || []).map((category) => ({
      id: category.id,
      name: category.name || category.id,
      label: category.label
        ? normText(category.label)
        : {
            en: category.meaning || category.name || category.id,
            es: category.meaning_es || category.meaning || category.name || category.id
          },
      color: category.color || "",
      kanji: category.kanji || ""
    }));
  }

  /* ---------------- name parsing ---------------- */

  /* The same resolution the browse cards use, so the two views cannot
     disagree about what a name is made of. */
  function glossaryForWord(word, glossary) {
    const key = String(word || "").toLowerCase();
    const exact = glossary.filter((item) => item.term.toLowerCase() === key);
    if (exact.length) return exact.find((item) => item.group === "name-parts") || exact[0];
    const loose = glossary.filter((item) =>
      item.term.toLowerCase().split(/[/\s]+/).filter(Boolean).includes(key)
    );
    return loose.find((item) => item.group === "name-parts") || loose[0] || null;
  }

  /* A word can carry two meanings (uchi = inside / strike, kata = form /
     shoulder / single). The unit we schedule is the sense, not the string. */
  function senseFor(term, hint, extra) {
    const h = String(hint || "").toLowerCase();
    const meanings = extra.senseMeanings || {};
    function make(id, fallbackEn, fallbackEs) {
      const m = meanings[id];
      return {
        id: id,
        meaning: m ? { en: m.en, es: m.es } : { en: fallbackEn, es: fallbackEs || fallbackEn }
      };
    }
    if (term.id === "uchi") {
      if (/inside|inner|interior|dentro/.test(h)) return make("uchi-inside", "Inside", "Interior");
      if (/strike|punch|golpe/.test(h)) return make("uchi-strike", "Strike", "Golpe");
      return make("uchi-inside", "Inside", "Interior");
    }
    if (term.id === "kata") {
      if (/single|one side|un lado|uno/.test(h)) return make("kata-single", "Single / one side", "Simple / un lado");
      if (/shoulder|hombro/.test(h)) return make("kata-shoulder", "Shoulder", "Hombro");
      return make("kata-form", "Form", "Forma");
    }
    if (term.id === "uke") {
      return make("uke-receive", "Receive / block", "Recibir / bloquear");
    }
    return {
      id: term.id,
      meaning: {
        en: (term.meaning && term.meaning.en) || hint || "",
        es: (term.meaning && term.meaning.es) || hint || ""
      }
    };
  }

  function parseParts(tech, glossary, termById, extra) {
    /* A form is a sequence, not a noun compound. Its `literal` is display-only:
       it must never become learned atoms or enter the name/proof/speed pools. */
    if (tech && tech.kind === "form") return [];
    if (Array.isArray(tech.parts) && tech.parts.length) {
      return tech.parts.map((part) => {
        const term = termById[part.termId] || {
          id: part.termId,
          term: part.word || part.termId,
          script: "",
          meaning: { en: part.meaning || "", es: part.meaning || "" },
          group: "other"
        };
        const sense = senseFor(term, part.meaning || "", extra);
        return {
          termId: term.id,
          senseId: part.senseId || sense.id,
          word: part.word || term.term,
          meaning: sense.meaning,
          slot: part.slot || (extra.slots || {})[term.id] || "other"
        };
      });
    }
    const literal = String(tech.literal || "").trim();
    return literal
      .split("+")
      .map((raw) => {
        const match = raw.trim().match(/^(.+?)\s*\((.+)\)$/);
        const word = match ? match[1].trim() : raw.trim();
        const hint = match ? match[2].trim() : "";
        if (!word) return null;
        const entry = glossaryForWord(word, glossary);
        const termId = entry ? slug(entry.term) : slug(word);
        const term = termById[termId] || {
          id: termId,
          term: word,
          script: "",
          reading: "",
          meaning: { en: hint, es: hint },
          note: { en: "", es: "" },
          group: "other",
          mnemonic: null,
          kana: ""
        };
        const sense = senseFor(term, hint, extra);
        return {
          termId: termId,
          senseId: sense.id,
          word: word,
          meaning: sense.meaning,
          slot: (extra.slots || {})[termId] || "other"
        };
      })
      .filter(Boolean);
  }

  function assignContrasts(techniques) {
    techniques.forEach((tech) => {
      tech.contrastIds = [];
    });
    for (let i = 0; i < techniques.length; i += 1) {
      for (let j = i + 1; j < techniques.length; j += 1) {
        const a = techniques[i].parts;
        const b = techniques[j].parts;
        if (a.length !== b.length || a.length < 2) continue;
        let diff = 0;
        for (let k = 0; k < a.length; k += 1) {
          if (a[k].termId !== b[k].termId) diff += 1;
          if (diff > 1) break;
        }
        if (diff === 1) {
          techniques[i].contrastIds.push(techniques[j].id);
          techniques[j].contrastIds.push(techniques[i].id);
        }
      }
    }
  }

  function buildSenses(techniques, terms, termById) {
    const map = new Map();
    techniques.forEach((tech) => {
      tech.parts.forEach((part) => {
        if (!map.has(part.senseId)) {
          map.set(part.senseId, {
            id: part.senseId,
            termId: part.termId,
            word: part.word,
            meaning: part.meaning,
            term: termById[part.termId] || null,
            techniques: [],
            ambiguous: false
          });
        }
        map.get(part.senseId).techniques.push(tech.id);
      });
    });
    terms.forEach((term) => {
      const exists = Array.from(map.values()).some((sense) => sense.termId === term.id);
      if (!exists) {
        map.set(term.id, {
          id: term.id,
          termId: term.id,
          word: term.term,
          meaning: term.meaning,
          term: term,
          techniques: [],
          ambiguous: false
        });
      }
    });
    const counts = {};
    map.forEach((sense) => {
      counts[sense.termId] = (counts[sense.termId] || 0) + 1;
    });
    map.forEach((sense) => {
      sense.ambiguous = counts[sense.termId] > 1;
    });
    return Array.from(map.values());
  }

  /* ---------------- packs ---------------- */

  function buildFromAtlas(data, extra) {
    const glossary = data.glossary || [];
    const terms = glossary.map((entry) => {
      const id = slug(entry.term);
      const extraTerm = (extra.termExtra || {})[id] || {};
      return {
        id: id,
        term: entry.term,
        script: entry.reading || "",
        reading: entry.reading || "",
        meaning: { en: entry.meaning || "", es: entry.meaning_es || entry.meaning || "" },
        note: { en: entry.note || "", es: entry.note_es || entry.note || "" },
        group: entry.group || "other",
        mnemonic: extraTerm.mnemonic ? normText(extraTerm.mnemonic) : null,
        definition: extraTerm.definition ? normText(extraTerm.definition) : null,
        confusedWith: Array.isArray(extraTerm.confusedWith) ? extraTerm.confusedWith.slice() : [],
        kana: extraTerm.kana || ""
      };
    });
    const termById = {};
    terms.forEach((term) => {
      termById[term.id] = term;
    });

    const techniques = (data.techniques || []).map((tech) => {
      const parts = parseParts(tech, glossary, termById, extra);
      return {
        id: tech.id,
        name: tech.japanese,
        literal: tech.literal || "",
        kind: tech.kind || "technique",
        sequence: Array.isArray(tech.sequence) ? tech.sequence.slice() : [],
        examChoiceGroup: tech.examChoiceGroup || null,
        aliases: Array.isArray(tech.aliases) ? tech.aliases.slice() : [],
        examinedAt: Array.isArray(tech.examinedAt) ? tech.examinedAt.slice() : [],
        syllabusGroup: tech.syllabusGroup || tech.category || null,
        translation: { en: tech.translation || "", es: tech.translation_es || tech.translation || "" },
        gradeId: tech.grade_id || null,
        categoryId: tech.category || null,
        parts: parts,
        media: (tech.frames || []).map((frame) => ({
          src: frame.src,
          phase: frame.phase || "",
          alt: tech.japanese + (frame.phase ? " — " + frame.phase : "")
        })),
        hero: tech.hero || 1,
        cue: { en: tech.cue || "", es: tech.cue_es || tech.cue || "" },
        keyPoints: {
          en: Array.isArray(tech.key_points) ? tech.key_points.slice() : [],
          es: Array.isArray(tech.key_points_es) ? tech.key_points_es.slice() : (tech.key_points || []).slice()
        },
        mistakes: { en: tech.mistakes || [], es: tech.mistakes_es || tech.mistakes || [] },
        source: tech.source || null,
        familyId: null,
        contrastIds: []
      };
    });

    const families = (extra.families || []).map((family) => ({
      id: family.id,
      termId: family.termId,
      name: family.name,
      meaning: normText(family.meaning)
    }));
    const familyTermIds = new Set(families.map((family) => family.termId));
    techniques.forEach((tech) => {
      const last = tech.parts[tech.parts.length - 1];
      tech.familyId = last && familyTermIds.has(last.termId) ? last.termId : (tech.categoryId || "other");
    });

    assignContrasts(techniques);
    const senses = buildSenses(techniques, terms, termById);
    const techById = {};
    techniques.forEach((tech) => {
      techById[tech.id] = tech;
    });

    return {
      id: extra.packId || "atlas",
      name: data.meta ? data.meta.title : "Pack",
      version: extra.version || 1,
      locale: { default: "es", supported: ["es", "en"] },
      grades: data.grades || [],
      categories: normalizeCategories(data.categories),
      terms: terms,
      termById: termById,
      senses: senses,
      techniques: techniques,
      techById: techById,
      families: families,
      grammar: extra.grammar || [],
      starter: extra.starter || { termIds: [], techniqueIds: [] },
      primer: extra.primer || { ruleIds: [], termIds: [], techniqueIds: [] },
      slots: extra.slots || {}
    };
  }

  /* A pack in the public shape (a new martial art, or the test fixture). */
  function normalizePack(raw) {
    const terms = (raw.terms || []).map((entry) => ({
      id: entry.id || slug(entry.term),
      term: entry.term,
      script: entry.script || entry.reading || "",
      reading: entry.reading || entry.script || "",
      meaning: normText(entry.meaning),
      note: normText(entry.note),
      group: entry.group || "other",
      mnemonic: entry.mnemonic ? normText(entry.mnemonic) : null,
      definition: entry.definition ? normText(entry.definition) : null,
      confusedWith: Array.isArray(entry.confusedWith) ? entry.confusedWith.slice() : [],
      kana: entry.kana || ""
    }));
    const termById = {};
    terms.forEach((term) => {
      termById[term.id] = term;
    });
    const techniques = (raw.techniques || []).map((tech) => {
      const parts = (tech.parts || []).map((part) => {
        const term = termById[part.termId];
        return {
          termId: part.termId,
          senseId: part.senseId || part.termId,
          word: part.word || (term ? term.term : part.termId),
          meaning: part.meaning ? normText(part.meaning) : (term ? term.meaning : { en: "", es: "" }),
          slot: part.slot || "other"
        };
      });
      return {
        id: tech.id || slug(tech.name),
        name: tech.name,
        literal: tech.literal || "",
        kind: tech.kind || "technique",
        sequence: Array.isArray(tech.sequence) ? tech.sequence.slice() : [],
        examChoiceGroup: tech.examChoiceGroup || null,
        aliases: Array.isArray(tech.aliases) ? tech.aliases.slice() : [],
        examinedAt: Array.isArray(tech.examinedAt) ? tech.examinedAt.slice() : [],
        syllabusGroup: tech.syllabusGroup || tech.categoryId || null,
        translation: normText(tech.translation),
        gradeId: tech.gradeId || null,
        categoryId: tech.categoryId || null,
        parts: parts,
        media: (tech.media || []).map((media) => ({
          src: media.src,
          phase: media.phase || "",
          alt: media.alt || tech.name
        })),
        cue: normText(tech.cue),
        keyPoints: normList(tech.keyPoints),
        mistakes: normList(tech.mistakes),
        source: tech.source || null,
        familyId: tech.familyId || tech.categoryId || (parts.length ? parts[parts.length - 1].termId : "other"),
        contrastIds: []
      };
    });
    const families = (raw.families || []).map((family) => ({
      id: family.id,
      termId: family.termId || family.id,
      name: family.name,
      meaning: normText(family.meaning)
    }));
    assignContrasts(techniques);
    const senses = buildSenses(techniques, terms, termById);
    const techById = {};
    techniques.forEach((tech) => {
      techById[tech.id] = tech;
    });
    return {
      id: raw.id || "pack",
      name: raw.name || "Pack",
      version: raw.version || 1,
      locale: raw.locale || { default: "en", supported: ["en"] },
      grades: raw.grades || [],
      categories: normalizeCategories(raw.categories),
      terms: terms,
      termById: termById,
      senses: senses,
      techniques: techniques,
      techById: techById,
      families: families,
      grammar: raw.grammar || [],
      starter: raw.starter || { termIds: [], techniqueIds: [] },
      primer: raw.primer || { ruleIds: [], termIds: [], techniqueIds: [] },
      slots: raw.slots || {}
    };
  }

  function buildPack() {
    if (global.ATLAS_PACK) return normalizePack(global.ATLAS_PACK);
    if (!DATA) return null;
    return buildFromAtlas(DATA, EXTRA);
  }

  const PACK = buildPack();

  function buildGraph(pack) {
    const termToTech = {};
    pack.techniques.forEach((tech) => {
      tech.parts.forEach((part) => {
        if (!termToTech[part.termId]) termToTech[part.termId] = [];
        if (termToTech[part.termId].indexOf(tech.id) === -1) termToTech[part.termId].push(tech.id);
      });
    });
    const senseById = {};
    pack.senses.forEach((sense) => {
      senseById[sense.id] = sense;
    });
    return { termToTech: termToTech, senseById: senseById, techById: pack.techById };
  }

  const GRAPH = PACK ? buildGraph(PACK) : null;

  /* ---------------- scheduler ---------------- */

  const Scheduler = {
    newState: function (options) {
      const opts = options || {};
      return {
        stability: opts.stability || 1,
        difficulty: opts.difficulty || 5,
        due: opts.due || opts.today || todayISO(),
        reps: 0,
        lapses: 0,
        last: null,
        history: []
      };
    },
    retrievability: function (elapsedDays, stability) {
      const s = Math.max(0.1, stability || 1);
      return Math.pow(1 + (19 / 81) * Math.max(0, elapsedDays) / s, -0.5);
    },
    interval: function (stability) {
      return Math.max(1, Math.round(stability || 1));
    },
    grade: function (state, grade, today) {
      const day = today || todayISO();
      const next = state
        ? Object.assign({}, state, { history: (state.history || []).slice() })
        : Scheduler.newState({ today: day });
      const g = ["again", "hard", "good", "easy"].indexOf(grade) >= 0 ? grade : "good";
      /* Difficulty moderates growth: an easy card (low D) grows faster than a
         hard one, so difficulty is not merely recorded but actually shapes the
         schedule. Neutral at the initial D=5; a card that keeps failing (D→10)
         grows at ~0.67×, a card the learner finds easy (D→1) at ~1.67×. */
      const factor = clamp(10 / ((next.difficulty || 5) + 5), 0.5, 2);
      if (g === "again") {
        next.stability = Math.max(0.5, next.stability * 0.25 * factor);
        next.difficulty = Math.min(10, next.difficulty + 0.8);
        next.lapses += 1;
      } else if (g === "hard") {
        next.stability = Math.max(1, next.stability * 1.2 * factor);
        next.difficulty = Math.min(10, next.difficulty + 0.3);
      } else if (g === "good") {
        next.stability = Math.max(1, next.stability * 1.8 * factor);
      } else if (g === "easy") {
        next.stability = Math.max(1, next.stability * 2.5 * factor);
        next.difficulty = Math.max(1, next.difficulty - 0.3);
      }
      next.reps += 1;
      next.last = g;
      next.due = addDays(day, g === "again" ? 0 : Scheduler.interval(next.stability));
      next.history.push({ d: day, g: g, s: Number(next.stability.toFixed(2)) });
      if (next.history.length > 30) next.history = next.history.slice(-30);
      return next;
    }
  };

  function isDue(state, today) {
    return Boolean(state && state.due && state.due <= today);
  }

  /* ---------------- store ---------------- */

  /* Storage can be absent (Node) or refuse access entirely (opaque origins,
     private windows). Everything degrades to an in-memory session. */
  function getStorage() {
    try {
      return typeof localStorage !== "undefined" ? localStorage : null;
    } catch (_) {
      return null;
    }
  }

  function createStore(packId) {
    return {
      version: 1,
      packId: packId || (PACK ? PACK.id : "atlas"),
      items: {},
      mastery: {},
      termMastery: {},
      studied: {},
      lessons: {},
      manual: [],
      settings: {
        minutes: 10,
        textScale: 1,
        reduceMotion: false,
        hideScores: false,
        audio: true,
        lessonSeed: 0,
        lessonSource: "app",
        lessonCategory: "",
        lessonIds: []
      },
      stats: { sessions: 0, minutes: 0, lastSession: null, streak: 0, lastDay: null },
      migrated: false
    };
  }

  function migrateKnown(store, storage) {
    if (!DATA || !storage) {
      store.migrated = true;
      return store;
    }
    let known = {};
    try {
      known = JSON.parse(storage.getItem("jj_atlas_known") || "{}");
    } catch (_) {
      known = {};
    }
    Object.keys(known || {}).forEach((id) => {
      if (!known[id]) return;
      if (!store.mastery[id]) store.mastery[id] = { read: 0, say: 0, see: 1, apply: 0 };
      if (!store.items["tech:" + id]) store.items["tech:" + id] = Scheduler.newState({ stability: 3 });
    });
    store.migrated = true;
    return store;
  }

  function loadStore(storage) {
    const s = storage || getStorage();
    let store = null;
    if (s) {
      try {
        store = JSON.parse(s.getItem(STORAGE_KEY) || "null");
      } catch (_) {
        store = null;
      }
    }
    if (!store || store.version !== 1) store = createStore();
    const base = createStore(store.packId);
    store.settings = Object.assign(base.settings, store.settings || {});
    store.stats = Object.assign(base.stats, store.stats || {});
    store.items = store.items || {};
    store.mastery = store.mastery || {};
    store.termMastery = store.termMastery || {};
    store.studied = store.studied && typeof store.studied === "object" ? store.studied : {};
    store.lessons = store.lessons && typeof store.lessons === "object" ? store.lessons : {};
    store.manual = Array.isArray(store.manual) ? store.manual : [];
    store.settings.lessonIds = Array.isArray(store.settings.lessonIds) ? store.settings.lessonIds : [];
    if (
      store.settings.lessonSource !== "manual" &&
      store.settings.lessonSource !== "shared" &&
      store.settings.lessonSource !== "start" &&
      store.settings.lessonSource !== "category"
    ) {
      store.settings.lessonSource = "app";
    }
    store.settings.lessonCategory =
      typeof store.settings.lessonCategory === "string" ? store.settings.lessonCategory : "";
    if (!store.migrated) migrateKnown(store, s);
    return store;
  }

  function saveStore(store, storage) {
    const s = storage || getStorage();
    if (!s) return;
    try {
      s.setItem(STORAGE_KEY, JSON.stringify(store));
    } catch (_) {
      /* Private mode can refuse writes; the session still works in memory. */
    }
  }

  /* ---------------- resumable session ----------------
     An unfinished lesson is machine state, not learning progress: it lives
     under its own key so backup links stay small and resetting progress can
     leave it alone (well, a reset starts from scratch anyway). The snapshot
     carries the exact queue so resuming asks the same items in the same order.
     An answered item is recorded as the next position: the grade is already
     saved, so the learner never repeats a question just to reach the next one. */
  function normalizeSessionFocus(value) {
    if (!value || typeof value !== "object") return null;
    const ids = Array.isArray(value.ids)
      ? value.ids.filter((id) => typeof id === "string").slice(0, 200)
      : [];
    const total = Number(value.total);
    return {
      source: String(value.source || ""),
      ids: ids,
      label: String(value.label || "").slice(0, 80),
      total: Number.isFinite(total) && total >= ids.length ? total : ids.length
    };
  }

  function captureSession(s) {
    if (!s || !Array.isArray(s.queue) || !s.queue.length) return null;
    const total = s.queue.length;
    const base = Math.max(0, Math.min(total, Number(s.index) || 0));
    const index = s.answered && base < total ? base + 1 : base;
    return {
      v: SESSION_VERSION,
      minutes: Number(s.minutes) || 0,
      grade: String(s.grade || ""),
      open: Boolean(s.open),
      primer: Boolean(s.primer),
      proof: Boolean(s.proof),
      exam: Boolean(s.exam),
      passMark: s.passMark,
      label: String(s.label || "").slice(0, 80),
      focus: normalizeSessionFocus(s.focus),
      phases: Array.isArray(s.phases) ? s.phases.slice() : uniquePhases(s.queue),
      queue: s.queue,
      index: index,
      correct: Number(s.correct) || 0,
      total: Number(s.total) || 0,
      missed: Array.isArray(s.missed) ? s.missed.slice(0, 50) : [],
      startedAt: Number(s.startedAt) || Date.now(),
      estimate: Number(s.estimate) || 0,
      mix: s.mix || null,
      savedAt: Date.now()
    };
  }

  function restoreSessionSnapshot(snapshot) {
    if (!snapshot || typeof snapshot !== "object" || snapshot.v !== SESSION_VERSION) return null;
    if (!Array.isArray(snapshot.queue) || !snapshot.queue.length || snapshot.queue.length > 500) {
      return null;
    }
    if (
      !snapshot.queue.every(
        (item) => item && typeof item === "object" && typeof item.kind === "string"
      )
    ) {
      return null;
    }
    const queue = snapshot.queue;
    const index = Number(snapshot.index);
    if (!Number.isFinite(index) || index < 0 || index > queue.length) return null;
    return {
      active: true,
      minutes: Number(snapshot.minutes) || 0,
      grade: String(snapshot.grade || ""),
      open: Boolean(snapshot.open),
      primer: Boolean(snapshot.primer),
      proof: Boolean(snapshot.proof),
      exam: Boolean(snapshot.exam),
      passMark: Number(snapshot.passMark) || 0.8,
      label: String(snapshot.label || "").slice(0, 80),
      focus: normalizeSessionFocus(snapshot.focus),
      phases:
        Array.isArray(snapshot.phases) && snapshot.phases.length
          ? snapshot.phases.slice()
          : uniquePhases(queue),
      queue: queue,
      index: Math.floor(index),
      answered: false,
      selected: null,
      built: [],
      correct: Number(snapshot.correct) || 0,
      total: Number(snapshot.total) || 0,
      missed: Array.isArray(snapshot.missed) ? snapshot.missed.slice(0, 50) : [],
      startedAt: Number(snapshot.startedAt) || Date.now(),
      estimate: Number(snapshot.estimate) || 0,
      mix: snapshot.mix || null,
      savedAt: Number(snapshot.savedAt) || 0,
      finished: false
    };
  }

  function serialize(store) {
    return JSON.stringify(store, null, 2);
  }

  function deserialize(json) {
    const parsed = JSON.parse(json);
    if (!parsed || typeof parsed !== "object" || !parsed.items || parsed.version !== 1) {
      throw new Error("invalid progress file");
    }
    return parsed;
  }

  /* ---------------- forgetting ---------------- */

  /* Drop everything known about one word, across all of its senses. Returns
     whether anything changed, so the UI can stay quiet when there was nothing
     to lose. */
  function forgetSenses(store, pack, termId) {
    let changed = false;
    pack.senses
      .filter((sense) => sense.termId === termId)
      .forEach((sense) => {
        if (store.items["term:" + sense.id]) {
          delete store.items["term:" + sense.id];
          changed = true;
        }
        if (store.termMastery[sense.id]) {
          delete store.termMastery[sense.id];
          changed = true;
        }
      });
    return changed;
  }

  /* Drop the schedule and mastery for one technique. Its words are separate
     knowledge, so they are left alone. */
  function forgetTechnique(store, techId) {
    let changed = false;
    if (store.items["tech:" + techId]) {
      delete store.items["tech:" + techId];
      changed = true;
    }
    if (store.mastery[techId]) {
      delete store.mastery[techId];
      changed = true;
    }
    if (store.studied && Object.prototype.hasOwnProperty.call(store.studied, techId)) {
      delete store.studied[techId];
      changed = true;
    }
    return changed;
  }

  /* Erase progress but keep preferences: resetting your study should not move
     your text size or your session length. */
  function resetProgress(store) {
    const fresh = createStore(store.packId);
    fresh.settings = store.settings;
    fresh.settings.lessonSource = "app";
    fresh.settings.lessonIds = [];
    return fresh;
  }

  /* ---------------- moving progress between devices ---------------- */

  /* The per-item history is the bulkiest part and is not needed to continue,
     so it is dropped before the store is turned into a code. */
  function compactProgress(store) {
    const copy = JSON.parse(JSON.stringify(store));
    Object.keys(copy.items || {}).forEach((key) => {
      if (copy.items[key]) delete copy.items[key].history;
    });
    return copy;
  }

  /* ---------------- shared lessons ----------------
     A lesson is a list of official technique ids plus a title and a date. It
     never leaves the device except as the link the teacher sends; the link is
     the database row. */

  function lessonId(payload) {
    const ids = (payload && (payload.techIds || payload.ids)) || [];
    const key = [
      payload && payload.title,
      payload && payload.date,
      ids.join(","),
      (payload && payload.teacher) || ""
    ].join("|");
    return "l" + hashSeed(key).toString(36);
  }

  function normalizeLesson(payload, pack) {
    const data = pack || PACK;
    if (!payload || typeof payload !== "object" || !data) return null;
    let incoming = Array.isArray(payload.techIds)
      ? payload.techIds
      : Array.isArray(payload.ids)
        ? payload.ids
        : null;
    if ((!incoming || !incoming.length) && Array.isArray(payload.c)) {
      const byCode = {};
      (data.techniques || []).forEach((tech) => {
        byCode[techCode(tech.id)] = tech.id;
      });
      incoming = payload.c.map((code) => byCode[String(code)]).filter(Boolean);
    }
    const raw = Array.isArray(incoming) ? incoming : [];
    const techIds = [];
    raw.forEach((id) => {
      if (typeof id === "string" && data.techById[id] && techIds.indexOf(id) < 0 && techIds.length < MAX_CLASS_TECHS) {
        techIds.push(id);
      }
    });
    if (!techIds.length) return null;
    const title = String(payload.title || payload.t || "").trim().slice(0, 80);
    const iso = String(payload.date || payload.d || "");
    const date = /^\d{4}-\d{2}-\d{2}$/.test(iso) ? iso : todayISO();
    const teacher = String(payload.teacher || payload.by || "").trim().slice(0, 60);
    const note = String(payload.note || payload.n || "").trim().slice(0, 240);
    return {
      id:
        typeof payload.id === "string" && payload.id
          ? payload.id
          : lessonId({ title: title, date: date, techIds: techIds, teacher: teacher }),
      title: title,
      date: date,
      teacher: teacher,
      techIds: techIds,
      note: note,
      createdAt: payload.createdAt || Date.now()
    };
  }

  function addLesson(store, lesson) {
    if (!lesson || !lesson.techIds || !lesson.techIds.length) return null;
    const existing = store.lessons && store.lessons[lesson.id];
    if (existing) {
      const merged = existing.techIds.slice();
      lesson.techIds.forEach((id) => {
        if (merged.indexOf(id) < 0) merged.push(id);
      });
      existing.techIds = merged;
      if (lesson.title) existing.title = lesson.title;
      if (lesson.teacher) existing.teacher = lesson.teacher;
      if (lesson.note) existing.note = lesson.note;
      if (lesson.date) existing.date = lesson.date;
      return existing;
    }
    store.lessons = store.lessons || {};
    store.lessons[lesson.id] = lesson;
    return lesson;
  }

  function removeLesson(store, id) {
    if (!store.lessons || !store.lessons[id]) return false;
    delete store.lessons[id];
    store.settings.lessonIds = (store.settings.lessonIds || []).filter((lessonIdValue) => lessonIdValue !== id);
    if (!store.settings.lessonIds.length && store.settings.lessonSource === "shared") {
      store.settings.lessonSource = "app";
    }
    return true;
  }

  /* Editing keeps the lesson’s identity and creation time, so the On this
     device list does not jump around; the share link is regenerated from the
     new date/teacher/techniques. */
  function updateLesson(store, id, patch) {
    const lesson = store.lessons && store.lessons[id];
    if (!lesson) return null;
    if (patch.title !== undefined) lesson.title = String(patch.title || "").trim().slice(0, 80);
    if (patch.teacher) lesson.teacher = patch.teacher;
    if (patch.date) lesson.date = patch.date;
    if (Array.isArray(patch.techIds) && patch.techIds.length) lesson.techIds = patch.techIds.slice();
    if (patch.note !== undefined) lesson.note = String(patch.note || "").trim().slice(0, 240);
    return lesson;
  }

  function selectLesson(store, id) {
    if (!store.lessons || !store.lessons[id]) return false;
    store.settings.lessonSource = "shared";
    store.settings.lessonIds = store.settings.lessonIds || [];
    if (store.settings.lessonIds.indexOf(id) < 0) store.settings.lessonIds.push(id);
    return true;
  }

  /* The selected lesson(s) become the focus techniques. A technique is ordered
     by how little it has been practised, so a five-technique class spreads
     across sessions instead of repeating the first two. */
  function orderFocusTechs(pack, store, ids) {
    return ids
      .map((id, index) => {
        const tech = pack.techById[id];
        const state = store.items["tech:" + id];
        const mastery = store.mastery[id] || {};
        return {
          tech: tech,
          index: index,
          reps: state ? state.reps || 0 : -1,
          apply: mastery.apply || 0,
          last: (state && state.last) || "",
          id: id
        };
      })
      .filter((entry) => entry.tech)
      .sort((a, b) => {
        if (a.reps !== b.reps) return a.reps - b.reps;
        if (a.apply !== b.apply) return a.apply - b.apply;
        if (a.last !== b.last) return a.last < b.last ? -1 : 1;
        return a.index - b.index;
      })
      .map((entry) => entry.id);
  }

  function selectedLessonContext(store, pack) {
    const data = pack || PACK;
    const source = (store.settings && store.settings.lessonSource) || "app";
    if (source === "start") {
      return { source: "start", ids: [], total: 0, label: "", lessons: [] };
    }
    if (source === "manual") {
      const ids = Array.from(
        new Set((store.manual || []).filter((id) => data.techById[id]))
      );
      if (!ids.length) return { source: "app", ids: [], total: 0, label: "", lessons: [] };
      return { source: "manual", ids: orderFocusTechs(data, store, ids), total: ids.length, label: "", lessons: [] };
    }
    if (source === "category") {
      const categoryId = (store.settings && store.settings.lessonCategory) || "";
      const category = (data.categories || []).find((entry) => entry.id === categoryId);
      const ids = category
        ? (data.techniques || [])
            .filter((tech) => tech.categoryId === category.id)
            .map((tech) => tech.id)
        : [];
      if (!category || !ids.length) {
        return { source: "app", ids: [], total: 0, label: "", lessons: [] };
      }
      return {
        source: "category",
        ids: orderFocusTechs(data, store, ids),
        total: ids.length,
        label: category.name,
        categoryId: category.id,
        lessons: []
      };
    }
    if (source === "shared") {
      const lessons = (store.settings.lessonIds || [])
        .map((id) => store.lessons && store.lessons[id])
        .filter(Boolean);
      const ids = [];
      lessons.forEach((lesson) => {
        lesson.techIds.forEach((id) => {
          if (data.techById[id] && ids.indexOf(id) < 0) ids.push(id);
        });
      });
      if (!ids.length) return { source: "app", ids: [], total: 0, label: "", lessons: [] };
      return {
        source: "shared",
        ids: orderFocusTechs(data, store, ids),
        total: ids.length,
        label: lessons.length === 1 ? lessons[0].title : "",
        lessons: lessons
      };
    }
    return { source: "app", ids: [], total: 0, label: "", lessons: [] };
  }

  function lessonCodeFromInput(input) {
    const text = String(input || "").trim();
    if (!text) return "";
    const match = text.match(/[?&#](?:l|lesson|r)=([A-Za-z0-9\-_]+)/);
    return match ? match[1] : text;
  }

  function techSlug(id) {
    const text = String(id || "");
    return text.indexOf(".") >= 0 ? text.slice(text.indexOf(".") + 1) : text;
  }

  async function encodeLessonCode(lesson) {
    return lessonCode(lesson);
  }

  /* Synchronous on purpose: the native share sheet must be opened inside the
     tap that created the lesson, before any await can lose the user gesture.
     The lesson payload is small, so base64url JSON is plenty. */
  function lessonCode(lesson) {
    return (
      "u" +
      bytesToBase64url(
        payloadBytes(
          JSON.stringify({
            v: 1,
            title: lesson.title || "",
            date: lesson.date || todayISO(),
            teacher: lesson.teacher || "",
            note: lesson.note || "",
            c: (lesson.techIds || []).map(techCode)
          })
        )
      )
    );
  }

  async function decodeLessonCode(code) {
    const text = await decodeProgress(lessonCodeFromInput(code));
    return normalizeLesson(JSON.parse(text));
  }

  /* A recap link lives on the first technique's static page, so the chat
     preview is that technique's card instead of a bare app URL. The code in
     ?r= is the same lesson payload used by ?l=, so the page can draw the list
     and the app can still import it. */
  function lessonLink(lesson) {
    const ids = (lesson && lesson.techIds) || [];
    const firstId = ids.find((id) => PACK && PACK.techById && PACK.techById[id]);
    const slug = firstId ? techSlug(firstId) : "";
    if (!slug) {
      return pageBase() + "?l=" + lessonCode(lesson);
    }
    const langPath = lang() === "en" ? "en/" : "";
    return pageBase() + "t/" + slug + "/" + langPath + "?r=" + lessonCode(lesson);
  }

  async function importLessonCode(input) {
    const lesson = await decodeLessonCode(input);
    if (!lesson) throw new Error("invalid lesson");
    const saved = addLesson(store, lesson);
    if (!saved) throw new Error("invalid lesson");
    store.settings.lessonSource = "shared";
    store.settings.lessonIds = [saved.id];
    saveStore(store);
    renderDashboard();
    return saved;
  }

  /* "I already know this" — seeds mastery and a near-future review, so the
     learner is not taught a word they have known for years. */
  function markTermKnown(store, pack, termId, today) {
    const day = today || todayISO();
    const senses = pack.senses.filter((sense) => sense.termId === termId);
    senses.forEach((sense) => {
      store.termMastery[sense.id] = { recognize: 2, produce: 2, hear: 2 };
      store.items["term:" + sense.id] = Scheduler.newState({
        stability: 5,
        difficulty: 5,
        due: addDays(day, 5)
      });
    });
    return senses.length > 0;
  }

  function markTechniqueKnown(store, techId, today) {
    const day = today || todayISO();
    store.mastery[techId] = { read: 2, say: 2, see: 2, apply: 1 };
    store.items["tech:" + techId] = Scheduler.newState({
      stability: 5,
      difficulty: 5,
      due: addDays(day, 5)
    });
    if (store.studied && store.studied[techId] === false) delete store.studied[techId];
    return true;
  }

  /* ---------------- items ---------------- */

  function meaningText(meaning, lang) {
    return textOf(meaning, lang) || textOf(meaning, "en") || textOf(meaning, "es") || "";
  }

  function makeTermItem(pack, sense, kind, rng, lang) {
    const term = sense.term || pack.termById[sense.termId] || {
      term: sense.word,
      script: "",
      note: null,
      mnemonic: null
    };
    const language = lang || "en";
    const meaning = meaningText(sense.meaning, language);
    const pool = pack.senses.filter((item) => item.id !== sense.id);
    const labelOf = (item) => (kind === "meaning_term" ? item.word : meaningText(item.meaning, language));
    const correctLabel = kind === "meaning_term" ? sense.word : meaning;
    const distractors = pickDistinct(pool, 3, labelOf, [correctLabel], rng);
    const choices = shuffle(
      [{ id: sense.id, label: correctLabel, sense: sense, correct: true }].concat(
        distractors.map((item) => ({ id: item.id, label: labelOf(item), sense: item, correct: false }))
      ),
      rng
    );
    const contextTech = sense.ambiguous && sense.techniques.length ? pack.techById[sense.techniques[0]] : null;
    return {
      id: "term:" + sense.id + ":" + kind,
      kind: kind,
      level: kind === "meaning_term" ? 2 : 1,
      nodeKey: "term:" + sense.id,
      strand: kind === "meaning_term" ? "produce" : (kind === "audio_term" ? "hear" : "recognize"),
      termId: sense.termId,
      senseId: sense.id,
      techId: sense.techniques[0] || null,
      prompt: {
        word: sense.word,
        meaning: sense.meaning,
        script: term.script || "",
        kana: term.kana || "",
        context: contextTech,
        definition: term.definition || null,
        audio: sense.word
      },
      choices: choices,
      correctId: sense.id,
      estimate: kind === "audio_term" ? 18 : 15,
      feedback: {
        term: sense.word,
        meaning: sense.meaning,
        note: term.note || null,
        mnemonic: term.mnemonic || null,
        definition: term.definition || null
      }
    };
  }

  function makeTechItem(pack, tech, kind, rng, lang) {
    if (!tech.media || !tech.media.length) return null;
    const pool = pack.techniques.filter((item) => item.id !== tech.id && item.media && item.media.length);
    const same = pool.filter((item) => item.categoryId === tech.categoryId);
    const source = same.length >= 3 ? same : pool;
    if (source.length < 3) return null;
    const distractors = pickDistinct(source, 3, (item) => item.id, [tech.id], rng);
    const media = tech.media[0];
    const choices = shuffle(
      [{ id: tech.id, label: tech.name, media: media, frames: tech.media, correct: true }].concat(
        distractors.map((item) => ({
          id: item.id,
          label: item.name,
          media: item.media[0],
          frames: item.media,
          correct: false
        }))
      ),
      rng
    );
    return {
      id: "tech:" + tech.id + ":" + kind,
      kind: kind,
      level: 5,
      nodeKey: "tech:" + tech.id,
      strand: kind === "name_frame" ? "read" : "see",
      techId: tech.id,
      termIds: tech.parts.map((part) => part.termId),
      senseIds: tech.parts.map((part) => part.senseId),
      prompt: {
        name: tech.name,
        translation: tech.translation,
        media: media,
        frames: tech.media,
        parts: tech.parts.map((part) => ({
          termId: part.termId,
          senseId: part.senseId,
          word: part.word,
          meaning: part.meaning,
          slot: part.slot || "other"
        })),
        cue: tech.cue
      },
      choices: choices,
      correctId: tech.id,
      estimate: 18,
      feedback: {
        name: tech.name,
        translation: tech.translation,
        cue: tech.cue,
        parts: tech.parts
      }
    };
  }

  function makeBuildItem(pack, tech, rng, lang) {
    const parts = tech.parts.slice(0, 4);
    if (parts.length < 2) return null;
    const correctChips = parts.map((part) => ({
      senseId: part.senseId,
      word: part.word,
      termId: part.termId
    }));
    const used = new Set(correctChips.map((chip) => chip.senseId));
    const pool = pack.senses.filter((sense) => !used.has(sense.id) && sense.word);
    const distractors = pickDistinct(
      pool,
      Math.min(2, Math.max(1, 4 - correctChips.length)),
      (sense) => sense.word,
      correctChips.map((chip) => chip.word),
      rng
    ).map((sense) => ({ senseId: sense.id, word: sense.word, termId: sense.termId }));
    const chips = shuffle(correctChips.concat(distractors), rng);
    return {
      id: "tech:" + tech.id + ":build",
      kind: "build_name",
      level: 4,
      nodeKey: "tech:" + tech.id,
      strand: "say",
      techId: tech.id,
      termIds: parts.map((part) => part.termId),
      senseIds: parts.map((part) => part.senseId),
      prompt: {
        translation: tech.translation,
        name: tech.name,
        cue: tech.cue,
        media: tech.media
      },
      chips: chips,
      answer: correctChips.map((chip) => chip.senseId),
      estimate: 32,
      feedback: {
        name: tech.name,
        translation: tech.translation,
        parts: parts,
        cue: tech.cue
      }
    };
  }

  function grammarRuleFor(pack, tech) {
    return (
      (pack.grammar || []).find((rule) => (rule.examples || []).indexOf(tech.name) >= 0) || null
    );
  }

  /* Teaching steps: shown, not graded. They carry the meaning, the memory
     hook, the slot breakdown and a real example, so a name is explained
     before it is ever asked. */
  function makeTeachTerm(pack, sense) {
    const term =
      sense.term ||
      pack.termById[sense.termId] || { term: sense.word, script: "", kana: "", mnemonic: null, note: null };
    const examples = (sense.techniques || [])
      .map((id) => pack.techById[id])
      .filter(Boolean)
      .slice(0, 2);
    return {
      id: "teach:term:" + sense.id,
      kind: "teach_term",
      level: 0,
      nodeKey: "teach:" + sense.id,
      strand: "recognize",
      termId: sense.termId,
      senseId: sense.id,
      teach: {
        word: sense.word,
        meaning: sense.meaning,
        script: term.script || "",
        kana: term.kana || "",
        mnemonic: term.mnemonic || null,
        note: term.note || null,
        definition: term.definition || null,
        slot: (pack.slots || {})[sense.termId] || "other",
        confusedWith: (term.confusedWith || [])
          .map((cid) => {
            const other = pack.termById[cid];
            return other ? { id: cid, word: other.term, meaning: other.meaning } : null;
          })
          .filter(Boolean),
        examples: examples.map((tech) => ({
          id: tech.id,
          name: tech.name,
          translation: tech.translation,
          media: tech.media[0] || null
        }))
      },
      estimate: 20
    };
  }

  function makeTeachTech(pack, tech, options) {
    const opts = options || {};
    const rule = grammarRuleFor(pack, tech);
    const contrast =
      (tech.contrastIds || []).map((id) => pack.techById[id]).filter(Boolean)[0] || null;
    return {
      id: "teach:tech:" + tech.id,
      kind: "teach_tech",
      level: 3,
      nodeKey: "teach:tech:" + tech.id,
      strand: "read",
      techId: tech.id,
      teach: {
        name: tech.name,
        translation: tech.translation,
        media: tech.media[0] || null,
        frames: tech.media || [],
        cue: tech.cue,
        keyPoints: opts.steps === false ? null : tech.keyPoints || null,
        mistakes: opts.steps === false ? null : tech.mistakes || null,
        parts: tech.parts.map((part) => ({
          termId: part.termId,
          senseId: part.senseId,
          word: part.word,
          meaning: part.meaning,
          slot: part.slot || "other"
        })),
        rule: rule
          ? { id: rule.id, pattern: rule.pattern, explanation: rule.explanation }
          : null,
        contrast: contrast
          ? { id: contrast.id, name: contrast.name, media: contrast.media[0] || null }
          : null
      },
      estimate: 26
    };
  }

  function makeTeachRule(pack, rule) {
    const examples = (rule.examples || [])
      .map((name) => pack.techniques.find((tech) => tech.name === name))
      .filter(Boolean)
      .slice(0, 2);
    return {
      id: "teach:rule:" + rule.id,
      kind: "teach_rule",
      level: 0,
      nodeKey: "teach:rule:" + rule.id,
      strand: "recognize",
      teach: {
        id: rule.id,
        pattern: rule.pattern,
        explanation: rule.explanation,
        examples: examples.map((tech) => ({
          id: tech.id,
          name: tech.name,
          translation: tech.translation,
          media: tech.media[0] || null,
          parts: tech.parts.map((part) => ({
            termId: part.termId,
            senseId: part.senseId,
            word: part.word,
            meaning: part.meaning,
            slot: part.slot || "other"
          }))
        }))
      },
      estimate: 30
    };
  }

  /* Orientation: what a name tells you about the kind of technique it is. */
  function makeTeachOrient(pack) {
    const cats = (pack.categories || []).filter((category) => category.id);
    if (cats.length < 3) return null;
    const examples = cats.map((category) => {
      const tech = pack.techniques.find((item) => item.categoryId === category.id);
      return {
        id: category.id,
        label: category.label,
        name: category.name,
        kanji: category.kanji,
        color: category.color,
        example: tech ? tech.name : ""
      };
    });
    return {
      id: "teach:orient",
      kind: "teach_orient",
      level: 0,
      nodeKey: "teach:orient",
      strand: "recognize",
      teach: { categories: examples },
      estimate: 26
    };
  }

  /* L0 — Name to category: which kind of technique is this? */
  function makeCategoryItem(pack, tech, rng, lang) {
    const cats = (pack.categories || []).filter((category) => category.id);
    const target = cats.find((category) => category.id === tech.categoryId);
    if (!target || cats.length < 3) return null;
    const labelOf = (category) => textOf(category.label, lang) || category.name || category.id;
    const others = pickDistinct(
      cats.filter((category) => category.id !== target.id),
      3,
      labelOf,
      [labelOf(target)],
      rng
    );
    if (others.length < 3) return null;
    const choices = shuffle(
      [{ id: target.id, label: labelOf(target), correct: true }].concat(
        others.map((category) => ({ id: category.id, label: labelOf(category), correct: false }))
      ),
      rng
    );
    return {
      id: "tech:" + tech.id + ":category",
      kind: "name_category",
      level: 0,
      nodeKey: "tech:" + tech.id,
      strand: "read",
      techId: tech.id,
      prompt: { name: tech.name },
      choices: choices,
      correctId: target.id,
      estimate: 16,
      feedback: { name: tech.name, category: labelOf(target), translation: tech.translation }
    };
  }

  /* L3 — Parsing: which piece of the name carries a given meaning? */
  function makeParseItem(pack, tech, rng, lang) {
    const parts = tech.parts.filter((part) => part.word);
    if (parts.length < 2) return null;
    const wordCount = {};
    const meaningCount = {};
    parts.forEach((part) => {
      wordCount[part.word] = (wordCount[part.word] || 0) + 1;
      const meaning = textOf(part.meaning, lang);
      meaningCount[meaning] = (meaningCount[meaning] || 0) + 1;
    });
    const candidates = parts.filter((part) => {
      const meaning = textOf(part.meaning, lang);
      return meaning && meaningCount[meaning] === 1 && wordCount[part.word] === 1;
    });
    if (!candidates.length) return null;
    const target = shuffle(candidates, rng)[0];
    const choices = shuffle(
      parts.map((part, index) => ({ id: String(index), label: part.word, correct: part === target })),
      rng
    );
    return {
      id: "tech:" + tech.id + ":parse:" + target.word,
      kind: "parse_name",
      level: 3,
      nodeKey: "tech:" + tech.id,
      strand: "read",
      techId: tech.id,
      prompt: {
        name: tech.name,
        meaning: target.meaning,
        words: parts.map((part) => part.word)
      },
      choices: choices,
      correctId: choices.filter((choice) => choice.correct)[0].id,
      estimate: 20,
      feedback: { name: tech.name, translation: tech.translation, parts: tech.parts }
    };
  }

  /* L6 — Transfer: read a name you have not drilled, from the words. */
  function makePredictItem(pack, tech, rng, lang) {
    const correct = textOf(tech.translation, lang);
    if (!correct) return null;
    const pool = pack.techniques.filter(
      (item) => item.id !== tech.id && textOf(item.translation, lang)
    );
    const distractors = pickDistinct(pool, 3, (item) => textOf(item.translation, lang), [correct], rng);
    if (distractors.length < 3) return null;
    const choices = shuffle(
      [{ id: tech.id, label: correct, correct: true }].concat(
        distractors.map((item) => ({ id: item.id, label: textOf(item.translation, lang), correct: false }))
      ),
      rng
    );
    return {
      id: "tech:" + tech.id + ":predict",
      kind: "predict_meaning",
      level: 6,
      nodeKey: "tech:" + tech.id,
      strand: "read",
      techId: tech.id,
      prompt: { name: tech.name },
      choices: choices,
      correctId: tech.id,
      estimate: 24,
      feedback: { name: tech.name, translation: tech.translation, parts: tech.parts }
    };
  }

  /* L6 — Discrimination: choose between a name and its minimal pair. */
  function makeContrastItem(pack, tech, rng, lang) {
    if (!tech.media || !tech.media.length) return null;
    const partner = (tech.contrastIds || [])
      .map((id) => pack.techById[id])
      .find((item) => item && item.media && item.media.length);
    if (!partner) return null;
    let diffIndex = -1;
    for (let i = 0; i < tech.parts.length; i += 1) {
      if (!partner.parts[i] || partner.parts[i].termId !== tech.parts[i].termId) {
        diffIndex = i;
        break;
      }
    }
    const mine = diffIndex >= 0 ? tech.parts[diffIndex] : null;
    const theirs = diffIndex >= 0 ? partner.parts[diffIndex] : null;
    const choices = shuffle(
      [
        { id: tech.id, label: tech.name, correct: true },
        { id: partner.id, label: partner.name, correct: false }
      ],
      rng
    );
    return {
      id: "tech:" + tech.id + ":contrast",
      kind: "contrast_name",
      level: 6,
      nodeKey: "tech:" + tech.id,
      strand: "see",
      techId: tech.id,
      partnerId: partner.id,
      prompt: { media: tech.media[0], frames: tech.media, cue: tech.cue },
      choices: choices,
      correctId: tech.id,
      estimate: 18,
      feedback: {
        name: tech.name,
        translation: tech.translation,
        partner: partner.name,
        diff:
          mine && theirs
            ? { a: { word: mine.word, meaning: mine.meaning }, b: { word: theirs.word, meaning: theirs.meaning } }
            : null
      }
    };
  }

  /* The primer: a short, question-free sequence that shows how names work.
     Orientation, then the words, then the pattern that joins them, then a
     whole name. Atom-first, because a name is a sentence, not a label. */
  function primerItems(pack) {
    const primer = pack.primer || {};
    const items = [];
    const orient = makeTeachOrient(pack);
    if (orient) items.push(orient);
    (primer.termIds || []).forEach((id) => {
      const sense =
        pack.senses.find((s) => s.id === id) || pack.senses.find((s) => s.termId === id);
      if (sense) items.push(makeTeachTerm(pack, sense));
    });
    (primer.ruleIds || []).forEach((id) => {
      const rule = (pack.grammar || []).find((r) => r.id === id);
      if (rule) items.push(makeTeachRule(pack, rule));
    });
    (primer.techniqueIds || []).forEach((id) => {
      const tech = pack.techById[id];
      if (tech) items.push(makeTeachTech(pack, tech, { steps: false }));
    });
    const sampleTech = (() => {
      const cats = (pack.categories || []).filter((category) => category.id);
      for (const category of cats) {
        const tech = pack.techniques.find((item) => item.categoryId === category.id);
        if (tech) return tech;
      }
      return (primer.techniqueIds || []).map((id) => pack.techById[id]).find(Boolean) || null;
    })();
    if (sampleTech) {
      const question = makeCategoryItem(pack, sampleTech);
      if (question) items.push(question);
    }
    return items.filter(Boolean);
  }

  /* L2 retrieval from the explanation itself: read the plain-language
     definition and produce the word. Distractors are drawn from the same slot
     (other actions, other directions) and never a word whose meaning is named
     in the definition, so the answer can't be given away. */
  function makeDefinitionItem(pack, sense, rng, lang) {
    const term = sense.term || pack.termById[sense.termId];
    const definition = term && term.definition;
    if (!definition) return null;
    const defText = textOf(definition, lang).toLowerCase();
    if (!defText) return null;
    const slotOf = (s) => (pack.slots || {})[s.termId] || "other";
    const slot = slotOf(sense);
    const pool = pack.senses.filter((s) => {
      if (s.id === sense.id) return false;
      const meaning = textOf(s.meaning, lang).toLowerCase();
      if (meaning && meaning.length > 2 && defText.indexOf(meaning) >= 0) return false;
      return true;
    });
    const sameSlot = pool.filter((s) => slotOf(s) === slot);
    const source = sameSlot.length >= 3 ? sameSlot : pool;
    if (source.length < 3) return null;
    const distractors = pickDistinct(source, 3, (s) => s.word, [sense.word], rng);
    if (distractors.length < 3) return null;
    const choices = shuffle(
      [{ id: sense.id, label: sense.word, correct: true }].concat(
        distractors.map((s) => ({ id: s.id, label: s.word, correct: false }))
      ),
      rng
    );
    return {
      id: "term:" + sense.id + ":definition",
      kind: "definition_term",
      level: 2,
      nodeKey: "term:" + sense.id,
      strand: "produce",
      termId: sense.termId,
      senseId: sense.id,
      techId: sense.techniques[0] || null,
      prompt: { definition: definition, word: sense.word },
      choices: choices,
      correctId: sense.id,
      estimate: 22,
      feedback: {
        term: sense.word,
        meaning: sense.meaning,
        definition: definition,
        mnemonic: term.mnemonic || null
      }
    };
  }

  /* L2/L4 production: type the word from its meaning, or type the whole name
     from its translation. Nothing to pick from; a word bank is available as an
     accommodation, and the item is always skippable. */
  function makeTypeTerm(pack, sense, rng, lang) {
    const term = sense.term || pack.termById[sense.termId];
    if (!term || !sense.word) return null;
    const bank = shuffle(
      [sense.word].concat(
        pickDistinct(sameSlotPool(pack, sense, lang), 3, (s) => s.word, [sense.word], rng).map((s) => s.word)
      ),
      rng
    );
    return {
      id: "term:" + sense.id + ":type",
      kind: "type_term",
      level: 2,
      nodeKey: "term:" + sense.id,
      strand: "produce",
      termId: sense.termId,
      senseId: sense.id,
      techId: sense.techniques[0] || null,
      prompt: { meaning: sense.meaning, definition: term.definition || null },
      answerText: sense.word,
      bank: bank,
      estimate: 26,
      feedback: {
        term: sense.word,
        meaning: sense.meaning,
        definition: term.definition || null,
        mnemonic: term.mnemonic || null
      }
    };
  }

  function makeTypeName(pack, tech, rng, lang) {
    if (tech.parts.length < 2) return null;
    const words = tech.parts.map((part) => part.word);
    const used = new Set(words.map((word) => word.toLowerCase()));
    const distractors = pickDistinct(
      pack.senses.filter((sense) => sense.word && !used.has(sense.word.toLowerCase())),
      2,
      (sense) => sense.word,
      words,
      rng
    ).map((sense) => sense.word);
    return {
      id: "tech:" + tech.id + ":type",
      kind: "type_name",
      level: 4,
      nodeKey: "tech:" + tech.id,
      strand: "say",
      techId: tech.id,
      senseIds: tech.parts.map((part) => part.senseId),
      prompt: { translation: tech.translation, cue: tech.cue },
      answerText: tech.name,
      bank: shuffle(words.concat(distractors), rng),
      estimate: 34,
      feedback: {
        name: tech.name,
        translation: tech.translation,
        parts: tech.parts,
        cue: tech.cue
      }
    };
  }

  /* "Prove it": read a name you have not drilled by composing its meaning from
     its parts. The chips are meanings, so the learner is decoding, not
     recognising. */
  function makeDecodeItem(pack, tech, rng, lang) {
    const parts = tech.parts.slice(0, 4);
    if (parts.length < 2) return null;
    const correctChips = parts.map((part) => ({
      senseId: part.senseId,
      word: meaningText(part.meaning, lang) || part.word,
      termId: part.termId
    }));
    const used = new Set(correctChips.map((chip) => chip.senseId));
    const pool = pack.senses.filter((sense) => !used.has(sense.id) && meaningText(sense.meaning, lang));
    const distractors = pickDistinct(
      pool,
      Math.min(2, Math.max(1, 4 - correctChips.length)),
      (sense) => meaningText(sense.meaning, lang),
      correctChips.map((chip) => chip.word),
      rng
    ).map((sense) => ({
      senseId: sense.id,
      word: meaningText(sense.meaning, lang),
      termId: sense.termId
    }));
    return {
      id: "tech:" + tech.id + ":decode",
      kind: "decode_name",
      level: 6,
      nodeKey: "tech:" + tech.id,
      strand: "read",
      techId: tech.id,
      termIds: parts.map((part) => part.termId),
      senseIds: parts.map((part) => part.senseId),
      prompt: { name: tech.name, translation: tech.translation },
      chips: shuffle(correctChips.concat(distractors), rng),
      answer: correctChips.map((chip) => chip.senseId),
      estimate: 32,
      feedback: { name: tech.name, translation: tech.translation, parts: parts, cue: tech.cue }
    };
  }

  /* The honest measure of the promise: names whose every atom is known well. */
  function readableNames(pack, store, threshold) {
    const need = threshold || 2;
    return pack.techniques.filter(
      (tech) =>
        tech.parts.length > 0 &&
        tech.parts.every((part) => {
          const mastery = store.termMastery[part.senseId];
          return (
            mastery &&
            Math.max(mastery.recognize || 0, mastery.produce || 0, mastery.hear || 0) >= need
          );
        })
    );
  }

  /* Is one row "solid" (mastered)? A technique needs all four strands — read,
     say, see and apply — because the plan's definition of mastery is reading
     the name *and* producing it *and* recognising the form *and* recalling the
     cue. A form is a sequence, not a noun compound: it has no read/say strands,
     so it is scored on the two strands it actually exercises — recognise the
     form and order its sequence. Judging a form by the four-name rule is what
     made every form (and 6th dan) look permanently fragile. */
  function masterySolid(tech, mastery) {
    const m = mastery || {};
    if (tech && tech.kind === "form") {
      return (m.see || 0) >= 2 && (m.apply || 0) >= 2;
    }
    return (m.read || 0) >= 2 && (m.say || 0) >= 2 && (m.see || 0) >= 2 && (m.apply || 0) >= 2;
  }

  /* Where a failed answer is re-asked: two or three places ahead, so the
     learner meets two or three other items before the retry (errorless
     learning, not a red X then a wall). Returns the insertion index, or -1
     when a retry is not appropriate — an exam/proof/primer is a checkpoint,
     not a lesson, and one item is never retried twice in the same session. */
  function retryInsertAt(queue, index, options) {
    const opts = options || {};
    if (opts.exam || opts.proof || opts.primer) return -1;
    if (!Array.isArray(queue) || index < 0 || index >= queue.length) return -1;
    const item = queue[index];
    if (!item || item._retried) return -1;
    return Math.min(index + 3, queue.length);
  }

  /* -------- the map: names and words as connected nodes --------
     A name is a node joined to its words; a word is a node joined to the
     names that use it. Both views are derived from the same pack, so the map
     and the cards cannot disagree about what a name is built from. */

  function mapWordInfo(pack, termId) {
    const term = pack.termById[termId] || null;
    const words = [];
    const senses = new Map();
    const techIds = [];
    (pack.techniques || []).forEach((tech) => {
      if (tech.kind === "form" || !tech.parts.length) return;
      tech.parts.forEach((part) => {
        if (part.termId !== termId) return;
        if (part.word && words.indexOf(part.word) < 0) words.push(part.word);
        if (techIds.indexOf(tech.id) < 0) techIds.push(tech.id);
        if (!senses.has(part.senseId)) {
          senses.set(part.senseId, {
            senseId: part.senseId,
            word: part.word || termId,
            meaning: part.meaning || { en: "", es: "" },
            slot: part.slot || "other",
            techIds: []
          });
        }
        const sense = senses.get(part.senseId);
        if (sense.techIds.indexOf(tech.id) < 0) sense.techIds.push(tech.id);
      });
    });
    if (!senses.size) return null;
    const firstSense = senses.values().next().value;
    return {
      termId: termId,
      words: words,
      label: words.join(" / ") || termId,
      gloss: term ? term.term : words[0] || termId,
      meaning: term ? term.meaning : firstSense.meaning,
      definition: term && term.definition ? term.definition : null,
      note: term && term.note ? term.note : null,
      kana: term && term.kana ? term.kana : "",
      script: term && term.script ? term.script : "",
      senses: Array.from(senses.values()),
      techIds: techIds
    };
  }

  function mapNameInfo(pack, techId) {
    const tech = pack.techById[techId];
    if (!tech || tech.kind === "form" || !tech.parts.length) return null;
    const parts = tech.parts.map((part) => {
      const info = mapWordInfo(pack, part.termId);
      const senseList = info ? info.senses.map((sense) => ({
        senseId: sense.senseId,
        word: sense.word,
        meaning: sense.meaning
      })) : [];
      return {
        termId: part.termId,
        senseId: part.senseId,
        word: part.word,
        meaning: part.meaning,
        slot: part.slot || "other",
        gloss: info ? info.gloss : part.word,
        sharedCount: info ? info.techIds.length : 1,
        homonym: senseList.length > 1,
        senses: senseList
      };
    });
    const category = (pack.categories || []).find((entry) => entry.id === tech.categoryId) || null;
    return {
      id: tech.id,
      name: tech.name,
      translation: tech.translation,
      cue: tech.cue,
      keyPoints: tech.keyPoints,
      categoryId: tech.categoryId,
      categoryName: category ? category.name : "",
      categoryLabel: category ? category.label : null,
      gradeId: tech.gradeId,
      parts: parts
    };
  }

  function mapFold(value) {
    return String(value == null ? "" : value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .trim();
  }

  /* Search both node kinds from one box. Names score a little higher than
     words on an exact hit, the same as the rest of the app. */
  function mapSearch(pack, query, lang, grade) {
    const q = mapFold(query);
    if (!q) return [];
    const language = lang || "en";
    const scope = grade && grade !== "all" ? grade : null;
    const scoreText = (text) => {
      const value = mapFold(text);
      if (!value) return 0;
      if (value === q) return 100;
      if (value.indexOf(" ") > 0 && value.split(/\s+/).some((word) => word.indexOf(q) === 0)) return 80;
      if (value.indexOf(q) === 0) return 90;
      if (value.split(/\s+/).some((word) => word.indexOf(q) === 0)) return 70;
      if (value.indexOf(q) >= 0) return 45;
      return 0;
    };
    const results = [];
    const words = new Map();
    (pack.techniques || []).forEach((tech) => {
      if (tech.kind === "form" || !tech.parts.length) return;
      if (scope && tech.gradeId !== scope) return;
      tech.parts.forEach((part) => {
        if (!words.has(part.termId)) {
          const term = pack.termById[part.termId] || null;
          words.set(part.termId, {
            kind: "word",
            id: part.termId,
            aliases: [],
            label: part.word || part.termId,
            sub: term ? term.meaning : part.meaning || { en: "", es: "" },
            gloss: term ? term.term : part.word || part.word
          });
        }
        const entry = words.get(part.termId);
        if (part.word && entry.aliases.indexOf(part.word) < 0) entry.aliases.push(part.word);
      });
      let score = scoreText(tech.name);
      if (!score) score = Math.max(0, scoreText(textOf(tech.translation, language)) - 10);
      if (!score) {
        tech.parts.forEach((part) => {
          if (!score) score = Math.max(0, scoreText(part.word) - 20);
        });
      }
      if (score > 0) {
        results.push({
          kind: "name",
          id: tech.id,
          label: tech.name,
          sub: tech.translation,
          score: score + 5
        });
      }
    });
    words.forEach((entry) => {
      let score = 0;
      entry.aliases.forEach((alias) => {
        score = Math.max(score, scoreText(alias));
      });
      if (!score) score = Math.max(0, scoreText(entry.gloss) - 5);
      if (!score) score = Math.max(0, scoreText(textOf(entry.sub, language)) - 15);
      if (!score) return;
      entry.label = entry.aliases.length ? entry.aliases.join(" / ") : entry.label;
      results.push({
        kind: "word",
        id: entry.id,
        label: entry.label,
        sub: entry.sub,
        score: score
      });
    });
    return results
      .sort((a, b) => b.score - a.score || String(a.label).localeCompare(String(b.label)))
      .slice(0, 12);
  }

  /* A short session that only asks you to read names you have not drilled —
     the point of the whole thing. */
  function buildProofQueue(pack, store, options) {
    const opts = options || {};
    const grade = opts.grade || "all";
    const rng = opts.rng || Math.random;
    const lang = opts.lang || "en";
    const size = opts.size || 5;
    const start = grade === "start";
    const starterTechs = new Set((pack.starter && pack.starter.techniqueIds) || []);
    const techPool = pack.techniques.filter(
      (tech) =>
        tech.kind !== "form" &&
        (start ? starterTechs.has(tech.id) : grade === "all" || tech.gradeId === grade) &&
        tech.media.length &&
        tech.parts.length >= 2
    );
    const known = (senseId) => {
      const mastery = store.termMastery[senseId];
      return (
        mastery && Math.max(mastery.recognize || 0, mastery.produce || 0, mastery.hear || 0) >= 2
      );
    };
    const readable = techPool.filter((tech) => tech.parts.every((part) => known(part.senseId)));
    const unseen = readable.filter((tech) => !store.items["tech:" + tech.id]);
    const pool = unseen.length ? unseen : readable;
    const chosen = shuffle(pool, rng).slice(0, size);
    const items = [];
    chosen.forEach((tech) => {
      [makeDecodeItem(pack, tech, rng, lang), makeBuildItem(pack, tech, rng, lang), makeContrastItem(pack, tech, rng, lang)]
        .filter(Boolean)
        .forEach((item) => items.push(item));
    });
    return {
      items: interleaveBy(items, subjectKey),
      minutes: 0,
      open: false,
      estimate: 0,
      today: todayISO(),
      grade: grade,
      phases: uniquePhases(items),
      readable: readable.length,
      total: pack.techniques.length
    };
  }

  /* Say it out loud: the last modality. The learner produces the sound, then
     hears the model and self-assesses — the plan's rule is never to penalise
     an accent, so there is no recognition here. */
  function makeSayTerm(pack, sense, rng, lang) {
    const term = sense.term || pack.termById[sense.termId];
    if (!term || !sense.word) return null;
    return {
      id: "term:" + sense.id + ":say",
      kind: "say_term",
      level: 2,
      nodeKey: "term:" + sense.id,
      strand: "produce",
      termId: sense.termId,
      senseId: sense.id,
      techId: sense.techniques[0] || null,
      prompt: { meaning: sense.meaning, word: sense.word },
      answerText: sense.word,
      estimate: 22,
      feedback: { term: sense.word, meaning: sense.meaning, definition: term.definition || null }
    };
  }

  function makeSayName(pack, tech, rng, lang) {
    if (tech.parts.length < 2) return null;
    return {
      id: "tech:" + tech.id + ":say",
      kind: "say_name",
      level: 4,
      nodeKey: "tech:" + tech.id,
      strand: "say",
      techId: tech.id,
      senseIds: tech.parts.map((part) => part.senseId),
      prompt: { translation: tech.translation, name: tech.name },
      answerText: tech.name,
      estimate: 26,
      feedback: { name: tech.name, translation: tech.translation, parts: tech.parts, cue: tech.cue }
    };
  }

  /* ---------------- the steps of a technique (apply strand) ----------------
     The key points in data.js are an ordered procedure ("Kuzushi, Tsukuri,
     Kake…"), and the mistakes are the errors that break it. These items turn
     the text on the card into retrieval: what comes next, which step belongs,
     and which error is the real one. They grade the fourth mastery strand. */

  function sequenceStep(step, lang) {
    if (!step) return "";
    const attack = lang === "es" && step.attack_es ? step.attack_es : step.attack;
    const defence = lang === "es" && step.defence_es ? step.defence_es : step.defence;
    const note = lang === "es" && step.note_es ? step.note_es : step.note;
    const head = [attack, defence].filter(Boolean).join(" → ");
    const body = note ? head + " (" + note + ")" : head;
    return step.n ? step.n + " · " + body : body;
  }

  function stepsOf(tech, lang) {
    if (tech && tech.kind === "form" && Array.isArray(tech.sequence) && tech.sequence.length) {
      return tech.sequence.map((step) => sequenceStep(step, lang)).filter(Boolean);
    }
    const list = (tech && tech.keyPoints) || {};
    const steps = list[lang] || list.en || [];
    return Array.isArray(steps) ? steps.filter(Boolean) : [];
  }

  function mistakesOf(tech, lang) {
    const list = (tech && tech.mistakes) || {};
    const mistakes = list[lang] || list.en || [];
    return Array.isArray(mistakes) ? mistakes.filter(Boolean) : [];
  }

  function stepWords(text) {
    return String(text || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .split(/[^a-z0-9]+/)
      .filter((word) => word.length > 3);
  }

  /* A step from another technique that shares as little vocabulary as possible,
     so "which one does not belong?" has a defensible answer. A step with words
     the technique never uses beats a generic "follow uke down" line. */
  function distinctiveStep(partner, ownSteps, lang) {
    if (!partner) return "";
    const own = ownSteps.map((step) => new Set(stepWords(step)));
    let best = "";
    let bestScore = -Infinity;
    stepsOf(partner, lang).forEach((step) => {
      const words = stepWords(step);
      let overlap = 0;
      words.forEach((word) => {
        if (own.some((set) => set.has(word))) overlap += 1;
      });
      const exclusive = words.filter((word) => !own.some((set) => set.has(word))).length;
      const score = exclusive * 2 - overlap;
      if (score > bestScore) {
        bestScore = score;
        best = step;
      }
    });
    return bestScore > 0 ? best : "";
  }

  function stepPartner(pack, tech, lang) {
    const contrasts = (tech.contrastIds || [])
      .map((id) => pack.techById[id])
      .filter((item) => item && stepsOf(item, lang).length);
    const pool = contrasts.length
      ? contrasts
      : pack.techniques.filter(
          (item) => item.id !== tech.id && item.categoryId === tech.categoryId && stepsOf(item, lang).length
        );
    return pool[0] || null;
  }

  /* "What comes next?" — the sequence item. It uses the full step sentences, so
     it needs no extra content; the alternatives are a later step from the same
     technique and a step from its contrast partner. */
  function makeStepNext(pack, tech, rng, lang, forcedIndex) {
    const steps = stepsOf(tech, lang);
    if (steps.length < 3) return null;
    const index = forcedIndex != null
      ? Math.max(0, Math.min(forcedIndex, steps.length - 2))
      : Math.floor((rng || Math.random)() * (steps.length - 1));
    const current = steps[index];
    const next = steps[index + 1];
    const partner = stepPartner(pack, tech, lang);
    const otherSteps = steps.filter((step, i) => i !== index && i !== index + 1);
    const foreign = distinctiveStep(partner, steps, lang);
    const distractors = [];
    otherSteps.forEach((step) => {
      if (step && step !== next && distractors.length < 2) distractors.push(step);
    });
    if (distractors.length < 2 && foreign && foreign !== next && distractors.indexOf(foreign) < 0) {
      distractors.push(foreign);
    }
    if (distractors.length < 2) return null;
    const choices = shuffle(
      [
        { id: "next", label: next, correct: true },
        ...distractors.map((step, i) => ({
          id: "other:" + i,
          label: step,
          correct: false,
          sourceName: step === foreign && partner ? partner.name : tech.name
        }))
      ],
      rng
    );
    return {
      id: "tech:" + tech.id + ":stepnext:" + index,
      kind: "step_next",
      level: 4,
      nodeKey: "tech:" + tech.id,
      strand: "apply",
      techId: tech.id,
      prompt: {
        name: tech.name,
        translation: tech.translation,
        step: current,
        stepIndex: index,
        total: steps.length
      },
      choices: choices,
      correctId: "next",
      estimate: 24,
      feedback: {
        name: tech.name,
        translation: tech.translation,
        steps: steps,
        next: next,
        cue: tech.cue
      }
    };
  }

  /* "Which step does not belong?" — three real steps and one from the contrast
     technique. The literal "select what belongs" question, with one tap. */
  function makeStepOdd(pack, tech, rng, lang) {
    const steps = stepsOf(tech, lang);
    if (steps.length < 3) return null;
    const partner = stepPartner(pack, tech, lang);
    if (!partner) return null;
    const own = shuffle(steps, rng).slice(0, 3);
    const foreign = distinctiveStep(partner, steps, lang);
    if (!foreign || own.indexOf(foreign) >= 0) return null;
    const choices = shuffle(
      own
        .map((step, i) => ({ id: "step:" + i, label: step, correct: false }))
        .concat([{ id: "odd", label: foreign, correct: true, sourceName: partner.name }]),
      rng
    );
    return {
      id: "tech:" + tech.id + ":stepodd",
      kind: "step_odd",
      level: 4,
      nodeKey: "tech:" + tech.id,
      strand: "apply",
      techId: tech.id,
      prompt: { name: tech.name, translation: tech.translation },
      choices: choices,
      correctId: "odd",
      estimate: 24,
      feedback: {
        name: tech.name,
        translation: tech.translation,
        steps: steps,
        odd: foreign,
        sourceName: partner.name,
        cue: tech.cue
      }
    };
  }

  /* "Which is a common mistake?" — the real error among the technique's own
     correct steps. This is the "what not to do" retrieval. */
  function makeMistakeItem(pack, tech, rng, lang) {
    const steps = stepsOf(tech, lang);
    const mistakes = mistakesOf(tech, lang);
    if (steps.length < 3 || !mistakes.length) return null;
    const mistake = shuffle(mistakes, rng)[0];
    const own = shuffle(steps, rng).slice(0, 3);
    const choices = shuffle(
      [{ id: "mistake", label: mistake, correct: true }].concat(
        own.map((step, i) => ({ id: "step:" + i, label: step, correct: false }))
      ),
      rng
    );
    return {
      id: "tech:" + tech.id + ":mistake",
      kind: "mistake_pick",
      level: 4,
      nodeKey: "tech:" + tech.id,
      strand: "apply",
      techId: tech.id,
      prompt: { name: tech.name, translation: tech.translation },
      choices: choices,
      correctId: "mistake",
      estimate: 24,
      feedback: {
        name: tech.name,
        translation: tech.translation,
        steps: steps,
        mistake: mistake,
        cue: tech.cue
      }
    };
  }

  /* One apply item per technique per session, chosen by the strand's mastery:
     sequence first, then the mistake, then the odd step. */
  function makeApplyItem(pack, tech, rng, lang, store) {
    const mastery = (store && store.mastery && store.mastery[tech.id]) || {};
    const level = mastery.apply || 0;
    const order =
      level <= 0
        ? [makeStepNext, makeMistakeItem, makeStepOdd]
        : level === 1
          ? [makeMistakeItem, makeStepNext, makeStepOdd]
          : [makeStepOdd, makeMistakeItem, makeStepNext];
    for (const factory of order) {
      const item = factory(pack, tech, rng, lang);
      if (item) return item;
    }
    return null;
  }

  /* A belt checkpoint: a fixed set of names and words from one belt, with no
     teaching cards. It is a test, not a lesson. */
  function buildExamQueue(pack, store, options) {
    const opts = options || {};
    const grade = opts.grade || "all";
    const rng = opts.rng || Math.random;
    const lang = opts.lang || "en";
    const count = opts.count || 5;
    const techPool = pack.techniques.filter(
      (tech) =>
        tech.kind !== "form" &&
        (grade === "all" || tech.gradeId === grade) &&
        tech.media.length &&
        tech.parts.length >= 2
    );
    const formPool = grade !== "all"
      ? pack.techniques.filter(
          (tech) => tech.kind === "form" && tech.gradeId === grade && tech.sequence.length
        )
      : [];
    const techIds = new Set(techPool.map((tech) => tech.id));
    const sensePool = pack.senses.filter((sense) => sense.techniques.some((id) => techIds.has(id)));
    const items = [];
    shuffle(techPool, rng)
      .slice(0, count)
      .forEach((tech) => {
        const frame = makeTechItem(pack, tech, "frame_name", rng, lang);
        if (frame) items.push(frame);
        const name = makeTechItem(pack, tech, "name_frame", rng, lang);
        if (name) items.push(name);
        const apply = makeApplyItem(pack, tech, rng, lang, store);
        if (apply) items.push(apply);
      });
    /* A form checkpoint asks the sequence, not the noun compound. */
    formPool.forEach((form) => {
      const frame = makeTechItem(pack, form, "frame_name", rng, lang);
      if (frame) items.push(frame);
      formSequenceItems(pack, form, rng, lang, Math.max(6, count)).forEach((item) => items.push(item));
    });
    shuffle(sensePool, rng)
      .slice(0, count)
      .forEach((sense) => {
        items.push(makeTermItem(pack, sense, "term_meaning", rng, lang));
        items.push(makeTermItem(pack, sense, "meaning_term", rng, lang));
      });
    const clean = items.filter(Boolean);
    return {
      items: interleaveBy(clean, subjectKey),
      minutes: 0,
      open: false,
      estimate: 0,
      today: todayISO(),
      grade: grade,
      phases: uniquePhases(clean),
      passMark: 0.8
    };
  }

  /* A form is not a name; it may still teach the words in its title and ask
     the next step of its sequence. These helpers are only called when a grade
     is explicitly selected, so a kyu lesson can never pull in a dan form. */
  function formWordSenses(pack, form) {
    const literal = String(form.literal || "");
    const out = [];
    literal.split("+").forEach((raw) => {
      const match = raw.trim().match(/^(.+?)\s*\((.+)\)$/);
      const word = match ? match[1].trim() : raw.trim();
      if (!word) return;
      const key = word.toLowerCase().split("/")[0].trim();
      const term = pack.terms.find(
        (entry) =>
          entry.term.toLowerCase() === key ||
          entry.term.toLowerCase().split(/[/\s]+/).filter(Boolean).indexOf(key) >= 0
      );
      if (!term) return;
      const sense = pack.senses.find((entry) => entry.id === term.id);
      if (sense && out.indexOf(sense) < 0) out.push(sense);
    });
    return out;
  }

  function formSequenceItems(pack, form, rng, lang, count) {
    const steps = stepsOf(form, lang);
    if (steps.length < 3) return [];
    const total = Math.min(count || 2, steps.length - 1);
    const wanted = [];
    for (let i = 0; i < total; i += 1) {
      wanted.push(Math.floor((i + 0.5) * (steps.length - 1) / total));
    }
    const seen = new Set();
    return wanted
      .filter((index) => {
        if (seen.has(index)) return false;
        seen.add(index);
        return true;
      })
      .map((index) => makeStepNext(pack, form, rng, lang, index))
      .filter(Boolean);
  }

  /* "All grades" is a scope, not a starting level. Resolve it to the first
     grade with unseen names, and to the first grade for a new profile. */
  function startGrade(pack, store) {
    if (!pack || !pack.grades || !pack.grades.length) return null;
    const grades = pack.grades.slice().sort((a, b) => (a.order || 0) - (b.order || 0));
    const items = (store && store.items) || {};
    const mastery = (store && store.mastery) || {};
    const started = Object.keys(items).length > 0 || Object.keys(mastery).length > 0;
    if (!started) return grades[0].id;
    for (const grade of grades) {
      const pool = pack.techniques.filter(
        (tech) => tech.gradeId === grade.id && tech.kind !== "form"
      );
      if (pool.some((tech) => !items["tech:" + tech.id])) return grade.id;
    }
    return grades[grades.length - 1].id;
  }

  function makeItem(pack, target, kind, rng, lang) {    if (kind === "teach_term") return makeTeachTerm(pack, target);
    if (kind === "teach_tech") return makeTeachTech(pack, target);
    if (kind === "teach_rule") return makeTeachRule(pack, target);
    if (kind === "teach_orient") return makeTeachOrient(pack);
    if (kind === "definition_term") return makeDefinitionItem(pack, target, rng, lang);
    if (kind === "type_term") return makeTypeTerm(pack, target, rng, lang);
    if (kind === "type_name") return makeTypeName(pack, target, rng, lang);
    if (kind === "say_term") return makeSayTerm(pack, target, rng, lang);
    if (kind === "say_name") return makeSayName(pack, target, rng, lang);
    if (kind === "step_next") return makeStepNext(pack, target, rng, lang);
    if (kind === "step_odd") return makeStepOdd(pack, target, rng, lang);
    if (kind === "mistake_pick") return makeMistakeItem(pack, target, rng, lang);
    if (kind === "name_category") return makeCategoryItem(pack, target, rng, lang);
    if (kind === "parse_name") return makeParseItem(pack, target, rng, lang);
    if (kind === "predict_meaning") return makePredictItem(pack, target, rng, lang);
    if (kind === "contrast_name") return makeContrastItem(pack, target, rng, lang);
    if (kind === "build_name") return makeBuildItem(pack, target, rng, lang);
    if (kind === "name_frame" || kind === "frame_name") return makeTechItem(pack, target, kind, rng, lang);
    return makeTermItem(pack, target, kind, rng, lang);
  }

  function buildQueue(pack, store, options) {
    const opts = options || {};
    const minutes = opts.minutes == null ? 10 : opts.minutes;
    const grade = opts.grade || "all";
    const rng = opts.rng || (opts.seed != null ? rngFromSeed(opts.seed) : Math.random);
    const lang = opts.lang || "en";
    const today = opts.today || todayISO();
    const start = grade === "start";
    const starterTerms = new Set((pack.starter && pack.starter.termIds) || []);
    const starterTechs = new Set((pack.starter && pack.starter.techniqueIds) || []);
    const techPool = start
      ? pack.techniques.filter((tech) => starterTechs.has(tech.id))
      : pack.techniques.filter(
          (tech) => tech.kind !== "form" && (grade === "all" || tech.gradeId === grade)
        );
    const formPool = grade !== "all" && grade !== "start"
      ? pack.techniques.filter((tech) => tech.kind === "form" && tech.gradeId === grade)
      : [];
    const mediaPool = techPool.filter((tech) => tech.media && tech.media.length);
    const techIds = new Set(techPool.map((tech) => tech.id));
    const sensePool = start
      ? pack.senses.filter(
          (sense) =>
            sense.techniques.some((id) => techIds.has(id)) || starterTerms.has(sense.termId)
        )
      : pack.senses.filter(
          (sense) => sense.techniques.some((id) => techIds.has(id))
        );
    const dueSenses = sensePool.filter((sense) => isDue(store.items["term:" + sense.id], today));
    const dueTechs = mediaPool.filter((tech) => isDue(store.items["tech:" + tech.id], today));
    const newSenses = sensePool.filter((sense) => !store.items["term:" + sense.id]);
    const newTechs = mediaPool.filter((tech) => !store.items["tech:" + tech.id]);

    /* A lesson selected on the dashboard (a shared lesson or the learner's own
       picks) is the lesson: its techniques get the whole spine first. The cap
       keeps a five- or ten-minute session to one technique, a fifteen-minute
       one to two; the rest wait for the next session. */
    const requested = Array.isArray(opts.focusTechIds) ? opts.focusTechIds : [];
    const lessonCap = minutes === 0 ? 8 : Math.max(1, Math.floor(minutes / 6));
    /* A focused lesson may be a named technique or a form; a form is taught by
       its words and sequence, never by an invented name. */
    const selectedTechs = requested
      .map((id) => pack.techById[id])
      .filter(
        (tech) =>
          tech &&
          (tech.kind === "form"
            ? Boolean(tech.sequence && tech.sequence.length)
            : tech.parts.length)
      )
      .slice(0, lessonCap);
    const lessonTechs = selectedTechs.filter((tech) => tech.kind !== "form");
    const lessonForms = selectedTechs.filter((tech) => tech.kind === "form");
    const hasLesson = selectedTechs.length > 0;
    const lessonTechSet = new Set(lessonTechs.map((tech) => tech.id));
    const lessonSenseSet = new Set();
    lessonTechs.forEach((tech) => {
      tech.parts.forEach((part) => lessonSenseSet.add(part.senseId));
    });
    lessonForms.forEach((form) => {
      formWordSenses(pack, form).forEach((sense) => lessonSenseSet.add(sense.id));
    });
    const freeDueSenses = dueSenses.filter((sense) => !lessonSenseSet.has(sense.id));
    const freeDueTechs = dueTechs.filter((tech) => !lessonTechSet.has(tech.id));
    const freeNewSenses = newSenses.filter((sense) => !lessonSenseSet.has(sense.id));
    const freeNewTechs = newTechs.filter((tech) => !lessonTechSet.has(tech.id));

    /* Items are gathered per act, then interleaved inside each act so the same
       word or technique never comes round twice in a row. The act order is the
       lesson spine and is preserved. */
    const acts = { orient: [], words: [], combine: [], techniques: [], produce: [], read: [] };
    const seen = new Set();
    let phase = "words";
    let inFocus = false;

    /* A lesson has a spine: the words, then combining them into a name, then
       the techniques those names belong to. Every item is stamped with the act
       it belongs to, so the screen can show the learner where they are. */
    function phaseFor(kind, fallback) {
      if (kind === "teach_orient" || kind === "name_category") return "orient";
      if (kind === "teach_rule" || kind === "build_name") return "combine";
      if (kind === "teach_tech" || kind === "name_frame" || kind === "frame_name") return "techniques";
      if (kind === "step_next" || kind === "step_odd" || kind === "mistake_pick") return "techniques";
      if (
        kind === "type_name" ||
        kind === "type_term" ||
        kind === "say_name" ||
        kind === "say_term"
      ) {
        return "produce";
      }
      if (kind === "parse_name" || kind === "predict_meaning" || kind === "contrast_name" || kind === "decode_name") {
        return "read";
      }
      if (
        kind === "teach_term" ||
        kind === "term_meaning" ||
        kind === "meaning_term" ||
        kind === "definition_term" ||
        kind === "audio_term"
      ) {
        return "words";
      }
      return fallback;
    }

    function add(item) {
      if (!item || seen.has(item.id)) return;
      seen.add(item.id);
      const act = phaseFor(item.kind, phase);
      item.phase = act;
      if (inFocus) item.focus = true;
      (acts[act] || acts.words).push(item);
    }
    function addTerm(sense, kind) {
      add(makeItem(pack, sense, kind, rng, lang));
    }
    function addTech(tech, kind) {
      add(makeItem(pack, tech, kind, rng, lang));
    }
    function addApply(tech) {
      add(makeApplyItem(pack, tech, rng, lang, store));
    }

    /* The full treatment for one selected technique: its words, the rule and
       the build, the card with the steps, the frame, the step/mistake question,
       then reading and production. One retrieval per atom keeps the lesson
       lean enough for a short session. */
    function addLessonTech(tech, first) {
      tech.parts.forEach((part) => {
        const sense = pack.senses.find((entry) => entry.id === part.senseId);
        if (!sense) return;
        const term = sense.term || pack.termById[sense.termId];
        const state = store.items["term:" + sense.id];
        if (!state) {
          addTerm(sense, "teach_term");
          addTerm(sense, term && term.definition ? "definition_term" : "term_meaning");
        } else {
          addTerm(sense, term && term.definition ? "definition_term" : "term_meaning");
        }
      });
      const rule = grammarRuleFor(pack, tech);
      if (rule) add(makeTeachRule(pack, rule));
      addTech(tech, "build_name");
      addTech(tech, "teach_tech");
      addTech(tech, "frame_name");
      addApply(tech);
      addTech(tech, "parse_name");
      addTech(tech, "predict_meaning");
      if (first) addTech(tech, "contrast_name");
      const state = store.items["tech:" + tech.id];
      if (state && (state.reps || 0) >= 1) addTech(tech, "type_name");
      if (state && store.settings.audio !== false) addTech(tech, "say_name");
    }

    if (hasLesson) {
      inFocus = true;
      lessonTechs.forEach((tech, index) => addLessonTech(tech, index === 0));
      if (lessonForms.length) {
        phase = "words";
        lessonForms.forEach((form) => {
          formWordSenses(pack, form)
            .slice(0, 4)
            .forEach((sense) => {
              addTerm(sense, "teach_term");
              addTerm(sense, "term_meaning");
            });
        });
        phase = "techniques";
        lessonForms.forEach((form) => {
          addTech(form, "teach_tech");
          formSequenceItems(pack, form, rng, lang, 2).forEach(add);
        });
      }
      inFocus = false;
    } else if ((start || grade === "all") && Object.keys(store.items).length === 0) {
      /* The very first lesson opens with the primer: the words, then how they
         join, then a whole name, before a single question is asked. */
      primerItems(pack).forEach(add);
    }

    /* Review comes after the selected lesson, so nothing recent is buried. */
    shuffle(freeDueSenses, rng).slice(0, 3).forEach((sense) => addTerm(sense, "term_meaning"));
    shuffle(freeDueSenses.filter((sense) => !sense.ambiguous), rng)
      .slice(0, 1)
      .forEach((sense) => addTerm(sense, "audio_term"));

    /* A selected lesson still leaves room for the foundations. One new starter
       word rides along; when the source is the app, the normal word budget
       applies instead. */
    const foundationSenses = hasLesson
      ? shuffle(freeNewSenses.filter((sense) => starterTerms.has(sense.termId)), rng).slice(0, 1)
      : [];
    foundationSenses.forEach((sense) => {
      addTerm(sense, "teach_term");
      addTerm(sense, "term_meaning");
    });

    const size = hasLesson ? { words: 0, techs: 0 } : planSize(minutes);
    const focusSenseCount = size.words;
    const focusTechCount = size.techs;
    const starterSenseOrder = start
      ? (pack.starter && pack.starter.termIds || [])
          .map((termId) => freeNewSenses.find((sense) => sense.termId === termId))
          .filter(Boolean)
      : [];
    const orderedNewSenses = start
      ? starterSenseOrder.concat(
          freeNewSenses.filter((sense) => starterSenseOrder.indexOf(sense) < 0)
        )
      : shuffle(freeNewSenses.filter((sense) => starterTerms.has(sense.termId)), rng).concat(
          shuffle(freeNewSenses.filter((sense) => !starterTerms.has(sense.termId)), rng)
        );
    const focusSenses = orderedNewSenses.slice(0, focusSenseCount);
    focusSenses.forEach((sense) => {
      addTerm(sense, "teach_term");
      addTerm(sense, "term_meaning");
      /* One act of production on first sight — from the definition when there
         is one, otherwise from the gloss. The other directions come back in
         review, so first exposure stays lean and the session can cover more. */
      const entry = sense.term || pack.termById[sense.termId];
      addTerm(sense, entry && entry.definition ? "definition_term" : "meaning_term");
    });

    /* Spaced retrieval: pull a couple of due words back out of memory. */
    shuffle(freeDueSenses, rng)
      .slice(0, 2)
      .forEach((sense) => addTerm(sense, "definition_term"));

    /* Prefer techniques built from the words in this lesson (plus anything
       already met), so the lesson joins up instead of wandering. A selected
       lesson does not also pull in normal new names. */
    const knownSenseIds = new Set(Object.keys(store.termMastery));
    focusSenses.forEach((sense) => knownSenseIds.add(sense.id));
    foundationSenses.forEach((sense) => knownSenseIds.add(sense.id));
    lessonTechs.forEach((tech) => tech.parts.forEach((part) => knownSenseIds.add(part.senseId)));
    lessonForms.forEach((form) => {
      formWordSenses(pack, form).forEach((sense) => knownSenseIds.add(sense.id));
    });
    if (!hasLesson && (start || grade === "all") && Object.keys(store.items).length === 0) {
      primerItems(pack).forEach((item) => {
        if (item.kind === "teach_term") knownSenseIds.add(item.senseId);
      });
    }
    const starterTechOrder = start
      ? (pack.starter && pack.starter.techniqueIds || [])
          .map((techId) => freeNewTechs.find((tech) => tech.id === techId))
          .filter(Boolean)
      : [];
    const orderedNewTechs = start
      ? starterTechOrder.concat(
          freeNewTechs.filter((tech) => starterTechOrder.indexOf(tech) < 0)
        )
      : shuffle(freeNewTechs.filter((tech) => starterTechs.has(tech.id)), rng).concat(
          shuffle(freeNewTechs.filter((tech) => !starterTechs.has(tech.id)), rng)
        );
    const matchedTechs = orderedNewTechs.filter((tech) =>
      tech.parts.every((part) => knownSenseIds.has(part.senseId))
    );
    const normalNewTechs = hasLesson
      ? []
      : start
        ? orderedNewTechs.slice(0, focusTechCount)
        : matchedTechs
            .concat(orderedNewTechs.filter((tech) => matchedTechs.indexOf(tech) < 0))
            .slice(0, focusTechCount);

    /* Act 2 — Combine. Build a name out of the words that were just met, so
       the learner sees the words snap together into something real. The
       selected lesson already added its own builds; this is the app's plan. */
    if (!hasLesson) {
      phase = "combine";
      const subsetTechs = shuffle(
        techPool.filter(
          (tech) => tech.parts.length >= 2 && tech.parts.every((part) => knownSenseIds.has(part.senseId))
        ),
        rng
      );
      const combineTechs = (subsetTechs.length ? subsetTechs : normalNewTechs).slice(
        0,
        minutes === 0 ? 2 : 1
      );
      combineTechs.forEach((tech) => {
        const rule = grammarRuleFor(pack, tech);
        if (rule) add(makeTeachRule(pack, rule));
        addTech(tech, "build_name");
      });
    }

    /* Act 3 — Techniques. Bind the names to their frames. Due reviews still
       run; new names only when the app is the source. */
    phase = "techniques";
    shuffle(freeDueTechs, rng).slice(0, 3).forEach((tech) => addTech(tech, "frame_name"));
    shuffle(freeDueTechs, rng).slice(0, 2).forEach((tech) => addTech(tech, "name_frame"));
    /* Keep the fourth strand alive on reviews: one due technique whose steps
       or mistakes are still weak gets an apply item. */
    const applyDue = shuffle(
      freeDueTechs.filter((tech) => (((store.mastery[tech.id] || {}).apply) || 0) < 2),
      rng
    )[0];
    if (applyDue) addApply(applyDue);
    if (!hasLesson) {
      normalNewTechs.forEach((tech) => {
        addTech(tech, "teach_tech");
        addTech(tech, "frame_name");
        addApply(tech);
      });
      const contrastTechs = shuffle(mediaPool.filter((tech) => tech.contrastIds && tech.contrastIds.length), rng);
      if (contrastTechs.length) addTech(contrastTechs[0], "frame_name");
    }

    /* Act 4 — Produce. Only for material that has been practised at least once,
       so typing is a hard-but-fair retrieval, never a wall. */
    if (!hasLesson) {
      phase = "produce";
      shuffle(
        techPool.filter((tech) => {
          const state = store.items["tech:" + tech.id];
          return (
            state &&
            (state.reps || 0) >= 1 &&
            tech.parts.length >= 2 &&
            tech.parts.every((part) => knownSenseIds.has(part.senseId))
          );
        }),
        rng
      )
        .slice(0, minutes === 0 ? 2 : 1)
        .forEach((tech) => addTech(tech, "type_name"));
      shuffle(
        sensePool.filter((sense) => {
          const state = store.items["term:" + sense.id];
          const term = sense.term || pack.termById[sense.termId];
          return state && (state.reps || 0) >= 1 && term && term.definition;
        }),
        rng
      )
        .slice(0, 1)
        .forEach((sense) => addTerm(sense, "type_term"));

      /* Pronunciation, when sound is on: say it before you hear the model. */
      if (store.settings.audio !== false) {
        shuffle(
          techPool.filter((tech) => store.items["tech:" + tech.id] && tech.parts.length >= 2),
          rng
        )
          .slice(0, 1)
          .forEach((tech) => addTech(tech, "say_name"));
        shuffle(sensePool.filter((sense) => store.items["term:" + sense.id]), rng)
          .slice(0, 2)
          .forEach((sense) => addTerm(sense, "say_term"));
      }
    }

    /* Act 5 — Read. The payoff: split a name into its pieces, read a name you
       have never drilled, and tell a minimal pair apart. The selected lesson
       already added its own read items. */
    if (!hasLesson) {
      phase = "read";
      const readCount = minutes === 0 ? 3 : minutes >= 15 ? 3 : 2;
      shuffle(techPool.filter((tech) => tech.parts.filter((part) => part.word).length >= 2), rng)
        .slice(0, 1)
        .forEach((tech) => addTech(tech, "parse_name"));
      shuffle(
        techPool.filter(
          (tech) =>
            tech.parts.length >= 2 &&
            tech.parts.every((part) => knownSenseIds.has(part.senseId)) &&
            textOf(tech.translation, lang)
        ),
        rng
      )
        .slice(0, readCount)
        .forEach((tech) => addTech(tech, "predict_meaning"));
      const contrastPool = shuffle(
        mediaPool.filter((tech) => tech.contrastIds && tech.contrastIds.length),
        rng
      );
      if (contrastPool.length) addTech(contrastPool[0], "contrast_name");
    }

    /* A selected grade's forms are not names: teach the words in the title,
       then ask the sequence. Dan 6 has no other rows, so this is its lesson.
       A focused lesson supplies its own forms above and does not also import
       the grade's forms. */
    if (formPool.length && !hasLesson) {
      phase = "words";
      formPool.forEach((form) => {
        formWordSenses(pack, form).slice(0, 4).forEach((sense) => {
          addTerm(sense, "teach_term");
          addTerm(sense, "term_meaning");
        });
      });
      phase = "techniques";
      formPool.forEach((form) => {
        addTech(form, "teach_tech");
        formSequenceItems(pack, form, rng, lang, 2).forEach(add);
      });
    }

    function assemble() {
      const out = [];
      ["orient", "words", "combine", "techniques", "produce", "read"].forEach((act) => {
        const list = acts[act];
        const focus = list.filter((item) => item.focus);
        const rest = list.filter((item) => !item.focus);
        out.push(...interleaveBy(focus, subjectKey), ...interleaveBy(rest, subjectKey));
      });
      return out;
    }

    let items = assemble();
    /* A brand-new learner can otherwise get a very short first lesson. */
    if (!hasLesson && items.length < 6) {
      shuffle(sensePool, rng).slice(0, 4).forEach((sense) => addTerm(sense, "term_meaning"));
      shuffle(mediaPool, rng).slice(0, 4).forEach((tech) => addTech(tech, "frame_name"));
      items = assemble();
    }

    const budget = minutes ? minutes * 60 : Infinity;
    /* New material yields to the acts that close a lesson: a short session
       should still end by reading names, not stop mid-word. A selected
       lesson's items are never dropped. */
    const droppable = { words: true, techniques: true };
    const trimmed = [];
    let spent = 0;
    for (const item of items) {
      const over = minutes && spent + item.estimate > budget && trimmed.length >= 6;
      if (over && !item.focus && droppable[item.phase]) continue;
      trimmed.push(item);
      spent += item.estimate;
    }
    const finalItems = separateAdjacent(trimmed, subjectKey);
    return {
      items: finalItems,
      minutes: minutes,
      open: !minutes,
      estimate: spent,
      today: today,
      grade: grade,
      phases: uniquePhases(finalItems),
      focus: hasLesson
        ? {
            ids: selectedTechs.map((tech) => tech.id),
            names: selectedTechs.map((tech) => tech.name),
            total: opts.focusTotal == null ? requested.length : opts.focusTotal,
            title: opts.focusLabel || "",
            source: opts.focusSource || ""
          }
        : null,
      sourceKey: opts.sourceKey || ""
    };
  }

  function uniquePhases(items) {
    const order = ["orient", "words", "combine", "techniques", "produce", "read"];
    const present = new Set(items.map((item) => item.phase));
    return order.filter((phase) => present.has(phase));
  }

  /* A small deterministic generator, so "today's lesson" is the same lesson all
     day and only changes when the learner asks for another one. */
  function hashSeed(text) {
    let h = 2166136261;
    const str = String(text);
    for (let i = 0; i < str.length; i += 1) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return h >>> 0;
  }

  function rngFromSeed(seed) {
    let s = hashSeed(seed);
    return function () {
      s = (s + 0x6d2b79f5) >>> 0;
      let t = s;
      t = Math.imul(t ^ (t >>> 15), t | 1);
      t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  /* How much new material a session of this length should bring. Longer
     lessons move faster; that is what choosing a length should mean. */
  function planSize(minutes) {
    if (minutes === 0) return { words: 12, techs: 12 };
    if (minutes <= 5) return { words: 1, techs: 1 };
    if (minutes <= 10) return { words: 3, techs: 3 };
    if (minutes <= 15) return { words: 5, techs: 5 };
    return { words: 8, techs: 8 };
  }

  /* What the session is made of: which words and names are new, and which are
     review. Counted by subject — a word asked four ways still counts once. */
  function sessionMix(store, items) {
    const newWords = new Set();
    const reviewWords = new Set();
    const newNames = new Set();
    const reviewNames = new Set();
    (items || []).forEach((item) => {
      if (item.senseId) {
        (store.items["term:" + item.senseId] ? reviewWords : newWords).add(item.senseId);
      }
      if (item.techId) {
        (store.items["tech:" + item.techId] ? reviewNames : newNames).add(item.techId);
      }
    });
    return {
      newWords: newWords.size,
      reviewWords: reviewWords.size,
      newNames: newNames.size,
      reviewNames: reviewNames.size
    };
  }

  /* What an item is *about*: a word or a technique. Practice on one subject
     should be spaced by the others, not stacked. */
  function subjectKey(item) {
    return item.senseId || item.techId || (item.teach && item.teach.id) || item.nodeKey || item.id;
  }

  /* Round-robin across subjects: one item from each in turn. First-seen order
     is kept, so a taught word still comes before the questions about it. */
  function interleaveBy(items, keyOf) {
    if (items.length < 3) return items.slice();
    const order = [];
    const buckets = new Map();
    items.forEach((item) => {
      const key = keyOf(item);
      if (!buckets.has(key)) {
        buckets.set(key, []);
        order.push(key);
      }
      buckets.get(key).push(item);
    });
    if (order.length < 2) return items.slice();
    const out = [];
    let remaining = items.length;
    while (remaining > 0) {
      for (let i = 0; i < order.length; i += 1) {
        const bucket = buckets.get(order[i]);
        if (bucket.length) {
          out.push(bucket.shift());
          remaining -= 1;
        }
      }
    }
    return out;
  }

  /* Round-robin can still leave a run of one subject when the groups are
     uneven. Swap within the same act (never across the act boundary) until no
     two neighbours share a subject. */
  function separateAdjacent(items, keyOf) {
    const out = items.slice();
    for (let i = 1; i < out.length; i += 1) {
      if (keyOf(out[i]) !== keyOf(out[i - 1])) continue;
      for (let j = i + 1; j < out.length && out[j].phase === out[i].phase; j += 1) {
        if (keyOf(out[j]) !== keyOf(out[i]) && keyOf(out[j]) !== keyOf(out[i - 1])) {
          const swap = out[i];
          out[i] = out[j];
          out[j] = swap;
          break;
        }
      }
    }
    return out;
  }

  /* The pool of named techniques a scope can schedule. Forms are excluded here
     and everywhere a lesson is built: a form has no atoms and never gets a
     `tech:` schedule entry, so counting it would invent work that no session
     can clear. */
  function scopedTechs(pack, grade) {
    if (grade === "start") {
      const starterTechs = new Set((pack.starter && pack.starter.techniqueIds) || []);
      return pack.techniques.filter((tech) => starterTechs.has(tech.id));
    }
    return pack.techniques.filter(
      (tech) => tech.kind !== "form" && (grade === "all" || tech.gradeId === grade)
    );
  }

  /* The senses a scope can schedule: named-technique atoms first, then — for a
     selected dan grade — the words in its forms' titles. "All grades" leaves
     forms out, exactly like the queue builder. */
  function scopedSenses(pack, techPool, grade) {
    const starterTerms = new Set((pack.starter && pack.starter.termIds) || []);
    const techIds = new Set(techPool.map((tech) => tech.id));
    const senses = pack.senses.filter(
      (sense) =>
        sense.techniques.some((id) => techIds.has(id)) ||
        (grade === "start" && starterTerms.has(sense.termId))
    );
    if (grade !== "all" && grade !== "start") {
      pack.techniques
        .filter((tech) => tech.kind === "form" && tech.gradeId === grade)
        .forEach((form) => {
          formWordSenses(pack, form).forEach((sense) => {
            if (senses.indexOf(sense) < 0) senses.push(sense);
          });
        });
    }
    return senses;
  }

  function countDue(pack, store, grade, today) {
    const day = today || todayISO();
    const techPool = scopedTechs(pack, grade);
    const sensePool = scopedSenses(pack, techPool, grade);
    let total = 0;
    sensePool.forEach((sense) => {
      if (isDue(store.items["term:" + sense.id], day)) total += 1;
    });
    techPool.forEach((tech) => {
      if (isDue(store.items["tech:" + tech.id], day)) total += 1;
    });
    return total;
  }

  function countNew(pack, store, grade) {
    const techPool = scopedTechs(pack, grade);
    const sensePool = scopedSenses(pack, techPool, grade);
    let total = 0;
    sensePool.forEach((sense) => {
      if (!store.items["term:" + sense.id]) total += 1;
    });
    techPool.forEach((tech) => {
      if (!store.items["tech:" + tech.id]) total += 1;
    });
    return total;
  }

  function validate(pack) {
    const errors = [];
    const stats = { techniques: 0, forms: 0, terms: 0, senses: 0, parts: 0, contrasts: 0, families: 0, starter: 0 };
    if (!pack) return { ok: false, errors: ["No pack"], stats: stats };
    stats.techniques = pack.techniques.length;
    stats.forms = pack.techniques.filter((tech) => tech.kind === "form").length;
    stats.terms = pack.terms.length;
    stats.senses = pack.senses.length;
    stats.families = pack.families.length;
    const ids = new Set();
    pack.techniques.forEach((tech) => {
      if (ids.has(tech.id)) errors.push("duplicate technique: " + tech.id);
      ids.add(tech.id);
      if (!tech.parts.length && tech.kind !== "form") errors.push("no parts: " + tech.id);
      if (tech.kind === "form" && tech.parts.length) errors.push("form has learned atoms: " + tech.id);
      if (tech.kind === "form" && !(tech.sequence || []).length) {
        errors.push("form has no sequence: " + tech.id);
      }
      tech.parts.forEach((part) => {
        stats.parts += 1;
        if (!part.termId) errors.push("no term: " + tech.id);
        if (!pack.termById[part.termId] && !part.meaning) {
          errors.push("unresolved term: " + tech.id + " " + part.word);
        }
      });
      const knownFamily = pack.families.some((family) => family.id === tech.familyId);
      const knownCategory = pack.categories.some((category) => category.id === tech.familyId);
      if (tech.familyId && !knownFamily && !knownCategory) {
        errors.push("unknown family: " + tech.id + " " + tech.familyId);
      }
    });
    ((pack.starter && pack.starter.termIds) || []).forEach((id) => {
      stats.starter += 1;
      if (!pack.termById[id]) errors.push("starter term missing: " + id);
    });
    ((pack.starter && pack.starter.techniqueIds) || []).forEach((id) => {
      stats.starter += 1;
      if (!pack.techById[id]) errors.push("starter technique missing: " + id);
    });
    pack.terms.forEach((term) => {
      (term.confusedWith || []).forEach((cid) => {
        if (!pack.termById[cid]) errors.push("confusedWith target missing: " + term.id + " -> " + cid);
      });
    });
    const primer = pack.primer || {};
    (primer.ruleIds || []).forEach((id) => {
      if (!(pack.grammar || []).some((rule) => rule.id === id)) {
        errors.push("primer rule missing: " + id);
      }
    });
    (primer.termIds || []).forEach((id) => {
      if (!pack.termById[id]) errors.push("primer term missing: " + id);
    });
    (primer.techniqueIds || []).forEach((id) => {
      if (!pack.techById[id]) errors.push("primer technique missing: " + id);
    });
    stats.contrasts = pack.techniques.reduce((total, tech) => total + (tech.contrastIds || []).length, 0) / 2;
    return { ok: errors.length === 0, errors: errors, stats: stats };
  }

  /* ---------------- exports ---------------- */

  const Core = {
    PACK: PACK,
    GRAPH: GRAPH,
    slug: slug,
    techCode: techCode,
    todayISO: todayISO,
    addDays: addDays,
    daysBetween: daysBetween,
    Scheduler: Scheduler,
    buildFromAtlas: buildFromAtlas,
    normalizePack: normalizePack,
    buildPack: buildPack,
    buildGraph: buildGraph,
    buildSenses: buildSenses,
    parseParts: parseParts,
    makeItem: makeItem,
    correctChoiceLabel: correctChoiceLabel,
    makeTeachTerm: makeTeachTerm,
    makeTeachTech: makeTeachTech,
    makeTeachRule: makeTeachRule,
    makeTeachOrient: makeTeachOrient,
    makeDefinitionItem: makeDefinitionItem,
    makeTypeTerm: makeTypeTerm,
    makeTypeName: makeTypeName,
    matchTyped: matchTyped,
    normalizeAnswer: normalizeAnswer,
    makeCategoryItem: makeCategoryItem,
    makeParseItem: makeParseItem,
    makePredictItem: makePredictItem,
    makeContrastItem: makeContrastItem,
    makeStepNext: makeStepNext,
    makeBuildItem: makeBuildItem,
    makeSequenceItem: makeStepNext,
    formWordSenses: formWordSenses,
    formSequenceItems: formSequenceItems,
    startGrade: startGrade,
    makeStepOdd: makeStepOdd,
    makeMistakeItem: makeMistakeItem,
    makeApplyItem: makeApplyItem,
    stepsOf: stepsOf,
    mistakesOf: mistakesOf,
    grammarRuleFor: grammarRuleFor,
    primerItems: primerItems,
    normalizeCategories: normalizeCategories,
    buildQueue: buildQueue,
    lessonId: lessonId,
    normalizeLesson: normalizeLesson,
    addLesson: addLesson,
    updateLesson: updateLesson,
    removeLesson: removeLesson,
    selectLesson: selectLesson,
    orderFocusTechs: orderFocusTechs,
    selectedLessonContext: selectedLessonContext,
    lessonCodeFromInput: lessonCodeFromInput,
    sessionMix: sessionMix,
    buildProofQueue: buildProofQueue,
    buildExamQueue: buildExamQueue,
    readableNames: readableNames,
    masterySolid: masterySolid,
    retryInsertAt: retryInsertAt,
    mapWordInfo: mapWordInfo,
    mapNameInfo: mapNameInfo,
    mapSearch: mapSearch,
    makeDecodeItem: makeDecodeItem,
    rngFromSeed: rngFromSeed,
    planSize: planSize,
    countDue: countDue,
    countNew: countNew,
    validate: validate,
    createStore: createStore,
    loadStore: loadStore,
    saveStore: saveStore,
    migrateKnown: migrateKnown,
    serialize: serialize,
    deserialize: deserialize,
    forgetSenses: forgetSenses,
    forgetTechnique: forgetTechnique,
    resetProgress: resetProgress,
    compactProgress: compactProgress,
    markTermKnown: markTermKnown,
    markTechniqueKnown: markTechniqueKnown,
    captureSession: captureSession,
    restoreSessionSnapshot: restoreSessionSnapshot,
    isDue: isDue
  };

  global.ATLAS_LEARN_CORE = Core;
  if (typeof module !== "undefined" && module.exports) module.exports = Core;
  if (typeof document === "undefined") return;

  /* ======================================================================
     UI
     ====================================================================== */

  const $ = (selector, root) => (root || document).querySelector(selector);
  const $$ = (selector, root) => Array.from((root || document).querySelectorAll(selector));
  const app = () => global.ATLAS_APP || {};
  const t = (key, vars) => (app().t ? app().t(key, vars) : key);
  const esc = (value) =>
    String(value == null ? "" : value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  const thumbOf = (src) =>
    /\.jpe?g$/i.test(String(src || "")) ? String(src).replace(/\.jpe?g$/i, ".thumb.jpg") : src;
  const thumbFallback = (src) => ` onerror="this.onerror=null;this.src='${esc(src)}'"`;
  const lang = () => (app().getLang ? app().getLang() : "es");
  const loc = (obj, field) => textOf(obj ? obj[field] : "", lang());
  const listOf = (obj, field) => {
    const value = obj ? obj[field] : null;
    if (Array.isArray(value)) return value;
    if (value && typeof value === "object") return value[lang()] || value.en || value.es || [];
    return [];
  };
  const slotLabel = (slot) => {
    const key = "slot." + (slot || "other");
    const label = t(key);
    return label === key ? String(slot || "").replace(/-/g, " ") : label;
  };
  const cleanGloss = (value) => String(value == null ? "" : value).trim().replace(/[.,;:]+$/, "");

  /* The words two examples have in common — the part that stays put when you
     change one word of the name. */
  function sharedWords(examples) {
    if (!examples.length) return [];
    const first = examples[0].parts.map((part) => part.word);
    return first.filter((word) => examples.every((ex) => ex.parts.some((part) => part.word === word)));
  }
  const speak = (text) => {
    if (app().speak) app().speak(text);
  };

  let store = null;
  let session = { active: false };
  let planned = null;
  let lessonSheetMode = "source";
  let lessonPick = new Set();
  let lessonPickQuery = "";
  let lessonPickGrade = "";
  let lessonPickCategory = "";
  let lessonDraftTitle = "";
  let lessonDraftTeacher = "";
  let lessonDraftDate = "";
  let lessonDraftNote = "";
  let lessonNotice = "";
  let lessonTeachOnly = false;
  let lessonEditId = null;
  let lessonViewId = null;
  let lessonSearchTimer = null;
  let pendingLesson = null;
  let pendingKnown = new Set();
  let todayPick = new Set();
  let todayQuery = "";
  let todaySearchTimer = null;
  let todaySavedId = null;

  /* ---------------- resuming an unfinished session ---------------- */

  function readSavedSession() {
    const storage = getStorage();
    if (!storage) return null;
    let raw = null;
    try {
      raw = storage.getItem(SESSION_KEY);
    } catch (_) {
      return null;
    }
    if (!raw) return null;
    try {
      const restored = restoreSessionSnapshot(JSON.parse(raw));
      if (restored && !(restored.index >= restored.queue.length && !restored.open)) {
        return restored;
      }
      try {
        storage.removeItem(SESSION_KEY);
      } catch (_e) {
        /* private mode */
      }
    } catch (_) {
      try {
        storage.removeItem(SESSION_KEY);
      } catch (_e) {
        /* private mode */
      }
    }
    return null;
  }

  function clearSavedSession() {
    const storage = getStorage();
    if (!storage) return;
    try {
      storage.removeItem(SESSION_KEY);
    } catch (_) {
      /* private mode */
    }
  }

  function persistSession() {
    const storage = getStorage();
    if (!storage) return;
    if (!session || !session.active || session.finished) {
      if (session && session.finished) clearSavedSession();
      return;
    }
    const snapshot = captureSession(session);
    const finished =
      !snapshot ||
      snapshot.queue.length === 0 ||
      (snapshot.index >= snapshot.queue.length && !snapshot.open) ||
      (snapshot.index === 0 && snapshot.total === 0);
    if (finished) {
      clearSavedSession();
      return;
    }
    try {
      storage.setItem(SESSION_KEY, JSON.stringify(snapshot));
    } catch (_) {
      /* private mode or a full quota: the session still works in memory */
    }
  }

  function confirmReplaceSavedSession() {
    if (!readSavedSession()) return true;
    return confirm(t("learn.resumeReplaced"));
  }

  function showSessionOverlay() {
    document.body.classList.add("is-learning");
    const overlay = $("#learn-session");
    if (overlay) overlay.hidden = false;
    renderPhaseBar();
    renderMix();
    renderCurrent();
  }

  function resumeSavedSession() {
    const saved = readSavedSession();
    if (!saved) {
      renderDashboard();
      renderToday();
      return;
    }
    session = saved;
    showSessionOverlay();
  }

  function resumableTitle(saved) {
    if (saved.primer) return t("learn.resumePrimer");
    if (saved.proof) return t("learn.resumeProof");
    if (saved.exam) return t("learn.resumeExam");
    if (saved.label) return saved.label;
    const source = saved.focus && saved.focus.source;
    if (source === "manual") return t("learn.sourceManual");
    if (source === "app") return t("learn.sourceApp");
    if (source === "start") return t("learn.sourceStart");
    return t("learn.resumeLesson");
  }

  function renderResumeCard() {
    const saved = readSavedSession();
    if (!saved) return "";
    const total = saved.queue.length;
    const done = Math.min(saved.index, total);
    const pct = total ? Math.round((done / total) * 100) : 0;
    return (
      '<section class="learn-resume" aria-label="' +
      esc(t("learn.resumeEyebrow")) +
      '">' +
      '<div class="learn-resume-copy">' +
      '<p class="eyebrow">' +
      esc(t("learn.resumeEyebrow")) +
      "</p>" +
      '<h3 class="learn-resume-title">' +
      esc(resumableTitle(saved)) +
      "</h3>" +
      '<p class="learn-resume-meta">' +
      esc(t("learn.resumeProgress", { n: done, total: total })) +
      "</p>" +
      "</div>" +
      '<div class="learn-resume-bar" aria-hidden="true"><i style="width:' +
      pct +
      '%"></i></div>' +
      '<div class="learn-resume-actions">' +
      '<button type="button" class="primary big" data-learn-resume>' +
      esc(t("learn.resume")) +
      "</button>" +
      '<button type="button" class="ghost" data-learn-resume-discard>' +
      esc(t("learn.resumeDiscard")) +
      "</button>" +
      "</div></section>"
    );
  }

  function applySettings() {
    if (!store) return;
    const settings = store.settings;
    document.documentElement.style.setProperty("--learn-scale", String(settings.textScale || 1));
    document.documentElement.setAttribute("data-reduce-motion", settings.reduceMotion ? "true" : "false");
  }

  function learningStats() {
    let atoms = 0;
    let names = 0;
    let techniques = 0;
    let applied = 0;
    Object.keys(store.termMastery).forEach((key) => {
      const mastery = store.termMastery[key];
      if (Math.max(mastery.recognize || 0, mastery.produce || 0, mastery.hear || 0) >= 2) atoms += 1;
    });
    Object.keys(store.mastery).forEach((key) => {
      const mastery = store.mastery[key];
      if ((mastery.read || 0) >= 2) names += 1;
      if ((mastery.see || 0) >= 2) techniques += 1;
      if ((mastery.apply || 0) >= 2) applied += 1;
    });
    return { atoms: atoms, names: names, techniques: techniques, applied: applied };
  }

  function speakBtn(text) {
    return (
      '<button type="button" class="learn-speak" data-learn-speak="' +
      esc(text) +
      '" aria-label="' +
      esc(t("speak")) +
      '" title="' +
      esc(t("speak")) +
      '">🔊</button>'
    );
  }

  /* The Learn plan can be the selected belt, the foundations, or a lesson.
     The header belt still selects the grading target; the starting-out source
     only changes what the next lesson teaches. */
  function learnGrade() {
    if (store && store.settings && store.settings.lessonSource === "start") return "start";
    const selected = app().getGrade ? app().getGrade() : "all";
    if (selected === "all" && PACK && store) return startGrade(PACK, store) || "all";
    return selected;
  }

  /* ---------------- Today (the landing view) ----------------
     The first screen is a single question: what did you train today? Pick
     the techniques, save the class on this device, and share its recap. */

  function formatTodayHeading() {
    try {
      return new Intl.DateTimeFormat(lang() === "es" ? "es-ES" : "en-GB", {
        weekday: "long",
        day: "numeric",
        month: "long"
      }).format(new Date());
    } catch (_) {
      return "";
    }
  }

  function sortedLessonsByDate() {
    return Object.keys(store.lessons || {})
      .map((id) => store.lessons[id])
      .filter(Boolean)
      .sort((a, b) => {
        const da = String(a.date || "");
        const db = String(b.date || "");
        if (da !== db) return da < db ? 1 : -1;
        return (b.createdAt || 0) - (a.createdAt || 0);
      });
  }

  function todayVisibleTechs() {
    const query = todayQuery.trim();
    if (query) {
      const ranked = PACK.techniques
        .map((tech, index) => ({ tech: tech, index: index, score: lessonSearchScore(tech, query) }))
        .filter((entry) => entry.score > 0)
        .sort((a, b) => b.score - a.score || a.index - b.index)
        .slice(0, 6);
      return { label: t("today.results"), techs: ranked.map((entry) => entry.tech) };
    }
    const recent = [];
    sortedLessonsByDate().forEach((lesson) => {
      (lesson.techIds || []).forEach((id) => {
        if (recent.length < 5 && recent.indexOf(id) < 0 && PACK.techById[id]) recent.push(id);
      });
    });
    if (recent.length) {
      return { label: t("today.recent"), techs: recent.map((id) => PACK.techById[id]) };
    }
    const grade = app().getGrade ? app().getGrade() : "all";
    const pool = PACK.techniques.filter((tech) => grade === "all" || tech.gradeId === grade);
    return { label: t("today.suggested"), techs: (pool.length ? pool : PACK.techniques).slice(0, 5) };
  }

  function todayRowHtml(tech) {
    const picked = todayPick.has(tech.id);
    const thumb = tech.media && tech.media[0];
    return (
      '<button type="button" class="today-row' +
      (picked ? " is-picked" : "") +
      '" data-today-pick="' +
      esc(tech.id) +
      '" aria-pressed="' +
      picked +
      '">' +
      (thumb
        ? '<span class="today-row-thumb"><img src="' +
          esc(thumbOf(thumb.src)) +
          '"' +
          thumbFallback(thumb.src) +
          ' alt="" loading="lazy"></span>'
        : '<span class="today-row-thumb" aria-hidden="true"></span>') +
      '<span class="today-row-text"><b>' +
      esc(tech.name) +
      "</b><i>" +
      esc(textOf(tech.translation, lang())) +
      "</i></span>" +
      '<span class="today-row-check" aria-hidden="true">' +
      (picked ? "✓" : "") +
      "</span></button>"
    );
  }

  function renderTodayPickList() {
    const host = $("#today-pick-list");
    if (!host) return;
    const visible = todayVisibleTechs();
    const label = $("#today-list-label");
    if (label) label.textContent = visible.label;
    host.innerHTML = visible.techs.length
      ? visible.techs.map(todayRowHtml).join("")
      : '<p class="today-empty">' + esc(t("today.empty")) + "</p>";
  }

  function renderTodaySelected() {
    const chips = $("#today-chips");
    const count = $("#today-count");
    if (count) {
      count.textContent = todayPick.size
        ? t(todayPick.size === 1 ? "today.countOne" : "today.count", { n: todayPick.size })
        : "";
    }
    if (chips) {
      const ids = Array.from(todayPick);
      chips.hidden = ids.length === 0;
      chips.innerHTML = ids
        .map((id) => {
          const tech = PACK.techById[id];
          if (!tech) return "";
          return (
            '<button type="button" class="today-chip" data-today-remove="' +
            esc(id) +
            '" aria-label="' +
            esc(t("today.remove", { name: tech.name })) +
            '">' +
            esc(tech.name) +
            '<span aria-hidden="true">×</span></button>'
          );
        })
        .join("");
    }
    $$("[data-today-save]").forEach((save) => {
      save.disabled = todayPick.size === 0;
      save.setAttribute("aria-disabled", String(todayPick.size === 0));
    });
  }

  function toggleTodayPick(id) {
    if (!id || !PACK.techById[id]) return;
    if (todayPick.has(id)) {
      todayPick.delete(id);
    } else {
      if (todayPick.size >= MAX_CLASS_TECHS) {
        alert(t("learn.lessonMax"));
        return;
      }
      todayPick.add(id);
    }
    const row = document.querySelector('[data-today-pick="' + id + '"]');
    const on = todayPick.has(id);
    if (row) {
      row.classList.toggle("is-picked", on);
      row.setAttribute("aria-pressed", String(on));
      const check = row.querySelector(".today-row-check");
      if (check) check.textContent = on ? "✓" : "";
    }
    renderTodaySelected();
  }

  function removeTodayPick(id) {
    if (!id) return;
    todayPick.delete(id);
    const row = document.querySelector('[data-today-pick="' + id + '"]');
    if (row) {
      row.classList.remove("is-picked");
      row.setAttribute("aria-pressed", "false");
      const check = row.querySelector(".today-row-check");
      if (check) check.textContent = "";
    }
    renderTodaySelected();
  }

  function renderTodayPicker() {
    return (
      '<section class="today-pane" aria-labelledby="today-pick-title">' +
      '<div class="today-pane-head">' +
      '<h3 id="today-pick-title">' +
      esc(t("today.pickTitle")) +
      "</h3>" +
      '<span class="today-count" id="today-count"></span>' +
      "</div>" +
      '<div class="search-wrap today-search">' +
      '<span class="search-icon" aria-hidden="true">⌕</span>' +
      '<input id="today-search" type="search" autocomplete="off" placeholder="' +
      esc(t("today.searchPlaceholder")) +
      '" aria-label="' +
      esc(t("today.searchLabel")) +
      '" value="' +
      esc(todayQuery) +
      '">' +
      '<button type="button" class="search-clear" data-clear="today-search" aria-label="' +
      esc(t("search.clear")) +
      '"' +
      (todayQuery ? "" : " hidden") +
      ">" +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"></path></svg>' +
      "</button></div>" +
      '<div class="today-chips" id="today-chips" hidden></div>' +
      '<p class="today-list-label" id="today-list-label"></p>' +
      '<div class="today-list" id="today-pick-list"></div>' +
      '<div class="today-save-actions">' +
      '<button type="button" class="primary big" data-today-save="share" disabled aria-disabled="true">' +
      esc(t("today.saveShare")) +
      "</button>" +
      '<button type="button" class="ghost" data-today-save="save" disabled aria-disabled="true">' +
      esc(t("today.save")) +
      "</button>" +
      "</div>" +
      '<p class="today-fineprint">' +
      esc(t("today.fineprint")) +
      "</p></section>"
    );
  }

  function renderTodaySaved(lesson) {
    const techs = (lesson.techIds || []).map((id) => PACK.techById[id]).filter(Boolean);
    const rows = techs
      .map((tech) => {
        const thumb = tech.media && tech.media[0];
        return (
          "<li>" +
          (thumb
            ? '<img class="today-saved-thumb" src="' +
              esc(thumbOf(thumb.src)) +
              '"' +
              thumbFallback(thumb.src) +
              ' alt="" loading="lazy">'
            : '<span class="today-saved-thumb" aria-hidden="true"></span>') +
          '<span class="today-saved-text"><b>' +
          esc(tech.name) +
          "</b><i>" +
          esc(textOf(tech.translation, lang())) +
          "</i></span></li>"
        );
      })
      .join("");
    return (
      '<section class="today-pane today-pane-saved" aria-live="polite">' +
      '<p class="eyebrow">' +
      esc(t("today.savedEyebrow")) +
      "</p>" +
      '<h3 class="today-saved-title">' +
      esc(lessonTitleOf(lesson)) +
      "</h3>" +
      '<p class="today-saved-meta">' +
      esc(t("learn.sourceCount", { n: techs.length })) +
      "</p>" +
      '<div class="today-saved-actions">' +
      '<button type="button" class="primary big" data-today-share="' +
      esc(lesson.id) +
      '">' +
      esc(t("today.share")) +
      "</button>" +
      '<button type="button" class="ghost" data-today-study="' +
      esc(lesson.id) +
      '">' +
      esc(t("today.study")) +
      "</button>" +
      "</div>" +
      (techs.length > 4
        ? '<details class="today-saved-details"><summary>' +
          esc(t("today.seeAll", { n: techs.length })) +
          '</summary><ul class="today-saved-list">' +
          rows +
          "</ul></details>"
        : '<ul class="today-saved-list">' + rows + "</ul>") +
      '<button type="button" class="learn-link today-again" data-today-more>' +
      esc(t("today.more")) +
      "</button>" +
      "</section>"
    );
  }

  function renderTodayHistory() {
    const lessons = sortedLessonsByDate();
    const rows = lessons
      .map((lesson) => {
        const label = lessonTitleOf(lesson);
        const parts = lessonDateParts(lesson.date);
        const meta = [
          lesson.title ? formatLessonDate(lesson.date) : "",
          lesson.teacher,
          t("learn.sourceCount", { n: (lesson.techIds || []).length })
        ]
          .filter(Boolean)
          .join(" · ");
        return (
          '<div class="today-lesson">' +
          '<button type="button" class="today-lesson-main" data-today-study="' +
          esc(lesson.id) +
          '" aria-label="' +
          esc(t("today.studyAria", { title: label })) +
          '">' +
          '<span class="today-date"><b>' +
          esc(parts.weekday) +
          "</b><span>" +
          esc(parts.day) +
          "</span><i>" +
          esc(parts.month) +
          "</i></span>" +
          '<span class="today-lesson-text"><b>' +
          esc(label) +
          "</b><i>" +
          esc(meta) +
          "</i></span></button>" +
          '<div class="today-lesson-actions">' +
          '<button type="button" class="learn-link" data-today-view="' +
          esc(lesson.id) +
          '">' +
          esc(t("teach.view")) +
          "</button>" +
          '<button type="button" class="learn-link" data-learn-lesson-share="' +
          esc(lesson.id) +
          '">' +
          esc(t("learn.lessonShare")) +
          "</button>" +
          '<button type="button" class="learn-link learn-link-danger" data-learn-lesson-delete="' +
          esc(lesson.id) +
          '">' +
          esc(t("teach.delete")) +
          "</button>" +
          "</div></div>"
        );
      })
      .join("");
    return (
      '<section class="today-history" aria-labelledby="today-history-title">' +
      '<div class="today-history-head">' +
      '<div><p class="eyebrow">' +
      esc(t("today.historyEyebrow", { n: lessons.length })) +
      "</p>" +
      '<h3 id="today-history-title">' +
      esc(t("today.historyTitle")) +
      "</h3></div></div>" +
      (rows
        ? '<div class="today-lessons">' + rows + "</div>"
        : '<p class="today-empty">' + esc(t("today.emptyHistory")) + "</p>") +
      "</section>"
    );
  }

  function renderToday() {
    const host = $("#today-dash");
    if (!host || !store || !PACK) return;
    if (todaySavedId && !(store.lessons && store.lessons[todaySavedId])) todaySavedId = null;
    const savedLesson = todaySavedId ? store.lessons[todaySavedId] : null;
    host.innerHTML =
      '<header class="today-top">' +
      '<p class="eyebrow">' +
      esc(formatTodayHeading()) +
      "</p>" +
      "<h2>" +
      esc(t("today.title")) +
      "</h2>" +
      '<p class="today-lede">' +
      esc(t("today.lede")) +
      "</p></header>" +
      renderResumeCard() +
      (savedLesson ? renderTodaySaved(savedLesson) : renderTodayPicker()) +
      renderTodayHistory();
    if (!savedLesson) {
      renderTodayPickList();
      renderTodaySelected();
    }
  }

  function saveTodayClass() {
    const ids = Array.from(todayPick)
      .filter((id) => PACK.techById[id])
      .slice(0, MAX_CLASS_TECHS);
    if (!ids.length) return null;
    const day = todayISO();
    const existing = Object.keys(store.lessons || {})
      .map((id) => store.lessons[id])
      .filter(Boolean)
      .find((lesson) => lesson.origin === "self" && lesson.date === day);
    let saved = null;
    let skipped = false;
    if (existing) {
      const merged = existing.techIds.slice();
      ids.forEach((id) => {
        if (merged.indexOf(id) >= 0) return;
        if (merged.length < MAX_CLASS_TECHS) merged.push(id);
        else skipped = true;
      });
      saved = updateLesson(store, existing.id, { techIds: merged });
    } else {
      saved = addLesson(store, {
        id: lessonId({ title: "", date: day, techIds: ids, teacher: "" }),
        title: "",
        date: day,
        teacher: "",
        techIds: ids,
        note: "",
        createdAt: Date.now(),
        origin: "self"
      });
    }
    if (!saved) return null;
    saved.origin = "self";
    store.settings.lessonSource = "shared";
    store.settings.lessonIds = [saved.id];
    saveStore(store);
    todayPick = new Set();
    todayQuery = "";
    todaySavedId = saved.id;
    lessonNotice = t("learn.lessonCreated", { title: lessonTitleOf(saved) });
    renderDashboard();
    renderTeach();
    renderToday();
    if (skipped) alert(t("learn.lessonMax"));
    return saved;
  }

  function studyLessonById(id) {
    const lesson = store.lessons && store.lessons[id];
    if (!lesson) return;
    store.settings.lessonSource = "shared";
    store.settings.lessonIds = [id];
    saveStore(store);
    lessonNotice = "";
    renderDashboard();
    renderToday();
    openClassStudy();
  }

  /* The teacher's own page: /teach. It is a real view with a way back, not a
     sheet that disappears. */
  function renderTeach() {
    const host = $("#teach-dash");
    if (!host || !store) return;
    const teacher = store.settings.teacher || "";
    const lessons = Object.keys(store.lessons || {})
      .map((id) => store.lessons[id])
      .filter(Boolean)
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    const cards = lessons
      .map((lesson) => {
        const label = lesson.title || t("teach.class");
        const parts = lessonDateParts(lesson.date);
        const meta = [lesson.teacher, t("learn.sourceCount", { n: lesson.techIds.length })]
          .filter(Boolean)
          .join(" · ");
        return (
          '<div class="teach-lesson">' +
          '<div class="teach-date"><b>' +
          esc(parts.weekday) +
          "</b><span>" +
          esc(parts.day) +
          "</span><i>" +
          esc(parts.month) +
          "</i></div>" +
          '<div class="teach-lesson-text"><b>' +
          esc(label) +
          "</b><i>" +
          esc(meta) +
          "</i></div>" +
          '<div class="teach-lesson-actions">' +
          '<button type="button" class="learn-link" data-learn-lesson-view="' +
          esc(lesson.id) +
          '">' +
          esc(t("teach.view")) +
          "</button>" +
          '<button type="button" class="learn-link" data-learn-lesson-share="' +
          esc(lesson.id) +
          '">' +
          esc(t("learn.lessonShare")) +
          "</button>" +
          '<button type="button" class="learn-link learn-link-danger" data-learn-lesson-delete="' +
          esc(lesson.id) +
          '">' +
          esc(t("teach.delete")) +
          "</button>" +
          "</div></div>"
        );
      })
      .join("");
    host.innerHTML =
      '<div class="teach-head">' +
      '<p class="eyebrow">' +
      esc(t("teach.eyebrow")) +
      "</p>" +
      "<h2>" +
      esc(t("teach.title")) +
      "</h2>" +
      '<p class="lede">' +
      esc(t("teach.lede")) +
      "</p>" +
      "</div>" +
      '<div class="teach-card">' +
      '<p class="teach-who">' +
      esc(teacher ? t("teach.who", { name: teacher }) : t("teach.whoEmpty")) +
      "</p>" +
      '<button type="button" class="primary big" data-learn-teach>' +
      '<span class="teach-plus" aria-hidden="true">+</span> ' +
      esc(t("teach.share")) +
      "</button>" +
      '<div class="teach-actions">' +
      '<button type="button" class="ghost" data-learn-back-learn>' +
      esc(t("teach.back")) +
      "</button>" +
      "</div>" +
      "</div>" +
      '<div class="teach-library">' +
      '<p class="eyebrow">' +
      esc(t("teach.library")) +
      (lessons.length ? " · " + lessons.length : "") +
      "</p>" +
      (cards
        ? '<div class="teach-lessons">' + cards + "</div>"
        : '<p class="learn-sheet-note">' + esc(t("teach.empty")) + "</p>") +
      "</div>";
  }

  function currentLessonContext() {
    const context = selectedLessonContext(store, PACK);
    if (context.source === "shared" && context.lessons.length === 1 && !context.label) {
      context.label = lessonTitleOf(context.lessons[0]);
    }
    return context;
  }

  function classStudied(id) {
    if (!store || !id) return false;
    /* An explicit class mark wins, so tapping a practised technique can take it
       back out of the class list. Practising it again clears the explicit mark. */
    if (store.studied && Object.prototype.hasOwnProperty.call(store.studied, id)) {
      return Boolean(store.studied[id]);
    }
    return Boolean(store.items["tech:" + id] || store.mastery[id]);
  }

  function classStudiedCount(context) {
    const ids = (context && context.ids) || [];
    return ids.filter((id) => classStudied(id)).length;
  }

  function classIsComplete(context) {
    const ids = (context && context.ids) || [];
    return ids.length > 0 && ids.every((id) => classStudied(id));
  }

  function toggleClassStudied(id) {
    if (!store || !id) return;
    store.studied = store.studied || {};
    store.studied[id] = classStudied(id) ? false : Date.now();
    saveStore(store);
  }

  function finishClass() {
    const context = currentLessonContext();
    if (context.source !== "shared") return;
    const title = context.lessons.length === 1 ? lessonTitleOf(context.lessons[0]) : "";
    store.settings.lessonSource = "app";
    store.settings.lessonIds = [];
    saveStore(store);
    lessonNotice = t("learn.classComplete", { title: title || t("learn.classStudyTitle") });
    renderDashboard();
    renderToday();
  }

  /* The guide is the map; the dashboard is the drill. Keep the map visible
     instead of burying it among secondary links. */
  function renderGuideBanner() {
    return (
      '<section class="learn-guide-banner">' +
      '<div class="learn-guide-banner-copy">' +
      '<p class="learn-guide-banner-eyebrow">' +
      esc(t("guide.footer")) +
      "</p>" +
      "<h3>" +
      esc(t("guide.bannerTitle")) +
      "</h3>" +
      "<p>" +
      esc(t("guide.bannerBody")) +
      "</p>" +
      "</div>" +
      '<div class="learn-guide-banner-action">' +
      '<a class="primary learn-guide-banner-cta" href="./guide.html?lang=' +
      encodeURIComponent(lang()) +
      '">' +
      esc(t("guide.bannerCta")) +
      " →</a>" +
      '<span class="learn-guide-banner-meta">' +
      esc(t("guide.bannerMeta")) +
      "</span>" +
      "</div>" +
      "</section>"
    );
  }

  /* The dashboard is a lesson plan, not a menu. It builds the next lesson
     first and shows exactly what it will cover, so Start holds no surprises. */
  function renderDashboard() {
    const host = $("#learn-dash");
    if (!host || !PACK || !store) return;
    const legacy = $("#learn-legacy");
    if (legacy) legacy.hidden = true;
    const context = currentLessonContext();
    const grade = context.source === "start" ? "start" : app().getGrade ? app().getGrade() : "all";
    const today = todayISO();
    const due = countDue(PACK, store, grade, today);
    const stats = learningStats();
    const minutes = store.settings.minutes;
    const open = minutes === 0;

    /* One lesson per day and belt, so the plan is stable and only changes when
       the learner asks for another one. A selected lesson or manual pick is
       the source: its techniques are the lesson, not an add-on. */
    const sourceKey = context.source + "|" + context.ids.join(",");
    const seed = [PACK.id, grade, today, store.settings.lessonSeed || 0].join("|");
    planned = buildQueue(PACK, store, {
      minutes: minutes,
      grade: grade,
      lang: lang(),
      seed: seed,
      focusTechIds: context.ids,
      focusLabel: context.label,
      focusSource: context.source,
      focusTotal: context.total,
      sourceKey: sourceKey
    });
    const heroTitle =
      context.source === "start"
        ? t("learn.heroStart")
        : planned.focus
          ? t("learn.heroFocus", {
              name: planned.focus.title || planned.focus.names[0] || t("learn.lessonFocus")
            })
          : t("learn.heroTitle");

    const lengthButtons = [5, 10, 15, 20]
      .map(
        (n) =>
          '<button type="button" class="learn-length' +
          (n === minutes ? " active" : "") +
          '" data-learn-minutes="' +
          n +
          '" aria-pressed="' +
          (n === minutes) +
          '">' +
          n +
          "</button>"
      )
      .join("");

    /* A frame from the focus technique gives the plan a visual anchor. */
    let heroTech = null;
    if (planned.focus && planned.focus.ids && planned.focus.ids.length) {
      heroTech = PACK.techById[planned.focus.ids[0]] || null;
    }
    if (!heroTech) {
      const techItem = (planned.items || []).find((item) => item.techId && PACK.techById[item.techId]);
      if (techItem) heroTech = PACK.techById[techItem.techId];
    }
    const heroFrames = heroTech && Array.isArray(heroTech.media) ? heroTech.media : [];
    const heroIndex = heroFrames.length
      ? Math.max(0, Math.min((heroTech.hero || 1) - 1, heroFrames.length - 1))
      : 0;
    const heroMain = heroFrames[heroIndex];
    const heroVisual = heroFrames.length
      ? '<div class="learn-hero-visual">' +
        '<figure class="learn-hero-frame">' +
        '<img src="' + esc(thumbOf(heroMain.src)) + '"' + thumbFallback(heroMain.src) + ' alt="" loading="lazy">' +
        "</figure>" +
        (heroFrames.length > 1
          ? '<div class="learn-hero-strip">' +
            heroFrames
              .slice(0, 3)
              .map(
                (frame) =>
                  '<figure><img src="' + esc(thumbOf(frame.src)) + '"' + thumbFallback(frame.src) + ' alt="" loading="lazy"></figure>'
              )
              .join("") +
            "</div>"
          : "") +
        '<p class="learn-hero-caption"><b>' +
        esc(heroTech.name) +
        "</b> · " +
        esc(heroFrames.length + " " + t("browse.frames")) +
        "</p>" +
        "</div>"
      : "";
    const heroClass = heroVisual ? "learn-hero has-visual" : "learn-hero";

    /* The plan is the substance, so it leads. One action, then quiet details. */
    const hero =
      '<section class="' + heroClass + '" aria-labelledby="learn-hero-title">' +
      '<div class="learn-hero-copy">' +
      '<p class="eyebrow">' +
      esc(t("learn.planTitle")) +
      "</p>" +
      '<h3 id="learn-hero-title">' +
      esc(heroTitle) +
      "</h3>" +
      renderSourceRow(context) +
      (lessonNotice ? '<p class="learn-notice">' + esc(lessonNotice) + "</p>" : "") +
      renderPlan(planned) +
      (context.source === "shared"
        ? ""
        : '<button type="button" class="primary big learn-start" data-learn-start>' +
          esc(open ? t("learn.startOpen") : t("learn.startMinutes", { n: minutes })) +
          "</button>") +
      '<div class="learn-hero-meta">' +
      '<div class="learn-lengths" role="group" aria-label="' +
      esc(t("learn.length")) +
      '">' +
      '<span class="learn-lengths-label">' +
      esc(t("learn.lengthShort")) +
      "</span>" +
      lengthButtons +
      '<button type="button" class="learn-length' +
      (open ? " active" : "") +
      '" data-learn-minutes="0" aria-pressed="' +
      open +
      '" aria-label="' +
      esc(t("learn.open")) +
      '" title="' +
      esc(t("learn.open")) +
      '">' +
      '<span class="learn-open-full">' +
      esc(t("learn.open")) +
      '</span><span class="learn-open-short" aria-hidden="true">∞</span>' +
      "</button>" +
      "</div>" +
      '<div class="learn-hero-links">' +
      '<button type="button" class="learn-link learn-link-strong" data-learn-proof>' +
      esc(t("learn.prove")) +
      "</button>" +
      '<button type="button" class="learn-link" data-learn-exam>' +
      esc(t("learn.exam")) +
      "</button>" +
      '<button type="button" class="learn-link" data-learn-shuffle>' +
      esc(t("learn.another")) +
      "</button>" +
      '<button type="button" class="learn-link learn-link-strong" data-learn-teach-page>' +
      esc(t("teach.nav")) +
      "</button>" +
      '<button type="button" class="learn-link" data-learn-primer>' +
      esc(t("learn.howNames")) +
      "</button>" +
      '<button type="button" class="learn-link" data-learn-map>' +
      esc(t("learn.mapLink")) +
      "</button>" +
      "</div>" +
      "</div>" +
      "</div>" +
      heroVisual +
      "</section>";

    host.innerHTML =
      renderResumeCard() +
      (context.source === "shared" ? hero + renderGuideBanner() : renderGuideBanner() + hero) +
      renderTally(stats, due) +
      renderGrading();
  }

  /* Progress as one quiet line, and only once there is something to show. */
  function renderTally(stats, due) {
    if (store.settings.hideScores) return "";
    const parts = [];
    if (stats.atoms) parts.push(esc(t("learn.tallyWords", { n: stats.atoms })));
    if (stats.names) parts.push(esc(t("learn.tallyNames", { n: stats.names })));
    if (stats.applied) parts.push(esc(t("learn.tallyApplied", { n: stats.applied })));
    const readable = readableNames(PACK, store, 2).length;
    if (readable) parts.push(esc(t("learn.tallyReadable", { n: readable })));
    if (due) parts.push(esc(t("learn.tallyDue", { n: due })));
    if (!parts.length) return "";
    return '<p class="learn-tally">' + parts.join(" · ") + "</p>";
  }

  /* Two answers to "how am I doing?": the belt's evidence, and what the dojo
     has actually put in front of the learner. The class card uses the local
     shared-lesson library as the class log; no attendance data leaves the
     device. */
  function renderGrading() {
    if (store.settings.hideScores) return "";
    const belt = app().getGrade ? app().getGrade() : "all";
    const firstGradeId = (PACK.grades[0] && PACK.grades[0].id) || null;
    const gradeId =
      store.settings.lessonSource === "start"
        ? firstGradeId
        : belt === "all"
          ? null
          : belt;
    const grade = gradeId ? PACK.grades.find((entry) => entry.id === gradeId) : null;
    const gradeLabel = grade
      ? t("grade." + grade.id) !== "grade." + grade.id
        ? t("grade." + grade.id)
        : grade.label + " · " + grade.belt
      : t("grade.all");
    const pool = gradeId
      ? PACK.techniques.filter((tech) => tech.gradeId === gradeId)
      : PACK.techniques.slice();
    const namedPool = pool.filter((tech) => tech.kind !== "form");
    const formPool = pool.filter((tech) => tech.kind === "form");
    if (!pool.length) return "";
    const formCount = formPool.length;
    const nameCount = namedPool.length;
    const belowPool =
      grade && grade.cumulative
        ? PACK.techniques.filter((tech) => {
            const techGrade = PACK.grades.find((entry) => entry.id === tech.gradeId);
            return techGrade && techGrade.order < grade.order;
          })
        : [];
    const countSolid = (items) =>
      items.reduce(
        (total, tech) => total + (masterySolid(tech, store.mastery[tech.id]) ? 1 : 0),
        0
      );
    const belowSolid = countSolid(belowPool);
    const today = todayISO();
    let solid = 0;
    let fragile = 0;
    let unseen = 0;
    let due = 0;
    pool.forEach((tech) => {
      const mastery = store.mastery[tech.id] || {};
      const state = store.items["tech:" + tech.id];
      const seen = Boolean(state || mastery.read || mastery.see || mastery.apply);
      const isSolid = masterySolid(tech, mastery);
      if (isSolid) solid += 1;
      else if (seen) fragile += 1;
      else unseen += 1;
      if (isDue(state, today)) due += 1;
    });
    const pct = Math.round((solid / pool.length) * 100);
    const ranked = pool
      .slice()
      .sort((a, b) => {
        const ma = store.mastery[a.id] || {};
        const mb = store.mastery[b.id] || {};
        return (
          (ma.apply || 0) - (mb.apply || 0) ||
          (ma.see || 0) - (mb.see || 0) ||
          (a.order || 0) - (b.order || 0)
        );
      })
      .filter((tech) => !masterySolid(tech, store.mastery[tech.id]))
      .slice(0, 3);
    const nextNames = ranked.map((tech) => tech.name).join(" · ");
    const lessons = Object.keys(store.lessons || {})
      .map((id) => store.lessons[id])
      .filter(Boolean);
    const classIds = new Set();
    lessons.forEach((lesson) => lesson.techIds.forEach((id) => classIds.add(id)));
    const inBelt = pool.filter((tech) => classIds.has(tech.id)).length;
    const outside = gradeId
      ? Array.from(classIds).filter((id) => {
          const tech = PACK.techById[id];
          return tech && tech.gradeId !== gradeId;
        }).length
      : 0;
    const missing = pool.filter((tech) => !classIds.has(tech.id));
    const missingNames = missing.slice(0, 3).map((tech) => tech.name).join(" · ");
    const startHint =
      store.settings.lessonSource === "start"
        ? '<p class="learn-grade-hint">' +
          esc(t("learn.gradingFirstTarget", { grade: gradeLabel })) +
          "</p>"
        : "";
    const requirementLines = grade && grade.requirements
      ? grade.requirements
          .map((requirement) => {
            const items = (requirement.items || [])
              .map((item) => (typeof item === "string" ? item : textOf(item, lang())))
              .filter(Boolean)
              .join(" · ");
            const choice = requirement.choice === "one-of" ? " · " + t("dan.choice") : "";
            const minutes = requirement.minutes ? " · " + t("dan.twentyMinutes", { n: requirement.minutes }) : "";
            return '<li><b>' + esc((lang() === "es" && requirement.label_es) || requirement.label || requirement.id) + "</b>" +
              (items ? ": " + esc(items) : "") + esc(choice + minutes) + "</li>";
          })
          .join("")
      : "";
    const requirementCard = requirementLines
      ? '<article class="learn-grade-card"><p class="learn-grade-kicker">' +
        esc(t("dan.requirements")) +
        '</p><ul class="learn-grade-reqs">' +
        requirementLines +
        "</ul></article>"
      : "";
    const examCard =
      '<article class="learn-grade-card">' +
      '<p class="learn-grade-kicker">' +
      esc(t("learn.gradingExam")) +
      "</p>" +
      '<p class="learn-grade-score"><b>' +
      solid +
      "</b> / " +
      pool.length +
      " " +
      esc(t("learn.gradingSolidLabel")) +
      "</p>" +
      '<p class="learn-grade-note">' +
      esc(
        t("dan.gradeShape", {
          names: nameCount,
          forms: formCount
        })
      ) +
      "</p>" +
      '<div class="learn-grade-bar"><i style="width:' +
      pct +
      '%"></i></div>' +
      '<p class="learn-grade-note">' +
      esc(
        t("learn.gradingBreakdown", {
          fragile: fragile,
          unseen: unseen,
          due: due
        })
      ) +
      "</p>" +
      (belowPool.length
        ? '<p class="learn-grade-note">' +
          esc(t("dan.everythingBelow")) +
          ": " +
          belowSolid +
          " / " +
          belowPool.length +
          " " +
          esc(t("learn.gradingSolidLabel")) +
          "</p>"
        : "") +
      (nextNames
        ? '<p class="learn-grade-next">' +
          esc(t("learn.gradingNext", { names: nextNames })) +
          "</p>"
        : '<p class="learn-grade-next">' + esc(t("learn.gradingReady")) + "</p>") +
      "</article>";
    const classCard = lessons.length
      ? '<article class="learn-grade-card">' +
        '<p class="learn-grade-kicker">' +
        esc(t("learn.gradingClass")) +
        "</p>" +
        '<p class="learn-grade-score"><b>' +
        classIds.size +
        "</b> " +
        esc(t("learn.gradingClassLabel")) +
        "</p>" +
        '<p class="learn-grade-note">' +
        esc(
          lessons.length === 1
            ? t("learn.gradingClassLessonsOne")
            : t("learn.gradingClassLessons", { n: lessons.length })
        ) +
        "</p>" +
        '<p class="learn-grade-note">' +
        esc(
          t("learn.gradingClassSplit", {
            inBelt: inBelt,
            outside: outside
          })
        ) +
        "</p>" +
        '<p class="learn-grade-next">' +
        esc(
          missing.length === 1
            ? t("learn.gradingMissingOne")
            : t("learn.gradingMissing", { n: missing.length })
        ) +
        (missingNames ? " · " + esc(missingNames) : "") +
        (missing.length > 3
          ? " · " + esc(t("learn.gradingMore", { n: missing.length - 3 }))
          : "") +
        "</p>" +
        "</article>"
      : '<article class="learn-grade-card">' +
        '<p class="learn-grade-kicker">' +
        esc(t("learn.gradingClass")) +
        "</p>" +
        '<p class="learn-grade-note">' +
        esc(t("learn.gradingNoClass")) +
        "</p>" +
        "</article>";
    return (
      '<details class="learn-grading" open>' +
      '<summary class="learn-grade-summary">' +
      '<span>' +
      esc(t("learn.gradingTitle")) +
      "</span>" +
      '<span class="learn-grade-target">' +
      esc(gradeLabel) +
      "</span>" +
      "</summary>" +
      startHint +
      '<div class="learn-grade-grid">' +
      examCard +
      classCard +
      requirementCard +
      "</div>" +
      "</details>"
    );
  }

  /* The lesson source is chosen before the plan: the app's plan, the learner's
     own picks, or one or more lessons shared by the teacher. */
  function renderSourceRow(context) {
    const lessons = context.lessons || [];
    const category =
      context.source === "category"
        ? (PACK.categories || []).find((entry) => entry.id === context.categoryId) || null
        : null;
    const label =
      context.source === "start"
        ? t("learn.sourceStart")
        : context.source === "app"
          ? t("learn.sourceApp")
          : context.source === "category"
            ? category
              ? category.name
              : t("learn.sourceCategory")
            : context.source === "manual"
              ? t("learn.sourceManual")
              : lessons.length === 1
                ? lessonTitleOf(lessons[0])
                : t("learn.sourceShared", { n: lessons.length });
    const detail =
      context.source === "start"
        ? t("learn.startHint")
        : context.source === "app"
          ? t("learn.sourceAppNote")
          : context.source === "category"
            ? [category ? textOf(category.label, lang()) : "", t("learn.sourceCount", { n: context.total })]
                .filter(Boolean)
                .join(" · ")
            : context.source === "shared" && lessons.length === 1
              ? [
                  lessons[0].title ? formatLessonDate(lessons[0].date) : "",
                  lessons[0].teacher,
                  t("learn.sourceCount", { n: context.total })
                ]
                  .filter(Boolean)
                  .join(" · ")
              : t("learn.sourceCount", { n: context.total });
    const note =
      context.source === "shared" && lessons.length === 1 ? lessons[0].note || "" : "";
    const shared = context.source === "shared" && context.ids.length > 0;
    const studied = shared ? classStudiedCount(context) : 0;
    const complete = shared && classIsComplete(context);
    const percent = shared ? Math.round((studied / context.ids.length) * 100) : 0;
    return (
      '<div class="learn-source-row">' +
      '<span class="learn-source-label">' +
      esc(t("learn.lessonSource")) +
      "</span>" +
      '<button type="button" class="learn-source-btn" data-learn-open-lessons>' +
      "<b>" +
      esc(label) +
      "</b><span>" +
      esc(detail) +
      "</span><i>" +
      esc(t("learn.change")) +
      "</i></button>" +
      (shared
        ? '<div class="learn-class-panel">' +
          '<div class="learn-class-progress">' +
          '<span>' +
          esc(
            complete
              ? t("learn.classCompleteShort")
              : t("learn.classProgress", { n: studied, total: context.ids.length })
          ) +
          "</span>" +
          '<span class="learn-class-bar" aria-hidden="true"><i style="width:' +
          percent +
          '%"></i></span>' +
          "</div>" +
          '<div class="learn-class-actions">' +
          (complete
            ? '<button type="button" class="primary" data-class-finish>' +
              esc(t("learn.classBack")) +
              "</button>" +
              '<button type="button" class="ghost" data-class-study>' +
              esc(t("learn.classStudyAgain")) +
              "</button>"
            : '<button type="button" class="primary" data-class-study>' +
              esc(t("learn.classStudy")) +
              "</button>" +
              '<button type="button" class="ghost" data-learn-start-guided>' +
              esc(t("learn.classGuided")) +
              "</button>") +
          "</div>" +
          (note
            ? '<p class="learn-class-note"><b>' +
              esc(t("learn.teacherNote")) +
              "</b> " +
              esc(note) +
              "</p>"
            : "") +
          "</div>"
        : "") +
      "</div>"
    );
  }

  /* The lesson shape in one line, then the words it will teach. */
  function renderPlan(built) {
    const words = [];
    const names = [];
    const seen = new Set();
    (built.items || []).forEach((item) => {
      seen.add(item.phase);
      if (item.kind === "teach_term" && words.indexOf(item.teach.word) < 0) words.push(item.teach.word);
      if (item.kind === "teach_tech" && names.indexOf(item.teach.name) < 0) names.push(item.teach.name);
    });
    const order = ["orient", "words", "combine", "techniques", "produce", "read"];
    const present = order.filter((phase) => seen.has(phase));
    if (!present.length) return "";
    const shape = present
      .map((phase) => '<span class="learn-plan-step">' + esc(t("learn.phase." + phase)) + "</span>")
      .join("");
    const detail = built.focus
      ? words.join(" · ")
      : words.concat(names).join(" · ");
    const focus = built.focus;
    const focusTitle = focus
      ? focus.title || (focus.source === "manual" ? t("learn.sourceManual") : t("learn.lessonFocus"))
      : "";
    const focusMarkup = focus
      ? '<div class="learn-plan-focus">' +
        '<p class="learn-plan-focus-title">' +
        esc(focusTitle) +
        "</p>" +
        (focus.names.length
          ? '<p class="learn-plan-focus-names">' + esc(focus.names.join(" · ")) + "</p>"
          : "") +
        (focus.total > focus.ids.length
          ? '<p class="learn-plan-focus-more">' +
            esc(t("learn.lessonNext", { n: focus.total - focus.ids.length })) +
            "</p>"
          : "") +
        "</div>"
      : "";
    return (
      '<div class="learn-plan">' +
      focusMarkup +
      '<p class="learn-plan-acts">' +
      shape +
      "</p>" +
      (detail ? '<p class="learn-plan-detail">' + esc(detail) + "</p>" : "") +
      "</div>"
    );
  }

  function renderPhaseBar() {
    const bar = $("#learn-phases");
    if (!bar) return;
    bar.innerHTML = (session.phases || [])
      .map(
        (phase) =>
          '<span class="learn-phase" data-phase="' +
          esc(phase) +
          '">' +
          esc(t("learn.phase." + phase)) +
          "</span>"
      )
      .join('<span class="learn-phase-sep" aria-hidden="true">›</span>');
  }

  /* What this session is made of: the new words and names, and the review. */
  function renderMix() {
    const host = $("#learn-mix");
    if (!host) return;
    const mix = session.mix;
    if (!mix) {
      host.textContent = "";
      return;
    }
    const parts = [];
    if (mix.newWords) parts.push(t("learn.mixNewWords", { n: mix.newWords }));
    if (mix.newNames) parts.push(t("learn.mixNewNames", { n: mix.newNames }));
    const review = mix.reviewWords + mix.reviewNames;
    if (review) parts.push(t("learn.mixReview", { n: review }));
    host.textContent = parts.join(" · ");
  }

  /* ---------------- lesson source sheet ----------------
     A teacher can pick tonight's techniques and send one link; a learner can
     also pick their own. Both land in the same place: a list of official
     technique ids that the queue treats as the lesson. */

  function lessonDateParts(iso) {
    const date = new Date(String(iso || "") + "T12:00:00");
    if (isNaN(date.getTime())) return { weekday: "", day: "", month: "" };
    const locale = lang() === "es" ? "es-ES" : "en-GB";
    const format = (options) => new Intl.DateTimeFormat(locale, options).format(date);
    return {
      weekday: format({ weekday: "short" }),
      day: format({ day: "numeric" }),
      month: format({ month: "short" })
    };
  }

  function lessonTitleOf(lesson) {
    return (
      (lesson && (lesson.title || formatLessonDate(lesson.date))) ||
      t("learn.lessonUntitled")
    );
  }

  /* "Fri 12 Dec" / "vie, 12 dic" — the weekday is what makes a class easy to
     recognise in a list of shared lessons. */
  function formatLessonDate(iso) {
    const text = String(iso || "");
    const date = new Date(text + "T12:00:00");
    if (isNaN(date.getTime())) return text;
    try {
      return new Intl.DateTimeFormat(lang() === "es" ? "es-ES" : "en-GB", {
        weekday: "short",
        day: "numeric",
        month: "short"
      }).format(date);
    } catch (_) {
      return text;
    }
  }

  function openLessonSheet(mode, options) {
    const opts = options || {};
    lessonSheetMode = mode || "source";
    lessonTeachOnly = mode === "edit" ? true : Boolean(opts.teach);
    lessonEditId = mode === "edit" && opts.lesson ? opts.lesson.id : null;
    if (lessonEditId && store.lessons[lessonEditId]) {
      const lesson = store.lessons[lessonEditId];
      lessonPick = new Set(lesson.techIds);
      lessonDraftTitle = lesson.title || "";
      lessonDraftTeacher = lesson.teacher || store.settings.teacher || "";
      lessonDraftDate = lesson.date || todayISO();
      lessonDraftNote = lesson.note || "";
    } else {
      lessonPick = new Set(lessonSheetMode === "manual" ? store.manual || [] : []);
      lessonDraftTitle = "";
      lessonDraftTeacher = store.settings.teacher || "";
      lessonDraftDate = todayISO();
      lessonDraftNote = "";
    }
    lessonPickQuery = "";
    lessonPickGrade = "";
    lessonPickCategory = "";
    renderLessonSheet();
    if (app().openSheet) app().openSheet("sheet-lesson");
  }

  function renderLessonSheet() {
    const host = $("#lesson-sheet-body");
    const footer = $("#lesson-sheet-footer");
    if (!host) return;
    const title = $("#sheet-lesson-title");
    if (title) {
      title.textContent =
        lessonSheetMode === "create"
          ? t("teach.newTitle")
          : lessonSheetMode === "edit"
            ? t("teach.editTitle")
            : lessonSheetMode === "manual"
              ? t("learn.sourceManual")
              : t("learn.lessonSource");
    }
    if (lessonSheetMode === "source") {
      host.innerHTML = renderLessonSource();
      if (footer) {
        footer.innerHTML =
          '<button type="button" class="primary" data-learn-source-done>' +
          esc(t("learn.sourceDone")) +
          "</button>";
      }
      host.scrollTop = 0;
      return;
    }
    host.innerHTML = renderLessonPicker();
    syncLessonDateField();
    host.scrollLeft = 0;
    if (footer) {
      footer.innerHTML =
        '<button type="button" class="ghost" data-learn-lesson-back>' +
        esc(t("learn.back")) +
        "</button>" +
        '<button type="button" class="primary" data-learn-lesson-confirm>' +
        esc(
          lessonSheetMode === "edit"
            ? t("learn.lessonSave")
            : lessonSheetMode === "create"
              ? t("learn.lessonCreate")
              : t("learn.lessonUse")
        ) +
        "</button>";
    }
    host.scrollTop = 0;
    renderLessonPickList();
  }

  function sourceIcon(id) {
    const paths = {
      app: '<rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M3 10h18M8 3v4M16 3v4"></path>',
      start: '<path d="M12 21V9"></path><path d="M12 9c0-4 3-6 7-6 0 4-3 7-7 7Z"></path><path d="M12 13c0-3-2.5-5-6-5 0 3 2.5 5 6 5Z"></path>',
      manual: '<path d="M4 12.5 9 17l11-11"></path>',
      category: '<rect x="3" y="4" width="7" height="7" rx="2"></rect><rect x="14" y="4" width="7" height="7" rx="2"></rect><rect x="3" y="14" width="7" height="6" rx="2"></rect><rect x="14" y="14" width="7" height="6" rx="2"></rect>',
      shared: '<path d="M10 13a5 5 0 0 0 7 0l2-2a5 5 0 0 0-7-7l-1 1"></path><path d="M14 11a5 5 0 0 0-7 0l-2 2a5 5 0 0 0 7 7l1-1"></path>'
    };
    return (
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      (paths[id] || paths.app) +
      "</svg>"
    );
  }

  function renderLessonSource() {
    const source = store.settings.lessonSource || "app";
    const lessons = Object.keys(store.lessons || {})
      .map((id) => store.lessons[id])
      .filter(Boolean)
      .sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));
    const selected = new Set(store.settings.lessonIds || []);
    const sourceButton = (id, label, note) =>
      '<button type="button" class="learn-source-option' +
      (source === id ? " is-active" : "") +
      '" data-learn-source="' +
      id +
      '" aria-pressed="' +
      (source === id) +
      '">' +
      '<span class="learn-source-icon">' +
      sourceIcon(id) +
      "</span>" +
      '<span class="learn-source-body"><b>' +
      esc(label) +
      "</b><span>" +
      esc(note) +
      "</span></span>" +
      (source === id ? '<em class="learn-source-current" aria-hidden="true">✓</em>' : "") +
      "</button>";
    const cards = lessons
      .map((lesson) => {
        const on = source === "shared" && selected.has(lesson.id);
        return (
          '<div class="learn-lesson-card' +
          (on ? " is-selected" : "") +
          '">' +
          '<button type="button" class="learn-lesson-select" data-learn-lesson-toggle="' +
          esc(lesson.id) +
          '" aria-pressed="' +
          on +
          '">' +
          '<span class="learn-lesson-check" aria-hidden="true">' +
          (on ? "✓" : "") +
          "</span>" +
          '<span class="learn-lesson-text"><b>' +
          esc(lessonTitleOf(lesson)) +
          "</b><i>" +
          esc(
            [
              lesson.title ? formatLessonDate(lesson.date) : "",
              lesson.teacher,
              t("learn.sourceCount", { n: lesson.techIds.length })
            ]
              .filter(Boolean)
              .join(" · ")
          ) +
          "</i></span></button>" +
          '<div class="learn-lesson-actions">' +
          '<button type="button" class="learn-link" data-learn-lesson-share="' +
          esc(lesson.id) +
          '">' +
          esc(t("learn.lessonShare")) +
          "</button>" +
          '<button type="button" class="learn-link" data-learn-lesson-copy="' +
          esc(lesson.id) +
          '">' +
          esc(t("learn.lessonCopy")) +
          "</button>" +
          '<button type="button" class="learn-link" data-learn-lesson-remove="' +
          esc(lesson.id) +
          '">' +
          esc(t("learn.lessonRemove")) +
          "</button>" +
          "</div></div>"
        );
      })
      .join("");
    const empty = lessons.length
      ? ""
      : '<p class="learn-sheet-note">' + esc(t("learn.lessonEmpty")) + "</p>";
    const activeCategory = store.settings.lessonCategory || "";
    const categories = PACK.categories || [];
    const categoryChips = categories
      .map((category) => {
        const on = source === "category" && activeCategory === category.id;
        const count = PACK.techniques.filter((tech) => tech.categoryId === category.id).length;
        return (
          '<button type="button" class="learn-category-chip' +
          (on ? " is-active" : "") +
          '" data-learn-category="' +
          esc(category.id) +
          '" aria-pressed="' +
          on +
          '"><b>' +
          esc(category.name) +
          "</b><span>" +
          esc(textOf(category.label, lang())) +
          "</span><em>" +
          count +
          "</em></button>"
        );
      })
      .join("");
    return (
      '<div class="learn-source-options">' +
      sourceButton("app", t("learn.sourceApp"), t("learn.sourceAppNote")) +
      sourceButton("start", t("learn.sourceStart"), t("learn.startNote")) +
      sourceButton("category", t("learn.sourceCategory"), t("learn.sourceCategoryNote")) +
      sourceButton(
        "manual",
        t("learn.sourceManual"),
        store.manual.length
          ? t("learn.sourceCount", { n: store.manual.length })
          : t("learn.lessonManualEmpty")
      ) +
      sourceButton(
        "shared",
        t("learn.sourceShared", { n: lessons.length }),
        lessons.length ? t("learn.lessonPickHint") : t("learn.lessonNoneShort")
      ) +
      "</div>" +
      '<p class="learn-setting-label">' +
      esc(t("learn.categoryPick")) +
      "</p>" +
      '<div class="learn-category-grid">' +
      categoryChips +
      "</div>" +
      '<p class="learn-setting-label">' +
      esc(t("learn.lessonSharedTitle")) +
      "</p>" +
      empty +
      (cards ? '<div class="learn-lesson-list">' + cards + "</div>" : "") +
      '<div class="learn-sheet-actions">' +
      '<button type="button" class="primary" data-learn-lesson-new>' +
      esc(t("learn.lessonNew")) +
      "</button>" +
      "</div>" +
      '<form class="learn-join" data-learn-join-form>' +
      '<label class="learn-sheet-label" for="lesson-join-input">' +
      esc(t("learn.lessonJoin")) +
      "</label>" +
      '<div class="learn-join-row">' +
      '<input id="lesson-join-input" class="learn-input" type="text" inputmode="url" autocomplete="off" placeholder="' +
      esc(t("learn.lessonJoinPlaceholder")) +
      '">' +
      '<button type="submit" class="ghost">' +
      esc(t("learn.lessonUseLink")) +
      "</button>" +
      "</div>" +
      '<p class="learn-sheet-note">' +
      esc(t("learn.lessonJoinHint")) +
      "</p>" +
      "</form>"
    );
  }

  /* Selecting one or several lessons must not rebuild and jump the sheet to
     the top. Update the existing rows in place. */
  function syncLessonSourceSelection() {
    const source = store.settings.lessonSource || "app";
    const selected = new Set(store.settings.lessonIds || []);
    $$(".learn-source-option").forEach((button) => {
      const active = button.getAttribute("data-learn-source") === source;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
      let check = button.querySelector(".learn-source-current");
      if (active && !check) {
        check = document.createElement("em");
        check.className = "learn-source-current";
        check.setAttribute("aria-hidden", "true");
        check.textContent = "✓";
        button.appendChild(check);
      } else if (!active && check) {
        check.remove();
      }
    });
    $$(".learn-lesson-card").forEach((card) => {
      const button = card.querySelector("[data-learn-lesson-toggle]");
      if (!button) return;
      const on = source === "shared" && selected.has(button.getAttribute("data-learn-lesson-toggle"));
      card.classList.toggle("is-selected", on);
      button.setAttribute("aria-pressed", String(on));
      const check = button.querySelector(".learn-lesson-check");
      if (check) check.textContent = on ? "✓" : "";
    });
    const activeCategory = store.settings.lessonCategory || "";
    $$("[data-learn-category]").forEach((button) => {
      const on = source === "category" && button.getAttribute("data-learn-category") === activeCategory;
      button.classList.toggle("is-active", on);
      button.setAttribute("aria-pressed", String(on));
    });
  }

  function selectLessonCategory(id) {
    const category = (PACK.categories || []).find((entry) => entry.id === id);
    if (!category) return;
    lessonNotice = "";
    store.settings.lessonSource = "category";
    store.settings.lessonCategory = category.id;
    saveStore(store);
    renderDashboard();
    syncLessonSourceSelection();
  }

  function dateFieldText(iso) {
    const date = new Date(String(iso || "") + "T12:00:00");
    if (isNaN(date.getTime())) return String(iso || "");
    try {
      return new Intl.DateTimeFormat(lang() === "es" ? "es-ES" : "en-GB", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
      }).format(date);
    } catch (_) {
      return String(iso || "");
    }
  }

  function syncLessonDateField() {
    const value = $("#lesson-date-value");
    if (value) value.textContent = dateFieldText(lessonDraftDate);
  }

  function renderLessonPicker() {
    const editing = lessonSheetMode === "edit";
    const create = lessonSheetMode === "create" || editing;
    return (
      (create
        ? '<label class="learn-sheet-label">' +
          esc(t("learn.lessonGroup")) +
          '<input id="lesson-title-input" class="learn-input" type="text" maxlength="80" value="' +
          esc(lessonDraftTitle) +
          '" placeholder="' +
          esc(t("learn.lessonGroupPlaceholder")) +
          '"></label>' +
          '<label class="learn-sheet-label">' +
          esc(t("learn.lessonTeacher")) +
          '<input id="lesson-teacher-input" class="learn-input" type="text" maxlength="60" autocomplete="organization" value="' +
          esc(lessonDraftTeacher) +
          '" placeholder="' +
          esc(t("learn.lessonTeacherPlaceholder")) +
          '"></label>' +
          '<label class="learn-sheet-label" for="lesson-date-input">' +
          esc(t("learn.lessonDate")) +
          '<span class="date-field">' +
          '<span class="date-field-value" id="lesson-date-value">' +
          esc(dateFieldText(lessonDraftDate)) +
          "</span>" +
          '<svg class="date-field-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><rect x="3" y="5" width="18" height="16" rx="3"></rect><path d="M3 10h18M8 3v4M16 3v4"></path></svg>' +
          '<input id="lesson-date-input" class="date-field-native" type="date" value="' +
          esc(lessonDraftDate) +
          '"></span></label>' +
          '<label class="learn-sheet-label">' +
          esc(t("learn.lessonNote")) +
          '<textarea id="lesson-note-input" class="learn-input learn-textarea" maxlength="240" rows="3" placeholder="' +
          esc(t("learn.lessonNotePlaceholder")) +
          '">' +
          esc(lessonDraftNote) +
          "</textarea></label>" +
          '<p class="learn-sheet-note">' +
          esc(editing ? t("teach.editHint") : t("learn.teachHint")) +
          "</p>"
        : "") +
      '<div class="search-wrap">' +
      '<span class="search-icon" aria-hidden="true">⌕</span>' +
      '<input id="lesson-pick-search" type="search" autocomplete="off" placeholder="' +
      esc(t("learn.lessonSearch")) +
      '" aria-label="' +
      esc(t("learn.lessonSearch")) +
      '" value="' +
      esc(lessonPickQuery) +
      '">' +
      '<button type="button" class="search-clear" data-clear="lesson-pick-search" aria-label="' +
      esc(t("search.clear")) +
      '"' +
      (lessonPickQuery ? "" : " hidden") +
      '>' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true" focusable="false"><path d="M18 6 6 18M6 6l12 12"></path></svg>' +
      "</button>" +
      "</div>" +
      (function () {
        const gradeOptions = (PACK.grades || [])
          .map((grade) => {
            const translated = t("grade." + grade.id);
            const label = translated === "grade." + grade.id ? grade.label : translated;
            return (
              '<option value="' +
              esc(grade.id) +
              '"' +
              (lessonPickGrade === grade.id ? " selected" : "") +
              ">" +
              esc(label) +
              "</option>"
            );
          })
          .join("");
        const categoryOptions = (PACK.categories || [])
          .map(
            (category) =>
              '<option value="' +
              esc(category.id) +
              '"' +
              (lessonPickCategory === category.id ? " selected" : "") +
              ">" +
              esc(category.name) +
              "</option>"
          )
          .join("");
        return (
          '<div class="learn-pick-filters">' +
          '<label class="learn-pick-filter"><span>' +
          esc(t("learn.pickBelt")) +
          '</span><select id="lesson-pick-grade" class="learn-select">' +
          '<option value="">' +
          esc(t("grade.all")) +
          "</option>" +
          gradeOptions +
          "</select></label>" +
          '<label class="learn-pick-filter"><span>' +
          esc(t("learn.pickCategory")) +
          '</span><select id="lesson-pick-category" class="learn-select">' +
          '<option value="">' +
          esc(t("learn.pickAllCategories")) +
          "</option>" +
          categoryOptions +
          "</select></label>" +
          "</div>"
        );
      })() +
      '<div class="learn-pick-tools">' +
      '<button type="button" class="learn-link learn-link-strong" data-learn-pick-all>' +
      esc(t("learn.pickSelectAll")) +
      "</button>" +
      '<button type="button" class="learn-link" data-learn-pick-clear>' +
      esc(t("learn.clear")) +
      "</button>" +
      "</div>" +
      '<p class="learn-pick-count" id="lesson-pick-count"></p>' +
      '<div class="learn-pick-list" id="lesson-pick-list"></div>'
    );
  }

  function foldSearch(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[-_/]+/g, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function lessonSearchScore(tech, query) {
    if (!query) return 0;
    const q = foldSearch(query);
    const name = foldSearch(tech.name);
    const translation = foldSearch(textOf(tech.translation, lang()));
    const translationEn = foldSearch(textOf(tech.translation, "en"));
    const translationEs = foldSearch(textOf(tech.translation, "es"));
    const words = (tech.parts || []).map((part) => foldSearch(part.word));
    if (name === q) return 100;
    if (name.startsWith(q)) return 90;
    if (name.split(/\s+/).some((word) => word.startsWith(q))) return 80;
    if (translation === q || translationEn === q || translationEs === q) return 70;
    if (translation.startsWith(q) || translationEn.startsWith(q) || translationEs.startsWith(q)) return 60;
    if (words.some((word) => word === q)) return 50;
    if (words.some((word) => word.startsWith(q))) return 40;
    if (name.includes(q)) return 30;
    if (translation.includes(q) || translationEn.includes(q) || translationEs.includes(q)) return 20;
    if (words.some((word) => word.includes(q))) return 10;
    const category = PACK.categories.find((entry) => entry.id === tech.categoryId);
    if (category && foldSearch(category.name).includes(q)) return 5;
    const grade = PACK.grades.find((entry) => entry.id === tech.gradeId);
    if (grade && foldSearch(grade.label).includes(q)) return 5;
    return 0;
  }

  function filteredLessonPickTechs() {
    const query = lessonPickQuery.trim();
    return PACK.techniques
      .filter(
        (tech) =>
          (!lessonPickGrade || tech.gradeId === lessonPickGrade) &&
          (!lessonPickCategory || tech.categoryId === lessonPickCategory)
      )
      .map((tech, index) => ({ tech: tech, index: index, score: lessonSearchScore(tech, query) }))
      .filter((entry) => !query || entry.score > 0)
      .sort((a, b) => b.score - a.score || a.index - b.index)
      .map((entry) => entry.tech);
  }

  function renderLessonPickList() {
    const host = $("#lesson-pick-list");
    if (!host) return;
    const gradeName = (id) => {
      const grade = PACK.grades.find((entry) => entry.id === id);
      return grade ? grade.label : "";
    };
    const categoryName = (id) => {
      const category = PACK.categories.find((entry) => entry.id === id);
      return category ? category.name : "";
    };
    const rows = filteredLessonPickTechs()
      .map((tech) => {
        const on = lessonPick.has(tech.id);
        return (
          '<div class="learn-pick-row' +
          (on ? " is-picked" : "") +
          '">' +
          '<button type="button" class="learn-pick-main" data-learn-pick="' +
          esc(tech.id) +
          '" aria-pressed="' +
          on +
          '">' +
          (tech.media && tech.media[0]
            ? '<img class="learn-pick-thumb" src="' + esc(thumbOf(tech.media[0].src)) + '"' + thumbFallback(tech.media[0].src) + ' alt="" loading="lazy">'
            : "") +
          '<span class="learn-pick-check" aria-hidden="true">' +
          (on ? "✓" : "") +
          "</span>" +
          '<span class="learn-pick-text"><b>' +
          esc(tech.name) +
          "</b><i>" +
          esc(textOf(tech.translation, lang())) +
          "</i></span>" +
          '<em>' +
          esc(gradeName(tech.gradeId)) +
          (gradeName(tech.gradeId) && categoryName(tech.categoryId) ? " · " : "") +
          esc(categoryName(tech.categoryId)) +
          "</em></button>" +
          '<span class="learn-pick-actions">' +
          speakBtn(tech.name) +
          '<button type="button" class="learn-pick-open" data-learn-open-tech="' +
          esc(tech.id) +
          '" aria-label="' +
          esc(t("learn.openCard")) +
          '" title="' +
          esc(t("learn.openCard")) +
          '">' +
          openCardIcon() +
          "</button>" +
          "</span></div>"
        );
      })
      .join("");
    host.innerHTML = rows || '<p class="learn-sheet-note">' + esc(t("learn.lessonNoMatch")) + "</p>";
    const count = $("#lesson-pick-count");
    if (count) count.textContent = t("learn.lessonPicked", { n: lessonPick.size });
  }

  function toggleLessonPick(id) {
    if (!id) return;
    if (lessonPick.has(id)) lessonPick.delete(id);
    else {
      if (lessonPick.size >= MAX_CLASS_TECHS) {
        alert(t("learn.lessonMax"));
        return;
      }
      lessonPick.add(id);
    }
    const main = $('[data-learn-pick="' + id + '"]');
    const row = main ? main.closest(".learn-pick-row") : null;
    const on = lessonPick.has(id);
    if (row) row.classList.toggle("is-picked", on);
    if (main) main.setAttribute("aria-pressed", String(on));
    const check = row ? row.querySelector(".learn-pick-check") : null;
    if (check) check.textContent = on ? "✓" : "";
    const count = $("#lesson-pick-count");
    if (count) count.textContent = t("learn.lessonPicked", { n: lessonPick.size });
  }

  function selectAllShownPicks() {
    let capped = false;
    filteredLessonPickTechs().forEach((tech) => {
      if (lessonPick.has(tech.id)) return;
      if (lessonPick.size >= MAX_CLASS_TECHS) {
        capped = true;
        return;
      }
      lessonPick.add(tech.id);
    });
    if (capped) alert(t("learn.lessonMax"));
    renderLessonPickList();
  }

  function confirmLessonPicks() {
    const ids = Array.from(lessonPick).slice(0, MAX_CLASS_TECHS);
    if (!ids.length) {
      alert(t("learn.lessonNone"));
      return;
    }
    if (lessonSheetMode === "manual") {
      store.manual = ids;
      store.settings.lessonSource = "manual";
      saveStore(store);
      renderDashboard();
      lessonSheetMode = "source";
      renderLessonSheet();
      return;
    }
    const date = /^\d{4}-\d{2}-\d{2}$/.test(lessonDraftDate) ? lessonDraftDate : todayISO();
    const title = (lessonDraftTitle || "").trim().slice(0, 80);
    const teacher = (lessonDraftTeacher || store.settings.teacher || "").trim();
    const note = (lessonDraftNote || "").trim().slice(0, 240);
    if (!teacher) {
      alert(t("learn.teacherRequired"));
      const field = $("#lesson-teacher-input");
      if (field) field.focus();
      return;
    }
    store.settings.teacher = teacher;
    if (lessonSheetMode === "edit" && lessonEditId) {
      const updated = updateLesson(store, lessonEditId, {
        title: title,
        teacher: teacher,
        date: date,
        techIds: ids,
        note: note
      });
      if (!updated) return;
      lessonNotice = t("learn.lessonUpdated", { title: lessonTitleOf(updated) });
      saveStore(store);
      renderDashboard();
      renderTeach();
      renderToday();
      if (app().closeSheet) app().closeSheet();
      lessonEditId = null;
      lessonTeachOnly = false;
      return;
    }
    const lesson = {
      id: lessonId({ title: title, date: date, techIds: ids, teacher: teacher }),
      title: title,
      date: date,
      teacher: teacher,
      techIds: ids,
      note: note,
      createdAt: Date.now()
    };
    const saved = addLesson(store, lesson);
    if (!saved) return;
    if (!lessonTeachOnly) {
      store.settings.lessonSource = "shared";
      store.settings.lessonIds = [saved.id];
    }
    lessonNotice = t("learn.lessonCreated", { title: lessonTitleOf(saved) });
    saveStore(store);
    if (shouldShareAfterCreate()) shareLesson(saved, { auto: true });
    renderDashboard();
    renderTeach();
    renderToday();
    if (app().closeSheet) app().closeSheet();
    lessonTeachOnly = false;
  }

  function setLessonSource(source) {
    lessonNotice = "";
    if (source === "app") {
      store.settings.lessonSource = "app";
    } else if (source === "start") {
      store.settings.lessonSource = "start";
    } else if (source === "category") {
      const categories = PACK.categories || [];
      if (!categories.length) {
        renderLessonSheet();
        return;
      }
      if (!categories.some((entry) => entry.id === store.settings.lessonCategory)) {
        store.settings.lessonCategory = categories[0].id;
      }
      store.settings.lessonSource = "category";
    } else if (source === "manual") {
      openLessonSheet("manual");
      return;
    } else {
      const lessons = Object.keys(store.lessons || {});
      if (!lessons.length) {
        renderLessonSheet();
        return;
      }
      store.settings.lessonSource = "shared";
      if (!store.settings.lessonIds.length) {
        store.settings.lessonIds = [lessons[0]];
      }
    }
    saveStore(store);
    renderDashboard();
    syncLessonSourceSelection();
  }

  function toggleLessonSelection(id) {
    lessonNotice = "";
    const lesson = store.lessons && store.lessons[id];
    if (!lesson) return;
    const selected = store.settings.lessonIds || [];
    const at = selected.indexOf(id);
    if (at >= 0) selected.splice(at, 1);
    else selected.push(id);
    store.settings.lessonIds = selected;
    store.settings.lessonSource = selected.length ? "shared" : "app";
    saveStore(store);
    renderDashboard();
    syncLessonSourceSelection();
  }

  function removeLessonById(id) {
    const lesson = store.lessons && store.lessons[id];
    if (!lesson) return;
    if (!confirm(t("learn.lessonRemoveConfirm", { title: lessonTitleOf(lesson) }))) return;
    removeLesson(store, id);
    saveStore(store);
    renderDashboard();
    renderTeach();
    renderToday();
    if (lessonViewId === id) {
      lessonViewId = null;
      if (app().closeSheet) app().closeSheet();
    } else {
      renderLessonSheet();
    }
  }

  function lessonShareText(lesson) {
    const lines = [lessonTitleOf(lesson)];
    const meta = [
      lesson.title ? formatLessonDate(lesson.date) : "",
      lesson.teacher,
      t("learn.sourceCount", { n: (lesson.techIds || []).length })
    ]
      .filter(Boolean)
      .join(" · ");
    if (meta) lines.push(meta);
    const note = String(lesson.note || "").trim();
    if (note) lines.push(note);
    const names = (lesson.techIds || [])
      .map((id) => PACK.techById[id] && PACK.techById[id].name)
      .filter(Boolean);
    if (names.length) lines.push(names.join(" · "));
    return lines.join("\n");
  }

  /* On a phone the share sheet is the natural next step after creating a
     class. On a desktop it would interrupt the teacher, so it stays manual. */
  function shouldShareAfterCreate() {
    return (
      typeof navigator !== "undefined" &&
      typeof navigator.share === "function" &&
      window.matchMedia("(max-width: 719px)").matches
    );
  }

  function lessonMessage(lesson) {
    return lessonShareText(lesson) + "\n" + lessonLink(lesson);
  }

  async function copyLessonMessage(lesson) {
    const text = lessonMessage(lesson);
    if (navigator.clipboard && navigator.clipboard.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        alert(t("learn.lessonMessageCopied"));
        return true;
      } catch (_) {
        /* fall through to the prompt */
      }
    }
    window.prompt(t("learn.lessonMessagePrompt"), text);
    return false;
  }

  async function shareLesson(lesson, options) {
    if (!lesson) return;
    const opts = options || {};
    const url = lessonLink(lesson);
    const title = lessonTitleOf(lesson);
    if (navigator.share) {
      try {
        await navigator.share({ title: title, text: lessonShareText(lesson), url: url });
        return url;
      } catch (error) {
        if (opts.auto && error && error.name === "AbortError") return url;
        /* cancelled or unsupported; fall through to copying */
      }
    }
    await copyLessonMessage(lesson);
    return url;
  }

  function shareLessonById(id) {
    const lesson = store.lessons && store.lessons[id];
    if (lesson) shareLesson(lesson);
  }

  async function copyLessonById(id) {
    const lesson = store.lessons && store.lessons[id];
    if (lesson) await copyLessonMessage(lesson);
  }

  function joinLessonFromForm(form) {
    const input = $("#lesson-join-input", form);
    const value = input ? input.value.trim() : "";
    if (!value) {
      if (input) input.focus();
      return;
    }
    decodeLessonCode(value)
      .then((lesson) => {
        if (!lesson) throw new Error("invalid lesson");
        openImportPreview(lesson);
      })
      .catch(() => alert(t("learn.lessonError")));
  }

  function openImportPreview(lesson) {
    if (!lesson) return;
    pendingLesson = lesson;
    /* Only an explicit class mark is pre-selected. Techniques known from the
       app's own plan are not assumed to be known for this class. */
    pendingKnown = new Set(
      (lesson.techIds || []).filter((id) => Boolean(store.studied && store.studied[id]))
    );
    renderImportSheet();
    if (app().setView) app().setView("learn");
    if (app().openSheet) app().openSheet("sheet-lesson-import");
  }

  /* A recap's "Add this class" button is the whole confirmation: the class is
     added straight away and its study list opens. Pasting or opening a plain
     ?l= lesson link keeps the preview with the "which do you know?" step. */
  function importRecapLesson(lesson) {
    if (!lesson) return;
    const already = Boolean(store.lessons && store.lessons[lesson.id]);
    const saved = addLesson(store, lesson);
    if (!saved) return;
    store.studied = store.studied || {};
    (lesson.techIds || []).forEach((id) => {
      if (!Object.prototype.hasOwnProperty.call(store.studied, id)) store.studied[id] = false;
    });
    store.settings.lessonSource = "shared";
    store.settings.lessonIds = [saved.id];
    lessonNotice = t(already ? "learn.lessonAlreadyAdded" : "learn.lessonAdded", {
      title: lessonTitleOf(saved)
    });
    saveStore(store);
    pendingLesson = null;
    pendingKnown = new Set();
    renderDashboard();
    renderTeach();
    renderToday();
    if (app().setView) app().setView("learn");
    openClassStudy();
  }

  function checkLessonLink() {
    let code = null;
    let fromRecap = false;
    try {
      const params = new URLSearchParams(location.search);
      code = params.get("l") || params.get("lesson");
      fromRecap = params.get("from") === "recap";
    } catch (_) {
      code = null;
    }
    if (!code) {
      return;
    }
    try {
      const url = new URL(location.href);
      url.searchParams.delete("l");
      url.searchParams.delete("lesson");
      if (fromRecap) url.searchParams.delete("from");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (_) {
      /* leave the URL alone if it cannot be rewritten */
    }
    decodeLessonCode(code)
      .then((lesson) => {
        if (!lesson) throw new Error("invalid lesson");
        if (fromRecap) importRecapLesson(lesson);
        else openImportPreview(lesson);
      })
      .catch(() => alert(t("learn.lessonError")));
  }

  function openCardIcon() {
    return (
      '<svg viewBox="0 0 24 24" width="17" height="17" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      '<path d="M2.5 12s3.5-6 9.5-6 9.5 6 9.5 6-3.5 6-9.5 6-9.5-6-9.5-6Z"></path>' +
      '<circle cx="12" cy="12" r="2.6"></circle></svg>'
    );
  }

  function importCounts() {
    const ids = pendingLesson ? pendingLesson.techIds : [];
    const known = ids.filter((id) => pendingKnown.has(id)).length;
    return { total: ids.length, known: known, study: ids.length - known };
  }

  function importStudyLabel(study) {
    return study > 0 ? t("learn.importStudyCount", { n: study }) : t("learn.importAddClass");
  }

  function importSummary(counts) {
    return counts.study > 0
      ? t("learn.importKnownCount", { known: counts.known, n: counts.study })
      : t("learn.importAllKnown", { total: counts.total });
  }

  function renderImportSheet() {
    const host = $("#lesson-import-body");
    if (!host || !pendingLesson) return;
    const title = $("#sheet-lesson-import-title");
    if (title) title.textContent = t("learn.importTitle");
    const techs = pendingLesson.techIds
      .map((id) => PACK.techById[id])
      .filter(Boolean);
    const already = Boolean(store.lessons && store.lessons[pendingLesson.id]);
    const counts = importCounts();
    host.innerHTML =
      '<h3 class="learn-import-title">' +
      esc(lessonTitleOf(pendingLesson)) +
      "</h3>" +
      '<p class="learn-sheet-note">' +
      esc(
        [
          pendingLesson.title ? formatLessonDate(pendingLesson.date) : "",
          pendingLesson.teacher,
          t("learn.sourceCount", { n: techs.length })
        ]
          .filter(Boolean)
          .join(" · ")
      ) +
      "</p>" +
      (pendingLesson.note
        ? '<div class="learn-import-teacher-note"><b>' +
          esc(t("learn.teacherNote")) +
          "</b><p>" +
          esc(pendingLesson.note) +
          "</p></div>"
        : "") +
      '<div class="learn-import-known-head">' +
      "<b>" +
      esc(t("learn.importKnownTitle")) +
      "</b><span>" +
      esc(t("learn.importKnownNote")) +
      "</span></div>" +
      '<div class="learn-import-list">' +
      techs
        .map((tech) => {
          const known = pendingKnown.has(tech.id);
          return (
            '<div class="learn-pick-row' +
            (known ? " is-picked" : "") +
            '">' +
            '<button type="button" class="learn-pick-main" data-import-known="' +
            esc(tech.id) +
            '" aria-pressed="' +
            known +
            '">' +
            (tech.media && tech.media[0]
              ? '<img class="learn-pick-thumb" src="' + esc(thumbOf(tech.media[0].src)) + '"' + thumbFallback(tech.media[0].src) + ' alt="" loading="lazy">'
              : "") +
            '<span class="learn-pick-check" aria-hidden="true">' +
            (known ? "✓" : "") +
            "</span>" +
            '<span class="learn-pick-text"><b>' +
            esc(tech.name) +
            "</b><i>" +
            esc(textOf(tech.translation, lang())) +
            "</i></span></button>" +
            '<span class="learn-pick-actions">' +
            '<button type="button" class="learn-pick-open" data-learn-open-tech="' +
            esc(tech.id) +
            '" aria-label="' +
            esc(t("learn.openCard")) +
            '" title="' +
            esc(t("learn.openCard")) +
            '">' +
            openCardIcon() +
            "</button></span></div>"
          );
        })
        .join("") +
      "</div>" +
      '<p class="learn-import-known-summary" data-import-known-summary>' +
      esc(importSummary(counts)) +
      "</p>" +
      (already
        ? '<p class="learn-import-already">' + esc(t("learn.importAlready")) + "</p>"
        : "") +
      '<p class="learn-sheet-note">' +
      esc(t("learn.importNote")) +
      "</p>" +
      '<div class="learn-sheet-actions learn-import-actions">' +
      '<button type="button" class="primary" data-learn-import-study>' +
      esc(importStudyLabel(counts.study)) +
      "</button>" +
      '<button type="button" class="ghost" data-learn-import-add' +
      (counts.study === 0 ? " hidden" : "") +
      ">" +
      esc(t("learn.importAdd")) +
      "</button>" +
      '<button type="button" class="ghost" data-learn-import-cancel>' +
      esc(t("learn.importCancel")) +
      "</button>" +
      "</div>";
  }

  function syncImportKnown() {
    const host = $("#lesson-import-body");
    if (!host || !pendingLesson) return;
    $$("[data-import-known]", host).forEach((button) => {
      const id = button.getAttribute("data-import-known");
      const known = pendingKnown.has(id);
      button.setAttribute("aria-pressed", String(known));
      const row = button.closest(".learn-pick-row");
      if (row) row.classList.toggle("is-picked", known);
      const check = $(".learn-pick-check", button);
      if (check) check.textContent = known ? "✓" : "";
    });
    const counts = importCounts();
    const summary = $("[data-import-known-summary]", host);
    if (summary) summary.textContent = importSummary(counts);
    const primary = $("[data-learn-import-study]", host);
    if (primary) primary.textContent = importStudyLabel(counts.study);
    const addOnly = $("[data-learn-import-add]", host);
    if (addOnly) addOnly.hidden = counts.study === 0;
  }

  function toggleImportKnown(id) {
    if (!pendingLesson || !id) return;
    if (pendingKnown.has(id)) pendingKnown.delete(id);
    else pendingKnown.add(id);
    syncImportKnown();
  }

  function addPendingLesson(mode) {
    if (!pendingLesson) return;
    const incoming = pendingLesson.techIds.slice();
    const already = Boolean(store.lessons && store.lessons[pendingLesson.id]);
    const saved = addLesson(store, pendingLesson);
    if (!saved) return;
    store.studied = store.studied || {};
    incoming.forEach((id) => {
      if (pendingKnown.has(id)) {
        if (!store.studied[id]) store.studied[id] = Date.now();
      } else {
        store.studied[id] = false;
      }
    });
    store.settings.lessonSource = "shared";
    store.settings.lessonIds = [saved.id];
    lessonNotice = t(already ? "learn.lessonAlreadyAdded" : "learn.lessonAdded", {
      title: lessonTitleOf(saved)
    });
    saveStore(store);
    pendingLesson = null;
    pendingKnown = new Set();
    renderDashboard();
    renderTeach();
    renderToday();
    if (app().closeSheet) app().closeSheet();
    if (app().setView) app().setView("learn");
    if (mode === "start") openSession(store.settings.minutes);
    else if (mode === "study") openClassStudy();
  }

  function cancelPendingLesson() {
    pendingLesson = null;
    pendingKnown = new Set();
    if (app().closeSheet) app().closeSheet();
  }

  function openLessonView(id) {
    const lesson = store.lessons && store.lessons[id];
    if (!lesson) return;
    lessonViewId = id;
    renderLessonView();
    if (app().openSheet) app().openSheet("sheet-lesson-view");
  }

  function renderLessonView() {
    const host = $("#lesson-view-body");
    const lesson = lessonViewId && store.lessons && store.lessons[lessonViewId];
    if (!host || !lesson) return;
    const title = $("#sheet-lesson-view-title");
    if (title) title.textContent = t("teach.viewTitle");
    const techs = lesson.techIds.map((id) => PACK.techById[id]).filter(Boolean);
    const meta = [
      lesson.title ? formatLessonDate(lesson.date) : "",
      lesson.teacher,
      t("learn.sourceCount", { n: techs.length })
    ]
      .filter(Boolean)
      .join(" · ");
    host.innerHTML =
      '<h3 class="learn-import-title">' +
      esc(lessonTitleOf(lesson)) +
      "</h3>" +
      '<p class="learn-sheet-note">' +
      esc(meta) +
      "</p>" +
      (lesson.note
        ? '<div class="learn-import-teacher-note"><b>' +
          esc(t("learn.teacherNote")) +
          "</b><p>" +
          esc(lesson.note) +
          "</p></div>"
        : "") +
      '<div class="learn-import-list">' +
      techs
        .map(
          (tech) =>
            '<div class="learn-import-item">' +
            (tech.media && tech.media[0]
              ? '<img class="learn-import-thumb" src="' + esc(thumbOf(tech.media[0].src)) + '"' + thumbFallback(tech.media[0].src) + ' alt="" loading="lazy">'
              : "") +
            "<b>" +
            esc(tech.name) +
            "</b><span>" +
            esc(textOf(tech.translation, lang())) +
            "</span></div>"
        )
        .join("") +
      "</div>" +
      '<div class="learn-sheet-actions">' +
      '<button type="button" class="ghost" data-learn-lesson-share="' +
      esc(lesson.id) +
      '">' +
      esc(t("learn.lessonShare")) +
      "</button>" +
      '<button type="button" class="ghost" data-learn-lesson-copy="' +
      esc(lesson.id) +
      '">' +
      esc(t("learn.lessonCopy")) +
      "</button>" +
      '<button type="button" class="ghost" data-learn-lesson-edit="' +
      esc(lesson.id) +
      '">' +
      esc(t("teach.edit")) +
      "</button>" +
      '<button type="button" class="ghost" data-learn-lesson-delete="' +
      esc(lesson.id) +
      '">' +
      esc(t("teach.delete")) +
      "</button>" +
      "</div>";
  }

  let classGuidedStarting = false;

  function openClassStudy() {
    const context = currentLessonContext();
    if (context.source !== "shared" || !context.ids.length) return;
    renderClassStudy();
    if (app().openSheet) app().openSheet("sheet-class-study");
  }

  function renderClassStudy() {
    const host = $("#class-study-body");
    const footer = $("#class-study-footer");
    const title = $("#sheet-class-study-title");
    const context = currentLessonContext();
    if (!host || context.source !== "shared" || !context.ids.length) return;
    const lessons = context.lessons || [];
    if (title) title.textContent = t("learn.classStudyTitle");
    const meta = [
      lessons.length === 1 ? lessons[0].title || "" : "",
      lessons.length === 1 ? formatLessonDate(lessons[0].date) : "",
      lessons.length === 1 ? lessons[0].teacher : t("learn.sourceShared", { n: lessons.length }),
      t("learn.sourceCount", { n: context.ids.length })
    ]
      .filter(Boolean)
      .join(" · ");
    const note = lessons.length === 1 ? lessons[0].note || "" : "";
    const rows = context.ids
      .map((id) => {
        const tech = PACK.techById[id];
        if (!tech) return "";
        const studied = classStudied(id);
        return (
          '<div class="class-study-row' +
          (studied ? " is-studied" : "") +
          '">' +
          '<button type="button" class="class-study-main" data-class-study-tech="' +
          esc(id) +
          '" aria-pressed="' +
          studied +
          '">' +
          (tech.media && tech.media[0]
            ? '<img class="class-study-thumb" src="' + esc(thumbOf(tech.media[0].src)) + '"' + thumbFallback(tech.media[0].src) + ' alt="" loading="lazy">'
            : '<span class="class-study-thumb" aria-hidden="true"></span>') +
          '<span class="class-study-text"><b>' +
          esc(tech.name) +
          "</b><i>" +
          esc(textOf(tech.translation, lang())) +
          "</i></span>" +
          '<span class="class-study-state">' +
          esc(studied ? t("learn.classStudied") : t("learn.classNotStudied")) +
          "</span>" +
          '<span class="class-study-check" aria-hidden="true">' +
          (studied ? "✓" : "") +
          "</span></button>" +
          '<button type="button" class="class-study-open" data-class-study-open="' +
          esc(id) +
          '" aria-label="' +
          esc(t("learn.openCard")) +
          '" title="' +
          esc(t("learn.openCard")) +
          '">' +
          openCardIcon() +
          "</button></div>"
        );
      })
      .join("");
    const complete = classIsComplete(context);
    host.innerHTML =
      '<p class="learn-sheet-note">' +
      esc(meta) +
      "</p>" +
      (note
        ? '<div class="learn-import-teacher-note"><b>' +
          esc(t("learn.teacherNote")) +
          "</b><p>" +
          esc(note) +
          "</p></div>"
        : "") +
      '<p class="learn-class-study-progress">' +
      esc(t("learn.classProgress", { n: classStudiedCount(context), total: context.ids.length })) +
      "</p>" +
      '<p class="learn-class-study-hint">' +
      esc(t("learn.classStudyHint")) +
      "</p>" +
      '<div class="class-study-list">' +
      rows +
      "</div>";
    if (footer) {
      footer.innerHTML =
        (complete
          ? '<button type="button" class="primary" data-class-finish>' +
            esc(t("learn.classBack")) +
            "</button>"
          : '<button type="button" class="primary" data-class-study-guided>' +
            esc(t("learn.classGuided")) +
            "</button>") +
        '<button type="button" class="ghost" data-sheet-close>' +
        esc(t("sheet.close")) +
        "</button>";
    }
  }

  function openSession(minutes) {
    if (!PACK || !store) return;
    if (!confirmReplaceSavedSession()) return;
    const grade = learnGrade();
    const context = currentLessonContext();
    const sourceKey = context.source + "|" + context.ids.join(",");
    const built =
      planned && planned.minutes === minutes && planned.grade === grade && planned.sourceKey === sourceKey
        ? planned
        : buildQueue(PACK, store, {
            minutes: minutes,
            grade: grade,
            lang: lang(),
            focusTechIds: context.ids,
            focusLabel: context.label,
            focusSource: context.source,
            focusTotal: context.total,
            sourceKey: sourceKey
          });
    const queue = built.items;
    if (!queue.length) {
      alert(t("learn.noItems"));
      return;
    }
    clearSavedSession();
    session = {
      active: true,
      minutes: minutes,
      grade: grade,
      open: built.open,
      primer: false,
      label: context.source === "shared" || context.source === "category" ? context.label || "" : "",
      focus: {
        source: context.source,
        ids: context.ids.slice(),
        label: context.label || "",
        total: context.total
      },
      phases: built.phases || uniquePhases(queue),
      queue: queue,
      index: 0,
      answered: false,
      selected: null,
      built: [],
      correct: 0,
      total: 0,
      missed: [],
      startedAt: Date.now(),
      estimate: built.estimate,
      finished: false
    };
    session.mix = sessionMix(store, queue);
    showSessionOverlay();
  }

  /* A question-free walk through how names are built, openable any time. */
  function openPrimer() {
    if (!PACK || !store) return;
    if (!confirmReplaceSavedSession()) return;
    const items = primerItems(PACK);
    if (!items.length) return;
    clearSavedSession();
    session = {
      active: true,
      minutes: 0,
      open: false,
      primer: true,
      label: "",
      phases: uniquePhases(items),
      queue: items,
      index: 0,
      answered: false,
      selected: null,
      built: [],
      correct: 0,
      total: 0,
      missed: [],
      startedAt: Date.now(),
      estimate: 0,
      finished: false
    };
    session.mix = sessionMix(store, items);
    showSessionOverlay();
  }

  /* Read names you have never drilled — the point of the whole thing. */
  function openProof() {
    if (!PACK || !store) return;
    if (!confirmReplaceSavedSession()) return;
    const grade = learnGrade();
    const built = buildProofQueue(PACK, store, { grade: grade, lang: lang() });
    if (!built.items.length) {
      alert(t("learn.proofNone"));
      return;
    }
    clearSavedSession();
    session = {
      active: true,
      minutes: 0,
      open: false,
      primer: false,
      proof: true,
      label: "",
      phases: built.phases || uniquePhases(built.items),
      queue: built.items,
      index: 0,
      answered: false,
      selected: null,
      built: [],
      correct: 0,
      total: 0,
      missed: [],
      startedAt: Date.now(),
      estimate: 0,
      finished: false
    };
    session.mix = sessionMix(store, built.items);
    showSessionOverlay();
  }

  /* A belt checkpoint: the same content, but asked, not taught. */
  function openExam() {
    if (!PACK || !store) return;
    if (!confirmReplaceSavedSession()) return;
    const grade =
      store.settings.lessonSource === "start"
        ? (PACK.grades[0] && PACK.grades[0].id) || "all"
        : app().getGrade
          ? app().getGrade()
          : "all";
    const built = buildExamQueue(PACK, store, { grade: grade, lang: lang() });
    if (!built.items.length) {
      alert(t("learn.examNone"));
      return;
    }
    clearSavedSession();
    session = {
      active: true,
      minutes: 0,
      open: false,
      primer: false,
      proof: false,
      exam: true,
      passMark: built.passMark || 0.8,
      label: "",
      phases: built.phases || uniquePhases(built.items),
      queue: built.items,
      index: 0,
      answered: false,
      selected: null,
      built: [],
      correct: 0,
      total: 0,
      missed: [],
      startedAt: Date.now(),
      estimate: 0,
      finished: false
    };
    session.mix = sessionMix(store, built.items);
    showSessionOverlay();
  }

  function renderCurrent() {
    if (!session.active) return;
    if (session.index >= session.queue.length) {
      if (session.primer) return closeSession();
      if (session.open) return renderCheckpoint();
      return renderSummary();
    }
    const item = session.queue[session.index];
    session.answered = false;
    session.selected = null;
    session.built = [];
    const count = $("#learn-count");
    const total = $("#learn-total");
    const fill = $("#learn-bar-fill");
    if (count) count.textContent = String(session.index + 1);
    if (total) total.textContent = session.open ? "∞" : String(session.queue.length);
    if (fill) {
      fill.style.width = session.open ? "0%" : ((session.index / session.queue.length) * 100).toFixed(1) + "%";
    }
    const phases = session.phases || [];
    const current = phases.indexOf(item.phase);
    $$(".learn-phase", $("#learn-session")).forEach((el) => {
      const key = el.getAttribute("data-phase");
      const idx = phases.indexOf(key);
      el.classList.toggle("is-active", key === item.phase);
      el.classList.toggle("is-done", idx >= 0 && current >= 0 && idx < current);
    });
    const phaseBar = $("#learn-phases");
    if (phaseBar) {
      phaseBar.setAttribute("data-step", phases.length ? current + 1 + "/" + phases.length : "");
    }
    const stage = $("#learn-stage");
    const actions = $("#learn-actions");
    if (!stage || !actions) return;
    stage.innerHTML = renderPrompt(item);
    actions.innerHTML = renderActions(item);
    if (item.kind === "audio_term" && store.settings.audio) {
      setTimeout(() => speak(item.prompt.word), 160);
    }
    const input = $("#learn-type");
    const first = $(".learn-choice, .learn-chip", $("#learn-session"));
    if (input) input.focus({ preventScroll: true });
    else if (first) first.focus({ preventScroll: true });
    else {
      const action = $("[data-learn-next]", $("#learn-session"));
      if (action) action.focus({ preventScroll: true });
    }
  }

  function choiceButtons(item) {
    if (item.kind === "name_frame") {
      return (
        '<div class="learn-choice-grid">' +
        item.choices
          .map(
            (choice, index) =>
              '<button type="button" class="learn-choice learn-image-choice" data-learn-choice="' +
              index +
              '" aria-label="' +
              esc(t("learn.option", { n: index + 1 })) +
              '">' +
              frameStrip(choice.frames, "learn-choice-frames") +
              '<span class="learn-choice-key">' +
              (index + 1) +
              "</span>" +
              "</button>"
          )
          .join("") +
        "</div>"
      );
    }
    return (
      '<div class="learn-choice-list">' +
      item.choices
        .map(
          (choice, index) =>
            '<button type="button" class="learn-choice" data-learn-choice="' +
            index +
            '">' +
            '<span class="learn-choice-key">' +
            (index + 1) +
            "</span>" +
            '<span class="learn-choice-label">' +
            esc(choice.label) +
            "</span>" +
            "</button>"
        )
        .join("") +
      "</div>"
    );
  }

  function buildMarkup(item) {
    const built = session.built
      .map((chipIndex, position) => {
        const chip = item.chips[chipIndex];
        return (
          '<button type="button" class="learn-chip is-built" data-learn-unbuild="' +
          position +
          '">' +
          esc(chip ? chip.word : "") +
          "</button>"
        );
      })
      .join("");
    const chips = item.chips
      .map((chip, index) => {
        const used = session.built.indexOf(index) >= 0;
        const full = session.built.length >= item.answer.length;
        return (
          '<button type="button" class="learn-chip" data-learn-chip="' +
          index +
          '"' +
          (used || full ? " disabled" : "") +
          ">" +
          esc(chip.word) +
          "</button>"
        );
      })
      .join("");
    return (
      '<div class="learn-built" aria-live="polite">' +
      (built || '<span class="learn-built-empty">' + esc(t("learn.buildEmpty")) + "</span>") +
      "</div>" +
      '<div class="learn-chips">' +
      chips +
      "</div>"
    );
  }

  /* The frames of one technique, side by side: the sequence reads as movement
     without ever spelling out the name. Not clickable on purpose — in a
     "what is this called?" question a tap would open the answer. */
  function frameStrip(frames, className) {
    if (!frames || !frames.length) return "";
    return (
      '<div class="' +
      esc(className || "learn-strip") +
      '" role="img" aria-label="' +
      esc(t("learn.motionAria")) +
      '">' +
      frames
        .map(
          (frame) =>
            '<img src="' + esc(frame.src) + '" alt="" loading="lazy" decoding="async">'
        )
        .join("") +
      "</div>"
    );
  }

  function learnedParts(parts) {
    return (parts || []).filter(
      (part) => store.items["term:" + part.senseId] || store.termMastery[part.senseId]
    );
  }

  /* The techniques a word lives in, as little cards. A word on its own is an
     abstraction; the same word inside several names is what makes it stick. */
  function exampleCards(techIds, limit) {
    return (techIds || [])
      .map((id) => PACK.techById[id])
      .filter(Boolean)
      .slice(0, limit == null ? 4 : limit)
      .map(
        (tech) =>
          '<button type="button" class="learn-example" data-open-card="' +
          esc(tech.id) +
          '">' +
          (tech.media[0]
            ? '<img src="' + esc(thumbOf(tech.media[0].src)) + '"' + thumbFallback(tech.media[0].src) + ' alt="" loading="lazy">'
            : "") +
          '<span class="learn-example-body"><b>' +
          esc(tech.name) +
          "</b><i>" +
          esc(loc(tech, "translation")) +
          "</i></span></button>"
      )
      .join("");
  }

  /* A word opened from inside a lesson: meaning, definition, memory hook,
     the words it is confused with and the names it appears in. It stays inside
     the session, so leaving to the glossary never loses the lesson. */
  function renderTermPanel(termId, senseId) {
    const term = PACK.termById[termId] || null;
    const sense =
      (senseId && PACK.senses.find((item) => item.id === senseId)) ||
      (PACK.senses.find((item) => item.termId === termId && item.id === termId) ||
        PACK.senses.find((item) => item.termId === termId) ||
        null);
    const word = (sense && sense.word) || (term && term.term) || termId;
    const meaning = (sense && sense.meaning) || (term && term.meaning) || null;
    const kana = (term && term.kana) || (app().kanaFor ? app().kanaFor(word) : "");
    const slot = (PACK.slots || {})[termId] || "other";
    const techIds = sense && sense.techniques && sense.techniques.length
      ? sense.techniques
      : (GRAPH.termToTech || {})[termId] || [];
    const totalExamples = techIds.length;
    const examplesMarkup = exampleCards(techIds, 4);
    const confused = ((term && term.confusedWith) || [])
      .map((id) => PACK.termById[id])
      .filter(Boolean);
    const confusedMarkup = confused
      .map(
        (other) =>
          '<button type="button" class="learn-confuse-chip" data-learn-term="' +
          esc(other.id) +
          '">' +
          "<b>" +
          esc(other.term) +
          "</b><i>" +
          esc(loc(other, "meaning")) +
          "</i></button>"
      )
      .join("");
    return (
      '<div class="learn-prompt learn-teach">' +
      '<p class="learn-eyebrow">' +
      esc(t("learn.wordEyebrow")) +
      "</p>" +
      '<h2 class="learn-word" id="learn-term-title">' +
      esc(word) +
      (store.settings.audio ? speakBtn(word) : "") +
      "</h2>" +
      (term && term.script
        ? '<p class="learn-script">' + esc(term.script) + "</p>"
        : "") +
      (kana ? '<p class="learn-kana">' + esc(kana) + "</p>" : "") +
      '<p class="learn-teach-meaning">' +
      esc(meaning ? textOf(meaning, lang()) : "") +
      "</p>" +
      (term && term.definition
        ? '<p class="learn-definition">' + esc(loc(term, "definition")) + "</p>"
        : "") +
      (term && term.mnemonic ? '<p class="learn-hook">' + esc(loc(term, "mnemonic")) + "</p>" : "") +
      (slot !== "other"
        ? '<p class="learn-usage"><span class="learn-usage-label">' +
          esc(t("learn.usageLabel")) +
          '</span><span class="learn-slot"><em>' +
          esc(slotLabel(slot)) +
          "</em></span></p>"
        : "") +
      (confusedMarkup
        ? '<p class="learn-teach-label">' +
          esc(t("learn.confuseLabel")) +
          '</p><div class="learn-confuse">' +
          confusedMarkup +
          "</div>"
        : "") +
      (examplesMarkup
        ? '<p class="learn-teach-label">' +
          esc(t("learn.wordAppears", { n: totalExamples })) +
          '</p><div class="learn-examples">' +
          examplesMarkup +
          "</div>"
        : "") +
      "</div>"
    );
  }

  let termReturnFocus = null;

  function openTermPanel(termId, senseId) {
    const panel = $("#learn-term");
    const body = $("#learn-term-body");
    if (!panel || !body || !termId) return;
    termReturnFocus = document.activeElement;
    body.innerHTML = renderTermPanel(termId, senseId);
    panel.hidden = false;
    const close = $(".learn-term-close", panel);
    if (close) close.focus({ preventScroll: true });
  }

  function closeTermPanel() {
    const panel = $("#learn-term");
    if (!panel || panel.hidden) return;
    panel.hidden = true;
    if (termReturnFocus && termReturnFocus.focus) {
      termReturnFocus.focus({ preventScroll: true });
    }
    termReturnFocus = null;
  }

  function renderTeachTerm(item) {
    const teach = item.teach;
    const kana = teach.kana || (app().kanaFor ? app().kanaFor(teach.word) : "");
    const examples = (teach.examples || [])
      .map(
        (ex) =>
          '<button type="button" class="learn-example" data-open-card="' +
          esc(ex.id) +
          '">' +
          (ex.media ? '<img src="' + esc(ex.media.src) + '" alt="" loading="lazy">' : "") +
          '<span class="learn-example-body"><b>' +
          esc(ex.name) +
          "</b><i>" +
          esc(loc(ex, "translation")) +
          "</i></span>" +
          "</button>"
      )
      .join("");
    return (
      '<div class="learn-prompt learn-teach">' +
      '<p class="learn-eyebrow">' +
      esc(t("learn.teachEyebrow")) +
      "</p>" +
      '<h2 class="learn-word">' +
      esc(teach.word) +
      (store.settings.audio ? speakBtn(teach.word) : "") +
      "</h2>" +
      (teach.script ? '<p class="learn-script">' + esc(teach.script) + "</p>" : "") +
      (kana ? '<p class="learn-kana">' + esc(kana) + "</p>" : "") +
      '<p class="learn-teach-meaning">' +
      esc(loc(teach, "meaning")) +
      "</p>" +
      (teach.definition
        ? '<p class="learn-definition">' + esc(loc(teach, "definition")) + "</p>"
        : "") +
      (teach.slot && teach.slot !== "other"
        ? '<p class="learn-usage"><span class="learn-usage-label">' +
          esc(t("learn.usageLabel")) +
          '</span><span class="learn-slot"><em>' +
          esc(slotLabel(teach.slot)) +
          "</em></span></p>"
        : "") +
      (teach.mnemonic ? '<p class="learn-hook">' + esc(loc(teach, "mnemonic")) + "</p>" : "") +
      (teach.confusedWith && teach.confusedWith.length
        ? '<p class="learn-teach-label">' +
          esc(t("learn.confuseLabel")) +
          '</p><div class="learn-confuse">' +
          teach.confusedWith
            .map(
              (other) =>
                '<span class="learn-confuse-chip"><b>' +
                esc(other.word) +
                "</b><i>" +
                esc(loc(other, "meaning")) +
                "</i></span>"
            )
            .join("") +
          "</div>"
        : "") +
      (examples
        ? '<p class="learn-teach-label">' +
          esc(t("learn.seenIn")) +
          '</p><div class="learn-examples">' +
          examples +
          "</div>"
        : "") +
      '<p class="learn-teach-note">' +
      esc(t("learn.teachTermNote")) +
      "</p>" +
      "</div>"
    );
  }

  function renderTeachTech(item) {
    const teach = item.teach;
    const parts = (teach.parts || [])
      .map(
        (part) =>
          '<button type="button" class="learn-slot" data-learn-term="' +
          esc(part.termId || "") +
          '" data-learn-sense="' +
          esc(part.senseId || "") +
          '">' +
          "<em>" +
          esc(slotLabel(part.slot)) +
          "</em>" +
          "<b>" +
          esc(part.word) +
          "</b>" +
          "<i>" +
          esc(loc(part, "meaning")) +
          "</i>" +
          "</button>"
      )
      .join('<span class="learn-slot-plus" aria-hidden="true">+</span>');
    const rule = teach.rule
      ? '<p class="learn-feedback-note">' + esc(loc(teach.rule, "explanation")) + "</p>"
      : "";
    const steps = listOf(teach, "keyPoints");
    const mistakes = listOf(teach, "mistakes");
    const stepsMarkup = steps.length
      ? '<p class="learn-teach-label">' +
        esc(t("learn.stepsLabel")) +
        "</p>" +
        '<ol class="learn-steps">' +
        steps.map((step) => "<li>" + esc(step) + "</li>").join("") +
        "</ol>"
      : "";
    const mistakesMarkup = mistakes.length
      ? '<p class="learn-teach-label">' +
        esc(t("learn.mistakesLabel")) +
        "</p>" +
        '<ul class="learn-mistakes">' +
        mistakes.map((mistake) => "<li>" + esc(mistake) + "</li>").join("") +
        "</ul>"
      : "";
    const stepsNote = steps.length
      ? '<p class="learn-teach-note">' + esc(t("learn.stepsNote")) + "</p>"
      : "";
    const contrast = teach.contrast
      ? '<p class="learn-teach-note">' +
        esc(t("learn.compareWith", { name: teach.contrast.name })) +
        "</p>"
      : "";
    return (
      '<div class="learn-prompt learn-teach">' +
      '<p class="learn-eyebrow">' +
      esc(t("learn.teachTechEyebrow")) +
      "</p>" +
      (teach.media
        ? frameStrip(teach.frames && teach.frames.length ? teach.frames : [teach.media])
        : "") +
      '<h2 class="learn-word">' +
      esc(teach.name) +
      (store.settings.audio ? speakBtn(teach.name) : "") +
      "</h2>" +
      '<p class="learn-translation">' +
      esc(loc(teach, "translation")) +
      "</p>" +
      '<p class="learn-teach-label">' +
      esc(t("learn.partsLabel")) +
      "</p>" +
      '<div class="learn-slots">' +
      parts +
      "</div>" +
      rule +
      (loc(teach, "cue") ? '<p class="learn-feedback-note">' + esc(loc(teach, "cue")) + "</p>" : "") +
      stepsMarkup +
      stepsNote +
      mistakesMarkup +
      contrast +
      (item.techId
        ? '<button type="button" class="learn-share" data-share-tech="' +
          esc(item.techId) +
          '">↗ ' +
          esc(t("modal.share")) +
          "</button>"
        : "") +
      "</div>"
    );
  }

  function renderTeachRule(item) {
    const teach = item.teach;
    const examples = (teach.examples || []).filter((ex) => (ex.parts || []).length);
    if (!examples.length) {
      return (
        '<div class="learn-prompt learn-teach">' +
        '<p class="learn-eyebrow">' +
        esc(t("learn.ruleEyebrow")) +
        "</p>" +
        '<p class="learn-teach-meaning">' +
        esc(loc(teach, "explanation")) +
        "</p>" +
        "</div>"
      );
    }
    /* Two real names, stacked so the words line up: the shared word sits in the
       same column, the changed words stand out. No abstract template. */
    const shared = sharedWords(examples);
    const rows = examples
      .map((ex) => {
        const parts = ex.parts
          .map((part) => {
            const isShared = shared.indexOf(part.word) >= 0;
            return (
              '<button type="button" class="learn-part learn-part-lg' +
              (isShared ? " is-shared" : "") +
              '" data-learn-term="' +
              esc(part.termId || "") +
              '" data-learn-sense="' +
              esc(part.senseId || "") +
              '"><b>' +
              esc(part.word) +
              "</b><i>" +
              esc(cleanGloss(loc(part, "meaning"))) +
              "</i></button>"
            );
          })
          .join('<span class="learn-part-sep" aria-hidden="true">+</span>');
        return (
          '<div class="learn-compose-row">' +
          '<div class="learn-compose-parts">' +
          parts +
          "</div>" +
          '<button type="button" class="learn-compose-name" data-open-card="' +
          esc(ex.id) +
          '">' +
          (ex.media ? '<img src="' + esc(ex.media.src) + '" alt="" loading="lazy">' : "") +
          "<b>" +
          esc(ex.name) +
          "</b><span>" +
          esc(loc(ex, "translation")) +
          '</span><span class="learn-compose-open">↗ ' +
          esc(t("learn.openCard")) +
          "</span></button></div>"
        );
      })
      .join("");
    const sharedList = shared
      .map((word) => {
        const part = examples[0].parts.find((p) => p.word === word);
        return word + " (" + cleanGloss(loc(part, "meaning")) + ")";
      })
      .join(", ");
    const note = shared.length
      ? '<p class="learn-compose-note">' +
        esc(t("learn.composeShared", { words: sharedList })) +
        " " +
        esc(t("learn.composeNote")) +
        "</p>"
      : "";
    return (
      '<div class="learn-prompt learn-teach">' +
      '<p class="learn-eyebrow">' +
      esc(t("learn.ruleEyebrow")) +
      "</p>" +
      '<h2 class="learn-compose-title">' +
      esc(t("learn.composeTitle")) +
      "</h2>" +
      '<p class="learn-teach-meaning">' +
      esc(loc(teach, "explanation")) +
      "</p>" +
      '<div class="learn-compose">' +
      rows +
      "</div>" +
      note +
      "</div>"
    );
  }

  function definitionHint(item) {
    if (!item.prompt || !item.prompt.definition) return "";
    return (
      '<button type="button" class="ghost learn-hint" data-learn-hint>' +
      esc(t("learn.hint")) +
      "</button>" +
      '<p class="learn-hint-text" hidden>' +
      esc(loc(item.prompt, "definition")) +
      "</p>"
    );
  }

  function renderTeachOrient(item) {
    const cats = (item.teach && item.teach.categories) || [];
    const list = cats
      .map(
        (cat) =>
          '<li class="learn-cat" style="--cat-color:' +
          esc(cat.color || "var(--accent)") +
          '">' +
          '<span class="learn-cat-mark" aria-hidden="true"></span>' +
          '<span class="learn-cat-body"><b>' +
          esc(cat.name) +
          "</b><i>" +
          esc(textOf(cat.label, lang())) +
          "</i>" +
          (cat.example ? "<small>" + esc(cat.example) + "</small>" : "") +
          "</span></li>"
      )
      .join("");
    return (
      '<div class="learn-prompt learn-teach">' +
      '<p class="learn-eyebrow">' +
      esc(t("learn.orientEyebrow")) +
      "</p>" +
      '<h2 class="learn-word">' +
      esc(t("learn.orientTitle")) +
      "</h2>" +
      '<p class="learn-teach-meaning">' +
      esc(t("learn.orientCopy")) +
      "</p>" +
      '<ul class="learn-cats">' +
      list +
      "</ul>" +
      "</div>"
    );
  }

  function renderPrompt(item) {
    if (item.kind === "teach_term") return renderTeachTerm(item);
    if (item.kind === "teach_tech") return renderTeachTech(item);
    if (item.kind === "teach_rule") return renderTeachRule(item);
    if (item.kind === "teach_orient") return renderTeachOrient(item);
    const eyebrow =
      item.kind === "term_meaning"
        ? t("learn.whichMeaning")
        : item.kind === "meaning_term" || item.kind === "audio_term"
          ? t("learn.whichTerm")
          : item.kind === "name_frame"
            ? t("learn.whichFrame")
            : item.kind === "frame_name"
              ? t("learn.whichName")
              : item.kind === "step_next"
                ? t("learn.stepNext")
                : item.kind === "step_odd"
                  ? t("learn.stepOdd")
                  : item.kind === "mistake_pick"
                    ? t("learn.stepMistake")
                    : t("learn.build");
    let head = "";
    if (item.kind === "term_meaning") {
      const kana = item.prompt.kana || (app().kanaFor ? app().kanaFor(item.prompt.word) : "");
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(eyebrow) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(item.prompt.word) +
        (store.settings.audio ? speakBtn(item.prompt.word) : "") +
        "</h2>" +
        (item.prompt.script ? '<p class="learn-script">' + esc(item.prompt.script) + "</p>" : "") +
        (kana ? '<p class="learn-kana">' + esc(kana) + "</p>" : "") +
        (item.prompt.context
          ? '<p class="learn-context">' + esc(t("learn.context", { name: item.prompt.context.name })) + "</p>"
          : "") +
        definitionHint(item) +
        "</div>";
    } else if (item.kind === "meaning_term") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(eyebrow) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(loc(item.prompt, "meaning")) +
        "</h2>" +
        (item.prompt.context
          ? '<p class="learn-context">' + esc(t("learn.context", { name: item.prompt.context.name })) + "</p>"
          : "") +
        definitionHint(item) +
        "</div>";
    } else if (item.kind === "definition_term") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(t("learn.readDefinition")) +
        "</p>" +
        '<p class="learn-definition learn-definition-prompt">' +
        esc(loc(item.prompt, "definition")) +
        "</p>" +
        "</div>";
    } else if (item.kind === "audio_term") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(eyebrow) +
        "</p>" +
        '<button type="button" class="learn-audio-big" data-learn-speak="' +
        esc(item.prompt.word) +
        '" aria-label="' +
        esc(t("learn.replay")) +
        '">🔊</button>' +
        '<p class="learn-context">' +
        esc(t("learn.replay")) +
        "</p>" +
        "</div>";
    } else if (item.kind === "name_frame") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(eyebrow) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(item.prompt.name) +
        (store.settings.audio ? speakBtn(item.prompt.name) : "") +
        "</h2>" +
        '<p class="learn-translation">' +
        esc(loc(item.prompt, "translation")) +
        "</p>" +
        "</div>";
    } else if (item.kind === "frame_name") {
      const known = learnedParts(item.prompt.parts)
        .map((part) => part.word + " (" + cleanGloss(loc(part, "meaning")) + ")")
        .join(" · ");
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(eyebrow) +
        "</p>" +
        frameStrip(item.prompt.frames) +
        (known
          ? '<button type="button" class="ghost learn-hint" data-learn-hint>' +
            esc(t("learn.hint")) +
            "</button>" +
            '<p class="learn-hint-text" hidden>' +
            esc(t("learn.wordRelated", { words: known })) +
            "</p>"
          : "") +
        "</div>";
    } else if (item.kind === "build_name") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(eyebrow) +
        "</p>" +
        frameStrip(item.prompt.media) +
        '<h2 class="learn-word">' +
        esc(loc(item.prompt, "translation")) +
        "</h2>" +
        (loc(item.prompt, "cue")
          ? '<p class="learn-feedback-note">' + esc(loc(item.prompt, "cue")) + "</p>"
          : "") +
        '<p class="learn-context">' +
        esc(t("learn.buildHint")) +
        "</p>" +
        "</div>";
    } else if (item.kind === "decode_name") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(t("learn.decodeEyebrow")) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(item.prompt.name) +
        (store.settings.audio ? speakBtn(item.prompt.name) : "") +
        "</h2>" +
        '<p class="learn-context">' +
        esc(t("learn.decodeHint")) +
        "</p>" +
        "</div>";
    } else if (item.kind === "name_category") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(t("learn.whichCategory")) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(item.prompt.name) +
        (store.settings.audio ? speakBtn(item.prompt.name) : "") +
        "</h2>" +
        "</div>";
    } else if (item.kind === "parse_name") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(t("learn.whichPiece", { meaning: loc(item.prompt, "meaning") })) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(item.prompt.name) +
        (store.settings.audio ? speakBtn(item.prompt.name) : "") +
        "</h2>" +
        '<div class="learn-words">' +
        (item.prompt.words || []).map((word) => '<span class="learn-word-chip">' + esc(word) + "</span>").join("") +
        "</div>" +
        "</div>";
    } else if (item.kind === "predict_meaning") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(t("learn.predict")) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(item.prompt.name) +
        (store.settings.audio ? speakBtn(item.prompt.name) : "") +
        "</h2>" +
        "</div>";
    } else if (item.kind === "contrast_name") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(t("learn.whichOfTwo")) +
        "</p>" +
        (item.prompt.media
          ? frameStrip(
              item.prompt.frames && item.prompt.frames.length
                ? item.prompt.frames
                : [item.prompt.media]
            )
          : "") +
        '<button type="button" class="ghost learn-hint" data-learn-hint>' +
        esc(t("learn.hint")) +
        "</button>" +
        '<p class="learn-hint-text" hidden>' +
        esc(loc(item.prompt, "cue")) +
        "</p>" +
        "</div>";
    } else if (item.kind === "step_next") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(t("learn.stepNext")) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(item.prompt.name) +
        (store.settings.audio ? speakBtn(item.prompt.name) : "") +
        "</h2>" +
        (loc(item.prompt, "translation")
          ? '<p class="learn-translation">' + esc(loc(item.prompt, "translation")) + "</p>"
          : "") +
        '<p class="learn-step-count">' +
        esc(
          t("learn.stepOf", {
            n: (item.prompt.stepIndex || 0) + 1,
            total: item.prompt.total || 0
          })
        ) +
        "</p>" +
        '<blockquote class="learn-step-prompt">' +
        esc(item.prompt.step) +
        "</blockquote>" +
        "</div>";
    } else if (item.kind === "step_odd" || item.kind === "mistake_pick") {
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(eyebrow) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(item.prompt.name) +
        (store.settings.audio ? speakBtn(item.prompt.name) : "") +
        "</h2>" +
        (loc(item.prompt, "translation")
          ? '<p class="learn-translation">' + esc(loc(item.prompt, "translation")) + "</p>"
          : "") +
        "</div>";
    } else if (item.kind === "type_term" || item.kind === "type_name") {
      const isName = item.kind === "type_name";
      const bank = (item.bank || [])
        .map(
          (word) =>
            '<button type="button" class="learn-bank-chip" data-learn-type-chip="' +
            esc(word) +
            '">' +
            esc(word) +
            "</button>"
        )
        .join("");
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(isName ? t("learn.typeName") : t("learn.typeTerm")) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(isName ? loc(item.prompt, "translation") : loc(item.prompt, "meaning")) +
        "</h2>" +
        '<div class="learn-type">' +
        '<input id="learn-type" class="learn-input" type="text" inputmode="latin" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" placeholder="' +
        esc(t("learn.typePlaceholder")) +
        '" aria-label="' +
        esc(isName ? t("learn.typeName") : t("learn.typeTerm")) +
        '"></div>' +
        '<div class="learn-bank" hidden>' +
        bank +
        "</div>" +
        "</div>";
    } else if (item.kind === "say_term" || item.kind === "say_name") {
      const isName = item.kind === "say_name";
      head =
        '<div class="learn-prompt">' +
        '<p class="learn-eyebrow">' +
        esc(t("learn.sayIt")) +
        "</p>" +
        '<h2 class="learn-word">' +
        esc(isName ? loc(item.prompt, "translation") : loc(item.prompt, "meaning")) +
        "</h2>" +
        '<p class="learn-context">' +
        esc(t("learn.sayHint")) +
        "</p>" +
        "</div>";
    }
    if (
      item.kind === "type_term" ||
      item.kind === "type_name" ||
      item.kind === "say_term" ||
      item.kind === "say_name"
    ) {
      return head;
    }
    if (item.kind === "build_name" || item.kind === "decode_name") return head + buildMarkup(item);
    return head + choiceButtons(item);
  }

  function renderActions(item) {
    const sub = (buttons) => '<div class="learn-actions-sub">' + buttons + "</div>";
    const skip =
      '<button type="button" class="ghost" data-learn-unsure>' +
      esc(t("learn.showAnswer")) +
      "</button>";
    if (item.kind.indexOf("teach") === 0) {
      return (
        '<button type="button" class="primary" data-learn-next>' + esc(t("learn.gotIt")) + "</button>"
      );
    }
    if (item.kind === "type_term" || item.kind === "type_name") {
      return (
        '<button type="button" class="primary" data-learn-submit>' +
        esc(t("learn.check")) +
        "</button>" +
        sub(
          '<button type="button" class="ghost" data-learn-bank>' +
            esc(t("learn.wordBank")) +
            "</button>" +
            skip
        )
      );
    }
    if (item.kind === "say_term" || item.kind === "say_name") {
      return (
        '<button type="button" class="primary" data-learn-speak="' +
        esc(item.answerText) +
        '">' +
        esc(t("learn.listenModel")) +
        "</button>" +
        sub(
          '<button type="button" class="ghost" data-learn-self="good">' +
            esc(t("learn.correct")) +
            "</button>" +
            '<button type="button" class="ghost" data-learn-self="again">' +
            esc(t("learn.notYet")) +
            "</button>"
        )
      );
    }
    if (item.kind === "build_name" || item.kind === "decode_name") {
      return (
        '<button type="button" class="primary" data-learn-check>' +
        esc(t("learn.check")) +
        "</button>" +
        sub(
          '<button type="button" class="ghost" data-learn-clear>' +
            esc(t("learn.clear")) +
            "</button>" +
            skip
        )
      );
    }
    return sub(skip);
  }

  function gradeItem(item, grade) {
    const today = todayISO();
    const key = item.nodeKey;
    store.items[key] = Scheduler.grade(store.items[key], grade, today);
    if (item.nodeKey.indexOf("term:") === 0) {
      const mastery = store.termMastery[item.senseId] || { recognize: 0, produce: 0, hear: 0 };
      const strand = item.strand || "recognize";
      mastery[strand] = clamp((mastery[strand] || 0) + (grade === "again" ? -1 : 1), 0, 3);
      store.termMastery[item.senseId] = mastery;
    } else {
      const mastery = store.mastery[item.techId] || { read: 0, say: 0, see: 0, apply: 0 };
      const strand = item.strand || "see";
      mastery[strand] = clamp((mastery[strand] || 0) + (grade === "again" ? -1 : 1), 0, 3);
      store.mastery[item.techId] = mastery;
      if (store.studied && store.studied[item.techId] === false) delete store.studied[item.techId];
      if ((item.kind === "build_name" || item.kind === "type_name") && grade !== "again") {
        (item.senseIds || []).forEach((senseId) => {
          const termMastery = store.termMastery[senseId] || { recognize: 0, produce: 0, hear: 0 };
          termMastery.produce = clamp((termMastery.produce || 0) + 1, 0, 3);
          store.termMastery[senseId] = termMastery;
        });
      }
    }
    saveStore(store);
  }

  function markChoices(item, selected) {
    $$(".learn-choice", $("#learn-session")).forEach((button, index) => {
      const choice = item.choices[index];
      button.classList.toggle("is-selected", index === selected);
      button.classList.toggle("is-correct", Boolean(choice && choice.correct));
      button.classList.toggle("is-wrong", index === selected && !(choice && choice.correct));
      button.disabled = true;
      button.setAttribute("aria-pressed", String(index === selected));
    });
  }

  function partsLine(parts) {
    if (!parts || !parts.length) return "";
    return (
      '<p class="learn-feedback-note">' +
      esc(parts.map((part) => part.word + " (" + loc(part, "meaning") + ")").join(" + ")) +
      "</p>"
    );
  }

  /* The label of the answer the learner should have picked. A wrong answer is
     reported with that label, never with the item's subject: a "what does it
     mean?" item is wrong about a meaning, not about the technique name it
     happens to be attached to. */
  function correctChoiceLabel(item) {
    const correctChoice = ((item && item.choices) || []).find((choice) => choice.correct);
    if (correctChoice) return correctChoice.label;
    return (item && item.feedback && (item.feedback.term || item.feedback.name)) || "";
  }

  function renderFeedback(item, correct, chosen, typed) {
    const actions = $("#learn-actions");
    if (!actions) return;
    const title = correct
      ? '<p class="learn-feedback-title is-good">' + esc(t("learn.correct")) + "</p>"
      : '<p class="learn-feedback-title is-bad">' + esc(t("learn.notYet")) + "</p>";
    const spellingNote =
      typed && typed.close
        ? '<p class="learn-feedback-note">' + esc(t("learn.closeSpelling", { answer: typed.target })) + "</p>"
        : "";
    let body = "";
    if (item.kind === "step_next" || item.kind === "step_odd" || item.kind === "mistake_pick") {
      const steps = (item.feedback && item.feedback.steps) || [];
      const nextIndex = item.kind === "step_next" ? (item.prompt.stepIndex || 0) + 1 : -1;
      const stepsMarkup = steps.length
        ? '<ol class="learn-steps learn-steps-feedback">' +
          steps
            .map(
              (step, index) =>
                "<li" +
                (index === nextIndex ? ' class="is-next"' : "") +
                ">" +
                esc(step) +
                "</li>"
            )
            .join("") +
          "</ol>"
        : "";
      body =
        "<p><b>" +
        esc(item.feedback.name) +
        "</b> · " +
        esc(loc(item.feedback, "translation")) +
        "</p>" +
        (item.kind === "step_next"
          ? '<p class="learn-feedback-note"><b>' +
            esc(t("learn.stepNextLabel")) +
            ":</b> " +
            esc(item.feedback.next) +
            "</p>"
          : "") +
        (item.kind === "step_odd"
          ? '<p class="learn-feedback-note">' +
            esc(t("learn.stepBelongs", { name: item.feedback.sourceName })) +
            "</p>"
          : "") +
        (item.kind === "mistake_pick"
          ? '<p class="learn-feedback-note"><b>' +
            esc(t("learn.stepMistakeLabel")) +
            ":</b> " +
            esc(item.feedback.mistake) +
            "</p>"
          : "") +
        stepsMarkup +
        (loc(item.feedback, "cue")
          ? '<p class="learn-feedback-note">' + esc(loc(item.feedback, "cue")) + "</p>"
          : "");
    } else if (item.kind === "build_name") {
      body =
        "<p><b>" +
        esc(item.prompt.name) +
        "</b> · " +
        esc(loc(item.prompt, "translation")) +
        "</p>" +
        partsLine(item.feedback && item.feedback.parts);
    } else if (
      item.kind === "name_frame" ||
      item.kind === "frame_name" ||
      item.kind === "parse_name" ||
      item.kind === "predict_meaning" ||
      item.kind === "type_name" ||
      item.kind === "say_name" ||
      item.kind === "decode_name"
    ) {
      const tech = PACK.techById[item.techId];
      body =
        "<p><b>" +
        esc(tech.name) +
        "</b> · " +
        esc(loc(tech, "translation")) +
        "</p>" +
        partsLine(item.feedback && item.feedback.parts) +
        (loc(tech, "cue") ? '<p class="learn-feedback-note">' + esc(loc(tech, "cue")) + "</p>" : "");
    } else if (item.kind === "name_category") {
      body =
        "<p><b>" +
        esc(item.feedback.name) +
        "</b> · " +
        esc(loc(item.feedback, "translation")) +
        "</p>" +
        '<p class="learn-feedback-note">' +
        esc(t("learn.categoryIs", { category: item.feedback.category })) +
        "</p>";
    } else if (item.kind === "contrast_name") {
      const tech = PACK.techById[item.techId];
      const partner = PACK.techById[item.partnerId];
      const diff = item.feedback.diff;
      body =
        "<p><b>" +
        esc(tech.name) +
        "</b> · " +
        esc(loc(tech, "translation")) +
        "</p>" +
        (diff
          ? '<p class="learn-feedback-note">' +
            esc(
              t("learn.compareAtoms", {
                a: diff.a.word,
                aMeaning: loc(diff.a, "meaning"),
                b: diff.b.word,
                bMeaning: loc(diff.b, "meaning")
              })
            ) +
            "</p>"
          : "") +
        (partner
          ? '<p class="learn-feedback-note">' + esc(t("learn.compareWith", { name: partner.name })) + "</p>"
          : "");
    } else {
      const sense = item.senseId
        ? PACK.senses.find((entry) => entry.id === item.senseId) || null
        : null;
      const uses = (sense && sense.techniques) || [];
      const usesMarkup = exampleCards(uses, 3);
      body =
        "<p><b>" +
        esc(item.feedback.term) +
        "</b> · " +
        esc(loc(item.feedback, "meaning")) +
        "</p>" +
        (item.feedback.definition
          ? '<p class="learn-feedback-note">' + esc(loc(item.feedback, "definition")) + "</p>"
          : "") +
        (item.feedback.mnemonic
          ? '<p class="learn-feedback-note">' + esc(loc(item.feedback, "mnemonic")) + "</p>"
          : "") +
        (usesMarkup
          ? '<p class="learn-teach-label">' +
            esc(t("learn.wordAppears", { n: uses.length })) +
            '</p><div class="learn-examples">' +
            usesMarkup +
            "</div>"
          : "");
    }
    if (!correct && chosen) {
      body =
        '<p class="learn-contrast">' +
        esc(
          t("learn.contrast", {
            chosen: chosen.label,
            correct: correctChoiceLabel(item)
          })
        ) +
        "</p>" +
        body;
    }
    /* A word question is answered about the word, so its card is the word's
       card — meaning, definition, confusions and the names it appears in — not
       the first technique that happens to use it. */
    const link = item.senseId && item.termId
      ? '<button type="button" class="ghost" data-learn-term="' +
        esc(item.termId) +
        '" data-learn-sense="' +
        esc(item.senseId) +
        '">' +
        esc(t("learn.openCard")) +
        "</button>"
      : item.techId
        ? '<button type="button" class="ghost" data-open-card="' +
          esc(item.techId) +
          '">' +
          esc(t("learn.openCard")) +
          "</button>"
        : "";
    actions.innerHTML =
      '<div class="learn-feedback" role="status">' +
      title +
      spellingNote +
      body +
      '<div class="learn-feedback-actions">' +
      link +
      '<button type="button" class="primary" data-learn-next>' +
      esc(t("learn.next")) +
      "</button>" +
      "</div>" +
      "</div>";
    const next = $("[data-learn-next]", actions);
    if (next) next.focus({ preventScroll: true });
  }

  function answerChoice(index) {
    if (session.answered || !session.active) return;
    const item = session.queue[session.index];
    const choice = item.choices[index];
    if (!choice) return;
    session.answered = true;
    session.selected = index;
    session.total += 1;
    const correct = Boolean(choice.correct);
    if (correct) session.correct += 1;
    else { recordMiss(item); scheduleRetry(); }
    gradeItem(item, correct ? "good" : "again");
    markChoices(item, index);
    renderFeedback(item, correct, choice);
    persistSession();
  }

  function revealAnswer() {
    if (session.answered || !session.active) return;
    const item = session.queue[session.index];
    session.answered = true;
    session.total += 1;
    recordMiss(item);
    scheduleRetry();
    gradeItem(item, "again");
    if (item.choices) {
      $$(".learn-choice", $("#learn-session")).forEach((button, index) => {
        button.disabled = true;
        if (item.choices[index] && item.choices[index].correct) button.classList.add("is-correct");
      });
    }
    if (item.answerText) {
      const input = $("#learn-type");
      if (input) {
        input.value = item.answerText;
        input.disabled = true;
        input.classList.add("is-wrong");
      }
    }
    renderFeedback(item, false, null);
    persistSession();
  }

  function addChip(index) {
    const item = session.queue[session.index];
    if (!item || session.answered) return;
    if (session.built.indexOf(index) >= 0) return;
    if (session.built.length >= item.answer.length) return;
    session.built.push(index);
    const stage = $("#learn-stage");
    if (stage) stage.innerHTML = renderPrompt(item);
  }

  function removeChip(position) {
    if (session.answered) return;
    session.built.splice(position, 1);
    const item = session.queue[session.index];
    const stage = $("#learn-stage");
    if (stage) stage.innerHTML = renderPrompt(item);
  }

  function clearBuild() {
    session.built = [];
    const item = session.queue[session.index];
    const stage = $("#learn-stage");
    if (stage) stage.innerHTML = renderPrompt(item);
  }

  function checkBuild() {
    if (session.answered || !session.active) return;
    const item = session.queue[session.index];
    if (session.built.length !== item.answer.length) return;
    const chosen = session.built.map((index) => item.chips[index].senseId);
    const correct = item.answer.every((senseId, index) => senseId === chosen[index]);
    session.answered = true;
    session.total += 1;
    if (correct) session.correct += 1;
    else { recordMiss(item); scheduleRetry(); }
    gradeItem(item, correct ? "good" : "again");
    renderFeedback(item, correct, null);
    persistSession();
  }

  function itemLabel(item) {
    if (item.techId && PACK.techById[item.techId]) return PACK.techById[item.techId].name;
    if (item.feedback && item.feedback.term) return item.feedback.term;
    return (item.prompt && item.prompt.word) || "—";
  }

  function recordMiss(item) {
    if (!session.missed) session.missed = [];
    const label = itemLabel(item);
    if (session.missed.indexOf(label) < 0) session.missed.push(label);
  }

  /* A wrong answer comes back two or three items later, so the learner gets an
     immediate second try instead of only a red mark. One retry per item, and
     never in a checkpoint (exam, proof, primer) — those are tests, not lessons. */
  function scheduleRetry() {
    const at = retryInsertAt(session.queue, session.index, {
      exam: session.exam,
      proof: session.proof,
      primer: session.primer
    });
    if (at < 0) return;
    const retry = Object.assign({}, session.queue[session.index]);
    retry._retried = true;
    session.queue.splice(at, 0, retry);
  }

  /* Say-it-out-loud is self-assessed: the app never judges an accent. */
  function selfGrade(correct) {
    if (session.answered || !session.active) return;
    const item = session.queue[session.index];
    session.answered = true;
    session.total += 1;
    if (correct) session.correct += 1;
    else { recordMiss(item); scheduleRetry(); }
    gradeItem(item, correct ? "good" : "again");
    renderFeedback(item, correct, null);
    persistSession();
    if (store.settings.audio !== false) setTimeout(() => speak(item.answerText), 180);
  }

  function appendType(word) {
    const input = $("#learn-type");
    if (!input || input.disabled) return;
    const current = input.value.trim();
    input.value = current ? current + " " + word : word;
    input.focus();
  }

  function checkTyped() {
    if (session.answered || !session.active) return;
    const item = session.queue[session.index];
    if (!item || !item.answerText) return;
    const input = $("#learn-type");
    const result = matchTyped(item.answerText, input ? input.value : "");
    session.answered = true;
    session.total += 1;
    if (result.correct) session.correct += 1;
    else { recordMiss(item); scheduleRetry(); }
    gradeItem(item, result.correct ? (result.close ? "hard" : "good") : "again");
    if (input) {
      input.disabled = true;
      input.classList.toggle("is-correct", result.correct);
      input.classList.toggle("is-wrong", !result.correct);
      if (!result.correct) input.value = item.answerText;
    }
    renderFeedback(item, result.correct, null, result);
    persistSession();
  }

  function nextItem() {
    session.index += 1;
    renderCurrent();
    persistSession();
  }

  function renderSummary() {
    const stage = $("#learn-stage");
    const actions = $("#learn-actions");
    if (!stage || !actions) return;
    session.finished = true;
    clearSavedSession();

    /* A checkpoint reports a score, not a list of what was learned. */
    if (session.exam) {
      const pct = session.total ? Math.round((session.correct / session.total) * 100) : 0;
      const passed = session.total >= 6 && pct >= Math.round((session.passMark || 0.8) * 100);
      stage.innerHTML =
        '<div class="learn-summary">' +
        '<p class="eyebrow">' +
        esc(t("learn.examTitle")) +
        "</p>" +
        '<h2 class="learn-exam-score' +
        (passed ? " is-pass" : "") +
        '">' +
        pct +
        "%</h2>" +
        "<p>" +
        esc(
          t(passed ? "learn.examPass" : "learn.examFail", {
            correct: session.correct,
            total: session.total
          })
        ) +
        "</p>" +
        (session.missed && session.missed.length
          ? '<p class="learn-summary-list">' + esc(session.missed.slice(0, 8).join(" · ")) + "</p>"
          : "") +
        "</div>";
      actions.innerHTML =
        '<div class="learn-summary-actions">' +
        '<button type="button" class="primary" data-learn-done>' +
        esc(t("learn.backHome")) +
        "</button>" +
        '<button type="button" class="ghost" data-learn-exam-again>' +
        esc(t("learn.repeat")) +
        "</button>" +
        "</div>";
      const doneExam = $("[data-learn-done]", actions);
      if (doneExam) doneExam.focus({ preventScroll: true });
      return;
    }

    const grade = learnGrade();
    const due = countDue(PACK, store, grade, todayISO());
    const words = [];
    const names = [];
    session.queue.forEach((item) => {
      if (item.kind === "teach_term" && words.indexOf(item.teach.word) < 0) words.push(item.teach.word);
      if (item.kind === "teach_tech" && names.indexOf(item.teach.name) < 0) names.push(item.teach.name);
    });
    stage.innerHTML =
      '<div class="learn-summary">' +
      '<p class="eyebrow">' +
      esc(t("learn.summaryTitle")) +
      "</p>" +
      "<h2>" +
      esc(t("learn.summaryLearned", { words: words.length, names: names.length })) +
      "</h2>" +
      (words.length ? '<p class="learn-summary-list">' + esc(words.join(" · ")) + "</p>" : "") +
      (names.length ? '<p class="learn-summary-list">' + esc(names.join(" · ")) + "</p>" : "") +
      (session.proof
        ? "<p>" +
          esc(t("learn.readable", { n: readableNames(PACK, store, 2).length, total: PACK.techniques.length })) +
          "</p>"
        : "") +
      "<p>" +
      esc(t("learn.summaryTomorrow", { n: due })) +
      "</p>" +
      "</div>";
    actions.innerHTML =
      '<div class="learn-summary-actions">' +
      '<button type="button" class="primary" data-learn-done>' +
      esc(t("learn.backHome")) +
      "</button>" +
      '<button type="button" class="ghost" data-learn-again>' +
      esc(t("learn.repeat")) +
      "</button>" +
      "</div>";
    const done = $("[data-learn-done]", actions);
    if (done) done.focus({ preventScroll: true });
  }

  function renderCheckpoint() {
    const stage = $("#learn-stage");
    const actions = $("#learn-actions");
    if (!stage || !actions) return;
    stage.innerHTML =
      '<div class="learn-summary">' +
      '<p class="eyebrow">' +
      esc(t("learn.openEnded")) +
      "</p>" +
      "<h2>" +
      esc(t("learn.keepGoing")) +
      "</h2>" +
      "<p>" +
      esc(t("learn.keepGoingCopy")) +
      "</p>" +
      "</div>";
    actions.innerHTML =
      '<div class="learn-summary-actions">' +
      '<button type="button" class="primary" data-learn-more>' +
      esc(t("learn.continue")) +
      "</button>" +
      '<button type="button" class="ghost" data-learn-summary>' +
      esc(t("learn.finish")) +
      "</button>" +
      "</div>";
  }

  function finishSession() {
    if (!session.active) return;
    if (session.primer) {
      closeSession();
      return;
    }
    const elapsed = Math.max(1, Math.round((Date.now() - session.startedAt) / 60000));
    const today = todayISO();
    store.stats.sessions += 1;
    store.stats.minutes += elapsed;
    store.stats.lastSession = today;
    if (store.stats.lastDay !== today) {
      const yesterday = addDays(today, -1);
      store.stats.streak = store.stats.lastDay === yesterday ? (store.stats.streak || 0) + 1 : 1;
      store.stats.lastDay = today;
    }
    saveStore(store);
    renderSummary();
  }

  function closeSession() {
    if (session.active) persistSession();
    closeTermPanel();
    session.active = false;
    document.body.classList.remove("is-learning");
    const overlay = $("#learn-session");
    if (overlay) overlay.hidden = true;
    const stage = $("#learn-stage");
    if (stage) stage.innerHTML = "";
    const actions = $("#learn-actions");
    if (actions) actions.innerHTML = "";
    renderDashboard();
    renderToday();
  }

  function moreItems() {
    const grade = session.grade || learnGrade();
    const context = session.focus || currentLessonContext();
    const sourceKey = context.source + "|" + context.ids.join(",");
    const built = buildQueue(PACK, store, {
      minutes: 0,
      grade: grade,
      lang: lang(),
      focusTechIds: context.ids,
      focusLabel: context.label,
      focusSource: context.source,
      focusTotal: context.total,
      sourceKey: sourceKey
    });
    const existing = new Set(session.queue.map((item) => item.id));
    session.queue = session.queue.concat(built.items.filter((item) => !existing.has(item.id)));
    session.finished = false;
    renderCurrent();
    persistSession();
  }

  function syncSettingsUI() {
    $$("#learn-text-seg [data-learn-text]").forEach((button) => {
      const active = Number(button.getAttribute("data-learn-text")) === store.settings.textScale;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const reduce = $("#learn-reduce-motion");
    if (reduce) reduce.checked = Boolean(store.settings.reduceMotion);
    const hide = $("#learn-hide-scores");
    if (hide) hide.checked = Boolean(store.settings.hideScores);
    const audio = $("#learn-audio");
    if (audio) audio.checked = Boolean(store.settings.audio);
  }

  /* ---- backup link and progress code ---- */

  function bytesToBase64url(bytes) {
    let binary = "";
    for (let i = 0; i < bytes.length; i += 1) binary += String.fromCharCode(bytes[i]);
    return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
  }

  /* The payload is plain ASCII JSON (keys, dates, numbers), so a byte-per-char
     conversion is exact and saves depending on TextEncoder. */
  function payloadBytes(text) {
    if (typeof TextEncoder === "function") return new TextEncoder().encode(text);
    const bytes = new Uint8Array(text.length);
    for (let i = 0; i < text.length; i += 1) bytes[i] = text.charCodeAt(i) & 0xff;
    return bytes;
  }

  function payloadText(bytes) {
    if (typeof TextDecoder === "function") return new TextDecoder().decode(bytes);
    let out = "";
    for (let i = 0; i < bytes.length; i += 1) out += String.fromCharCode(bytes[i]);
    return out;
  }

  function base64urlToBytes(text) {
    const padded = String(text).replace(/-/g, "+").replace(/_/g, "/");
    const binary = atob(padded);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i += 1) bytes[i] = binary.charCodeAt(i);
    return bytes;
  }

  /* "z" is gzip, "u" is plain; both are base64url, so the result is safe in a
     URL. gzip is used when the browser provides CompressionStream. */
  async function encodeProgress(text) {
    if (typeof CompressionStream === "function" && typeof Response === "function") {
      try {
        const stream = new Blob([text]).stream().pipeThrough(new CompressionStream("gzip"));
        const buffer = await new Response(stream).arrayBuffer();
        return "z" + bytesToBase64url(new Uint8Array(buffer));
      } catch (_) {
        /* fall through to plain */
      }
    }
    return "u" + bytesToBase64url(payloadBytes(text));
  }

  async function decodeProgress(code) {
    const text = String(code || "");
    const body = text.slice(1);
    if (text.charAt(0) === "z" && typeof DecompressionStream === "function") {
      const stream = new Blob([base64urlToBytes(body)])
        .stream()
        .pipeThrough(new DecompressionStream("gzip"));
      const buffer = await new Response(stream).arrayBuffer();
      return new TextDecoder().decode(buffer);
    }
    return payloadText(base64urlToBytes(text.charAt(0) === "u" ? body : text));
  }

  function codeFromInput(input) {
    const text = String(input || "").trim();
    if (!text) return "";
    const match = text.match(/[?&#]p=([A-Za-z0-9\-_]+)/);
    return match ? match[1] : text;
  }

  /* The folder the app is served from, so a backup link points at the app and
     not at the current view. */
  function pageBase() {
    return location.href.split("#")[0].split("?")[0].replace(/[^/]*$/, "");
  }

  function applyRestored(parsed) {
    const next = deserialize(JSON.stringify(parsed));
    next.settings = Object.assign(createStore().settings, next.settings || {});
    next.stats = Object.assign(createStore().stats, next.stats || {});
    next.items = next.items || {};
    next.mastery = next.mastery || {};
    next.termMastery = next.termMastery || {};
    next.lessons = next.lessons && typeof next.lessons === "object" ? next.lessons : {};
    next.manual = Array.isArray(next.manual) ? next.manual : [];
    store = next;
    clearSavedSession();
    saveStore(store);
    applySettings();
    renderDashboard();
    renderToday();
    syncSettingsUI();
  }

  async function backupLink() {
    const code = await encodeProgress(JSON.stringify(compactProgress(store)));
    return pageBase() + "?p=" + code;
  }

  async function restoreFromCode(code) {
    const text = await decodeProgress(codeFromInput(code));
    applyRestored(JSON.parse(text));
  }

  function exportProgress() {
    const blob = new Blob([serialize(store)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "jiujitsu-learn-progress.json";
    link.click();
    URL.revokeObjectURL(url);
  }

  function importProgress(file) {
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const next = deserialize(String(reader.result));
        next.settings = Object.assign(createStore().settings, next.settings || {});
        next.stats = Object.assign(createStore().stats, next.stats || {});
        next.items = next.items || {};
        next.mastery = next.mastery || {};
        next.termMastery = next.termMastery || {};
        next.lessons = next.lessons && typeof next.lessons === "object" ? next.lessons : {};
        next.manual = Array.isArray(next.manual) ? next.manual : [];
        store = next;
        clearSavedSession();
        saveStore(store);
        applySettings();
        renderDashboard();
        syncSettingsUI();
        alert(t("learn.importDone"));
      } catch (_) {
        alert(t("learn.importError"));
      }
    };
    reader.readAsText(file);
  }

  function onKey(event) {
    if (!session.active) return;
    /* A technique card is a layer above the lesson. Its own Escape handler
       closes it; the lesson must not react or the card would be lost. */
    const modal = document.getElementById("modal");
    if (modal && !modal.hidden) return;
    /* A word panel is a layer between the card and the lesson. */
    const term = document.getElementById("learn-term");
    if (term && !term.hidden) {
      if (event.key === "Escape") {
        event.preventDefault();
        closeTermPanel();
      }
      return;
    }
    const el = event.target;
    const typing = el && (el.tagName === "INPUT" || el.tagName === "TEXTAREA");
    if (event.key === "Escape") {
      event.preventDefault();
      closeSession();
      return;
    }
    if (event.key === "Enter") {
      if (typing && !session.answered) {
        event.preventDefault();
        checkTyped();
        return;
      }
      const next = $("[data-learn-next]");
      if (next) {
        event.preventDefault();
        next.click();
        return;
      }
      if (typing) return;
      const check = $("[data-learn-check]");
      if (check) {
        event.preventDefault();
        check.click();
      }
      return;
    }
    if (typing) return;
    if (/^[1-9]$/.test(event.key) && !session.answered) {
      const index = Number(event.key) - 1;
      const button = $$(".learn-choice", $("#learn-session"))[index];
      if (button) {
        event.preventDefault();
        button.click();
      }
    }
  }

  function bindEvents() {
    /* Closing the study sheet is the natural end of a class session. If every
       technique has been studied, return to the learner's own programme. */
    window.addEventListener("atlas:sheetclosed", (event) => {
      if (classGuidedStarting) return;
      if (!event.detail || event.detail.id !== "sheet-class-study") return;
      const context = currentLessonContext();
      if (context.source === "shared" && classIsComplete(context)) finishClass();
    });
    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-learn-resume]")) {
        resumeSavedSession();
        return;
      }
      if (event.target.closest("[data-learn-resume-discard]")) {
        if (!confirm(t("learn.resumeDiscardConfirm"))) return;
        clearSavedSession();
        renderDashboard();
        renderToday();
        return;
      }
      const todaySave = event.target.closest("[data-today-save]");
      if (todaySave) {
        const shareNow = todaySave.getAttribute("data-today-save") === "share";
        const saved = saveTodayClass();
        if (saved && shareNow) shareLesson(saved);
        return;
      }
      const todayPickBtn = event.target.closest("[data-today-pick]");
      if (todayPickBtn) {
        toggleTodayPick(todayPickBtn.getAttribute("data-today-pick"));
        return;
      }
      const todayRemove = event.target.closest("[data-today-remove]");
      if (todayRemove) {
        removeTodayPick(todayRemove.getAttribute("data-today-remove"));
        return;
      }
      const todayShare = event.target.closest("[data-today-share]");
      if (todayShare) {
        const lesson = store.lessons && store.lessons[todayShare.getAttribute("data-today-share")];
        if (lesson) shareLesson(lesson);
        return;
      }
      const todayStudy = event.target.closest("[data-today-study]");
      if (todayStudy) {
        studyLessonById(todayStudy.getAttribute("data-today-study"));
        return;
      }
      const todayView = event.target.closest("[data-today-view]");
      if (todayView) {
        openLessonView(todayView.getAttribute("data-today-view"));
        return;
      }
      if (event.target.closest("[data-today-more]")) {
        const lesson = todaySavedId && store.lessons ? store.lessons[todaySavedId] : null;
        todayPick = new Set(lesson ? lesson.techIds : []);
        todaySavedId = null;
        todayQuery = "";
        renderToday();
        const input = $("#today-search");
        if (input) input.focus();
        return;
      }
      if (event.target.closest("[data-learn-open-lessons]")) {
        openLessonSheet("source");
        return;
      }
      const categoryButton = event.target.closest("[data-learn-category]");
      if (categoryButton) {
        selectLessonCategory(categoryButton.getAttribute("data-learn-category"));
        return;
      }
      if (event.target.closest("[data-learn-pick-all]")) {
        selectAllShownPicks();
        return;
      }
      if (event.target.closest("[data-learn-pick-clear]")) {
        lessonPick.clear();
        renderLessonPickList();
        return;
      }
      if (event.target.closest("[data-learn-teach]")) {
        openLessonSheet("create", { teach: true });
        return;
      }
      if (event.target.closest("[data-learn-teach-page]")) {
        openLessonSheet("create", { teach: true });
        return;
      }
      if (event.target.closest("[data-learn-back-learn]")) {
        if (app().setView) app().setView("learn");
        return;
      }
      if (event.target.closest("[data-learn-import-start]")) {
        addPendingLesson("start");
        return;
      }
      if (event.target.closest("[data-learn-import-add]")) {
        addPendingLesson(false);
        return;
      }
      if (event.target.closest("[data-learn-import-study]")) {
        addPendingLesson(importCounts().study > 0 ? "study" : false);
        return;
      }
      const importKnown = event.target.closest("[data-import-known]");
      if (importKnown) {
        toggleImportKnown(importKnown.getAttribute("data-import-known"));
        return;
      }
      if (event.target.closest("[data-class-study]")) {
        openClassStudy();
        return;
      }
      if (event.target.closest("[data-class-study-guided]")) {
        classGuidedStarting = true;
        if (app().closeSheet) app().closeSheet();
        openSession(store.settings.minutes);
        classGuidedStarting = false;
        return;
      }
      if (event.target.closest("[data-learn-start-guided]")) {
        openSession(store.settings.minutes);
        return;
      }
      if (event.target.closest("[data-class-finish]")) {
        if (app().closeSheet) app().closeSheet();
        finishClass();
        return;
      }
      const classOpen = event.target.closest("[data-class-study-open]");
      if (classOpen) {
        if (app().openModal) {
          app().openModal(classOpen.getAttribute("data-class-study-open"), { updateHash: false });
        }
        return;
      }
      const classTech = event.target.closest("[data-class-study-tech]");
      if (classTech) {
        const id = classTech.getAttribute("data-class-study-tech");
        toggleClassStudied(id);
        renderDashboard();
        renderClassStudy();
        const next = $$("[data-class-study-tech]").find(
          (button) => button.getAttribute("data-class-study-tech") === id
        );
        if (next) next.focus({ preventScroll: true });
        return;
      }
      const openTech = event.target.closest("[data-learn-open-tech]");
      if (openTech) {
        if (app().openModal) {
          app().openModal(openTech.getAttribute("data-learn-open-tech"), { updateHash: false });
        }
        return;
      }
      if (event.target.closest("[data-learn-import-cancel]")) {
        cancelPendingLesson();
        return;
      }
      const sourceButton = event.target.closest("[data-learn-source]");
      if (sourceButton) {
        setLessonSource(sourceButton.getAttribute("data-learn-source"));
        return;
      }
      if (event.target.closest("[data-learn-source-done]")) {
        if (app().closeSheet) app().closeSheet();
        return;
      }
      const lessonToggle = event.target.closest("[data-learn-lesson-toggle]");
      if (lessonToggle) {
        toggleLessonSelection(lessonToggle.getAttribute("data-learn-lesson-toggle"));
        return;
      }
      const lessonShare = event.target.closest("[data-learn-lesson-share]");
      if (lessonShare) {
        shareLessonById(lessonShare.getAttribute("data-learn-lesson-share"));
        return;
      }
      const lessonCopy = event.target.closest("[data-learn-lesson-copy]");
      if (lessonCopy) {
        copyLessonById(lessonCopy.getAttribute("data-learn-lesson-copy"));
        return;
      }
      const lessonView = event.target.closest("[data-learn-lesson-view]");
      if (lessonView) {
        openLessonView(lessonView.getAttribute("data-learn-lesson-view"));
        return;
      }
      const lessonEdit = event.target.closest("[data-learn-lesson-edit]");
      if (lessonEdit) {
        const lesson = store.lessons && store.lessons[lessonEdit.getAttribute("data-learn-lesson-edit")];
        if (lesson) {
          if (app().closeSheet) app().closeSheet();
          openLessonSheet("edit", { lesson: lesson });
        }
        return;
      }
      const lessonDelete = event.target.closest("[data-learn-lesson-delete]");
      if (lessonDelete) {
        removeLessonById(lessonDelete.getAttribute("data-learn-lesson-delete"));
        return;
      }
      const lessonRemove = event.target.closest("[data-learn-lesson-remove]");
      if (lessonRemove) {
        removeLessonById(lessonRemove.getAttribute("data-learn-lesson-remove"));
        return;
      }
      if (event.target.closest("[data-learn-lesson-new]")) {
        openLessonSheet("create");
        return;
      }
      if (event.target.closest("[data-learn-lesson-back]")) {
        lessonSheetMode = "source";
        renderLessonSheet();
        return;
      }
      if (event.target.closest("[data-learn-lesson-confirm]")) {
        confirmLessonPicks();
        return;
      }
      const pick = event.target.closest("[data-learn-pick]");
      if (pick) {
        toggleLessonPick(pick.getAttribute("data-learn-pick"));
        return;
      }
      if (event.target.closest("[data-learn-term-close]")) {
        closeTermPanel();
        return;
      }
      const termButton = event.target.closest("[data-learn-term]");
      if (termButton) {
        openTermPanel(
          termButton.getAttribute("data-learn-term"),
          termButton.getAttribute("data-learn-sense")
        );
        return;
      }
      const minutesButton = event.target.closest("[data-learn-minutes]");
      if (minutesButton) {
        store.settings.minutes = Number(minutesButton.getAttribute("data-learn-minutes"));
        saveStore(store);
        renderDashboard();
        return;
      }
      if (event.target.closest("[data-learn-start]")) {
        openSession(store.settings.minutes);
        return;
      }
      if (event.target.closest("[data-learn-primer]")) {
        openPrimer();
        return;
      }
      if (event.target.closest("[data-learn-map]")) {
        const focusId =
          planned && planned.focus && planned.focus.ids && planned.focus.ids[0]
            ? planned.focus.ids[0]
            : null;
        if (app().openMap) app().openMap(focusId ? { kind: "name", id: focusId } : null);
        return;
      }
      if (event.target.closest("[data-learn-proof]")) {
        openProof();
        return;
      }
      if (event.target.closest("[data-learn-exam]") || event.target.closest("[data-learn-exam-again]")) {
        openExam();
        return;
      }
      if (event.target.closest("[data-learn-shuffle]")) {
        store.settings.lessonSeed = (store.settings.lessonSeed || 0) + 1;
        saveStore(store);
        renderDashboard();
        return;
      }
      const choice = event.target.closest("[data-learn-choice]");
      if (choice) {
        answerChoice(Number(choice.getAttribute("data-learn-choice")));
        return;
      }
      const chip = event.target.closest("[data-learn-chip]");
      if (chip) {
        addChip(Number(chip.getAttribute("data-learn-chip")));
        return;
      }
      const unbuild = event.target.closest("[data-learn-unbuild]");
      if (unbuild) {
        removeChip(Number(unbuild.getAttribute("data-learn-unbuild")));
        return;
      }
      if (event.target.closest("[data-learn-check]")) {
        checkBuild();
        return;
      }
      if (event.target.closest("[data-learn-clear]")) {
        clearBuild();
        return;
      }
      if (event.target.closest("[data-learn-submit]")) {
        checkTyped();
        return;
      }
      const typeChip = event.target.closest("[data-learn-type-chip]");
      if (typeChip) {
        appendType(typeChip.getAttribute("data-learn-type-chip"));
        return;
      }
      if (event.target.closest("[data-learn-bank]")) {
        const bank = $(".learn-bank", $("#learn-session"));
        if (bank) bank.hidden = !bank.hidden;
        return;
      }
      const forgetTermBtn = event.target.closest("[data-learn-forget-term]");
      if (forgetTermBtn) {
        const termText = forgetTermBtn.getAttribute("data-learn-forget-term");
        if (!confirm(t("learn.forgetConfirm", { name: termText }))) return;
        if (forgetSenses(store, PACK, slug(termText))) {
          saveStore(store);
          renderDashboard();
          if (app().renderGlossary) app().renderGlossary();
        }
        return;
      }
      const knowTermBtn = event.target.closest("[data-learn-know-term]");
      if (knowTermBtn) {
        const termText = knowTermBtn.getAttribute("data-learn-know-term");
        if (markTermKnown(store, PACK, slug(termText))) {
          saveStore(store);
          renderDashboard();
          if (app().renderGlossary) app().renderGlossary();
        }
        return;
      }
      const knowTechBtn = event.target.closest("[data-learn-know-tech]");
      if (knowTechBtn) {
        const techId = knowTechBtn.getAttribute("data-learn-know-tech");
        if (markTechniqueKnown(store, techId)) {
          saveStore(store);
          renderDashboard();
        }
        if (app().openModal) app().openModal(techId, { updateHash: false });
        return;
      }
      const forgetTechBtn = event.target.closest("[data-learn-forget-tech]");
      if (forgetTechBtn) {
        const techId = forgetTechBtn.getAttribute("data-learn-forget-tech");
        const tech = PACK.techById[techId];
        if (!confirm(t("learn.forgetConfirm", { name: tech ? tech.name : techId }))) return;
        if (forgetTechnique(store, techId)) {
          saveStore(store);
          renderDashboard();
        }
        if (app().closeModal) app().closeModal();
        return;
      }
      if (event.target.closest("[data-learn-unsure]")) {
        revealAnswer();
        return;
      }
      if (event.target.closest("[data-learn-next]")) {
        nextItem();
        return;
      }
      if (event.target.closest("[data-learn-again]")) {
        planned = null;
        openSession(session.minutes);
        return;
      }
      if (event.target.closest("[data-learn-summary]")) {
        finishSession();
        return;
      }
      if (event.target.closest("[data-learn-done]")) {
        closeSession();
        return;
      }
      if (event.target.closest("[data-learn-more]")) {
        moreItems();
        return;
      }
      const hint = event.target.closest("[data-learn-hint]");
      if (hint) {
        const text = $(".learn-hint-text", $("#learn-session"));
        if (text) text.hidden = !text.hidden;
        return;
      }
      const speaker = event.target.closest("[data-learn-speak]");
      if (speaker) {
        speak(speaker.getAttribute("data-learn-speak"));
        return;
      }
      const self = event.target.closest("[data-learn-self]");
      if (self) {
        selfGrade(self.getAttribute("data-learn-self") === "good");
        return;
      }
      if (event.target.closest("#learn-exit")) {
        closeSession();
      }
    });

    document.addEventListener("input", (event) => {
      const el = event.target;
      if (el && el.id === "today-search") {
        todayQuery = el.value || "";
        const clear = document.querySelector('[data-clear="today-search"]');
        if (clear) clear.hidden = !el.value;
        if (todaySearchTimer) clearTimeout(todaySearchTimer);
        todaySearchTimer = setTimeout(renderTodayPickList, 60);
      }
      if (el && el.id === "lesson-pick-search") {
        lessonPickQuery = el.value || "";
        const clear = document.querySelector('[data-clear="lesson-pick-search"]');
        if (clear) clear.hidden = !el.value;
        if (lessonSearchTimer) clearTimeout(lessonSearchTimer);
        lessonSearchTimer = setTimeout(renderLessonPickList, 80);
      }
      if (el && el.id === "lesson-title-input") {
        lessonDraftTitle = el.value || "";
      }
      if (el && el.id === "lesson-teacher-input") {
        lessonDraftTeacher = el.value || "";
      }
      if (el && el.id === "lesson-date-input") {
        lessonDraftDate = el.value || "";
        syncLessonDateField();
      }
      if (el && el.id === "lesson-note-input") {
        lessonDraftNote = el.value || "";
      }
    });

    document.addEventListener("submit", (event) => {
      const form = event.target.closest("[data-learn-join-form]");
      if (!form) return;
      event.preventDefault();
      joinLessonFromForm(form);
    });

    /* The learning preferences live in the main settings sheet now; refresh
       them each time it opens. */
    document.addEventListener("click", (event) => {
      if (event.target.closest("#settings-btn")) setTimeout(syncSettingsUI, 0);
    });

    document.addEventListener("change", (event) => {
      const el = event.target;
      if (el && el.id === "lesson-pick-grade") {
        lessonPickGrade = el.value || "";
        renderLessonPickList();
        return;
      }
      if (el && el.id === "lesson-pick-category") {
        lessonPickCategory = el.value || "";
        renderLessonPickList();
        return;
      }
      if (el && el.id === "learn-reduce-motion") {
        store.settings.reduceMotion = el.checked;
        saveStore(store);
        applySettings();
      }
      if (el && el.id === "learn-hide-scores") {
        store.settings.hideScores = el.checked;
        saveStore(store);
        renderDashboard();
      }
      if (el && el.id === "learn-audio") {
        store.settings.audio = el.checked;
        saveStore(store);
      }
    });

    document.addEventListener("click", (event) => {
      const min = event.target.closest("[data-learn-min]");
      if (min) {
        store.settings.minutes = Number(min.getAttribute("data-learn-min"));
        saveStore(store);
        syncSettingsUI();
        renderDashboard();
        return;
      }
      const text = event.target.closest("[data-learn-text]");
      if (text) {
        store.settings.textScale = Number(text.getAttribute("data-learn-text"));
        saveStore(store);
        applySettings();
        syncSettingsUI();
        return;
      }
      if (event.target.closest("#learn-export")) {
        exportProgress();
        return;
      }
      if (event.target.closest("#learn-backup")) {
        backupLink().then((link) => {
          const box = $("#learn-backup-text");
          if (box) {
            box.value = link;
            box.hidden = false;
            box.focus();
            box.select();
          }
          if (navigator.clipboard && navigator.clipboard.writeText) {
            navigator.clipboard.writeText(link).catch(() => {});
          }
        });
        return;
      }
      if (event.target.closest("#learn-restore")) {
        const entered = window.prompt(t("learn.restorePrompt"), "");
        if (!entered) return;
        restoreFromCode(entered)
          .then(() => alert(t("learn.restoreDone")))
          .catch(() => alert(t("learn.restoreError")));
        return;
      }
      if (event.target.closest("#learn-import-btn")) {
        const input = $("#learn-import");
        if (input) input.click();
        return;
      }
      if (event.target.closest("#learn-reset")) {
        if (!confirm(t("learn.resetConfirm"))) return;
        store = resetProgress(store);
        clearSavedSession();
        saveStore(store);
        /* The ✓ marks live in the legacy known store; if it survives, the next
           fresh session migrates them back and the reset appears undone. */
        try {
          localStorage.removeItem("jj_atlas_known");
        } catch (_) {
          /* private mode */
        }
        window.dispatchEvent(new CustomEvent("atlas:reset"));
        applySettings();
        renderDashboard();
        renderToday();
        syncSettingsUI();
      }
    });

    document.addEventListener("change", (event) => {
      const el = event.target;
      if (el && el.id === "learn-import" && el.files && el.files[0]) {
        importProgress(el.files[0]);
        el.value = "";
      }
    });

    document.addEventListener("keydown", onKey, true);
  }

  /* A backup link carries the progress in "?p=". Offer to restore, then tidy
     the URL so the code is not kept around in the address bar. */
  function checkRestoreLink() {
    let code = null;
    try {
      code = new URLSearchParams(location.search).get("p");
    } catch (_) {
      code = null;
    }
    if (!code) return;
    try {
      const url = new URL(location.href);
      url.searchParams.delete("p");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (_) {
      /* leave the URL alone if it cannot be rewritten */
    }
    if (!window.confirm(t("learn.restoreConfirm"))) return;
    restoreFromCode(code)
      .then(() => alert(t("learn.restoreDone")))
      .catch(() => alert(t("learn.restoreError")));
  }

  /* ?teach=1 is the fallback for a static host without the /teach path. It
     lands on the Teach page, which has its own Share button and a way back. */
  function checkTeachLink() {
    let teach = null;
    try {
      const params = new URLSearchParams(location.search);
      if (params.get("l") || params.get("lesson")) return;
      teach = params.get("teach");
    } catch (_) {
      teach = null;
    }
    if (teach == null) return;
    try {
      const url = new URL(location.href);
      url.searchParams.delete("teach");
      history.replaceState(null, "", url.pathname + url.search + url.hash);
    } catch (_) {
      /* leave the URL alone if it cannot be rewritten */
    }
    if (app().setView) app().setView("teach");
  }

  function initUI() {
    store = loadStore();
    applySettings();
    renderToday();
    renderDashboard();
    if (app().getView && app().getView() === "teach") renderTeach();
    bindEvents();
    checkRestoreLink();
    checkLessonLink();
    checkTeachLink();
  }

  /* Called by app.js after a language or grade change. */
  function onLangChange() {
    renderToday();
    renderDashboard();
    if (session.active && !session.answered) renderCurrent();
  }

  global.ATLAS_LEARN = {
    renderDashboard: renderDashboard,
    onLangChange: onLangChange,
    getStore: function () {
      return store;
    },
    openSession: openSession,
    openPrimer: openPrimer,
    renderToday: renderToday,
    renderTeach: renderTeach,
    forgetTerm: function (termText) {
      const changed = forgetSenses(store, PACK, slug(termText));
      if (changed) {
        saveStore(store);
        renderDashboard();
      }
      return changed;
    },
    forgetTech: function (techId) {
      const changed = forgetTechnique(store, techId);
      if (changed) {
        saveStore(store);
        renderDashboard();
      }
      return changed;
    },
    hasTerm: function (termText) {
      const termId = slug(termText);
      return PACK.senses.some(
        (sense) =>
          sense.termId === termId &&
          (store.items["term:" + sense.id] || store.termMastery[sense.id])
      );
    },
    hasTech: function (techId) {
      return Boolean(store.items["tech:" + techId] || store.mastery[techId]);
    },
    backupLink: function () {
      return backupLink();
    },
    restoreCode: function (code) {
      return restoreFromCode(code);
    },
    encodeLesson: function (lesson) {
      return encodeLessonCode(lesson);
    },
    decodeLesson: function (code) {
      return decodeLessonCode(code);
    },
    importLesson: function (code) {
      return importLessonCode(code);
    }
  };

  initUI();
})(typeof window !== "undefined" ? window : globalThis);
