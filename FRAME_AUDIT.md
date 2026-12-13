# Frame audit

**Date:** 2026-12-13 (kyu + 1st-dan pass; the dan pass is below).
**Scope:** the cards as they stood in that first pass — 133 techniques and 494
frame files, the five kyus and the then-existing 1st dan. The repository has
since grown to **184 rows and 724 frame files** across the kyus and all six dan
grades; the dan pass below covers the rest.

The findings below are a **historical record of that pass**, not a re-audit of
the frames in `cards/` today. Every technique named in the tables was inspected
at the time; the tables are kept so a later reviewer can see what was judged and
why. Do not read a row here as a current verdict on the card — re-run
`node scripts/audit-frames.js` and look at the stills.

**Question:** does the `Tomoe Nage` problem — several frames from the same moment,
labels that describe a movement the pictures do not show — exist elsewhere?

**Answer:** yes, in the kyus too. The worst cases are static postures and
strikes where two or three frames are nearly interchangeable. Not every
high-similarity pair is a bug: a guard and a return to guard *should* look
alike. The failures are the ones where the action frame is missing or the
`block`/`strike` frame is a back view or the end of the previous repetition.

## What was checked

- 494 frame files at the time, all present; no missing images.
- MD5 of every file: **0 exact duplicate files**. No frame is copied from
  another technique.
- Pairwise visual correlation on a normalised 64×64 grayscale version of every
  frame in the same technique. High correlation means the two frames look
  almost the same.
- Repeated phase labels, source times out of order, and techniques with fewer
  than three frames.

The cheap checks are now a script:

```sh
node scripts/audit-frames.js
```

It catches missing files, exact duplicates, repeated phase labels, backwards
`source_time`, and thin frame sets. It cannot judge whether a frame is the
right moment; that is the visual part below.

## Worst near-identical pairs

These are the top pairs by normalised correlation. A high number is a prompt to
look, not automatically a bug.

| Correlation | Grade | Technique | Pair |
|---:|---|---|---|
| 0.9982 | 5th | `kihon.choku-ritsu` | Feet together vs Stand straight |
| 0.9977 | 2nd | `uke.juji-uke` | Stance vs Block |
| 0.9965 | 3rd | `atemi.shuto-uchi` | Guard vs Retract |
| 0.9942 | 3rd | `atemi.teisho-uchi` | Chamber vs Strike |
| 0.9884 | 4th | `kihon.heiko-dachi` | Stance vs Move |
| 0.9880 | 5th | `kihon.zenkutsu-dachi` | Step vs Sink |
| 0.9842 | 1st | `atemi.ura-tsuki` | Guard vs Retract |
| 0.9840 | 1st | `shime.kata-ha-jime` | Lock vs Squeeze |
| 0.9753 | 3rd | `atemi.kakato-geri` | Chamber vs Retract |
| 0.9741 | 3rd | `atemi.haito-uchi` | Strike vs Retract |
| 0.9689 | 4th | `katame.nikyo` | Grip vs Control |
| 0.9676 | 5th | `kihon.seiza` | Sit back vs Seiza |
| 0.9657 | 1st | `nage.okuri-ashi-harai` | Grip vs Reap |
| 0.9642 | 1st | `katame.hara-gatame` | Control vs Pin |
| 0.9616 | 4th | `nage.ko-soto-gari` | Grip vs Sweep |
| 0.9575 | 4th | `uke.jodan-uke` | Guard vs Return |

Some of these are legitimate: `ura-tsuki` has a guard and a return to guard
that should look similar; `kata-ha-jime` has a lock and a squeeze that are close
by nature. Others are not: `juji-uke` uses a back view for the block,
`shuto-uchi` and `teisho-uchi` have action frames that do not separate from the
guard, and the stance cards use three near-identical standing positions.

## Severe visual failures (priority)

These are the ones I would fix first. They answer “no, the picture does not
show what the label says” rather than “the two pictures are subtly different.”

| Technique | Problem | What is missing | Status |
|---|---|---|---|
| `kihon.choku-ritsu` | Frames 2 and 3 are almost the same front view; frame 1 is a side view. | A clear “feet together” and a separate “stand straight” angle, or fewer frames.  Fixed |
| `kihon.heiko-dachi` | Three near-identical standing frames. | A side view or a visible foot-width change.  Fixed |
| `kihon.zenkutsu-dachi` | Step, sink and front stance look like the same stance. | A clear step and a clear sink before the final stance.  Fixed |
| `uke.juji-uke` | The block frame is a back view; the stance and return frames are also the same back view. | A front/side view of the crossed block.  Fixed |
| `atemi.shuto-uchi` | Guard and retract are nearly identical; strike and retract are 0.5 s apart. | A clean chamber and a clean strike from a readable angle.  Fixed |
| `atemi.teisho-uchi` | Chamber and strike are nearly identical. | A visible chamber and a visible palm-heel strike.  Fixed |
| `atemi.haito-uchi` | Strike and retract are nearly identical. | A visible strike and a separate recovery.  Fixed |
| `shime.kata-ha-jime` | Lock and squeeze are nearly identical. | A visible collar grip and a visible closing action.  Fixed |
| `nage.o-uchi-gari` | Grip, reap and throw are too close; the card does not show the reap. | A clean grip, reap and throw from the source video.  Fixed |
| `nage.o-goshi` | Grip and entry are the same picture. | A visible turn and hip entry.  Fixed |
| `nage.okuri-ashi-harai` | Grip and reap are the same picture. | A visible sweeping foot.  Fixed |
| `katame.nikyo` | Grip and control are the same picture. | A visible wrist control and the lock.  Fixed |

## Fixed in this pass

| Technique | Frames | Phases |
|---|---:|---|
| `nage.tomoe-nage` | 5 | Grip, Off-balance, Entry, Throw, Recover |
| `nage.uki-otoshi` | 4 | Grip, Off-balance, Throw, Landing |
| `nage.kata-guruma` | 5 | Grip, Entry, Load, Throw, Landing |
| `nage.morote-gari` | 5 | Grip, Entry, Level change, Throw, Control |
| `nage.ushiro-goshi` | 3 | Grip, Throw, Landing (reordered) |
| `kihon.choku-ritsu` | 2 | Turn to front, Stand straight |
| `kihon.heiko-dachi` | 1 | Stance (the source has no second angle) |
| `kihon.zenkutsu-dachi` | 2 | Step, Front stance |
| `uke.juji-uke` | 4 | Stance, Guard, Approach, Block |
| `atemi.shuto-uchi` | 4 | Guard, Chamber, Strike, Retract |
| `atemi.teisho-uchi` | 3 | Guard, Strike, Retract |
| `nage.o-uchi-gari` | 4 | Grip, Reap, Throw, Landing |
| `nage.o-goshi` | 5 | Grip, Entry, Load, Throw, Landing |
| `nage.okuri-ashi-harai` | 4 | Grip, Reap, Airborne, Landing |
| `katame.nikyo` | 3 | Grip, Lock, Pin |
| `atemi.haito-uchi` | 3 | Guard, Strike, Retract |
| `shime.kata-ha-jime` | 4 | Grip, Set, Lock, Squeeze |

The dan atemi labels were changed from `Guard / Strike / Guard` to
`Guard / Strike / Return to guard`, and the osae/kata repeated labels were made
specific, so the cheap audit no longer flags them.

## Still to fix

- The remaining 1st-dan atemi, uke, osae, shime and katame cards (the throws are fixed).
- `Hiraken`, `Sokutei Osae Uke` and `Mikazuki Geri Uke`: the current video
  download client cannot fetch those three videos; they need another source or
  a manual capture.

## The rule

A frame set must tell the story without the video:

1. **Stance or grip** — where the bodies are before the action.
2. **Kuzushi** — the off-balance, if the technique has one.
3. **Entry or chamber** — the shape that makes the action possible.
4. **Action** — the throw, strike, lock or block. This frame must show it.
5. **Control or recovery** — where the bodies end.

Three frames are acceptable for a short strike or a hold; five for a throw.
Two frames are acceptable for a static posture if they show genuinely different
angles. If two frames are interchangeable, one of them is not doing any work.

---

## Dan pass — 2026-12-13

**Scope:** the 1st-dan frame debt and the 2nd–6th dan cards: 728 frames
across 184 rows (177 named techniques and 7 forms).

The 1st-dan debt is closed. The atemi, uke, osae, shime and katame cards and
`Sasae Tsurikomi Ashi` were re-captured from the credited videos with accurate
output seeking. Every frame is **meant to carry** `source_time` and every row
`source.start`; that is the rule for new captures, not a guarantee of the whole
tree — 39 kyu frames still lack `source_time`. `Hiraken`, `Sokutei Osae Uke` and
`Mikazuki Geri Uke` use a
current source: the 2001 RFEJYDA 1st-dan exam and the Club Jiu-Jitsu Sant
Cugat uke-waza film, because the Maria Merino uploads are no longer available.

| Slice | Rows | Frames | Notes |
|---|---:|---:|---|
| 1st dan re-capture | 21 | 72 | accurate seek, per-frame timestamps |
| 2nd dan | 12 | 52 | 10 techniques + 2 forms |
| 3rd dan | 16 | 60 | 14 techniques + 2 forms |
| 4th dan | 13 | 52 | 12 techniques + 1 form |
| 5th dan | 9 | 44 | 8 techniques + 1 form |
| 6th dan | 1 | 12 | requirements-only grade, one form |

### Forms

Forms use one still per framed step, with `frames[].step` linking to
`sequence[].n` and a phase that starts with the step number. The 8-step
Ude Ate, Ashi Ate, Tambo, Tanto and Ne Jitsu forms have 8 stills each; Kime no
Kata (20 steps) and Kodokan Goshin Jutsu (21 steps) have 12 stills each, which
is the honest “framed steps, complete sequence” shape. The sequence text is
complete even where a step is not framed.

### Review flags

`frames_ok: "review"` is used where the clip is a federation exam with a wide
camera (Yama Tsuki, Kakete, Kuzure Ashi Bo Uke, Yoko Fumikomi, Yoko Fumikiri,
Tetsui Uke, Otoshi Uke), an Aikido-shaped lock (Gokyo), a jujutsu school other
than the federation (Ushiro Ura Mawashi Geri, Ude Kime Nage, Kubi Kansetsu),
or a video transcription (Ne Jitsu no Kata). The card says so; a reviewer can
still replace the frames without touching the row.

The cheap checks pass with no missing files, no exact duplicate files and no
repeated phase labels. The visual pass rejected the old auto-thumbnail habit,
but a later independent audit (below) found that several sets still failed the
"story without the video" test.

## Second pass — 2026-12-13 (independent audit)

An independent visual audit checked all 184 rows again and found 39 sets that
could not tell the story without the video: black/outro frames, wrong-technique
sources, portrait or 320×240 captures, and wide exam tapes where the figures
are ~30 px tall. The honest flags, deletions and timing fixes below were applied
without new video captures; YouTube now refuses media transfer (`403`,
SABR/PO-token), so a re-capture pass needs a working downloader.

- Deleted two literal end-cards (`nage.kaiten-nage/04.jpg`,
  `nage.tai-otoshi/04.jpg`), one duplicate stance
  (`kihon.zenkutsu-dachi/02.jpg`) and one duplicate punch
  (`atemi.ura-tsuki/04.jpg`): 728 → **724** frames.
- Deleted six orphan JPEGs left from earlier 5-frame sets.
- Aligned `source.start` to the first frame on 12 cards (the old links opened up
  to 82 s before the pictured action).
- Renamed `cards/atemi.ura-geri/` → `cards/atemi.ura-mawashi-geri/` and
  `cards/uke.jyodan-uke/` → `cards/uke.jodan-uke/`, updating every `src`.
- `frames_ok` is now **145 ok / 39 review / 0 pending**. The review list is
  honest, including the wrong-technique sources (`kihon.ushiro-mawari-ukemi`,
  `atemi.hiza-geri`, `atemi.ura-mawashi-geri`), the portrait/low-res captures
  (`uke.jodan-uke`, `shime.gyaku-juji-jime`, `uke.ashibo-uke`) and the wide
  exam tapes (`Hiraken`, `Sokutei Osae Uke`, `Tetsui Uke`, `Otoshi Uke`,
  `Yoko Fumikomi`, `Yoko Fumikiri`, `Yama Tsuki`, `Kakete`,
  `Kuzure Ashi Bo Uke`).
- Still unresolved without a capture: the group-1 recaptures, replacement
  sources for the three wrong clips, an embeddable Kime no Kata, the nine exam
  tapes, the form cards, and the 39 frames with no `source_time` (left blank
  rather than invented).
