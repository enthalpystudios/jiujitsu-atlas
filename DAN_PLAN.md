# Dan Plan — the missing black-belt grades

**Status:** proposal; scope decided 2026-12-13, content not built yet
**Goal:** fill the six dan grades the atlas does not have, at the same depth as
the kyus, without pretending a phone can grade a black belt.

**Decisions already taken (2026-12-13):**

1. **1st dan first**, then 2nd–6th. The first slice is the vertical slice.
2. **Full parity with the kyus.** Every shipped dan technique gets frames, cue,
   key points, mistakes, a credited source and a share page. Every form gets a
   sequence card. No second-class “text-only” dan rows.
3. **“All grades” is a real scope**, and the learner can narrow to any single
   grade. Dan is not hidden from the atlas; the grade selector is how the
   learner chooses the level.
4. **Audio for this slice is 1st dan only** (the new atoms it uses, plus its 21
   names). 2nd–6th-dan audio follows with their content.
5. **The sources for the 1st-dan slice are already looked up.** See
   `DAN_SOURCES.md`: 21/21 named techniques have a credited video, 18 from
   Maria Merino and 3 from Kodokan/TheJudoforall.
6. **The companion book is part of the project.** See `GUIDE_PLAN.md`.

---

## 0. What is actually missing

The app covers the full kyu syllabus: **5th kyu (yellow) → 1st kyu (brown)**,
112 techniques, 8 categories, 430 frames, 124 glossary terms. That is the
federation's whole *kyu* programme.

What is missing is the other half of the grading ladder:

| | In the app today | Missing |
|---|---|---|
| Kyu | 5th, 4th, 3rd, 2nd, 1st | — |
| Dan | none | 1st → 6th dan (black belt) |
| Pre-grade | “Foundations” starter set | no white-belt chip (probably correct) |

The `README` says **“Dan material is out of scope.”** This plan is the proposal
to bring it in.

**Source of truth:** *Programa Oficial de Jiu-Jitsu — Cinturones Negros y Hojas
de Examen*, RFEJYDA, 2022:

<https://www.rfejudo.com/documentos/efn/programas/Programa-cinto-negro-1%C2%BA-a-6%C2%BA-Dan-de-Jiu-Jitsu.pdf>

Do not use the June 2026 “Contenidos de 1º a 6º Dan” circular for this app: that
one is **Judo**, not Jiu-Jitsu. The Jiu-Jitsu dan revision was still “en estudio”
in the federation's July 2026 technical-commission circular. Pin the data to the
2022 Jiu-Jitsu programme and record the syllabus version in `data.js`, so a
future revision is a content update, not a code change.

---

## 1. What each dan actually adds

This is not “six more belts of the same thing.” The content changes shape as the
grades rise.

| Grade | Belt | New named techniques | New forms / katas | What the exam becomes |
|---|---|---:|---|---|
| **1st dan** | Black, 1 stripe | 21 (8 atemi, 3 uke, 6 nage, 4 katame) | none new — all katas up to 1st dan are already in the kyu set | kihon, atemi, uke, 6 nage, 4 katame, ne-waza, one kata |
| **2nd dan** | Black, 2 | 10 (7 nage, 3 katame) | Ude Ate Jitsu no Kata, Ashi Ate Jitsu no Kata | short-distance punches, evasions, 7 nage, 3 katame, ne-waza, one kata |
| **3rd dan** | Black, 3 | 14 (3 atemi, 2 uke, 6 nage, 3 katame) | Tambo Jitsu no Kata, Tanto Jitsu no Kata | seiza attacks/defences, weapons, 6 nage, 3 katame, free work, kata |
| **4th dan** | Black, 4 | 12 (2 atemi, 2 uke, 5 nage, 3 katame) | Ne Jitsu no Kata | free defence against several ukes, weapons, free work, kata |
| **5th dan** | Black, 5 | 8 (1 atemi, 2 uke, 3 nage, 2 katame) | Kime no Kata | free work with several ukes, defence against firearms, kata |
| **6th dan** | Black, 6 | 0 | Kodokan Goshin Jutsu no Kata | a 20-minute free work plus the complete kata |

**Totals:** about **65 new named techniques** and **7 new forms**, i.e. **72 new
atlas entries**, taking the atlas from 112 to roughly **184 entries**. The number
is “about” because two items need a modelling decision:

- **Atama Waza** (“head technique”) reads as a group of head strikes, not one
  named technique.
- **Makikomi** is a family of wrapping throws, not one technique.

If both become *groups* rather than *technique* rows, the count is 62 names + 7
forms. The validator should decide this once and enforce it.

### What ships now, and what is the roadmap

**Now (the first release):** 1st dan only — 21 new names, the existing katas up
to 1st dan, the 1st-dan exam requirements, full cards, audio for the 1st-dan
names and the new atoms, and the 1st-dan chapter of the book.

**Later:** 2nd dan, then 3rd, 4th, 5th and 6th, each as its own slice. The
“all six” totals in this plan are the whole programme, not the first release.
Do not read the 65-name total as a commitment to build 2nd–6th dan now.

### The exact 1st-dan list

This is the first shippable slice and the best test of the model:

- **Atemi:** Gedan Geri, Atama Waza, Ippon Nukite, Nihon Nukite, Yonhon Nukite,
  Hiraken, Ippon Ken, Nakadaka Ippon Ken
- **Uke:** Sokutei Osae Uke, Sokuto Osae Uke, Mikazuki Geri Uke
- **Nage:** Uki Otoshi, Kata Guruma, Morote Gari, Sasae Tsurikomi Ashi,
  Ushiro Goshi, Tomoe Nage
- **Katame:** Kata Te Jime, Hiza Gatame, Mune Gatame, Yonkyo
- **Ne-waza / bunkai:** free work, not a name list
- **Kata:** any kata up to 1st dan (already in the app)

### The later lists

- **2nd dan:** Uchi Mata, Hane Goshi, Ura Nage, Yoko Guruma, Sumi Gaeshi,
  Tani Otoshi, Makikomi; Gokyo, Tsukomi Jime, Ashi Kansetsu Gatame.
- **3rd dan:** Morote Tsuki, Mae Tobi Geri, Ushiro Ura Mawashi Geri; Tetsui Uke,
  Otoshi Uke; Seoi Otoshi, Kuchiki Taoshi, Ashi Guruma, Utsuri Goshi,
  Kaiten Nage, Kani Basami; Ashi Gatame, Yubi Kansetsu, Kubi Kansetsu.
- **4th dan:** Yoko Fumikomi, Yoko Fumikiri; Kakiwake Uke, Sukui Uke; O Soto
  Guruma, Kibishu Gaeshi, Tawara Gaeshi, Ude Kime Nage, Juji Garami; Sode Guruma
  Jime, Ryote Jime, Sankaku Jime.
- **5th dan:** Yama Tsuki; Kakete, Kuzure Ashi Bo Uke; Yama Arashi, Daki Wakare,
  Hikikomi Gaeshi; Te Gatame, Sankaku Gatame.
- **6th dan:** no new names; Kodokan Goshin Jutsu no Kata only.

The official 2022 programme groups the 1st/2nd-dan nage list together, but the
two exam sheets split it: six are asked at 1st dan, seven at 2nd dan. The data
should record the **first exam where a name appears** and, separately, every
exam sheet that can ask it. That distinction matters for the grading card.

---

## 2. The content model has to change, not just grow

The current model assumes every row is a technique: it has a `literal`, it
decomposes into glossary atoms, it has frames, and mastery means read + say +
see + apply. Dan material breaks all four assumptions.

### 2.1 Grades

Add to `data.js`:

```js
{
  id: "dan1",                 // never "1st" — that is already 1st kyu
  label: "1st dan",
  belt: "Black",
  color: "#1c1c1c",
  order: 6,
  kind: "dan",                // "kyu" | "dan" | "pre"
  stripes: 1,                 // 1–6, for the chip/card
  cumulative: true,           // the tribunal may ask anything below
  syllabus: "RFEJYDA Jiu-Jitsu 2022",
  source: { url: "...pdf", page: 4 }
}
```

The six kyu grades gain `kind: "kyu"` and `stripes: 0`. The grade list order
stays 1–5 for the kyus, 6–11 for the dans. `id` is used in URLs, storage and
lesson links, so it must stay stable: `dan1`…`dan6`.

### 2.2 Techniques and forms

Every new row gains:

```js
{
  id: "nage.uki-otoshi",
  kind: "technique",          // "technique" | "form" | "group"
  grade_id: "dan1",
  examinedAt: ["dan1"],       // every sheet that can ask it
  syllabusGroup: "nage",      // the official section, which may differ from category
  literal: "uki (floating) + otoshi (drop)",
  source: { kind: "syllabus", url: "...pdf", page: 4 },
  frames: [],                 // allowed to be empty for dan
  cue: "",                    // empty is honest when there is no credited video
  key_points: [],
  mistakes: []
}
```

Forms are first-class rows but **not** ordinary techniques:

```js
{
  id: "kata.ude-ate-jitsu-no-kata",
  kind: "form",
  grade_id: "dan2",
  sequence: [ ... ],          // only where the official PDF enumerates it
  parts: []                   // a form is not a noun compound
}
```

A form has no atoms. It gets a sequence card, frames for its steps where a
credited source exists, a share page, an exam checklist row, and (optionally) a
sequence quiz. It does **not** go into the name-parsing, proof or speed pools.

### 2.3 Exam requirements, separate from techniques

A dan exam is not “know N names.” Add a per-grade `requirements` structure:

```js
requirements: [
  { id: "kihon", kind: "practice", label: { en: "Kihon", es: "Kihon" } },
  { id: "atemi", kind: "techniques", techIds: [...] },
  { id: "ne-waza", kind: "practice" },
  { id: "bunkai", kind: "practice" },
  { id: "kata", kind: "forms", techIds: ["kata.ude-ate-jitsu-no-kata"] },
  { id: "free-work", kind: "practice" }
]
```

This is the honest layer: the app can quiz the names and the kata sequence, but
it cannot tick “can defend against a knife.” The checklist says so.

### 2.4 Glossary

Dan names bring roughly **30 new atoms** (the parser will give the exact list):

`nukite`, `hiraken`, `atama`, `sokutei`, `sokuto`, `tomoe`, `sasae`, `mune`,
`yonkyo`, `gokyo`, `mata`, `hane`, `sumi`, `tani`, `makikomi`, `tsukomi`,
`tobi`, `kuchiki`, `taoshi`, `utsuri`, `kaiten`, `kani`, `basami`, `yubi`,
`kakiwake`, `kibishu`, `tawara`, `kime`, `sode`, `ryote`, `sankaku`, `yama`,
`arashi`, `daki`, `wakare`, `hikikomi`, `kakete`, `goshin`, `kodokan`, `ne`,
`tambo`, `tanto`, `katana`, `fumikomi`, `fumikiri`, `ate`.

Each needs kanji, kana, ES/EN meaning, a plain-language definition, a mnemonic,
and confusion links. The glossary is the product; do not let dan names introduce
bare transliterations with no meaning.

Some of these are already partly covered (`te`, `kubi`, `makikomi`, `gake`,
`garami` are in the slots map or glossary), so the real number will be lower.
The rule is: **no technique may decompose into an atom the glossary cannot
explain.**

---

## 3. “All it means” — every surface that changes

This is the part that makes dan a project rather than a data append.

### 3.1 `data.js`

- Add six grades, ~65 technique rows, ~7 form rows, ~30 glossary terms.
- Add `kind`, `stripes`, `cumulative`, `syllabus`, `syllabusGroup`,
  `examinedAt`, `source.page` to the relevant rows.
- Bump `meta.version`, `meta.updated`, and rewrite `meta.note`.
- Keep the five kyu grades and 112 techniques untouched; append dan after 1st
  kyu in syllabus order.
- Full parity is the content bar: every shipped dan technique has a credited
  source, a cue, key points, mistakes and frames; every form has a sequence of
  frames and a source. The exam sheet supplies **names and exam structure**, not
  execution — do not invent execution from it. If a credited source cannot be
  found, the row waits; “all of it” means all rows, not placeholder rows.
- The 1st-dan sources are already researched in `DAN_SOURCES.md` (21/21 named
  techniques). Use that ledger when filling the rows; record the exact
  `source.start` timestamp when the frames are captured.
- The kyu frame convention is three to five frames per technique. The first
  1st-dan pass used YouTube auto-thumbnails; those were rejected for throws
  because they cluster at the landing. Frames are now sampled from the source
  video in phase order (grip, kuzushi, entry, throw, control). All six dan would
  be 250–320 stills, plus roughly 8 sequence frames for each of the 7 forms.

### 3.2 `i18n.js`

- `grade.dan1` … `grade.dan6`: “1st dan · Black” / “1er dan · Negro”.
- `kyu.dan1` … `kyu.dan6`: one plain-language paragraph per grade, in the same
  voice as the kyu descriptions.
- Change `kyu.eyebrow` / `kyu.title` / `kyu.lede` from “the five kyus” to the
  full ladder. The counts in the kyu cards are derived; the prose is not.
- New strings: `grade.kyuGroup`, `grade.danGroup`, `grade.black`, `grade.stripes`,
  `dan.form`, `dan.sequence`, `dan.examOnly`, `dan.cumulative`,
  `dan.weaponsWarning`, `dan.dojoSigns`, `dan.sourceSyllabus`,
  `dan.sourceVideo`, `dan.safety`.
- Update `browse.ledeAll`, `footer.meta`, `app.tagline` and the share builder
  strings that hardcode “112”.
- ES first, then EN; Japanese stays Japanese.

### 3.3 `index.html`

- The tagline, footer and flash counter currently say 112/124. Make them derive
  from data or update to the new totals.
- The title says “todos los cinturones”; that becomes true, but only if dan is
  included.
- The grade sheet needs two groups: **Kyus** (coloured) and **Dan** (black,
  with stripe marks). A flat row of 11 chips is bad on a phone.
- The kyu guide needs a Kyu/Dan split; 11 full cards is a very long page.

### 3.4 `app.js`

- `renderBeltBar` / `beltChipsHTML`: 11 chips, grouped, with stripe marks and a
  visible border on black in the dark theme. Never colour alone.
- `renderKyuGuide`: render a requirements card for a grade with no new
  techniques (6th dan), a sequence card for forms, and the normal technique card
  for everything else.
- `gradeLabel`: the i18n key path stays `grade.<id>`; `dan1` is fine.
- **Scope is “All grades”, and the learner can narrow it.** “All grades” means
  every grade, dan included; the grade chips narrow it to one kyu or one dan.
  Because `all` is also the pool for the daily card, the lesson builder, the
  proof queue and the grading fallback, the learning surfaces need a **start
  level** when “All grades” is selected: the 5th kyu for a new profile, the
  learner's last selected grade after that, or the lowest grade with unseen
  material. Browse and Glossary can simply show everything. This gives the user
  the literal “every grade” scope without handing a day-one beginner a dan
  technique.
- `renderToday` / daily pick: with “All grades”, use the same start level as the
  lesson builder; with a single grade selected, use that grade.
- Flashcards and speed round: speed already skips rows without frames; with full
  parity the dan techniques work like the kyus. Forms stay out of speed and the
  name/flip loops; they get a sequence view instead.
- Browse/card: a dan technique uses the normal stage and notes; a form gets a
  sequence strip, its exam group, and its source.
- `formatViews` / source link: every shipped technique links to a credited video;
  a form may link to the official programme and its credited sequence source.
- Share button: a dan card shares its `t/<slug>` page like any other.

### 3.5 `learn.js`

- `PACK.grades` order: dan after kyu. `PACK.grades[0]` stays 5th kyu, so the
  “starting out” fallback and the existing tests keep working.
- `parseParts`: dan rows need a credible `literal`; forms have `parts: []`.
- Item factory: a form must not enter `decode_name`, `build_name`, `contrast_name`
  or frame-binding queues. Add a form-specific item only if a sequence exists.
- **Readiness:** forms have no parts and must not be scored as if they were
  names. Score forms on form-specific strands (recognise the form, order the
  sequence) and techniques on read / see / apply. Keep the guard so a
  partially-sourced row cannot make a whole grade look permanently fragile.
- **Cumulative grading:** a dan exam's note says the tribunal may ask anything
  up to that dan. The grading card should show two numbers: *new at this grade*
  and *everything below*. The old card's “selected belt only” count would
  understate a 1st-dan candidate by the entire kyu syllabus.
- `renderGrading` when `belt === "all"` currently falls back to the first grade;
  decide whether that stays “5th kyu” or becomes “all kyus”.
- `renderKyuGuide` / `refreshExamCounts` assume every grade has techniques;
  6th dan does not.
- Belt checkpoint: keep the name checkpoint, but for dan add a separate
  “exam requirements” view. Do not pretend the name checkpoint is the exam.
- Scope: dan must not leak into a kyu lesson, the daily pick, the proof queue or
  the starter set. Add a guard and a test.
- Storage: no migration needed for existing progress. Add `includeDan` /
  `allGrades` only if the scope decision requires it; default it safely.

### 3.6 `learn-data.js`

- Add `termExtra` for the new atoms: definition, mnemonic, confusions.
- Add families only where the ending is genuinely productive (`makikomi`,
  `basami`, `garami`, `taoshi`, `arashi`, `wakare`, `hikikomi`, `fumikomi`,
  `fumikiri`, and the form family `no-kata`). Do not make every atom a family.
- Add 3–5 grammar patterns for dan names, e.g. `X + makikomi`, `X + basami`,
  `X + taoshi`, `X + no kata`. Every example must be a real row; the validator
  already checks this.
- Add slot mappings for new body/action atoms.
- **Do not add dan names to `starter` or `primer`.** The starter is the
  pre-yellow curriculum; dan is the far end of the ladder.

### 3.7 `scripts/build-share.js` and `t/` / `w/`

- Every dan technique and form gets `t/<slug>/` and `t/<slug>/en/`, plus an
  `og.jpg`. Every new atom gets `w/<slug>/` and its English twin.
- `t/index.html` grows from 112 to ~184 rows; group the hub by grade as well as
  category so it stays browsable.
- `gradeLabel` already reads `grade.dan1` from i18n; add the keys.
- The share card is drawn from type, not frames, so it works as before. Add a
  black-belt card design with 1–6 stripe marks; check contrast in both themes.
- Forms get a sequence page and a form card, not a fake single-technique card.
- The generator's copy hardcodes “112 names” in both languages. Derive the
  number from `DATA.techniques.length` (or add a `--label` constant).
- Add a `--grade=<id>` filter so the 1st-dan slice can be generated without
  redrawing all 184 cards. A full `data.js` change otherwise makes every
  existing card look stale and triggers a full redraw.
- Commit the generated `t/` and `w/` output, as `AGENTS.md` requires.

### 3.8 Audio

`scripts/build-audio.js` collects every technique name and glossary term. For
this slice, generate audio for **1st dan only**:

- the new atoms the 1st-dan names use;
- the 21 1st-dan names.

Do not generate 2nd–6th-dan clips yet; they ship with their grades. The app's
pronunciation button keeps the device-voice fallback while a later grade is
still waiting for its clips.

### 3.9 Service worker, docs and checks

- Bump `CACHE` in `sw.js` for every shell/data change (`data.js`, `i18n.js`,
  `app.js`, `learn.js`, `learn-data.js`, `index.html`, `styles.css`, share
  output).
- `README.md`: change “112 techniques”, “all five belts”, “Dan material is out
  of scope”; explain the dan scope, the 2022 syllabus pin, the full-parity
  source bar, the safety note, and the new totals.
- `AGENTS.md`: add “a form (no parts) must not break name, proof or speed
  queues”, “a dan row without a credited source must not ship”, and “regenerate
  `t/`/`w/` after dan content”.
- `scripts/validate-learn.js`: add checks for grade `kind`/order/stripes;
  every dan technique has frames, cue, key points, mistakes and a credited
  source; every form has `parts: []`, a sequence and a source; no dan row leaks
  into `starter`; every new atom has a definition; 6th dan has requirements but
  no required techniques.
- `scripts/test-learn.js`: adjust the “knowing every word makes every name
  readable” assertion to exclude forms (they have no parts); add a form fixture;
  add a cumulative-readiness test; add a “dan does not enter a kyu lesson” test.

---

## 4. The policy that matters most

Dan content includes chokes, joint locks, **weapons** (tambo, tanto, hanbo,
katana, pistol) and defences against multiple armed attackers. Full parity means
the cards describe execution, not just names, so the source and review bar has
to be explicit.

- Every shipped technique has the same card shape as a kyu: name, translation,
  breakdown, frames, cue, key points, mistakes, source and share page.
- Every cue and mistake comes from the credited source or a named instructor.
  The official exam sheet gives the exam structure, not the execution.
- Weapon cards are reviewed by a qualified instructor and describe **wooden
  replica / dojo practice**, never something to try from a phone.
- The exam checklist is a **study aid**; the dojo signs the grade.
- Add a short `dan.safety` note and a link to the official programme.
- If a source cannot be found, the row ships later. A placeholder is worse than
  a smaller first release.

This is the one place dan differs from kyu: **not depth, but evidence.** An
empty-hand kyu technique can be sourced from a public video and reviewed in the
app. A knife-disarm cue needs a named instructor to sign it. Same card, higher
bar.

---

## 5. UX shape

### White belt?

The RFEJYDA Jiu-Jitsu ladder starts at **5th kyu (yellow)**. White is the
starting uniform, not an examined kyu in this programme, and the atlas already
models its material as the **Foundations** lesson source. A white chip in the
belt row would imply an official white-belt syllabus, an exam and a count that
the federation does not define.

If you want the visual, add a `kind: "pre"` chip labelled **“Foundations ·
pre-yellow”**, with no exam, no kyu number and no per-grade count. It should not
change the five kyu ids or the 1st-dan requirement list.

### Grade selector

- Two groups: **Kyus** (yellow, orange, green, blue, brown) and **Dan** (black,
  with 1–6 stripe dots).
- “All belts” stays, but its meaning is a decision (see §6).
- A selected dan chip shows the black dot plus “1st dan”, not just a colour.
- The phone sheet scrolls; 11 rows still fit the existing sheet pattern.

### Dan card

- The normal kyu card shape: name, translation, literal breakdown, frames, cue,
  key points, mistakes, syllabus section, examined-at grades.
- A black-belt masthead with stripes.
- A credited source video where the card has execution notes.
- Forms use a sequence card: the official steps, one frame per step where a
  source exists, and the exam group.
- Buttons: hear it, open the source, share the page.
- A short safety note on weapon and self-defence cards.

### Grading card

- “New at this grade” (e.g. 21 rows for 1st dan).
- “Everything below” (the kyu + earlier dan material the tribunal may ask).
- “Exam requirements” (kihon, atemi, uke, nage, katame, ne-waza, bunkai, kata,
  free work), with the practice rows clearly not machine-graded.
- 6th dan shows a requirements-only card: no new names, one form, one free work.

### Daily / lesson

- “All grades” is available and includes dan, but the lesson builder and daily
  card use a **start level**: 5th kyu for a new profile, the last selected grade
  after that, or the lowest grade with unseen material. Selecting “All grades”
  does not mean “start with a black-belt technique”.
- Selecting 1st dan gives a 1st-dan lesson. Selecting a kyu gives that kyu.
- Browse and Glossary show everything, as a reference should.
- A learner can always narrow the scope with one tap; the choice is remembered.

---

## 6. Decisions still needed

1. **White belt:** keep “Foundations” as a lesson source, or add a white-belt
   chip? The federation's kyu ladder starts at yellow; a white chip is a UI
   promise the syllabus does not make. Recommended: no white chip. If you want
   the visual, add a clearly non-exam “Foundations · pre-yellow” chip, not a
   sixth kyu.
2. **6th dan:** include it as a requirements-only grade (recommended; it is part
   of the official programme), or stop at 5th dan because it adds no names?
3. **Sensei review:** the 1st-dan videos are found (`DAN_SOURCES.md`), but who
   signs the cue and mistake text, especially for the three non-Maria sources?
   Full parity depends on this more than on code.
4. **Book:** route, length, progress and print are in `GUIDE_PLAN.md`; decide
   them there rather than duplicating them here.

---

## 7. Roadmap

Estimates are focused working days.

### Phase 0 — Model and audit (1–2 days)

- Add `kind`, `stripes`, `cumulative`, `syllabus`, `examinedAt`,
  `syllabusGroup`, `source.page` to the data model and validator.
- Dry-run the 1st-dan 21 names through the parser; list every unresolved atom.
  (The 2nd–6th names can be audited in the same pass, but they are not a
  release gate.)
- Decide the `Atama Waza` / `Makikomi` modelling.
- No visible change; the validator still passes on 112.

**Acceptance:** a schema note and a complete missing-atom list for 1st dan; no
UI change.

### Phase 1 — 1st dan vertical slice (4–6 days)

- Six grades in data, but only 1st dan gets content: 21 names with **full
  cards** — a credited source from `DAN_SOURCES.md`, cue, key points, mistakes
  and three to five video-sampled frames per technique.
- New atoms with definitions, mnemonics and confusions; exam requirements.
- Grade chip + grouped sheet, normal dan cards, “All grades” scope with start
  level, daily/lesson guard.
- Grading: new-at-grade and cumulative counts; form-aware scoring.
- Share pages for the 21 names and new atoms; black-belt card.
- Validator and tests for the slice.

**Acceptance:** select 1st dan, browse it, hear it, read its names, see its
frames and notes, run a lesson offline, see its exam requirements, share a card;
a 5th-kyu learner never sees it; every shipped 1st-dan row has a credited source;
`node scripts/validate-learn.js` and `test-learn.js` pass.

### Phase 2 — 2nd and 3rd dan (5–7 days)

- 24 names with full cards (~120 frames), 4 forms (Ude Ate, Ashi Ate, Tambo,
  Tanto) with sequence cards and sources.
- Weapon cards and the safety note; instructor review before shipping.
- New atoms, families, grammar patterns; audio for the new atoms and names.

**Acceptance:** 2nd/3rd dan scopes work; forms never enter name/proof/speed
queues; weapon cards carry the safety note and a credited source; share pages
exist.

### Phase 3 — 4th to 6th dan (4–6 days)

- 19 names with full cards (~95 frames), 3 forms (Ne Jitsu, Kime, Kodokan
  Goshin Jutsu) with sequence cards and sources.
- 6th dan as a requirements-only grade.
- Free-work/defence requirements, clearly not machine-graded.
- Cumulative readiness across the whole ladder.

**Acceptance:** all 11 grades render; 6th dan has no empty technique list; the
grading card is honest about what the app can and cannot verify.

### Phase 4 — Polish and publish (2–3 days)

- Full audio pass or a documented, visible TTS fallback.
- `t/`/`w/` full regeneration, hub grouping, OG cards.
- README/AGENTS/LEARNING_PLAN addendum; sw cache bump.
- Mobile pass at 200% text, dark theme, 44 px targets.
- Final validation and a content/safety review.

**Acceptance:** the shipped site has a share page for every dan name and term,
the docs match the counts, every shipped card has a source, and the checks pass.

---

## 8. Acceptance criteria for the whole project

- Every grade has a card and a reason to exist; no empty grade.
- Every shipped dan technique has frames, cue, key points, mistakes and a
  credited source, exactly like a kyu technique.
- Every form has a sequence, a source, a card and an exam row; it never enters
  the name, proof or speed queues.
- No placeholder card in a shipped grade.
- “All grades” includes dan and is selectable; the lesson builder and daily card
  still start at the learner's level rather than the first row in the pool.
- Selecting a kyu never mixes in dan; selecting 1st dan shows 1st-dan material.
- A 1st-dan candidate's readiness includes the kyu material the tribunal can
  ask, and says so.
- Forms and partial rows do not make a grade look permanently fragile.
- `t/<slug>` and `w/<slug>` exist for every new row and term; the hubs and
  counts are correct.
- `node scripts/validate-learn.js` and `node scripts/test-learn.js` pass.
- Existing kyu progress, known-list migration, shared lessons and export/import
  still work unchanged.
- The dan cards carry the syllabus source, the execution source and the safety
  note.

---

## 9. Recommendation

Ship **1st dan first, at full parity**. That means the first slice is 21 full
cards with 21 credited sources and readable phase frames, not 21 names with a promise
to add the rest later. The sources are already in `DAN_SOURCES.md`; 18 are from
Maria Merino and 3 need a Jiu-Jitsu instructor's review. “All grades” is the
default scope, with a start level so the lesson does not open on a black-belt
technique for a day-one beginner.

The companion book in `GUIDE_PLAN.md` should ship alongside it: the book explains
the ladder before the learner starts a session, and the 1st-dan chapter is the
first place the difference between a name, a technique and a grade becomes
visible.

The atlas does not need to become a black-belt course to be complete. It needs
to be honest about the difference between **reading the name of a technique**
and **being able to do it** — and dan is where that honesty matters most.
