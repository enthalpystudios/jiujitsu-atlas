# Guide Plan — the read-before-you-train book

**Status:** shipped; the guide now covers the five kyus and all six dan grades
**Goal:** a short, linear book inside the atlas that a student can read before
the first lesson: the foundations, the words that matter, how a Japanese name
works, and what each kyu and dan actually means.

---

## 0. Why a book, when the app already teaches

The learning mode is a drill: short sessions, one item at a time, retrieval
before explanation. That is the right way to *remember* a name.

It is a bad way to *understand the shape of the whole thing*. A new learner
opens the app and meets a lesson spine — Words → Combine → Techniques → Produce
→ Read — without yet knowing what a kyu is, why there are five, what a dan is,
or why `gari` and `harai` are different. The app explains each piece at the
moment it is needed; it never gives the map first.

The book is that map. It is not a second encyclopedia and not a technique
manual. It is the 20–30 minute read that makes the first lesson legible:

- what this atlas is, and what it is not;
- the dojo words a beginner hears on day one;
- the foundations (the “white belt” material);
- how a Japanese technique name is built;
- what each kyu adds;
- what each dan adds, and why black belt is a different kind of grade;
- the small set of atoms that unlock most names;
- how to use the learning mode without turning it into homework.

Read it like a small book, in order, once. Then use the app for the rest of your
life.

---

## 1. Where it lives

A real page, not a sixth tab.

- **Route:** `/guide` when served over http(s), `#guide` from `file://`, the
  same dual-mode pattern as `/teach`.
- **Not a tab.** The five-tab phone bar stays. The book is linked from:
  - the Learn dashboard, as a “Read this first” card for a new learner;
  - Settings, as “Guide”;
  - the Glossary's **Guide** half, as “Read the whole book”;
  - the primer, after “How names work”;
  - the end of a share page, as “Learn how the names work”.
- **Chapters are hash routes:** `/guide#foundations`, `/guide#kyu-5`,
  `/guide#dan-1`. Each one is linkable and shareable.
- **Bilingual:** Spanish default, English toggle, Japanese names unchanged.
  Reuse the app's language and theme preferences. No separate setting.
- **Offline and static:** `guide.html`, `guide.css`, `guide-data.js`, `guide.js`
  in the service-worker shell; bump `CACHE`. No build step, no dependency.

Why a page instead of a modal: a book needs a table of contents, chapter
progress, deep links and print. A modal is for a card, not a read.

---

## 2. The shape of the book

Ten short chapters, grouped into four parts. Each chapter is 300–800 words,
one idea per screen, with the existing frames and glossary cards linked in.

### Part I — Before you begin

**1. What this is**
The atlas teaches the Japanese names of the RFEJYDA Jiu-Jitsu syllabus, the
words they are built from, and the techniques they point at. It is a name tutor,
not a substitute for a dojo. What “solid” means, and why the app asks before it
tells.

**2. The room**
The words you hear in the first class: `rei`, `sensei`, `dojo`, `tori`, `uke`,
`kihon`, `waza`, `kata`, `randori`. Each one gets a plain-language definition,
its kanji, its kana, and one example. Every term links to its glossary card.

**3. The foundation**
The pre-yellow material the app calls **Foundations**: posture, stances,
footwork, grips, breakfalls, the first strikes and blocks. This is where the
book starts teaching names, not just listing them: `shizentai` is “natural
posture”, `zenkutsu dachi` is “front stance”, `mae ukemi` is “forward fall”.
The chapter ends with the ten starter techniques and a “start the Foundations
lesson” button.

### Part II — How names work

**4. A name is a sentence**
The slots: size (`o`, `ko`, `kuzure`), direction (`soto`, `uchi`, `mae`,
`ushiro`, `yoko`, `ura`), body (`ashi`, `te`, `ude`, `koshi`, `hiza`, `tai`),
action (`gari`, `guruma`, `harai`, `otoshi`, `gaeshi`, `gatame`, `jime`), class
(`waza`, `dachi`, `ukemi`). The particle `no`. The contrast principle: learn
`O Soto Gari` with `O Uchi Gari`, not alone. The homonyms: `uchi` strike vs
inside, `kata` form vs shoulder vs single, `uke` receiver vs block. Worked
examples from the actual atlas, with the frame.

**5. The words that unlock the most names**
The 30-atom starter set, then the next 20. Each atom: kanji, kana, meaning, one
line of memory hook, and the names it appears in. This is a reading chapter, not
a quiz; it points into the Glossary for the full card.

### Part III — The ladder

**6. The five kyus**
One section per kyu: 5th (yellow) → 1st (brown). What the grade adds, the key
words, the techniques, the kata, and what “ready for the next belt” looks like.
The counts are derived from `data.js`; the prose is curated. The existing
`kyu.*` descriptions are the seed, expanded into a chapter.

**7. The dan grades**
What a dan is; why the black belt is not “the last belt” but the start of a
different kind of study. One section per dan (1st → 6th): the new names, the
forms, the exam shape, the cumulative expectation, the weapons and self-defence
boundary. The 6th dan section is honest: no new names, one form, a free work.
Links to `DAN_PLAN.md` content and the official programme.

**8. The ladder at a glance**
One page: 5 kyu + 6 dan, the colour/stripe, the new names, the form, the exam
shape. Printable. This is the page a student photographs and keeps in the bag.

### Part IV — Using the atlas

**9. How to train with the app**
The lesson spine, the time budget, spaced review, what read / say / see / apply
mean, why production comes late, why “I don't know” is a valid answer, how the
grading card works, and what the app cannot verify. The book says plainly: the
dojo signs the grade, not the app.

**10. Start**
A short close: the three things to remember, the first lesson button, the
glossary, the share pages. No streak, no score, no “you have finished the
book” badge unless it is useful.

---

## 3. Content model

The book is content, so it gets the same treatment as `data.js`: one source,
bilingual, validated.

```js
window.ATLAS_GUIDE = {
  version: 1,
  parts: [
    { id: "before", title: { es: "Antes de empezar", en: "Before you begin" } },
    ...
  ],
  chapters: [{
    id: "foundations",
    part: "before",
    minutes: 5,
    title: { es: "La base", en: "The foundation" },
    blocks: [
      { type: "p", text: { es: "...", en: "..." } },
      { type: "h", text: { es: "...", en: "..." } },
      { type: "list", items: [{ es: "...", en: "..." }] },
      { type: "term", termId: "rei" },
      { type: "tech", techId: "kihon.ritsu-rei" },
      { type: "frame", techId: "kihon.ritsu-rei", index: 0 },
      { type: "example", name: "O Soto Gari" },
      { type: "callout", tone: "safety", text: { es: "...", en: "..." } }
    ]
  }]
};
```

- `guide-data.js` holds the prose and the block sequence.
- `guide.js` renders blocks; it resolves `termId`, `techId`, `frame` and
  `example` against `data.js`, so the book can never drift from the atlas.
- Counts and name lists in chapters 6–8 are **derived** from `data.js`, not
  typed: “21 new names” is computed, not copied.
- The kyu prose starts from the existing `kyu.*` strings, then expands. The
  dan prose starts from `DAN_PLAN.md`, then expands.
- All UI strings (next, previous, contents, minutes, print) go in `i18n.js`
  under `guide.*`; long-form prose lives in `guide-data.js`.
- Japanese stays Japanese; the book never romanises a kanji without its kana.

### Validation

Add `scripts/validate-guide.js`:

- every chapter id is unique; every part has at least one chapter;
- every `termId` resolves in `data.js`; every `techId` resolves;
- every chapter has ES and EN for every block;
- every chapter has a title and a reading time;
- every derived count matches `data.js`;
- no chapter references a technique that does not exist;
- every kyu and dan has exactly one section;
- links are internal or official sources.

Run it in the same commit as `validate-learn.js` and `test-learn.js`.

---

## 4. Reading experience

- **One idea per screen.** Max ~60 characters per line on desktop, ~45 on
  phone; generous line height. The book should feel calmer than the app.
- **A real table of contents** with part, chapter, minutes and read state.
- **Progress, not gamification.** Mark a chapter read locally; “continue
  reading”; no streak, no score, no confetti. Store under
  `jj_atlas_guide_v1`.
- **Next / previous** at the end of every chapter; the last chapter starts a
  lesson.
- **Deep links** for every chapter, and a “copy link” action.
- **Print** stylesheet for the ladder-at-a-glance page and the core words; a
  student can put it in a bag.
- **Read aloud** is optional. The app already has TTS and committed audio; a
  “listen to this chapter” button can come later. Do not block v1 on it.
- **Accessibility:** honour the app's text size and reduced-motion settings;
  semantic headings, landmarks, focus order; 200% text without loss; no
  colour-only meaning; `lang` attributes for Japanese terms; audio buttons
  labelled.
- **No auto-play, no video walls.** Frames are stills; a card link opens the
  real technique.

---

## 5. What the book is not

- **Not a second glossary.** It links to the glossary; it does not duplicate
  every term card.
- **Not a technique manual.** It explains names and shows frames; execution
  notes stay in the technique cards, with their sources.
- **Not a weapons course.** The dan chapter explains the exam shape and the
  safety boundary; weapon detail stays in the reviewed cards.
- **Not a gate.** The learner can start a lesson without reading it. The book is
  recommended, not required.
- **Not a reward system.** No badges for reading, no “book complete” streak.

---

## 6. Where it connects

- **Learn dashboard:** a “Read this first” card for a new learner; after the
  first lesson, it becomes a quiet “Guide” link.
- **Primer:** after the “How names work” primer, “Read more in the guide”.
- **Kyu guide / Glossary Guide:** “Read the whole book” from the existing kyu
  cards.
- **Dan chapters:** link to the dan scope in Learn and to the exam checklist.
- **Technique cards:** a “Read the chapter” link where a name is explained
  (`O Soto Gari` → chapter 4).
- **Inside the book:** term and technique links open the **actual app card**
  (`#word/<slug>`, `#card/<id>`), not the static share page. The share page is
  for sending to someone else; the app card is for reading and practising.
- **Share pages:** a footer link to the guide, so a shared technique can lead to
  the explanation.
- **Teach:** a teacher can send the guide link before a class.

---

## 7. Roadmap

Estimates are focused working days.

### Phase 0 — Outline and model (1 day)

- Lock the ten chapters and the block schema.
- Add `guide-data.js` skeleton and `scripts/validate-guide.js`.
- No visible change.

### Phase 1 — Shell and vertical slice (2–3 days)

- `guide.html`, `guide.css`, `guide.js`, route `#guide` / `/guide`.
- Table of contents, chapter rendering, next/prev, read state.
- Chapters 1–4: what this is, the room, the foundation, how names work.
- ES/EN; mobile; 200% text.

**Acceptance:** a new learner can read the first four chapters offline on a
phone, follow a term/technique link, and start the Foundations lesson at the
end.

### Phase 2 — The kyus and the words (2–3 days)

- Chapters 5–6, 8–10: the core words, the five kyus, the ladder at a glance,
  how to train, start.
- Derived counts and name lists.
- Print stylesheet for the ladder page.

**Acceptance:** every kyu has a section with correct derived counts; the book
reads start to finish; the print page fits one sheet.

### Phase 3 — The dan chapters (2–3 days, after `DAN_PLAN.md` Phase 1)

- Chapter 7: 1st–6th dan, exam shape, forms, weapons boundary.
- The 1st-dan section ships with the 1st-dan content; 2nd–6th follow.
- Links to the official programme and the dan checklist.

**Acceptance:** every shipped dan has a section; 6th dan is honest about having
no new names; no unsourced execution claims.

### Phase 4 — Polish (1–2 days)

- Read-aloud if it earns its place.
- Share/copy chapter links; service-worker bump; docs.
- Full validation; accessibility pass; a read-through by a beginner.

**Acceptance:** `node scripts/validate-guide.js` passes; the book is cached,
offline, bilingual and printable; a beginner can finish it in 20–30 minutes.

---

## 8. Decisions

1. **Route:** `/guide` with `#guide` fallback (recommended), or a new tab?
2. **Length:** 20–30 minutes (recommended), or a longer reference book?
3. **Progress:** mark chapters read (recommended), or no state at all?
4. **Print:** one-sheet ladder + core words (recommended), or the whole book?
5. **Read-aloud:** later (recommended), or v1?
6. **Relationship to the Glossary Guide:** the book is the linear read; the
   Glossary Guide stays the quick reference. Recommended.

---

## 9. Acceptance criteria

- A new learner can read the book start to finish in 20–30 minutes, offline, on
  a phone, in Spanish or English.
- Every kyu and dan has a section; every count and name list matches `data.js`.
- Every term and technique link resolves; every claim about a grade matches the
  official programme or the app's cards.
- The book does not duplicate the glossary or the technique cards; it links.
- It works at 200% text, with keyboard only, with a screen reader, and in print.
- `node scripts/validate-guide.js` passes.
- The service worker caches it; no console errors; the five-tab bar is
  unchanged.
