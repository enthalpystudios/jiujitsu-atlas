/* Tests for the learning engine. Pure Node, no framework.
   Run: node scripts/test-learn.js */

const path = require("path");

global.window = global;
require(path.join(__dirname, "..", "data.js"));
require(path.join(__dirname, "..", "learn-data.js"));
const Core = require(path.join(__dirname, "..", "learn.js"));

let passed = 0;
let failed = 0;
const failures = [];

function ok(label, condition, detail) {
  if (condition) {
    passed += 1;
    return;
  }
  failed += 1;
  failures.push(label + (detail ? " — " + detail : ""));
}

function group(name, fn) {
  console.log("\n" + name);
  fn();
}

/* Deterministic RNG so a failure can be reproduced. */
function seeded(seed) {
  let s = seed >>> 0;
  return function () {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 4294967296;
  };
}

/* ---------------- scheduler ---------------- */

group("Scheduler", () => {
  const today = "2026-01-01";
  let again = Core.Scheduler.newState({ today: today });
  let good = Core.Scheduler.newState({ today: today });
  good = Core.Scheduler.grade(good, "good", today);
  again = Core.Scheduler.grade(again, "again", today);
  ok("good grade pushes due into the future", Core.daysBetween(today, good.due) >= 1, good.due);
  ok("again grade keeps due today", Core.daysBetween(today, again.due) === 0, again.due);
  ok("again records a lapse", again.lapses === 1, String(again.lapses));

  let a = Core.Scheduler.newState({ today: today });
  let b = Core.Scheduler.newState({ today: today });
  a = Core.Scheduler.grade(a, "good", today);
  b = Core.Scheduler.grade(b, "easy", today);
  ok("easy yields a longer interval than good", Core.daysBetween(today, b.due) > Core.daysBetween(today, a.due));

  const r0 = Core.Scheduler.retrievability(0, 5);
  const r10 = Core.Scheduler.retrievability(10, 5);
  ok("retrievability decreases with time", r0 > r10, r0 + " > " + r10);
  ok("retrievability stays in (0,1]", r0 <= 1 && r10 >= 0);
});

/* ---------------- item factory ---------------- */

group("Item factory", () => {
  const rng = seeded(7);
  const sense = Core.PACK.senses[0];
  const termItem = Core.makeItem(Core.PACK, sense, "term_meaning", rng, "en");
  ok("term item has four choices", termItem.choices.length === 4, String(termItem.choices.length));
  ok("term item has exactly one correct choice", termItem.choices.filter((c) => c.correct).length === 1);
  ok("term item correctId points at a choice", termItem.choices.some((c) => c.id === termItem.correctId));

  const tech = Core.PACK.techniques.find((t) => t.media.length && t.parts.length >= 2);
  const build = Core.makeItem(Core.PACK, tech, "build_name", rng, "en");
  ok("build item has at least two answer chips", build.answer.length >= 2, String(build.answer.length));
  ok("build item has distractors", build.chips.length > build.answer.length);
  ok("build answer chips all exist", build.answer.every((senseId) => build.chips.some((chip) => chip.senseId === senseId)));

  const frame = Core.makeItem(Core.PACK, tech, "frame_name", rng, "en");
  ok("frame item carries media", Boolean(frame.prompt.media && frame.prompt.media.src));

  const definedSense = Core.PACK.senses.find(
    (s) => ((s.term || Core.PACK.termById[s.termId]) || {}).definition
  );
  const defItem = Core.makeDefinitionItem(Core.PACK, definedSense, rng, "en");
  ok("definition item asks from the explanation", defItem && Boolean(defItem.prompt.definition));
  ok("definition item offers four words", defItem && defItem.choices.length === 4, defItem ? String(defItem.choices.length) : "null");
  ok("definition item has one right word", defItem && defItem.choices.filter((c) => c.correct).length === 1);
  const defText = String(
    (defItem.prompt.definition && (defItem.prompt.definition.en || defItem.prompt.definition.es)) || ""
  ).toLowerCase();
  ok(
    "definition item does not name its distractors in the text",
    defItem.choices
      .filter((c) => !c.correct)
      .every((c) => {
        const sense = Core.PACK.senses.find((s) => s.id === c.id);
        const meaning = String(
          (sense && sense.meaning && (sense.meaning.en || sense.meaning.es)) || ""
        ).toLowerCase();
        return !meaning || meaning.length <= 2 || defText.indexOf(meaning) < 0;
      })
  );
});

/* ---------------- feedback wording ---------------- */

group("Feedback wording", () => {
  const rng = seeded(11);
  const correctChoice = (item) => (item.choices || []).find((choice) => choice.correct);

  const sense = Core.PACK.senses.find((s) => s.id === "jime") || Core.PACK.senses[0];
  const termItem = Core.makeItem(Core.PACK, sense, "term_meaning", rng, "es");
  ok(
    "a wrong meaning names the meaning that was right",
    Core.correctChoiceLabel(termItem) === correctChoice(termItem).label,
    Core.correctChoiceLabel(termItem)
  );
  ok(
    "a wrong meaning is not answered with the word itself",
    Core.correctChoiceLabel(termItem) !== termItem.feedback.term,
    Core.correctChoiceLabel(termItem)
  );

  const tech = Core.PACK.techniques.find((t) => t.parts.length >= 2 && t.translation.es);
  const parse = Core.makeItem(Core.PACK, tech, "parse_name", rng, "es");
  ok(
    "a wrong piece names the piece that was right",
    parse && Core.correctChoiceLabel(parse) === correctChoice(parse).label,
    parse ? Core.correctChoiceLabel(parse) : "null"
  );
  ok(
    "a wrong piece is not answered with the whole technique",
    parse && Core.correctChoiceLabel(parse) !== parse.feedback.name,
    parse ? Core.correctChoiceLabel(parse) : "null"
  );

  const predict = Core.makeItem(Core.PACK, tech, "predict_meaning", rng, "es");
  ok(
    "a wrong reading names the translation that was right",
    predict && Core.correctChoiceLabel(predict) === correctChoice(predict).label,
    predict ? Core.correctChoiceLabel(predict) : "null"
  );
  ok(
    "a wrong reading is not answered with the technique name",
    predict && Core.correctChoiceLabel(predict) !== predict.feedback.name,
    predict ? Core.correctChoiceLabel(predict) : "null"
  );

  const category = Core.makeItem(Core.PACK, tech, "name_category", rng, "es");
  ok(
    "a wrong category names the category that was right",
    category && Core.correctChoiceLabel(category) === correctChoice(category).label,
    category ? Core.correctChoiceLabel(category) : "null"
  );
});

/* ---------------- teaching items ---------------- */

group("Teaching items", () => {
  const sense = Core.PACK.senses.find((s) => s.id === "gari") || Core.PACK.senses[0];
  const teach = Core.makeItem(Core.PACK, sense, "teach_term");
  ok("teach_term is question-free", teach && teach.kind === "teach_term" && !teach.choices);
  ok("teach_term carries meaning", Boolean(teach.teach && teach.teach.meaning));
  ok("teach_term shows a real example", (teach.teach.examples || []).length > 0);
  ok("teach_term defines the word in plain language", Boolean(teach.teach.definition));
  ok("teach_term flags confusable words", (teach.teach.confusedWith || []).length > 0);
  ok("teach_term shows the word's role in a name", Boolean(teach.teach.slot));
  const termItem = Core.makeItem(Core.PACK, sense, "term_meaning", seeded(2), "en");
  ok("term question offers the definition as a hint", Boolean(termItem.prompt.definition));
  ok("term feedback repeats the definition", Boolean(termItem.feedback.definition));

  const tech = Core.PACK.techniques.find((t) => t.media.length && t.parts.length >= 2);
  const teachTech = Core.makeItem(Core.PACK, tech, "teach_tech");
  ok("teach_tech has slot-labelled parts", teachTech.teach.parts.every((part) => "slot" in part && "word" in part));
  ok("teach_tech keeps the frame", Boolean(teachTech.teach.media && teachTech.teach.media.src));
  ok(
    "teach_tech carries every frame, not one still",
    (teachTech.teach.frames || []).length === tech.media.length,
    String((teachTech.teach.frames || []).length)
  );

  const rule = Core.PACK.grammar[0];
  const teachRule = Core.makeItem(Core.PACK, rule, "teach_rule");
  ok("teach_rule shows the pattern", Boolean(teachRule.teach.pattern));
  ok("teach_rule has examples", (teachRule.teach.examples || []).length > 0);

  const primer = Core.primerItems(Core.PACK);
  ok("primer is a short sequence", primer.length >= 4 && primer.length <= 14, String(primer.length));
  ok(
    "primer teaches first and asks at most one question",
    primer[0].kind.indexOf("teach") === 0 && primer.filter((item) => item.kind.indexOf("teach") !== 0).length <= 1
  );
  ok("primer teaches a word before the rule", primer.findIndex((i) => i.kind === "teach_term") <
    primer.findIndex((i) => i.kind === "teach_rule"));
  ok("primer orients before it teaches words", primer[0].kind === "teach_orient");
});

/* ---------------- the steps of a technique (apply strand) ---------------- */

group("Steps and mistakes", () => {
  const rng = seeded(17);
  const tech = Core.PACK.techniques.find(
    (t) => Core.stepsOf(t, "en").length >= 3 && Core.mistakesOf(t, "en").length
  );
  ok("key points are carried into the pack", Core.stepsOf(tech, "en").length >= 3);
  ok("mistakes are carried into the pack", Core.mistakesOf(tech, "en").length >= 1);

  const next = Core.makeStepNext(Core.PACK, tech, rng, "en");
  ok("step_next asks what follows a step", next && Boolean(next.prompt.step));
  ok("step_next offers three options", next && next.choices.length === 3, next ? String(next.choices.length) : "null");
  ok("step_next has one right answer", next && next.choices.filter((c) => c.correct).length === 1);
  ok("step_next grades the apply strand", next && next.strand === "apply");
  ok("step_next feedback names the next step", next && Boolean(next.feedback.next));

  const odd = Core.makeStepOdd(Core.PACK, tech, rng, "en");
  ok("step_odd has a foreign step", odd && Boolean(odd.feedback.odd && odd.feedback.sourceName));
  ok("step_odd offers four options", odd && odd.choices.length === 4, odd ? String(odd.choices.length) : "null");
  ok("step_odd has one odd answer", odd && odd.choices.filter((c) => c.correct).length === 1);
  ok("step_odd grades the apply strand", odd && odd.strand === "apply");

  const mistake = Core.makeMistakeItem(Core.PACK, tech, rng, "en");
  ok("mistake_pick asks for the error", mistake && Boolean(mistake.feedback.mistake));
  ok("mistake_pick offers four options", mistake && mistake.choices.length === 4, mistake ? String(mistake.choices.length) : "null");
  ok("mistake_pick has one right answer", mistake && mistake.choices.filter((c) => c.correct).length === 1);
  ok("mistake_pick grades the apply strand", mistake && mistake.strand === "apply");

  const teach = Core.makeItem(Core.PACK, tech, "teach_tech");
  ok("the teach card shows the steps", ((teach.teach.keyPoints || {}).en || []).length >= 3);
  ok("the teach card shows the mistakes", ((teach.teach.mistakes || {}).en || []).length >= 1);

  const store = Core.createStore(Core.PACK.id);
  const apply = Core.makeApplyItem(Core.PACK, tech, rng, "en", store);
  ok("a new technique starts with the sequence", apply && apply.kind === "step_next", apply ? apply.kind : "null");
  store.mastery[tech.id] = { read: 0, say: 0, see: 0, apply: 1 };
  const second = Core.makeApplyItem(Core.PACK, tech, rng, "en", store);
  ok("after one rep the error is asked", second && second.kind === "mistake_pick", second ? second.kind : "null");
});



group("Reading act", () => {
  const rng = seeded(21);
  const cat = Core.PACK.categories[0];
  const tech = Core.PACK.techniques.find((t) => t.categoryId === cat.id) || Core.PACK.techniques[0];

  const c = Core.makeCategoryItem(Core.PACK, tech, rng, "en");
  ok("category item offers four kinds", c && c.choices.length === 4, c ? String(c.choices.length) : "null");
  ok("category item has one right answer", c && c.choices.filter((x) => x.correct).length === 1);

  const multi = Core.PACK.techniques.find((t) => t.parts.filter((p) => p.word).length >= 2);
  const p = Core.makeParseItem(Core.PACK, multi, rng, "en");
  ok("parse item asks about a piece", p && p.choices.length >= 2);
  ok("parse item has one correct piece", p && p.choices.filter((x) => x.correct).length === 1);
  ok("parse item shows the name's words", p && p.prompt.words.length >= 2);

  const translated = Core.PACK.techniques.find((t) => t.translation && (t.translation.en || t.translation));
  const pr = Core.makePredictItem(Core.PACK, translated, rng, "en");
  ok("predict item offers four meanings", pr && pr.choices.length === 4, pr ? String(pr.choices.length) : "null");
  ok("predict item has one right answer", pr && pr.choices.filter((x) => x.correct).length === 1);

  const pair = Core.PACK.techniques.find((t) => (t.contrastIds || []).length && t.media.length);
  const co = Core.makeContrastItem(Core.PACK, pair, rng, "en");
  ok("contrast item is a two-way choice", co && co.choices.length === 2);
  ok("contrast item explains the differing atom", co && co.feedback.diff && co.feedback.diff.a && co.feedback.diff.b);
  ok(
    "contrast prompt carries every frame, not one still",
    co && (co.prompt.frames || []).length === pair.media.length,
    co ? String((co.prompt.frames || []).length) : "null"
  );

  const orient = Core.makeTeachOrient(Core.PACK);
  ok("orientation lists the families", orient && orient.teach.categories.length >= 3);

  const store = Core.createStore(Core.PACK.id);
  const q = Core.buildQueue(Core.PACK, store, { minutes: 10, grade: "all", rng: seeded(5), today: "2026-01-01" });
  ok("queue includes a read act", q.items.some((item) => item.phase === "read"));
  ok("read act parses a name", q.items.some((item) => item.kind === "parse_name"));
});

/* ---------------- queue composition ---------------- */

group("Session queue", () => {
  const store = Core.createStore(Core.PACK.id);
  const rng = seeded(11);
  const ten = Core.buildQueue(Core.PACK, store, { minutes: 10, grade: "all", rng: rng, today: "2026-01-01" });
  ok("ten-minute queue has at least six items", ten.items.length >= 6, String(ten.items.length));
  const primer = ten.items.some((item) => item.kind === "teach_orient");
  ok(
    "ten-minute estimate is close to budget",
    ten.estimate <= (primer ? 700 : 640),
    String(ten.estimate) + (primer ? " (primer)" : "")
  );
  ok("queue ids are unique", new Set(ten.items.map((i) => i.id)).size === ten.items.length);
  ok("first lesson teaches before it tests", ten.items[0].kind.indexOf("teach") === 0, ten.items[0].kind);

  ok("every item belongs to a lesson act", ten.items.every((item) => Boolean(item.phase)));
  const firstWord = ten.items.findIndex((i) => i.phase === "words");
  const firstTech = ten.items.findIndex((i) => i.phase === "techniques");
  ok("words come before techniques", firstWord >= 0 && firstTech >= 0 && firstWord < firstTech,
    firstWord + " < " + firstTech);
  const spine = ten.phases || [];
  ok(
    "the lesson is reported with a spine",
    spine.indexOf("words") >= 0 && spine.indexOf("words") < spine.indexOf("techniques"),
    JSON.stringify(spine)
  );
  ok("the lesson ends by reading names", spine.indexOf("read") === spine.length - 1, JSON.stringify(spine));

  const keys = ten.items.map(
    (i) => i.senseId || i.techId || (i.teach && i.teach.id) || i.nodeKey
  );
  let backToBack = 0;
  for (let i = 1; i < keys.length; i += 1) {
    if (keys[i] === keys[i - 1]) backToBack += 1;
  }
  ok("practice on one word is not stacked", backToBack === 0, backToBack + " back-to-back repeats");

  const kinds = {};
  ten.items.forEach((item) => {
    kinds[item.kind] = true;
  });
  ok("queue mixes item kinds", Object.keys(kinds).length >= 3, Object.keys(kinds).join(","));
  ok(
    "a new technique gets a step question",
    ten.items.some((item) => item.strand === "apply"),
    ten.items.filter((item) => item.strand === "apply").map((item) => item.kind).join(",")
  );

  const solo = Core.buildQueue(Core.PACK, store, { minutes: 1, rng: rng, today: "2026-01-01" }).items.slice(0, 1);
  ok("single item session yields one item", solo.length === 1);

  const open = Core.buildQueue(Core.PACK, store, { minutes: 0, rng: rng, today: "2026-01-01" });
  ok("open session is flagged open", open.open === true);
  ok("open session ignores the budget", open.items.length >= 6);

  /* Every item in a queue for the kyu scope must be reachable in that scope. */
  const grade = (Core.PACK.grades[0] || {}).id;
  if (grade) {
    const scoped = Core.buildQueue(Core.PACK, store, { minutes: 10, grade: grade, rng: rng, today: "2026-01-01" });
    const allowed = new Set(Core.PACK.techniques.filter((t) => t.gradeId === grade).map((t) => t.id));
    /* Term items carry a context technique (the example the word appears in);
       only technique items must stay inside the grade. */
    const clean = scoped.items.every(
      (item) => !item.techId || item.senseId || allowed.has(item.techId)
    );
    ok("scoped queue only touches in-scope techniques", clean);
  }
});

/* ---------------- starting out (foundations) ---------------- */

group("Starting out", () => {
  const store = Core.createStore(Core.PACK.id);
  /* Skip the primer by giving the store a review item. */
  store.items["term:gari"] = Core.Scheduler.newState({ today: "2026-01-01" });
  const q = Core.buildQueue(Core.PACK, store, {
    minutes: 10,
    grade: "start",
    rng: seeded(13),
    today: "2026-01-01"
  });
  const starterTechs = new Set((Core.PACK.starter && Core.PACK.starter.techniqueIds) || []);
  const starterTerms = new Set((Core.PACK.starter && Core.PACK.starter.termIds) || []);
  const taught = q.items.filter((item) => item.kind === "teach_tech");
  ok("starting plan teaches a starter technique", taught.length > 0, String(taught.length));
  ok(
    "starting plan only teaches starter techniques",
    taught.every((item) => starterTechs.has(item.techId)),
    taught.map((item) => item.techId).join(",")
  );
  ok(
    "starting plan only asks starter terms",
    q.items
      .filter((item) => item.termId)
      .every((item) => starterTerms.has(item.termId)),
    q.items
      .filter((item) => item.termId && !starterTerms.has(item.termId))
      .map((item) => item.termId)
      .join(",")
  );
  ok(
    "starting plan has a spine",
    (q.phases || []).indexOf("words") >= 0 && (q.phases || []).indexOf("techniques") >= 0
  );

  const ctx = Core.selectedLessonContext(
    { settings: { lessonSource: "start" }, manual: [], lessons: {}, items: {}, mastery: {} },
    Core.PACK
  );
  ok("the starting source is its own context", ctx.source === "start" && ctx.ids.length === 0);

  const dueBefore = Core.countDue(Core.PACK, store, "start", "2026-01-01");
  const outside = Core.PACK.techniques.find(
    (tech) => tech.gradeId && !starterTechs.has(tech.id) && tech.id !== "nage.o-soto-gari"
  );
  if (outside) {
    store.items["tech:" + outside.id] = Core.Scheduler.newState({ today: "2020-01-01" });
    ok(
      "a non-starter due item does not enter the starting count",
      Core.countDue(Core.PACK, store, "start", "2026-01-01") === dueBefore
    );
  }
  ok(
    "starting out still has new material",
    Core.countNew(Core.PACK, Core.createStore(Core.PACK.id), "start") > 0
  );
});

/* ---------------- selected lessons and the focus queue ---------------- */

group("Lessons and focus", () => {
  const lesson = Core.normalizeLesson(
    {
      title: "Tuesday",
      date: "2026-01-01",
      techIds: ["nage.o-soto-gari", "osae.kesa-gatame", "not-a-technique"]
    },
    Core.PACK
  );
  ok("a lesson keeps only official techniques", lesson && lesson.techIds.length === 2, lesson ? String(lesson.techIds.length) : "null");
  ok("a lesson records its title and date", lesson && lesson.title === "Tuesday" && lesson.date === "2026-01-01");
  ok("an empty lesson is rejected", Core.normalizeLesson({ techIds: [] }, Core.PACK) === null);
  const seventeen = Core.PACK.techniques.map((tech) => tech.id).slice(0, 17);
  const capped = Core.normalizeLesson({ techIds: seventeen, date: "2026-01-01" }, Core.PACK);
  ok("a lesson holds at most 16 techniques", capped && capped.techIds.length === 16, capped ? String(capped.techIds.length) : "null");
  const techCode = Core.techCode("nage.o-soto-gari");
  ok("a technique code is compact and stable", /^[0-9a-z]{5}$/.test(techCode) && techCode === Core.techCode("nage.o-soto-gari"), techCode);
  const coded = Core.normalizeLesson({ c: [techCode, "notacode"], date: "2026-01-01" }, Core.PACK);
  ok("a coded lesson resolves back to its technique ids", Boolean(coded && coded.techIds.length === 1 && coded.techIds[0] === "nage.o-soto-gari"), JSON.stringify(coded && coded.techIds));

  const store = Core.createStore(Core.PACK.id);
  const saved = Core.addLesson(store, lesson);
  ok("a lesson is saved locally", Boolean(saved && store.lessons[saved.id]));
  Core.selectLesson(store, saved.id);
  ok("selecting a lesson sets the source", store.settings.lessonSource === "shared");
  const shared = Core.selectedLessonContext(store, Core.PACK);
  ok("the selected lesson is the focus", shared.source === "shared" && shared.ids.length === 2);
  ok("the lesson keeps its title", shared.label === "Tuesday");

  const manual = Core.createStore(Core.PACK.id);
  manual.manual = ["nage.o-soto-gari"];
  manual.settings.lessonSource = "manual";
  const picked = Core.selectedLessonContext(manual, Core.PACK);
  ok("manual picks become the focus", picked.source === "manual" && picked.ids.length === 1);

  const focusStore = Core.createStore(Core.PACK.id);
  const focus = Core.buildQueue(Core.PACK, focusStore, {
    minutes: 10,
    grade: "all",
    rng: seeded(4),
    today: "2026-01-01",
    focusTechIds: ["nage.o-soto-gari"],
    focusLabel: "Tuesday",
    focusTotal: 3
  });
  ok("the focus queue names its lesson", focus.focus && focus.focus.title === "Tuesday");
  ok("the focus queue reports the rest", focus.focus && focus.focus.total === 3 && focus.focus.ids.length === 1);
  ok("the first item belongs to the lesson", focus.items[0].focus === true, focus.items[0].kind);
  ok("the lesson gets an apply item", focus.items.some((item) => item.strand === "apply"));
  ok("the lesson gets its build", focus.items.some((item) => item.kind === "build_name"));
  ok("the lesson does not open with the primer", focus.items[0].kind !== "teach_orient", focus.items[0].kind);
  ok("the focus queue still has a spine", (focus.phases || []).indexOf("read") >= 0, JSON.stringify(focus.phases));

  const five = Core.buildQueue(Core.PACK, focusStore, {
    minutes: 5,
    grade: "all",
    rng: seeded(4),
    today: "2026-01-01",
    focusTechIds: ["nage.o-soto-gari", "osae.kesa-gatame", "nage.uki-goshi"],
    focusTotal: 3
  });
  ok("a five-minute lesson takes one technique", five.focus && five.focus.ids.length === 1, five.focus ? String(five.focus.ids.length) : "null");

  ok("a lesson link is recognised", Core.lessonCodeFromInput("https://x/y?l=abc_-123") === "abc_-123");
  ok("a recap link is recognised", Core.lessonCodeFromInput("https://x/t/o-soto-gari/?r=uabc_-123") === "uabc_-123");
  ok("a bare code passes through", Core.lessonCodeFromInput("abc_-123") === "abc_-123");
});

/* ---------------- category lessons ---------------- */

group("Category lessons", () => {
  const store = Core.createStore(Core.PACK.id);
  const kihonIds = Core.PACK.techniques.filter((tech) => tech.categoryId === "kihon").map((tech) => tech.id);
  store.settings.lessonSource = "category";
  store.settings.lessonCategory = "kihon";
  const context = Core.selectedLessonContext(store, Core.PACK);
  ok("a category source becomes the focus", context.source === "category", context.source);
  ok("the category keeps all of its techniques", context.total === kihonIds.length && context.ids.length === kihonIds.length, context.ids.length + "/" + kihonIds.length);
  ok(
    "the category focus contains only that family",
    context.ids.every((id) => Core.PACK.techById[id] && Core.PACK.techById[id].categoryId === "kihon")
  );
  ok("the category names the lesson", context.label === "Kihon", context.label);
  const focus = Core.buildQueue(Core.PACK, store, {
    minutes: 10,
    grade: "all",
    rng: seeded(5),
    today: "2026-01-01",
    focusTechIds: context.ids,
    focusLabel: context.label,
    focusSource: context.source,
    focusTotal: context.total
  });
  ok("the category lesson is a focused lesson", focus.focus && focus.focus.ids.length === 1);
  ok(
    "the category lesson starts with its family",
    focus.items[0].focus === true &&
      (!focus.items[0].techId || Core.PACK.techById[focus.items[0].techId].categoryId === "kihon"),
    focus.items[0].kind
  );
  ok("the category lesson reports the rest", focus.focus && focus.focus.total === kihonIds.length);

  const kataStore = Core.createStore(Core.PACK.id);
  kataStore.settings.lessonSource = "category";
  kataStore.settings.lessonCategory = "kata";
  const kata = Core.selectedLessonContext(kataStore, Core.PACK);
  ok(
    "the kata category includes forms",
    kata.ids.some((id) => Core.PACK.techById[id].kind === "form"),
    String(kata.ids.length)
  );
  const form = Core.PACK.techniques.find((tech) => tech.kind === "form");
  const formLesson = Core.buildQueue(Core.PACK, kataStore, {
    minutes: 10,
    grade: "all",
    rng: seeded(6),
    today: "2026-01-01",
    focusTechIds: [form.id],
    focusLabel: "Kata",
    focusSource: "category",
    focusTotal: 1
  });
  ok(
    "a form category lesson teaches its sequence, not a name",
    formLesson.items.some((item) => item.kind === "step_next" && item.techId === form.id) &&
      !formLesson.items.some((item) => (item.kind === "build_name" || item.kind === "decode_name") && item.techId === form.id)
  );
  ok("the form is named in the focus", formLesson.focus && formLesson.focus.ids[0] === form.id);
});

/* ---------------- shared lesson compatibility ---------------- */

group("Shared lesson compatibility", () => {
  const store = Core.createStore(Core.PACK.id);
  const form = Core.PACK.techniques.find((tech) => tech.kind === "form");
  const lesson = Core.normalizeLesson(
    {
      title: "Sensei class",
      date: "2026-01-01",
      teacher: "Sensei",
      techIds: ["nage.o-soto-gari", form.id]
    },
    Core.PACK
  );
  ok("a shared lesson may include a form", lesson && lesson.techIds.length === 2, lesson ? String(lesson.techIds.length) : "null");
  Core.addLesson(store, lesson);
  Core.selectLesson(store, lesson.id);
  store.settings.lessonCategory = "kihon";
  const context = Core.selectedLessonContext(store, Core.PACK);
  ok(
    "a shared lesson stays the source even when a category is saved",
    context.source === "shared" && context.ids.length === 2 && context.label === "Sensei class",
    JSON.stringify({ source: context.source, ids: context.ids.length, label: context.label })
  );
  const queue = Core.buildQueue(Core.PACK, store, {
    minutes: 15,
    grade: "5th",
    rng: seeded(7),
    today: "2026-01-01",
    focusTechIds: context.ids,
    focusLabel: context.label,
    focusSource: context.source,
    focusTotal: context.total
  });
  ok(
    "a shared lesson with a form teaches both the name and the sequence",
    queue.items.some((item) => item.kind === "build_name" && item.techId === "nage.o-soto-gari") &&
      queue.items.some((item) => item.kind === "step_next" && item.techId === form.id)
  );
  const snapshot = Core.captureSession({
    active: true,
    minutes: 15,
    grade: "5th",
    open: true,
    queue: queue.items,
    index: 2,
    answered: false,
    label: "Sensei class",
    focus: { source: "shared", ids: context.ids, label: "Sensei class", total: 2 }
  });
  const restored = Core.restoreSessionSnapshot(JSON.parse(JSON.stringify(snapshot)));
  ok(
    "resuming a shared lesson keeps its title, focus and scope",
    restored &&
      restored.focus &&
      restored.focus.source === "shared" &&
      restored.focus.label === "Sensei class" &&
      restored.focus.ids.length === 2 &&
      restored.grade === "5th",
    JSON.stringify(restored && { focus: restored.focus, grade: restored.grade })
  );
});

/* ---------------- resumable sessions ---------------- */

group("Resumable sessions", () => {
  const queue = [
    { id: "a", kind: "teach_term", phase: "words" },
    { id: "b", kind: "term_meaning", phase: "words" },
    { id: "c", kind: "teach_tech", phase: "techniques" }
  ];
  const fresh = Core.captureSession({
    active: true,
    minutes: 10,
    open: false,
    phases: ["words", "techniques"],
    queue: queue,
    index: 0,
    answered: false,
    correct: 0,
    total: 0,
    missed: [],
    startedAt: 123,
    label: "Tuesday"
  });
  ok("a session snapshot keeps the queue", fresh && fresh.queue.length === 3 && fresh.v === 1);
  ok("a snapshot keeps the label and position", fresh && fresh.label === "Tuesday" && fresh.index === 0);
  const answered = Core.captureSession({
    active: true,
    minutes: 10,
    open: false,
    queue: queue,
    index: 1,
    answered: true,
    correct: 1,
    total: 1,
    missed: ["x"]
  });
  ok("an answered item resumes at the next one", answered && answered.index === 2, answered ? String(answered.index) : "null");
  const restored = Core.restoreSessionSnapshot(JSON.parse(JSON.stringify(answered)));
  ok(
    "a snapshot restores the same queue and counters",
    restored &&
      restored.active &&
      restored.queue.length === 3 &&
      restored.index === 2 &&
      restored.correct === 1 &&
      restored.total === 1 &&
      restored.answered === false &&
      restored.missed[0] === "x"
  );
  ok("snapshots reject an empty queue", Core.restoreSessionSnapshot({ v: 1, queue: [], index: 0 }) === null);
  ok("snapshots reject an out-of-range position", Core.restoreSessionSnapshot({ v: 1, queue: queue, index: 9 }) === null);
  ok("snapshots reject malformed items", Core.restoreSessionSnapshot({ v: 1, queue: [{ nope: true }], index: 0 }) === null);

  ["primer", "proof", "exam"].forEach((kind) => {
    const sessionKind = { active: true, minutes: 0, open: false, queue: queue, index: 1 };
    sessionKind[kind] = true;
    if (kind === "exam") sessionKind.passMark = 0.85;
    const saved = Core.captureSession(sessionKind);
    const back = Core.restoreSessionSnapshot(JSON.parse(JSON.stringify(saved)));
    ok(
      "a " + kind + " session can be resumed",
      back && back[kind] === true && back.index === 1 && back.queue.length === 3
    );
    if (kind === "exam") ok("a resumed exam keeps its pass mark", back && back.passMark === 0.85, String(back && back.passMark));
  });
  const checkpoint = Core.captureSession({
    active: true,
    minutes: 0,
    open: true,
    queue: queue,
    index: queue.length,
    answered: false,
    label: "Open lesson"
  });
  const checkpointBack = Core.restoreSessionSnapshot(JSON.parse(JSON.stringify(checkpoint)));
  ok(
    "an open-ended lesson resumes at its checkpoint",
    checkpointBack && checkpointBack.open === true && checkpointBack.index === queue.length
  );
});



group("Due and new counts", () => {
  const store = Core.createStore(Core.PACK.id);
  const today = "2026-01-01";
  const fresh = Core.countNew(Core.PACK, store, "all");
  ok("everything is new before any study", fresh > 0);
  ok("nothing is due before any study", Core.countDue(Core.PACK, store, "all", today) === 0);

  store.items["term:" + Core.PACK.senses[0].id] = Core.Scheduler.newState({ today: "2025-12-01" });
  ok("an overdue item counts as due", Core.countDue(Core.PACK, store, "all", today) === 1);
});

/* ---------------- migration ---------------- */

group("Migration", () => {
  const memory = {};
  const storage = {
    getItem: (key) => (key in memory ? memory[key] : null),
    setItem: (key, value) => {
      memory[key] = value;
    },
  };
  const firstTech = Core.PACK.techniques[0].id;
  memory["jj_atlas_known"] = JSON.stringify({ [firstTech]: true });
  const store = Core.loadStore(storage);
  ok("old known technique becomes seen", (store.mastery[firstTech] || {}).see === 1, JSON.stringify(store.mastery[firstTech]));
  ok("old known technique gets a scheduler state", Boolean(store.items["tech:" + firstTech]));
  ok("migration runs once", store.migrated === true);

  const again = Core.loadStore(storage);
  ok("reloaded store keeps mastery", (again.mastery[firstTech] || {}).see === 1);
});

/* ---------------- export / import ---------------- */

group("Export and import", () => {
  const store = Core.createStore("rfejyda-jiujitsu");
  store.items["term:gari"] = Core.Scheduler.grade(Core.Scheduler.newState({ today: "2026-01-01" }), "good", "2026-01-01");
  store.settings.minutes = 15;
  const json = Core.serialize(store);
  const back = Core.deserialize(json);
  ok("round-trip keeps settings", back.settings.minutes === 15);
  ok("round-trip keeps scheduler state", back.items["term:gari"].due === store.items["term:gari"].due);

  let threw = false;
  try {
    Core.deserialize("{\"nope\":true}");
  } catch (_) {
    threw = true;
  }
  ok("import rejects a foreign file", threw);
});

/* ---------------- portability: a boxing pack ---------------- */

group("Boxing fixture (any martial art)", () => {
  const boxing = Core.normalizePack({
    id: "boxing",
    name: "Boxing Basics",
    locale: { default: "en", supported: ["en"] },
    terms: [
      { id: "jab", term: "Jab", meaning: { en: "Lead-hand straight" }, group: "punch" },
      { id: "cross", term: "Cross", meaning: { en: "Rear-hand straight" }, group: "punch" },
      { id: "hook", term: "Hook", meaning: { en: "Bent-arm side punch" }, group: "punch" },
      { id: "slip", term: "Slip", meaning: { en: "Head movement off the line" }, group: "defence" },
      { id: "guard", term: "Guard", meaning: { en: "Hands protecting the head" }, group: "stance" }
    ],
    families: [{ id: "punch", name: "Punch", meaning: { en: "Punch" } }],
    categories: [
      { id: "punch", name: "Punch" },
      { id: "defence", name: "Defence" }
    ],
    techniques: [
      { id: "b.jab", name: "Jab", translation: { en: "Lead-hand straight" }, categoryId: "punch", parts: [{ termId: "jab" }] },
      { id: "b.cross", name: "Cross", translation: { en: "Rear-hand straight" }, categoryId: "punch", parts: [{ termId: "cross" }] },
      { id: "b.one-two", name: "One-Two", translation: { en: "Jab then cross" }, categoryId: "punch", parts: [{ termId: "jab" }, { termId: "cross" }] },
      { id: "b.hook", name: "Hook", translation: { en: "Bent-arm side punch" }, categoryId: "punch", parts: [{ termId: "hook" }] },
      { id: "b.slip", name: "Slip", translation: { en: "Head movement off the line" }, categoryId: "defence", parts: [{ termId: "slip" }] }
    ],
    starter: { termIds: ["jab", "cross"], techniqueIds: ["b.jab", "b.one-two"] }
  });

  ok("boxing pack validates", Core.validate(boxing).ok, JSON.stringify(Core.validate(boxing).errors));

  const rng = seeded(3);
  const store = Core.createStore("boxing");
  const queue = Core.buildQueue(boxing, store, { minutes: 10, rng: rng, today: "2026-01-01" });
  ok("boxing queue is playable", queue.items.length >= 5, String(queue.items.length));
  ok(
    "boxing queue needs no media",
    queue.items.every((item) => item.kind !== "frame_name" && item.kind !== "name_frame")
  );

  /* Run the whole loop: answer every item and grade it. */
  let graded = 0;
  queue.items.forEach((item) => {
    const state = Core.Scheduler.grade(store.items[item.nodeKey], "good", "2026-01-01");
    store.items[item.nodeKey] = state;
    graded += 1;
  });
  ok("every boxing item can be graded", graded === queue.items.length);
  ok("boxing due count becomes tomorrow's", Core.countDue(boxing, store, "all", "2026-01-01") === 0);
});

/* ---------------- production: writing the answer ---------------- */

group("Production (writing)", () => {
  ok("ignores case, spaces and hyphens", Core.matchTyped("O Soto Gari", "o-soto gari").correct);
  ok("accepts run-together romaji", Core.matchTyped("O Soto Gari", "osotogari").correct);
  const close = Core.matchTyped("Harai Goshi", "harai gosi");
  ok("absorbs one letter of rendaku slip", close.correct && close.close, JSON.stringify(close));
  ok("rejects a different word", !Core.matchTyped("O Soto Gari", "O Uchi Gari").correct);
  ok("does not forgive short words", !Core.matchTyped("ko", "o").correct);

  const rng = seeded(31);
  const definedSense = Core.PACK.senses.find(
    (s) => ((s.term || Core.PACK.termById[s.termId]) || {}).definition
  );
  const typed = Core.makeTypeTerm(Core.PACK, definedSense, rng, "en");
  ok("type_term asks for the word", typed && typed.answerText === definedSense.word);
  ok("type_term banks the answer", typed && typed.bank.indexOf(definedSense.word) >= 0);

  const tech = Core.PACK.techniques.find((t) => t.parts.length >= 2 && t.media.length);
  const typedName = Core.makeTypeName(Core.PACK, tech, rng, "en");
  ok("type_name asks for the whole name", typedName && typedName.answerText === tech.name);
  ok(
    "type_name's bank holds every atom",
    typedName && tech.parts.every((p) => typedName.bank.indexOf(p.word) >= 0)
  );

  /* A practised name is eventually asked back in writing. */
  const store = Core.createStore(Core.PACK.id);
  const practised = Core.PACK.techniques.find((t) => t.parts.length >= 2);
  store.items["tech:" + practised.id] = Core.Scheduler.newState({ stability: 5, due: "2020-01-01" });
  store.items["tech:" + practised.id].reps = 2;
  practised.parts.forEach((p) => {
    store.termMastery[p.senseId] = { recognize: 3, produce: 2, hear: 2 };
  });
  const q = Core.buildQueue(Core.PACK, store, { minutes: 10, grade: "all", rng: seeded(9), today: "2026-01-01" });
  ok("a practised name is asked back in writing", q.items.some((i) => i.kind === "type_name"));
  ok("the produce act appears in the spine", (q.phases || []).indexOf("produce") >= 0, JSON.stringify(q.phases));
});

/* ---------------- forgetting and resetting ---------------- */

group("Forgetting and resetting", () => {
  const store = Core.createStore(Core.PACK.id);
  const sense = Core.PACK.senses.find((s) => s.termId === "gari") || Core.PACK.senses[0];
  store.items["term:" + sense.id] = Core.Scheduler.newState({ today: "2026-01-01" });
  store.termMastery[sense.id] = { recognize: 2, produce: 1, hear: 1 };
  const tech = Core.PACK.techniques.find((t) => t.id === "nage.o-soto-gari") || Core.PACK.techniques[0];
  store.items["tech:" + tech.id] = Core.Scheduler.newState({ today: "2026-01-01" });
  store.mastery[tech.id] = { read: 2, say: 1, see: 2, apply: 0 };
  store.studied[tech.id] = Date.now();

  ok("forget clears the word", Core.forgetSenses(store, Core.PACK, "gari"));
  ok("the word's schedule is gone", !store.items["term:" + sense.id]);
  ok("the word's mastery is gone", !store.termMastery[sense.id]);
  ok("forgetting an unknown word is a no-op", !Core.forgetSenses(store, Core.PACK, "not-a-word"));
  ok("the technique is untouched by forgetting a word", Boolean(store.items["tech:" + tech.id]));

  ok("forget clears the technique", Core.forgetTechnique(store, tech.id));
  ok("the technique's mastery is gone", !store.mastery[tech.id]);
  ok("the technique's class study mark is gone", !store.studied[tech.id]);

  store.studied[tech.id] = false;
  Core.markTechniqueKnown(store, tech.id, "2026-01-01");
  ok("marking a technique known clears an explicit unstudy", store.studied[tech.id] === undefined);

  store.settings.minutes = 15;
  store.settings.textScale = 1.3;
  store.items["term:gari"] = Core.Scheduler.newState({ today: "2026-01-01" });
  const reset = Core.resetProgress(store);
  ok(
    "reset clears progress",
    Object.keys(reset.items).length === 0 && Object.keys(reset.mastery).length === 0
  );
  ok("reset keeps preferences", reset.settings.minutes === 15 && reset.settings.textScale === 1.3);
  ok("reset keeps the pack", reset.packId === store.packId);
});

/* ---------------- session composition ---------------- */

group("Session mix", () => {
  const store = Core.createStore(Core.PACK.id);
  const q = Core.buildQueue(Core.PACK, store, { minutes: 10, grade: "all", rng: seeded(13), today: "2026-01-01" });
  const mix = Core.sessionMix(store, q.items);
  ok("a fresh session reports new words", mix.newWords > 0, JSON.stringify(mix));
  ok("a fresh session reports no review", mix.reviewWords === 0 && mix.reviewNames === 0, JSON.stringify(mix));

  q.items.forEach((item) => {
    if (item.senseId) store.items["term:" + item.senseId] = Core.Scheduler.newState({ today: "2026-01-01" });
    if (item.techId) store.items["tech:" + item.techId] = Core.Scheduler.newState({ today: "2026-01-01" });
  });
  const after = Core.sessionMix(store, q.items);
  ok("once studied, the same session reads as review", after.newWords === 0, JSON.stringify(after));
  ok("review counts the subjects", after.reviewWords >= mix.newWords, JSON.stringify(after));
});

/* ---------------- stable, scaled plans ---------------- */

group("Stable, scaled plans", () => {
  const store = Core.createStore(Core.PACK.id);
  const words = (opts) => {
    const q = Core.buildQueue(
      Core.PACK,
      store,
      Object.assign({ grade: "all", lang: "en", today: "2026-01-01" }, opts)
    );
    return q.items
      .filter((i) => i.kind === "teach_term")
      .map((i) => i.teach.word)
      .join(" ");
  };
  const a = words({ minutes: 10, seed: "s1" });
  const b = words({ minutes: 10, seed: "s1" });
  ok("the same seed gives the same plan", a === b, a + " vs " + b);
  const c = words({ minutes: 10, seed: "s2" });
  ok("a different seed gives a different plan", a !== c, a + " vs " + c);

  ok("plan size grows with the length", Core.planSize(5).words < Core.planSize(20).words, JSON.stringify(Core.planSize(20)));
  const five = words({ minutes: 5, seed: "s1" }).split(" ").filter(Boolean);
  const twenty = words({ minutes: 20, seed: "s1" }).split(" ").filter(Boolean);
  ok("a longer lesson introduces more words", twenty.length > five.length, five.length + " vs " + twenty.length);
});

/* ---------------- backup and seeding ---------------- */

group("Backup and seeding", () => {
  const store = Core.createStore(Core.PACK.id);
  const sense = Core.PACK.senses.find((s) => s.termId === "gari") || Core.PACK.senses[0];
  store.items["term:" + sense.id] = Core.Scheduler.newState({ today: "2026-01-01" });
  store.items["term:" + sense.id].history = [{ d: "2026-01-01", g: "good", s: 1.8 }];

  const compact = Core.compactProgress(store);
  ok("the compact form drops history", !compact.items["term:" + sense.id].history);
  ok("the compact form keeps the schedule", Boolean(compact.items["term:" + sense.id].due));
  ok("the compact form does not mutate the store", Boolean(store.items["term:" + sense.id].history));

  const fresh = Core.createStore(Core.PACK.id);
  ok("marking a word known seeds mastery", Core.markTermKnown(fresh, Core.PACK, "gari", "2026-01-01"));
  ok("a known word has mastery", fresh.termMastery[sense.id].recognize === 2);
  ok(
    "a known word is scheduled ahead",
    Core.daysBetween("2026-01-01", fresh.items["term:" + sense.id].due) >= 1
  );
  const tech = Core.PACK.techniques[0];
  ok("marking a technique known works", Core.markTechniqueKnown(fresh, tech.id, "2026-01-01"));
  ok("a known technique has mastery", fresh.mastery[tech.id].see === 2);
});

/* ---------------- proof: reading unseen names ---------------- */

group("Proof (reading unseen names)", () => {
  const store = Core.createStore(Core.PACK.id);
  Core.PACK.senses.forEach((sense) => {
    store.termMastery[sense.id] = { recognize: 3, produce: 3, hear: 3 };
  });
  const readable = Core.readableNames(Core.PACK, store, 2);
  const named = Core.PACK.techniques.filter((tech) => tech.kind !== "form");
  ok(
    "knowing every word makes every name readable",
    readable.length === named.length,
    readable.length + "/" + named.length
  );

  const q = Core.buildProofQueue(Core.PACK, store, { grade: "all", rng: seeded(3), lang: "en" });
  ok("a proof session has items", q.items.length > 0, String(q.items.length));
  const kinds = [...new Set(q.items.map((i) => i.kind))];
  ok(
    "proof asks you to decode, build or contrast",
    kinds.every((k) => ["decode_name", "build_name", "contrast_name"].indexOf(k) >= 0),
    JSON.stringify(kinds)
  );
  ok("proof prefers names not yet drilled", q.items.every((i) => !store.items["tech:" + i.techId]));
  ok("proof reports how many names are readable", q.readable > 0, String(q.readable));

  const decode = q.items.find((i) => i.kind === "decode_name");
  ok("a decode item builds the meaning from chips", decode && decode.chips.length >= decode.answer.length);
});

/* ---------------- say it out loud ---------------- */

group("Say it out loud", () => {
  const rng = seeded(41);
  const sense = Core.PACK.senses.find((s) => s.termId === "gari") || Core.PACK.senses[0];
  const say = Core.makeItem(Core.PACK, sense, "say_term", rng, "en");
  ok("say_term asks you to produce the word", say && say.kind === "say_term" && say.answerText === sense.word);
  ok("say_term has nothing to recognise", say && !say.choices);
  const tech = Core.PACK.techniques.find((t) => t.parts.length >= 2 && t.media.length);
  const sayName = Core.makeItem(Core.PACK, tech, "say_name", rng, "en");
  ok("say_name asks you to produce the name", sayName && sayName.answerText === tech.name);
});

/* ---------------- belt checkpoint ---------------- */

group("Belt checkpoint", () => {
  const store = Core.createStore(Core.PACK.id);
  const grade = (Core.PACK.grades[0] || {}).id || "all";
  const exam = Core.buildExamQueue(Core.PACK, store, { grade: grade, rng: seeded(7), lang: "en" });
  ok("a checkpoint has items", exam.items.length > 0, String(exam.items.length));
  ok("a checkpoint never teaches", exam.items.every((i) => i.kind.indexOf("teach") !== 0));
  ok(
    "a checkpoint sticks to its belt",
    exam.items.every((i) => !i.techId || Core.PACK.techById[i.techId].gradeId === grade)
  );
  ok("a checkpoint has a pass mark", exam.passMark > 0 && exam.passMark <= 1, String(exam.passMark));
  ok("a checkpoint is not open-ended", exam.open === false);
});

/* ---------------- first dan ---------------- */

group("First dan", () => {
  const grade = Core.PACK.grades.find((g) => g.id === "dan1");
  ok("the first dan exists", Boolean(grade));
  ok("the first dan is black", grade && grade.belt === "Black");
  ok("the first dan has stripes", grade && grade.stripes === 1);
  const danTechs = Core.PACK.techniques.filter((t) => t.gradeId === "dan1");
  ok("the first dan has techniques", danTechs.length === 21, String(danTechs.length));
  ok("every first-dan technique has frames", danTechs.every((t) => t.media.length > 0));
  ok("every first-dan technique has a source", danTechs.every((t) => t.source && t.source.url));
  ok(
    "the starter set is still kyu-only",
    !(Core.PACK.starter.techniqueIds || []).some((id) => {
      const tech = Core.PACK.techById[id];
      return tech && tech.gradeId === "dan1";
    })
  );
  const store = Core.createStore(Core.PACK.id);
  const q = Core.buildQueue(Core.PACK, store, {
    minutes: 10,
    grade: "dan1",
    rng: seeded(19),
    today: "2026-01-01"
  });
  ok("a first-dan lesson has items", q.items.length > 0, String(q.items.length));
  ok(
    "a first-dan lesson stays in the first dan",
    q.items.every((item) => !item.techId || item.termId || Core.PACK.techById[item.techId].gradeId === "dan1")
  );
  const exam = Core.buildExamQueue(Core.PACK, store, {
    grade: "dan1",
    rng: seeded(23),
    lang: "en"
  });
  ok("a first-dan checkpoint has items", exam.items.length > 0, String(exam.items.length));
  ok(
    "a first-dan checkpoint stays in the first dan",
    exam.items.every((item) => !item.techId || item.termId || Core.PACK.techById[item.techId].gradeId === "dan1")
  );
});

/* ---------------- dan ladder ---------------- */

const DAN_COUNTS = {
  dan2: { techniques: 10, forms: 2 },
  dan3: { techniques: 14, forms: 2 },
  dan4: { techniques: 12, forms: 1 },
  dan5: { techniques: 8, forms: 1 },
  dan6: { techniques: 0, forms: 1 }
};

group("Dan grades", () => {
  Object.keys(DAN_COUNTS).forEach((id) => {
    const grade = Core.PACK.grades.find((g) => g.id === id);
    if (!grade) return;
    const counts = DAN_COUNTS[id];
    ok("the " + id + " grade exists", Boolean(grade));
    ok(
      "the " + id + " has the right belt",
      grade && grade.belt === (id === "dan6" ? "Red and white" : "Black")
    );
    ok("the " + id + " is cumulative", grade && grade.cumulative === true);
    const rows = Core.PACK.techniques.filter((t) => t.gradeId === id);
    const names = rows.filter((t) => t.kind === "technique");
    const forms = rows.filter((t) => t.kind === "form");
    ok("the " + id + " has the right named count", names.length === counts.techniques, names.length + " vs " + counts.techniques);
    ok("the " + id + " has the right form count", forms.length === counts.forms, forms.length + " vs " + counts.forms);
    ok("every " + id + " row has frames", rows.every((t) => t.media.length > 0));
    ok("every " + id + " row has a source", rows.every((t) => t.source && t.source.url));
  });
});

group("Forms", () => {
  const forms = Core.PACK.techniques.filter((t) => t.kind === "form");
  if (!forms.length) return;
  ok("forms exist", forms.length === 7, String(forms.length));
  ok("forms have no parts", forms.every((t) => t.parts.length === 0));
  ok("forms have a sequence", forms.every((t) => t.sequence.length > 0));
  const form = forms.find((t) => t.id === "kata.ude-ate-jitsu-no-kata");
  ok("the ude-ate form has eight steps", form && form.sequence.length === 8, form ? String(form.sequence.length) : "none");
  const rng = seeded(31);
  const nameItem = Core.makeBuildItem(Core.PACK, form, rng, "en");
  ok("a form cannot build a name", nameItem === null);
  const proof = Core.buildProofQueue(Core.PACK, Core.createStore(Core.PACK.id), {
    grade: "dan2",
    rng: seeded(32),
    lang: "en"
  });
  ok("forms never enter the proof queue", proof.items.every((item) => item.techId !== form.id));
  const lesson = Core.buildQueue(Core.PACK, Core.createStore(Core.PACK.id), {
    minutes: 10,
    grade: "dan2",
    rng: seeded(33),
    lang: "en"
  });
  ok(
    "a dan2 lesson can ask a form sequence, not a form name",
    lesson.items.some((item) => item.kind === "step_next" && item.techId === form.id) &&
      !lesson.items.some((item) => (item.kind === "build_name" || item.kind === "decode_name") && item.techId === form.id)
  );
});

group("Cumulative grading", () => {
  const store = Core.createStore(Core.PACK.id);
  const third = Core.PACK.grades.find((g) => g.id === "dan3");
  if (!third) return;
  const below = Core.PACK.techniques.filter((tech) => {
    const grade = Core.PACK.grades.find((g) => g.id === tech.gradeId);
    return grade && grade.order < third.order;
  });
  ok("a third-dan candidate has everything below", below.length >= 133 + 12, String(below.length));
  ok(
    "the below pool includes the kyus and the first two dan",
    below.some((tech) => tech.gradeId === "5th") &&
      below.some((tech) => tech.gradeId === "dan1") &&
      below.some((tech) => tech.gradeId === "dan2")
  );
});

group("Sixth dan and start level", () => {
  const store = Core.createStore(Core.PACK.id);
  const grade = Core.PACK.grades.find((g) => g.id === "dan6");
  if (!grade) return;
  ok("the sixth dan exists", Boolean(grade));
  const rows = Core.PACK.techniques.filter((tech) => tech.gradeId === "dan6");
  ok("the sixth dan has no named techniques", rows.filter((tech) => tech.kind === "technique").length === 0);
  ok("the sixth dan has one form", rows.filter((tech) => tech.kind === "form").length === 1);
  const lesson = Core.buildQueue(Core.PACK, store, {
    minutes: 10,
    grade: "dan6",
    rng: seeded(41),
    lang: "en"
  });
  ok("a sixth-dan lesson is not empty", lesson.items.length > 0, String(lesson.items.length));
  ok(
    "a sixth-dan lesson teaches the form words and sequence",
    lesson.items.some((item) => item.kind === "teach_term") &&
      lesson.items.some((item) => item.kind === "step_next")
  );
  const exam = Core.buildExamQueue(Core.PACK, store, {
    grade: "dan6",
    rng: seeded(42),
    lang: "en"
  });
  ok("a sixth-dan checkpoint is not empty", exam.items.length >= 6, String(exam.items.length));
  const fresh = Core.createStore(Core.PACK.id);
  ok("all grades starts at the first grade for a new profile", Core.startGrade(Core.PACK, fresh) === Core.PACK.grades[0].id);
  const kyu = Core.buildQueue(Core.PACK, fresh, {
    minutes: 10,
    grade: "5th",
    rng: seeded(43),
    lang: "en"
  });
  ok(
    "a kyu lesson never contains a dan row",
    kyu.items.every((item) => !item.techId || !/^dan/.test((Core.PACK.techById[item.techId] || {}).gradeId || ""))
  );
});

/* ---------------- short sessions still close ---------------- */

group("Short sessions", () => {
  const store = Core.createStore(Core.PACK.id);
  [5, 10].forEach((minutes) => {
    const q = Core.buildQueue(Core.PACK, store, { minutes: minutes, grade: "all", rng: seeded(2), today: "2026-01-01" });
    ok("a " + minutes + "-minute session still ends by reading", q.items.some((i) => i.phase === "read"), JSON.stringify(q.phases));
  });
});

/* ---------------- correctness: mastery and scope ---------------- */

group("Mastery model", () => {
  const form = Core.PACK.techniques.find((t) => t.kind === "form");
  const tech = Core.PACK.techniques.find((t) => t.kind !== "form" && t.parts.length);
  ok("a form is solid on its two strands alone", Core.masterySolid(form, { read: 0, say: 0, see: 2, apply: 2 }));
  ok("a form is not solid without its sequence", !Core.masterySolid(form, { see: 2, apply: 1 }));
  ok("a technique needs all four strands", Core.masterySolid(tech, { read: 2, say: 2, see: 2, apply: 2 }));
  ok("a technique without production is not solid", !Core.masterySolid(tech, { read: 2, say: 1, see: 2, apply: 2 }));
});

group("Difficulty moderates the schedule", () => {
  const today = "2026-01-02";
  const hard = Core.Scheduler.grade(Core.Scheduler.newState({ difficulty: 10, today: today }), "good", today);
  const easy = Core.Scheduler.grade(Core.Scheduler.newState({ difficulty: 1, today: today }), "good", today);
  ok(
    "an easy card grows faster than a hard card",
    Core.daysBetween(today, easy.due) > Core.daysBetween(today, hard.due),
    easy.due + " vs " + hard.due
  );
  const before = Core.Scheduler.newState({ today: today });
  const after = Core.Scheduler.grade(before, "again", today);
  ok("again raises difficulty", after.difficulty > before.difficulty, String(after.difficulty));
});

group("Scope never counts a form", () => {
  const store = Core.createStore(Core.PACK.id);
  const dan6 = (Core.PACK.grades || []).find((g) => g.id === "dan6");
  if (!dan6) return;
  ok(
    "6th dan holds a form and no named techniques",
    Core.PACK.techniques.some((t) => t.gradeId === "dan6" && t.kind === "form") &&
      Core.PACK.techniques.filter((t) => t.gradeId === "dan6").every((t) => t.kind === "form")
  );
  /* Study every sense, so the only thing the old counter could still see as
     "new" is the form row itself. */
  Core.PACK.senses.forEach((s) => {
    store.items["term:" + s.id] = Core.Scheduler.newState({ today: "2026-01-03" });
  });
  ok(
    "a form is never counted as a new technique",
    Core.countNew(Core.PACK, store, "dan6") === 0,
    String(Core.countNew(Core.PACK, store, "dan6"))
  );
});

group("In-session retry", () => {
  const queue = [
    { kind: "term_meaning" },
    { kind: "term_meaning" },
    { kind: "term_meaning" },
    { kind: "term_meaning" },
    { kind: "term_meaning" }
  ];
  ok("a miss returns two or three items later", Core.retryInsertAt(queue, 0, {}) === 3, String(Core.retryInsertAt(queue, 0, {})));
  ok("a miss near the end clamps to the tail", Core.retryInsertAt(queue, 3, {}) === 5, String(Core.retryInsertAt(queue, 3, {})));
  ok("an exam never retries", Core.retryInsertAt(queue, 0, { exam: true }) === -1);
  ok("a proof never retries", Core.retryInsertAt(queue, 0, { proof: true }) === -1);
  ok("a primer never retries", Core.retryInsertAt(queue, 0, { primer: true }) === -1);
  const already = [{ kind: "term_meaning", _retried: true }];
  ok("an item is not retried twice", Core.retryInsertAt(already, 0, {}) === -1);
});

group("The map (names and words)", () => {
  const pack = Core.PACK;
  const name = Core.mapNameInfo(pack, "nage.o-soto-otoshi");
  ok(
    "a name maps to its parts in order",
    Boolean(name) && name.parts.length === 3 && name.parts.map((part) => part.word).join(" ") === "o soto otoshi",
    name ? name.parts.map((part) => part.word).join(" ") : "null"
  );
  ok(
    "each part knows how many names share it",
    Boolean(name) && name.parts.every((part) => part.sharedCount >= 1)
  );
  ok(
    "a name node carries its category and cue",
    Boolean(name) &&
      Boolean(name.categoryName) &&
      Boolean(name.cue && (name.cue.en || name.cue.es)),
    name ? name.categoryName : "null"
  );
  const form = pack.techniques.find((tech) => tech.kind === "form");
  ok("a form is not a map node", form ? Core.mapNameInfo(pack, form.id) === null : true);

  const word = Core.mapWordInfo(pack, "otoshi");
  ok(
    "a word maps to the names that use it",
    Boolean(word) &&
      word.techIds.indexOf("nage.o-soto-otoshi") >= 0 &&
      word.techIds.length >= 3,
    word ? String(word.techIds.length) : "null"
  );
  ok(
    "a word carries meaning and at least one sense",
    Boolean(word) && word.senses.length >= 1 && Boolean(word.senses[0].meaning.en || word.senses[0].meaning.es)
  );
  const uchi = Core.mapWordInfo(pack, "uchi");
  ok("a homonym lists its senses", Boolean(uchi) && uchi.senses.length >= 2, uchi ? String(uchi.senses.length) : "null");

  const found = Core.mapSearch(pack, "otoshi", "en");
  ok(
    "search finds both the word and its names",
    found.some((r) => r.kind === "word" && r.id === "otoshi") &&
      found.some((r) => r.kind === "name" && r.id === "nage.o-soto-otoshi"),
    JSON.stringify(found.slice(0, 3))
  );
  ok("empty search returns nothing", Core.mapSearch(pack, "   ", "en").length === 0);
  const scoped = Core.mapSearch(pack, "soto", "en", "5th");
  ok(
    "a scoped search only returns that belt",
    scoped.length > 0 &&
      scoped
        .filter((result) => result.kind === "name")
        .every((result) => pack.techById[result.id].gradeId === "5th"),
    JSON.stringify(scoped.map((result) => result.label))
  );
});

/* ---------------- report ---------------- */

console.log("\n" + passed + " passed, " + failed + " failed");
if (failed) {
  failures.forEach((failure) => console.error("  ✗ " + failure));
  process.exit(1);
}
