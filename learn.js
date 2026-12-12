/* Jiu-Jitsu Name Atlas — learning mode.
   The core (pack, scheduler, items, queue) is pure and testable in Node.
   The UI is only initialised when a document exists. */
(function (global) {
  "use strict";

  const DATA = global.ATLAS_DATA;
  const EXTRA = global.ATLAS_LEARN_DATA || {};
  const DAY = 86400000;
  const STORAGE_KEY = "jj_atlas_learn_v1";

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
        translation: { en: tech.translation || "", es: tech.translation_es || tech.translation || "" },
        gradeId: tech.grade_id || null,
        categoryId: tech.category || null,
        parts: parts,
        media: (tech.frames || []).map((frame) => ({
          src: frame.src,
          phase: frame.phase || "",
          alt: tech.japanese + (frame.phase ? " — " + frame.phase : "")
        })),
        cue: { en: tech.cue || "", es: tech.cue_es || tech.cue || "" },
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
        mistakes: normText(tech.mistakes),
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
      if (g === "again") {
        next.stability = Math.max(0.5, next.stability * 0.25);
        next.difficulty = Math.min(10, next.difficulty + 0.8);
        next.lapses += 1;
      } else if (g === "hard") {
        next.stability = Math.max(1, next.stability * 1.2);
        next.difficulty = Math.min(10, next.difficulty + 0.3);
      } else if (g === "good") {
        next.stability = Math.max(1, next.stability * 1.8);
      } else if (g === "easy") {
        next.stability = Math.max(1, next.stability * 2.5);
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
      settings: {
        minutes: 10,
        textScale: 1,
        reduceMotion: false,
        hideScores: false,
        audio: true,
        lessonSeed: 0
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
    return changed;
  }

  /* Erase progress but keep preferences: resetting your study should not move
     your text size or your session length. */
  function resetProgress(store) {
    const fresh = createStore(store.packId);
    fresh.settings = store.settings;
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
    store.mastery[techId] = { read: 2, say: 2, see: 2, apply: 2 };
    store.items["tech:" + techId] = Scheduler.newState({
      stability: 5,
      difficulty: 5,
      due: addDays(day, 5)
    });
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

  function makeTeachTech(pack, tech) {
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
      if (tech) items.push(makeTeachTech(pack, tech));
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

  /* A short session that only asks you to read names you have not drilled —
     the point of the whole thing. */
  function buildProofQueue(pack, store, options) {
    const opts = options || {};
    const grade = opts.grade || "all";
    const rng = opts.rng || Math.random;
    const lang = opts.lang || "en";
    const size = opts.size || 5;
    const techPool = pack.techniques.filter(
      (tech) =>
        (grade === "all" || tech.gradeId === grade) && tech.media.length && tech.parts.length >= 2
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
        (grade === "all" || tech.gradeId === grade) && tech.media.length && tech.parts.length >= 2
    );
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

  function makeItem(pack, target, kind, rng, lang) {
    if (kind === "teach_term") return makeTeachTerm(pack, target);
    if (kind === "teach_tech") return makeTeachTech(pack, target);
    if (kind === "teach_rule") return makeTeachRule(pack, target);
    if (kind === "teach_orient") return makeTeachOrient(pack);
    if (kind === "definition_term") return makeDefinitionItem(pack, target, rng, lang);
    if (kind === "type_term") return makeTypeTerm(pack, target, rng, lang);
    if (kind === "type_name") return makeTypeName(pack, target, rng, lang);
    if (kind === "say_term") return makeSayTerm(pack, target, rng, lang);
    if (kind === "say_name") return makeSayName(pack, target, rng, lang);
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
    const techPool = pack.techniques.filter((tech) => grade === "all" || tech.gradeId === grade);
    const mediaPool = techPool.filter((tech) => tech.media && tech.media.length);
    const techIds = new Set(techPool.map((tech) => tech.id));
    const sensePool = pack.senses.filter((sense) => sense.techniques.some((id) => techIds.has(id)));
    const dueSenses = sensePool.filter((sense) => isDue(store.items["term:" + sense.id], today));
    const dueTechs = mediaPool.filter((tech) => isDue(store.items["tech:" + tech.id], today));
    const newSenses = sensePool.filter((sense) => !store.items["term:" + sense.id]);
    const newTechs = mediaPool.filter((tech) => !store.items["tech:" + tech.id]);
    const starterTerms = new Set((pack.starter && pack.starter.termIds) || []);
    const starterTechs = new Set((pack.starter && pack.starter.techniqueIds) || []);
    /* Items are gathered per act, then interleaved inside each act so the same
       word or technique never comes round twice in a row. The act order is the
       lesson spine and is preserved. */
    const acts = { orient: [], words: [], combine: [], techniques: [], produce: [], read: [] };
    const seen = new Set();
    let phase = "words";

    /* A lesson has a spine: the words, then combining them into a name, then
       the techniques those names belong to. Every item is stamped with the act
       it belongs to, so the screen can show the learner where they are. */
    function phaseFor(kind, fallback) {
      if (kind === "teach_orient" || kind === "name_category") return "orient";
      if (kind === "teach_rule" || kind === "build_name") return "combine";
      if (kind === "teach_tech" || kind === "name_frame" || kind === "frame_name") return "techniques";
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
      (acts[act] || acts.words).push(item);
    }
    function addTerm(sense, kind) {
      add(makeItem(pack, sense, kind, rng, lang));
    }
    function addTech(tech, kind) {
      add(makeItem(pack, tech, kind, rng, lang));
    }

    /* Act 1 — Words. The very first lesson opens with the primer: the words,
       then how they join, then a whole name, before a single question is
       asked. Only for the full scope, so a belt filter stays within its belt. */
    if (grade === "all" && Object.keys(store.items).length === 0) {
      primerItems(pack).forEach(add);
    }
    shuffle(dueSenses, rng).slice(0, 3).forEach((sense) => addTerm(sense, "term_meaning"));
    shuffle(dueSenses.filter((sense) => !sense.ambiguous), rng).slice(0, 1).forEach((sense) => addTerm(sense, "audio_term"));

    const size = planSize(minutes);
    const focusSenseCount = size.words;
    const focusTechCount = size.techs;
    const orderedNewSenses = shuffle(
      newSenses.filter((sense) => starterTerms.has(sense.termId)),
      rng
    ).concat(shuffle(newSenses.filter((sense) => !starterTerms.has(sense.termId)), rng));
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
    shuffle(dueSenses, rng)
      .slice(0, 2)
      .forEach((sense) => addTerm(sense, "definition_term"));

    /* Prefer techniques built from the words in this lesson (plus anything
       already met), so the lesson joins up instead of wandering. */
    const knownSenseIds = new Set(Object.keys(store.termMastery));
    focusSenses.forEach((sense) => knownSenseIds.add(sense.id));
    if (grade === "all" && Object.keys(store.items).length === 0) {
      primerItems(pack).forEach((item) => {
        if (item.kind === "teach_term") knownSenseIds.add(item.senseId);
      });
    }
    const orderedNewTechs = shuffle(
      newTechs.filter((tech) => starterTechs.has(tech.id)),
      rng
    ).concat(shuffle(newTechs.filter((tech) => !starterTechs.has(tech.id)), rng));
    const matchedTechs = orderedNewTechs.filter((tech) =>
      tech.parts.every((part) => knownSenseIds.has(part.senseId))
    );
    /* Prefer names built from words already met, then top up to the quota, so a
       session still reaches the technique count it promised. */
    const focusTechs = matchedTechs
      .concat(orderedNewTechs.filter((tech) => matchedTechs.indexOf(tech) < 0))
      .slice(0, focusTechCount);

    /* Act 2 — Combine. Build a name out of the words that were just met, so
       the learner sees the words snap together into something real. */
    phase = "combine";
    const subsetTechs = shuffle(
      techPool.filter(
        (tech) => tech.parts.length >= 2 && tech.parts.every((part) => knownSenseIds.has(part.senseId))
      ),
      rng
    );
    const combineTechs = (subsetTechs.length ? subsetTechs : focusTechs).slice(0, minutes === 0 ? 2 : 1);
    combineTechs.forEach((tech) => {
      const rule = grammarRuleFor(pack, tech);
      if (rule) add(makeTeachRule(pack, rule));
      addTech(tech, "build_name");
    });

    /* Act 3 — Techniques. Bind the names to their frames. */
    phase = "techniques";
    shuffle(dueTechs, rng).slice(0, 3).forEach((tech) => addTech(tech, "frame_name"));
    shuffle(dueTechs, rng).slice(0, 2).forEach((tech) => addTech(tech, "name_frame"));
    focusTechs.forEach((tech) => {
      addTech(tech, "teach_tech");
      addTech(tech, "frame_name");
    });
    const contrastTechs = shuffle(mediaPool.filter((tech) => tech.contrastIds && tech.contrastIds.length), rng);
    if (contrastTechs.length) addTech(contrastTechs[0], "frame_name");

    /* Act 4 — Produce. Only for material that has been practised at least once,
       so typing is a hard-but-fair retrieval, never a wall. */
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

    /* Act 5 — Read. The payoff: split a name into its pieces, read a name you
       have never drilled, and tell a minimal pair apart. */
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

    function assemble() {
      return []
        .concat(interleaveBy(acts.orient, subjectKey))
        .concat(interleaveBy(acts.words, subjectKey))
        .concat(interleaveBy(acts.combine, subjectKey))
        .concat(interleaveBy(acts.techniques, subjectKey))
        .concat(interleaveBy(acts.produce, subjectKey))
        .concat(interleaveBy(acts.read, subjectKey));
    }

    let items = assemble();
    /* A brand-new learner can otherwise get a very short first lesson. */
    if (items.length < 6) {
      shuffle(sensePool, rng).slice(0, 4).forEach((sense) => addTerm(sense, "term_meaning"));
      shuffle(mediaPool, rng).slice(0, 4).forEach((tech) => addTech(tech, "frame_name"));
      items = assemble();
    }

    const budget = minutes ? minutes * 60 : Infinity;
    /* New material yields to the acts that close a lesson: a short session
       should still end by reading names, not stop mid-word. */
    const droppable = { words: true, techniques: true };
    const trimmed = [];
    let spent = 0;
    for (const item of items) {
      const over = minutes && spent + item.estimate > budget && trimmed.length >= 6;
      if (over && droppable[item.phase]) continue;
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
      phases: uniquePhases(finalItems)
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

  function countDue(pack, store, grade, today) {
    const day = today || todayISO();
    const techPool = pack.techniques.filter((tech) => grade === "all" || tech.gradeId === grade);
    const techIds = new Set(techPool.map((tech) => tech.id));
    const sensePool = pack.senses.filter((sense) => sense.techniques.some((id) => techIds.has(id)));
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
    const techPool = pack.techniques.filter((tech) => grade === "all" || tech.gradeId === grade);
    const techIds = new Set(techPool.map((tech) => tech.id));
    const sensePool = pack.senses.filter((sense) => sense.techniques.some((id) => techIds.has(id)));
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
    const stats = { techniques: 0, terms: 0, senses: 0, parts: 0, contrasts: 0, families: 0, starter: 0 };
    if (!pack) return { ok: false, errors: ["No pack"], stats: stats };
    stats.techniques = pack.techniques.length;
    stats.terms = pack.terms.length;
    stats.senses = pack.senses.length;
    stats.families = pack.families.length;
    const ids = new Set();
    pack.techniques.forEach((tech) => {
      if (ids.has(tech.id)) errors.push("duplicate technique: " + tech.id);
      ids.add(tech.id);
      if (!tech.parts.length) errors.push("no parts: " + tech.id);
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
    grammarRuleFor: grammarRuleFor,
    primerItems: primerItems,
    normalizeCategories: normalizeCategories,
    buildQueue: buildQueue,
    sessionMix: sessionMix,
    buildProofQueue: buildProofQueue,
    buildExamQueue: buildExamQueue,
    readableNames: readableNames,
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
  const lang = () => (app().getLang ? app().getLang() : "es");
  const loc = (obj, field) => textOf(obj ? obj[field] : "", lang());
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
    Object.keys(store.termMastery).forEach((key) => {
      const mastery = store.termMastery[key];
      if (Math.max(mastery.recognize || 0, mastery.produce || 0, mastery.hear || 0) >= 2) atoms += 1;
    });
    Object.keys(store.mastery).forEach((key) => {
      const mastery = store.mastery[key];
      if ((mastery.read || 0) >= 2) names += 1;
      if ((mastery.see || 0) >= 2) techniques += 1;
    });
    return { atoms: atoms, names: names, techniques: techniques };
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

  /* The dashboard is a lesson plan, not a menu. It builds the next lesson
     first and shows exactly what it will cover, so Start holds no surprises. */
  function renderDashboard() {
    const host = $("#learn-dash");
    if (!host || !PACK || !store) return;
    const legacy = $("#learn-legacy");
    if (legacy) legacy.hidden = true;
    const grade = app().getGrade ? app().getGrade() : "all";
    const today = todayISO();
    const due = countDue(PACK, store, grade, today);
    const stats = learningStats();
    const minutes = store.settings.minutes;
    const open = minutes === 0;

    /* One lesson per day and belt, so the plan is stable and only changes when
       the learner asks for another one. openSession() reuses it. */
    const seed = [PACK.id, grade, today, store.settings.lessonSeed || 0].join("|");
    planned = buildQueue(PACK, store, { minutes: minutes, grade: grade, lang: lang(), seed: seed });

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

    /* The plan is the substance, so it leads. One action, then quiet details. */
    const hero =
      '<section class="learn-hero" aria-labelledby="learn-hero-title">' +
      '<p class="eyebrow">' +
      esc(t("learn.planTitle")) +
      "</p>" +
      '<h3 id="learn-hero-title">' +
      esc(t("learn.heroTitle")) +
      "</h3>" +
      renderPlan(planned) +
      '<button type="button" class="primary big learn-start" data-learn-start>' +
      esc(open ? t("learn.startOpen") : t("learn.startMinutes", { n: minutes })) +
      "</button>" +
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
      '<button type="button" class="learn-link" data-learn-primer>' +
      esc(t("learn.howNames")) +
      "</button>" +
      "</div>" +
      "</div>" +
      "</section>";

    host.innerHTML = hero + renderTally(stats, due);
  }

  /* Progress as one quiet line, and only once there is something to show. */
  function renderTally(stats, due) {
    if (store.settings.hideScores) return "";
    const parts = [];
    if (stats.atoms) parts.push(esc(t("learn.tallyWords", { n: stats.atoms })));
    if (stats.names) parts.push(esc(t("learn.tallyNames", { n: stats.names })));
    const readable = readableNames(PACK, store, 2).length;
    if (readable) parts.push(esc(t("learn.tallyReadable", { n: readable })));
    if (due) parts.push(esc(t("learn.tallyDue", { n: due })));
    if (!parts.length) return "";
    return '<p class="learn-tally">' + parts.join(" · ") + "</p>";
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
    const shape = present.map((phase) => esc(t("learn.phase." + phase))).join(
      '<span class="learn-plan-sep" aria-hidden="true">›</span>'
    );
    const detail = words.concat(names).join(" · ");
    return (
      '<div class="learn-plan">' +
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

  function openSession(minutes) {
    if (!PACK || !store) return;
    const grade = app().getGrade ? app().getGrade() : "all";
    const built =
      planned && planned.minutes === minutes && planned.grade === grade
        ? planned
        : buildQueue(PACK, store, { minutes: minutes, grade: grade, lang: lang() });
    const queue = built.items;
    if (!queue.length) {
      alert(t("learn.noItems"));
      return;
    }
    session = {
      active: true,
      minutes: minutes,
      open: built.open,
      primer: false,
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
      estimate: built.estimate
    };
    session.mix = sessionMix(store, queue);
    document.body.classList.add("is-learning");
    const overlay = $("#learn-session");
    if (overlay) overlay.hidden = false;
    renderPhaseBar();
    renderMix();
    renderCurrent();
  }

  /* A question-free walk through how names are built, openable any time. */
  function openPrimer() {
    if (!PACK || !store) return;
    const items = primerItems(PACK);
    if (!items.length) return;
    session = {
      active: true,
      minutes: 0,
      open: false,
      primer: true,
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
      estimate: 0
    };
    session.mix = sessionMix(store, items);
    document.body.classList.add("is-learning");
    const overlay = $("#learn-session");
    if (overlay) overlay.hidden = false;
    renderPhaseBar();
    renderMix();
    renderCurrent();
  }

  /* Read names you have never drilled — the point of the whole thing. */
  function openProof() {
    if (!PACK || !store) return;
    const grade = app().getGrade ? app().getGrade() : "all";
    const built = buildProofQueue(PACK, store, { grade: grade, lang: lang() });
    if (!built.items.length) {
      alert(t("learn.proofNone"));
      return;
    }
    session = {
      active: true,
      minutes: 0,
      open: false,
      primer: false,
      proof: true,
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
      estimate: 0
    };
    session.mix = sessionMix(store, built.items);
    document.body.classList.add("is-learning");
    const overlay = $("#learn-session");
    if (overlay) overlay.hidden = false;
    renderPhaseBar();
    renderMix();
    renderCurrent();
  }

  /* A belt checkpoint: the same content, but asked, not taught. */
  function openExam() {
    if (!PACK || !store) return;
    const grade = app().getGrade ? app().getGrade() : "all";
    const built = buildExamQueue(PACK, store, { grade: grade, lang: lang() });
    if (!built.items.length) {
      alert(t("learn.examNone"));
      return;
    }
    session = {
      active: true,
      minutes: 0,
      open: false,
      primer: false,
      proof: false,
      exam: true,
      passMark: built.passMark || 0.8,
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
      estimate: 0
    };
    session.mix = sessionMix(store, built.items);
    document.body.classList.add("is-learning");
    const overlay = $("#learn-session");
    if (overlay) overlay.hidden = false;
    renderPhaseBar();
    renderMix();
    renderCurrent();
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
            ? '<img src="' + esc(tech.media[0].src) + '" alt="" loading="lazy">'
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
    if (item.kind === "build_name") {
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
    else recordMiss(item);
    gradeItem(item, correct ? "good" : "again");
    markChoices(item, index);
    renderFeedback(item, correct, choice);
  }

  function revealAnswer() {
    if (session.answered || !session.active) return;
    const item = session.queue[session.index];
    session.answered = true;
    session.total += 1;
    recordMiss(item);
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
    else recordMiss(item);
    gradeItem(item, correct ? "good" : "again");
    renderFeedback(item, correct, null);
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

  /* Say-it-out-loud is self-assessed: the app never judges an accent. */
  function selfGrade(correct) {
    if (session.answered || !session.active) return;
    const item = session.queue[session.index];
    session.answered = true;
    session.total += 1;
    if (correct) session.correct += 1;
    else recordMiss(item);
    gradeItem(item, correct ? "good" : "again");
    renderFeedback(item, correct, null);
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
    gradeItem(item, result.correct ? (result.close ? "hard" : "good") : "again");
    if (input) {
      input.disabled = true;
      input.classList.toggle("is-correct", result.correct);
      input.classList.toggle("is-wrong", !result.correct);
      if (!result.correct) input.value = item.answerText;
    }
    renderFeedback(item, result.correct, null, result);
  }

  function nextItem() {
    session.index += 1;
    renderCurrent();
  }

  function renderSummary() {
    const stage = $("#learn-stage");
    const actions = $("#learn-actions");
    if (!stage || !actions) return;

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

    const grade = app().getGrade ? app().getGrade() : "all";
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
  }

  function moreItems() {
    const grade = app().getGrade ? app().getGrade() : "all";
    const built = buildQueue(PACK, store, { minutes: 0, grade: grade, lang: lang() });
    const existing = new Set(session.queue.map((item) => item.id));
    session.queue = session.queue.concat(built.items.filter((item) => !existing.has(item.id)));
    renderCurrent();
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
    store = next;
    saveStore(store);
    applySettings();
    renderDashboard();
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
        store = next;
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
    document.addEventListener("click", (event) => {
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

    /* The learning preferences live in the main settings sheet now; refresh
       them each time it opens. */
    document.addEventListener("click", (event) => {
      if (event.target.closest("#settings-btn")) setTimeout(syncSettingsUI, 0);
    });

    document.addEventListener("change", (event) => {
      const el = event.target;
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
        saveStore(store);
        applySettings();
        renderDashboard();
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

  function initUI() {
    store = loadStore();
    applySettings();
    renderDashboard();
    bindEvents();
    checkRestoreLink();
  }

  /* Called by app.js after a language or grade change. */
  function onLangChange() {
    renderDashboard();
    if (session.active && !session.answered) renderCurrent();
  }

  global.ATLAS_LEARN = {
    renderDashboard: renderDashboard,
    onLangChange: onLangChange,
    openSession: openSession,
    openPrimer: openPrimer,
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
    }
  };

  initUI();
})(typeof window !== "undefined" ? window : globalThis);
