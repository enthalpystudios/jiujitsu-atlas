# Jiu-Jitsu Name Atlas

A small, offline-friendly web app for learning the names in the RFEJYDA
Jiu-Jitsu syllabus. It covers all five kyu belts (5th yellow → 1st brown) and
all six dan grades (1st–6th black): **184 rows** across 8 categories: **177 named techniques and 7 kata
sequences**, **738 phase frames**, each with a card and a credited source, plus
a **178-term glossary**. The interface is bilingual
(neutral Spanish by default, English toggle); Japanese names stay Japanese.

It opens on **Hoy / Today**: mark what you drilled in class, save it on the
device and share its recap link. The link points at the first technique's
static page with the whole class in `?r=`, so the chat preview is a real
technique card and the page draws the class list above it.

It is also a small **learning tutor**: it teaches the Japanese words as
building blocks, then the techniques those blocks assemble, in short sessions
you can stop at any time. The learning engine is generic — the Jiu-Jitsu
content is one *pack*, and any martial art can supply its own.

The whole app is static: no build step, no server, no dependencies. Open
`index.html` in any modern browser and it works — including from `file://`.

## Views

- **Hoy / Today** — the default view (`data-view="today"`, `/today`). One
  question — *what did you drill today?* — with recent techniques, search across
  the atlas, selected chips and two actions (up to 16 techniques per class):
  **Guardar y compartir** saves and opens the share sheet/copies the recap,
  while **Solo guardar** saves without sharing. Saving creates a lesson with
  `origin: "self"` for today (adding to the same day's class if there is one),
  selects it for Learn, and shows a receipt with **Share recap** and **Review**.
  **Últimas clases** lists the lessons on this device; tapping one opens its
  class study list. The teacher lesson editor stays in Settings / the Learn
  **Clase** link and at `/teach` for classes that need a group name, note or
  custom date.
- **Aprender / Learn** — the tutor. One button starts a lesson. A lesson
  is a short spine — **Words** (the Japanese atoms, shown then practised),
  **Combine** (building a name from them), **Techniques** (binding names to
  frames, with the card's steps and mistakes), **Produce** (writing a name from
  memory) and **Read** (parsing names you have not drilled). Each new piece is
  *shown* before it is ever asked. The dashboard prints the plan — which words,
  whether you will build or write a name, which techniques — before you press
  Start. The lesson can come from **the app**, from **starting out** (the
  foundations before 5th kyu), from **your own picks**, or from one or more
  **shared lessons**; a shared lesson is a link the teacher sends, and it puts
  its techniques first in the queue without resetting progress. Below the plan,
  **Grading** compares the selected grade's readiness with what the class has
  covered; for a dan grade it also shows everything below that the tribunal can ask. Lengths are 5 / 10 / 15 / 20 minutes or **no limit**; you can leave at
  any time. It schedules reviews with a small spaced-repetition model and
  remembers progress locally, which can be exported and imported as JSON.
- **Browse** — search, filter by category, sort by syllabus order, teaching
  order or source-video view count, and open a technique for a large stage with
  selectable phase thumbnails, key points, mistakes and the source video.
- **Flashcards** — name → technique and technique → name, with shuffle and a
  saved "known" list.
- **Ronda** — two modes. *Quick round*: 60 seconds, name → picture or picture →
  name, with a best score saved locally. *Training rounds*: the class drill — a
  bell, a clock and a swap. Choose the exercises to drill, the number of rounds,
  the work and the rest in seconds, and whether it is in pairs. The app speaks
  the 4-3-2-1 in and out from one four-second recording (Mónica / Samantha), names the technique for each round and holds the
  screen awake while you play your own music. It runs offline.
- **Glossary** — two halves. *Words* is the dictionary: every Japanese term
  with its kanji and its kana reading, and the techniques it builds. *Guide*
  holds the technique families, how a name is read, and the five kyus and six dan grades as a tickable **exam checklist** — each grade shows what you have signed
  off.
- **Clase / Class** — the class history lives in **Hoy**; the lesson editor
  for a titled class (group name, note, custom date, techniques) opens from the
  Learn **Clase** link, Settings **Comparte una clase**, or `/teach` /
  `?teach=1`. Its share/copy/delete actions are unchanged. Students can use it
  too.
- **Guía / Guide** — a short read-before-you-train book at `guide.html` (or
  `/guide`): the room, the foundation, how names work, the core words, the five
  kyus, the six dan grades, and how to import and study a class shared by your
  teacher. It is a reading page, not one of the six tabs; its
  term and technique links open the real glossary/card in the app, with a **Back
  to the guide** return, while the share pages remain for sending to someone
  else.

The grade scope filters every view. **All belts** includes the dan grades; the
labels narrow it to one kyu or one dan. A lesson started from **All belts**
resolves to the learner's start level, never to a black-belt row. The choice is remembered in
`localStorage` and can be set from the URL.

Every kanji is paired with its kana reading — the same romaji-to-hiragana map
the speech uses, so the written reading and the spoken one can never disagree.

## On a phone

The phone layout is not the desktop layout squeezed down — the chrome is
reduced and the controls move to where a thumb can reach them:

- **One row of chrome.** The header is a single 60 px bar: the mark, a scope
  chip showing the active belt, and two icon buttons. On desktop the belt rail
  and the theme/language controls stay inline; on a phone they move into sheets.
- **Bottom tab bar.** The six tabs — Hoy, Aprender, Explorar, Fichas, Ronda
  and Glosario — live in the thumb zone, with 54 px targets
  and safe-area padding, instead of a rail under the chin.
- **Scope chip → belt sheet.** Tapping the chip opens a sheet of full-width belt
  rows with colour dots and counts. Picking one closes the sheet and rescopes
  every view.
- **Filters sheet.** Search stays inline and sticky; the category filter and
  "only my review" live behind one button that shows a badge when a filter is on.
- **Settings sheet.** Theme (auto/light/paper/dark) and language, which are set-once
  preferences, move out of the header entirely.
- **Drag a sheet down to dismiss it.** The card, the belt picker, the filters and
  the settings all spring back if the pull is short.
- **The card opens as a sheet,** with the frames on top and the notes below.
- **Flashcards become a loop.** One card, a counter with a progress bar, and a
  single action row pinned above the tab bar: "Mostrar respuesta" on the front,
  then "Otra vez" / "La sé" on the back, where assessing the card is what moves
  on. Swipe left and right to change card. The chevrons, the "Barajar" button
  and the bare "Me la sé" checkbox stay for desktop only.
- **The answer leads with one readable frame** at 4:3 with paging dots, instead
  of a 16:5 strip crushed behind its own phase labels. The notes lose their
  three-line clamp and the remaining key points sit behind one tap.
- **The marketing prelude is dropped** so the first technique appears in the
  first screen rather than ~635 px down.
- **It installs to the home screen and runs offline.** A web-app manifest and a
  service worker cache the shell; the technique frames are cached as they are
  seen. Once visited, it opens on the mat with no signal.

Every interactive control has a minimum 44 px touch target. The phone rules live
in one `@media (max-width: 719px)` block at the end of `styles.css`, so the
desktop layout is untouched.

## Run it

Open `index.html` directly, or serve the folder:

```sh
python3 -m http.server 8000
# then visit http://localhost:8000
```

The service worker is network-first, so a normal refresh gets the latest files;
it also reloads once when a new shell takes over. Use `?sw=0` to unregister it
for a debugging session, and `?sw=1` to make sure it is registered for an
offline test.

## Browser support

The app is dependency-free and targets current evergreen browsers: Chrome/Edge
111+, Firefox 113+ and Safari 16.2+ (iOS 16.4+). That is the first set that
supports every visual feature used here (`color-mix()`, `dvh`, `overflow-x:
clip`, `aspect-ratio`).

Older engines still load and work — the shell, navigation, lessons, cards and
share pages use plain HTML/CSS/JS with `100vh`/`hidden` fallbacks — but some
tinted backgrounds and the full-screen sheet height degrade. Internet Explorer
is not supported. Safari on iOS 15 and earlier is usable but should be treated
as a degraded target, not a pixel-accurate one.

## Deep links and URL parameters

Served over http(s) the view is a real path — `/today`, `/learn`, `/browse`,
`/flashcards`, `/speed`, `/glossary` (and `/teach` for the old class page) —
and an open technique card is `/browse#card/<id>`. `404.html` plus the service
worker forward unknown paths back to the app, so reloads and shared links work
on a static host. Opened straight from disk (`file://`) the same places are
hashes: `#today`, `#learn`, `#card/<id>`.

- `?lang=en|es`, `?sort=syllabus|teaching|views`, `?grade=all|5th|4th|3rd|2nd|1st|dan1|dan2|dan3|dan4|dan5|dan6`
- `?theme=light|dark|auto` — Light is **Sand Smooth**; Dark is **Dusk**.
- `?l=<code>` opens a shared lesson (adds it to the local library and selects it)
- `/teach` (or `?teach=1`) opens the lesson picker directly, for a teacher’s bookmark

Example: `index.html?lang=es&sort=teaching&grade=4th#browse`

## Share pages

Every technique has a shareable, teachable landing page at `t/<slug>/` — for
`nage.o-soto-gari` that is `t/o-soto-gari/`. The page leads with the name,
asks you to guess what it means, then takes the name apart word by word (`o` =
*grande*, `soto` = *exterior*, `gari` = *siega*), says how the technique is
done, and points into the app. It is bilingual, defaulting to Spanish with an
English toggle.

Every glossary term has its own page too, at `w/<slug>/`: what the word means,
where it shows up in technique names, and the rest of its group.

### Class recap links

A lesson's **Share** / **Copy message** link is the first technique's share
page with the class in `?r=<code>`, e.g. `t/o-soto-gari/?r=u…`. The code is the
small base64url lesson payload (title, date, teacher, note and each technique's
5-character code). Every technique has a stable code (FNV-1a → base36);
`t/atlas-map.js`, generated by the same build, maps each code to its share slug
and name so the static page needs no `data.js`. A 16-technique link stays
around 300 characters, so chat apps do not split it; older links carrying
`techIds`/`names` or the former `items` array still decode.

A crawler that ignores the query string previews the host technique's card —
real title, description and `og.jpg`. When a browser opens the page, the
generated inline script (no `data.js` needed) decodes the class and draws a
**Resumen de clase / Class recap** band above the technique: date, class name,
teacher, technique links and a button that adds the class in one tap (the app
opens its study list; no extra "which ones do you know?" preview) and offers
**Añadir esta clase**. Classes of up to four keep a vertical list; five or more
switch to a compact horizontal rail (wrapping on wide screens) with numbered
chips and the current technique centred, so the technique stays on the first
screen. Every recap link — the band list, the previous / next pager placed
before the final app band, and a small add link in the pager — keeps `?r=`, so
the reader can move through the class and add it at any point without losing
the session. Language switches keep `?r=` too. Malformed codes are ignored and
leave the normal technique page intact. Because the payload is inside a query
string, the preview cannot list all techniques or say "Class recap" before
opening; that would require a page per recap (a server or a deploy per share).

Both trees are generated in **two languages** — `t/<slug>/` and `w/<slug>/` in
Spanish, `t/<slug>/en/` and `w/<slug>/en/` in English — because a link preview is
read by a crawler with no JavaScript and no language switch: the URL itself has
to commit to a tongue. The app shares the page matching the language being read.

Each tree has one hub per language as well: `t/index.html` and `w/index.html`
list everything in Spanish, `t/en/index.html` and `w/en/index.html` the same in
English (English titles, translations and group names). Every page links to the
hub of the language it is written in, so a reader never drops from an English
word page onto a Spanish front door.

The **ES/EN** control is not a repaint: it goes to the sibling page
(`t/<slug>/` ↔ `t/<slug>/en/`, and the same for `w/<slug>/` and the hubs), so
the URL, the canonical and the text of a copied link always match the language
on screen. `?lang=en|es` still picks a language; it does it by sending the
reader to the page that commits to it.

The card in the modal has a **Compartir** button (the glossary cards carry the
same glyph). It uses the native share sheet where there is one
(`navigator.share`) and otherwise opens the landing page, which carries its own
WhatsApp, share and copy actions.

### Why the pages are static

A link preview — the picture and title WhatsApp shows before you open the link —
is read by a crawler that **does not run JavaScript**. This app renders in the
browser, so a shared link would otherwise preview as a blank URL. A crawler also
needs a real image file, not one a recipient's browser would draw. Since the app
has no server, the only way to give each technique its own title, description
and image is one static file per technique. The generator writes them:
`t/` and `w/` are output, not source. Change `scripts/build-share.js` (or
`data.js`) and regenerate; do not hand-edit a generated page, because the next
build overwrites it.

### Build them

```sh
node scripts/build-share.js                   # techniques → t/, words → w/
node scripts/build-share.js --only=o-soto-gari
node scripts/build-share.js --only-word=gari
node scripts/build-share.js --no-images       # pages only, no Chrome
node scripts/build-share.js --force-images    # redraw cards after a design change
node scripts/build-share.js --grade=dan2      # one grade (dan2 … dan6, or a kyu)
```

- **Static output, no runtime dependencies.** `scripts/build-share.js` reads
  `data.js` and writes `t/<slug>/index.html` and `w/<slug>/index.html` (each with
  an `en/` twin) plus a 1200×630 `og.jpg` share card per page, and a hub per
  language: `t/index.html` and `t/en/index.html`, `w/index.html` and
  `w/en/index.html`, plus `robots.txt` and `sitemap.xml` at the site root so
  search engines can discover every page. The sitemap and each page head carry
  the `es` / `en` / `x-default` hreflang alternates. The kana map and the
  Spanish phase names are read straight out of `app.js`, so the pages and the
  app agree.
- **Incremental.** A card is only redrawn when `data.js` is newer than the
  existing image; otherwise the build is instant. Chrome is used only to rasterise
  the cards (`sips` converts them to JPEG); without Chrome, `--no-images` still
  writes every page.
- **The frames stay out of it.** The cards are stills from the credited YouTube
  sources, kept for private study. The public share pages are drawn from type
  and the belt/category colour, not from those stills; each page links back to
  the source video.
- **Set the origin** for canonical and `og:` URLs when not deploying to the
  default host: `node scripts/build-share.js --base=https://example.com/repo/`.

Commit the generated `t/` and `w/` folders: they are the published artefact,
like `cards/`.

## Deploy to GitHub Pages

The repository root is already the published site.

1. Create a repository and push this folder to `main`.
2. On GitHub: **Settings → Pages → Source: Deploy from a branch**,
   branch `main`, folder `/ (root)`.
3. The app appears at `https://<user>.github.io/<repo>/`.

`.nojekyll` is included so Pages serves the files as-is.

## Structure

```
index.html      markup and view shells
guide.html      the read-before-you-train book
guide.css       reading-room styles for the guide
guide.js        guide renderer, routing and reading progress
guide-data.js   the guide prose (ES/EN chapters and blocks)
styles.css      all styling (Sand Smooth / Dusk themes)
learn.css       learning-mode additions
app.js          rendering, routing, flashcards, speed round, audio
learn.js        learning engine (pack, scheduler, items, session UI)
learn-data.js   Jiu-Jitsu learning content: families, grammar, starter set
i18n.js         English/Spanish interface strings
data.js         all technique, category and glossary content
cards/<id>/     technique frames (01.jpg …) plus 01.thumb.jpg grid thumbnails
t/atlas-map.js  short technique code → slug + name map (generated)
t/<slug>/       technique share page + og.jpg card (generated, see below)
t/en/           English technique hub (generated)
w/<slug>/       glossary word share page + og.jpg card (generated, see below)
w/en/           English glossary hub (generated)
scripts/        Node-only: build-share.js, build-audio.js, validate-learn.js,
                test-learn.js, validate-guide.js, audit-frames.js
sw.js           service worker: offline shell, cached frames
manifest.webmanifest   installable web app
favicon.png     app icon, from the RFEJYDA Jiu-Jitsu patch (64 px)
apple-touch-icon.png   home-screen icon (180 px)
icon-512.png    large icon (512 px)
```

`data.js` is the single source of content. Each technique carries its Japanese
name, translation, cue, key points, mistakes, source video and frame list.

## Learning mode

The learning engine in `learn.js` is deliberately separate from the Jiu-Jitsu
content. It parses every name into **atoms** (the glossary terms), groups them
into **families** and gives each technique a set of **minimal pairs** (names that
differ by one atom). A pack supplies the terms, techniques, families, grammar
patterns, mnemonics and starter set; the engine never hardcodes a word, a belt
or a language.

- **Session length is a budget, not a countdown.** The queue is assembled from
  estimated seconds per item, trimmed to the budget, and always shows item
  progress. You can stop whenever you want; "no limit" skips the budget entirely.
- **It teaches before it tests.** A lesson has a visible spine —
  **Words → Combine → Techniques** — shown at the top of the screen. The first
  lesson opens with a question-free primer (the words, how they join, then a
  whole name); "How names work" on the dashboard replays it any time. Every new
  word or technique is *shown* with its meaning, memory hook and slot breakdown
  before it is ever asked. A technique card opened from a lesson sits above it,
  and Esc closes the card, not the lesson.
- **Words are explained, not glossed.** Each atom carries a plain-language
  definition — never a near-synonym the learner would have to look up — plus its
  role in a name, a memory hook, and the words it is easily confused with
  (`gari` reap vs `harai` sweep vs `otoshi` drop). The definition comes back as a
  hint, in feedback, and as its own question — *read the explanation, produce the
  word* — so the meaning is retrieved, not just shown. The Glossary view reads
  from the same source, so the reference and the tutor always agree.
- **It makes you produce, not just recognise.** Once a name has been practised,
  a **Produce** act asks you to *write it from memory* — type the romaji, not
  choose it. Answers are spelling-tolerant (case, spaces, hyphens and the odd
  rendaku slip are forgiven), a **word bank** and **"I don't know"** are always
  one tap away, and nothing is ever gated on typing. Production is the strongest
  memory event there is, so it is saved for material that is already solid.
- **Mastery is multi-stranded.** A technique is read / said / seen / applied, and
  each strand grows on its own; words track recognise / produce / hear.
- **The steps become questions.** The card's ordered key points and its common
  mistakes are retrieval, not decoration: *what comes next?*, *which step does
  not belong?*, *which is a common mistake?*. These items grade the **apply**
  strand, so "I can explain the steps and spot the error" is earned rather than
  self-reported. The card says the sequence is the source's; your dojo may differ.
- **Scheduling is FSRS-lite.** A small stability/difficulty model sets the next
  review date. The current app's saved "known" list is migrated to "seen" on
  first run.
- **Accessibility toggles.** Text size, reduce motion, hide counters, and turn
  the spoken pronunciation on or off — all in the main settings sheet. Focus is
  always visible and every control is at least 44 px.

### Lesson source: the app, starting out, your picks, or a shared lesson

The dashboard's **Lesson** row chooses where the lesson comes from. It never
resets progress; it changes what comes first.

- **App lesson** — the normal plan for the selected belt.
- **Foundations** — the foundations before 5th kyu: bows, falls, stances,
  grips, basic strikes and blocks, using the curated starter set in `learn-data.js`.
- **My picks** — search the catalogue and choose any techniques yourself.
- **Shared lessons** — one or more lessons sent by a teacher. The teacher can use
  the **Teach** link on the dashboard to reach the teacher page, then **New
  lesson** to pick tonight's techniques and create a link. The link carries the
  class/group, date, teacher/club, note and official technique ids; there is no
  server and no account. A class/group name (`3C`, `Infants A`) tells several
  classes on the same day apart; without one, the date (`Fri 12 Dec`) is the
  title. The creator asks for the teacher/club once and remembers it. On a
  phone, creating a lesson opens the native share sheet immediately; on a
  desktop, use **Share** or **Copy message**. Opening the link shows a preview
  with the class/group, date, teacher, note and every technique, and asks **which
  ones you already know**; the rest are the ones left to study. It starts with
  none ticked: the learner marks the ones they know. **Add and study** adds it
  and opens the class study list, **Add only** adds it without opening a list,
  and **Not now** leaves the device untouched. When everything is ticked the
  primary action becomes **Add class** and **Add only** is hidden, because there
  is nothing left to study. The eye on a row opens its real card without changing
  the selection. The same link can be pasted under **Paste a lesson link** and
  gets the same preview. Each lesson also has a **Copy message** action that
  copies the readable details and the link together, in the current app language.

  An imported class stays on Learn as a class panel: class/group, teacher, date,
  note, `2 of 5 studied`, **Study the class** and **Guided lesson**. Studying opens a
  compact list of the class techniques; tapping a technique marks it studied or
  unmarks it, and the eye opens the real card (frames, cue, key points, audio)
  without changing the selection. The guided lesson uses the normal teaching
  spine on the class techniques. When every technique has been studied, closing
  the list returns the learner to the app’s own plan and announces that the
  class is complete; the class remains available under **Shared lessons**.
  Studying never resets progress and feeds the normal spaced-review queue.

The **Teach** link in Learn (and in Settings) opens a real page at `/teach` with
**New lesson**, the **On this device** list, and **Back to Learn**. The list is
the master: each lesson opens a detail popup with Share, Copy message, Edit and
Delete. It is bookmarkable and gives the teacher a place to return to instead of
a sheet that disappears.

The selected lesson's techniques get the whole spine first — atoms, build, card
with steps, frame, apply item, reading — capped to the session length (one
technique for five minutes, two for fifteen, and so on). The rest wait for the
next session; the least-practised technique is taken first, so a whole class
spreads across days instead of repeating the first two. Due reviews and one
starter word still ride along. Multiple shared lessons can be selected at once.

A lesson link is `?l=<code>` on the app's own URL. The code is versioned
base64url JSON and only contains official techniques; unknown ids are skipped.
It is the same "the link is the row" approach as the progress backup, with no
database.

### Grading: the grade and the class

Below the plan, **Grading** shows two independent answers:

- **Exam readiness** — how many techniques of the selected grade are solid
  (read + seen + applied), how many are fragile, unseen or due, and the three
  to work on next. For 1st dan it also shows how much of the kyu material
  below it is solid, because the tribunal can ask anything up to that grade.
- **From your class** — how many techniques the local lesson library has
  covered, how many are in the selected grade and how many are outside it, and
  which grade techniques the class has not put in front of the learner yet.

The class card reads the shared-lesson library, so it is the local class log;
no attendance data leaves the device. When **Foundations** is the lesson
source, the target is the first kyu (5th) and the grading card says so.

Progress lives in `localStorage` under `jj_atlas_learn_v1` and can be exported
and imported from the learning settings sheet.

### Adding another martial art

Drop in a new `data.js` (terms, techniques, categories) and a matching pack file
like `learn-data.js` (families, grammar, starter set). `learn.js` builds the pack
in `normalizePack()`; `scripts/test-learn.js` runs the whole loop against a tiny
boxing fixture to prove no Jiu-Jitsu assumptions leak into the engine.

### Checks

```sh
node scripts/validate-learn.js   # pack integrity and coverage
node scripts/test-learn.js       # scheduler, items, migration, boxing fixture
node scripts/validate-guide.js   # guide chapters, terms, techniques, ES/EN
node scripts/audit-frames.js     # missing/duplicate frames, repeated phases, source order
node scripts/test-ui.js          # headless Chrome: tabs, belt picker, search, modal, reset, share links
node scripts/build-thumbs.js     # 360px grid thumbnails for cards (sips; run after adding frames)
```

`test-ui.js` needs the installed Google Chrome (the same browser the share cards
use). It starts its own static server, drives the real page with clicks and the
keyboard, and removes its temporary profile afterwards.

## Audio

Every Japanese name and word chip has a speaker button. It plays a committed
clip from `audio/<lang>/<word>.mp3`, so every device hears the same voice
instead of whatever `speechSynthesis` happens to have installed. Both
languages use Google Translate TTS, keyless: the Spanish voice reads the
romaji vowels correctly (GA-ke, GE-ri) and English gets the same provider, so
the folder never mixes voices. J words (`jime`, `jitsu`) carry the voice's own
accent in exchange. If a clip is missing or blocked the browser's Japanese
voice is the fallback.

Regenerate only when the voice or the word list changes (existing clips are
kept):

```sh
node scripts/build-audio.js            # missing clips, both languages (Google, keyless)
node scripts/build-audio.js --check    # what is missing
node scripts/build-audio.js --elevenlabs   # optional: ElevenLabs for both (needs key)
```

## Sources and scope

Frames are stills from the credited YouTube sources; every card names its
source and links to the full video. The material is for private study. Where
Maria Merino Fernández's channel does not cover a technique, another credited
channel is used (for example El Idrissi Judo Academy, Efficient Judo, Pudsey
Judo, Kyushin Ryu, or the Kodokan for standard Judo names). All six dan grades follow the **RFEJYDA Jiu-Jitsu 2022** programme (pages 4–5
and exam sheets 8–13). Federation-specific atemi, uke, Gokyo and Ashi
Kansetsu Gatame use the credited RFEJYDA exam footage or a named jujutsu
school and are marked `review`; the card and `DAN_SOURCES.md` say so. A form is
a row with `kind: "form"`: it has no learned atoms and never enters the name,
proof or speed queues.

English audio uses the same keyless Google path as Spanish, so both folders
carry one provider; `--elevenlabs` is available if a key is added later.
