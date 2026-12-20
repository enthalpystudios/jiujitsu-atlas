/* Jiu-Jitsu Name Atlas — local study app */
(function () {
  "use strict";

  const DATA = window.ATLAS_DATA;
  if (!DATA) {
    document.body.innerHTML = "<p style='padding:40px;color:#fff'>Falta el archivo de datos. Ejecuta make_data.py primero.</p>";
    return;
  }

  const TECH = DATA.techniques;
  const CATS = Object.fromEntries(DATA.categories.map((c) => [c.id, c]));
  const GLOSSARY = DATA.glossary;
  const TECH_BY_ID = Object.fromEntries(TECH.map((t) => [t.id, t]));
  const I18N = window.ATLAS_I18N || { en: {}, es: {} };
  const GRADES = DATA.grades || [];
  const LANGS = DATA.meta.languages || ["en", "es"];

  /* Routing. Served over http(s) the app uses real paths (/learn, /browse), so
     the URL shows where you are. Opened straight from disk paths cannot work,
     so it falls back to hashes (#learn). The base is taken from the script's
     own URL, so sub-path hosting (GitHub Pages /repo/) needs no configuration. */
  const SCRIPT_URL = (document.currentScript && document.currentScript.src) || "";
  const BASE = SCRIPT_URL
    ? SCRIPT_URL.slice(0, SCRIPT_URL.lastIndexOf("/") + 1)
    : location.href.slice(0, location.href.lastIndexOf("/") + 1);
  const BASE_PATH = new URL(BASE, location.href).pathname;
  const PATH_ROUTING = location.protocol === "http:" || location.protocol === "https:";

  /* The curated plain-language definitions live in the learning pack. The
     glossary is the reference for the same words, so it reads from the same
     source and the two can never disagree. */
  const LEARN_EXTRA = (window.ATLAS_LEARN_DATA && window.ATLAS_LEARN_DATA.termExtra) || {};
  function learnSlug(value) {
    return String(value || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }
  const GLOSSARY_BY_SLUG = Object.fromEntries(GLOSSARY.map((entry) => [learnSlug(entry.term), entry]));
  function localized(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    return value[state.lang] || value.en || value.es || "";
  }

  const STORAGE = {
    known: "jj_atlas_known",
    best: "jj_atlas_best",
    flashMode: "jj_atlas_flash_mode",
    speedDir: "jj_atlas_speed_dir",
    speedMode: "jj_atlas_speed_mode",
    rounds: "jj_atlas_rounds",
    roundsPicks: "jj_atlas_rounds_picks",
    deck: "jj_atlas_deck",
    glossaryMode: "jj_atlas_glossary_mode",
    lang: "jj_atlas_lang",
    grade: "jj_atlas_grade",
    theme: "jj_atlas_theme",
  };

  const THEME_CHOICES = ["auto", "light", "dark"];

  function readJSON(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function readRaw(key) {
    try {
      return localStorage.getItem(key);
    } catch (_) {
      return null;
    }
  }

  function writeRaw(key, value) {
    try {
      localStorage.setItem(key, value);
    } catch (_) {
      /* private mode or file:// restrictions: keep the session in memory */
    }
  }

  function queryParam(name) {
    try {
      return new URLSearchParams(location.search).get(name);
    } catch (_) {
      return null;
    }
  }

  function initialLang() {
    const fromUrl = queryParam("lang");
    if (LANGS.includes(fromUrl)) return fromUrl;
    const stored = readRaw(STORAGE.lang);
    if (LANGS.includes(stored)) return stored;
    // Spanish (Spain) is the default; English stays available in the toggle.
    return "es";
  }

  function initialTheme() {
    const fromUrl = queryParam("theme");
    if (THEME_CHOICES.includes(fromUrl)) return fromUrl;
    const stored = readRaw(STORAGE.theme);
    if (THEME_CHOICES.includes(stored)) return stored;
    // Follow the OS until the reader chooses otherwise.
    return "auto";
  }

  function resolvedTheme(choice) {
    if (choice === "light" || choice === "dark") return choice;
    try {
      return window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";
    } catch (_) {
      return "light";
    }
  }

  function updateThemeLabel() {
    const button = $("#theme-toggle");
    if (button) {
      const label = t("theme." + state.theme);
      button.setAttribute("data-theme-choice", state.theme);
      button.setAttribute("title", t("theme.title", { label }));
      button.setAttribute("aria-label", t("theme.aria", { label }));
      const text = button.querySelector("[data-theme-label]");
      if (text) text.textContent = label;
    }
    // The settings sheet offers the three choices explicitly.
    $$("#theme-seg button").forEach((btn) => {
      const active = btn.getAttribute("data-theme-choice") === state.theme;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
  }

  function applyTheme(choice, persist = true) {
    state.theme = THEME_CHOICES.includes(choice) ? choice : "auto";
    const resolved = resolvedTheme(state.theme);
    const root = document.documentElement;
    root.setAttribute("data-theme", resolved);
    root.setAttribute("data-theme-choice", state.theme);
    root.style.colorScheme = resolved === "dark" ? "dark" : "light";
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute(
        "content",
        resolved === "dark" ? "#201c18" : "#f6efe4"
      );
    }
    const statusBar = document.querySelector('meta[name="apple-mobile-web-app-status-bar-style"]');
    if (statusBar) {
      statusBar.setAttribute("content", resolved === "dark" ? "black-translucent" : "default");
    }
    if (persist) writeRaw(STORAGE.theme, state.theme);
    updateThemeLabel();
  }

  const state = {
    view: "today",
    lang: initialLang(),
    theme: initialTheme(),
    filterCategory: "all",
    grade: ["all", ...(DATA.grades || []).map((g) => g.id)].includes(queryParam("grade"))
      ? queryParam("grade")
      : readRaw(STORAGE.grade) || "all",
    search: "",
    onlyUnknown: false,
    known: readJSON(STORAGE.known, {}),
    flashMode: readRaw(STORAGE.flashMode) || "name",
    deck: readRaw(STORAGE.deck) === "glossary" ? "glossary" : "techniques",
    glossaryMode: ["guide", "map"].includes(readRaw(STORAGE.glossaryMode))
      ? readRaw(STORAGE.glossaryMode)
      : "words",
    flashIndex: 0,
    flashFlipped: false,
    flashOrder: TECH.map((t) => t.id),
    modalId: null,
    modalFrame: 0,
    fromGuide: false,
    guideBack: "start",
    guideCard: null,
    glossaryGroup: "all",
    glossarySearch: "",
    glossaryTerm: "",
    pickSearch: "",
    videoRate: 1,
    speed: {
      running: false,
      score: 0,
      total: 0,
      best: Number(readRaw(STORAGE.best) || 0),
      time: 60,
      timerId: null,
      transitionId: null,
      question: null,
      answered: false,
      missed: [],
      options: [],
      picked: null,
      finished: false,
      newBest: false,
      dir: readRaw(STORAGE.speedDir) === "picture" ? "picture" : "name",
    },
    speedMode: readRaw(STORAGE.speedMode) === "rounds" ? "rounds" : "quick",
    rounds: {
      running: false,
      phase: "idle",
      round: 0,
      rounds: 4,
      work: 30,
      rest: 10,
      pairs: false,
      reps: 0,
      totalReps: 0,
      secondsLeft: 0,
      timerId: null,
      queue: [],
      picks: null,
      prepCue: "start",
    },
  };

  /* Hidden views are rendered the first time they are opened, not on boot:
     133 technique cards + 141 glossary cards + the grade checklists are a lot of
     DOM for a learner who is about to press Start. */
  let glossaryReady = false;
  let glossaryGuideReady = false;
  let roundsAudioReady = false;

  /* The glossary map: a walkable history of name and word nodes. */
  let mapTrail = [];
  let mapPos = -1;
  let mapQuery = "";
  let mapResults = [];
  let mapFollowTerm = "";
  let mapDirectoryOpen = false;
  let mapDirectoryKind = "name";
  let mapDirectoryBelt = "";
  let mapDirectoryCategory = "all";
  let mapDirectorySlot = "all";
  let mapWordDirectoryCache = null;

  /* ---------------- helpers ---------------- */

  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function saveKnown() {
    writeRaw(STORAGE.known, JSON.stringify(state.known));
  }

  function isKnown(id) {
    return Boolean(state.known[id]);
  }

  function setKnown(id, value) {
    if (value) state.known[id] = true;
    else delete state.known[id];
    saveKnown();
  }

  function categoryOf(tech) {
    return CATS[tech.category] || DATA.categories[0];
  }

  /* YouTube will not play without a referrer, and a page opened from disk
     sends none, so there the button stays an ordinary link instead of handing
     the reader a player that can only fail. */
  const EMBED_OK = location.protocol === "http:" || location.protocol === "https:";

  function videoIdFrom(url) {
    const match = String(url || "").match(/(?:v=|youtu\.be\/|embed\/)([A-Za-z0-9_-]{6,})/);
    return match ? match[1] : null;
  }

  function sourceUrl(tech) {
    const source = tech.source;
    if (!source || !source.url) return "#";
    if (!source.start) return source.url;
    return `${source.url}${source.url.includes("?") ? "&" : "?"}t=${source.start}s`;
  }

  function heroFrame(tech) {
    if (!tech.frames || !tech.frames.length) return null;
    return tech.frames[tech.hero - 1] || tech.frames[0];
  }

  /* ---------------- language ---------------- */

  function t(key, vars) {
    const table = I18N[state.lang] || I18N.en || {};
    let str = table[key] || (I18N.en && I18N.en[key]) || key;
    if (vars) {
      Object.keys(vars).forEach((name) => {
        str = str.replace(new RegExp("\\{" + name + "\\}", "g"), vars[name]);
      });
    }
    return str;
  }

  function pick(obj, field) {
    if (state.lang === "es" && obj[field + "_es"]) return obj[field + "_es"];
    return obj[field];
  }

  function pickArray(obj, field) {
    if (state.lang === "es" && Array.isArray(obj[field + "_es"])) return obj[field + "_es"];
    return obj[field] || [];
  }

  function syncTagline() {
    const tagline = $("#tagline");
    if (!tagline) return;
    const gradeText = state.grade === "all" ? t("grade.all") : t("grade." + state.grade);
    const n = activeTech().length;
    tagline.textContent = t(n === 1 ? "tagline.one" : "tagline", { n: n, grade: gradeText });
  }

  function applyI18n() {
    document.documentElement.lang = state.lang;
    $$("[data-i18n]").forEach((el) => {
      const value = t(el.getAttribute("data-i18n"));
      if (value) el.textContent = value;
    });
    $$("[data-i18n-placeholder]").forEach((el) => {
      const value = t(el.getAttribute("data-i18n-placeholder"));
      if (value) el.setAttribute("placeholder", value);
    });
    $$("[data-i18n-aria]").forEach((el) => {
      const value = t(el.getAttribute("data-i18n-aria"));
      if (value) el.setAttribute("aria-label", value);
    });
    $$("[data-i18n-alt]").forEach((el) => {
      const value = t(el.getAttribute("data-i18n-alt"));
      if (value) el.setAttribute("alt", value);
    });
    $$("[data-i18n-title]").forEach((el) => {
      const value = t(el.getAttribute("data-i18n-title"));
      if (value) el.setAttribute("title", value);
    });
    document.title = t("app.docTitle");
    const meta = document.querySelector('meta[name="description"]');
    if (meta) meta.setAttribute("content", t("app.description"));
    syncTagline();
    const footer = $("#footer-meta");
    if (footer) footer.textContent = t("footer.meta", { n: TECH.length, g: GLOSSARY.length });
    $$("[data-lang]").forEach((btn) => {
      const active = btn.getAttribute("data-lang") === state.lang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
    syncBeltBar();
    syncFiltersBadge();
    updateThemeLabel();
  }

  function setLang(lang) {
    if (!LANGS.includes(lang)) return;
    state.lang = lang;
    writeRaw(STORAGE.lang, lang);
    applyI18n();
    renderBeltBar();
    renderCategoryChips();
    if (state.view === "browse") renderBrowse();
    if (state.view === "flashcards") renderFlash();
    if (glossaryReady || state.view === "glossary") {
      renderGlossaryChips();
      renderGlossaryCategories();
      renderGlossary();
    }
    if (glossaryGuideReady || state.glossaryMode === "guide") {
      renderNameGrammar();
      renderKyuGuide();
    }
    renderGlossaryMode();
    if (state.view === "today") renderToday();
    if (state.view === "learn") renderLearn();
    if (state.view === "teach") renderTeach();
    renderSpeedDir();
    renderSpeedMode();
    updateSpeedStats();
    if (state.speed.finished) renderSpeedEnd();
    else if (state.speed.question && state.speed.running) renderSpeedQuestion();
    if (state.modalId) openModal(state.modalId, { updateHash: false, frame: state.modalFrame, keepFocus: true });
  }

  function setGrade(grade) {
    state.grade = grade;
    writeRaw(STORAGE.grade, grade);
    rebuildFlashOrder();
    if (state.speed.running) stopSpeedToStart();
    renderBeltBar();
    renderCategoryChips();
    if (state.view === "browse") renderBrowse();
    if (state.view === "flashcards") renderFlash();
    if (glossaryReady || state.view === "glossary") renderGlossaryCategories();
    if (glossaryGuideReady) renderKyuGuide();
    if (state.glossaryMode === "map" && state.view === "glossary") renderMapPanel();
    if (state.view === "today") renderToday();
    if (state.view === "learn") renderLearn();
    renderSpeedDir();
    applyI18n();
    updateSpeedStats();
    if (state.view === "browse") window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* Japanese TTS reads Latin script one letter at a time, and kanji has
     several readings (前 can be "mae" or "zen"). Hiragana has exactly one
     reading, so every name is converted to hiragana before speaking. */
  const HIRAGANA = {
    age: "あげ",
    ashi: "あし",
    ashibo: "あしぼ",
    atemi: "あてみ",
    ayumi: "あゆみ",
    barai: "ばらい",
    bo: "ぼう",
    choku: "ちょく",
    dachi: "だち",
    dan: "だん",
    de: "で",
    dojo: "どうじょう",
    empi: "えんぴ",
    eri: "えり",
    fusegi: "ふせぎ",
    gaeshi: "がえし",
    gake: "がけ",
    garami: "がらみ",
    gari: "がり",
    gatame: "がため",
    gedan: "げだん",
    geri: "げり",
    goshi: "ごし",
    guruma: "ぐるま",
    gyaku: "ぎゃく",
    ha: "は",
    hadaka: "はだか",
    haito: "はいと",
    hara: "はら",
    harai: "はらい",
    heiko: "へいこう",
    hiza: "ひざ",
    hon: "ほん",
    ichi: "いち",
    ikkyo: "いっきょう",
    irimi: "いりみ",
    jigo: "じご",
    jigotai: "じごたい",
    jime: "じめ",
    jitsu: "じつ",
    juji: "じゅうじ",
    jutsu: "じゅつ",
    jodan: "じょうだん",
    jyodan: "じょうだん",
    kagi: "かぎ",
    kakato: "かかと",
    kake: "かけ",
    kami: "かみ",
    kannuki: "かんぬき",
    kansetsu: "かんせつ",
    kata: "かた",
    katame: "かため",
    ken: "けん",
    kesa: "けさ",
    kihon: "きほん",
    kiri: "きり",
    ko: "こ",
    kokutsu: "こくつ",
    komi: "こみ",
    koshi: "こし",
    kote: "こて",
    kubi: "くび",
    kumikata: "くみかた",
    kuzure: "くずれ",
    kuzushi: "くずし",
    kyo: "きょう",
    kyu: "きゅう",
    mae: "まえ",
    mata: "また",
    mawari: "まわり",
    mawashi: "まわし",
    mikazuki: "みかづき",
    morote: "もろて",
    nagashi: "ながし",
    nage: "なげ",
    nami: "なみ",
    ne: "ね",
    neko: "ねこ",
    ni: "に",
    nikyo: "にきょう",
    no: "の",
    o: "お",
    oi: "おい",
    okuri: "おくり",
    omote: "おもて",
    osae: "おさえ",
    otoshi: "おとし",
    rei: "れい",
    ritsu: "りつ",
    sabaki: "さばき",
    san: "さん",
    sankyo: "さんきょう",
    seiza: "せいざ",
    seme: "せめ",
    sensei: "せんせい",
    seoi: "せおい",
    shiho: "しほう",
    shiko: "しこ",
    shime: "しめ",
    shintai: "しんたい",
    shisei: "しせい",
    shizen: "しぜん",
    shizentai: "しぜんたい",
    shuto: "しゅと",
    soto: "そと",
    sukui: "すくい",
    tai: "たい",
    tate: "たて",
    teisho: "ていしょ",
    tetsu: "てつ",
    tetsui: "てつい",
    tori: "とり",
    tsugi: "つぎ",
    tsuki: "つき",
    tsukuri: "つくり",
    tsuri: "つり",
    uchi: "うち",
    ude: "うで",
    uke: "うけ",
    ukemi: "うけみ",
    uki: "うき",
    ura: "うら",
    uraken: "うらけん",
    ushiro: "うしろ",
    waki: "わき",
    waza: "わざ",
    yoko: "よこ",
    za: "ざ",
    zenkutsu: "ぜんくつ",
  };

  function japaneseText(text) {
    const raw = String(text || "").trim();
    if (!raw) return raw;
    /* Glossary variants such as "Goshi / Koshi" speak the first form. */
    const first = raw.split("/")[0].trim();
    const direct = HIRAGANA[first.toLowerCase()];
    if (direct) return direct;
    const words = first.split(/\s+/).filter(Boolean);
    const mapped = words.map((word) => HIRAGANA[word.toLowerCase()]);
    if (mapped.length && mapped.every(Boolean)) return mapped.join("");
    return first;
  }

  /* The reading, written under the kanji: how the word is actually said. It is
     the same romaji map the speech uses, so the two can never disagree. Empty
     when the word has no kana mapping. */
  function kanaFor(text) {
    const raw = String(text || "").trim();
    const kana = japaneseText(raw);
    return kana && kana !== raw ? kana : "";
  }

  let voiceCache = [];
  let warnedNoJapanese = false;
  let speechUnlocked = false;

  function refreshVoices() {
    if (!("speechSynthesis" in window)) return voiceCache;
    voiceCache = window.speechSynthesis.getVoices() || [];
    return voiceCache;
  }

  function hasJapaneseVoice() {
    const voices = voiceCache.length ? voiceCache : refreshVoices();
    return voices.some((voice) => voice.lang && voice.lang.toLowerCase().startsWith("ja"));
  }

  /* iOS/Android keep getVoices() empty and refuse speech until a real user
     gesture has happened. A silent utterance on the first gesture unlocks the
     synth and nudges the browser into loading its voice list. */
  function primeSpeech() {
    if (!("speechSynthesis" in window) || speechUnlocked) return;
    speechUnlocked = true;
    refreshVoices();
    const synth = window.speechSynthesis;
    const primer = new SpeechSynthesisUtterance(" ");
    primer.volume = 0;
    primer.lang = "ja-JP";
    primer.rate = 10;
    try {
      synth.speak(primer);
    } catch (_) {
      /* priming is best-effort */
    }
  }

  function initVoices() {
    if (!("speechSynthesis" in window)) return;
    refreshVoices();
    window.speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    const unlock = () => primeSpeech();
    window.addEventListener("pointerdown", unlock, { once: true, passive: true });
    window.addEventListener("touchstart", unlock, { once: true, passive: true });
    window.addEventListener("click", unlock, { once: true });
  }

  const PREFERRED_JA = [
    "kyoko", "otoya", "haruka", "o-ren", "google 日本語", "google japanese",
    "microsoft haruka", "microsoft ayumi", "microsoft ichiro", "microsoft nanami",
  ];
  const NOVELTY_JA = [
    "eddy", "flo", "grandma", "grandpa", "reed", "rocko", "sandy", "shelley",
    "albert", "bad news", "bahh", "bells", "boing", "bubbles", "cellos",
    "good news", "jester", "organ", "superstar", "trinoids", "whisper",
    "wobble", "zarvox",
  ];

  function voiceScore(voice) {
    const name = (voice.name || "").toLowerCase();
    const lang = (voice.lang || "").toLowerCase();
    if (!lang.startsWith("ja")) return -1;
    let score = 0;
    if (lang === "ja-jp") score += 10;
    if (PREFERRED_JA.some((word) => name.includes(word))) score += 100;
    if (NOVELTY_JA.some((word) => name.includes(word))) score -= 50;
    if (voice.localService) score += 2;
    return score;
  }

  function japaneseVoice() {
    const voices = voiceCache.length ? voiceCache : refreshVoices();
    const japanese = voices.filter((voice) => voice.lang && voice.lang.toLowerCase().startsWith("ja"));
    if (!japanese.length) return null;
    return japanese.sort((a, b) => voiceScore(b) - voiceScore(a))[0];
  }

  function maybeWarnNoJapanese() {
    if (warnedNoJapanese) return;
    if (!refreshVoices().length) return;
    if (hasJapaneseVoice()) return;
    warnedNoJapanese = true;
    alert(t("noJapaneseVoice"));
  }

  /* Every word has a pre-rendered clip, named after the word itself. The same
     slug is used by scripts/build-audio.js and the generated share pages, so
     the file a tap asks for is the file the build wrote. */
  function audioSlug(value) {
    return String(value || "")
      .split("/")[0]
      .trim()
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "");
  }

  let currentAudio = null;

  function stopAudio() {
    if (!currentAudio) return;
    try {
      currentAudio.pause();
    } catch (_) {
      /* already stopped */
    }
    currentAudio = null;
  }

  /* Play the committed clip for this word in the language being read. The clip
     is the reason a device with no Japanese voice still sounds right; when it
     is missing or blocked, the live synth below is the safety net. */
  function speakFile(text) {
    const slug = audioSlug(text);
    if (!slug || typeof Audio === "undefined") return null;
    const lang = state.lang === "en" ? "en" : "es";
    const handle = { onend: null, onerror: null };
    let fellBack = false;
    const audio = new Audio(BASE + "audio/" + lang + "/" + slug + ".mp3");
    audio.preload = "auto";
    /* Spanish clips run a touch faster: Google's Spanish delivery sits slow
       against the English folder. Pitch is preserved where the browser
       supports it. */
    audio.playbackRate = lang === "es" ? 1.08 : 1;
    if ("preservesPitch" in audio) audio.preservesPitch = true;
    stopAudio();
    currentAudio = audio;
    const fallback = () => {
      if (fellBack) return;
      fellBack = true;
      if (currentAudio === audio) currentAudio = null;
      synthSpeak(text);
    };
    audio.onended = () => {
      if (currentAudio === audio) currentAudio = null;
      if (handle.onend) handle.onend();
    };
    audio.onerror = () => {
      if (handle.onerror) handle.onerror();
      fallback();
    };
    const started = audio.play();
    if (started && started.catch) started.catch(fallback);
    return handle;
  }

  function synthSpeak(text) {
    if (!("speechSynthesis" in window)) {
      alert(t("noAudio"));
      return null;
    }
    const synth = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance(japaneseText(text));
    utterance.lang = "ja-JP";
    utterance.rate = 0.85;
    const voice = japaneseVoice();
    if (voice) utterance.voice = voice;

    /* Speak synchronously so the tap's user activation is preserved. Deferring
       behind voiceschanged/setTimeout dropped the first tap on iOS/Android,
       where speech must start inside the gesture. */
    synth.cancel();
    try {
      synth.resume();
    } catch (_) {
      /* resume is a no-op on desktop browsers */
    }
    synth.speak(utterance);

    if (voice) {
      maybeWarnNoJapanese();
    } else {
      /* Voices often only load right after the first speak; warn once known. */
      let done = false;
      const check = () => {
        if (done) return;
        done = true;
        synth.removeEventListener("voiceschanged", check);
        refreshVoices();
        maybeWarnNoJapanese();
      };
      if (refreshVoices().length) check();
      else {
        synth.addEventListener("voiceschanged", check);
        setTimeout(check, 800);
      }
    }
    return utterance;
  }

  function speak(text) {
    return speakFile(text) || synthSpeak(text);
  }

  function speakButton(text, extraClass = "") {
    return `<button type="button" class="speak-btn ${extraClass}" data-speak="${escapeHtml(text)}" aria-label="${escapeHtml(t("speak"))}" title="${escapeHtml(t("speak"))}">🔊</button>`;
  }

  /* Break "mae (front) + tsuki (thrust)" into word chips. */
  const PHASE_ES = {
    "Approach": "Acercamiento",
    "Balance": "Equilibrio",
    "Completion": "Finalización",
    "Entangle": "Entrelazado",
    "Final throw": "Proyección final",
    "Hips In": "Caderas dentro",
    "Landing": "Aterrizaje",
    "Lift": "Elevación",
    "Lock applied": "Luxación aplicada",
    "Reap": "Siega",
    "Scoop": "Cuchara",
    "Swing": "Arco",
    "Throw 1": "Proyección 1",
    "Throw 2": "Proyección 2",
    "Throw 3": "Proyección 3",
    "Throw 4": "Proyección 4",
    "Throw 5": "Proyección 5",
    "Bend": "Flexión",
    "Block": "Bloqueo",
    "Bow": "Saludo",
    "Chamber": "Recogida",
    "Control": "Control",
    "Crouch": "Agacharse",
    "Defensive stance": "Postura defensiva",
    "Drive": "Impulso",
    "Drop": "Caída",
    "Entry": "Entrada",
    "Face off": "Cara a cara",
    "Feet together": "Pies juntos",
    "Finish": "Final",
    "First thrust": "Primera estocada",
    "Follow": "Seguimiento",
    "Front stance": "Postura adelantada",
    "Grip": "Agarre",
    "Guard": "Guardia",
    "Hold": "Control",
    "Impact": "Impacto",
    "Kick": "Patada",
    "Kneel": "Arrodillarse",
    "Land": "Aterrizaje",
    "Lapel grip": "Agarre de solapa",
    "Lock": "Luxación",
    "Natural stance": "Postura natural",
    "Pin": "Inmovilización",
    "Pivot": "Pivote",
    "Recover": "Recuperación",
    "Roll": "Rodar",
    "Roll back": "Rodar atrás",
    "Second thrust": "Segunda estocada",
    "Seiza": "Seiza",
    "Sequence": "Secuencia",
    "Settle": "Asentarse",
    "Shiko dachi": "Shiko dachi",
    "Sink": "Hundirse",
    "Sit back": "Sentarse atrás",
    "Sleeve + lapel": "Manga + solapa",
    "Slide": "Deslizar",
    "Stand": "De pie",
    "Stand straight": "De pie recto",
    "Start": "Inicio",
    "Step": "Paso",
    "Step in": "Entrar",
    "Sweep": "Barrido",
    "Throw": "Proyección",
    "Thrown": "Proyectado",
    "Turn": "Giro",
    "Turn through": "Giro completo",
    "Turn to front": "Girar al frente",
    "Uke down": "Uke en el suelo",
    "Upright": "Erguido",
    "Walk": "Caminar",
    "Widen": "Abrir",
    "Wind up": "Preparación",
    "First": "Primera",
    "Second": "Segunda",
    "Third": "Tercera",
    "Fourth": "Cuarta",
    "Move": "Movimiento",
    "Retract": "Recogida",
    "Return": "Vuelta",
    "Set": "Colocación",
    "Squeeze": "Apriete",
    "Stance": "Postura",
    "Strike": "Golpe",
    "chamber": "recogida",
    "choke": "estrangulación",
    "collar grip": "agarre de solapa",
    "completion": "finalización",
    "control": "control",
    "crescent kick": "patada en medialuna",
    "cross grip": "agarre cruzado",
    "entangle": "enganche",
    "final throw": "proyección final",
    "finish": "final",
    "first throw": "primera proyección",
    "follow through": "seguimiento",
    "grip": "agarre",
    "grip arm": "brazo de agarre",
    "guard": "guardia",
    "hammer strike": "golpe de martillo",
    "hook punch": "puñetazo en gancho",
    "later throw": "proyección posterior",
    "lift": "elevación",
    "lock applied": "luxación aplicada",
    "mount": "montada",
    "position": "posición",
    "pull and lift": "tirar y elevar",
    "raise fist": "alzar el puño",
    "reaping leg": "pierna de barrido",
    "recovery": "recuperación",
    "return": "vuelta",
    "reverse grip": "agarre inverso",
    "salute": "saludo",
    "scoop lift": "elevación de cuchara",
    "second throw": "segunda proyección",
    "stance": "postura",
    "sweeping leg": "pierna de barrido",
    "third throw": "tercera proyección",
    "throw": "proyección",
    "two-handed block": "bloqueo a dos manos"
  };

  function phaseLabel(frame) {
    if (state.lang === "es" && frame.phase_es) return frame.phase_es;
    if (state.lang === "es" && PHASE_ES[frame.phase]) return PHASE_ES[frame.phase];
    return frame.phase;
  }

  /* One sound, several words: the breakdown's meaning says which kanji belongs
     under a name part, so "kata (single)" is not shown as the kata of "form". */
  function kanjiFor(word, hint) {
    if (word.toLowerCase() === "kata") {
      const h = (hint || "").toLowerCase();
      if (/single|one side|\bun\b|\buno\b|lado/.test(h)) return "\u7247";
      if (/shoulder|hombro/.test(h)) return "\u80a9";
    }
    return "";
  }

  function wordParts(tech) {
    return String(pick(tech, "literal") || "")
      .split("+")
      .map((part) => {
        const match = part.trim().match(/^(.+?)\s*\((.+)\)$/);
        if (!match) return { word: part.trim(), meaning: "" };
        return { word: match[1].trim(), meaning: match[2].trim() };
      })
      .filter((part) => part.word);
  }

  function glossaryForWord(word) {
    const key = word.toLowerCase();
    const exact = GLOSSARY.filter((item) => item.term.toLowerCase() === key);
    if (exact.length) return exact.find((i) => i.group === "name-parts") || exact[0];
    // Headwords like "Goshi / Koshi" or "Nage Waza" answer for each of their words.
    const loose = GLOSSARY.filter((item) =>
      item.term.toLowerCase().split(/[/\s]+/).filter(Boolean).includes(key));
    return loose.find((i) => i.group === "name-parts") || loose[0] || null;
  }

  /* term -> the techniques whose names contain it. Derived from the same
     resolution the word chips use, so the two views can never disagree. */
  const TERM_TO_TECHS = (() => {
    const map = new Map();
    TECH.forEach((tech) => {
      wordParts(tech).forEach((part) => {
        const term = glossaryForWord(part.word);
        if (!term) return;
        const key = term.term.toLowerCase();
        if (!map.has(key)) map.set(key, []);
        const list = map.get(key);
        if (!list.includes(tech.id)) list.push(tech.id);
      });
    });
    return map;
  })();

  function techniquesForTerm(term) {
    return TERM_TO_TECHS.get(term.trim().toLowerCase()) || [];
  }

  /* The name breakdown as runnable text. On a browse card these are pointer
     only on purpose: making 300 words focusable would wreck keyboard order,
     and the card's own chips are one tap away. */
  function literalLinks(tech) {
    return wordParts(tech)
      .map((part) => {
        const term = glossaryForWord(part.word);
        const word = term
          ? `<span class="word-link" data-gloss="${escapeHtml(term.term)}">${escapeHtml(part.word)}</span>`
          : `<b>${escapeHtml(part.word)}</b>`;
        return part.meaning ? `${word} (${escapeHtml(part.meaning)})` : word;
      })
      .join(" + ");
  }

  function wordChips(tech, options = {}) {
    const parts = wordParts(tech);
    if (!parts.length) return "";
    const chips = parts
      .map((part) => {
        const term = glossaryForWord(part.word);
        const meaning = part.meaning || (term && pick(term, "meaning")) || "";
        const reading = kanjiFor(part.word, part.meaning) || (term && term.reading ? term.reading : "");
        const title = term && pick(term, "note") ? pick(term, "note") : "";
        const kana = kanaFor(part.word);
        // The word itself opens its glossary entry; the speaker stays a
        // separate button, since nesting one button inside another is invalid.
        const wordMark = term
          ? `<b class="word-link" role="button" tabindex="0" data-gloss="${escapeHtml(term.term)}" title="${escapeHtml(t("glossary.open"))}">${escapeHtml(part.word)}</b>`
          : `<b>${escapeHtml(part.word)}</b>`;
        return `<span class="word-chip" title="${escapeHtml(title)}">${wordMark}${
          reading ? `<span class="word-kanji">${escapeHtml(reading)}</span>` : ""
        }${kana ? `<span class="kana">${escapeHtml(kana)}</span>` : ""}<span class="word-meaning">${escapeHtml(meaning)}</span>${speakButton(part.word, "chip-speak")}</span>`;
      })
      .join("");
    return `<div class="word-chips ${options.className || ""}" aria-label="${escapeHtml(t("modal.wordParts"))}">${chips}</div>`;
  }

  function formStepLabel(step) {
    if (!step) return "";
    const attack = pick(step, "attack");
    const defence = pick(step, "defence");
    const note = pick(step, "note");
    const body = [attack, defence].filter(Boolean).join(" → ");
    return note ? body + " (" + note + ")" : body;
  }

  function formSequenceHTML(tech) {
    const steps = tech.sequence || [];
    if (!steps.length) return "";
    return `<section class="modal-section modal-sequence">
      <h4>${t("dan.sequence")}</h4>
      <ol class="form-sequence">${steps
        .map((step) => {
          const framed = (tech.frames || []).some((frame) => Number(frame.step) === Number(step.n));
          return `<li${framed ? ' class="is-framed"' : ""}><span class="form-step-n">${escapeHtml(String(step.n))}</span><span>${escapeHtml(formStepLabel(step))}</span></li>`;
        })
        .join("")}</ol>
    </section>`;
  }

  function frameCells(tech, labels = true, limit = 6) {    return tech.frames
      .slice(0, limit)
      .map(
        (frame) => `
        <div class="strip-cell">
          <img src="${thumbSrc(frame.src)}"${thumbFallback(frame.src)} alt="${escapeHtml(tech.japanese)} — ${escapeHtml(phaseLabel(frame))}" loading="lazy" decoding="async">
          ${labels ? `<span class="phase">${escapeHtml(phaseLabel(frame))}</span>` : ""}
        </div>`
      )
      .join("");
  }

  function stripClass(count) {
    return `strip-${Math.min(Math.max(count, 3), 6)}`;
  }

  /* One frame at a time, snapped, with tappable dots. A phone cannot read a
     filmstrip squeezed across the card, and the frames are the whole point of
     the answer, so on the card they get a stage rather than a sliver. */
  function flashGallery(tech) {
    if (!tech.frames || !tech.frames.length) return "";
    const slides = tech.frames
      .map(
        (frame, index) => `
        <figure class="flash-slide">
          <img src="${thumbSrc(frame.src)}"${thumbFallback(frame.src)} alt="${escapeHtml(tech.japanese)} — ${escapeHtml(phaseLabel(frame))}" loading="${index === 0 ? "eager" : "lazy"}">
          <figcaption class="flash-slide-label">${escapeHtml(phaseLabel(frame))}</figcaption>
        </figure>`
      )
      .join("");
    const dots = tech.frames.length > 1
      ? `<div class="flash-dots">${tech.frames
          .map(
            (frame, index) =>
              `<button type="button" class="flash-dot${index === 0 ? " active" : ""}" data-dot="${index}" aria-label="${escapeHtml(phaseLabel(frame))}"></button>`
          )
          .join("")}</div>`
      : "";
    return `
      <div class="flash-gallery" data-gallery>
        <div class="flash-track">${slides}</div>
        ${dots}
      </div>`;
  }

  function toggleKnownMark() {
    const key = currentKey();
    if (!key) return;
    setKnown(key, !isKnown(key));
    renderBrowse();
    renderFlash();
    renderLearn();
  }

  /* Marks a card as known without moving on. It sits on the card because it is
     a statement about the card, not a step in the flow. */
  function markToggle(key) {
    const known = isKnown(key);
    return `
      <div class="flash-mark-row">
        <button type="button" class="flash-mark ${known ? "is-known" : ""}" data-flash-mark aria-pressed="${known}">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M20 6 9 17l-5-5"></path></svg>
          ${t("flash.known")}
        </button>
      </div>`;
  }

  function syncGalleryDots(track) {
    const gallery = track.closest("[data-gallery]");
    if (!gallery || !track.clientWidth) return;
    const index = Math.round(track.scrollLeft / track.clientWidth);
    gallery.querySelectorAll(".flash-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  /* Grids and lists use a 360px thumbnail; only the stage and the card use the
     full frame. Loading six 1280×720 stills per card is what pushes mobile
     Safari into memory pressure. */
  function thumbSrc(src) {
    return /\.jpe?g$/i.test(String(src || "")) ? String(src).replace(/\.jpe?g$/i, ".thumb.jpg") : src;
  }

  function thumbFallback(src) {
    return ` onerror="this.onerror=null;this.src='${escapeHtml(src)}'"`;
  }

  function foldText(value) {
    return String(value)
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "")
      .replace(/[ōŌ]/g, "o");
  }

  function matchesSearch(tech, query) {
    if (!query) return true;
    const cat = categoryOf(tech);
    const haystack = foldText([
      tech.japanese,
      tech.translation,
      tech.translation_es,
      tech.literal,
      tech.literal_es,
      tech.cue,
      tech.cue_es,
      cat.name,
      cat.meaning,
      cat.meaning_es,
      ...(tech.key_points || []),
      ...(tech.key_points_es || []),
      ...(tech.mistakes || []),
      ...(tech.mistakes_es || []),
    ]
      .join(" "));
    return haystack.includes(foldText(query));
  }

  /* Exact and prefix matches first; body matches last. This is the order a
     learner expects when they type a name they half-remember. */
  function techSearchScore(tech, query) {
    if (!query) return 0;
    query = foldText(query);
    const name = foldText(tech.japanese || "");
    const translation = foldText(tech.translation || "");
    const translationEs = foldText(tech.translation_es || "");
    if (name === query) return 100;
    if (name.startsWith(query)) return 90;
    if (name.split(/\s+/).some((word) => word.startsWith(query))) return 80;
    if (translation === query || translationEs === query) return 70;
    if (translation.startsWith(query) || translationEs.startsWith(query)) return 60;
    if (name.includes(query)) return 50;
    if (translation.includes(query) || translationEs.includes(query)) return 40;
    return 10;
  }

  function shuffle(items) {
    const copy = items.slice();
    for (let i = copy.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  /* Search re-renders a large grid; coalesce keystrokes so typing stays light. */
  function debounce(fn, wait) {
    let timer = null;
    return function (...args) {
      clearTimeout(timer);
      timer = setTimeout(() => fn.apply(this, args), wait);
    };
  }

  /* ---------------- view switching ---------------- */

  /* Everything that can be shown, then the subset that owns a tab. Today is
     the landing view; Learn keeps the full tutor; the old teacher page still
     resolves at /teach even though its tab moved into Today. */
  const VIEWS = ["today", "learn", "browse", "flashcards", "glossary", "speed", "teach"];
  const TABS = ["today", "learn", "browse", "flashcards", "speed", "glossary"];

  /* The URL for a view. Over http(s) it is a real path (/learn); a technique
     card is kept in the hash so the path never nests (nested paths would break
     relative asset URLs on reload). From disk it is a plain hash. */
  function routeUrl(view, cardId) {
    if (!PATH_ROUTING) return cardId ? "#card/" + cardId : "#" + view;
    return BASE + view + (cardId ? "#card/" + cardId : "");
  }

  function cardIdFromHash() {
    const raw = location.hash.replace(/^#/, "");
    return raw.indexOf("card/") === 0 ? decodeURIComponent(raw.slice(5)) : null;
  }

  function writeRoute(view, cardId, mode, search) {
    const base = routeUrl(view, cardId);
    const hashAt = base.indexOf("#");
    const url =
      search == null || !search
        ? base
        : hashAt >= 0
          ? base.slice(0, hashAt) + search + base.slice(hashAt)
          : base + search;
    let same = false;
    try {
      same = new URL(url, location.href).href === location.href;
    } catch (_) {
      same = false;
    }
    if (same) return;
    try {
      if (mode === "push") history.pushState(null, "", url);
      else history.replaceState(null, "", url);
    } catch (_) {
      location.href = url;
    }
  }

  /* The view named by the current path, if there is one. */
  function pathView() {
    if (!PATH_ROUTING) return null;
    const rest =
      location.pathname.indexOf(BASE_PATH) === 0
        ? location.pathname.slice(BASE_PATH.length)
        : location.pathname.replace(/^\/+/, "");
    const segment = decodeURIComponent(rest).replace(/\/+$/, "");
    return VIEWS.includes(segment) ? segment : null;
  }


  /* On first load, give the landing view an addressable URL: /index.html
     becomes /learn, and a bare file gets #learn. */
  function normalizeUrl(view) {
    const hasMapHash = /^#map(?:\/|$)/.test(location.hash);
    if (PATH_ROUTING) {
      if (!pathView()) {
        if (hasMapHash) {
          try {
            history.replaceState(null, "", BASE + view + (location.search || "") + location.hash);
          } catch (_) {
            writeRoute(view, cardIdFromHash(), "replace", location.search);
          }
        } else {
          writeRoute(view, cardIdFromHash(), "replace", location.search);
        }
      }
    } else if (!location.hash || location.hash === "#today") {
      writeRoute(view, cardIdFromHash(), "replace");
    }
  }

  function setView(view, options = {}) {
    if (!VIEWS.includes(view)) return;
    if (state.view === "speed" && view !== "speed") {
      if (state.speed.running) stopSpeedToStart();
      if (state.rounds.running) stopRoundsToStart();
    }
    state.view = view;
    document.body.classList.toggle("map-mode", view === "glossary" && state.glossaryMode === "map");
    closeSheet();
    closeModal({ writeUrl: false });
    syncHeaderForView();
    VIEWS.forEach((name) => {
      const section = document.getElementById(`view-${name}`);
      if (section) section.hidden = name !== view;
    });
    TABS.forEach((name) => {
      const tab = document.querySelector(`.tab[data-view="${name}"]`);
      if (!tab) return;
      const active = name === view;
      tab.classList.toggle("active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    if (view === "today") renderToday();
    if (view === "learn") renderLearn();
    if (view === "teach") renderTeach();
    if (view === "browse") renderBrowse();
    if (view === "flashcards") renderFlash();
    if (view === "glossary") {
      if (!glossaryReady) {
        renderGlossaryChips();
        renderGlossaryCategories();
        glossaryReady = true;
      }
      renderGlossaryMode();
      renderGlossary();
    }
    if (view === "speed") {
      if (!roundsAudioReady) {
        preloadRoundAudio();
        roundsAudioReady = true;
      }
      updateSpeedStats();
      renderSpeedMode();
      if (state.speedMode === "quick" && !state.speed.running && !state.speed.question) showSpeedStart();
    }
    if (options.updateHash !== false) writeRoute(view, null, options.push ? "push" : "replace");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ---------------- browse ---------------- */

  function renderCategoryChips() {
    const hosts = $$("[data-cat-host]");
    if (!hosts.length) return;
    const pool = activeTech();
    const counts = pool.reduce((acc, tech) => {
      acc[tech.category] = (acc[tech.category] || 0) + 1;
      return acc;
    }, {});
    const items = [
      `<button class="chip ${state.filterCategory === "all" ? "active" : ""}" data-cat="all">${t("cat.all")} <span class="chip-count">${pool.length}</span></button>`,
    ];
    DATA.categories.forEach((cat) => {
      const count = counts[cat.id] || 0;
      items.push(
        `<button class="chip ${state.filterCategory === cat.id ? "active" : ""}" data-cat="${cat.id}" title="${escapeHtml(pick(cat, "meaning"))}">${cat.name} <span class="chip-count">${count}</span></button>`
      );
    });
    const html = items.join("");
    hosts.forEach((host) => { host.innerHTML = html; });
    syncFiltersBadge();
  }

  function syncFiltersBadge() {
    const badge = $("#filters-badge");
    if (!badge) return;
    const active = (state.filterCategory !== "all" ? 1 : 0) + (state.onlyUnknown ? 1 : 0);
    badge.hidden = active === 0;
    badge.textContent = String(active);
    const button = $("#filters-btn");
    if (button) {
      button.setAttribute("aria-label", t("filters.open") + (active ? " · " + active : ""));
    }
  }

  function activeTech() {
    if (state.grade === "all") return TECH;
    return TECH.filter((tech) => tech.grade_id === state.grade);
  }

  function isForm(tech) {
    return Boolean(tech && tech.kind === "form");
  }

  /* Browse and the glossary may show forms. The lesson, daily card, flashcards
     and speed round must not: a form has no atoms and no single action. */
  function studyTechs(list) {
    const pool = (list || activeTech()).filter((tech) => !isForm(tech));
    return pool.length ? pool : (list || activeTech());
  }

  function studyGrade() {
    if (state.grade !== "all") return state.grade;
    if (window.ATLAS_LEARN_CORE && window.ATLAS_LEARN_CORE.startGrade) {
      const store = window.ATLAS_LEARN && window.ATLAS_LEARN.getStore
        ? window.ATLAS_LEARN.getStore()
        : null;
      if (store) return window.ATLAS_LEARN_CORE.startGrade(window.ATLAS_LEARN_CORE.PACK, store);
    }
    return state.grade;
  }

  function stripesHTML(grade) {
    const count = Number(grade.stripes || 0);
    if (!count) return "";
    return (
      '<span class="belt-stripes" aria-hidden="true">' +
      Array.from({ length: count }, () => "<i></i>").join("") +
      "</span>"
    );
  }

  /* ---------------- belt picker ---------------- */

  /* Counts are fixed at load. A form is counted apart from the names because it
     never enters the name engine, and "10 + 2" said neither word. */
  let gradeCountsCache = null;
  function gradeCounts() {
    if (!gradeCountsCache) {
      gradeCountsCache = TECH.reduce((acc, tech) => {
        const bucket = acc[tech.grade_id] || (acc[tech.grade_id] = { names: 0, forms: 0 });
        if (isForm(tech)) bucket.forms += 1;
        else bucket.names += 1;
        return acc;
      }, {});
    }
    return gradeCountsCache;
  }

  function gradeCountText(gradeId) {
    if (gradeId === "all") return t("belt.countAll", { n: TECH.length });
    const bucket = gradeCounts()[gradeId] || { names: 0, forms: 0 };
    const parts = [];
    if (bucket.names || !bucket.forms) {
      parts.push(t(bucket.names === 1 ? "belt.techniqueOne" : "belt.techniques", { n: bucket.names }));
    }
    if (bucket.forms) {
      parts.push(t(bucket.forms === 1 ? "belt.formOne" : "belt.forms", { n: bucket.forms }));
    }
    return parts.join(" · ");
  }

  function beltSwatchHTML(color) {
    return `<span class="belt-swatch" aria-hidden="true" style="--belt-color:${color}"></span>`;
  }

  function beltOptionHTML(grade) {
    const id = grade ? grade.id : "all";
    return `<div class="belt-option${grade ? "" : " belt-option-all"}" role="option" tabindex="-1" aria-selected="false" data-grade="${id}">
      ${beltSwatchHTML(grade ? grade.color : "var(--faint)")}
      <span class="belt-option-text">
        <span class="belt-option-name">${t("grade." + id)}</span>
        <span class="belt-option-meta">${gradeCountText(id)}</span>
      </span>
      <svg class="belt-option-check" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="m5 12.5 4.5 4.5L19 7"></path></svg>
    </div>`;
  }

  /* One list, grouped so the ladder kyu → dan reads top to bottom. The belt
     colour is the first cue; the full label names the colour so it is never
     the only cue. "All belts" sits alone above a hairline: it is a scope,
     not a rung of the ladder. */
  function beltOptionsHTML() {
    const group = (kind) => {
      const grades = GRADES.filter((grade) => (grade.kind || "kyu") === kind);
      if (!grades.length) return "";
      const labelId = "belt-group-" + kind;
      return `<div class="belt-group" role="group" aria-labelledby="${labelId}">
        <p class="belt-group-label" id="${labelId}">${t(kind === "dan" ? "grade.danGroup" : "grade.kyuGroup")}</p>
        ${grades.map(beltOptionHTML).join("")}
      </div>`;
    };
    return `${beltOptionHTML(null)}${group("kyu")}${group("dan")}`;
  }

  /* The triggers are static markup: only their text and swatch change, so a
     grade choice never tears the focused control out of the page. */
  function renderBeltBar() {
    const list = $("#belt-list");
    // Rebuild the options only when the language changes; afterwards sync, so
    // the focused option survives the update.
    if (list && list.dataset.built !== state.lang) {
      list.innerHTML = beltOptionsHTML();
      list.dataset.built = state.lang;
    }
    syncBeltBar();
  }

  function syncBeltBar() {
    const grade = GRADES.find((g) => g.id === state.grade);
    const label = t("grade." + state.grade);
    /* The phone chip has one short line to give: the rung and its colour
       swatch. The full label with the belt name lives in the picker. */
    const short = state.grade === "all" ? t("belt.allShort") : label.split(" · ")[0];
    const count = gradeCountText(state.grade);
    $$("[data-belt-trigger]").forEach((trigger) => {
      const swatch = $(".belt-swatch", trigger);
      if (swatch) swatch.style.setProperty("--belt-color", grade ? grade.color : "var(--faint)");
      const full = $(".belt-trigger-full", trigger);
      if (full) full.textContent = label;
      const compact = $(".belt-trigger-short", trigger);
      if (compact) compact.textContent = short;
      const countEl = $(".belt-trigger-count", trigger);
      if (countEl) countEl.textContent = count;
      trigger.setAttribute("aria-label", t("belt.triggerAria", { grade: label, count }));
    });
    syncBeltOptions();
    const lede = $("#browse-lede");
    if (lede) {
      const gradeName = label.split(" · ")[0];
      lede.textContent =
        state.grade === "all"
          ? t("browse.ledeAll")
          : t("browse.ledeGrade", { grade: gradeName });
    }
  }

  /* Exactly one option is in the tab order (the selected one), the rest are
     reached with the arrow keys. */
  function syncBeltOptions() {
    const list = $("#belt-list");
    if (!list) return;
    const options = $$(".belt-option", list);
    let selected = null;
    options.forEach((option) => {
      const active = option.getAttribute("data-grade") === state.grade;
      option.classList.toggle("active", active);
      option.setAttribute("aria-selected", String(active));
      if (active) selected = option;
    });
    const tabbable = selected || options[0];
    options.forEach((option) => {
      option.tabIndex = option === tabbable ? 0 : -1;
    });
  }

  function beltOptionAt(offset) {
    const list = $("#belt-list");
    if (!list) return null;
    const options = $$(".belt-option", list);
    if (!options.length) return null;
    const current = options.indexOf(document.activeElement);
    const index = current < 0 ? 0 : (current + offset + options.length) % options.length;
    return options[index];
  }

  function focusBeltOption(option) {
    if (!option) return;
    const list = $("#belt-list");
    $$(".belt-option", list).forEach((item) => {
      item.tabIndex = item === option ? 0 : -1;
    });
    option.focus({ preventScroll: true });
    revealBeltOption(option);
  }

  function onBeltListKeydown(event) {
    const step = { ArrowDown: 1, ArrowUp: -1 }[event.key];
    if (step) {
      event.preventDefault();
      focusBeltOption(beltOptionAt(step));
      return;
    }
    if (event.key === "Home" || event.key === "End") {
      event.preventDefault();
      const list = $("#belt-list");
      const options = $$(".belt-option", list);
      focusBeltOption(event.key === "Home" ? options[0] : options[options.length - 1]);
      return;
    }
    if (event.key === "Enter" || event.key === " " || event.key === "Spacebar") {
      const option = event.target.closest(".belt-option");
      if (!option) return;
      event.preventDefault();
      setGrade(option.getAttribute("data-grade"));
      closeSheet();
    }
  }

  function renderGlossaryCategories() {
    const host = $("#glossary-categories-body");
    if (!host) return;
    const counts = activeTech().reduce((acc, tech) => {
      acc[tech.category] = (acc[tech.category] || 0) + 1;
      return acc;
    }, {});
    host.innerHTML = DATA.categories
      .map(
        (cat) => `
        <article class="category-card" style="--cat-color:${cat.color}">
          <div class="category-card-top">
            <span class="category-kanji">${cat.kanji}</span>
            <span class="category-name">${cat.name} ${speakButton(cat.name)}</span>
            <span class="category-count">${counts[cat.id] || 0}</span>
          </div>
          <p class="category-meaning">${escapeHtml(pick(cat, "meaning"))}</p>
          <p class="category-desc">${escapeHtml(pick(cat, "description"))}</p>
        </article>`
      )
      .join("");
  }

  function filteredTechniques() {
    const query = state.search.trim().toLowerCase();
    const items = activeTech().filter((tech) => {
      if (state.filterCategory !== "all" && tech.category !== state.filterCategory) return false;
      if (state.onlyUnknown && isKnown(tech.id)) return false;
      return matchesSearch(tech, query);
    });
    if (!query) return items.sort((a, b) => a.order - b.order);
    return items.sort(
      (a, b) => techSearchScore(b, query) - techSearchScore(a, query) || a.order - b.order
    );
  }

  function formatViews(count) {
    if (!count) return "";
    if (count >= 1000000) return `${(count / 1000000).toFixed(1)}M`;
    if (count >= 1000) return `${(count / 1000).toFixed(1)}k`;
    return String(count);
  }

  function gradeLabel(tech) {
    const key = "grade." + tech.grade_id;
    const translated = t(key);
    if (translated && translated !== key) return translated;
    return `${tech.grade} · ${tech.belt}`;
  }

  function gradeBadge(tech) {
    const grade = GRADES.find((g) => g.id === tech.grade_id);
    const color = grade ? grade.color : "#8b8b8b";
    return `<span class="grade-badge" style="--belt-color:${color}">${escapeHtml(gradeLabel(tech))}</span>`;
  }

  function renderBrowse() {
    const host = $("#browse-grid");
    const empty = $("#browse-empty");
    renderBeltBar();
    const items = filteredTechniques();
    host.innerHTML = items
      .map((tech) => {
        const cat = categoryOf(tech);
        const known = isKnown(tech.id);
        const common = tech.common === 1 ? t("common.core") : t("common.also");
        const hasFrames = tech.frames && tech.frames.length > 0;
        const compactBrowse =
          typeof window.matchMedia === "function" &&
          window.matchMedia("(max-width: 719px)").matches;
        const frameLimit = compactBrowse ? 1 : 3;
        const strip = hasFrames
          ? `<div class="card-strip ${compactBrowse ? "strip-single" : stripClass(tech.frames.length)}">${frameCells(tech, true, frameLimit)}</div>`
          : `<div class="card-strip empty"><span class="empty-name">${escapeHtml(tech.japanese)}</span><span class="empty-note">${t("card.noFrames")}</span></div>`;
        const frameText = isForm(tech)
          ? escapeHtml(t("dan.stepsCount", { n: (tech.sequence || []).length }))
          : hasFrames
            ? escapeHtml(`${tech.frames.length} ${t("browse.frames")}`)
            : `<span class="card-pending">${escapeHtml(t("card.noFrames"))}</span>`;
        const footerLead = [frameText, literalLinks(tech)].filter(Boolean).join(" · ");
        return `
          <article class="tech-card" tabindex="0" role="button" aria-label="${escapeHtml(t("browse.openCard", { name: tech.japanese }))}" style="--cat-color:${cat.color}" data-id="${tech.id}">
            ${strip}
            <div class="card-body">
              <div class="card-topline">
                <span class="cat-badge">${cat.name}</span>
                ${isForm(tech) ? `<span class="form-badge">${t("dan.form")}</span>` : ""}
                ${gradeBadge(tech)}
              </div>
              <h3 class="card-title">${tech.japanese} ${speakButton(tech.japanese)}</h3>
              <p class="card-translation">${escapeHtml(pick(tech, "translation"))}</p>
              <p class="card-cue">${escapeHtml(pick(tech, "cue"))}</p>
              <div class="card-footer">
                <span>${footerLead}</span>
                <span class="card-tools">
                  <span class="common-badge">${common}</span>
                  <span class="known-mark" ${known ? "" : "hidden"}>✓ ${t("modal.known")}</span>
                  <button type="button" class="card-share" data-share-tech="${tech.id}" aria-label="${escapeHtml(t("modal.share"))}" title="${escapeHtml(t("modal.share"))}">
                    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle><path d="M8.6 13.5 15.4 17.5M15.4 6.5 8.6 10.5"></path></svg>
                  </button>
                </span>
              </div>
            </div>
          </article>`;
      })
      .join("");
    const gradeEmpty =
      state.grade !== "all" &&
      !TECH.some((tech) => tech.grade_id === state.grade);
    const emptyText = $("#browse-empty-text");
    if (emptyText) {
      emptyText.textContent = gradeEmpty ? t("browse.emptyGrade") : t("browse.empty");
    }
    empty.hidden = items.length > 0;
    syncTagline();
  }

  /* A clear button only earns its space when there is something to clear. */
  function syncClearButtons() {
    $$("[data-clear]").forEach((button) => {
      const input = document.getElementById(button.getAttribute("data-clear"));
      if (input) button.hidden = !input.value;
    });
  }

  function clearBrowseFilters() {
    state.filterCategory = "all";
    state.search = "";
    state.onlyUnknown = false;
    $("#search").value = "";
    $$("#only-unknown, #only-unknown-sheet").forEach((box) => { box.checked = false; });
    syncClearButtons();
    renderCategoryChips();
    renderBeltBar();
    renderBrowse();
  }

  function setOnlyUnknown(value) {
    state.onlyUnknown = !!value;
    $$("#only-unknown, #only-unknown-sheet").forEach((box) => { box.checked = state.onlyUnknown; });
    syncFiltersBadge();
    renderBrowse();
  }

  /* ---------------- phone sheets ---------------- */

  const SHEET_TRIGGERS = {
    "sheet-belt": "scope-btn",
    "sheet-filters": "filters-btn",
    "sheet-settings": "settings-btn",
    "sheet-rounds": "rounds-pick-btn",
  };
  let openSheetId = null;
  let sheetTrigger = null;

  /* A sheet is modal: the page behind it must not scroll. The width of the
     scrollbar it hides is repaid as padding so the page does not jump. */
  function lockPageScroll() {
    const gap = window.innerWidth - document.documentElement.clientWidth;
    if (gap > 0) document.body.style.paddingRight = gap + "px";
    document.documentElement.classList.add("sheet-open");
  }

  function unlockPageScroll() {
    document.documentElement.classList.remove("sheet-open");
    document.body.style.paddingRight = "";
  }

  /* On desktop the belt picker is a popover under its trigger rather than a
     sheet rising from the bottom of a screen that already has room for it. */
  function positionBeltSheet() {
    const sheet = document.getElementById("sheet-belt");
    if (!sheet || sheet.hidden) return;
    const panel = $(".sheet-panel", sheet);
    if (!panel) return;
    if (!window.matchMedia("(min-width: 720px)").matches) {
      panel.style.removeProperty("--belt-panel-top");
      panel.style.removeProperty("--belt-panel-left");
      return;
    }
    const trigger = document.getElementById("belt-trigger");
    if (!trigger) return;
    const rect = trigger.getBoundingClientRect();
    const left = Math.max(16, Math.min(rect.left, window.innerWidth - panel.offsetWidth - 16));
    panel.style.setProperty("--belt-panel-left", left + "px");
    panel.style.setProperty("--belt-panel-top", Math.round(rect.bottom + 8) + "px");
  }

  /* On iOS the keyboard shrinks the visual viewport without shrinking the
     layout viewport. Expose its real height and offset so fixed sheets (the
     class editor in particular) can stay above the keyboard. */
  function syncVisualViewport() {
    const vv = window.visualViewport;
    if (!vv) return;
    const root = document.documentElement;
    root.style.setProperty("--app-vh", Math.round(vv.height) + "px");
    root.style.setProperty("--app-vtop", Math.round(Math.max(0, vv.offsetTop)) + "px");
  }

  /* The picker lands on the grade in force. Focus scrolls only if the row is
     out of view, leaving the rungs around it where they were. */
  function revealBeltOption(option) {
    if (!option) return;
    const sheet = option.closest(".sheet");
    const panel = sheet && $(".sheet-panel", sheet);
    if (!panel) return;
    const head = $(".sheet-head", sheet);
    const panelRect = panel.getBoundingClientRect();
    const optionRect = option.getBoundingClientRect();
    const topLimit = panelRect.top + (head ? head.offsetHeight : 0) + 8;
    const bottomLimit = panelRect.bottom - 8;
    if (optionRect.top < topLimit) panel.scrollTop -= topLimit - optionRect.top;
    else if (optionRect.bottom > bottomLimit) panel.scrollTop += optionRect.bottom - bottomLimit;
  }

  function beltOptionVisible(option) {
    if (!option) return false;
    const sheet = option.closest(".sheet");
    const panel = sheet && $(".sheet-panel", sheet);
    if (!panel) return false;
    const head = $(".sheet-head", sheet);
    const panelRect = panel.getBoundingClientRect();
    const optionRect = option.getBoundingClientRect();
    return (
      optionRect.top >= panelRect.top + (head ? head.offsetHeight : 0) &&
      optionRect.bottom <= panelRect.bottom
    );
  }

  function openSheet(id, trigger) {
    const sheet = document.getElementById(id);
    if (!sheet || openSheetId === id) return;
    if (openSheetId) closeSheet();
    sheet.hidden = false;
    markDragSurface(sheet.querySelector(".sheet-panel"));
    openSheetId = id;
    const opener = trigger || document.getElementById(SHEET_TRIGGERS[id]);
    sheetTrigger = opener || null;
    if (opener) opener.setAttribute("aria-expanded", "true");
    lockPageScroll();
    /* The ladder opens at its first rung, so the kyu → dan reading is intact;
       when the grade in force is already in view it takes the focus instead. */
    if (id === "sheet-belt") {
      syncBeltBar();
      const panel = $(".sheet-panel", sheet);
      if (panel) panel.scrollTop = 0;
      const current = $(".belt-option.active", sheet);
      focusBeltOption(beltOptionVisible(current) ? current : $(".belt-option", sheet));
      positionBeltSheet();
    } else {
      const close = $(".sheet-close", sheet);
      if (close) close.focus();
    }
  }

  function closeSheet() {
    if (!openSheetId) return;
    const sheet = document.getElementById(openSheetId);
    const closedId = openSheetId;
    if (sheet) sheet.hidden = true;
    if (sheetTrigger) {
      sheetTrigger.setAttribute("aria-expanded", "false");
      sheetTrigger.focus();
    }
    sheetTrigger = null;
    openSheetId = null;
    unlockPageScroll();
    window.dispatchEvent(new CustomEvent("atlas:sheetclosed", { detail: { id: closedId } }));
  }

  /* Sheets are pulled, not only tapped. A downward drag on the sheet *or* on
     the backdrop dismisses it; a shorter pull springs back. Listening on the
     whole wrapper matters because the backdrop is a big, obvious thing to drag.
     The drag is ignored while content inside the panel has been scrolled away
     from its top, so scrolling still works. */
  function enableDragToClose(wrapper, panel, close) {
    if (!wrapper || !panel) return;
    let startY = null;
    let delta = 0;

    wrapper.addEventListener(
      "touchstart",
      (event) => {
        let node = event.target;
        while (node && node !== wrapper) {
          if (node.scrollTop > 0) { startY = null; return; }
          node = node.parentElement;
        }
        startY = event.touches[0].clientY;
        delta = 0;
      },
      { passive: true }
    );

    wrapper.addEventListener(
      "touchmove",
      (event) => {
        if (startY === null) return;
        delta = event.touches[0].clientY - startY;
        if (delta <= 0) { delta = 0; return; }
        if (event.cancelable) event.preventDefault();
        panel.style.transform = `translateY(${delta}px)`;
      },
      { passive: false }
    );

    const release = () => {
      if (startY === null) return;
      const shouldClose = delta > 90;
      startY = null;
      delta = 0;
      panel.style.transition = "transform 200ms var(--ease)";
      panel.style.transform = shouldClose ? "translateY(100%)" : "translateY(0)";
      setTimeout(() => {
        panel.style.transition = "";
        panel.style.transform = "";
        if (shouldClose) close();
      }, 200);
    };

    wrapper.addEventListener("touchend", release);
    wrapper.addEventListener("touchcancel", release);
  }

  /* touch-action is read once, when a gesture begins, so it has to be set
     before the finger lands. A panel with nothing to scroll can own the whole
     gesture up front, which is what makes the drag dependable there. When there
     is something to scroll — the panel itself, or a scroller inside it like the
     card layout — the browser keeps the gesture and the drag falls back to
     measuring movement. */
  function markDragSurface(panel, scroller) {
    if (!panel) return;
    const target = scroller || panel;
    const scrollable = target.scrollHeight > target.clientHeight + 1;
    panel.style.touchAction = scrollable ? "" : "none";
  }

  // The category filter only means something in Browse.
  function syncHeaderForView() {
    const filtersButton = $("#filters-btn");
    if (filtersButton) filtersButton.hidden = state.view !== "browse";
    const actions = $(".flash-actions");
    if (actions) actions.hidden = state.view !== "flashcards";
  }

  /* ---------------- modal ---------------- */

  /* The shareable landing page of a technique, generated by
     scripts/build-share.js into t/<slug>/. It is a static page so a link
     preview has real title, description and image — the app itself renders
     client-side, which a preview crawler cannot see. */
  function shareSlug(tech) {
    const id = String((tech && tech.id) || "");
    return id.indexOf(".") >= 0 ? id.slice(id.indexOf(".") + 1) : id;
  }

  /* Share the URL on its own. Passing text as well lets some share targets
     glue it to the link ("…/seiza/Seiza — …"), which makes a dead URL. */
  function shareUrl(title, url) {
    if (navigator.share) {
      navigator.share({ title: title, url: url }).catch(() => {});
      return;
    }
    /* No native share sheet (most desktops): open the landing page, which
       carries its own WhatsApp, share and copy actions. */
    window.open(url, "_blank", "noopener");
  }

  /* The landing page exists once per language (t/<slug>/ and t/<slug>/en/),
     because a link preview is read by a crawler that never runs the app's
     language switch. Share the page in the language being read. */
  function sharePage(prefix, slug, title) {
    const langPath = state.lang === "en" ? "en/" : "";
    let url;
    try {
      url = new URL(prefix + slug + "/" + langPath, location.href).href;
    } catch (_) {
      url = prefix + slug + "/" + langPath;
    }
    shareUrl(title, url);
  }

  function shareTechnique(tech) {
    if (!tech) return;
    sharePage("t/", shareSlug(tech), tech.japanese);
  }

  function shareWord(entry) {
    if (!entry) return;
    sharePage("w/", learnSlug(entry.term), entry.term);
  }

  /* The share button is built here rather than living in index.html: a stale
     service-worker copy of the shell would otherwise leave the card with no
     way to share, while this file (fetched fresh) would have removed the old
     text button. */
  const SHARE_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
    '<circle cx="18" cy="5" r="3"></circle><circle cx="6" cy="12" r="3"></circle><circle cx="18" cy="19" r="3"></circle>' +
    '<path d="M8.6 13.5 15.4 17.5M15.4 6.5 8.6 10.5"></path></svg>';

  function ensureModalShare() {
    let button = document.getElementById("modal-share");
    if (button) return button;
    const panel = document.querySelector(".modal-panel");
    if (!panel) return null;
    button = document.createElement("button");
    button.type = "button";
    button.id = "modal-share";
    button.className = "modal-share";
    button.hidden = true;
    button.setAttribute("aria-label", t("modal.share"));
    button.innerHTML = SHARE_ICON;
    panel.insertBefore(button, panel.firstChild);
    return button;
  }

  function openModal(id, options = {}) {
    const tech = TECH_BY_ID[id];
    if (!tech) return;
    // The body is about to be replaced, taking any player with it.
    stagePlayer = null;
    const cat = categoryOf(tech);
    const known = isKnown(id);
    const hasFrames = tech.frames && tech.frames.length > 0;
    const startFrame = options.frame != null ? options.frame : (tech.hero || 1) - 1;
    state.modalId = tech.id;
    state.modalFrame = hasFrames ? Math.max(0, Math.min(startFrame, tech.frames.length - 1)) : 0;
    const frame = hasFrames ? tech.frames[state.modalFrame] : null;
    const thumbs = hasFrames
      ? tech.frames
          .map(
            (item, index) => `
        <button class="stage-thumb ${index === state.modalFrame ? "active" : ""}" data-frame="${index}" role="tab" aria-selected="${index === state.modalFrame}" aria-label="${escapeHtml(phaseLabel(item))}">
          <img src="${item.src}" alt="" loading="lazy">
          <span>${escapeHtml(phaseLabel(item))}</span>
        </button>`
          )
          .join("")
      : "";

    const video = tech.source && tech.source.url && !tech.source.noEmbed
      ? { id: videoIdFrom(tech.source.url), start: Number(tech.source.start || 0) }
      : null;
    const visual = hasFrames
      ? `<div class="modal-visual" style="--cat-color:${cat.color}">
          <div class="modal-stage-wrap">
            <div class="modal-stage">
              <img id="stage-img" src="${frame.src}" alt="${escapeHtml(tech.japanese)} — ${escapeHtml(phaseLabel(frame))}">
              <div class="stage-video" hidden></div>
              <span class="stage-phase" id="stage-phase">${escapeHtml(phaseLabel(frame))}</span>
              <span class="stage-count" id="stage-count">${state.modalFrame + 1} / ${tech.frames.length}</span>
              <button class="stage-nav prev" data-stage-step="-1" aria-label="${t("modal.prevFrame")}">←</button>
              <button class="stage-nav next" data-stage-step="1" aria-label="${t("modal.nextFrame")}">→</button>
            </div>
            <div class="stage-actions">
              <button class="stage-action ${known ? "is-known" : ""}" data-known-toggle="${tech.id}">${known ? "✓ " + t("modal.known") : t("modal.markKnown")}</button>
              ${video && EMBED_OK ? `<button class="stage-action" data-play-source="${video.id}" data-play-start="${video.start}">▶ ${t("modal.play")}</button>
              <div class="stage-speeds" role="group" aria-label="${t("modal.speed")}" hidden>
                ${[0.25, 0.5, 1].map((rate) => `<button type="button" class="stage-speed ${rate === state.videoRate ? "active" : ""}" data-rate="${rate}" aria-pressed="${rate === state.videoRate}">${rate}×</button>`).join("")}
              </div>` : `<a class="stage-action" href="${sourceUrl(tech)}" target="_blank" rel="noopener">${t("modal.watch")} ↗</a>`}
            </div>
            <div class="stage-thumbs" role="tablist" aria-label="${t("modal.phases")}">${thumbs}</div>
          </div>
        </div>`
      : `<div class="modal-visual no-frames" style="--cat-color:${cat.color}">
          <div class="no-frames-panel">
            <span class="no-frames-kanji">${cat.kanji}</span>
            <p>${t("modal.noFrames")}</p>
            <div class="stage-actions static">
              <button class="stage-action ${known ? "is-known" : ""}" data-known-toggle="${tech.id}">${known ? "✓ " + t("modal.known") : t("modal.markKnown")}</button>
            </div>
          </div>
        </div>`;

    const sourceLine = tech.source && tech.source.title
      ? `<div class="modal-source"><span>${t("modal.source")}: <a href="${sourceUrl(tech)}" target="_blank" rel="noopener">${escapeHtml(tech.source.title)}</a> · ${escapeHtml(tech.source.channel)} · ${
          isForm(tech)
            ? escapeHtml(t("dan.stepsCount", { n: (tech.sequence || []).length }))
            : (tech.frames || []).length + " " + t("browse.frames")
        }</span></div>`
      : `<div class="modal-source"><span>${t("modal.syllabusEntry")}</span></div>`;

    $("#modal-content").innerHTML = `
      <div class="modal-layout ${hasFrames ? "" : "no-stage"}" tabindex="0">
        ${visual}
        <div class="modal-info">
          <div class="modal-hero">
            <div class="modal-badges">
              <span class="cat-badge">${cat.name} · ${escapeHtml(pick(cat, "meaning"))}</span>
              ${isForm(tech) ? `<span class="form-badge">${t("dan.form")}</span>` : ""}
              ${gradeBadge(tech)}
            </div>
            <h2 id="modal-title">${tech.japanese} ${speakButton(tech.japanese)}</h2>
            <p class="modal-translation">${escapeHtml(pick(tech, "translation"))}</p>
            ${wordChips(tech, { className: "modal-word-chips" })}
          </div>
          <div class="modal-body">
            ${isForm(tech) ? formSequenceHTML(tech) : ""}
            <section class="modal-section">
              <h4>${t("modal.whatToLookFor")}</h4>
              <p>${escapeHtml(pick(tech, "cue"))}</p>
              <ul>${pickArray(tech, "key_points").map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>
            </section>
            <section class="modal-section">
              <h4>${t("modal.mistakes")}</h4>
              <ul>${pickArray(tech, "mistakes").map((mistake) => `<li>${escapeHtml(mistake)}</li>`).join("")}</ul>
            </section>
            ${sourceLine}
            ${
              !isForm(tech)
                ? `<button type="button" class="modal-forget modal-map-link" data-map-tech="${escapeHtml(tech.id)}">${escapeHtml(t("glossary.mapOpenFrom"))}</button>`
                : ""
            }
            ${
              window.ATLAS_LEARN && window.ATLAS_LEARN.hasTech
                ? window.ATLAS_LEARN.hasTech(tech.id)
                  ? `<button type="button" class="modal-forget" data-learn-forget-tech="${escapeHtml(tech.id)}">${escapeHtml(t("learn.forgetTech"))}</button>`
                  : `<button type="button" class="modal-forget" data-learn-know-tech="${escapeHtml(tech.id)}">${escapeHtml(t("learn.knowTech"))}</button>`
                : ""
            }
          </div>
        </div>
      </div>`;

    const shareButton = ensureModalShare();
    if (shareButton) {
      shareButton.setAttribute("data-share-tech", tech.id);
      shareButton.hidden = false;
    }

    const modal = $("#modal");
    modal.hidden = false;
    const guideBack = $("#modal-guide-back");
    if (guideBack) {
      guideBack.hidden = !state.fromGuide;
      if (state.fromGuide) {
        guideBack.textContent = "← " + t("guide.backToGuide");
        guideBack.href = "./guide.html?lang=" + state.lang + "#" + encodeURIComponent(state.guideBack || "start");
      }
    }
    markDragSurface($(".modal-panel", modal), $(".modal-layout", modal));
    document.body.style.overflow = "hidden";
    if (options.updateHash !== false) writeRoute(state.view, tech.id, "push");
    const close = $(".modal-close", modal);
    if (close && !options.keepFocus) close.focus({ preventScroll: true });
  }

  function selectModalFrame(index) {
    const tech = TECH_BY_ID[state.modalId];
    if (!tech || !tech.frames || !tech.frames.length) return;
    // Another frame means the video is done with; show the still again.
    stopStageVideo();
    const count = tech.frames.length;
    const next = ((index % count) + count) % count;
    state.modalFrame = next;
    const frame = tech.frames[next];
    const img = $("#stage-img");
    if (img) {
      img.src = frame.src;
      img.alt = `${tech.japanese} — ${phaseLabel(frame)}`;
    }
    const phase = $("#stage-phase");
    if (phase) phase.textContent = phaseLabel(frame);
    const counter = $("#stage-count");
    if (counter) counter.textContent = `${next + 1} / ${count}`;
    $$(".stage-thumb").forEach((thumb, i) => {
      const active = i === next;
      thumb.classList.toggle("active", active);
      thumb.setAttribute("aria-selected", String(active));
    });
  }

  function stepModalFrame(delta) {
    if (!state.modalId) return;
    selectModalFrame(state.modalFrame + delta);
  }

  function closeModal(options = {}) {
    stopStageVideo();
    const modal = $("#modal");
    modal.hidden = true;
    document.body.style.overflow = "";
    $("#modal-content").innerHTML = "";
    const shareButton = $("#modal-share");
    if (shareButton) {
      shareButton.hidden = true;
      shareButton.setAttribute("data-share-tech", "");
    }
    const guideBack = $("#modal-guide-back");
    if (guideBack) guideBack.hidden = true;
    state.modalId = null;
    state.modalFrame = 0;
    if (options.writeUrl !== false && cardIdFromHash()) writeRoute(state.view, null, "replace");
  }

  /* When the card was opened from a shared landing page in its own tab, the
     close should hand the reader back to that page: the tab only ever existed
     for this one technique. If the browser refuses to close the tab (it was
     not opened by a script), fall back to closing the card. */
  function closeModalOrTab() {
    if (state.fromGuide && state.guideCard && state.modalId === state.guideCard) {
      state.fromGuide = false;
      window.location.href =
        "./guide.html?lang=" + state.lang + "#" + encodeURIComponent(state.guideBack || "start");
      return;
    }
    if (state.fromShare) {
      state.fromShare = false;
      try {
        window.close();
      } catch (_) {
        /* fall through to closing the card */
      }
      setTimeout(() => {
        if (!window.closed) closeModal();
      }, 120);
      return;
    }
    closeModal();
  }

  let youTubeApi = null;
  let stagePlayer = null;

  function loadYouTubeApi() {
    if (youTubeApi) return youTubeApi;
    youTubeApi = new Promise((resolve, reject) => {
      if (window.YT && window.YT.Player) { resolve(window.YT); return; }
      const previous = window.onYouTubeIframeAPIReady;
      window.onYouTubeIframeAPIReady = () => {
        if (typeof previous === "function") previous();
        resolve(window.YT);
      };
      const script = document.createElement("script");
      script.src = "https://www.youtube.com/iframe_api";
      script.onerror = reject;
      document.head.appendChild(script);
    });
    return youTubeApi;
  }

  /* Playing in place beats throwing the reader into a new tab, and the source
     credit below still links out for anyone who wants the full page.

     The player runs through YouTube's own API rather than a bare iframe: a
     click here is not a gesture the cross-origin frame inherits, so autoplay
     has to be asked for from inside it. The same handle is what lets us stop
     playback when the reader moves to another frame. */
  function playStageSource(button) {
    const wrap = button.closest(".modal-stage-wrap");
    const stage = wrap && $(".modal-stage", wrap);
    const host = wrap && $(".stage-video", wrap);
    const id = button.getAttribute("data-play-source");
    if (!wrap || !stage || !host || !id) return;
    const start = Number(button.getAttribute("data-play-start") || 0);

    host.innerHTML = '<div class="stage-video-mount"></div>';
    host.hidden = false;
    stage.classList.add("is-playing");
    button.hidden = true;

    loadYouTubeApi()
      .then((YT) => {
        if (!stage.classList.contains("is-playing") || !host.isConnected) return;
        const mount = $(".stage-video-mount", host);
        if (!mount) return;
        stagePlayer = new YT.Player(mount, {
          videoId: id,
          playerVars: {
            start,
            autoplay: 1,
            rel: 0,
            playsinline: 1,
            origin: location.origin,
          },
          events: {
            onReady: (event) => {
              const player = event.target;
              try { player.playVideo(); } catch (_) { /* policy said no */ }
              try {
                player.setPlaybackRate(state.videoRate || 1);
                const speeds = $(".stage-speeds", wrap);
                if (speeds) speeds.hidden = false;
              } catch (_) { /* rate not available */ }

              /* Safari will not let a tap on our page start audio inside a
                 cross-origin frame, so "play with sound" can silently do
                 nothing there. Muted playback is always allowed, so if the
                 player is still cued a moment later, start it muted and let
                 one tap on its own speaker bring the sound back. */
              setTimeout(() => {
                if (!stage.isConnected) return;
                let state;
                try { state = player.getPlayerState(); } catch (_) { return; }
                // -1 unstarted, 2 paused, 5 cued: anything but playing or buffering
                if (state !== -1 && state !== 2 && state !== 5) return;
                try {
                  player.mute();
                  player.playVideo();
                } catch (_) { /* nothing more we can do */ }
              }, 1400);
            },
          },
        });
      })
      .catch(() => {
        // No API (offline, blocked): fall back to a plain embed.
        host.innerHTML = `<iframe src="https://www.youtube-nocookie.com/embed/${id}?start=${start}&autoplay=1&rel=0&playsinline=1"
          title="${escapeHtml(t("modal.play"))}"
          referrerpolicy="strict-origin-when-cross-origin"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>`;
      });
  }

  /* Put the still back. Called whenever the reader moves on, so a video can
     never carry on playing behind a different frame. */
  function stopStageVideo() {
    const stage = $(".modal-stage.is-playing");
    if (!stage) return;
    if (stagePlayer) {
      try { stagePlayer.destroy(); } catch (_) { /* already gone */ }
      stagePlayer = null;
    }
    const host = $(".stage-video", stage);
    if (host) {
      host.innerHTML = "";
      host.hidden = true;
    }
    stage.classList.remove("is-playing");
    const wrap = stage.closest(".modal-stage-wrap") || stage;
    const speeds = $(".stage-speeds", wrap);
    if (speeds) speeds.hidden = true;
    const button = $("[data-play-source]", wrap);
    if (button) button.hidden = false;
  }

  function toggleKnownFromModal(button) {
    const id = button.getAttribute("data-known-toggle");
    const next = !isKnown(id);
    setKnown(id, next);
    button.textContent = next ? "✓ " + t("modal.known") : t("modal.markKnown");
    button.classList.toggle("is-known", next);
    renderBrowse();
    renderFlash();
  }

  /* ---------------- training rounds ----------------

     The class drill: a clock, a count and a swap. You choose the exercises;
     the app keeps time, counts 5-4-3-2-1 in and out, and swaps the roles. */

  const ROUNDS_LIMITS = { rounds: [1, 30], work: [10, 300], rest: [0, 300] };
  let roundWakeLock = null;
  const SOUND_ELS = {};

  /* Round audio is played through media elements, not Web Audio: iOS mutes a
     Web Audio context with the ringer switch, while media (the same path the
     YouTube player takes) still sounds. One Audio per clip, primed on the
     Start tap so the count can then play itself on the beat. */
  function soundEl(name) {
    if (!SOUND_ELS[name]) {
      const el = new Audio(`count/${name}.wav`);
      el.preload = "auto";
      SOUND_ELS[name] = el;
    }
    return SOUND_ELS[name];
  }

  function playSound(name, volume) {
    const el = soundEl(name);
    try {
      // Every real play sets the element audible itself, so an earlier silent
      // prime on the same element can never leak through or be heard twice.
      el.muted = false;
      el.volume = volume == null ? 1 : volume;
      el.currentTime = 0;
      const p = el.play();
      if (p && p.catch) p.catch(() => { /* blocked until a tap */ });
    } catch (_) { /* nothing we can do */ }
  }

  /* The cues are spoken in English in both interface languages: a single good
     voice beats a good voice reading Spanish it cannot pronounce. */
  const CUE_LANG = "en";
  const COUNT_FROM = 5;   // the count runs 5-4-3-2-1
  const ROUND_SOUNDS = ["bell", "blip",
    "en-n1", "en-n2", "en-n3", "en-n4", "en-n5", "en-start", "en-go", "en-rest", "en-stop"];

  function preloadRoundAudio() {
    ROUND_SOUNDS.forEach((name) => { try { soundEl(name).load(); } catch (_) { /* ignore */ } });
  }

  /* The first ring is immediate; the rest follow, so the bell leads the count. */
  function roundBell(rings) {
    playSound("bell");
    for (let i = 1; i < rings; i += 1) setTimeout(() => playSound("bell"), i * 380);
  }

  function roundBlip() { playSound("blip", 0.6); }

  /* Each cue is one 4-second recording: "cuatro, tres, dos, uno" on the exact
     second marks, then the word - Start!, Go!, Rest! or Stop!. One file per
     cue, played once, so it lands on the 4-3-2-1 on screen and cannot repeat. */
  /* The numbers are one recording of 4-3-2-1, shared by every cue, played whole
     and never cut. The cue's word is a separate recording, started on the beat
     at 3.5 s - so the numbers are identical everywhere and no word is clipped. */
  /* Every word is its own recording, so the voice is exactly as generated:
     one number per blink, and the cue word at the moment the count finishes. */
  function playNum(n) {
    playSound(`${CUE_LANG}-n${n}`);
  }
  /* iOS only allows programmatic playback on a media element that a gesture has
     already started. This plays every clip silently once, inside the Start tap,
     so the numbers and the words are all unlocked before they are needed. */
  function primeRoundAudio() {
    return Promise.all(
      ROUND_SOUNDS.map(
        (name) =>
          new Promise((resolve) => {
            const el = soundEl(name);
            const done = () => {
              try { el.pause(); el.currentTime = 0; } catch (_) { /* ignore */ }
              el.muted = false;
              el.volume = 1;
              resolve();
            };
            try { el.muted = true; el.volume = 0; const p = el.play(); if (p && p.then) p.then(done, done); else done(); }
            catch (_) { done(); }
          })
      )
    );
  }

  function playWord(name) {
    playSound(`${CUE_LANG}-${name}`);
  }

  function stopCue() {
    ROUND_SOUNDS.forEach((n) => { const el = SOUND_ELS[n]; if (el) el.onended = null; });
    ROUND_SOUNDS.forEach((name) => {
      const el = SOUND_ELS[name];
      if (!el) return;
      try { el.pause(); el.currentTime = 0; } catch (_) { /* ignore */ }
    });
  }

  function roundBuzz(pattern) {
    try { if (navigator.vibrate) navigator.vibrate(pattern); } catch (_) { /* none */ }
  }

  async function roundWakeLockOn() {
    try {
      if ("wakeLock" in navigator && !roundWakeLock) {
        roundWakeLock = await navigator.wakeLock.request("screen");
      }
    } catch (_) { /* denied */ }
  }
  function roundWakeLockOff() {
    try { if (roundWakeLock) { roundWakeLock.release(); roundWakeLock = null; } } catch (_) { /* gone */ }
  }

  function readRoundsCfg() {
    const saved = readJSON(STORAGE.rounds, {}) || {};
    const r = state.rounds;
    // 8/60/15 was the old default; anything left on it adopts the new 4/30/10,
    // while a config that was deliberately changed is kept.
    const wasOldDefault =
      saved.rounds === 8 && saved.work === 60 && saved.rest === 15 && !saved.pairs;
    if (!wasOldDefault) {
      ["rounds", "work", "rest"].forEach((key) => {
        if (typeof saved[key] === "number" && !Number.isNaN(saved[key])) r[key] = saved[key];
      });
      if (typeof saved.pairs === "boolean") r.pairs = saved.pairs;
    }
    const picks = readJSON(STORAGE.roundsPicks, null);
    r.picks = Array.isArray(picks) ? picks : null;
  }
  function saveRoundsCfg() {
    const { rounds, work, rest, pairs } = state.rounds;
    writeRaw(STORAGE.rounds, JSON.stringify({ rounds, work, rest, pairs }));
  }
  function saveRoundsPicks() {
    writeRaw(STORAGE.roundsPicks, JSON.stringify(state.rounds.picks));
  }

  function adjustRoundsCfg(key, delta) {
    const [min, max] = ROUNDS_LIMITS[key];
    state.rounds[key] = Math.max(min, Math.min(max, state.rounds[key] + delta));
    saveRoundsCfg();
    renderRoundsConfig();
  }

  /* The exercises the session will drill: the picked ones, or the whole belt. */
  function roundsEffectiveIds() {
    const pool = activeTech().map((t) => t.id);
    const picks = state.rounds.picks;
    if (picks === null) return pool;
    if (!picks.length) return [];
    const set = new Set(picks);
    const kept = pool.filter((id) => set.has(id));
    return kept.length ? kept : pool;
  }

  function renderRoundsConfig() {
    const r = state.rounds;
    const set = (id, text) => { const el = $(id); if (el) el.textContent = text; };
    set("#cfg-rounds", String(r.rounds));
    set("#cfg-work", r.work + "s");
    set("#cfg-rest", r.rest ? r.rest + "s" : t("rounds.none"));
    const pairs = $("#cfg-pairs");
    if (pairs) pairs.checked = r.pairs;
    const ids = roundsEffectiveIds();
    const all = r.picks === null || ids.length === activeTech().length;
    set("#rounds-pick-label", all ? t("rounds.selectedAll", { n: activeTech().length }) : t("rounds.selectedSome", { n: ids.length }));
    $$("#speed-rounds [data-cfg]").forEach((button) => {
      const key = button.getAttribute("data-cfg");
      const delta = Number(button.getAttribute("data-delta"));
      const [min, max] = ROUNDS_LIMITS[key];
      button.disabled = delta < 0 ? r[key] <= min : r[key] >= max;
    });
    const start = $("#rounds-start-btn");
    if (start) {
      start.disabled = ids.length === 0;
      start.textContent = ids.length === 0 ? t("rounds.empty") : t("rounds.start");
    }
  }

  function showRoundsStart() {
    const start = $("#rounds-start");
    const session = $("#rounds-session");
    const end = $("#rounds-end");
    if (start) start.hidden = false;
    if (session) session.hidden = true;
    if (end) end.hidden = true;
    renderRoundsConfig();
  }
  function showRoundsSession() {
    const start = $("#rounds-start");
    const session = $("#rounds-session");
    const end = $("#rounds-end");
    if (start) start.hidden = true;
    if (session) session.hidden = false;
    if (end) end.hidden = true;
  }

  function roundsQueue() {
    const ids = new Set(roundsEffectiveIds());
    const pool = activeTech().filter((tech) => ids.has(tech.id));
    for (let i = pool.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      [pool[i], pool[j]] = [pool[j], pool[i]];
    }
    return pool;
  }

  async function startRounds() {
    const r = state.rounds;
    const queue = roundsQueue();
    if (!queue.length) return;
    r.running = true;
    r.phase = "prep";
    r.round = 0;
    r.secondsLeft = COUNT_FROM;
    r.prepCue = "start";
    r.queue = queue;
    roundWakeLockOn();
    showRoundsSession();
    renderRoundsSession();
    await primeRoundAudio();
    if (!r.running) return;
    playNum(COUNT_FROM);
    clearInterval(r.timerId);
    r.timerId = setInterval(roundsTick, 1000);
  }

  /* A count-in: the numbers sound on each blink, the word when it reaches 0. */
  function beginPrep(cue) {
    const r = state.rounds;
    r.phase = "prep";
    r.secondsLeft = COUNT_FROM;
    r.prepCue = cue || "go";
    renderRoundsSession();
    playNum(COUNT_FROM);
  }

  function beginRound() {
    const r = state.rounds;
    r.round += 1;
    r.phase = "work";
    r.secondsLeft = r.work;
    roundBuzz([120, 60, 120]);
    renderRoundsSession();
  }

  function finishRound() {
    const r = state.rounds;
    roundBuzz([160, 80, 160, 80, 160]);
    if (r.round >= r.rounds) { endRounds(); return; }
    if (r.rest >= 1) {
      r.phase = "rest";
      r.secondsLeft = r.rest;
      renderRoundsSession();
    } else {
      // No rest: go straight into a count-in whose word is "Go!".
      beginPrep("go");
    }
  }

  function roundsTick() {
    const r = state.rounds;
    if (!r.running) return;
    r.secondsLeft -= 1;
    if (r.secondsLeft <= 0) {
      // The count has finished: say the word for this transition, then move on.
      if (r.phase === "prep") {
        playWord(r.prepCue === "go" ? "go" : "start");
        beginRound();
      } else if (r.phase === "work") {
        if (r.round >= r.rounds) playWord("stop");
        else if (r.rest >= 1) playWord("rest");
        finishRound();
      } else if (r.phase === "rest") {
        playWord("go");
        beginRound();
      }
      return;
    }
    // One number on each blink - through the count-in, the last four seconds
    // of work, and the last four seconds of the rest, which counts into "Go!".
    if (r.phase !== "idle" && r.phase !== "done" && r.secondsLeft <= COUNT_FROM) playNum(r.secondsLeft);
    renderRoundsSession();
  }

  function endRounds() {
    const r = state.rounds;
    r.running = false;
    r.phase = "done";
    clearInterval(r.timerId);
    r.timerId = null;
    roundWakeLockOff();
    roundBell(3);
    const session = $("#rounds-session");
    const end = $("#rounds-end");
    if (session) session.hidden = true;
    if (end) end.hidden = false;
    const score = $("#rounds-end-score");
    if (score) score.textContent = r.rounds === 1 ? t("rounds.roundsDoneOne") : t("rounds.roundsDone", { n: r.rounds });
  }

  function stopRoundsToStart() {
    const r = state.rounds;
    r.running = false;
    r.phase = "idle";
    clearInterval(r.timerId);
    r.timerId = null;
    roundWakeLockOff();
    stopCue();
    showRoundsStart();
  }

  function renderRoundsSession() {
    const r = state.rounds;
    const phase = $("#rounds-phase");
    const clock = $("#rounds-clock");
    if (!clock) return;
    let label = t("rounds.workLabel");
    if (r.phase === "prep") label = t("rounds.prepare");
    else if (r.phase === "rest") label = t("rounds.restLabel");
    if (phase) phase.textContent = label;
    clock.textContent = String(Math.max(0, r.secondsLeft));
    clock.classList.toggle("is-prep", r.phase === "prep");
    clock.classList.toggle("is-rest", r.phase === "rest");
    clock.classList.toggle("is-count", r.phase === "prep" || r.secondsLeft <= COUNT_FROM);
    const meta = $("#rounds-meta");
    if (meta) meta.textContent = t("rounds.roundOf", { n: Math.max(1, r.round), total: r.rounds });
    const word = $("#rounds-word");
    if (word) {
      let key = "";
      if (r.phase === "prep") key = r.prepCue === "go" ? "rounds.sayGo" : "rounds.sayStart";
      else if (r.phase === "work" && r.secondsLeft <= COUNT_FROM) key = r.round >= r.rounds ? "rounds.sayStop" : "rounds.sayRest";
      else if (r.phase === "rest" && r.secondsLeft <= COUNT_FROM) key = "rounds.sayGo";
      word.hidden = !key;
      if (key) word.textContent = t(key);
    }
    const role = $("#rounds-role");
    if (role) {
      if (r.pairs && r.phase === "work") {
        role.hidden = false;
        role.textContent = r.round % 2 === 1 ? t("rounds.toriYou") : t("rounds.toriPartner");
      } else {
        role.hidden = true;
      }
    }
    const target = $("#rounds-target");
    if (target) {
      // In the rest the technique shown is the one coming up, clearly labelled
      // as such rather than looking like the thing to do now.
      const isRest = r.phase === "rest";
      const idx = isRest ? r.round : Math.max(0, r.round - 1);
      const tech = r.queue.length
        ? r.queue[((idx % r.queue.length) + r.queue.length) % r.queue.length]
        : null;
      if (tech) {
        const hero = heroFrame(tech);
        target.innerHTML = `${isRest ? `<span class="rounds-next">${escapeHtml(t("rounds.nextUp"))}</span>` : ""}${hero ? `<img src="${thumbSrc(hero.src)}"${thumbFallback(hero.src)} alt="">` : ""}<span class="rounds-target-name">${escapeHtml(tech.japanese)}</span><span class="rounds-target-sub">${escapeHtml(pick(tech, "translation"))}</span>`;
      } else {
        target.innerHTML = "";
      }
    }
    const fill = $("#rounds-bar-fill");
    if (fill) {
      const total = r.phase === "rest" ? r.rest : r.phase === "prep" ? COUNT_FROM : r.work;
      const done = total > 0 ? Math.min(1, Math.max(0, 1 - r.secondsLeft / total)) : 0;
      fill.style.width = `${Math.round(done * 100)}%`;
    }
  }

  function renderRoundsPicks() {
    const host = $("#rounds-picks");
    if (!host) return;
    const picks = Array.isArray(state.rounds.picks) ? new Set(state.rounds.picks) : null;
    const query = state.pickSearch.trim().toLowerCase();
    const pool = activeTech().filter((tech) => !query || matchesSearch(tech, query));
    if (!pool.length) {
      host.innerHTML = `<p class="pick-empty">${escapeHtml(t("rounds.pickEmpty"))}</p>`;
      return;
    }
    const row = (tech) => {
      const on = picks === null || picks.has(tech.id);
      return `<label class="pick-row"><input type="checkbox" data-pick="${tech.id}" ${on ? "checked" : ""}> <span>${escapeHtml(tech.japanese)}</span></label>`;
    };
    if (query) {
      const ranked = pool
        .slice()
        .sort(
          (a, b) =>
            techSearchScore(b, query) - techSearchScore(a, query) || a.order - b.order
        );
      host.innerHTML = `<div class="pick-group">${ranked.map(row).join("")}</div>`;
      return;
    }
    host.innerHTML = DATA.categories
      .map((cat) => {
        const items = pool.filter((tech) => tech.category === cat.id);
        if (!items.length) return "";
        return `<div class="pick-group">
          <p class="pick-group-label" style="--cat-color:${cat.color}">${escapeHtml(cat.name)}<b>${items.length}</b></p>
          ${items.map(row).join("")}
        </div>`;
      })
      .join("");
  }

  function openRoundsSheet() {
    state.pickSearch = "";
    const box = $("#rounds-pick-search");
    if (box) box.value = "";
    renderRoundsPicks();
    syncClearButtons();
    openSheet("sheet-rounds");
  }

  function setRoundsPicks(picks) {
    state.rounds.picks = picks;
    saveRoundsPicks();
    renderRoundsPicks();
    renderRoundsConfig();
  }

  function toggleRoundsPick(input) {
    const current = new Set(roundsEffectiveIds());
    if (input.checked) current.add(input.getAttribute("data-pick"));
    else current.delete(input.getAttribute("data-pick"));
    setRoundsPicks([...current]);
  }

  function setSpeedMode(mode) {
    if (mode !== "quick" && mode !== "rounds") return;
    if (state.speedMode === mode) return;
    if (state.speed.running) stopSpeedToStart();
    if (state.rounds.running) stopRoundsToStart();
    state.speedMode = mode;
    writeRaw(STORAGE.speedMode, mode);
    renderSpeedMode();
  }

  function renderSpeedMode() {
    const rounds = state.speedMode === "rounds";
    const quick = $("#speed-quick");
    const host = $("#speed-rounds");
    if (quick) quick.hidden = rounds;
    if (host) host.hidden = !rounds;
    $$("#speed-mode [data-smode]").forEach((button) => {
      const on = button.getAttribute("data-smode") === state.speedMode;
      button.classList.toggle("active", on);
      button.setAttribute("aria-pressed", String(on));
    });
    if (rounds && !state.rounds.running) showRoundsStart();
  }

  /* ---------------- learn (the landing view) ---------------- */

  function dayIndex() {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    return Math.floor((start - new Date(now.getFullYear(), 0, 0)) / 86400000);
  }

  /* The same pick all day, and the same pick whatever the language: only the
     copy around it is translated. */
  function dailyPick(list, offset) {
    if (!list.length) return null;
    return list[(dayIndex() * 7 + offset * 13) % list.length];
  }

  function renderToday() {
    if (window.ATLAS_LEARN && typeof window.ATLAS_LEARN.renderToday === "function") {
      window.ATLAS_LEARN.renderToday();
    }
  }

  function renderTeach() {
    if (window.ATLAS_LEARN && typeof window.ATLAS_LEARN.renderTeach === "function") {
      window.ATLAS_LEARN.renderTeach();
    }
  }

  function renderLearn() {
    const date = $("#learn-date");
    if (date) {
      try {
        date.textContent = new Date().toLocaleDateString(state.lang === "es" ? "es-ES" : "en-GB", {
          weekday: "long",
          day: "numeric",
          month: "long",
        });
      } catch (_) {
        date.textContent = "";
      }
    }

    /* Learning mode owns this view when it is present. */
    const leg = $("#learn-legacy");
    if (window.ATLAS_LEARN && typeof window.ATLAS_LEARN.renderDashboard === "function" && $("#learn-dash")) {
      if (leg) leg.hidden = true;
      window.ATLAS_LEARN.renderDashboard();
      return;
    }
    if (leg) leg.hidden = false;

    const word = dailyPick(GLOSSARY, 0);
    const wordHost = $("#learn-word");
    if (wordHost) {
      wordHost.innerHTML = word
        ? `<p class="today-card-label">${escapeHtml(t("learnView.word"))}</p>
           <h3 class="today-word">${escapeHtml(word.term)} ${speakButton(word.term)}</h3>
           <p class="today-reading">${escapeHtml(word.reading)}${kanaFor(word.term) ? `<span class="kana">${escapeHtml(kanaFor(word.term))}</span>` : ""}</p>
           <p class="today-meaning">${escapeHtml(pick(word, "meaning"))}</p>
           <p class="today-note">${escapeHtml(pick(word, "note"))}</p>
           <button type="button" class="ghost today-open" data-gloss="${escapeHtml(word.term)}">${escapeHtml(t("glossary.open"))}</button>`
        : "";
    }

    const tech = dailyPick(studyTechs(), 3);
    const techHost = $("#learn-tech");
    if (techHost) {
      const hero = tech ? heroFrame(tech) : null;
      techHost.innerHTML = tech
        ? `<p class="today-card-label">${escapeHtml(t("learnView.technique"))}</p>
           ${hero ? `<button type="button" class="today-thumb" data-open-card="${tech.id}"><img src="${thumbSrc(hero.src)}"${thumbFallback(hero.src)} alt="" loading="lazy"></button>` : ""}
           <h3 class="today-word">${escapeHtml(tech.japanese)} ${speakButton(tech.japanese)}</h3>
           <p class="today-meaning">${escapeHtml(pick(tech, "translation"))}</p>
           <p class="today-note">${escapeHtml(pick(tech, "cue"))}</p>
           <button type="button" class="ghost today-open" data-open-card="${tech.id}">${escapeHtml(t("learnView.openCard"))}</button>`
        : "";
    }

    const progress = $("#learn-progress");
    if (progress) {
      const pool = studyTechs();
      const known = pool.filter((item) => isKnown(item.id)).length;
      const pct = pool.length ? Math.round((known / pool.length) * 100) : 0;
      progress.innerHTML = `
        <div class="today-progress-head">
          <span>${escapeHtml(t("learnView.known", { n: known, total: pool.length }))}</span>
          <span class="today-progress-pct">${pct}%</span>
        </div>
        <div class="today-bar"><i style="width:${pct}%"></i></div>
        <p class="today-best">${escapeHtml(t("learnView.best", { n: state.speed.best }))}</p>`;
    }
  }

  /* ---------------- flashcards ---------------- */

  function isGlossaryDeck() {
    return state.deck === "glossary";
  }

  /* The vocabulary deck follows the belt scope: the words the techniques of
     the selected belt actually use. */
  function glossaryDeck() {
    if (state.grade === "all") return GLOSSARY;
    const ids = new Set(activeTech().map((tech) => tech.id));
    return GLOSSARY.filter((item) =>
      (TERM_TO_TECHS.get(item.term.toLowerCase()) || []).some((id) => ids.has(id)));
  }

  function currentCard() {
    if (isGlossaryDeck()) {
      const term = state.flashOrder[state.flashIndex];
      return GLOSSARY.find((item) => item.term === term) || null;
    }
    const fallback = studyTechs()[0] || TECH[0];
    return TECH_BY_ID[state.flashOrder[state.flashIndex]] || fallback;
  }

  /* The known store is keyed by technique id or by term, depending on the deck. */
  function currentKey() {
    const card = currentCard();
    if (!card) return null;
    return isGlossaryDeck() ? card.term : card.id;
  }

  function rebuildFlashOrder() {
    state.flashOrder = isGlossaryDeck()
      ? glossaryDeck().map((item) => item.term)
      : studyTechs().map((tech) => tech.id);
    state.flashIndex = 0;
    state.flashFlipped = false;
  }

  function renderFlash() {
    const host = $("#flash-content");
    if (!state.flashOrder.length) {
      host.innerHTML = `<p class="flash-empty">${t(isGlossaryDeck() ? "flash.emptyDeck" : "flash.emptyGrade")}</p>`;
      $("#flash-progress").textContent = "";
      $("#flash-hint").textContent = "";
      const actions = $(".flash-actions");
      if (actions) actions.hidden = state.view !== "flashcards";
      return;
    }

    $$("#flash-deck button").forEach((button) => {
      const active = button.getAttribute("data-deck") === state.deck;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const swap = $("#flash-swap");
    if (swap) {
      // A vocabulary card has one direction, so the swap has nothing to do.
      swap.hidden = isGlossaryDeck();
      const label = t(state.flashMode === "image" ? "flash.dirImage" : "flash.dirName");
      swap.setAttribute("aria-label", label);
      swap.setAttribute("title", label);
    }
    if (isGlossaryDeck()) return renderGlossaryCard();
    const tech = currentCard();
    if (!tech) return;
    const cat = categoryOf(tech);
    const known = isKnown(tech.id);
    const flipped = state.flashFlipped;
    const hasFrames = tech.frames && tech.frames.length > 0;
    const card = $("#flashcard");
    if (card) card.classList.toggle("is-back", flipped);

    $("#flash-known").checked = known;
    $("#flash-progress").textContent = t("flash.counter", { n: state.flashIndex + 1, total: state.flashOrder.length });
    $("#flash-hint").textContent = flipped ? t("flash.backHint") : t("flash.flipHint");
    const flipButton = $("#flash-flip");
    if (flipButton) flipButton.textContent = t(flipped ? "flash.hide" : "flash.show");

    // Phone loop: the action row swaps between "reveal" and the two grades.
    // Visibility follows the view, not this function, because renderFlash also
    // runs on load and on language or belt changes.
    const actions = $(".flash-actions");
    if (actions) actions.hidden = state.view !== "flashcards";
    const primaryM = $("#flash-primary-m");
    if (primaryM) primaryM.textContent = t(flipped ? "flash.next" : "flash.show");
    const count = $("#flash-count");
    if (count) count.textContent = `${state.flashIndex + 1} / ${state.flashOrder.length}`;
    const fill = $("#flash-bar-fill");
    if (fill) fill.style.width = `${((state.flashIndex + 1) / state.flashOrder.length) * 100}%`;

    const swapIcon = $("#flash-swap");
    if (swapIcon) swapIcon.setAttribute("aria-pressed", String(state.flashMode === "image"));

    if (!flipped) {
      if (state.flashMode === "name" || !hasFrames) {
        host.innerHTML = `
          ${markToggle(tech.id)}
          <span class="cat-badge flash-category" style="--cat-color:${cat.color}">${cat.name}</span>
          ${gradeBadge(tech)}
          <h2 class="flash-name">${tech.japanese} ${speakButton(tech.japanese)}</h2>
          ${wordChips(tech, { className: "flash-word-chips" })}
          <p class="flash-prompt">${t("flash.namePrompt")}</p>`;
      } else {
        host.innerHTML = `
          ${flashGallery(tech)}
          <p class="flash-prompt">${t("flash.imagePrompt")}</p>`;
      }
      return;
    }

    // On the back, only repeat the frames when the front showed the name.
    // In "image" mode the frames are already on the front.
    const showBackImages = hasFrames && state.flashMode === "name";
    const imageBlock = showBackImages ? flashGallery(tech) : "";

    const points = pickArray(tech, "key_points");

    host.innerHTML = `
      ${imageBlock}
      ${markToggle(tech.id)}
      <span class="cat-badge flash-category" style="--cat-color:${cat.color}">${cat.name}</span>
      ${gradeBadge(tech)}
      <h2 class="flash-back-title">${tech.japanese} ${speakButton(tech.japanese)}</h2>
      <p class="flash-back-sub">${escapeHtml(pick(tech, "translation"))}</p>
      ${wordChips(tech, { className: "flash-word-chips" })}
      <p class="flash-cue">${escapeHtml(pick(tech, "cue"))}</p>
      <ul class="flash-points">${points.map((point) => `<li>${escapeHtml(point)}</li>`).join("")}</ul>
      <div class="flash-actions-row">
        <button class="flash-open" data-open-card="${tech.id}">${t("flash.openCard")}</button>
        <button class="flash-open" data-share-tech="${tech.id}">↗ ${t("modal.share")}</button>
      </div>`;
  }

  /* A vocabulary card: the term on the front, what it means and where it is
     used on the back. Same one-button loop as a technique card. */
  function renderGlossaryCard() {
    const host = $("#flash-content");
    const item = currentCard();
    const flipped = state.flashFlipped;
    const card = $("#flashcard");
    if (card) card.classList.toggle("is-back", flipped);
    if (!item) {
      host.innerHTML = `<p class="flash-empty">${t("flash.emptyDeck")}</p>`;
      $("#flash-progress").textContent = "";
      $("#flash-hint").textContent = "";
      return;
    }

    $("#flash-known").checked = isKnown(item.term);
    $("#flash-progress").textContent = t("flash.counter", { n: state.flashIndex + 1, total: state.flashOrder.length });
    $("#flash-hint").textContent = flipped ? t("flash.backHint") : t("flash.flipHint");
    const flipButton = $("#flash-flip");
    if (flipButton) flipButton.textContent = t(flipped ? "flash.hide" : "flash.show");
    const primaryM = $("#flash-primary-m");
    if (primaryM) primaryM.textContent = t(flipped ? "flash.next" : "flash.show");
    const count = $("#flash-count");
    if (count) count.textContent = `${state.flashIndex + 1} / ${state.flashOrder.length}`;
    const fill = $("#flash-bar-fill");
    if (fill) fill.style.width = `${((state.flashIndex + 1) / state.flashOrder.length) * 100}%`;

    if (!flipped) {
      host.innerHTML = `
        ${markToggle(item.term)}
        <h2 class="flash-name">${escapeHtml(item.term)} ${speakButton(item.term)}</h2>
        <p class="flash-reading">${escapeHtml(item.reading)}${kanaFor(item.term) ? `<span class="kana">${escapeHtml(kanaFor(item.term))}</span>` : ""}</p>
        <p class="flash-prompt">${t("flash.wordPrompt")}</p>`;
      return;
    }

    const ids = techniquesForTerm(item.term);
    const uses = ids.length
      ? `<p class="flash-cue">${escapeHtml(t("glossary.uses", { n: ids.length }))}</p>
         <div class="flash-uses">${ids
           .map((id) => {
             const tech = TECH_BY_ID[id];
             return tech
               ? `<button type="button" class="glossary-use" data-open-card="${id}">${escapeHtml(tech.japanese)}</button>`
               : "";
           })
           .join("")}</div>`
      : "";

    host.innerHTML = `
      ${markToggle(item.term)}
      <h2 class="flash-back-title">${escapeHtml(item.term)} ${speakButton(item.term)}</h2>
      <p class="flash-back-sub">${escapeHtml(item.reading)}${kanaFor(item.term) ? `<span class="kana">${escapeHtml(kanaFor(item.term))}</span>` : ""}</p>
      <p class="flash-cue">${escapeHtml(pick(item, "meaning"))}</p>
      <p class="flash-note">${escapeHtml(pick(item, "note"))}</p>
      ${uses}`;
  }

  function flipFlash() {
    state.flashFlipped = !state.flashFlipped;
    renderFlash();
    if (state.flashFlipped) {
      const card = $("#flashcard");
      if (card) requestAnimationFrame(() => card.scrollIntoView({ block: "nearest", behavior: "instant" }));
    }
  }

  function moveFlash(delta) {
    if (!state.flashOrder.length) return;
    state.flashIndex = (state.flashIndex + delta + state.flashOrder.length) % state.flashOrder.length;
    state.flashFlipped = false;
    renderFlash();
  }

  function shuffleFlash() {
    state.flashOrder = shuffle(state.flashOrder);
    state.flashIndex = 0;
    state.flashFlipped = false;
    renderFlash();
  }

  function setFlashMode(mode) {
    state.flashMode = mode;
    writeRaw(STORAGE.flashMode, mode);
    state.flashFlipped = false;
    renderFlash();
  }

  /* Which of the two decks you are studying is one choice, not a per-screen
     setting: pick Vocabulary in the cards and the round follows you there. */
  function setDeck(deck) {
    if (deck !== "techniques" && deck !== "glossary") return;
    if (state.deck === deck) return;
    state.deck = deck;
    writeRaw(STORAGE.deck, deck);
    if (state.speed.running) stopSpeedToStart();
    state.flashFlipped = false;
    rebuildFlashOrder();
    renderFlash();
    renderSpeedDir();
  }

  function toggleFlashKnown() {
    const key = currentKey();
    if (!key) return;
    const next = !isKnown(key);
    setKnown(key, next);
    $("#flash-known").checked = next;
    renderBrowse();
    renderFlash();
    renderLearn();
  }


  /* ---------------- speed round ---------------- */

  function updateSpeedStats() {
    $("#speed-best").textContent = state.speed.best;
    $("#speed-score").textContent = state.speed.score;
    $("#speed-timer").textContent = Math.max(0, state.speed.time);
  }

  function showSpeedStart() {
    $("#speed-start").hidden = false;
    $("#speed-game").hidden = true;
    $("#speed-end").hidden = true;
  }

  function startSpeed() {
    if (speedPool().length < 2) {
      const copy = $("#speed-start-copy");
      if (copy) copy.textContent = t("speed.emptyGrade");
      return;
    }
    clearInterval(state.speed.timerId);
    clearTimeout(state.speed.transitionId);
    state.speed.running = true;
    state.speed.score = 0;
    state.speed.total = 0;
    state.speed.time = 60;
    state.speed.answered = false;
    state.speed.missed = [];
    state.speed.question = null;
    state.speed.finished = false;
    updateSpeedStats();
    $("#speed-start").hidden = true;
    $("#speed-end").hidden = true;
    $("#speed-game").hidden = false;
    nextSpeedQuestion();
    state.speed.timerId = setInterval(() => {
      state.speed.time -= 1;
      updateSpeedStats();
      if (state.speed.time <= 0) endSpeed();
    }, 1000);
  }

  function stopSpeedToStart() {
    state.speed.running = false;
    clearInterval(state.speed.timerId);
    clearTimeout(state.speed.transitionId);
    state.speed.timerId = null;
    state.speed.transitionId = null;
    state.speed.score = 0;
    state.speed.total = 0;
    state.speed.time = 60;
    state.speed.question = null;
    state.speed.answered = false;
    state.speed.missed = [];
    state.speed.finished = false;
    updateSpeedStats();
    showSpeedStart();
  }

  function renderSpeedDir() {
    const picture = state.speed.dir === "picture";
    const glossary = state.deck === "glossary";

    $$("#speed-deck button").forEach((button) => {
      const active = button.getAttribute("data-deck") === state.deck;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });

    /* One button that swaps, not a two-way control: the labels are long enough
       that a phone wraps them, and the round only has two directions anyway. */
    const swap = $("#speed-swap");
    if (swap) {
      const label = t(
        glossary
          ? (picture ? "speed.dirMeaning" : "speed.dirTerm")
          : (picture ? "speed.dirPicture" : "speed.dirName")
      );
      const swapLabel = $("#speed-swap-label");
      if (swapLabel) swapLabel.textContent = label;
      swap.setAttribute("title", `${label} — ${t("speed.swap")}`);
      swap.setAttribute("aria-label", `${label} — ${t("speed.swap")}`);
    }

    const copy = $("#speed-start-copy");
    if (copy) {
      copy.textContent = t(
        glossary
          ? (picture ? "speed.copyMeaning" : "speed.copyTerm")
          : (picture ? "speed.copyPicture" : "speed.copyName")
      );
    }
    const scopeNote = $("#speed-scope-note");
    if (scopeNote) {
      const fallback = speedUsesFallback() && state.grade !== "all";
      scopeNote.hidden = !fallback;
      scopeNote.textContent = fallback ? t("speed.fallbackNote") : "";
    }
  }

  function setSpeedDir(dir) {
    state.speed.dir = dir === "picture" ? "picture" : "name";
    writeRaw(STORAGE.speedDir, state.speed.dir);
    renderSpeedDir();
  }

  /* The round works on generic items, so the same loop can quiz a technique
     name against its frames or a Japanese word against its meaning. */
  function speedItemFromTech(tech) {
    return {
      id: tech.id,
      name: tech.japanese,
      sub: pick(tech, "translation"),
      meaning: pick(tech, "translation"),
      frame: heroFrame(tech) || null,
      speak: tech.japanese,
    };
  }

  function speedItemFromTerm(item) {
    return {
      id: item.term,
      name: item.term,
      sub: item.reading,
      meaning: pick(item, "meaning"),
      frame: null,
      speak: item.term,
    };
  }

  function speedPool() {
    if (state.deck === "glossary") {
      const scoped = glossaryDeck().map(speedItemFromTerm);
      return scoped.length >= 4 ? scoped : GLOSSARY.map(speedItemFromTerm);
    }
    const scoped = activeTech()
      .filter((tech) => !isForm(tech) && tech.frames && tech.frames.length > 0)
      .map(speedItemFromTech);
    if (scoped.length >= 2) return scoped;
    // A belt with no frames yet would leave the round empty; fall back to the
    // whole atlas so the game still works. The start panel explains this.
    return TECH.filter((tech) => !isForm(tech) && tech.frames && tech.frames.length > 0).map(speedItemFromTech);
  }

  function speedUsesFallback() {
    if (state.deck === "glossary") return false;
    return activeTech().filter((tech) => !isForm(tech) && tech.frames && tech.frames.length > 0).length < 2;
  }

  function nextSpeedQuestion() {
    if (!state.speed.running) return;
    const all = speedPool();
    if (all.length < 2) {
      endSpeed();
      return;
    }
    const pool = all.filter((item) => !state.speed.question || item.id !== state.speed.question.id);
    const correct = pool[Math.floor(Math.random() * pool.length)] || all[0];
    const others = shuffle(all.filter((item) => item.id !== correct.id)).slice(0, 3);
    state.speed.question = correct;
    state.speed.options = shuffle([correct, ...others]);
    state.speed.answered = false;
    state.speed.picked = null;
    renderSpeedQuestion();
  }

  function renderSpeedQuestion() {
    const correct = state.speed.question;
    if (!correct) return;
    const glossary = state.deck === "glossary";
    const picture = state.speed.dir === "picture";

    const name = $("#speed-name");
    const words = $("#speed-words");
    const eyebrow = $("#speed-eyebrow");
    const imgWrap = $("#speed-question-img");
    const img = $("#speed-img");

    if (glossary) {
      if (name) {
        name.hidden = false;
        name.innerHTML = `${escapeHtml(picture ? correct.meaning : correct.name)}${speakButton(correct.speak, "inline-speak")}`;
      }
      if (words) {
        words.innerHTML = picture || !correct.sub
          ? ""
          : `<span class="speed-term">${escapeHtml(correct.sub)}</span>`;
      }
      if (eyebrow) eyebrow.textContent = picture ? t("speed.whichTerm") : t("speed.whichMeaning");
      if (imgWrap) imgWrap.hidden = true;
    } else if (picture) {
      if (name) name.hidden = true;
      if (words) words.innerHTML = "";
      if (eyebrow) eyebrow.textContent = t("speed.whichName");
      if (imgWrap) imgWrap.hidden = false;
      if (img && correct.frame) {
        img.src = thumbSrc(correct.frame.src);
        img.alt = `${correct.name} — ${phaseLabel(correct.frame)}`;
      }
    } else {
      if (name) {
        name.hidden = false;
        name.innerHTML = `${escapeHtml(correct.name)}${speakButton(correct.name, "inline-speak")}`;
      }
      if (words) words.innerHTML = wordChips(TECH_BY_ID[correct.id], { className: "speed-word-chips" });
      if (eyebrow) eyebrow.textContent = t("speed.whichTechnique");
      if (imgWrap) imgWrap.hidden = true;
    }

    $("#speed-feedback").textContent = "";
    $("#speed-feedback").className = "speed-feedback";
    const answerWords = $("#speed-answer-words");
    if (answerWords) answerWords.innerHTML = "";

    const host = $("#speed-options");
    host.classList.remove("answered", "picture-options", "text-options");
    if (glossary) host.classList.add("text-options");
    host.innerHTML = state.speed.options
      .map((item, index) => {
        const letter = String.fromCharCode(65 + index);
        const label = t("speed.option", { letter });
        if (glossary) {
          const text = picture ? item.name : item.meaning;
          const sub = picture ? item.sub : "";
          return `
          <button class="speed-option name-option" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(label)}">
            <span class="option-key">${letter}</span>
            <span class="option-name">${escapeHtml(text)}</span>
            ${sub ? `<span class="option-sub">${escapeHtml(sub)}</span>` : ""}
          </button>`;
        }
        if (picture) {
          return `
          <button class="speed-option name-option" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(label)}: ${escapeHtml(item.name)}">
            <span class="option-key">${letter}</span>
            <span class="option-name">${escapeHtml(item.name)}</span>
            <span class="option-sub">${escapeHtml(item.sub)}</span>
          </button>`;
        }
        return `
          <button class="speed-option" data-id="${escapeHtml(item.id)}" aria-label="${escapeHtml(label)}">
            <img src="${thumbSrc(item.frame.src)}"${thumbFallback(item.frame.src)} alt="${escapeHtml(label)}" loading="eager">
            <span class="option-key">${letter}</span>
            <span class="option-name">${escapeHtml(item.name)}</span>
          </button>`;
      })
      .join("");

    if (state.speed.answered) showSpeedAnswer(state.speed.picked);
  }

  function showSpeedAnswer(optionId) {
    const correct = state.speed.question;
    const glossary = state.deck === "glossary";
    const isCorrect = optionId === correct.id;
    const host = $("#speed-options");
    host.classList.add("answered");
    $$(".speed-option", host).forEach((btn) => {
      btn.disabled = true;
    });

    const answerWords = $("#speed-answer-words");
    if (answerWords) {
      const tech = !glossary && state.speed.dir === "picture" ? TECH_BY_ID[correct.id] : null;
      answerWords.innerHTML = tech ? wordChips(tech, { className: "speed-word-chips" }) : "";
    }

    const vars = { name: correct.name, translation: correct.meaning };
    const button = $(`.speed-option[data-id="${optionId}"]`, host);
    const feedback = $("#speed-feedback");
    if (isCorrect) {
      if (button) button.classList.add("correct");
      feedback.innerHTML = escapeHtml(t("speed.correctMsg", vars)) + speakButton(correct.speak, "inline-speak");
      feedback.className = "speed-feedback good";
    } else {
      if (button) button.classList.add("wrong");
      const correctButton = $(`.speed-option[data-id="${correct.id}"]`, host);
      if (correctButton) {
        correctButton.classList.add("correct");
        if (!correctButton.querySelector(".option-sub")) {
          const sub = document.createElement("span");
          sub.className = "option-sub";
          sub.textContent = correct.meaning;
          correctButton.appendChild(sub);
        }
      }
      feedback.innerHTML = escapeHtml(t("speed.wrongMsg", vars)) + speakButton(correct.speak, "inline-speak");
      feedback.className = "speed-feedback bad";
    }
  }

  function answerSpeed(optionId) {
    if (!state.speed.running || state.speed.answered) return;
    state.speed.answered = true;
    state.speed.picked = optionId;
    state.speed.total += 1;
    const correct = state.speed.question;
    const isCorrect = optionId === correct.id;
    if (isCorrect) state.speed.score += 1;
    else if (!state.speed.missed.some((item) => item.id === correct.id)) state.speed.missed.push(correct);
    showSpeedAnswer(optionId);
    updateSpeedStats();

    state.speed.transitionId = setTimeout(() => {
      if (state.speed.running) nextSpeedQuestion();
    }, isCorrect ? 520 : 900);
  }

  function endSpeed() {
    if (!state.speed.running && state.speed.time > 0) return;
    state.speed.running = false;
    clearInterval(state.speed.timerId);
    clearTimeout(state.speed.transitionId);
    state.speed.timerId = null;
    state.speed.transitionId = null;
    state.speed.time = Math.max(0, state.speed.time);
    const isNewBest = state.speed.score > state.speed.best;
    if (isNewBest) {
      state.speed.best = state.speed.score;
      writeRaw(STORAGE.best, String(state.speed.best));
    }
    state.speed.finished = true;
    state.speed.newBest = isNewBest;
    updateSpeedStats();
    $("#speed-game").hidden = true;
    $("#speed-end").hidden = false;
    renderSpeedEnd();
  }

  function renderSpeedEnd() {
    $("#speed-end-title").textContent = state.speed.newBest ? t("speed.newBest") : t("speed.timeUp");
    $("#speed-end-score").textContent = t(state.speed.score === 1 ? "speed.resultOne" : "speed.result", {
      score: state.speed.score,
      total: state.speed.total,
    });

    const missedHost = $("#speed-missed");
    if (!state.speed.total) {
      missedHost.innerHTML = `<p class="fineprint">${t("speed.noAnswers")}</p>`;
    } else if (!state.speed.missed.length) {
      missedHost.innerHTML = `<p class="fineprint">${t("speed.clean")}</p>`;
    } else {
      missedHost.innerHTML = state.speed.missed
        .map(
          (item) => `<span class="missed-item">${
            item.frame ? `<img src="${thumbSrc(item.frame.src)}"${thumbFallback(item.frame.src)} alt="">` : ""
          }<span class="missed-text">${escapeHtml(item.name)}<small>${escapeHtml(item.meaning)}</small></span></span>`
        )
        .join("");
    }
  }

  /* ---------------- glossary ---------------- */

  /* Opens the glossary on one term and flashes it, so a word chip on a card
     is a way into the vocabulary rather than a dead end. */
  function gotoGlossary(term, options = {}) {
    const key = term.trim().toLowerCase();
    const slug = learnSlug(term);
    state.glossaryMode = "words";
    state.glossaryGroup = "all";
    state.glossarySearch = term;
    state.glossaryTerm = slug;
    mapFollowTerm = slug;
    const input = $("#glossary-search");
    if (input) input.value = term;
    renderGlossaryChips();
    renderGlossaryMode();
    syncClearButtons();
    setView("glossary", options);
    const card = document.querySelector('#glossary-grid .glossary-card[data-slug="' + slug + '"]') ||
      Array.from(document.querySelectorAll("#glossary-grid .glossary-card"))
        .find((el) => el.getAttribute("data-term") === key);
    if (!card) return;
    card.classList.add("is-target");
    card.scrollIntoView({ block: "center", behavior: "smooth" });
    setTimeout(() => card.classList.remove("is-target"), 2400);
  }

  /* The grammar behind the four examples: which words end a name, which open
     it, and what the particle and the numbers are doing. Counts are derived
     from the atlas, so the panel can never drift from the data. */
  /* What each grade is. The description is the federation's programme; the
     counts and the category chips are derived, so they cannot go stale. */
  function renderKyuGuide() {
    const host = $("#kyu-guide-body");
    if (!host) return;
    const cardFor = (grade) => {
      const pool = TECH.filter((tech) => tech.grade_id === grade.id).sort(
        (a, b) => (a.order || 0) - (b.order || 0)
      );
      const named = pool.filter((tech) => !isForm(tech));
      const forms = pool.filter((tech) => isForm(tech));
      const known = named.filter((tech) => isKnown(tech.id)).length;
      const formsKnown = forms.filter((tech) => isKnown(tech.id)).length;
      const pct = pool.length ? Math.round(((known + formsKnown) / pool.length) * 100) : 0;
      const countLabel = forms.length
        ? `${known} / ${named.length} · ${formsKnown} / ${forms.length} ${t("dan.form")}`
        : `${known} / ${named.length}`;
      const checklist = DATA.categories
        .map((cat) => ({ cat, items: pool.filter((tech) => tech.category === cat.id) }))
        .filter((group) => group.items.length)
        .map(({ cat, items }) => `
          <div class="kyu-group">
            <p class="kyu-group-label" style="--cat-color:${cat.color}">${escapeHtml(cat.name)}<b>${items.length}</b></p>
            <div class="kyu-items">${items
              .map((tech) => {
                const on = isKnown(tech.id);
                const pending = !(tech.frames && tech.frames.length);
                return `<div class="kyu-item ${on ? "is-known" : ""}">
                  <button type="button" class="kyu-tick" data-exam-tick="${tech.id}" aria-pressed="${on}" aria-label="${escapeHtml(tech.japanese + " — " + t("modal.markKnown"))}">✓</button>
                  <button type="button" class="kyu-name" data-open-card="${tech.id}">${escapeHtml(tech.japanese)}</button>
                  ${isForm(tech) ? `<span class="kyu-form">${escapeHtml(t("dan.form"))}</span>` : ""}
                  ${pending ? `<span class="kyu-pending" title="${escapeHtml(t("kyu.pending"))}">◦</span>` : ""}
                </div>`;
              })
              .join("")}</div>
          </div>`)
        .join("");
      const requirements = (grade.requirements || [])
        .map((requirement) => {
          const kindLabel =
            requirement.kind === "practice"
              ? t("dan.requirement.practice")
              : requirement.kind === "forms"
                ? t("dan.requirement.forms")
                : requirement.kind === "families"
                  ? t("dan.requirement.families")
                  : t("dan.requirement.techniques");
          const items = (requirement.items || [])
            .map((item) => (typeof item === "string" ? item : pick(item, "label") || item.es || item.en || ""))
            .filter(Boolean);
          const links = (requirement.techIds || [])
            .map((id) => TECH_BY_ID[id])
            .filter(Boolean)
            .map((tech) => `<button type="button" class="kyu-req-link" data-open-card="${tech.id}">${escapeHtml(tech.japanese)}</button>`)
            .join("");
          return `<div class="kyu-req">
            <span class="kyu-req-name">${escapeHtml(pick(requirement, "label") || requirement.id)}</span>
            <span class="kyu-req-kind">${escapeHtml(kindLabel)}</span>
            ${items.length ? `<span class="kyu-req-items">${escapeHtml(items.join(" · "))}</span>` : ""}
            ${requirement.choice === "one-of" ? `<span class="kyu-req-choice">${escapeHtml(t("dan.choice"))}</span>` : ""}
            ${requirement.minutes ? `<span class="kyu-req-choice">${escapeHtml(t("dan.twentyMinutes", { n: requirement.minutes }))}</span>` : ""}
            ${links ? `<span class="kyu-req-links">${links}</span>` : ""}
          </div>`;
        })
        .join("");
      const shape =
        named.length || forms.length
          ? t("dan.gradeShape", { names: named.length, forms: forms.length })
          : t("dan.requirementsOnly");
      return `
        <article class="kyu-card ${grade.kind === "dan" ? "is-dan" : ""}" data-kyu="${grade.id}" style="--belt-color:${grade.color}">
          <div class="kyu-card-top">
            <span class="kyu-dot"></span>
            <h4>${escapeHtml(t("grade." + grade.id))}</h4>
            ${stripesHTML(grade)}
            <span class="kyu-count" data-kyu-count>${escapeHtml(countLabel)}</span>
          </div>
          <p class="kyu-desc">${escapeHtml(t("kyu." + grade.id))}</p>
          <p class="kyu-note">${escapeHtml(shape)}</p>
          ${grade.kind === "dan" && grade.cumulative ? `<p class="kyu-note">${escapeHtml(t("dan.cumulative"))}</p>` : ""}
          <div class="kyu-bar"><i data-kyu-bar style="width:${pct}%"></i></div>
          ${requirements ? `<div class="kyu-reqs"><p class="kyu-reqs-title">${escapeHtml(t("dan.requirements"))}</p>${requirements}</div>` : ""}
          <div class="kyu-checklist">${checklist}</div>
        </article>`;
    };
    const groups = [
      { kind: "kyu", label: t("grade.kyuGroup") },
      { kind: "dan", label: t("grade.danGroup") }
    ];
    host.innerHTML = groups
      .map((group) => {
        const grades = GRADES.filter((grade) => (grade.kind || "kyu") === group.kind);
        if (!grades.length) return "";
        return `<p class="kyu-section-label">${escapeHtml(group.label)}</p>${grades.map(cardFor).join("")}`;
      })
      .join("");
  }

  /* A tick updates only the counters, so the list never jumps under the thumb. */
  function refreshExamCounts() {
    $$("#kyu-guide-body .kyu-card").forEach((card) => {
      const id = card.getAttribute("data-kyu");
      const pool = TECH.filter((tech) => tech.grade_id === id);
      const named = pool.filter((tech) => !isForm(tech));
      const forms = pool.filter((tech) => isForm(tech));
      const known = named.filter((tech) => isKnown(tech.id)).length;
      const formsKnown = forms.filter((tech) => isKnown(tech.id)).length;
      const pct = pool.length ? Math.round(((known + formsKnown) / pool.length) * 100) : 0;
      const count = $("[data-kyu-count]", card);
      if (count) {
        count.textContent = forms.length
          ? `${known} / ${named.length} · ${formsKnown} / ${forms.length} ${t("dan.form")}`
          : `${known} / ${named.length}`;
      }
      const bar = $("[data-kyu-bar]", card);
      if (bar) bar.style.width = `${pct}%`;
    });
  }

  function renderNameGrammar() {
    const host = $("#grammar-rules");
    if (!host) return;
    const endings = new Map();
    const openings = new Map();
    const bump = (map, key) => {
      const entry = map.get(key) || { n: 0 };
      entry.n += 1;
      map.set(key, entry);
    };
    TECH.forEach((tech) => {
      if (isForm(tech)) return;
      const parts = wordParts(tech);
      if (!parts.length) return;
      bump(endings, parts[parts.length - 1].word.toLowerCase());
      if (parts.length > 1) bump(openings, parts[0].word.toLowerCase());
    });

    const words = (map, limit) =>
      Array.from(map.entries())
        .sort((a, b) => b[1].n - a[1].n)
        .slice(0, limit)
        .map(([word, info]) => {
          const term = glossaryForWord(word);
          return `<button type="button" class="grammar-word" data-gloss="${escapeHtml(term ? term.term : word)}">
            <b>${escapeHtml(word)}</b>${
              term && term.reading ? `<span class="word-kanji">${escapeHtml(term.reading)}</span>` : ""
            }${kanaFor(word) ? `<span class="kana">${escapeHtml(kanaFor(word))}</span>` : ""}
            <span class="grammar-meaning">${escapeHtml(term ? pick(term, "meaning") : "")}</span>
            <span class="grammar-count" title="${escapeHtml(t("grammar.count", { n: info.n }))}">${info.n}</span>
          </button>`;
        })
        .join("");

    const rule = (title, copy, list) => `
      <div class="grammar-rule">
        <h4>${title}</h4>
        <p>${copy}</p>
        ${list ? `<div class="grammar-words">${list}</div>` : ""}
      </div>`;

    host.innerHTML = [
      `<p class="grammar-lead">${escapeHtml(t("grammar.lead"))}</p>`,
      rule(t("grammar.familyTitle"), t("grammar.familyCopy"), words(endings, 10)),
      rule(t("grammar.leadTitle"), t("grammar.leadCopy"), words(openings, 8)),
      rule(t("grammar.particleTitle"), t("grammar.particleCopy")),
      rule(t("grammar.numbersTitle"), t("grammar.numbersCopy")),
    ].join("");
  }

  function renderGlossaryChips() {
    const host = $("#glossary-chips");
    if (!host) return;
    const groups = [
      { id: "all", label: t("glossary.all") },
      { id: "basics", label: t("glossary.basics") },
      { id: "categories", label: t("glossary.categories") },
      { id: "name-parts", label: t("glossary.nameParts") },
    ];
    const counts = GLOSSARY.reduce((acc, item) => {
      acc[item.group] = (acc[item.group] || 0) + 1;
      return acc;
    }, {});
    host.innerHTML = groups
      .map(
        (group) =>
          `<button class="chip ${state.glossaryGroup === group.id ? "active" : ""}" data-group="${group.id}">${group.label} <span class="chip-count">${
            group.id === "all" ? GLOSSARY.length : counts[group.id] || 0
          }</span></button>`
      )
      .join("");
  }

  /* Two jobs in one view, so they get two modes: looking a word up, and
     reading about how the names and the belts work. */
  function ensureGlossaryGuide() {
    if (glossaryGuideReady) return;
    renderNameGrammar();
    renderKyuGuide();
    glossaryGuideReady = true;
  }

  /* ---------------- glossary map ----------------
     A walkable reference: one node in the middle (a name or a word), its
     neighbours around it, a history trail and one search box. The data comes
     from the learning pack's grammar (parts, senses, slots), so it cannot
     disagree with the cards or the lessons. */

  function mapCore() {
    return window.ATLAS_LEARN_CORE || null;
  }

  function mapPack() {
    const core = mapCore();
    return core && core.PACK ? core.PACK : null;
  }

  function mapStore() {
    return window.ATLAS_LEARN && typeof window.ATLAS_LEARN.getStore === "function"
      ? window.ATLAS_LEARN.getStore()
      : null;
  }

  function mapNodeValid(node) {
    const pack = mapPack();
    const core = mapCore();
    if (!node || !pack || !core) return false;
    if (node.kind === "name") {
      const tech = pack.techById[node.id];
      return Boolean(tech && tech.kind !== "form" && tech.parts.length);
    }
    if (node.kind === "word") return Boolean(core.mapWordInfo(pack, node.id));
    return false;
  }

  function mapDefaultNode() {
    const pack = mapPack();
    if (!pack) return null;
    const pool = pack.techniques.filter((tech) => tech.kind !== "form" && tech.parts.length >= 2);
    if (state.grade !== "all") {
      const inBelt = pool.filter((tech) => tech.gradeId === state.grade);
      if (!inBelt.length) return null;
      const rich = inBelt.find((tech) => tech.parts.length >= 3) || inBelt[0];
      return { kind: "name", id: rich.id };
    }
    const preferred = pack.techById["nage.o-soto-otoshi"];
    if (preferred && preferred.kind !== "form" && preferred.parts.length) {
      return { kind: "name", id: preferred.id };
    }
    return pool.length ? { kind: "name", id: pool[0].id } : null;
  }

  function mapScopeActive() {
    return state.grade !== "all";
  }

  function mapTermCount(pack, termId, grade) {
    let count = 0;
    (pack.techniques || []).forEach((tech) => {
      if (tech.kind === "form" || !tech.parts.length) return;
      if (grade && grade !== "all" && tech.gradeId !== grade) return;
      if (tech.parts.some((part) => part.termId === termId)) count += 1;
    });
    return count;
  }

  function resetMapTrail(center) {
    const node = center && mapNodeValid(center) ? center : mapDefaultNode();
    mapTrail = node ? [{ kind: node.kind, id: node.id }] : [];
    mapPos = mapTrail.length - 1;
    mapQuery = "";
    mapResults = [];
  }

  function mapNodeLabel(node) {
    const pack = mapPack();
    const core = mapCore();
    if (!pack || !core || !node) return "";
    if (node.kind === "name") {
      const tech = pack.techById[node.id];
      return tech ? tech.name : node.id;
    }
    const info = core.mapWordInfo(pack, node.id);
    return info ? info.label : node.id;
  }

  function mapGo(node) {
    if (!mapNodeValid(node)) return;
    const current = mapTrail[mapPos];
    if (current && current.kind === node.kind && current.id === node.id) return;
    mapTrail = mapTrail.slice(0, mapPos + 1);
    mapTrail.push({ kind: node.kind, id: node.id });
    mapPos = mapTrail.length - 1;
    mapQuery = "";
    mapResults = [];
    mapFollowTerm = "";
    mapDirectoryOpen = false;
    if (node.kind === "word") state.glossaryTerm = node.id;
    renderMapPanel();
    const title = $(".map-center-title", $("#glossary-map"));
    if (title) title.focus({ preventScroll: true });
  }

  function mapBack() {
    if (mapPos <= 0) return;
    mapPos -= 1;
    mapQuery = "";
    renderMapPanel();
  }

  function mapForward() {
    if (mapPos >= mapTrail.length - 1) return;
    mapPos += 1;
    mapQuery = "";
    renderMapPanel();
  }

  function mapGradeShort(gradeId) {
    if (!gradeId) return "";
    const key = "grade." + gradeId;
    const label = t(key);
    return (label !== key ? label : gradeId).split(" · ")[0];
  }

  function mapSenseDot(senseId) {
    const store = mapStore();
    const mastery = store && store.termMastery ? store.termMastery[senseId] : null;
    let stateName = "unseen";
    if (mastery && Math.max(mastery.recognize || 0, mastery.produce || 0, mastery.hear || 0) >= 2) {
      stateName = "solid";
    } else if (store && ((store.items && store.items["term:" + senseId]) || mastery)) {
      stateName = "learning";
    }
    const label = t(
      stateName === "solid"
        ? "glossary.mapKnown"
        : stateName === "learning"
          ? "glossary.mapLearning"
          : "glossary.mapUnseen"
    );
    return (
      '<span class="map-dot is-' + stateName + '" role="img" aria-label="' + escapeHtml(label) + '" title="' + escapeHtml(label) + '"></span>'
    );
  }

  function mapWordGroups(pack, model) {
    const scoped = mapScopeActive();
    const visible = [];
    const other = [];
    (model.senses || []).forEach((sense) => {
      const inBelt = [];
      const outside = [];
      (sense.techIds || []).forEach((id) => {
        const tech = pack.techById[id];
        if (!tech) return;
        if (!scoped || tech.gradeId === state.grade) inBelt.push(id);
        else outside.push(id);
      });
      if (inBelt.length) visible.push({ sense: sense, techIds: inBelt });
      if (outside.length) other.push({ sense: sense, techIds: outside });
    });
    const visibleSet = new Set();
    visible.forEach((group) => group.techIds.forEach((id) => visibleSet.add(id)));
    const otherSet = new Set();
    other.forEach((group) => group.techIds.forEach((id) => otherSet.add(id)));
    return {
      visible: visible,
      other: other,
      count: visibleSet.size,
      otherCount: otherSet.size
    };
  }

  function mapCenterName(model) {
    const translation = localized(model.translation);
    const cue = localized(model.cue);
    const categoryText = [model.categoryName, localized(model.categoryLabel)]
      .filter(Boolean)
      .join(" · ");
    const meta = [
      categoryText,
      t("glossary.mapPartsCount", { n: model.parts.length }),
      mapGradeShort(model.gradeId)
    ]
      .filter(Boolean)
      .join(" · ");
    return (
      '<article class="map-center map-center-name">' +
      '<p class="map-kicker">' + escapeHtml(t("glossary.mapKickerName")) + "</p>" +
      '<h3 class="map-center-title" tabindex="-1">' + escapeHtml(model.name) + "</h3>" +
      (translation ? '<p class="map-center-sub">' + escapeHtml(translation) + "</p>" : "") +
      (cue ? '<p class="map-center-def">' + escapeHtml(cue) + "</p>" : "") +
      (meta ? '<p class="map-center-meta">' + escapeHtml(meta) + "</p>" : "") +
      '<div class="map-center-actions">' +
      '<button type="button" class="ghost map-center-action" data-open-card="' + escapeHtml(model.id) + '">' + escapeHtml(t("glossary.mapOpenCard")) + "</button>" +
      "</div></article>"
    );
  }

  function mapCenterWord(model, visibleCount) {
    const meaning = localized(model.meaning);
    const script = model.script
      ? '<p class="map-center-script">' + escapeHtml(model.script) + (model.kana ? " · " + escapeHtml(model.kana) : "") + "</p>"
      : "";
    const definition = model.definition
      ? '<p class="map-center-def">' + escapeHtml(localized(model.definition)) + "</p>"
      : "";
    const noteText = localized(model.note);
    const note =
      noteText && noteText !== localized(model.definition)
        ? '<p class="map-center-note">' + escapeHtml(noteText) + "</p>"
        : "";
    const senses =
      model.senses.length > 1
        ? '<ul class="map-senses">' +
          model.senses
            .map(
              (sense) =>
                "<li><b>" + escapeHtml(sense.word) + "</b> " + escapeHtml(localized(sense.meaning)) +
                "</li>"
            )
            .join("") +
          "</ul>"
        : "";
    const count = typeof visibleCount === "number" ? visibleCount : model.techIds.length;
    const countLabel = mapScopeActive()
      ? t("glossary.mapNamesInBelt", { n: count, grade: mapGradeShort(state.grade) })
      : t("glossary.mapNamesCount", { n: count });
    const meta = [
      countLabel,
      model.senses.length > 1 ? t("glossary.mapSenses", { n: model.senses.length }) : ""
    ]
      .filter(Boolean)
      .join(" · ");
    return (
      '<article class="map-center map-center-word">' +
      '<p class="map-kicker">' + escapeHtml(t("glossary.mapKickerWord")) + "</p>" +
      '<h3 class="map-center-title" tabindex="-1">' + escapeHtml(model.label) + "</h3>" +
      script +
      (meaning ? '<p class="map-center-sub">' + escapeHtml(meaning) + "</p>" : "") +
      senses +
      definition +
      note +
      (meta ? '<p class="map-center-meta">' + escapeHtml(meta) + "</p>" : "") +
      '<div class="map-center-actions">' +
      '<button type="button" class="ghost map-center-action" data-gloss="' + escapeHtml(model.gloss) + '">' + escapeHtml(t("glossary.mapOpenGlossary")) + "</button>" +
      "</div></article>"
    );
  }

  function mapWordBranches(pack, model) {
    const scoped = mapScopeActive();
    const chips = model.parts
      .map((part) => {
        const role = t("slot." + (part.slot || "other"));
        const total = part.sharedCount;
        const inBelt = scoped ? mapTermCount(pack, part.termId, state.grade) : total;
        const shown = scoped && inBelt > 0 ? inBelt : total;
        const count =
          shown > 1
            ? t("glossary.mapUsedIn", { n: shown })
            : t("glossary.mapUsedHere");
        const otherCount = scoped && inBelt > 0 ? Math.max(0, total - inBelt) : 0;
        return (
          '<button type="button" class="map-node map-node-word" data-map-word="' + escapeHtml(part.termId) + '">' +
          mapSenseDot(part.senseId) +
          '<span class="map-node-body"><b>' + escapeHtml(part.word) + "</b>" +
          "<i>" + escapeHtml(localized(part.meaning)) + "</i>" +
          "<small>" + escapeHtml(role) + " · " + escapeHtml(count) + "</small>" +
          (otherCount > 0
            ? '<small class="map-other-hint">' + escapeHtml(t("glossary.mapAlsoOther", { n: otherCount })) + "</small>"
            : "") +
          (part.homonym
            ? '<small class="map-homonym">' + escapeHtml(t("glossary.mapSenses", { n: part.senses.length })) + "</small>"
            : "") +
          "</span></button>"
        );
      })
      .join('<span class="map-plus" aria-hidden="true">+</span>');
    return (
      '<section class="map-branches map-branches-words">' +
      '<h4 class="map-branches-title">' + escapeHtml(t("glossary.mapBranchesWords")) + "</h4>" +
      '<div class="map-branch-list">' + chips + "</div></section>"
    );
  }

  function mapNameRow(pack, tech, sharedTermId, fromNameId) {
    const shared = tech.parts
      .map((part) => {
        const isShared = part.termId === sharedTermId;
        return (
          '<span class="map-part' + (isShared ? " is-shared" : "") + '">' +
          mapSenseDot(part.senseId) +
          escapeHtml(part.word) +
          "</span>"
        );
      })
      .join('<span class="map-part-sep" aria-hidden="true">+</span>');
    let pair = "";
    if (fromNameId && fromNameId !== tech.id) {
      const previous = pack.techById[fromNameId];
      if (
        previous &&
        previous.kind !== "form" &&
        previous.parts.length === tech.parts.length &&
        previous.parts.length >= 2
      ) {
        let diffs = 0;
        let diffIndex = -1;
        for (let i = 0; i < tech.parts.length; i += 1) {
          if (!previous.parts[i] || previous.parts[i].termId !== tech.parts[i].termId) {
            diffs += 1;
            diffIndex = i;
          }
        }
        if (diffs === 1 && diffIndex >= 0) {
          const a = previous.parts[diffIndex];
          const b = tech.parts[diffIndex];
          pair =
            '<span class="map-pair">' +
            escapeHtml(
              t("glossary.mapPair", {
                a: a.word,
                aMeaning: localized(a.meaning),
                b: b.word,
                bMeaning: localized(b.meaning)
              })
            ) +
            "</span>";
        }
      }
    }
    const translation = localized(tech.translation);
    return (
      '<button type="button" class="map-node map-node-name" data-map-name="' + escapeHtml(tech.id) + '">' +
      '<span class="map-node-body"><b>' + escapeHtml(tech.name) + "</b>" +
      (translation ? "<i>" + escapeHtml(translation) + "</i>" : "") +
      '<span class="map-composition">' + shared + "</span>" + pair + "</span>" +
      (tech.gradeId
        ? '<span class="map-node-meta"><span class="map-grade">' + escapeHtml(mapGradeShort(tech.gradeId)) + "</span></span>"
        : "") +
      "</button>"
    );
  }

  function mapNameList(pack, techIds, sharedTermId, fromNameId) {
    const scoped = state.grade !== "all" ? state.grade : null;
    const techs = techIds.map((id) => pack.techById[id]).filter(Boolean);
    const ordered = techs.slice().sort((a, b) => {
      if (scoped) {
        const sa = a.gradeId === scoped ? 0 : 1;
        const sb = b.gradeId === scoped ? 0 : 1;
        if (sa !== sb) return sa - sb;
      }
      return 0;
    });
    return (
      '<div class="map-name-list">' +
      ordered.map((tech) => mapNameRow(pack, tech, sharedTermId, fromNameId)).join("") +
      "</div>"
    );
  }

  function mapWordBranchesNames(pack, model, fromNameId) {
    const groups = mapWordGroups(pack, model);
    const multipleSenses = model.senses.length > 1;
    const renderGroups = (list) =>
      list
        .map((group) => {
          const listHtml = mapNameList(pack, group.techIds, model.termId, fromNameId);
          if (!multipleSenses) return listHtml;
          return (
            '<section class="map-sense">' +
            '<h5 class="map-sense-title"><b>' + escapeHtml(group.sense.word) + "</b> " +
            escapeHtml(localized(group.sense.meaning)) +
            '<span class="map-sense-count">' +
            escapeHtml(t("glossary.mapNamesCount", { n: group.techIds.length })) +
            "</span></h5>" +
            listHtml +
            "</section>"
          );
        })
        .join("");
    let visible = groups.visible.length
      ? renderGroups(groups.visible)
      : mapScopeActive()
        ? '<p class="map-empty map-empty-scope">' + escapeHtml(t("glossary.mapNoNamesInBelt")) + "</p>"
        : "";
    if (groups.other.length) {
      visible +=
        '<details class="map-more">' +
        "<summary>" + escapeHtml(t("glossary.mapMoreBelts", { n: groups.otherCount })) + "</summary>" +
        '<div class="map-more-body">' + renderGroups(groups.other) + "</div>" +
        "</details>";
    }
    return visible;
  }

  function mapToolbarHtml() {
    const canBack = mapPos > 0;
    const canForward = mapPos < mapTrail.length - 1;
    const crumbs = mapTrail
      .slice(0, mapPos + 1)
      .map((entry, index) => {
        const current = index === mapPos;
        return (
          '<span class="map-crumb-item">' +
          '<span class="map-crumb-sep" aria-hidden="true">›</span>' +
          '<button type="button" class="map-crumb' + (current ? " is-current" : "") + '" data-map-crumb="' + index + '"' +
          (current ? ' aria-current="page"' : "") + ">" +
          escapeHtml(mapNodeLabel(entry)) +
          "</button></span>"
        );
      })
      .join("");
    const homeCrumb =
      '<span class="map-crumb-item"><button type="button" class="map-crumb map-crumb-home" data-map-home>' +
      escapeHtml(t("glossary.map")) +
      "</button></span>";
    return (
      '<div class="map-toolbar">' +
      '<div class="map-toolbar-row">' +
      '<div class="map-nav">' +
      '<button type="button" class="map-icon-btn" data-map-back aria-label="' + escapeHtml(t("glossary.mapBack")) + '" title="' + escapeHtml(t("glossary.mapBack")) + '"' + (canBack ? "" : " disabled") + ">←</button>" +
      '<button type="button" class="map-icon-btn" data-map-forward aria-label="' + escapeHtml(t("glossary.mapForward")) + '" title="' + escapeHtml(t("glossary.mapForward")) + '"' + (canForward ? "" : " disabled") + ">→</button></div>" +
      '<div class="map-search"><span class="search-icon" aria-hidden="true">⌕</span>' +
      '<input id="map-search-input" type="search" autocomplete="off" placeholder="' + escapeHtml(t("glossary.mapSearchPlaceholder")) + '" aria-label="' + escapeHtml(t("glossary.mapSearchLabel")) + '" value="' + escapeHtml(mapQuery) + '"></div>' +
      '<button type="button" class="ghost map-explore-btn' + (mapDirectoryOpen ? " is-active" : "") + '" data-map-explore aria-expanded="' + mapDirectoryOpen + '">' + escapeHtml(t("glossary.mapExplore")) + "</button>" +
      '<button type="button" class="ghost map-print-btn" data-map-print>' + escapeHtml(t("glossary.mapPrint")) + "</button></div>" +
      '<nav class="map-trail" aria-label="' + escapeHtml(t("glossary.mapTrailAria")) + '">' +
      homeCrumb +
      crumbs +
      "</nav>" +
      '<p class="map-hint">' + escapeHtml(t("glossary.mapTapHint")) + "</p></div>"
    );
  }

  function mapReadableFilter(tech, query) {
    if (!query) return true;
    const hay = [
      tech.name,
      localizedAll(tech.translation),
      ...(tech.parts || []).map((part) => part.word + " " + localizedAll(part.meaning))
    ]
      .join(" ");
    return foldText(hay).indexOf(query) >= 0;
  }

  function localizedAll(value) {
    if (!value) return "";
    if (typeof value === "string") return value;
    return [value.en, value.es].filter(Boolean).join(" ");
  }

  function mapWordDirectory(pack) {
    const core = mapCore();
    if (!core) return [];
    if (mapWordDirectoryCache) return mapWordDirectoryCache;
    const seen = new Set();
    const entries = [];
    (pack.techniques || []).forEach((tech) => {
      if (tech.kind === "form" || !tech.parts.length) return;
      tech.parts.forEach((part) => {
        if (seen.has(part.termId)) return;
        seen.add(part.termId);
        const info = core.mapWordInfo(pack, part.termId);
        if (!info) return;
        entries.push({
          termId: part.termId,
          label: info.label,
          gloss: info.gloss,
          meaning: info.meaning,
          definition: info.definition,
          slot: (pack.slots || {})[part.termId] || "other"
        });
      });
    });
    mapWordDirectoryCache = entries;
    return entries;
  }

  function mapDirectoryItems(pack, query, belt, category, slot) {
    const q = foldText(query || "").trim();
    if (mapDirectoryKind === "word") {
      return mapWordDirectory(pack)
        .filter((entry) => slot === "all" || entry.slot === slot)
        .filter((entry) => belt === "all" || mapTermCount(pack, entry.termId, belt) > 0)
        .filter((entry) => {
          if (!q) return true;
          const hay = [
            entry.label,
            entry.gloss,
            localizedAll(entry.meaning),
            localizedAll(entry.definition),
            entry.termId
          ].join(" ");
          return foldText(hay).indexOf(q) >= 0;
        })
        .map((entry) => ({
          termId: entry.termId,
          label: entry.label,
          meaning: entry.meaning,
          slot: entry.slot,
          count: mapTermCount(pack, entry.termId, belt === "all" ? null : belt)
        }))
        .sort((a, b) => b.count - a.count || String(a.label).localeCompare(String(b.label)));
    }
    return (pack.techniques || [])
      .filter((tech) => tech.kind !== "form" && tech.parts.length)
      .filter((tech) => belt === "all" || tech.gradeId === belt)
      .filter((tech) => category === "all" || tech.categoryId === category)
      .filter((tech) => mapReadableFilter(tech, q))
      .map((tech) => ({
        id: tech.id,
        name: tech.name,
        translation: tech.translation,
        gradeId: tech.gradeId,
        categoryName: CATS[tech.categoryId] ? CATS[tech.categoryId].name : ""
      }));
  }

  function renderMapDirectory() {
    const host = $("#map-directory");
    if (!host) return;
    if (!mapDirectoryOpen) {
      host.hidden = true;
      host.innerHTML = "";
      return;
    }
    const pack = mapPack();
    const core = mapCore();
    if (!pack || !core) {
      host.hidden = true;
      host.innerHTML = "";
      return;
    }
    const belt =
      mapDirectoryBelt || (state.grade === "all" ? "all" : state.grade);
    const isNames = mapDirectoryKind === "name";
    const items = mapDirectoryItems(
      pack,
      mapQuery,
      belt,
      mapDirectoryCategory,
      mapDirectorySlot
    );
    const gradeOptions = GRADES.slice()
      .sort((a, b) => (a.order || 0) - (b.order || 0))
      .map(
        (grade) =>
          '<option value="' +
          escapeHtml(grade.id) +
          '"' +
          (belt === grade.id ? " selected" : "") +
          ">" +
          escapeHtml(t("grade." + grade.id)) +
          "</option>"
      )
      .join("");
    const filterSelect = isNames
      ? '<select id="map-dir-category" aria-label="' +
        escapeHtml(t("glossary.mapFilterCategoryAria")) +
        '"><option value="all"' +
        (mapDirectoryCategory === "all" ? " selected" : "") +
        ">" +
        escapeHtml(t("glossary.mapFilterCategory")) +
        "</option>" +
        DATA.categories
          .map(
            (category) =>
              '<option value="' +
              escapeHtml(category.id) +
              '"' +
              (mapDirectoryCategory === category.id ? " selected" : "") +
              ">" +
              escapeHtml(category.name) +
              "</option>"
          )
          .join("") +
        "</select>"
      : '<select id="map-dir-slot" aria-label="' +
        escapeHtml(t("glossary.mapFilterSlotAria")) +
        '"><option value="all"' +
        (mapDirectorySlot === "all" ? " selected" : "") +
        ">" +
        escapeHtml(t("glossary.mapFilterSlot")) +
        "</option>" +
        ["size", "direction", "body", "action", "class", "other"]
          .map(
            (slot) =>
              '<option value="' +
              escapeHtml(slot) +
              '"' +
              (mapDirectorySlot === slot ? " selected" : "") +
              ">" +
              escapeHtml(t("slot." + slot)) +
              "</option>"
          )
          .join("") +
        "</select>";
    const rows = items.length
      ? items
          .map((item) => {
            if (isNames) {
              return (
                '<button type="button" class="map-directory-item" data-map-name="' +
                escapeHtml(item.id) +
                '"><b>' +
                escapeHtml(item.name) +
                "</b><i>" +
                escapeHtml(localized(item.translation)) +
                "</i>" +
                '<span class="map-dir-meta">' +
                escapeHtml(
                  [mapGradeShort(item.gradeId), item.categoryName].filter(Boolean).join(" · ")
                ) +
                "</span></button>"
              );
            }
            const countLabel =
              item.count > 1
                ? t("glossary.mapUsedIn", { n: item.count })
                : t("glossary.mapUsedHere");
            return (
              '<button type="button" class="map-directory-item" data-map-word="' +
              escapeHtml(item.termId) +
              '"><b>' +
              escapeHtml(item.label) +
              "</b><i>" +
              escapeHtml(localized(item.meaning)) +
              "</i>" +
              '<span class="map-dir-meta">' +
              escapeHtml(t("slot." + item.slot) + " · " + countLabel) +
              "</span></button>"
            );
          })
          .join("")
      : '<p class="map-directory-empty">' +
        escapeHtml(t("glossary.mapDirectoryEmpty")) +
        "</p>";
    const countLabel = t(
      items.length === 1 ? "glossary.mapResultsOne" : "glossary.mapResults",
      { n: items.length }
    );
    host.hidden = false;
    host.innerHTML =
      '<div class="map-directory-head">' +
      '<div class="segmented map-directory-tabs" role="group" aria-label="' +
      escapeHtml(t("glossary.mapKindsAria")) +
      '">' +
      '<button type="button" data-map-dir-kind="name" class="' +
      (isNames ? "active" : "") +
      '" aria-pressed="' +
      isNames +
      '">' +
      escapeHtml(t("glossary.mapKindName")) +
      "</button>" +
      '<button type="button" data-map-dir-kind="word" class="' +
      (!isNames ? "active" : "") +
      '" aria-pressed="' +
      !isNames +
      '">' +
      escapeHtml(t("glossary.mapKindWord")) +
      "</button></div>" +
      '<div class="map-directory-filters">' +
      '<select id="map-dir-belt" aria-label="' +
      escapeHtml(t("glossary.mapFilterBeltAria")) +
      '"><option value="all"' +
      (belt === "all" ? " selected" : "") +
      ">" +
      escapeHtml(t("grade.all")) +
      "</option>" +
      gradeOptions +
      "</select>" +
      filterSelect +
      "</div>" +
      '<span class="map-directory-count">' +
      escapeHtml(countLabel) +
      "</span></div>" +
      '<div class="map-directory-list" id="map-directory-list">' +
      rows +
      "</div>";
  }

  function toggleMapDirectory(force) {
    mapDirectoryOpen = typeof force === "boolean" ? force : !mapDirectoryOpen;
    const btn = $("[data-map-explore]");
    if (btn) {
      btn.classList.toggle("is-active", mapDirectoryOpen);
      btn.setAttribute("aria-expanded", String(mapDirectoryOpen));
    }
    const dir = $("#map-directory");
    const results = $("#map-results");
    if (mapDirectoryOpen) {
      if (results) {
        results.hidden = true;
        results.innerHTML = "";
      }
      if (dir) dir.hidden = false;
      renderMapDirectory();
    } else {
      if (dir) {
        dir.hidden = true;
        dir.innerHTML = "";
      }
      renderMapResults();
    }
  }

  function renderMapResults() {
    const host = $("#map-results");
    if (!host) return;
    if (mapDirectoryOpen) {
      host.hidden = true;
      host.innerHTML = "";
      mapResults = [];
      return;
    }
    const query = mapQuery.trim();
    if (!query) {
      host.hidden = true;
      host.innerHTML = "";
      mapResults = [];
      return;
    }
    const pack = mapPack();
    const core = mapCore();
    mapResults = pack && core ? core.mapSearch(pack, query, state.lang, state.grade) : [];
    host.hidden = false;
    if (!mapResults.length) {
      host.innerHTML = '<p class="map-empty">' + escapeHtml(t("glossary.mapNoResults")) + "</p>";
      return;
    }
    host.innerHTML =
      '<ul class="map-result-list">' +
      mapResults
        .map(
          (result, index) =>
            '<li><button type="button" class="map-result" data-map-result="' + index + '">' +
            '<span class="map-result-kind">' +
            escapeHtml(t(result.kind === "name" ? "glossary.mapKindName" : "glossary.mapKindWord")) +
            "</span><b>" + escapeHtml(result.label) + "</b>" +
            '<span class="map-result-sub">' + escapeHtml(localized(result.sub)) + "</span></button></li>"
        )
        .join("") +
      "</ul>";
  }

  function mapHash() {
    const node = mapTrail[mapPos];
    return node ? "#map/" + node.kind + "/" + encodeURIComponent(node.id) : "#map";
  }

  function syncMapUrl() {
    if (state.view !== "glossary" || state.glossaryMode !== "map") return;
    const url = PATH_ROUTING
      ? BASE + "glossary" + (location.search || "") + mapHash()
      : location.pathname + location.search + mapHash();
    try {
      if (location.href !== url) history.replaceState(null, "", url);
    } catch (_) {
      /* file:// or restricted history: the map still works without the URL */
    }
  }

  function clearMapHash() {
    if (!/^#map(?:\/|$)/.test(location.hash)) return;
    const url = PATH_ROUTING
      ? BASE + "glossary" + (location.search || "")
      : location.pathname + location.search + "#glossary";
    try {
      history.replaceState(null, "", url);
    } catch (_) {
      /* no history: leave the hash alone */
    }
  }

  function renderMapPanel() {
    const host = $("#glossary-map");
    if (!host) return;
    const pack = mapPack();
    const core = mapCore();
    if (!pack || !core) {
      host.innerHTML = "";
      return;
    }
    if (!mapTrail.length || mapPos < 0 || !mapNodeValid(mapTrail[mapPos])) resetMapTrail();
    const node = mapTrail[mapPos];
    if (!node) {
      host.innerHTML = '<p class="map-empty map-empty-scope">' + escapeHtml(t("glossary.mapEmptyBelt")) + "</p>";
      return;
    }
    let body;
    if (node.kind === "name") {
      const model = core.mapNameInfo(pack, node.id);
      if (!model) {
        resetMapTrail();
        return renderMapPanel();
      }
      body =
        '<div class="map-view">' +
        mapCenterName(model) +
        mapWordBranches(pack, model) +
        "</div>";
    } else {
      const model = core.mapWordInfo(pack, node.id);
      if (!model) {
        resetMapTrail();
        return renderMapPanel();
      }
      const groups = mapWordGroups(pack, model);
      const fromNameId =
        mapPos > 0 && mapTrail[mapPos - 1] && mapTrail[mapPos - 1].kind === "name"
          ? mapTrail[mapPos - 1].id
          : null;
      body =
        '<div class="map-view">' +
        mapCenterWord(model, groups.count) +
        '<section class="map-branches map-branches-names">' +
        '<h4 class="map-branches-title">' + escapeHtml(t("glossary.mapBranchesNames")) + "</h4>" +
        mapWordBranchesNames(pack, model, fromNameId) +
        "</section></div>";
    }
    const trailText = mapTrail.slice(0, mapPos + 1).map(mapNodeLabel).join(" › ");
    host.innerHTML =
      '<div class="map-print-head">' +
      '<p class="map-print-eyebrow">' + escapeHtml(t("glossary.mapTitle")) + "</p>" +
      '<p class="map-print-trail">' + escapeHtml(trailText) + "</p></div>" +
      mapToolbarHtml() +
      '<div class="map-results" id="map-results" hidden></div>' +
      '<div class="map-directory" id="map-directory" hidden></div>' +
      body;
    renderMapResults();
    renderMapDirectory();
    syncMapUrl();
  }

  /* Open the glossary on the map, optionally starting at one node. */
  function openMap(center) {
    if (state.modalId) closeModal({ writeUrl: false });
    state.glossaryMode = "map";
    writeRaw(STORAGE.glossaryMode, "map");
    mapFollowTerm = "";
    mapDirectoryOpen = false;
    if (center && mapNodeValid(center)) {
      mapTrail = [{ kind: center.kind, id: center.id }];
      mapPos = 0;
      mapQuery = "";
      mapResults = [];
      if (center.kind === "word") state.glossaryTerm = center.id;
    }
    if (state.view !== "glossary") setView("glossary", { push: true });
    else renderGlossaryMode();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function renderGlossaryMode() {
    const mode = state.glossaryMode;
    if (mode === "guide") ensureGlossaryGuide();
    const words = $("#glossary-words");
    const guideHost = $("#glossary-guide");
    const mapHost = $("#glossary-map");
    if (words) words.hidden = mode !== "words";
    if (guideHost) guideHost.hidden = mode !== "guide";
    if (mapHost) mapHost.hidden = mode !== "map";
    if (mode === "map") renderMapPanel();
    $$("#glossary-modes [data-gloss-mode]").forEach((button) => {
      const active = button.getAttribute("data-gloss-mode") === mode;
      button.classList.toggle("active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    const mapMode = mode === "map" && state.view === "glossary";
    document.body.classList.toggle("map-mode", mapMode);
  }

  function setGlossaryMode(mode) {
    if (mode !== "words" && mode !== "guide" && mode !== "map") return;
    const previous = state.glossaryMode;
    if (mode === "map" && previous !== "map") {
      mapDirectoryOpen = false;
      const pending =
        mapFollowTerm && mapNodeValid({ kind: "word", id: mapFollowTerm })
          ? mapFollowTerm
          : "";
      if (pending) {
        resetMapTrail({ kind: "word", id: pending });
        mapFollowTerm = "";
      }
    }
    if (mode === "words" && previous === "map") {
      const node = mapTrail[mapPos];
      if (node && node.kind === "word") {
        const item = GLOSSARY_BY_SLUG[node.id] || null;
        state.glossaryTerm = node.id;
        mapFollowTerm = node.id;
        if (item) {
          state.glossaryGroup = "all";
          state.glossarySearch = item.term;
          const input = $("#glossary-search");
          if (input) input.value = state.glossarySearch;
          syncClearButtons();
        }
        if (glossaryReady) {
          renderGlossaryChips();
          renderGlossary();
        }
      }
    }
    state.glossaryMode = mode;
    writeRaw(STORAGE.glossaryMode, mode);
    renderGlossaryMode();
    if (mode !== "map") clearMapHash();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (mode === "words") {
      const selected = state.glossaryTerm;
      if (selected) {
        requestAnimationFrame(() => {
          const card = document.querySelector('#glossary-grid .glossary-card[data-slug="' + selected + '"]');
          if (!card) return;
          card.scrollIntoView({ block: "center", behavior: "smooth" });
          card.classList.add("is-target");
          setTimeout(() => card.classList.remove("is-target"), 1800);
        });
      }
    }
  }

  function glossarySearchScore(item, query) {
    if (!query) return 0;
    const term = String(item.term || "").toLowerCase();
    const meaning = String(item.meaning || "").toLowerCase();
    const meaningEs = String(item.meaning_es || "").toLowerCase();
    if (term === query) return 100;
    if (term.startsWith(query)) return 90;
    if (term.split(/\s+/).some((word) => word.startsWith(query))) return 80;
    if (meaning === query || meaningEs === query) return 70;
    if (meaning.startsWith(query) || meaningEs.startsWith(query)) return 60;
    if (term.includes(query)) return 50;
    return 10;
  }

  function selectGlossaryTerm(slug) {
    if (!slug) return;
    state.glossaryTerm = slug;
    mapFollowTerm = slug;
    $$("#glossary-grid .glossary-card").forEach((card) => {
      const on = card.getAttribute("data-slug") === slug;
      card.classList.toggle("is-selected", on);
      if (on) card.setAttribute("aria-current", "true");
      else card.removeAttribute("aria-current");
    });
  }

  function renderGlossary() {
    const host = $("#glossary-grid");
    const empty = $("#glossary-empty");
    const query = state.glossarySearch.trim().toLowerCase();
    const items = GLOSSARY.filter((item) => {
      if (state.glossaryGroup !== "all" && item.group !== state.glossaryGroup) return false;
      if (!query) return true;
      const extra = LEARN_EXTRA[learnSlug(item.term)];
      const definition = extra ? localized(extra.definition) : "";
      return [item.term, item.reading, item.meaning, item.meaning_es, item.note, item.note_es, definition]
        .join(" ")
        .toLowerCase()
        .includes(query);
    });
    const ordered = query
      ? items
          .slice()
          .sort(
            (a, b) =>
              glossarySearchScore(b, query) - glossarySearchScore(a, query)
          )
      : items;
    host.innerHTML = ordered
      .map((item) => {
        const slug = learnSlug(item.term);
        const selected = state.glossaryTerm === slug;
        const ids = techniquesForTerm(item.term);
        const extra = LEARN_EXTRA[slug];
        const definition = extra ? localized(extra.definition) : "";
        const confuse =
          extra && extra.confusedWith && extra.confusedWith.length
            ? `<p class="glossary-confuse"><span>${escapeHtml(t("learn.confuseLabel"))}</span>${extra.confusedWith
                .map((id) => {
                  const other = GLOSSARY_BY_SLUG[id];
                  return other
                    ? `<button type="button" class="glossary-confuse-chip" data-gloss="${escapeHtml(other.term)}">${escapeHtml(other.term)}<i>${escapeHtml(pick(other, "meaning"))}</i></button>`
                    : "";
                })
                .join("")}</p>`
            : "";
        const uses = ids.length
          ? `<div class="glossary-uses">
              <p class="glossary-uses-label">${escapeHtml(t("glossary.uses", { n: ids.length }))}</p>
              <div class="glossary-uses-list">${ids
                .map((id) => {
                  const tech = TECH_BY_ID[id];
                  return tech
                    ? `<button type="button" class="glossary-use" data-open-card="${id}">${escapeHtml(tech.japanese)}</button>`
                    : "";
                })
                .join("")}</div>
            </div>`
          : "";
        return `
        <article class="glossary-card${selected ? " is-selected" : ""}" data-term="${escapeHtml(item.term.trim().toLowerCase())}" data-slug="${escapeHtml(slug)}"${selected ? ' aria-current="true"' : ""}>
          <div class="glossary-term">
            <h3>${item.term} ${speakButton(item.term)}</h3>
            <span class="glossary-tools">
              <span class="glossary-reading">${item.reading}${kanaFor(item.term) ? `<span class="kana">${escapeHtml(kanaFor(item.term))}</span>` : ""}</span>
              <button type="button" class="card-share" data-share-word="${escapeHtml(item.term)}" aria-label="${escapeHtml(t("modal.share"))}" title="${escapeHtml(t("modal.share"))}">${SHARE_ICON}</button>
            </span>
          </div>
          <p class="glossary-meaning">${escapeHtml(pick(item, "meaning"))}</p>
          ${definition ? `<p class="glossary-definition">${escapeHtml(definition)}</p>` : ""}
          <p class="glossary-note">${escapeHtml(pick(item, "note"))}</p>
          ${confuse}
          ${uses}
          <button type="button" class="glossary-forget glossary-map-link" data-map-term="${escapeHtml(learnSlug(item.term))}">${escapeHtml(t("glossary.mapOpenFrom"))}</button>
          ${
            window.ATLAS_LEARN && window.ATLAS_LEARN.hasTerm
              ? window.ATLAS_LEARN.hasTerm(item.term)
                ? `<button type="button" class="glossary-forget" data-learn-forget-term="${escapeHtml(item.term)}">${escapeHtml(t("learn.forget"))}</button>`
                : `<button type="button" class="glossary-forget" data-learn-know-term="${escapeHtml(item.term)}">${escapeHtml(t("learn.knowThis"))}</button>`
              : ""
          }
        </article>`;
      })
      .join("");
    empty.hidden = items.length > 0;
  }

  /* ---------------- events ---------------- */

  function bindEvents() {
    $$(".tab").forEach((tab) => {
      tab.addEventListener("click", () => setView(tab.getAttribute("data-view"), { push: true }));
    });

    // Browse (delegated, so the inline controls and the sheet stay in step)
    document.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-cat]");
      if (!chip) return;
      state.filterCategory = chip.getAttribute("data-cat");
      renderCategoryChips();
      renderBrowse();
    });

    document.addEventListener("input", (event) => {
      const el = event.target;
      if (el && el.matches && el.matches('input[type="search"]')) syncClearButtons();
    });

    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-clear]");
      if (!button) return;
      const input = document.getElementById(button.getAttribute("data-clear"));
      if (!input) return;
      input.value = "";
      input.dispatchEvent(new Event("input", { bubbles: true }));
      input.focus();
    });

    $("#search").addEventListener(
      "input",
      debounce((event) => {
        state.search = event.target.value;
        renderBrowse();
      }, 100)
    );

    $$("#only-unknown, #only-unknown-sheet").forEach((box) => {
      box.addEventListener("change", (event) => setOnlyUnknown(event.target.checked));
    });

    document.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-grade]");
      if (!chip) return;
      setGrade(chip.getAttribute("data-grade"));
      closeSheet();
    });

    // The exam checklist: tick a technique off its kyu, and every other view
    // that shows the same state updates with it.
    document.addEventListener("click", (event) => {
      const tick = event.target.closest("[data-exam-tick]");
      if (!tick) return;
      const id = tick.getAttribute("data-exam-tick");
      const next = !isKnown(id);
      setKnown(id, next);
      tick.setAttribute("aria-pressed", String(next));
      const item = tick.closest(".kyu-item");
      if (item) item.classList.toggle("is-known", next);
      refreshExamCounts();
      renderBrowse();
      renderLearn();
      renderFlash();
    });

    document.addEventListener("click", (event) => {
      const button = event.target.closest("[data-lang]");
      if (button) setLang(button.getAttribute("data-lang"));
    });

    // Phone sheets
    [["scope-btn", "sheet-belt"], ["belt-trigger", "sheet-belt"], ["filters-btn", "sheet-filters"], ["settings-btn", "sheet-settings"]]
      .forEach(([buttonId, sheetId]) => {
        const button = document.getElementById(buttonId);
        if (button) button.addEventListener("click", () => openSheet(sheetId, button));
      });

    /* The picker is a listbox: arrows walk the ladder, Home/End jump to its
       ends, Enter or Space chooses. A modal sheet keeps Tab inside itself. */
    $("#belt-list").addEventListener("keydown", onBeltListKeydown);
    $$(".sheet").forEach((sheet) => {
      sheet.addEventListener("keydown", (event) => {
        if (event.key !== "Tab") return;
        const panel = $(".sheet-panel", sheet);
        if (!panel) return;
        const items = $$(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])',
          panel
        ).filter((el) => !el.disabled && el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
      });
    });
    window.addEventListener("resize", positionBeltSheet);

    document.addEventListener("click", (event) => {
      if (event.target.closest("[data-sheet-close]")) closeSheet();
      if (event.target.closest("#clear-filters-sheet")) closeSheet();
    });

    $$("#theme-seg [data-theme-choice]").forEach((button) => {
      button.addEventListener("click", () => applyTheme(button.getAttribute("data-theme-choice"), true));
    });

    $("#flash-deck").addEventListener("click", (event) => {
      const button = event.target.closest("[data-deck]");
      if (button) setDeck(button.getAttribute("data-deck"));
    });

    // A word chip opens its glossary entry; a glossary entry opens the card.
    document.addEventListener(
      "click",
      (event) => {
        const gloss = event.target.closest("[data-gloss]");
        if (gloss) {
          event.stopPropagation();
          event.preventDefault();
          gotoGlossary(gloss.getAttribute("data-gloss"));
          return;
        }
        const opener = event.target.closest("[data-open-card]");
        if (opener) {
          event.stopPropagation();
          openModal(opener.getAttribute("data-open-card"));
        }
      },
      true
    );

    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        const gloss = event.target.closest ? event.target.closest("[data-gloss]") : null;
        if (!gloss) return;
        event.preventDefault();
        event.stopPropagation();
        gotoGlossary(gloss.getAttribute("data-gloss"));
      },
      true
    );

    // Pull a sheet or the card down to dismiss it. (Bound once: a second
    // listener made every drag apply twice and the sheet wobble.)
    enableDragToClose($("#modal"), $(".modal-panel"), closeModalOrTab);
    $$(".sheet").forEach((sheet) => {
      if (sheet.id === "sheet-lesson") return;
      enableDragToClose(sheet, sheet.querySelector(".sheet-panel"), closeSheet);
    });

    /* iOS can keep a horizontal offset in the editor body after focusing a
       native date field. The body is clipped horizontally; force it back to
       zero so labels never sit off-screen. The same focus handler lifts the
       focused field to the top of the visible body when the keyboard opens. */
    const lessonBody = $("#lesson-sheet-body");
    let lessonInput = null;
    let lessonInputTop = false;
    let lessonRevealTimers = [];
    function revealLessonInput(forceTop) {
      if (!lessonBody || !lessonInput || !document.contains(lessonInput)) return;
      if (window.matchMedia && !window.matchMedia("(max-width: 719px)").matches) return;
      const bodyRect = lessonBody.getBoundingClientRect();
      const inputRect = lessonInput.getBoundingClientRect();
      if (!bodyRect.height || !inputRect.height) return;
      if (forceTop || lessonInputTop) {
        lessonBody.scrollTop += inputRect.top - bodyRect.top - 8;
      } else if (inputRect.top < bodyRect.top + 4 || inputRect.bottom > bodyRect.bottom - 12) {
        lessonBody.scrollTop += inputRect.top - bodyRect.top - 12;
      }
      if (lessonBody.scrollLeft) lessonBody.scrollLeft = 0;
    }
    if (lessonBody) {
      const resetLessonScroll = () => {
        if (lessonBody.scrollLeft) lessonBody.scrollLeft = 0;
      };
      lessonBody.addEventListener("focusin", (event) => {
        resetLessonScroll();
        const target = event.target;
        if (!target || !/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName || "")) return;
        lessonInput = target;
        lessonInputTop = target.id === "lesson-pick-search";
        lessonRevealTimers.forEach((timer) => clearTimeout(timer));
        revealLessonInput(lessonInputTop);
        lessonRevealTimers = [120, 320].map((delay) =>
          setTimeout(() => revealLessonInput(lessonInputTop), delay)
        );
      });
      lessonBody.addEventListener("scroll", resetLessonScroll, { passive: true });
    }
    const onViewportChange = () => {
      syncVisualViewport();
      revealLessonInput(false);
    };
    if (window.visualViewport) {
      window.visualViewport.addEventListener("resize", onViewportChange);
      window.visualViewport.addEventListener("scroll", onViewportChange);
    }
    window.addEventListener("resize", onViewportChange);
    syncVisualViewport();

    /* The card is a layer above the lesson and above any sheet. Capture
       Escape before the learning layer's own capture handler, so one press
       closes the card and does not also close the lesson underneath. */
    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Escape" && event.key !== "Esc") return;
        const modal = $("#modal");
        if (!modal || modal.hidden) return;
        event.preventDefault();
        event.stopPropagation();
        closeModalOrTab();
      },
      true
    );

    document.addEventListener(
      "keydown",
      (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        const gloss = event.target.closest ? event.target.closest("[data-gloss]") : null;
        if (!gloss) return;
        event.preventDefault();
        event.stopPropagation();
        gotoGlossary(gloss.getAttribute("data-gloss"));
      },
      true
    );

    // Pull a sheet or the card down to dismiss it: bound above.

    const themeToggle = $("#theme-toggle");
    if (themeToggle) {
      themeToggle.addEventListener("click", () => {
        const order = ["auto", "light", "dark"];
        const at = order.indexOf(state.theme);
        applyTheme(order[(at + 1) % order.length], true);
      });
    }

    document.addEventListener(
      "click",
      (event) => {
        const button = event.target.closest("[data-speak]");
        if (!button) return;
        event.preventDefault();
        event.stopPropagation();
        const utterance = speak(button.getAttribute("data-speak"));
        if (utterance) {
          button.classList.add("is-speaking");
          const clear = () => button.classList.remove("is-speaking");
          utterance.onend = clear;
          utterance.onerror = clear;
          setTimeout(clear, 3000);
        }
      },
      true
    );

    /* One handler for every Share button — on a browse card or in the open
       card. Capture phase, so it never also opens the technique underneath. */
    document.addEventListener(
      "click",
      (event) => {
        const button = event.target.closest("[data-share-tech], [data-share-word]");
        if (!button) return;
        event.preventDefault();
        event.stopPropagation();
        if (button.hasAttribute("data-share-tech")) {
          shareTechnique(TECH_BY_ID[button.getAttribute("data-share-tech")]);
          return;
        }
        shareWord(GLOSSARY_BY_SLUG[learnSlug(button.getAttribute("data-share-word"))]);
      },
      true
    );

    $("#clear-filters").addEventListener("click", clearBrowseFilters);

    $("#browse-grid").addEventListener("click", (event) => {
      const card = event.target.closest(".tech-card");
      if (card) openModal(card.getAttribute("data-id"));
    });

    $("#browse-grid").addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const card = event.target.closest(".tech-card");
      if (!card) return;
      event.preventDefault();
      openModal(card.getAttribute("data-id"));
    });

    // Modal
    $("#modal").addEventListener("click", (event) => {
      if (event.target.closest("[data-close='modal']")) {
        closeModalOrTab();
        return;
      }
      const thumb = event.target.closest("[data-frame]");
      if (thumb) {
        selectModalFrame(Number(thumb.getAttribute("data-frame")));
        return;
      }
      const step = event.target.closest("[data-stage-step]");
      if (step) {
        stepModalFrame(Number(step.getAttribute("data-stage-step")));
        return;
      }
      const playButton = event.target.closest("[data-play-source]");
      if (playButton) {
        playStageSource(playButton);
        return;
      }
      const rateButton = event.target.closest("[data-rate]");
      if (rateButton) {
        state.videoRate = Number(rateButton.getAttribute("data-rate")) || 1;
        rateButton.parentElement.querySelectorAll("[data-rate]").forEach((b) => {
          const on = Number(b.getAttribute("data-rate")) === state.videoRate;
          b.classList.toggle("active", on);
          b.setAttribute("aria-pressed", String(on));
        });
        if (stagePlayer) {
          try { stagePlayer.setPlaybackRate(state.videoRate); } catch (_) { /* ignore */ }
        }
        return;
      }
      const knownButton = event.target.closest("[data-known-toggle]");
      if (knownButton) {
        toggleKnownFromModal(knownButton);
      }
    });

    // Flashcards
    let suppressFlip = false;
    $("#flashcard").addEventListener("click", (event) => {
      if (suppressFlip) return;
      if (event.target.closest("[data-open-card]")) {
        event.stopPropagation();
        openModal(event.target.closest("[data-open-card]").getAttribute("data-open-card"));
        return;
      }
      if (event.target.closest("[data-flash-mark]")) {
        event.stopPropagation();
        toggleKnownMark();
        return;
      }
      const dot = event.target.closest("[data-dot]");
      if (dot) {
        event.stopPropagation();
        const track = $("#flashcard .flash-track");
        if (track) {
          track.scrollTo({ left: Number(dot.getAttribute("data-dot")) * track.clientWidth, behavior: "smooth" });
        }
        return;
      }
      // Reading or swiping the frames must not flip the card.
      if (event.target.closest("[data-gallery]")) return;
      flipFlash();
    });

    // Keep the dots in step with the swiped frame.
    $("#flashcard").addEventListener(
      "scroll",
      (event) => {
        const track = event.target;
        if (track && track.classList && track.classList.contains("flash-track")) {
          syncGalleryDots(track);
        }
      },
      true
    );

    // Swiping is the phone's way of moving between cards; the chevrons stay
    // for desktop and for anyone using a keyboard.
    let swipeFrom = null;
    $("#flashcard").addEventListener(
      "touchstart",
      (event) => {
        swipeFrom = event.target.closest("[data-gallery]") ? null : event.changedTouches[0];
      },
      { passive: true }
    );
    $("#flashcard").addEventListener(
      "touchend",
      (event) => {
        if (!swipeFrom) return;
        const end = event.changedTouches[0];
        const dx = end.clientX - swipeFrom.clientX;
        const dy = end.clientY - swipeFrom.clientY;
        swipeFrom = null;
        if (Math.abs(dx) < 55 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
        // A swipe must not also register as a tap-to-flip.
        suppressFlip = true;
        setTimeout(() => { suppressFlip = false; }, 400);
        moveFlash(dx < 0 ? 1 : -1);
      },
      { passive: true }
    );

    $("#flashcard").addEventListener("keydown", (event) => {
      if (event.target !== event.currentTarget) return;
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        event.stopPropagation();
        flipFlash();
      }
    });

    $("#flash-prev").addEventListener("click", () => moveFlash(-1));
    $("#flash-next").addEventListener("click", () => moveFlash(1));
    $("#flash-flip").addEventListener("click", flipFlash);
    $("#flash-shuffle").addEventListener("click", shuffleFlash);
    $("#flash-shuffle-m").addEventListener("click", shuffleFlash);
    $("#flash-known").addEventListener("change", toggleFlashKnown);
    // Phone loop: one action that follows the card, plus a quiet mark toggle.
    $("#flash-primary-m").addEventListener("click", () => (state.flashFlipped ? moveFlash(1) : flipFlash()));

    $("#flash-swap").addEventListener("click", () => {
      setFlashMode(state.flashMode === "image" ? "name" : "image");
    });

    // Speed
    $("#speed-start-btn").addEventListener("click", startSpeed);
    $("#speed-again").addEventListener("click", startSpeed);

    $("#speed-deck").addEventListener("click", (event) => {
      const button = event.target.closest("[data-deck]");
      if (button) setDeck(button.getAttribute("data-deck"));
    });

    $("#speed-swap").addEventListener("click", () => {
      setSpeedDir(state.speed.dir === "picture" ? "name" : "picture");
      if (state.speed.running) {
        stopSpeedToStart();
      }
    });

    // Training rounds
    $("#speed-mode").addEventListener("click", (event) => {
      const button = event.target.closest("[data-smode]");
      if (button) setSpeedMode(button.getAttribute("data-smode"));
    });
    $("#speed-rounds").addEventListener("click", (event) => {
      const step = event.target.closest("[data-cfg]");
      if (step) {
        adjustRoundsCfg(step.getAttribute("data-cfg"), Number(step.getAttribute("data-delta")));
      }
    });
    $("#cfg-pairs").addEventListener("change", (event) => {
      state.rounds.pairs = event.target.checked;
      saveRoundsCfg();
    });
    $("#rounds-start-btn").addEventListener("click", startRounds);
    $("#rounds-again").addEventListener("click", stopRoundsToStart);
    $("#rounds-stop").addEventListener("click", stopRoundsToStart);
    $("#rounds-pick-btn").addEventListener("click", openRoundsSheet);
    $("#rounds-pick-search").addEventListener(
      "input",
      debounce((event) => {
        state.pickSearch = event.target.value || "";
        renderRoundsPicks();
      }, 100)
    );
    $("#rounds-picks").addEventListener("change", (event) => {
      const input = event.target.closest("[data-pick]");
      if (input) toggleRoundsPick(input);
    });
    $("#rounds-pick-all").addEventListener("click", () => setRoundsPicks(null));
    $("#rounds-pick-none").addEventListener("click", () => setRoundsPicks([]));

    $("#speed-options").addEventListener("click", (event) => {
      const option = event.target.closest(".speed-option");
      if (!option) return;
      answerSpeed(option.getAttribute("data-id"));
    });

    // Glossary
    const glossModes = $("#glossary-modes");
    if (glossModes) {
      glossModes.addEventListener("click", (event) => {
        const button = event.target.closest("[data-gloss-mode]");
        if (button) setGlossaryMode(button.getAttribute("data-gloss-mode"));
      });
    }

    $("#glossary-back").addEventListener("click", () => setGlossaryMode("words"));

    document.addEventListener("click", (event) => {
      const explore = event.target.closest("[data-map-explore]");
      if (explore) {
        toggleMapDirectory();
        return;
      }
      const dirKind = event.target.closest("[data-map-dir-kind]");
      if (dirKind) {
        mapDirectoryKind = dirKind.getAttribute("data-map-dir-kind") === "word" ? "word" : "name";
        renderMapDirectory();
        return;
      }
      const home = event.target.closest("[data-map-home]");
      if (home) {
        resetMapTrail();
        renderMapPanel();
        return;
      }
      const back = event.target.closest("[data-map-back]");
      if (back) {
        mapBack();
        return;
      }
      const forward = event.target.closest("[data-map-forward]");
      if (forward) {
        mapForward();
        return;
      }
      const crumb = event.target.closest("[data-map-crumb]");
      if (crumb) {
        const index = Number(crumb.getAttribute("data-map-crumb"));
        if (Number.isFinite(index) && index >= 0 && index <= mapPos) {
          mapPos = index;
          mapQuery = "";
          renderMapPanel();
        }
        return;
      }
      const word = event.target.closest("[data-map-word]");
      if (word) {
        mapGo({ kind: "word", id: word.getAttribute("data-map-word") });
        return;
      }
      const name = event.target.closest("[data-map-name]");
      if (name) {
        mapGo({ kind: "name", id: name.getAttribute("data-map-name") });
        return;
      }
      const result = event.target.closest("[data-map-result]");
      if (result) {
        const entry = mapResults[Number(result.getAttribute("data-map-result"))];
        if (entry) mapGo({ kind: entry.kind, id: entry.id });
        return;
      }
      const modalButton = event.target.closest("[data-map-tech]");
      if (modalButton) {
        openMap({ kind: "name", id: modalButton.getAttribute("data-map-tech") });
        return;
      }
      const glossButton = event.target.closest("[data-map-term]");
      if (glossButton) {
        openMap({ kind: "word", id: glossButton.getAttribute("data-map-term") });
        return;
      }
      if (event.target.closest("[data-map-print]")) {
        window.print();
      }
    });

    document.addEventListener("input", (event) => {
      if (event.target && event.target.id === "map-search-input") {
        mapQuery = event.target.value || "";
        if (mapDirectoryOpen) renderMapDirectory();
        else renderMapResults();
      }
    });

    document.addEventListener("change", (event) => {
      const el = event.target;
      if (!el) return;
      if (el.id === "map-dir-belt") {
        mapDirectoryBelt = el.value || "";
        renderMapDirectory();
      } else if (el.id === "map-dir-category") {
        mapDirectoryCategory = el.value || "all";
        renderMapDirectory();
      } else if (el.id === "map-dir-slot") {
        mapDirectorySlot = el.value || "all";
        renderMapDirectory();
      }
    });

    document.addEventListener("keydown", (event) => {
      if (event.target && event.target.id === "map-search-input" && event.key === "Enter") {
        event.preventDefault();
        if (mapDirectoryOpen) {
          const first = document.querySelector("#map-directory-list [data-map-word], #map-directory-list [data-map-name]");
          if (first) first.click();
          return;
        }
        const entry = mapResults[0];
        if (entry) mapGo({ kind: entry.kind, id: entry.id });
      }
    });

    $("#glossary-grid").addEventListener("click", (event) => {
      if (event.target.closest("button, a, input, textarea, select, label")) return;
      const card = event.target.closest(".glossary-card[data-slug]");
      if (card) selectGlossaryTerm(card.getAttribute("data-slug"));
    });

    $("#glossary-chips").addEventListener("click", (event) => {
      const chip = event.target.closest("[data-group]");
      if (!chip) return;
      state.glossaryGroup = chip.getAttribute("data-group");
      renderGlossaryChips();
      renderGlossary();
    });

    $("#glossary-search").addEventListener(
      "input",
      debounce((event) => {
        state.glossarySearch = event.target.value;
        renderGlossary();
      }, 100)
    );

    // Global keyboard shortcuts
    document.addEventListener("keydown", (event) => {
      /* A card is a modal dialog: Tab must cycle inside it, never escape to
         the tabs and controls behind the overlay. */
      if (event.key === "Tab" && !$("#modal").hidden) {
        const panel = $(".modal-panel");
        if (!panel) return;
        const items = $$(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])',
          panel
        ).filter((el) => !el.hidden && el.offsetParent !== null);
        if (!items.length) return;
        const first = items[0];
        const last = items[items.length - 1];
        if (!panel.contains(document.activeElement)) {
          event.preventDefault();
          first.focus();
        } else if (event.shiftKey && document.activeElement === first) {
          event.preventDefault();
          last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
          event.preventDefault();
          first.focus();
        }
        return;
      }
      /* The modal sits above the sheet, so Escape must pop the top layer
         first: close the card, leave the picker underneath. */
      if (event.key === "Escape" && !$("#modal").hidden) {
        closeModalOrTab();
        return;
      }
      if (event.key === "Escape" && openSheetId) {
        closeSheet();
        return;
      }
      if (!$("#modal").hidden) {
        if (event.key === "ArrowLeft") {
          event.preventDefault();
          stepModalFrame(-1);
          return;
        }
        if (event.key === "ArrowRight") {
          event.preventDefault();
          stepModalFrame(1);
          return;
        }
      }
      const tag = (event.target.tagName || "").toLowerCase();
      const typing = tag === "input" || tag === "textarea" || tag === "select";
      if (typing) return;
      if (state.view !== "flashcards") return;
      if (event.key === " " && !event.target.closest("button")) {
        event.preventDefault();
        flipFlash();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        moveFlash(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        moveFlash(1);
      }
    });
  }

  /* ---------------- init ---------------- */

  function routeFromLocation() {
    const raw = location.hash.replace(/^#/, "");
    const hash = raw ? decodeURIComponent(raw) : "";
    let view = pathView();
    if (!view && VIEWS.includes(hash)) view = hash;
    /* A shared link such as /#card/nage.o-soto-gari names no view. Put the
       card over Browse so closing it lands in the app where the technique
       lives, instead of stranding the reader on the default view. */
    if (!view && hash.indexOf("card/") === 0) view = "browse";
    /* A word share page opens on #word/<slug>: show the glossary already
       filtered to that term, the way the card link does for a technique. */
    const wordId = hash.indexOf("word/") === 0 ? decodeURIComponent(hash.slice(5)) : null;
    if (!view && wordId) view = "glossary";
    /* A map link opens the glossary map on one node: #map/word/<term> or
       #map/name/<technique>. Bare #map opens the default node. */
    const mapMatch = hash === "map" || hash.indexOf("map/") === 0 ? hash.split("/") : null;
    let mapNode = null;
    if (mapMatch) {
      if (!view) view = "glossary";
      if (mapMatch.length >= 3) {
        const kind =
          mapMatch[1] === "name" ? "name" : mapMatch[1] === "word" ? "word" : null;
        const id = mapMatch.slice(2).join("/");
        if (kind && id) mapNode = { kind: kind, id: id };
      }
    }

    if (view) setView(view, { updateHash: false });

    const cardId = hash.indexOf("card/") === 0 ? hash.slice(5) : null;
    const openedSharedCard = Boolean(cardId && TECH_BY_ID[cardId]);
    if (openedSharedCard) openModal(cardId, { updateHash: false });
    else closeModal({ writeUrl: false });
    /* Only the tab that exists for one shared card should close itself. A word
       page (or a plain app visit) that later opens a card must not. */
    if (!openedSharedCard) state.fromShare = false;
    if (mapMatch) {
      openMap(mapNode);
      return;
    }
    if (wordId && GLOSSARY_BY_SLUG[wordId]) gotoGlossary(GLOSSARY_BY_SLUG[wordId].term, { updateHash: false });
  }

  /* Images load lazily from the cards and the session. Preloading all 133
     heroes at boot fought that and made the first screen wait. */

  /* Install the offline shell where the browser allows it. From file:// there
     is no service worker, and the app still works; it just is not installable. */
  function registerServiceWorker() {
    if (!("serviceWorker" in navigator)) return;
    if (location.protocol !== "http:" && location.protocol !== "https:") return;

    /* Keep the worker: it is what makes /learn and /teach resolve on a static
       host. ?sw=0 unregisters it for a debugging session. The worker is
       network-first, so a normal refresh gets the fresh shell. */
    if (queryParam("sw") === "0") {
      navigator.serviceWorker
        .getRegistrations()
        .then((regs) => regs.forEach((reg) => reg.unregister()))
        .catch(() => {});
      return;
    }

    /* Do not force a reload when a new worker claims the page: on some
       browsers that can loop when a deep link is served through the shell.
       The worker is network-first, so the next ordinary navigation gets the
       fresh shell without a scripted reload. */
    navigator.serviceWorker.register("./sw.js").catch(() => {});
  }

  function init() {
    window.addEventListener("atlas:reset", () => {
      state.known = {};
      renderBrowse();
      renderFlash();
      syncTagline();
    });
    /* Opened from a shared landing page in its own tab: the card's close will
       give the tab back to that page. */
    state.fromShare = queryParam("from") === "share";
    state.fromGuide = queryParam("from") === "guide";
    state.guideBack = queryParam("back") || "start";
    const guideReturn = $("#guide-return-banner");
    if (guideReturn && state.fromGuide) {
      state.guideCard = cardIdFromHash();
      guideReturn.hidden = false;
      const guideReturnLink = $("a", guideReturn);
      if (guideReturnLink) {
        guideReturnLink.href = "./guide.html?lang=" + state.lang + "#" + encodeURIComponent(state.guideBack);
      }
    }
    if (LANGS.includes(queryParam("lang"))) writeRaw(STORAGE.lang, state.lang);
    if (queryParam("grade")) writeRaw(STORAGE.grade, state.grade);
    applyTheme(state.theme, false);
    try {
      const scheme = window.matchMedia("(prefers-color-scheme: dark)");
      const onSchemeChange = () => {
        if (state.theme === "auto") applyTheme("auto", false);
      };
      if (scheme.addEventListener) scheme.addEventListener("change", onSchemeChange);
      else if (scheme.addListener) scheme.addListener(onSchemeChange);
    } catch (_) {
      /* matchMedia is unavailable in some very old browsers */
    }
    applyI18n();
    renderBeltBar();
    renderCategoryChips();
    renderGlossaryMode();
    renderLearn();
    rebuildFlashOrder();
    readRoundsCfg();
    renderSpeedDir();
    renderSpeedMode();
    updateSpeedStats();
    bindEvents();
    routeFromLocation();
    /* Give the landing view an addressable URL, and keep back/forward working
       as the learner moves between views. */
    normalizeUrl(state.view);
    window.addEventListener("hashchange", routeFromLocation);
    window.addEventListener("popstate", routeFromLocation);
    syncClearButtons();
    initVoices();
    registerServiceWorker();
    /* The map is built from the learning pack, which loads after this file.
       If the saved mode is the map, draw it once everything is ready. */
    window.addEventListener("load", () => {
      if (state.view === "glossary" && state.glossaryMode === "map") renderGlossaryMode();
    });
  }

  if (queryParam("debug") === "1") {
    window.ATLAS_DEBUG = {
      japaneseText,
      speak,
      japaneseVoice,
      refreshVoices,
      getPlayer: () => stagePlayer,
      setVoices: (list) => {
        voiceCache = Array.isArray(list) ? list : [];
      },
    };
  }

  /* A narrow bridge for the learning layer. The rest of this IIFE stays
     private on purpose; only what learns.js genuinely needs is exposed. */
  window.ATLAS_APP = {
    t: t,
    pick: pick,
    escapeHtml: escapeHtml,
    kanaFor: kanaFor,
    speak: speak,
    speakButton: speakButton,
    heroFrame: heroFrame,
    thumbSrc: thumbSrc,
    openModal: openModal,
    closeModal: closeModal,
    openSheet: openSheet,
    closeSheet: closeSheet,
    renderGlossary: renderGlossary,
    setView: setView,
    isKnown: isKnown,
    setKnown: setKnown,
    activeTech: activeTech,
    getLang: () => state.lang,
    getGrade: () => state.grade,
    getView: () => state.view,
    getTech: (id) => TECH_BY_ID[id] || null,
    openMap: openMap,
  };

  init();
})();
