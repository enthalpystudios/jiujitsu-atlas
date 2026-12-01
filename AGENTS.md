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
t/index.html             hub, listing every technique
w/<slug>/                the same layout for every glossary term
w/index.html             glossary hub
```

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
`--no-images` (skip the cards), `--force-images` (redraw every card after a
card-design change), `--base=<url>` (canonical/preview origin when not the
default host). Chrome rasterises the
cards; `sips` converts them to JPEG. Cards are only redrawn when `data.js` is
newer than the existing file, so a rebuild is normally instant.

## Checks

```sh
node scripts/validate-learn.js   # pack integrity and coverage
node scripts/test-learn.js       # scheduler, items, migration, boxing fixture
```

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
