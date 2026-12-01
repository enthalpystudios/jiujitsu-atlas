# AGENTS.md

Jiu-Jitsu Name Atlas — a static, offline-friendly web app (PWA). No build step,
no dependencies, no server: open `index.html` and it works. The published site
is the repository root, served by GitHub Pages from `main`.

## Generated share pages (`t/`)

`t/` is **generated — do not hand-edit it.** Each technique gets a shareable
landing page, built from `data.js` by `scripts/build-share.js`:

```
t/<slug>/index.html   landing page (og: meta + the lesson)
t/<slug>/og.jpg       the 1200x630 share card
t/index.html          the hub, listing every technique
```

The app's **Compartir** button (and the icon on the Explorer cards) links here,
so a technique without a generated page has a dead share link.

### If you add or change a technique

1. Add it to `data.js` (and its frames under `cards/<id>/`).
2. Regenerate the share pages and **commit the result**:

   ```sh
   node scripts/build-share.js
   ```

That is the only regeneration required. The app itself (`index.html`, `app.js`,
`data.js`, `styles.css`, `learn.js`, …) has no build step.

Flags: `--only=<slug>` (one technique), `--no-images` (skip the cards),
`--force-images` (redraw every card after a card-design change), `--base=<url>`
(canonical/preview origin when not the default host). Chrome rasterises the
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
