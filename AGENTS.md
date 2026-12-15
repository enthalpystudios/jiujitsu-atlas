# AGENTS.md

Jiu-Jitsu Name Atlas — a static, offline-friendly web app (PWA). No build step,
no dependencies, no server: open `index.html` and it works. The published site
is the repository root, served by GitHub Pages from `main`.

## Generated share pages (`t/`, `w/`)

`t/` and `w/` are **generated — do not hand-edit them.** They are built from
`data.js` by `scripts/build-share.js`, in two languages (a link preview is read
by a crawler with no JavaScript and no language switch, so each URL commits to a
tongue):

```
t/<slug>/index.html      technique page, Spanish (og: meta + the lesson)
t/<slug>/en/index.html   the same page in English
t/<slug>/og.jpg          1200x630 share card (and t/<slug>/en/og.jpg)
t/index.html             hub, listing every technique (Spanish)
t/en/index.html          the same hub in English
w/<slug>/                the same layout for every glossary term
w/index.html             glossary hub (Spanish)
w/en/index.html          the same hub in English
robots.txt               generated crawl policy, points at the sitemap
sitemap.xml              generated index of every page, both languages (hreflang)
```

Every page links to the hub of its own language, and its **ES/EN** control goes
to the sibling page (`../` / `en/`), so the URL commits to the language being
read.

A technique page also renders a class recap when opened with `?r=<code>`: the
code carries short 5-char technique codes (same hash in `learn.js` and
`build-share.js`), and the generated `t/atlas-map.js` maps them to slug + name.
The inline script draws the band above the technique (vertical list for up to
four, horizontal rail above that), keeps `?r=` across the class list and the
previous/next pager, and offers a one-tap add. That CTA
(`?from=recap&l=<code>`) adds the lesson directly and opens its study list; a
plain `?l=` link keeps the import preview. Lessons hold at most 16 techniques.
Regenerate the share pages after changing that template.

The app's **Compartir** button — on a technique card, the Explorer cards, and
every glossary card — links here, so a technique or term without a generated
page has a dead share link.

### If you add or change a technique

1. Add it to `data.js` (and its frames under `cards/<id>/`).
2. Regenerate and **commit the result**:

   ```sh
   node scripts/build-share.js
   ```

### If you add or change a glossary term

Same: edit `data.js`, run `node scripts/build-share.js`, commit `w/`.

That is the only regeneration required. The app itself (`index.html`, `app.js`,
`data.js`, `styles.css`, `learn.js`, …) has no build step.

Flags: `--only=<slug>` (one technique), `--only-word=<slug>` (one term),
`--grade=<id>` (one grade: `dan2`…`dan6`, or a kyu),
`--no-images` (skip the cards), `--force-images` (redraw every card after a
card-design change), `--base=<url>` (canonical/preview origin when not the
default host). Chrome rasterises the
cards; `sips` converts them to JPEG. Cards are only redrawn when `data.js` is
newer than the existing file, so a rebuild is normally instant.

## Checks

```sh
node scripts/validate-learn.js   # pack integrity and coverage
node scripts/test-learn.js       # scheduler, items, migration, boxing fixture
node scripts/audit-frames.js     # missing/duplicate frames, repeated phases
node scripts/validate-guide.js   # guide chapters, terms and ES/EN coverage
node scripts/test-ui.js          # headless Chrome: tabs, belt picker, search, modal, reset, share links
node scripts/build-thumbs.js     # 360px grid thumbnails for cards (sips; run after adding frames)
```

## Dan grades (1st–6th)

All six dan grades are in scope. The content follows the **RFEJYDA Jiu-Jitsu
2022** programme, not the 2026 Judo circular. The source ledger is
`DAN_SOURCES.md`; the frames live under `cards/<id>/` like every other
technique. When the dan content changes, run `node scripts/build-share.js` and
commit `t/` and `w/`, as below.

Rules that must not regress:

- A dan row without frames, a cue, key points, mistakes or a credited source
  does not ship.
- A **form** is a row with `kind: "form"`. It has a `sequence`, no learned
  atoms (`parts: []`), and must never enter the name, proof or speed queues.
- A weapon form names the wooden-replica rule and a qualified instructor.
- 6th dan has **no named techniques**: one form and a 20-minute practice
  requirement. An empty technique pool is not an error; it is the grade.
- `examinedAt` records the sheet that lists the row, not every later sheet.
  “Everything below” is `cumulative: true`, not duplicated rows.
- “All grades” resolves to the learner’s start level in the lesson and daily
  card; a kyu lesson must never contain a dan row.

## Today and class recaps

The default view is **Hoy / Today** (`data-view="today"`, `/today`). It records
what was drilled as a lesson with `origin: "self"` and offers **Guardar y
compartir** / **Solo guardar**; sharing uses the recap link
(`t/<first-slug>/?r=<code>`). The old `/teach` page and lesson editor remain
reachable from Settings, the Learn **Clase** link and `/teach` for a titled
class. Six tabs: Today, Learn, Browse, Flashcards, Speed, Glossary.

## Service worker

Bump `CACHE` in `sw.js` whenever a shell file changes (`index.html`, `app.js`,
`styles.css`, `learn.js`, `learn.css`, `i18n.js`) so clients pick up the new
version.

## Conventions

- Bilingual (Spanish default, English toggle). Japanese stays Japanese.
- The pages are static on purpose: a link preview is read by a crawler that does
  not run JavaScript, so `og:` tags and the share card must exist in the served
  HTML.
- Keep the diff small and in the surrounding style. No frameworks.
