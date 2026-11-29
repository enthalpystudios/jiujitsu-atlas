# Learning Mode — design plan

**Status:** proposal, nothing built yet
**Goal:** turn the Atlas from a reference you can quiz into a tutor that teaches.

---

## Decisions locked (2026-11-29)

1. **One learner now, any martial art later.** The app stays local-first and account-free. But the learning engine is separated from the jiu-jitsu content as a **curriculum pack**: the engine knows atoms, compounds, families, grades and media; it does not know the words `gari`, `uke`, or `belt`. A second martial art is a new pack, not a fork of the engine.
2. **10 minutes by default, 5 / 15 / 20 offered.** The length is a **budget, not a countdown**. The learner sees item progress, not a clock, unless they ask for the timer. A quiet “solo uno” (one item) stays available for low-energy days.

---

## 0. The one-paragraph version

The app already contains the rarest asset in language learning: a **closed, compositional vocabulary**. Every one of the 112 technique names is built from 2–3 Japanese atoms, and 102 atoms cover all 112 names. That means we should not teach 112 labels. We should teach **name literacy** — the atoms, the grammar that joins them, and the contrast pairs that separate them — and then bind each compound to its frames. The learning mode is a spaced, adaptive path up that ladder, with the same content offered in several representations (text, audio, image, kanji) and several ways to answer (tap, type, say, do), so that dyslexia, ADHD, autism, low vision, motor impairment, memory loss, anxiety, low literacy, or a noisy gym on a phone are design constraints rather than afterthoughts.

---

## 1. What we already have (and what is missing)

### Assets

| Asset | Count | Why it matters |
|---|---:|---|
| Techniques | 112 | The full kyu syllabus, 5 belts |
| Categories | 8 | The first layer of name grammar |
| Glossary terms | 124 | 18 basics, 98 name-parts, 8 categories |
| Name parts across all names | 263 | Average 2.35 atoms per name |
| Distinct atoms actually used in names | 102 | All 112 names are fully decomposable |
| Names that are exactly 2 atoms | 74 | The compound is the core unit |
| Names that are 3+ atoms | 35 | Where grammar really shows |
| Names that are 1 atom | 3 | Rare exceptions |
| Minimal pairs (share all but one atom) | 207 | A ready-made discrimination curriculum |
| Frames | 430 | Visual anchor for every technique |
| Languages | ES / EN | Plus Japanese names |
| Audio | Browser TTS | Japanese voice when installed |

### Coverage curve (computed from `data.js`)

| Learn this many atoms | Share of all name occurrences | Techniques you can fully read |
|---:|---:|---:|
| 5 | 20.5% | 1 |
| 10 | 33.1% | 3 |
| 15 | 43.7% | 7 |
| 20 | 52.1% | 16 |
| 25 | 59.3% | 27 |
| 30 | 65.0% | 34 |
| 40 | 73.8% | 46 |
| 50 | 80.2% | 61 |
| 70 | 87.8% | 80 |
| 102 | 100% | 112 |

This is the curriculum. **Thirty atoms unlock a third of the syllabus.** Fifty unlock more than half. The learner feels that progress early, which is exactly what a long syllabus needs.

### What exists today

- Browse with search, category and belt filters, and a full technique card.
- Flashcards in two directions (name → technique, technique → name) and a vocabulary deck.
- A speed round (multiple choice, name ↔ picture, technique or term).
- Training rounds (the physical class drill).
- A glossary with words, families, and a tickable kyu checklist.
- A daily “Today” card (one word, one technique).
- Bilingual UI, Japanese TTS, offline service worker, installable PWA.

### What is missing

- “Known” is a **boolean per technique**, self-reported. There is no term-level memory, no schedule, no decay.
- No **production**: you can recognise a name but never have to produce one.
- No **name grammar**: the app shows the literal breakdown, but never teaches the pattern.
- No **mastery definition**: one tap on “Me la sé” equals mastery.
- No **adaptive difficulty**, no error diagnosis, no calibration.
- No **accessibility layer** beyond responsive layout and dark mode.

---

## 2. The core idea: a name is a sentence, not a label

Japanese technique names are noun compounds. They are not arbitrary. Once you see the slots, an unfamiliar name becomes readable.

### The slots

| Slot | Common atoms | What it tells you |
|---|---|---|
| Size / degree | `o` (major), `ko` (minor), `kuzure` (modified) | How big or altered |
| Direction | `soto` (outside), `uchi` (inside), `mae` (front), `ushiro` (back), `yoko` (side), `ura` (reverse) | Where the action goes |
| Body / object | `ashi` (foot/leg), `te` (hand), `ude` (arm), `eri` (collar), `hiza` (knee), `koshi` (hip), `tai` (body) | What is involved |
| Action | `gari` (reap), `guruma` (wheel), `harai` (sweep), `otoshi` (drop), `gaeshi` (reversal), `gatame` (hold), `jime` (choke), `tsuki` (thrust), `uchi` (strike), `geri` (kick) | What happens |
| Class suffix | `waza` (technique), `dachi` (stance), `ukemi` (breakfall) | What kind of thing it is |

### Worked examples

- **O Soto Gari** = `o` (major) + `soto` (outside) + `gari` (reap) → major outside reap.
- **Ko Uchi Gari** = `ko` (minor) + `uchi` (inside) + `gari` (reap) → minor inside reap.
- **De Ashi Harai** = `de` (advancing) + `ashi` (foot) + `harai` (sweep) → advancing foot sweep.
- **Kesa Gatame** = `kesa` (scarf) + `gatame` (hold) → scarf hold.
- **Kata Juji Jime** = `kata` (single/shoulder) + `juji` (cross) + `jime` (choke) → single cross choke.

### The contrast principle

Teach **pairs**, not items. `O Soto Gari` and `O Uchi Gari` are one lesson, not two. `Mae Ukemi` and `Ushiro Ukemi` are one lesson. The data yields **207 minimal pairs** automatically, so the app can always ask “which one is outside?” instead of “what is this?”.

### Two cautions

1. **Etymology is a memory hook, not the technique.** “Scarf hold” helps you remember the shape; it does not teach you to hold someone. Every name lesson must link to the frames and the cue.
2. **Homonyms must be sense-tagged.** `uchi` can mean *strike* or *inside*; `kata` can mean *form*, *shoulder*, or *single*; `uke` is both *the receiver* and *to receive*. The learning unit is a **sense** (word + meaning + kanji + context), never a bare string. The current `glossaryForWord` already resolves most of this; the learning layer must carry the sense explicitly.

---

## 3. The learning ladder

Seven levels. Each level has an observable exit criterion, not a “watched the video” criterion.

| Level | The learner can… | Example item | Exit criterion |
|---|---|---|---|
| **L0 Orientation** | Say what a name is and what the 8 categories do | “Which of these is a throwing technique?” | 8/8 categories |
| **L1 Atom recognition** | Recognise an atom and its meaning | `gari` → “reap” | 90% on 10 atoms, 2 sessions apart |
| **L2 Atom production** | Produce the atom from meaning | “reap” → `gari` | 80% typed/spoken |
| **L3 Name parsing** | Split a real name and gloss each part | `O Soto Gari` → major + outside + reap | 3 names parsed unaided |
| **L4 Name building** | Build a name from its meaning | “minor inside reap” → `Ko Uchi Gari` | 3 names built from chips, then typed |
| **L5 Technique binding** | Match name ↔ frames and recall one cue | frame → `Kesa Gatame` | 80% on 10 techniques |
| **L6 Discrimination** | Choose between minimal pairs and explain why | `O Soto Gari` vs `O Uchi Gari` | 90% on contrast sets |
| **L7 Application** | Use the name on the mat: drill, self-check, teach | log 3 rounds, explain the name to a partner | Coach/self sign-off |

**Gates are soft.** The app recommends the next level and shows why; it never locks a learner out. Adults with prior knowledge should be able to test out; beginners should be able to jump ahead if they want. Autonomy is a motivational need, and hard gates are an accessibility barrier.

---

## 4. What “mastery” means

Replace the boolean with **four strands per technique**:

| Strand | Question | Evidence |
|---|---|---|
| **Read** | Can you parse the name into atoms? | Parse item, cloze |
| **Say** | Can you produce the name from the meaning? | Typed/spoken production |
| **See** | Can you recognise the technique from a frame? | Frame → name |
| **Apply** | Can you recall a cue, mistake, or next step? | Cue recall, self-check, practice log |

A technique is **mastered** when all four are at least “stable” and have survived a delayed review (7+ days). Until then it is “learning”. This is more honest than “known”, and it gives the dashboard something meaningful to show.

Atoms have three strands: recognise, produce, hear.

---

## 5. The engine

### 5.1 Item, not card

A card is a thing you flip. An item is a **question with a diagnosed answer**. Every item carries:

```js
{
  id: "parse:o-soto-gari",        // stable, language-independent
  kind: "name_parse",             // one of the catalogue in §6
  level: 3,                       // ladder level
  prompt: { text, media, audio },
  answer: { value, aliases },
  choices: [...],                 // for recognition items
  senses: ["o", "soto", "gari"],  // what it trains
  techId: "nage.o-soto-gari",
  prerequisites: ["sense:o", "sense:soto", "sense:gari"],
  feedback: { correct, wrong, contrast, link },
  accessibility: { audioFirst, noTyping, noTimer, ... }
}
```

Items are **generated** from the data, not hand-written 500 times. A factory takes a technique, its parsed slots, the learner’s state, and the target level, and returns the next item.

### 5.2 Knowledge graph

- **Nodes:** term sense, compound name, technique, family.
- **Edges:** `requires` (atom → compound → technique), `contrasts` (minimal pair), `belongs_to` (technique → family), `uses` (technique → atom).
- The graph drives prerequisites, distractor selection, and the “map” view.
- Families are curated once (gari, guruma, harai, otoshi, gatame, jime, kansetsu, ukemi, uke, atemi, …); everything else is derived.

### 5.3 Scheduler

Use **FSRS-lite** (a small, dependency-free implementation of the Free Spaced Repetition Scheduler idea), not a fixed Leitner box. Per item:

- `stability` (days until recall probability drops),
- `difficulty`,
- `due`,
- `reps`, `lapses`, `lastGrade`,
- a short history for calibration.

Grades: **Again / Hard / Good / Easy**, but the UI defaults to **three buttons** (Otra vez / Bien / Fácil) because four is a fine-grained judgement many learners cannot make reliably. Confidence (“guess / fairly sure / sure”) is captured separately and used to detect illusions of knowing.

Rules:

- Daily caps: `20 reviews + 5 new` by default; configurable; **no backlog avalanche**.
- Leeches (8+ lapses) are suspended from the queue and shown in a “needs a different approach” list with a card, a mnemonic, and a human explanation.
- Reviews are due by **day**, not by minute. “Tomorrow” is a valid answer.
- A failed item comes back in the same session after 2–3 other items, then tomorrow.

### 5.4 Queue builder

A session is built from, in order:

1. **Due reviews** (oldest first, but interleaved by level).
2. **Weak items** (recent lapses, low stability).
3. **New atoms** (prerequisite-ready only).
4. **New compounds** that use today’s atoms.
5. **One binding item** (frame ↔ name) for each new compound.
6. **One contrast item** for each new compound.

Then the queue is **interleaved**: no more than two items of the same kind or family in a row. Early exposure may be blocked (three items on the same atom) to build a base; the app switches to interleaving once the atom is “learning-stable”.

### 5.5 Adaptive scaffolding

The same skill can be asked at different difficulties:

| Rung | Item shape | When |
|---|---|---|
| 1 | 4-choice recognition, answer visible in the card | First exposure, high anxiety, memory support |
| 2 | 2-choice discrimination | After one correct |
| 3 | Cloze with word bank | After two correct |
| 4 | Type the answer, spelling-tolerant | After three correct |
| 5 | Free production / teach-back | Mastery check |

Move **up** after two consecutive correct, **down** after one error. Never shame the drop; frame it as “let’s make it easier for a moment”.

### 5.6 Feedback

Immediate, specific, and contrastive:

- Show the correct answer and the atom breakdown.
- If wrong, show **why the chosen answer is wrong**: “You chose *O Uchi Gari*. `uchi` is inside; this technique goes outside (`soto`).”
- Link to the technique card and the frame.
- Speak the name if audio is on.
- Never a bare red X. Use “not yet” and the explanation.

### 5.7 Session shapes

- **5 / 10 / 15 / 20 minutes** — the picker; **10 is the default**. The number is a time budget, not a countdown. The queue is trimmed to fit and always finishes the current item.
- **Solo uno** — a single item, for low energy, fatigue, or “just open the app” days. Not a failure state.
- **Exam** — a belt checkpoint using the kyu checklist, no hints, optional.
- **Free practice** — pick a level, family, or exercise type; no scheduling.
- **Class mode** — a coach assigns a family; learners do the same 10-minute loop. Later, not v1.

### 5.8 Persistence

- One versioned key: `jj_atlas_learn_v1`.
- Export / import JSON (file or clipboard). Local-first, no account.
- Migrate the existing `jj_atlas_known` map into “seen, not mastered” so nothing is lost.
- If storage is unavailable, run in memory and say so once.

---

## 6. Exercise catalogue

The point of this list is coverage, not shipping all of it. **Ship six, design for forty.** Every exercise below maps to a learning capability and has an accessibility fallback.

### A. Recognition (receptive)

| ID | Exercise | Trains | Unlock | Accessibility fallback |
|---|---|---|---|---|
| R1 | Term → meaning (4-choice) | Recognition | L1 | Audio prompt; 2 choices |
| R2 | Meaning → term (4-choice) | Recognition | L1 | Audio answers |
| R3 | Audio → term | Listening, pronunciation | L1 | Captions on demand |
| R4 | Audio → meaning | Listening comprehension | L2 | Transcript |
| R5 | Kanji → reading | Reading (optional track) | L2 | Romaji always available |
| R6 | Kanji → meaning | Reading | L2 | Furigana/kana |
| R7 | Name → category | Classification | L0 | Icon + colour + label |
| R8 | Name → belt | Syllabus orientation | L0 | Text label, not colour only |
| R9 | Name → frame (grid) | Binding | L5 | Audio description of frames |
| R10 | Frame → name (grid) | Binding | L5 | Text description prompt |
| R11 | Name → literal translation | Comprehension | L3 | Word bank |
| R12 | Highlight the atom that means X | Segmentation | L3 | Tap the chunk; no drag |
| R13 | Match pairs (term/meaning, name/frame) | Recognition, low stakes | L1 | Tap-to-pair, keyboard |
| R14 | Odd one out | Discrimination | L6 | Explain after |

### B. Production (expressive)

| ID | Exercise | Trains | Unlock | Accessibility fallback |
|---|---|---|---|---|
| P1 | Type the term from meaning | Recall, spelling | L2 | Word bank; voice input; spelling-tolerant |
| P2 | Type the meaning from term | Recall | L2 | Keyword matching; accept synonyms |
| P3 | Type the name from English | Production | L4 | Chips first; then type |
| P4 | Build the name from chips | Grammar, order | L4 | Tap to append, no drag |
| P5 | Cloze the name | Grammar, retrieval | L3 | 2-choice cloze |
| P6 | Translate the name in your own words | Comprehension | L3 | Speak; audio answer accepted |
| P7 | Say the name | Pronunciation | L2 | Self-report if no ASR; never penalise accent |
| P8 | Write/say the cue from a frame | Application | L5 | Bullet prompts; voice |
| P9 | List techniques that use an atom | Networked recall | L6 | “Pick 3” from a bank |
| P10 | Correct the corrupted name | Error detection | L6 | Highlight the wrong chip |
| P11 | Teach-back prompt | Elaboration | L7 | Record audio; no typing |

### C. Discrimination and transfer

| ID | Exercise | Trains | Unlock | Accessibility fallback |
|---|---|---|---|---|
| D1 | Minimal-pair choice | Fine discrimination | L6 | 2 choices, then explain |
| D2 | Which technique is this? (near-miss options) | Binding | L5 | Frames, not text |
| D3 | Spot the wrong translation | Error detection | L6 | One wrong, one right |
| D4 | Spot the wrong frame order | Sequencing | L5 | Tap to reorder |
| D5 | Sort into families | Classification | L6 | Two bins at a time |
| D6 | Predict the meaning of an unseen compound | Transfer / generation | L6 | Hint: show atoms |
| D7 | Which does not belong? | Analysis | L6 | Explain after |
| D8 | Same atom, different sense (`uchi`, `kata`) | Homonym awareness | L6 | Context sentence |

### D. Physical / embodied

| ID | Exercise | Trains | Unlock | Accessibility fallback |
|---|---|---|---|---|
| V1 | Frame sequencing | Procedural memory | L5 | Tap, not drag |
| V2 | Video timestamp match | Observation | L5 | Transcript |
| V3 | Practice log (reps, rounds, RPE) | Deliberate practice | L7 | Voice note; one tap |
| V4 | Self-check rubric (kuzushi / tsukuri / kake) | Metacognition | L7 | 3 emoji/sliders |
| V5 | Partner drill card | Social learning | L7 | Printable |
| V6 | “Find it on the mat” homework | Transfer | L7 | Photo/voice evidence |

### E. Meta / affective

| ID | Exercise | Trains | Unlock | Accessibility fallback |
|---|---|---|---|---|
| M1 | Confidence rating before reveal | Calibration | L1 | 3 buttons, no numbers |
| M2 | Calibration chart (“sure but wrong”) | Metacognition | L3 | Plain-language summary |
| M3 | Session reflection (“one thing that clicked”) | Reflection | L1 | Emoji + optional note |
| M4 | “What you learned today” summary | Consolidation | L1 | Audio read-out |
| M5 | Next-review preview | Planning, time blindness | L1 | “Tomorrow, 3 cards” |

**Recommended first six:** R1, R2, R3, R9, R10, P4. That is recognition, listening, binding, and one act of production — enough to prove the loop.

---

## 7. Accessibility and different learners

### 7.1 Principles

1. **Universal Design for Learning**, not a separate “special” mode: multiple means of representation, action/expression, and engagement.
2. **Curb-cut effect:** captions help in a noisy gym, large targets help with gloves, audio helps with dyslexia, plain language helps everyone.
3. **Preferences, not diagnoses.** Profiles are presets, never labels. No medical claims, no “we detected dyslexia”.
4. **Adjust the challenge, not the expectation.** Everyone can reach mastery; the route and the time vary.
5. **No learning-styles matching.** Offering visual/audio/text options is good; claiming a learner “is a visual learner” is not supported and can narrow them.
6. **The learner controls the pace.** Timers, scores, streaks, and sound are opt-in.

### 7.2 Profiles (presets, all editable)

| Profile | Defaults it changes |
|---|---|
| **Standard** | 5-min session, 4-choice, sound on, motion on |
| **Dyslexia** | Lexend/Atkinson font, 1.6 line height, 0.04em letter spacing, left-aligned, audio-first, syllable chunks, word bank, no spelling penalty, no timer |
| **Focus (ADHD)** | 2-min sessions, one item per screen, visible progress, optional timer, immediate feedback, no backlog, “resume where you left off” |
| **Sensory-low (autism)** | No confetti, no sudden sound, reduced motion, predictable session preview (“10 cards, ~4 min”), explicit rules, calm palette |
| **Low vision** | 200% text, high contrast, large targets, audio descriptions, screen-reader-first layout |
| **Motor / one-hand** | Tap-only (no drag/swipe required), 56 px targets, keyboard/switch access, undo, no timed tapping |
| **Memory support** | Errorless learning, show-answer-first, shorter intervals, cue cards, session summary, “show me” always available |
| **Low-anxiety** | Hide scores, hide streak, no timer, unlimited retries, “not sure” option, private mode |
| **Kids** | Shorter sessions, stickers, characters, no leaderboards, grown-up gate for settings |
| **Coach** | Assignment view, weak-atom report, printable drill card, export |

### 7.3 Condition-by-condition matrix

| Learner / barrier | Design response | Exercise adaptation |
|---|---|---|
| **Dyslexia** | Dyslexia-friendly font, spacing, short lines, no justification, no all-caps; audio for every prompt; chunk names into syllables (`o-so-to-ga-ri`); colour-code morphemes | Prefer R1/R3/R9/R10; typing optional; spelling-tolerant matching; extra time |
| **Dysgraphia** | No handwriting; voice input; tap-to-build | P1/P3 accept speech or chips; no free-text requirement |
| **Dyscalculia** | Avoid percentages and countdowns as primary feedback; show “words learned”, not “78%” | No speed scoring by default; progress as a path |
| **ADHD** | Micro-sessions, one task per screen, immediate feedback, novelty rotation, visible “done” state, no infinite scroll, forgiving streaks | 2-min shape; 5–8 items; optional timer; “start now” button |
| **Autism** | Predictability, explicit session preview, literal language, no surprise sounds/confetti, sensory controls, clear exit | Same order every time if wanted; no social leaderboard; “why this card?” explanation |
| **Auditory processing** | Captions/transcripts, slower TTS, repeat button, visual cue | R3/R4 always offer text; never audio-only for assessment |
| **Blind / low vision** | Semantic HTML, labelled controls, audio descriptions of frames, high contrast, 200% zoom, focus management | Audio-first mode; R9/R10 become “describe the frame”; keyboard shortcuts |
| **Deaf / hard of hearing** | Visual timer, captions, text alternatives, vibration/haptics | No audio-only questions; pronunciation is optional, not graded |
| **Motor impairment / tremor** | Large targets, no drag, no swipe-only, keyboard/switch, undo, sticky buttons | Tap-to-select; voice input; no timed tapping |
| **Chronic pain / fatigue / brain fog** | Short sessions, save state, “one card is enough”, no penalty for stopping | 2-min shape; review-only days; no backlog |
| **TBI / memory impairment** | Errorless learning, cueing, repetition, spaced intervals, session summary, external memory (export/print) | Show answer → immediate re-test; recognition before recall |
| **Aphasia / language disorder** | Plain language, pictures, yes/no, audio, bilingual | Recognition and matching; avoid open production until ready |
| **Intellectual disability** | One concept per screen, concrete examples, repetition, positive specific feedback | R1/R2/R13; word bank; no jargon |
| **Anxiety / OCD / trauma** | Private by default, no public scores, no streak loss, “I’m not sure”, pause/exit always visible, no buzzer | Hide timer and score; unlimited retries; calm feedback |
| **Depression / low motivation** | Tiny defaults, “just one”, gentle return, no shame for gaps | 2-min session; “welcome back” not “you broke your streak” |
| **Colour vision deficiency** | Never colour-only: belt names + patterns + labels | Category chips use icon + text |
| **Photosensitivity / migraine** | Reduced motion, no flashing, warm/dim theme, no auto-play video | Static frames; manual “play” |
| **Older adults** | Larger text, clear labels, no gesture-only, slower pacing | Standard + text size; no timed default |
| **Children** | Short, playful, concrete, safe, no ads, no public profiles | Stickers; 3-item sessions; grown-up settings |
| **Non-native speakers / low literacy** | Bilingual UI, plain language, images, audio, glossary of UI words | Recognition first; translated instructions; no idiom |
| **Situational** (mat, gloves, sunlight, noise) | One-handed, high contrast, offline, big targets, captions | Audio + large tap targets; resume later |

### 7.4 Global settings (the accessibility layer)

- Text size (100–200%), font (standard / dyslexia-friendly), line height, letter spacing.
- Theme (auto / light / dark / high contrast), reduce motion, reduce transparency.
- Sound on/off, TTS voice and rate, captions/transcripts, haptics.
- Input: tap / type / speak / keyboard / switch; one-handed mode.
- Timers: off / gentle / visible; score visibility; streak visibility.
- Language: ES / EN; romaji / kana / kanji display; furigana.
- Session length and daily cap; “no backlog” toggle.
- Errorless mode; show-answer-first; confidence ratings.
- Export / import / reset.

### 7.5 Content accessibility

- Alt text for every frame, written as a technique description, not “image 1”.
- Audio description track for the frames (optional, TTS-generated from the alt text).
- Plain-language cue and mistake text (the current text is good; keep it short).
- Captions for any future recorded audio.
- Colour + label for belts and categories.
- A short “how this app works” page in plain language, with audio.

### 7.6 What not to do

- Do not force a timed test as the default.
- Do not use red X, buzzers, or “wrong!” in a harsh voice.
- Do not encode meaning in colour alone.
- Do not require drag, swipe, or precise tapping.
- Do not punish a broken streak or an empty backlog.
- Do not claim to diagnose or “fix” a condition.
- Do not invoke learning styles as science.
- Do not ship 43 exercise types at once. Six done well beat forty half-done.

---

## 8. Architecture in this repo

### 8.1 Files

```
learn.js          engine + UI (scheduler, graph, item factory, session, views)
learn-data.js     curated overlay: families, senses, mnemonics, confusables, grammar
learn.css         learning-specific styles (or a section in styles.css)
```

Load order in `index.html`:

```html
<script src="data.js"></script>
<script src="i18n.js"></script>
<script src="learn-data.js"></script>
<script src="app.js"></script>
<script src="learn.js"></script>
```

`app.js` exposes a tiny bridge at the end:

```js
window.ATLAS_APP = { speak, speakButton, kanaFor, pick, t, openCard, setView, escapeHtml };
```

`learn.js` uses the bridge instead of duplicating the speech engine, the kana map, or the card modal. No build step, no dependencies.

### 8.2 Data additions

| Field | Where | Derived or curated |
|---|---|---|
| `slots` (structured name parts) | computed | Derived from `literal` |
| `senses` (word + meaning + kanji + context) | `learn-data.js` | Curated for homonyms (`uchi`, `kata`, `uke`) |
| `family` (gari, guruma, gatame, …) | `learn-data.js` | Curated, ~15 families |
| `confusables` | computed + curated | Derived from minimal pairs; curated for false friends |
| `mnemonic` | `learn-data.js` | Curated, one line per core atom |
| `kana` | computed | Derived with the existing romaji→hiragana map |
| `audio` | optional | Recorded files later; TTS now |
| `grammar` patterns | `learn-data.js` | Curated, ~10 patterns |
| `prerequisites` | computed | Derived from the graph |

Do **not** edit the 344 KB `data.js` by hand. A derived layer keeps the content source clean and the diff small.

### 8.3 Storage schema

```js
"jj_atlas_learn_v1": {
  version: 1,
  items: {
    "sense:gari": { stability: 4.2, difficulty: 5.1, due: "2026-12-02", reps: 3, lapses: 0, last: "good" }
  },
  mastery: {
    "tech:nage.o-soto-gari": { read: 2, say: 1, see: 2, apply: 0 }
  },
  settings: { profile: "standard", textSize: 1, reduceMotion: false, ... },
  stats: { sessions: 12, minutes: 64, lastSession: "..." }
}
```

- Migrate `jj_atlas_known`: each known technique becomes `see: 1`, `read: 0`, `say: 0`, `apply: 0` — “seen”, not “mastered”.
- Export/import is a JSON file with the same shape.
- Never store PII. No account, no server.

### 8.4 Routing

- `#learn` — dashboard (continue, due, new, streak, “5 minutes”).
- `#learn/session` — the item loop.
- `#learn/map` — the skill tree (atoms → families → techniques).
- `#learn/review` — due queue.
- `#learn/settings` — accessibility and schedule.
- `#card/<id>` — existing technique card, linked from feedback.

The current **Today** view becomes the dashboard’s top card, not a separate destination. Keep the daily word/technique; add “continue learning” and “due today”.

### 8.5 i18n

- All new strings in `i18n.js`, ES first.
- Item content uses the existing `_es` fields.
- Japanese stays Japanese; add a pronunciation respelling for English speakers (`oh soh-toh gah-ree`) as an option, not a replacement.
- Item IDs are language-independent.

### 8.6 Offline

- Add `learn.js`, `learn-data.js`, `learn.css` to the service worker `CORE` list.
- Bump `CACHE` (`jj-atlas-v29` → `v30`).
- Cache frames on demand as today.
- Audio: TTS is offline if the voice is installed; recorded audio would need explicit caching. Do not block the MVP on recorded audio.

### 8.7 Performance

- The graph is built once at load (112 techniques × ~2.35 parts = trivial).
- Items are generated on demand.
- No preloading of all frames.
- The scheduler is arithmetic, not a library.

---

## 9. Roadmap

Estimates are focused working days, not calendar promises.

### Phase 0 — Content foundation (1–2 days)

- Derive `slots` for all 112 techniques; validate 100% coverage.
- Curate 15 families and the 10 grammar patterns.
- Sense-tag the homonyms.
- Write the 30 core mnemonics (one line each).
- Add `learn-data.js` and a `validate-learn-data.js` check.
- **Acceptance:** every technique has slots, family, and at least one contrast partner; no unresolved atom.

### Phase 1 — MVP loop (4–6 days)

- Learn tab + dashboard + 5-minute session.
- Six item types: R1, R2, R3, R9, R10, P4.
- FSRS-lite, 3 grades, confidence.
- Mastery 0–3 per technique.
- Local persistence + export/import + migration.
- **Acceptance:** a new learner can complete a 10-minute session (5 / 15 / 20 also work), learn atoms, parse names, bind techniques, and see tomorrow’s review — offline, on a phone.

### Phase 2 — Compounds and discrimination (3–5 days)

- R11, R12, P3, P5, D1, D2, D5.
- Minimal-pair engine (207 pairs).
- Family map.
- Error diagnosis and contrastive feedback.
- **Acceptance:** the app can run a 10-minute session on `gari` vs `guruma` vs `harai` and explain every wrong answer.

### Phase 3 — Accessibility layer (3–5 days)

- Profiles, settings, text scaling, dyslexia font, reduced motion, high contrast.
- Audio-first mode, captions/transcripts, alt text for frames.
- Keyboard/switch navigation, one-handed mode, no-drag alternatives.
- Errorless mode, hide scores, no-backlog.
- **Acceptance:** complete a session with keyboard only, with a screen reader, at 200% zoom, and with sound off.

### Phase 4 — Map, coach, physical (2–4 days)

- Skill-tree map with mastery colours + labels.
- Practice log and self-check rubric.
- Coach view: assign, weak atoms, printable card.
- Exam checkpoint per kyu.
- **Acceptance:** a coach can assign a family and see a learner’s weak atoms without an account.

### Phase 5 — Polish and validation (ongoing)

- Content review with a sensei.
- Usability tests with 5–8 learners, including at least two with dyslexia/ADHD and one screen-reader user.
- Tune intervals, session length, and difficulty.
- Recorded audio if warranted.

---

## 10. Measurement

### Learning

- **Delayed retention:** % of atoms/techniques correct at 7 and 30 days.
- **Production accuracy:** typed/spoken names correct without hints.
- **Minimal-pair error rate:** the clearest signal that discrimination is working.
- **Time to first produced name:** the “aha” metric.
- **Calibration:** correlation between confidence and correctness.
- **Transfer:** accuracy on compounds not directly studied but composed of known atoms.

### Product

- Session completion, return rate, drop-off point, “I’m stuck” taps.
- Time per session (not time-on-app as a goal).
- Backlog size (should stay near zero).
- Export/import usage.

### Accessibility

- Keyboard-only task success.
- Screen-reader task success.
- 200% zoom without loss.
- Contrast ratios.
- Reduced-motion compliance.
- Cognitive walkthrough with a plain-language checklist.

### Guardrails

- Optimise **retention per minute**, not engagement per session.
- No dark patterns, no streak guilt, no public comparison by default.
- Local-only analytics; optional anonymous export.

---

## 11. Risks and open decisions

| Risk | Mitigation |
|---|---|
| Etymology oversimplifies a technique | Every name lesson links to frames + cue; add a one-line “this is a memory hook” note |
| Homonyms teach the wrong sense | Sense-tagged items; context sentences; `uchi`/`kata`/`uke` reviewed by a sensei |
| Too many exercise types dilute quality | Ship six; add one per phase behind a flag |
| Timers and scores create anxiety | Off by default in learning mode; the existing speed round stays a separate game |
| Japanese TTS is inconsistent | Offer repeat/rate; add recorded audio later for the core 30 |
| Romaji dependency blocks kana learning | Kana is an optional track, not a gate |
| Backlog avalanche | Daily cap + no-backlog mode + “review-only” days |
| Content errors | Validate against the syllabus; sensei review; show source links |
| Scope creep | Phase gates; MVP acceptance criteria; no coach view before Phase 4 |
| Accessibility done late | Phase 3 is not optional; build semantics and settings from Phase 1 |

### Decisions I need from you

1. **Audience:** just you, your students, or a public app? This changes the coach view and the tone.
2. **Default session:** 2, 5, or 10 minutes?
3. **Grading:** three buttons or four?
4. **Gates:** recommend the next level, or lock it?
5. **Audio:** browser TTS for now, or record the core 30 names?
6. **Gamification:** none, light (streak/stickers), or full?
7. **Kana/kanji:** optional track, or part of the core path?
8. **Coach/sharing:** needed in v1, or later?

---

## 12. Recommended first slice

If we build one thing next, build this:

**A 10-minute “Learn” session with six item types, FSRS-lite, and three accessibility toggles.**

1. New **Learn** tab; Today becomes its dashboard.
2. Session length: **5 / 10 (default) / 15 / 20**, plus “solo uno”. A 10-minute session is roughly 18 items: ~5 warm-up reviews, ~6 new-atom/compound items, ~5 interleaved items, ~2 closing/production items.
3. Items: R1 (term→meaning), R2 (meaning→term), R3 (audio→term), R9 (name→frame), R10 (frame→name), P4 (build the name from chips).
4. Scheduler: FSRS-lite, Again/Bien/Fácil, confidence, daily cap.
5. Mastery: read/say/see/apply, 0–3.
6. Settings: text size, reduced motion, hide scores.
7. Export/import JSON; migrate `known`.
8. Seed with the top 10 atoms and 10 techniques from the 5th kyu.

**Why this slice:** it uses only existing content, proves the core loop, and produces the data we need to tune the rest. It does not need recorded audio, a coach view, or all 43 exercises.

**Acceptance:** on a phone, offline, a beginner can open the app, run a 10-minute session, learn atoms, read names, match techniques to frames, and be told what to review tomorrow — without a single “flip the card and self-report” step.

---

## 13. Implementation plan — Phase 0 + Phase 1

### 13.1 The pack contract (why this is reusable beyond jiu-jitsu)

The engine must never contain the words `gari`, `uke`, `belt`, or `Japanese`. A martial art supplies a **pack**; the engine supplies the loop.

```js
{
  id: "rfejyda-jiujitsu",
  name: "Jiu-Jitsu Name Atlas",
  version: 1,
  locale: { default: "es", supported: ["es", "en"] },

  // All optional: a text-only, belt-less art still works.
  grades: [{ id, label, short, color, order }],
  categories: [{ id, name, name_es, color, description }],

  terms: [{
    id: "gari",                    // stable, pack-scoped
    term: "Gari",
    script: "刈り",                 // kanji, hanzi, or none
    reading: "gari",
    kana: "がり",
    meaning: { en: "Reap", es: "Siega" },
    note: { en: "...", es: "..." },
    group: "action",               // pack-defined
    senses: [{ id, meaning, script, context }],  // homonyms
    mnemonic: { en, es },
    audio: "audio/gari.mp3"        // optional
  }],

  techniques: [{
    id: "o-soto-gari",
    name: "O Soto Gari",
    translation: { en: "Major outer reap", es: "Gran siega exterior" },
    gradeId: "5th",                // optional
    categoryId: "nage",            // optional
    parts: [                       // optional
      { termId: "o", senseId: "o-major" },
      { termId: "soto", senseId: "soto-outside" },
      { termId: "gari", senseId: "gari-reap" }
    ],
    media: [{ src, phase, alt }],  // optional
    cue: { en, es },
    mistakes: { en: [], es: [] },
    source: { title, url, start },
    familyId: "gari",
    contrasts: ["o-uchi-gari"]
  }],

  families: [{ id, name, description, techniqueIds }],
  grammar: [{ id, pattern, slots, examples, explanation }],
  starter: { termIds: [...], techniqueIds: [...] }
}
```

- `parts` optional → a striking art with non-compositional names still gets term/technique cards.
- `media` optional → text-only packs work.
- `grades` optional → no belts required.
- `senses` optional → homonyms handled without inventing a new word.
- The current app becomes the first pack (`rfejyda-jiujitsu`); an adapter builds this object from `ATLAS_DATA` + `ATLAS_LEARN_DATA`.
- A second martial art later = a new `data.js` + `learn-data.js`; no engine changes.
- Storage keys and item IDs are prefixed with `packId` so packs can coexist later without migration.
- **Portability test:** a tiny “boxing” fixture (5 terms, 5 techniques, no grades, no media, no parts) must run the full loop in tests. If it does, “any martial art” is real, not aspirational.

### 13.2 What a 10-minute session actually contains

The length is a budget. The queue is built from estimated seconds per item, then trimmed. The UI shows **item progress**, not a countdown, unless the timer is turned on.

| Phase | 5 min | 10 min | 15 min | 20 min | Content |
|---|---:|---:|---:|---:|---|
| Warm-up | 1 min | 2 min | 3 min | 4 min | Due reviews, easy wins |
| Focus | 2.5 min | 4 min | 6 min | 8 min | 2–3 new atoms + 1–2 compounds, blocked |
| Interleave | 1 min | 3 min | 4 min | 6 min | New mixed with old, contrast pairs |
| Close | 0.5 min | 1 min | 2 min | 2 min | Production + summary |

Approximate items: **9 / 18 / 27 / 36**. A concrete 10-minute queue:

| Block | Items |
|---|---|
| Warm-up (5) | `gari`→reap · “hip”→`koshi` · hear `ukemi`→breakfall · `soto`→outside · `O Soto Gari` vs `O Uchi Gari` |
| Focus (6) | `o`→major · “major”→`o` · `ko`→minor · build `O Soto Gari` · `O Soto Gari`→frame · frame→`O Soto Gari` |
| Interleave (5) | `soto`→outside · `uchi`→inside · `O Uchi Gari` vs `O Soto Gari` · “reap”→`gari` · build `Ko Uchi Gari` |
| Close (2) | build `O Soto Gari` from memory · confidence rating |

Default mix for 10 minutes: ~40% due review, ~30% new/weak, ~20% binding, ~10% contrast. If the due queue is more than twice the session capacity, the dashboard offers **review-only** and spreads the rest — no backlog avalanche.

### 13.3 File-by-file changes

| File | Change | Risk |
|---|---|---|
| `learn-data.js` | **New.** Pack metadata, ~15 families, ~10 grammar patterns, homonym senses, mnemonics, starter set. | Content only |
| `learn.js` | **New.** Pack adapter, store, scheduler, graph, item factory, session state machine, UI, accessibility. | High, but isolated |
| `learn.css` | **New.** Dashboard, session card, feedback, settings, mobile overlay. | Low |
| `index.html` | Load `learn-data.js` before `app.js` and `learn.js` after; add the session overlay and settings sheet; relabel Today → Learn. | Low |
| `app.js` | Expose `window.ATLAS_APP`; make `renderToday` delegate to `ATLAS_LEARN.renderDashboard()`; keep the old markup as fallback. | Medium |
| `i18n.js` | ~80 new keys, ES + EN. | Low |
| `sw.js` | Add the three files, bump `CACHE` to `v30`. | Low |
| `README.md` | Learn mode, pack contract, export/import. | Low |
| `scripts/validate-learn.js` | **New.** Coverage and integrity checks. | None |
| `scripts/test-learn.js` | **New.** Scheduler, item factory, migration, export/import round-trip, boxing fixture. | None |

**Integration choice:** keep the internal view id `today` and its existing `renderToday()` call sites. Change the visible label to “Aprender”, make `#learn` an alias, and render the dashboard from `learn.js`. The session is a full-screen overlay toggled by `body.is-learning`, so the tab bar and header disappear without touching `VIEWS`/`TABS`. This keeps the five-tab phone bar and avoids a risky routing refactor.

**Scheduler sketch (FSRS-lite):**

- Retrievability: `R(t, S) = (1 + 19/81 × t/S)^(-1/2)`.
- Target retention 0.9 → interval ≈ `S` days.
- Initial `S = 1`, `D = 5`.
- Grade multipliers (tune later): Again `S × 0.25`, Hard `S × 1.2`, Good `S × 1.8`, Easy `S × 2.5`; difficulty moves ±0.3–0.8.
- A failed item returns after 2–3 other items in the same session, then tomorrow.
- Leech at 8 lapses → suspended and shown with a card, a mnemonic, and an explanation.

### 13.4 First three commits

1. **Content + bridge.** `learn-data.js`, `scripts/validate-learn.js`, `ATLAS_APP`, load order. No visible change. Validator reports 112/112 techniques with parts and families.
2. **Playable loop.** Dashboard shell, session overlay, store, scheduler, R1 + R2. You can start a 10-minute session, answer, get feedback, and see tomorrow’s due count.
3. **Full MVP.** R3, R9, R10, P4; feedback with contrast; summary; text size / reduced motion / hide scores; export/import; i18n; service worker.

Each commit is shippable and leaves the existing Browse, Flashcards, Ronda and Glossary untouched.

### 13.5 Acceptance criteria for Phase 1

- Start a 10-minute session from the dashboard in one tap; 5 / 15 / 20 work too.
- A 10-minute queue ends within ±2 minutes of the budget (fake clock + simulated latencies in tests).
- All six item types render, grade, and schedule correctly.
- A wrong answer shows the correct atom breakdown, the contrast (“`uchi` is inside; this one is `soto`”), and a link to the card.
- Mastery updates for read / say / see; apply is stubbed.
- Reload preserves state; export → import round-trips byte-for-byte.
- `jj_atlas_known` migrates to “seen, not mastered” without loss.
- Keyboard-only completion; focus returns to the start button; `aria-live` announces feedback.
- 200% text scale, reduced motion, and sound-off all work.
- No console errors; existing views are unaffected.
- `node scripts/validate-learn.js` and `node scripts/test-learn.js` pass.

### 13.6 Not in Phase 1

Coach view, exam checkpoints, skill-tree map, recorded audio, speech recognition, kana track, accounts, social features, server analytics — and 37 of the 43 exercise types. Six done well is the point.

---

## Appendix A — the 30-atom starter set

Ordered for teaching, not frequency alone: categories first (orientation), then the highest-leverage atoms, then contrast partners.

### First: the class words (orientation)

| Term | Kanji | Meaning |
|---|---|---|
| Kihon | 基本 | Basics / fundamentals |
| Atemi Waza | 当て身技 | Striking techniques |
| Uke Waza | 受け技 | Blocking / receiving techniques |
| Nage Waza | 投げ技 | Throwing techniques |
| Katame Waza | 固め技 | Control / locking techniques |
| Osae Waza | 抑え技 | Pinning techniques |
| Kansetsu Waza | 関節技 | Joint-locking techniques |
| Shime Waza | 絞め技 | Choking techniques |

### Then: the high-frequency atoms

| Term | Kanji | Meaning | Occurrences |
|---|---|---|---:|
| Gatame | 固め | Hold, lock | 13 |
| Kata | 型 | Form; also shoulder / single (sense-tagged) | 12 |
| Geri | 蹴り | Kick | 10 |
| Uke | 受け | Receiver; to receive | 10 |
| Tsuki | 突き | Thrust, punch | 9 |
| Uchi | 打ち / 内 | Strike, or inside (sense-tagged) | 7 |
| Goshi / Koshi | 腰 | Hip | 7 |
| Ashi | 足 | Foot, leg | 6 |
| Ukemi | 受け身 | Breakfall | 6 |
| Jitsu / Jutsu | 術 | Art, method | 6 |
| No | の | Possessive particle (“A of B”) | 6 |
| Jime | 絞め | Choke | 6 |
| Dachi | 立ち | Stance | 5 |
| Soto | 外 | Outside | 5 |
| Shiho | 四方 | Four directions | 5 |
| Juji | 十字 | Cross | 5 |
| Tai | 体 | Body | 4 |
| Ushiro | 後ろ | Behind, back | 4 |
| Yoko | 横 | Side | 4 |
| Mae | 前 | Front | 4 |
| O | 大 | Major, great | 4 |
| Ude | 腕 | Arm | 4 |
| Gari | 刈り | Reap | 4 |
| Mawari | 回り | Turning, rotation | 3 |
| Otoshi | 落とし | Drop | 3 |
| Kesa | 袈裟 | Scarf | 3 |
| Ura | 裏 | Back, reverse | 3 |
| Mawashi | 回し | Circular, roundhouse | 3 |
| Ko | 小 | Minor, small | 3 |
| Kuzure | 崩れ | Modified, broken | 3 |

**Teaching order within the list:** the eight class words, then `gatame`, `gari`, `geri`, `tsuki`, `jime`, `dachi`, `ukemi`, `ashi`, `ude`, `koshi`, `tai`, then the direction set (`soto`/`uchi`/`mae`/`ushiro`/`yoko`/`ura`), then the size set (`o`/`ko`/`kuzure`), then the rest. Always introduce a direction with its opposite.

---

## Appendix B — name grammar patterns

| Pattern | Meaning | Examples |
|---|---|---|
| `O/ko` + direction + `gari` | major/minor + direction + reap | O Soto Gari, Ko Uchi Gari |
| direction + `ashi` + `harai` | direction + foot + sweep | De Ashi Harai |
| body + `guruma` | body + wheel | Ashi Guruma, Kata Guruma |
| `o/ko` + direction + `otoshi` | major/minor + direction + drop | Tai Otoshi, Uki Otoshi |
| `X` + `gatame` | X hold | Kesa Gatame, Yoko Shiho Gatame |
| `X` + `jime` | X choke | Kata Juji Jime, Okuri Eri Jime |
| `X` + `gaeshi` | X reversal | Kote Gaeshi, Sumi Gaeshi |
| `X` + `dachi` | X stance | Zenkutsu Dachi, Kokutsu Dachi |
| `X` + `ukemi` | X breakfall | Mae Ukemi, Ushiro Ukemi |
| `X` + `waza` | X techniques (class) | Nage Waza, Shime Waza |

Use these as **cloze frames**: “`____` + `soto` + `gari`” with the size slot blank.

---

## Appendix C — a sample 5-minute session

**Minute 0–1 — warm-up (due reviews, 4 items)**
R1: `gari` → reap. R2: “hip” → `koshi`. R3: hear `ukemi` → breakfall. D1: `O Soto Gari` vs `O Uchi Gari` — which is outside?

**Minute 1–3 — new atoms (3 items, blocked)**
R1: `soto` → outside (with a frame of a throw going outside).
R2: outside → `soto`.
P4: build `O Soto Gari` from chips: `O` + `Soto` + `Gari`.

**Minute 3–4 — bind (2 items)**
R9: `O Soto Gari` → choose the frame.
R10: frame → `O Soto Gari`.
Feedback: “The reap goes outside the leg; `soto` = outside.”

**Minute 4–5 — contrast and close (2 items)**
D1: `O Soto Gari` vs `O Uchi Gari` — which one reaps inside?
M1: “How sure are you?” → calibration.
M4: “Today: 3 atoms, 1 name, 1 technique. Tomorrow: 4 reviews.”

**Tomorrow:** the same atoms return, then a new pair (`ko` / `uchi`), then the technique binds again. The name is never learned as a whole until its parts are readable.
