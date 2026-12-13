# Dan Plan Next — 2nd to 6th dan

**Status:** shipped 2026-12-13: 1st–6th dan, form model, frames, share pages and audio
**Date:** 2026-12-13
**Scope:** the five remaining black-belt grades, at the same depth as the kyus
and the 1st dan. This plan does not build them; it fixes the order, the model
changes, the sources and the acceptance bar.

**Source of truth:** *Programa Oficial de Jiu-Jitsu — Cinturones Negros y Hojas
de Examen*, RFEJYDA, 2022:

<https://www.rfejudo.com/documentos/efn/programas/Programa-cinto-negro-1%C2%BA-a-6%C2%BA-Dan-de-Jiu-Jitsu.pdf>

Programme grid: page 4 (1st/2nd dan), page 5 (3rd–6th dan). Exam sheets: pages
7–12. Kata sequences: page 13. Weapon rules: page 16. Do **not** use the June
2026 “Contenidos de 1º a 6º Dan” circular: that one is Judo, not Jiu-Jitsu.

**Decisions recommended in this plan:**

1. **2nd dan is the next vertical slice.** It is the only later grade whose
   named list is nearly source-complete.
2. **A form is a row in `techniques` with `kind: "form"`,** not a second array.
   It may keep a `literal` for display and glossary links, but it has **no
   learned atoms**: `parseParts` returns `[]`.
3. **`examinedAt` records the sheets that explicitly list a row.** “The tribunal
   may ask anything below” is the grade's `cumulative: true`, not a reason to
   put every name on every later sheet.
4. **2nd-dan atemi and uke are exam families, not invented name cards.**
   Four punch families and four evasion families become requirement rows with
   links to existing kyu cards.
5. **6th dan ships as a requirements-only grade.** No new names, one form, one
   20-minute free work. It is the cleanest test of the empty-pool UI.
6. **Source-first gate.** A dan row without a credited, reviewed source does
   not ship. No placeholder cards, no “text-only” dan rows.

---

## 0. Where the project actually stands

Verified in the repo on 2026-12-13, not assumed from `DAN_PLAN.md`.
**This table and the totals under it are a snapshot of the day the plan was
written** — the "missing"/"open" rows in it were the work the plan set out to
do, and most of it has since shipped. For the current state, read `data.js` and
run the checks at the end of `README.md`.

| Surface | State (at the time of writing) | Where |
|---|---|---|
| Grade `dan1` with `kind`, `stripes`, `cumulative`, `syllabus`, `source`, `requirements` | shipped | `data.js` grades |
| 21 1st-dan technique rows with frames, cue, key points, mistakes, source, `examinedAt`, `syllabusGroup` | shipped | `data.js` after 1st kyu |
| Grouped grade chips (Kyus / Dan), stripe marks, requirements list, cumulative note | shipped | `app.js` `renderBeltBar`, `renderKyuGuide` |
| “Everything below” count for a cumulative grade | shipped | `learn.js` `renderGrading` |
| Dan validator + 1st-dan tests | shipped | `scripts/validate-learn.js`, `scripts/test-learn.js` |
| `grade.dan1`, `kyu.dan1`, `dan.*` strings | shipped | `i18n.js` |
| Guide chapter for the dan grades | shipped, all six dans | `guide-data.js` |
| Share pages for 133 rows / 141 terms | shipped | `t/` (134 entries incl. hub), `w/` (142) |
| Audio for current names and terms | shipped | `audio/{es,en}` (540 files) |
| **Form model (`kind: "form"`, `sequence`, no learned atoms)** | **shipped** | `data.js`, `learn.js` |
| **2nd–6th dan content** | **shipped** | `data.js`, `cards/<id>/` |
| **Start level for “All grades”** | **shipped** | `learn.js` `startGrade` |
| **Requirements-only card for a grade with 0 techniques** | **shipped** | `learn.js`, `app.js` |
| **`--grade=` filter and grade-grouped share hub** | **shipped** | `scripts/build-share.js` |
| **Frame timestamps for the 21 1st-dan rows** | **missing** | 0/21 have `source.start`; 0/70 frames have `source_time` |
| **Frame audit debt** | **open** | `FRAME_AUDIT.md`: 48 of 70 1st-dan frames across 16 techniques still pending or thumbnail-only; the 12 severe kyu cards are fixed |

Totals when this plan was written: **133 techniques, 494 frames, 141 terms, 6
grades** (the README said 494 frames), `meta.version` 8. The repository now holds
**184 rows (177 named techniques + 7 forms), 737 frames, 178 terms, 11 grades**
and `meta.version` 9 — use those numbers, not the snapshot above.

The 1st dan is **source-complete** (21/21 credited videos, see
`DAN_SOURCES.md`) but **not frame-complete**: the re-captured stills were saved
without `source.start` / `source_time`, and `frames_ok` is `"ok"` on all 21
even where `FRAME_AUDIT.md` says pending. Fix that before adding 200 more
stills under the same convention.

---

## 1. The official content, per dan

### 1.1 How the PDF is laid out

- **Page 4:** one grid with a merged column headed “C.N. 1º DAN / C.N. 2º DAN”.
  The 13 nage and 7 katame names are shared in the *programme*, then split by
  the two exam sheets.
- **Page 5:** one grid with four columns, 3rd–6th dan. Text extraction loses
  the merged-cell boundaries; several items (seiza attacks, tokui waza, free
  work) cannot be assigned to a grade from the text layer alone. **Use pages
  9–12 for per-grade requirements**, and treat page 5 as corroboration.
- **Pages 7–12:** one exam sheet per dan. This is the authoritative section
  list for each grade.
- **Page 13:** the enumerated sequences for Ude Ate Jitsu no Kata, Ashi Ate
  Jitsu no Kata, Tambo Jitsu no Kata and Tanto Jitsu no Kata.
- **Page 16:** the weapon rule: “las armas, Tambo, Tanto, Hambo, Katana, y
  Pistola serán obligatoriamente de madera” (all weapons must be wooden) and
  “Todo trabajo que se realice con armas, éstas deberán ser simuladas.”

### 1.2 The shared 1st/2nd-dan list and its split

The programme page 4 prints 13 nage and 7 katame in one 1st/2nd-dan column.
The exam sheets split them **6 / 7** and **4 / 3**, with no overlap.

| # | Nage | 1st dan (p7) | 2nd dan (p8) |
|---:|---|:---:|:---:|
| 1 | Uki Otoshi | ✓ | |
| 2 | Kata Guruma | ✓ | |
| 3 | Morote Gari | ✓ | |
| 4 | Sasae Tsuri Komi Ashi | ✓ | |
| 5 | Ushiro Goshi | ✓ | |
| 6 | Tomoe Nage | ✓ | |
| 7 | Uchi Mata | | ✓ |
| 8 | Hane Goshi | | ✓ |
| 9 | Ura Nage | | ✓ |
| 10 | Yoko Guruma | | ✓ |
| 11 | Sumi Gaeshi | | ✓ |
| 12 | Tani Otoshi | | ✓ |
| 13 | Makikomi | | ✓ |

| # | Katame | 1st dan (p7) | 2nd dan (p8) |
|---:|---|:---:|:---:|
| 1 | Kata Te Jime | ✓ | |
| 2 | Hiza Gatame | ✓ | |
| 3 | Mune Gatame | ✓ | |
| 4 | Yonkyo | ✓ | |
| 5 | Gokyo | | ✓ |
| 6 | Tsukomi Jime | | ✓ |
| 7 | Ashi Kansetsu Gatame | | ✓ |

Consequences:

- Each name has exactly one `examinedAt` sheet. No 2nd-dan name is also a
  1st-dan name.
- The 2nd-dan sheet **swaps Yoko Guruma and Sumi Gaeshi** relative to the
  programme page, and keeps Tani Otoshi and Makikomi after them. Follow the
  sheet for 2nd-dan order.
- “The tribunal may ask anything up to 2nd dan” is handled by
  `cumulative: true`, not by adding `"dan2"` to every 1st-dan row.

### 1.3 2nd dan (C.N. 2º DAN) — 10 named techniques, 2 forms

**Exam sheet p8:**

1. **Kihon:** explain and demonstrate a fundamental chosen by the tribunal:
   psychology against several adversaries; work against blunt objects.
2. **Atemi:** short-distance punching — direct, circular, hooks, oblique.
3. **Uke:** evasions of short-distance punching — lateral, oblique, circular,
   body swings. Bunkai of the short-distance atemi and uke.
4. **Nage:** Uchi Mata, Hane Goshi, Ura Nage, Yoko Guruma, Sumi Gaeshi,
   Tani Otoshi, Makikomi.
5. **Katame:** Gokyo, Tsukomi Jime, Ashi Kansetsu Gatame.
6. **Ne-waza:** free work; four ways of turning uke face down with different
   final controls (two with tori on the ground, two with tori standing).
7. **Kata:** one chosen by the tribunal from Ude Ate Jitsu no Kata and Ashi Ate
   Jitsu no Kata.

**Named rows to add:**

| Section | Name | Proposed id | Source status |
|---|---|---|---|
| Nage | Uchi Mata | `nage.uchi-mata` | Kodokan verified metadata |
| Nage | Hane Goshi | `nage.hane-goshi` | Kodokan verified metadata |
| Nage | Ura Nage | `nage.ura-nage` | Kodokan verified metadata |
| Nage | Yoko Guruma | `nage.yoko-guruma` | Kodokan verified metadata |
| Nage | Sumi Gaeshi | `nage.sumi-gaeshi` | Kodokan verified metadata |
| Nage | Tani Otoshi | `nage.tani-otoshi` | Kodokan verified metadata |
| Nage | Makikomi | `nage.makikomi` | Soto-makikomi verified; family decision |
| Katame | Gokyo | `katame.gokyo` | **not found** |
| Shime | Tsukomi Jime | `shime.tsukomi-jime` | found, needs review |
| Katame | Ashi Kansetsu Gatame | `katame.ashi-kansetsu-gatame` | **not found** |

**Atemi and uke are families, not names.** Do not invent rows for “direct
punch” or “lateral evasion”. Model them as requirement rows:

| Requirement | Items (ES / EN) | Links |
|---|---|---|
| Atemi Waza — puño a corta distancia | Directos / Straight · Circulares / Circular · Ganchos / Hooks · Oblicuos / Oblique | `atemi.oi-tsuki`, `atemi.gyaku-tsuki`, `atemi.mawashi-tsuki`, `atemi.uraken` |
| Uke Waza — esquivas | Laterales / Lateral · Oblicuas / Oblique · Circulares / Circular · Balanceos del cuerpo / Body swings | `uke.*` kyu evasions and blocks |

This is the honest shape: the exam asks for categories of work, not ten new
Japanese names. The card says so.

**Forms.** Both are one-of-two at the exam. Their sequences are enumerated on
page 13 and can ship as real `sequence` arrays:

**Ude Ate Jitsu no Kata — defences against arm strikes (8):**

| # | Attack | Defence | Atlas link |
|---:|---|---|---|
| 1 | Migi Oi Tsuki | Migi O Soto Otoshi | `nage.o-soto-otoshi` |
| 2 | Migi Gyaku Tsuki | Migi O Uchi Gari | `nage.o-uchi-gari` |
| 3 | Migi Mawashi Tsuki (avanzando) | Migi Tai Otoshi | `nage.tai-otoshi` |
| 4 | Hidari Mawashi Tsuki (tsugi ashi) | Migi Harai Goshi | `nage.harai-goshi` |
| 5 | Migi Tettsui Uchi (avanzando) | Migi Ushiro Kiri Otoshi | `nage.ushiro-kiri-otoshi` |
| 6 | Migi Shuto Uchi (avanzando) | Migi Ippon Seoi Nage | `nage.seoi-nage` (variant; no exact row) |
| 7 | Migi Uraken (avanzando) | Hidari Ko Soto Gari | `nage.ko-soto-gari` |
| 8 | Migi Age Tsuki (tsugi ashi) | Migi Koshi Guruma | `nage.koshi-guruma` |

**Ashi Ate Jitsu no Kata — defences against leg strikes (8):**

| # | Attack | Defence | Atlas link |
|---:|---|---|---|
| 1 | Migi Oi Geri | Ushiro Morote Gari | `nage.morote-gari` (variant) |
| 2 | Hidari Mae Geri | Ko Soto Gake (por fuera) | `nage.ko-soto-gake` |
| 3 | Migi Mawashi Geri | Migi O Uchi Gari | `nage.o-uchi-gari` |
| 4 | Hidari Mae Mawashi Geri | Migi Uchi Mata | `nage.uchi-mata` (2nd dan) |
| 5 | Migi Yoko Geri | Ushiro Kiri Otoshi | `nage.ushiro-kiri-otoshi` |
| 6 | Hidari Mae Yoko Geri | Hidari Ko Soto Gari | `nage.ko-soto-gari` |
| 7 | Migi Mae Ura Mawashi Geri | Migi Ushiro Goshi | `nage.ushiro-goshi` |
| 8 | Migi Ushiro Geri | Ushiro Hidari O Uchi Gari | `nage.o-uchi-gari` (variant) |

This is why 2nd dan must come after the form model is built: both forms are
real sequences, not a single card.

### 1.4 3rd dan (C.N. 3º DAN) — 14 named techniques, 2 weapon forms

**Exam sheet p9:**

1. **Kihon:** work against white weapons; Go-no-sen-waza.
2. **Atemi:** Morote Tsuki, Mae Tobi Geri, Ushiro Ura Mawashi Geri.
3. **Uke:** Tetsui Uke, Otoshi Uke.
4. **Nage:** Seoi Otoshi, Kuchiki Taoshi, Ashi Guruma, Utsuri Goshi,
   Kaiten Nage, Kani Basami.
5. **Katame:** Ashi Gatame, Yubi Kansetsu, Kubi Kansetsu.
6. **Ne-waza:** free work on one technique: **Tokui Waza** (candidate writes the
   name on the sheet).
7. **Kata:** one chosen by the tribunal from Tambo Jitsu no Kata and Tanto
   Jitsu no Kata.

**Named rows to add:**

| Section | Name | Proposed id | Source status |
|---|---|---|---|
| Atemi | Morote Tsuki | `atemi.morote-tsuki` | Maria Merino found |
| Atemi | Mae Tobi Geri | `atemi.mae-tobi-geri` | **not found** |
| Atemi | Ushiro Ura Mawashi Geri | `atemi.ushiro-ura-mawashi-geri` | **not found** |
| Uke | Tetsui Uke | `uke.tetsui-uke` | **not found** |
| Uke | Otoshi Uke | `uke.otoshi-uke` | **not found** |
| Nage | Seoi Otoshi | `nage.seoi-otoshi` | Kodokan verified metadata |
| Nage | Kuchiki Taoshi | `nage.kuchiki-taoshi` | Kodokan verified metadata |
| Nage | Ashi Guruma | `nage.ashi-guruma` | Kodokan verified metadata |
| Nage | Utsuri Goshi | `nage.utsuri-goshi` | Kodokan verified metadata |
| Nage | Kaiten Nage | `nage.kaiten-nage` | Maria Merino found |
| Nage | Kani Basami | `nage.kani-basami` | Kodokan verified metadata |
| Katame | Ashi Gatame | `katame.ashi-gatame` | Kodokan verified metadata |
| Katame | Yubi Kansetsu | `katame.yubi-kansetsu` | **not found** |
| Katame | Kubi Kansetsu | `katame.kubi-kansetsu` | **not found** |

Notes:

- The sheet writes “MOROTE-TSUK” (missing I). Use **Morote Tsuki** and keep the
  sheet spelling as an alias.
- **Ashi Gatame** is the Kodokan `ude-hishigi-ashi-gatame` (a joint lock), not
  the osaekomi “ashi-gatame” pin. It is a different technique from the 2nd-dan
  **Ashi Kansetsu Gatame**. Do not merge them; make the glossary card explain
  the difference.
- **Kaiten Nage** is an Aikido-shaped throw; Maria Merino has a Jiu-Jitsu
  demonstration, so it is usable after review. Do not substitute a generic
  Aikido clip.
- **Yubi Kansetsu / Kubi Kansetsu** are federation/Aikido-shaped locks with no
  Kodokan equivalent. Instructor review is mandatory.

**Tambo Jitsu no Kata — stick defence (8), page 13:**

| # | Attack | Defence |
|---:|---|---|
| 1 | Grip right hand / right wrist | Nikyo with tambo |
| 2 | Migi Oi Tsuki | Migi Shuto Uke with tambo |
| 3 | Attack from above downward | Sankyo |
| 4 | Attack from above downward | Migi Ippon Seoi Nage |
| 5 | Oblique attack | Shiho Nage |
| 6 | Oblique attack | Hidari Kata Ude Kansetsu, Migi Koshi Nage |
| 7 | Zig-zag attack | Morote Uke, Migi O Soto Otoshi |
| 8 | Reverse attack | Waki Gatame, Migi Kote Gaeshi |

The text layer garbles step 2: it also prints “Migi Mawashi Geri, Yoko Geri a
la Rodilla, Nami Juji Jime con Tambo desde la Espalda.” Do **not** guess. Read
the rendered page and the RFEJYDA video before writing the `sequence`; it may
be one step with three counters or three sub-steps.

**Tanto Jitsu no Kata — knife defence (8), page 13:**

| # | Attack | Defence |
|---:|---|---|
| 1 | Collar grip, blade at left neck | Waki Gatame |
| 2 | Grip, blade forward at right side | Migi Harai Goshi |
| 3 | Circular attack, blade forward | Ude Gatame |
| 4 | Circular attack, blade forward | Hidari Gokyo (sheet: “GOKIO”) |
| 5 | Downward attack, blade forward | Migi Ippon Seoi Nage |
| 6 | Downward attack, blade forward | Migi O Soto Otoshi |
| 7 | Upward attack, blade forward | Ude Garami |
| 8 | Zig-zag attack, blade back | Morote Uke, Mune Gatame, Ko Soto Gari |

Two things to settle before this ships:

1. **Tanto step 4 uses Gokyo.** If the 2nd-dan Gokyo is a lock, this is the same
   lock; if it is the “Gokyo” throw sets, the sequence is wrong. Resolve the
   homonym first.
2. **Tanto is the highest safety bar in the project.** The sequence is done
   with a wooden replica, with a qualified instructor, and the card says so.

### 1.5 4th dan (C.N. 4º DAN) — 12 named techniques, 1 form

**Exam sheet p10:**

1. **Kihon:** Renko-Ho, Hanmi-Gamae.
2. **Atemi:** Yoko Fumikomi, Yoko Fumikiri.
3. **Uke:** Kakiwake Uke, Sukui Uke.
4. **Nage:** O Soto Guruma, Kibishu Gaeshi, Tawara Gaeshi, Ude Kime Nage,
   Juji Garami.
5. **Katame:** Sode Guruma Jime, Ryote Jime, Sankaku Jime.
6. **Ne-waza:** free defence against atemis, grabs, embraces, chokes, weapons.
7. **Free work:** with several ukes; free technical work against white weapons
   and blunt objects.
8. **Kata:** Ne Jitsu no Kata.

| Section | Name | Proposed id | Source status |
|---|---|---|---|
| Atemi | Yoko Fumikomi | `atemi.yoko-fumikomi` | **not found** |
| Atemi | Yoko Fumikiri | `atemi.yoko-fumikiri` | **not found** |
| Uke | Kakiwake Uke | `uke.kakiwake-uke` | Maria Merino found |
| Uke | Sukui Uke | `uke.sukui-uke` | **not found** |
| Nage | O Soto Guruma | `nage.o-soto-guruma` | Kodokan verified metadata |
| Nage | Kibishu Gaeshi | `nage.kibishu-gaeshi` | Kodokan “Kibisu-gaeshi” |
| Nage | Tawara Gaeshi | `nage.tawara-gaeshi` | Kodokan verified metadata |
| Nage | Ude Kime Nage | `nage.ude-kime-nage` | **not found** |
| Nage | Juji Garami | `nage.juji-garami` | **not found** (not Juji Gatame) |
| Shime | Sode Guruma Jime | `shime.sode-guruma-jime` | Kodokan verified metadata |
| Shime | Ryote Jime | `shime.ryote-jime` | Kodokan verified metadata |
| Shime | Sankaku Jime | `shime.sankaku-jime` | review: Kodokan teaches it inside Katame-no-kata; no dedicated named clip found |

- **Kibishu Gaeshi** is a spelling variant of **Kibisu Gaeshi** (踵返). Keep the
  programme spelling in `japanese`, add `aliases: ["Kibisu Gaeshi"]`, and point
  the card at the Kodokan video. Do not silently “correct” the syllabus.
- **Juji Garami** is not the Kodokan `ude-hishigi-juji-gatame` already in the
  atlas as `katame.juji-gatame`. It is a distinct federation arm entanglement.
  The glossary must contrast them.
- **Ne Jitsu no Kata** is not enumerated on page 13. The RFEJYDA video is the
  sequence; transcribe it or ship the form card with the video as the only
  sequence source. Do not invent steps.

### 1.6 5th dan (C.N. 5º DAN) — 8 named techniques, 1 form

**Exam sheet p11:**

1. **Kihon:** explain and demonstrate with several ukes: dynamic applications
   of Go-no-sen-waza.
2. **Atemi:** free work against several ukes, containing **Yama Tsuki**.
3. **Uke:** Kakete, Kuzure Ashi Bo Uke.
4. **Nage:** Yama Arashi, Daki Wakare, Hikikomi Gaeshi.
5. **Katame:** Te Gatame, Sankaku Gatame.
6. **Ne-waza:** free technical work of pins, locks, chokes and turning methods.
7. **Free work:** defence against firearms.
8. **Kata:** complete Kime no Kata.

| Section | Name | Proposed id | Source status |
|---|---|---|---|
| Atemi | Yama Tsuki | `atemi.yama-tsuki` | **not found** |
| Uke | Kakete | `uke.kakete` | **not found** |
| Uke | Kuzure Ashi Bo Uke | `uke.kuzure-ashi-bo-uke` | **not found** |
| Nage | Yama Arashi | `nage.yama-arashi` | Kodokan verified metadata |
| Nage | Daki Wakare | `nage.daki-wakare` | Kodokan verified metadata |
| Nage | Hikikomi Gaeshi | `nage.hikikomi-gaeshi` | Kodokan verified metadata |
| Katame | Te Gatame | `katame.te-gatame` | Kodokan verified metadata |
| Katame | Sankaku Gatame | `katame.sankaku-gatame` | Kodokan verified metadata |

- **Kuzure Ashi Bo Uke** is the variant of the existing kyu `uke.ashibo-uke`
  (`Ashi Bo Uke`). The contrast is the teaching point, not a duplicate.
- **Correction to `DAN_PLAN.md`:** it says 5th dan adds 7 names (1 uke). The
  sheet lists **two** uke names, `KAKETE` and `KUZURE-ASHIBO-UKE`, so the count
  is **8**, the whole-programme named total is **65**, not 64, and the final
  atlas total is **184** rows, not 183. This plan uses 8 and 184.
- **Kime no Kata** is the Kodokan 20-technique form (8 idori + 12 tachiai).
  The exam asks for it **complete**, not one of a choice. It is the first form
  in the project with a fixed, non-negotiable full sequence.

### 1.7 6th dan (C.N. 6º DAN) — no new names, 1 form

**Exam sheet p12:**

1. **Free work:** 20 minutes, related to competition, self-defence, and
   technical development on one or more blocks of the official programme.
2. **Kata:** complete **Kodokan Goshin Jutsu no Kata**.

There are **zero** new technique rows. The grade still exists, still has a
card, still has a form and a requirements list, and still appears in the
ladder. It is the proof that the atlas can model a grade that is not a name
list.

- **Kodokan Goshin Jutsu no Kata** is the Kodokan 21-technique form (12 toshu +
  9 buki). It is a Judo form, which is appropriate here: the official
  programme names it.
- The 20-minute free work is a practice requirement. The app cannot tick it.

### 1.8 What each dan uniquely adds

| Grade | New names | New forms | Exam shape | What is genuinely new |
|---|---:|---|---|---|
| 1st | 21 | 0 | kihon, atemi, uke, 6 nage, 4 katame, ne-waza, any kata to 1st | fingers/knuckles, foot blocks, pick-up and sacrifice throws |
| 2nd | 10 | 2 | short punches, evasions, 7 nage, 3 katame, 4 turns, one of two forms | first form model; first **non-named** atemi/uke families; first one-of-two kata |
| 3rd | 14 | 2 | white weapon + go-no-sen, 6 nage, 3 katame, tokui waza, one of two forms | first **weapon** forms; first free-choice technique (tokui waza) |
| 4th | 12 | 1 | 5 nage, 3 katame, free defence vs 5 attack types, multi-uke free work, Ne Jitsu | first form the PDF does **not** enumerate; first multi-uke free work |
| 5th | 8 | 1 | dynamic go-no-sen with several ukes, 1 atemi, 2 uke, 3 nage, 2 katame, firearms, Kime complete | first **firearms** requirement; first **complete** prescribed form |
| 6th | 0 | 1 | 20-minute free work, Goshin Jutsu complete | first **requirements-only** grade |

### 1.9 Weapons inventory

There are **no named weapon techniques** in 2nd–6th dan. Weapons appear only
as exam requirements and as two forms. That is good news for the safety bar.

| Grade | Weapon content | Named row? | Safety |
|---|---|---|---|
| 2nd | work against **blunt objects** (kihon) | no | practice requirement |
| 3rd | white-weapon work (kihon); **Tambo** and **Tanto** kata | forms only | wooden replica, instructor |
| 4th | free work against white weapons and blunt objects | no | practice requirement |
| 5th | free work against **firearms**; Kime no Kata (knife/sword) | form only | wooden replica, instructor |
| 6th | Goshin Jutsu (stick, knife, gun) | form only | wooden replica, instructor |

The official rule is explicit: **tambo, tanto, hanbo, katana and pistol must be
wooden**, and all weapon work must be simulated. Put that sentence, with its
page-16 citation, in `dan.weaponRule`, and show it on every weapon form.

### 1.10 Exam requirements summary

| Grade | Kihon | Atemi | Uke | Nage | Katame | Ne-waza | Free work | Kata |
|---|---|---|---|---|---|---|---|---|
| 2nd | psychology vs several; blunt objects | 4 punch families | 4 evasion families + bunkai | 7 | 3 | 4 turns (2 ground / 2 standing) | — | one of Ude Ate / Ashi Ate |
| 3rd | white weapon; go-no-sen | 3 | 2 | 6 | 3 | tokui waza (free choice) | — | one of Tambo / Tanto |
| 4th | renko-ho; hanmi-gamae | 2 | 2 | 5 | 3 | free defence vs 5 attack types | several ukes; white/blunt weapons | Ne Jitsu |
| 5th | dynamic go-no-sen, several ukes | 1 (inside free work) | 2 | 3 | 2 | free technical work | firearms | Kime, complete |
| 6th | — | — | — | — | — | — | 20 min, 3 themes | Goshin Jutsu, complete |

The page-5 items “desde posición seiza, realizar ataques/defensas” and “1º
trabajo libre sobre competición/defensa personal/desarrollo técnico” cannot be
assigned to a grade from the text layer. The 4th-dan sheet has the free defence
list; the 6th-dan sheet has the 20-minute free work. Do not encode the seiza
block until the rendered page or a federation instructor confirms which grade
owns it.

---

## 2. Data-model implications

### 2.1 What the 1st dan already put in the model

| Field | Exists? | Shape today | Enough for 2nd–6th? |
|---|---|---|---|
| `grades[].kind` | yes | `"kyu"` / `"dan"` | yes |
| `grades[].stripes` | yes | `1` | add 2–6 |
| `grades[].cumulative` | yes | `true` | copy to all dan |
| `grades[].syllabus` | yes | string | copy |
| `grades[].source` | yes | `{title,url,page}` | add `programmePage` |
| `grades[].requirements` | yes | array of `{id,kind,label}` | add `techIds`, `items`, `choice`, `minutes` |
| `techniques[].grade_id` | yes | `"dan1"` | copy |
| `techniques[].examinedAt` | yes | `["dan1"]` | copy |
| `techniques[].syllabusGroup` | yes | `"atemi"`… | copy |
| `techniques[].source` | yes | video object | copy |
| `techniques[].frames` | yes | `[{src,phase,source_time?}]` | add timestamps |
| `techniques[].cue/key_points/mistakes` | yes | EN + ES | copy |
| `techniques[].kind` | **no** | absent | add to new rows |
| `techniques[].sequence` | **no** | absent | add to forms |
| `techniques[].aliases` | **no** | absent | add where needed |
| `techniques[].examChoiceGroup` | **no** | absent | add to 2nd/3rd forms |
| `techniques[].frames_ok` | yes, but binary | `"ok"` everywhere | make three-state |
| `techniques[].source.start` / `frames[].source_time` | **no for dan** | 0/21 and 0/70 | add |

### 2.2 Grades

Add five grade objects after `dan1`, in this shape:

```js
{
  id: "dan2",
  label: "2nd dan",
  belt: "Black",
  color: "#1c1c1c",
  order: 7,
  kind: "dan",
  stripes: 2,
  cumulative: true,
  syllabus: "RFEJYDA Jiu-Jitsu 2022",
  source: {
    title: "Programa Oficial de Jiu-Jitsu — Cinturones Negros y Hojas de Examen",
    url: "https://www.rfejudo.com/documentos/efn/programas/Programa-cinto-negro-1%C2%BA-a-6%C2%BA-Dan-de-Jiu-Jitsu.pdf",
    page: 8,
    programmePage: 4
  },
  requirements: [ /* §2.5 */ ]
}
```

Same for `dan3` (`order: 8`, `stripes: 3`, `page: 9`, `programmePage: 5`),
`dan4` (`order: 9`, `page: 10`), `dan5` (`order: 10`, `page: 11`), `dan6`
(`order: 11`, `page: 12`).

`id` must stay `dan1`…`dan6`; it is used in URLs, storage, `?grade=` and
`grade.<id>` i18n keys.

Add `programmePage: 4` to `dan1` as a small correction.

### 2.3 Techniques

New rows keep the kyu/dan1 shape and add three fields:

```js
{
  id: "nage.uchi-mata",
  japanese: "Uchi Mata",
  translation: "Inner-thigh throw",
  literal: "uchi (inside) + mata (thigh)",
  category: "nage",
  grade: "2nd dan",
  grade_id: "dan2",
  belt: "Black",
  kind: "technique",
  syllabusGroup: "nage",
  examinedAt: ["dan2"],
  aliases: [],
  source: { title: "内股 / Uchi-mata", channel: "KODOKAN", url: "...", start: 0 },
  frames: [ /* 3–5 */ ],
  cue: "...",
  key_points: [ "..." ],
  mistakes: [ "..." ],
  views: 0,
  common: 0,
  order: 135
}
```

Rules:

- `literal` is mandatory for a named technique. No literal means no atoms and
  no card breakdown; that is a form, not a technique.
- `kind: "technique"` can be omitted (the pack defaults to it), but write it on
  all new rows so the validator can distinguish forms without inference.
- `examinedAt` contains **only** the sheet that lists the row.
- `source.start` is the second of the first captured frame. `frames[].source_time`
  is the second of each frame.
- `order` continues from 135; no collisions. Validator checks uniqueness.

**Makikomi modelling.** `Makikomi` is a family (wrapping throws), like `Atama
Waza` is a head-strike group. The 1st-dan precedent shipped `Atama Waza` as one
card. Do the same here: **one card named `Makikomi`**, `literal: "makikomi
(wrapping throw)"`, a cue that says “a family of wrapping sacrifice throws; the
reference form is Soto Makikomi”, and frames from the Kodokan **Soto-makikomi**
video. Do **not** add a new `kind: "group"` for one row; if a later dan needs
real groups, add the kind then with at least two rows and a test.

### 2.4 Forms

A form is a row in `techniques` with `kind: "form"`. It is **not** a second
array: every surface already iterates `techniques` (browse, guide, share,
audio, search), so a second array would ripple everywhere.

```js
{
  id: "kata.ude-ate-jitsu-no-kata",
  japanese: "Ude Ate Jitsu no Kata",
  translation: "Form of the arm strikes",
  literal: "ude (arm) + ate (strike) + jitsu (art) + no (of) + kata (form)",
  kind: "form",
  category: "kata",
  grade: "2nd dan",
  grade_id: "dan2",
  belt: "Black",
  syllabusGroup: "kata",
  examinedAt: ["dan2"],
  examChoiceGroup: "dan2-kata",       // one of two
  source: {
    title: "Ude Ate Jitsu No Kata",
    channel: "Jiu-Jitsu (España)",
    url: "https://www.youtube.com/watch?v=Zqx7NWmiQ1A",
    start: 0
  },
  sequence: [
    { n: 1, attack: "Migi Oi Tsuki", defence: "Migi O Soto Otoshi", techId: "nage.o-soto-otoshi" },
    { n: 2, attack: "Migi Gyaku Tsuki", defence: "Migi O Uchi Gari", techId: "nage.o-uchi-gari" }
    /* … 8 steps */
  ],
  frames: [
    { src: "cards/kata.ude-ate-jitsu-no-kata/01.jpg", phase: "1 · Oi Tsuki → O Soto Otoshi", source_time: 4, step: 1 }
    /* … one frame per step where the video is clean */
  ],
  cue: "Eight defences against arm strikes: uke attacks, tori throws.",
  key_points: [ "..." ],
  mistakes: [ "..." ],
  views: 0,
  common: 0,
  order: 145
}
```

Decisions inside that shape:

- **`literal` is allowed for display.** The form name is still a Japanese noun
  phrase and the glossary should cross-link `ude`, `ate`, `jitsu`, `kata`. But
  `parseParts` must return `[]` for `kind: "form"`. The form can be read; it
  cannot enter the name-building, proof or speed pools.
- **`sequence` is the complete official list**, even when only 8 of 20 steps
  have stills.
- **`frames[].step` links a still to a step.** It is optional; a form with 20
  steps does not need 20 images.
- **`examChoiceGroup`** marks a form the tribunal chooses between. 2nd dan:
  `dan2-kata` (Ude Ate / Ashi Ate). 3rd dan: `dan3-kata` (Tambo / Tanto). No
  group for 4th/5th/6th: those forms are prescribed.
- **`techId` on a step is optional.** If the exact atlas name differs
  (`Ippon Seoi Nage` vs `Seoi Nage`), use `relatedTechId` rather than a wrong
  `techId`. The validator only checks ids that are present.
- **A form has a cue, key points and mistakes** like a technique. It does not
  have a “translation” built from atoms only; the translation is curated.

### 2.5 Requirements

Extend the existing requirement object, backward-compatibly:

```js
{ id: "nage", kind: "techniques", label: "Nage Waza",
  techIds: ["nage.uchi-mata", "nage.hane-goshi", "..."] }

{ id: "atemi", kind: "families", label: "Atemi Waza — puño a corta distancia",
  items: [
    { es: "Directos", en: "Straight" },
    { es: "Circulares", en: "Circular" },
    { es: "Ganchos", en: "Hooks" },
    { es: "Oblicuos", en: "Oblique" }
  ],
  techIds: ["atemi.oi-tsuki", "atemi.gyaku-tsuki"] }

{ id: "kata", kind: "forms", label: "Kata",
  techIds: ["kata.ude-ate-jitsu-no-kata", "kata.ashi-ate-jitsu-no-kata"],
  choice: "one-of" }

{ id: "free-work", kind: "practice", label: "Trabajo libre",
  minutes: 20,
  items: [
    { es: "Competición", en: "Competition" },
    { es: "Defensa personal", en: "Self-defence" },
    { es: "Desarrollo técnico", en: "Technical development" }
  ] }
```

- `techIds` is the bridge between the requirement card and the rows. Today the
  1st-dan requirements have only labels; add `techIds` to them in Phase 0.
- `items` is for requirements that are categories of work, not rows (2nd-dan
  atemi/uke, 4th-dan free defence, 6th-dan free work).
- `choice: "one-of"` stops the card from implying both forms are required.
- `minutes` is only for the 6th-dan free work.
- `kind` values: `techniques`, `forms`, `families`, `practice`. Add i18n labels
  for `families` and keep the existing three.

### 2.6 Glossary and learn-data

**34 new atoms** (first appearance, exact parser list):

| Dan | New atoms |
|---|---|
| 2nd | `ate`, `gokyo`, `hane`, `mata`, `sumi`, `tani`, `tsukomi` |
| 3rd | `basami`, `kaiten`, `kani`, `kuchiki`, `tambo`, `tanto`, `taoshi`, `tobi`, `utsuri`, `yubi` |
| 4th | `fumikiri`, `fumikomi`, `kakiwake`, `kibishu`, `kime`, `ryote`, `sankaku`, `sode`, `tawara` |
| 5th | `arashi`, `daki`, `hikikomi`, `kakete`, `wakare`, `yama` |
| 6th | `goshin`, `kodokan` |

That is **34** unique atoms. `kime` first appears at 4th (`Ude Kime Nage`) and
again at 5th (`Kime no Kata`); count it once, under 4th. `goshi`,
`jitsu`/`jutsu`, `ne waza`, `atemi` and `makikomi` already resolve through
existing glossary variants or slots. `ne` resolves loosely through `Ne Waza`,
but the glossary should still explain the standalone sense “ground”.

For each atom:

- a `glossary` entry: `term`, `reading` (kanji), `group: "name-parts"`,
  `meaning`, `note`, `meaning_es`, `note_es`;
- a `termExtra` entry in `learn-data.js`: `kana`, `definition`, `mnemonic`,
  `confusedWith`.

Specific traps:

| Atom | Trap |
|---|---|
| `gokyo` | two senses: fifth wrist lock **vs** the `Gokyo` throw sets. The glossary must say both, and the technique card must be the lock. |
| `kibishu` | the programme writes `Kibishu`; Kodokan writes `Kibisu`. Alias, not correction. |
| `tsukomi` | programme `Tsukomi`; standard `Tsukkomi`. Alias. |
| `jitsu` / `jutsu` | already one glossary entry; keep the RFEJYDA `Jitsu` and the Kodokan `Jutsu` in one card. |
| `ne` | ground; contrast with `neko` (cat) and `ne-waza` (ground work). |
| `ate` | strike; contrast with `atemi` (striking technique) and `uchi` (strike/inside). |
| `kime` | decision/focus; contrast `Kime no Kata` with `Ude Kime Nage`. |
| `tambo` / `tanto` | short stick / knife; contrast `hanbo` (half staff) and `katana`. |
| `sankaku` | triangle; contrast `sankaku-jime` (choke) and `sankaku-gatame` (lock). |

Families: add only productive endings — `basami`, `taoshi`, `arashi`,
`wakare`, `hikikomi`, `fumikomi`, `fumikiri`, and the form family `no-kata`.
Do not make every atom a family.

Grammar: add 3–5 patterns, every example a real row:

- `X + basami` (Kani Basami)
- `X + taoshi` (Kuchiki Taoshi, Tani Otoshi)
- `X + no kata` (Ude Ate Jitsu no Kata, Tambo Jitsu no Kata, Kime no Kata)
- `X + guruma` already exists; extend examples with O Soto Guruma
- `X + gaeshi` already exists; extend with Tawara Gaeshi, Hikikomi Gaeshi

Do **not** add dan names to `starter` or `primer`.

Some atoms appear **only in form names**: `tambo`, `tanto`, `goshin`,
`kodokan` (and `kata`/`no`/`jitsu` in every form). They still need glossary
cards, and the form card must be able to teach them. A form-only grade (6th
dan) must not end up with an empty word pool: build a small **form-word** step
from the form's `literal` (teach `goshin`, `kodokan`, `kata`, `no`), then the
sequence. These are term items, not technique-name items, so the form still
never enters the name-building queue.

### 2.7 IDs, order and counts

| Slice | Rows added | Form rows in the slice | Orders | Running total |
|---|---:|---:|---|---:|
| Today | 133 (existing) | 8 of the 133 are kyu kata, not `kind:"form"` | 1–134 | 133 |
| 2nd dan | 12 (10 tech + 2 forms) | 2 | 135–146 | 145 |
| 3rd dan | 16 (14 tech + 2 forms) | 2 | 147–162 | 161 |
| 4th dan | 13 (12 tech + 1 form) | 1 | 163–175 | 174 |
| 5th dan | 9 (8 tech + 1 form) | 1 | 176–184 | 183 |
| 6th dan | 1 (0 tech + 1 form) | 1 | 185 | 184 |

Totals at the end: **184 rows, 175 glossary terms, 11 grades**. Frames:
roughly **734** (494 today + ~240 new). Audio: roughly **85 new clips per
language**.

Do not convert the 8 existing kyu kata rows to `kind: "form"` in this project.
They are already in lessons, speed and learner history; converting them would
change the meaning of existing progress. Document the inconsistency and leave a
separate migration if it ever matters.

---

## 3. Sources, frames and review

### 3.1 The source ledger

Extend `DAN_SOURCES.md` with a 2nd–6th-dan part, one table per grade:

| Column | Meaning |
|---|---|
| `grade` | `dan2` … `dan6` |
| `row` | atlas id |
| `name` | official name |
| `url` | video URL |
| `channel` | channel name |
| `checked` | date metadata was checked |
| `status` | `verified` / `review` / `missing` |
| `note` | spelling, variant, family, safety |

Status definitions:

- **verified**: title and channel match the technique; usable for frames.
- **review**: video exists but execution is Judo/Aikido-shaped or the channel
  is not the federation; a Jiu-Jitsu instructor must sign the cue and mistakes.
- **missing**: no credible public video after a documented search; the row
  waits or gets an instructor-filmed clip.

### 3.2 2nd-dan sources (metadata checked 2026-12-13)

| Row | Name | Source | Status |
|---|---|---|---|
| `nage.uchi-mata` | Uchi Mata | Kodokan `iUpSu5J-bgw` | verified metadata |
| `nage.hane-goshi` | Hane Goshi | Kodokan `M9_7De6A1kk` | verified metadata |
| `nage.ura-nage` | Ura Nage | Kodokan `Fgi9b8DJ5sQ` | verified metadata |
| `nage.yoko-guruma` | Yoko Guruma | Kodokan `MehP6I5cY2c` | verified metadata |
| `nage.sumi-gaeshi` | Sumi Gaeshi | Kodokan `5VhduA5xkbA` | verified metadata |
| `nage.tani-otoshi` | Tani Otoshi | Kodokan `3b9Me3Fohpk` | verified metadata |
| `nage.makikomi` | Makikomi | Kodokan `bWG9O1BVKtQ` (Soto-makikomi) | review: family |
| `katame.gokyo` | Gokyo | — | **missing** |
| `shime.tsukomi-jime` | Tsukomi Jime | Judo PSG Club Australia `xQz57UVog7g` | review |
| `katame.ashi-kansetsu-gatame` | Ashi Kansetsu Gatame | — | **missing** |
| `kata.ude-ate-jitsu-no-kata` | Ude Ate Jitsu no Kata | RFEJYDA `Zqx7NWmiQ1A` | verified metadata |
| `kata.ashi-ate-jitsu-no-kata` | Ashi Ate Jitsu no Kata | RFEJYDA `Sm_Kr7bWpkI` | verified metadata |

Do **not** use these near-misses:

- `mE5tkUTzCAc` is a belt-wide “Gokyo de Jiu-Jitsu CINTURON NEGRO - 2º DAN,
  2001” demonstration, not a clip labelled as the fifth wrist lock. Check it
  before use; do not assume it is the lock.
- `ClY7g_pX-4s` “Ude-hishigi-ashi-gatame” is the Kodokan lock that most likely
  corresponds to the **3rd-dan Ashi Gatame**, not the 2nd-dan Ashi Kansetsu
  Gatame.
- `OWgSOlCuMXw` “Ude-hishigi-juji-gatame” is the Kodokan Juji Gatame family,
  already in the atlas as `katame.juji-gatame`, not the federation Juji Garami.

### 3.3 3rd–6th-dan source gaps

A first pass found **16 rows** with no verified public video: two at 2nd dan
(§3.2) and fourteen at 3rd–5th. This is the critical path, not the code.

| Grade | Missing (first pass) | Found but needs review |
|---|---|---|
| 3rd | Mae Tobi Geri, Ushiro Ura Mawashi Geri, Tetsui Uke, Otoshi Uke, Yubi Kansetsu, Kubi Kansetsu | Morote Tsuki (Maria), Kaiten Nage (Maria) |
| 4th | Yoko Fumikomi, Yoko Fumikiri, Sukui Uke, Ude Kime Nage, Juji Garami | Kakiwake Uke (Maria) |
| 5th | Yama Tsuki, Kakete, Kuzure Ashi Bo Uke | — |

The pattern is clear: **Kodokan covers the throws and the standard locks;
the federation-specific atemi, uke and Aikido-shaped locks are the gap.**
A second search pass on the RFEJYDA channel and Maria Merino's channel may
reduce this by three to five rows, but it will not close it. Budget a one-day
instructor shoot for the remainder; it is cheaper than lowering the bar.

### 3.4 Form sources

All seven new forms have a credible source:

| Form | Grade | Source | Note |
|---|---|---|---|
| Ude Ate Jitsu no Kata | 2nd | RFEJYDA `Zqx7NWmiQ1A` | 8 steps, page 13 |
| Ashi Ate Jitsu no Kata | 2nd | RFEJYDA `Sm_Kr7bWpkI` | 8 steps, page 13 |
| Tambo Jitsu no Kata | 3rd | RFEJYDA `6hvYH5GT11c` | 8 steps, step 2 garbled in text |
| Tanto Jitsu no Kata | 3rd | RFEJYDA `c3XZV5-bxrg` | 8 steps, knife review |
| Ne Jitsu no Kata | 4th | RFEJYDA `EpmofTnAXxE` | not enumerated in PDF |
| Kime no Kata | 5th | Kodokan `1-YAOozPQNU` | 20 steps (8 idori + 12 tachiai) |
| Kodokan Goshin Jutsu no Kata | 6th | Kodokan `ZbjWCm53Osg` | 21 steps (12 toshu + 9 buki) |

The RFEJYDA channel (`Jiu-Jitsu (España)`, channel id
`UCSJNHkQ3mEAqKdhaNdGpAIA`) hosts the federation's official kata
demonstrations. Its descriptions name the tori and uke and their grades. That
is the best credit available for federation-specific forms. The videos are old
and sometimes low-contrast; check the frames before committing them.

### 3.5 The frame standard

`FRAME_AUDIT.md` is the rule. Restated for dan:

1. **Stance or grip** — where the bodies are before the action.
2. **Kuzushi** — the off-balance, if the technique has one.
3. **Entry or chamber** — the shape that makes the action possible.
4. **Action** — the throw, strike, lock or block. **This frame must show it.**
5. **Control or recovery** — where the bodies end.

Per category:

| Category | Frames | Phases |
|---|---:|---|
| Nage | 5 | grip, kuzushi, entry, throw, control |
| Atemi | 3 | guard, action, return to guard |
| Uke | 3 | attack, block, return |
| Katame / shime | 4 | grip, control, lock/choke, release or pin |
| Form | 6–12 | one still per framed step; full sequence stays text |

A short strike or a hold may use 3. A throw should use 5. If two frames are
interchangeable, one is not doing any work: drop it or replace it.

### 3.6 Capture and verification

The current 1st-dan pass is not reproducible: 0/21 rows have `source.start` and
0/70 frames have `source_time`. Fix that first.

Proposed reproducible path:

```sh
# 1. download one clean source at a workable height
yt-dlp -f "bv*[height<=720]" -o /tmp/dan-src.mp4 "<youtube-url>"

# 2. pull the exact phase frames
ffmpeg -ss <seconds> -i /tmp/dan-src.mp4 -frames:v 1 -q:v 2 cards/<id>/01.jpg
```

Then, for each row:

1. Watch the source once; find the cleanest single repetition.
2. Write `source.start` = the second of the first frame.
3. Capture 3–5 frames at phase boundaries; write `phase` and `source_time`.
4. Look at each still: does it show the phase named on the card?
5. Set `frames_ok` to `ok`, `review` or `pending`.
6. Add a row to `FRAME_AUDIT.md` (“fixed in this pass”).
7. Run `node scripts/audit-frames.js`; fix every repeated phase and backwards
   timestamp.

`yt-dlp` is not installed in the repo today, and neither is `ffmpeg`. Either
install both for the capture pass and document it, or commit a small
`scripts/capture-frames.js` wrapper so the next contributor does not repeat the
ad-hoc client that failed on `Hiraken`, `Sokutei Osae Uke` and `Mikazuki Geri
Uke`.

For forms, `frames[].step` is the link to `sequence[].n`. A form with 20 steps
may have 10 stills; that is honest as long as the sequence is complete and the
card says which steps are framed.

### 3.7 Review and safety gate

- A technique card's cue and mistakes come from the credited source or a named
  instructor. The exam sheet gives the exam structure, not the execution.
- Judo-shaped sources (Kodokan) need a Jiu-Jitsu instructor's sign-off where
  RFEJYDA execution differs. That applies to the 2nd-dan nage and to
  `Gokyo`, `Tsukomi Jime`, `Ashi Kansetsu Gatame`.
- Weapon forms are reviewed by a qualified instructor and describe **wooden
  replica / dojo practice**, never something to try from a phone.
- The exam checklist is a study aid; the dojo signs the grade.
- If a source cannot be found, the row ships later. A placeholder is worse than
  a smaller release.

---

## 4. Learning engine and every surface that changes

### 4.1 `learn.js`

- `buildFromAtlas`: carry `kind`, `sequence`, `examinedAt`, `syllabusGroup`,
  `aliases`; default `kind` to `"technique"`.
- `normalizePack`: same fields for fixtures and future packs.
- `parseParts`: if `tech.kind === "form"`, return `[]` before reading
  `literal`. This is the one guard that keeps forms out of the name engine.
- `validate`: do **not** error on `!tech.parts.length` for a form. Add
  `stats.forms`; keep the error for a technique with no parts.
- `buildQueue`: exclude `kind === "form"` from `techPool` and `mediaPool`;
  forms never become a lesson focus. Add a form-sequence item only when a
  grade is explicitly selected and the grade has forms.
- `buildProofQueue`: forms have no parts, so they are naturally excluded; add
  an explicit guard and a test.
- `buildExamQueue`: today it requires `tech.parts.length >= 2`, so a 6th-dan
  checkpoint is empty. Add `makeSequenceItem` (next step / attack → defence)
  and include forms for the selected grade. A requirements-only grade still
  gets a checkpoint.
- `renderGrading`: today `if (!pool.length) return ""` hides the 6th-dan card.
  Render a requirements-only card with `0 names · 1 form` and the practice
  rows. Keep “new at grade” and “everything below”.
- `renderGrading` below-pool: forms with no sequence items would count as
  permanently fragile. Count only rows with at least one assessable strand, and
  show forms separately as “practised / not yet”.
- **Form-only grades:** a grade with forms but no technique rows (6th dan) still
  needs a first lesson. Build a form-word step from the form's `literal`
  (terms), then the sequence. Do not leave the grade with an empty queue and do
  not put the form itself into the name-building queue.
- Mastery scoring: forms use the existing `read` / `see` / `apply` strands —
  recognise the form, match a step to its frame, order the sequence. No new
  mastery keys, no storage migration.
- Scope: dan must not leak into a kyu lesson, the daily pick, the proof queue or
  the starter set. Add the guard and a test.
- Storage: no migration. Add `settings.startGrade` only if the start-level
  decision is implemented in the caller (recommended).

### 4.2 `app.js`

- `renderBeltBar` / `beltChipsHTML`: already groups Kyus/Dan and renders
  stripes. Add `grade.dan2`…`dan6` keys; check 11 chips on a phone.
- `renderKyuGuide`: a grade with 0 techniques needs a requirements-only card,
  not `0 / 0`. The 6th-dan card must show the form and the free work. The
  requirement rows must render `items`, `techIds` links and the
  `choice: "one-of"` wording, not just `label`.
- `refreshExamCounts`: handle `pool.length === 0` without `0 / 0`; show the
  requirement count instead.
- `openModal` / the card renderer: add a form branch. A form shows its sequence
  strip, the step list, the exam group (“one of two”), the source and the
  safety note; it does not pretend to be a single technique.
- `activeTech()`: unchanged; browse includes forms. The form card is the branch.
- Browse: a dan6 selection must not show an empty grid. Show the grade's
  requirements and its form.
- `speedPool()`: exclude `kind === "form"`. A form with 8 frames would otherwise
  enter the frame/name round.
- Flashcards: exclude forms from the frame/name deck; forms get the sequence
  view.
- Daily pick / lesson: resolve “All grades” to a **start level** before calling
  `buildQueue` or `dailyPick`. New profile → 5th kyu; after that → last selected
  grade, or the lowest grade with unseen material. Browse and Glossary stay
  “everything”.
- `formatViews` / source link: unchanged for techniques; a form links to the
  official programme and its credited sequence video.
- Share button: a form shares its `t/<slug>` page like any other row.

### 4.3 `i18n.js`

Add, ES first then EN:

- `grade.dan2` … `grade.dan6` (“2nd dan · Black” / “2º dan · Negro”).
- `kyu.dan2` … `kyu.dan6`: one plain-language paragraph per grade, same voice
  as the kyu descriptions. `app.js` `renderKyuGuide` prints the key if it is
  missing, so this is not optional.
- `dan.form`, `dan.sequence`, `dan.step`, `dan.attack`, `dan.defence`,
  `dan.choice`, `dan.requirementsOnly`, `dan.weaponRule`, `dan.firearms`,
  `dan.tokui`, `dan.freeWork`, `dan.twentyMinutes`, `dan.noNewNames`,
  `dan.families`, `dan.pendingSource`.
- `dan.requirement.families` for the new requirement kind.
- `browse.forms`, `learn.sequenceNext`, `learn.sequenceOrder`,
  `learn.formCheckpoint`.
- Update `tagline`, `footer.meta`, `browse.ledeAll`, `app.tagline` counts;
  `index.html` hardcodes 133/141 and must be updated or derived.
- Japanese stays Japanese; never romanise a kanji without kana.

### 4.4 Share pages, `scripts/build-share.js`, `t/` and `w/`

- Every new technique and form gets `t/<slug>/` and `t/<slug>/en/`, plus
  `og.jpg`. Every new atom gets `w/<slug>/` and its English twin.
- Add `--grade=<id>` so a slice can be generated without redrawing all 184
  cards. The `data.js` mtime makes every existing card look stale otherwise.
- `t/index.html`: group by grade as well as category. With 184 rows a flat
  category hub buries the dan.
- Form page: render the sequence (attack → defence), the source, the exam
  group and the safety note. Do not render a fake single-technique lesson.
- Form `og.jpg`: draw the name, “Kata · 2nd dan · 8 steps”, and the stripe
  marks. Do not use a frame as the card.
- `gradeLabel` already reads `grade.<id>`; no change once the keys exist.
- The generator already derives counts from `DATA.techniques.length` in the
  main strings. Keep it that way.
- Commit the generated `t/` and `w/`, as `AGENTS.md` requires.

### 4.5 Audio

`scripts/build-audio.js` collects every technique name and glossary term, so
forms get clips automatically once they are rows.

Per slice:

```sh
ELEVENLABS_API_KEY=... node scripts/build-audio.js --check
ELEVENLABS_API_KEY=... node scripts/build-audio.js
```

Spanish uses the keyless Google TTS path; English needs the key. Do a slice at a
time, not all 85 clips at the end, so a missing name is caught with its content.

### 4.6 Service worker

Bump `CACHE` in `sw.js` for every shell/data change (`data.js`, `i18n.js`,
`app.js`, `learn.js`, `learn-data.js`, `guide-data.js`, `index.html`,
`styles.css`, share output). One bump per release, not per file. `t/` and `w/`
are not in the shell cache.

### 4.7 Guide

`guide-data.js` has one `dan` chapter with 1st-dan prose and a
`{ type: "grades", kind: "dan" }` block that already renders every dan grade.
Adding `kyu.dan2`…`dan6` will fill the cards, but the chapter title and intro
stay 1st-dan-only unless edited.

Change:

- title “El primer dan” → “Los grados dan” / “The dan grades”;
- minutes 5 → 8–10;
- intro that explains the ladder, the cumulative expectation and the weapon
  boundary;
- one short paragraph per dan (via `kyu.danN`), including the 6th-dan “no new
  names” honesty;
- a `safety` note with the page-16 wooden-weapon rule.

`guide.js` `gradeCard` currently prints only `requirement.label`. Extend it to
render `items`, `techIds` links and the `choice: "one-of"` wording, so the book
and the app tell the same exam story.

`scripts/validate-guide.js` currently only checks that a chapter with id `dan`
exists. Tighten it: every dan grade must have a non-empty `kyu.<id>` string and
must appear in the guide's dan block.

### 4.8 Docs

- `README.md`: 133 → 184 techniques, 494 → ~734 frames, 141 → 175 terms,
  “first dan” → “1st–6th dan”, remove “2nd–6th planned as later slices”. Fix
  the 494 frame count.
- `data.js` `meta.version`, `meta.updated` and `meta.note`: bump per slice; the
  note should name the grades that now have cards and sources.
- `AGENTS.md`: add “a form has no learned atoms and must not enter name, proof
  or speed queues”; “a dan row without a credited source and a reviewed frame
  set must not ship”; “weapon forms are reviewed by a qualified instructor,
  wooden replicas only”; “6th dan has no technique rows; an empty pool is not
  an error”; “regenerate `t/`/`w/` after dan content, `--grade=<id>` for one
  slice”.
- `DAN_SOURCES.md`: extend with the 2nd–6th ledger.
- `FRAME_AUDIT.md`: add a per-dan “fixed in this pass” table; keep the rule.

### 4.9 Validators and tests

`scripts/validate-learn.js` — add:

1. Every dan grade has `kind`, `stripes` 1–6, `cumulative: true`, `syllabus`,
   `source.page` (7–12) and `programmePage` (4–5).
2. Every dan technique has `kind: "technique"`, 3–5 frames, unique phases,
   cue, key points, mistakes, a credited source, `examinedAt` containing its own
   grade, and no `examinedAt` grade earlier than `grade_id`.
3. Every form has `kind: "form"`, an empty pack `parts` array (its `literal`
   is display-only), a non-empty `sequence`, a source, and at least 6 frames or
   an explicit `frames_ok: "pending"`.
4. Every `sequence[].techId` / `relatedTechId` resolves; `n` is unique and
   ascending.
5. Every `examChoiceGroup` has ≥2 members in the same grade.
6. 6th dan has zero technique rows, ≥1 requirement and exactly one form.
7. No dan row in `starter` or `primer`.
8. Every new atom has a definition and a mnemonic.
9. `order` is unique and continues from 135.
10. Every dan `source.start` is a finite number; every frame has `source_time`.

`scripts/test-learn.js` — add:

- “2nd dan” group: 10 techniques + 2 forms, frames/sources present, forms have
  8 steps, forms never appear in `buildQueue` / `buildProofQueue` / speed pools.
- “cumulative”: a 3rd-dan grading card counts kyus + 1st + 2nd below.
- “6th dan”: no technique rows, one form, a non-empty grading card and a
  non-empty exam checkpoint.
- “scope”: a new store with `grade: "all"` resolves to 5th kyu; a kyu lesson
  contains no dan item.
- “forms”: a form fixture with `parts: []` passes `Core.validate` and produces a
  sequence item, not a `decode_name` item.
- “share”: `build-share --grade=dan2 --no-images` writes 12 pages and leaves
  other grades untouched.

`scripts/audit-frames.js` — add a `frames_ok` report and a form rule: unique
`step`, `step` resolves, `phase` starts with the step number for forms.

`scripts/validate-guide.js` — every dan has a `kyu.<id>` description.

---

## 5. Roadmap

Estimates are focused working days. Content and review dominate; the code is
front-loaded.

### Phase 0 — Truth, schema and the frame debt (4–6 days)

**Code/data**

- Add `kind`, `sequence`, `examChoiceGroup`, `aliases` to the pack model;
  `parseParts` form guard; `validate` form exemption; `stats.forms`.
- Extend `requirements` with `techIds`, `items`, `choice`, `minutes`; add the
  1st-dan `techIds` and `programmePage`.
- Three-state `frames_ok`; add `source.start` / `source_time` to the 21 1st-dan
  rows where the capture is known, and mark the rest `review`/`pending`.
- Add `--grade=` to `build-share.js`.
- No visible 2nd-dan content yet.

**Content/research**

- Extend `DAN_SOURCES.md` with 2nd–6th statuses.
- Resolve the `Gokyo` homonym with an instructor.
- Commission the missing 2nd-dan clips (`Gokyo`, `Ashi Kansetsu Gatame`) or
  locate a federation source.
- Clear the 48 pending/thumbnail 1st-dan frames across 16 techniques; fix the
  three download failures.

**Acceptance:** `validate-learn.js` still passes on 133 rows; a synthetic form
fixture passes and produces no name items; the 1st-dan rows carry timestamps or
an honest `review`/`pending` status; `audit-frames.js` is clean of repeated
phases.

### Phase 1 — 2nd dan, the form vertical slice (8–11 days)

**Content**

- 10 named rows with 3–5 frames each (~45 frames), cue, key points, mistakes,
  source.
- `Makikomi` as a family card from Soto-makikomi.
- 2 forms with 8-step sequences and 8 frames each (~16 frames).
- 2nd-dan requirements: kihon, atemi families, uke families, nage, katame,
  ne-waza, kata choice.
- 34 atoms are not all in this slice: only the 2nd-dan subset (`ate`, `gokyo`,
  `hane`, `mata`, `sumi`, `tani`, `tsukomi`).

**Product**

- Grade chip and card; `kyu.dan2`; guide paragraph; audio for the 12 rows and
  the 7 atoms; share pages for 12 rows; cumulative card.
- Form card, sequence strip, one-of-two exam copy.
- Start-level resolution for “All grades” in the caller.
- Validator/test additions for forms and scope.

**Acceptance:** select 2nd dan, browse 12 rows, open both forms, read their 8
steps, hear the names, run a lesson and a checkpoint offline, see the exam
requirements and the one-of-two choice, share a card; a 5th-kyu lesson never
contains a 2nd-dan row; `t/` has 12 new pages; all four checks pass.

**Gate:** if `Gokyo` and `Ashi Kansetsu Gatame` still have no reviewed source,
the slice is **not** released at full parity. Do not ship 8/10 and call it 2nd
dan.

### Phase 2 — 3rd dan, weapons (7–9 days)

- 14 named rows (~56 frames); Tambo and Tanto forms (8 steps, 8 frames each);
  weapon safety note; one-of-two exam copy.
- Source sprint for the 6 missing atemi/uke/lock rows; instructor review for
  Kaiten Nage and the weapon forms.
- 3rd-dan atoms (`basami`, `kaiten`, `kani`, `kuchiki`, `tambo`, `tanto`,
  `taoshi`, `tobi`, `utsuri`, `yubi`), audio, share pages.
- Tokui Waza as a free-text practice requirement, not a card.

**Acceptance:** 3rd-dan scope, both forms, both sources, the choice copy, the
wooden-weapon rule on the cards; no weapon row without a review; all checks
pass.

### Phase 3 — 4th and 5th dan (8–10 days)

- 12 + 8 named rows (~80 frames), Ne Jitsu (8–12 frames), Kime (20 steps,
  12 frames).
- 4th-dan free defence and multi-uke free work as practice requirements.
- 5th-dan firearms requirement and “complete Kime” copy.
- Atoms (`fumikiri`, `fumikomi`, `kakiwake`, `kibishu`, `kime`, `ne`, `ryote`,
  `sankaku`, `sode`, `tawara`, `arashi`, `daki`, `hikikomi`, `kakete`,
  `wakare`, `yama`), audio, share pages.
- Kibishu/Kibisu and Juji Garami/Juji Gatame contrast cards.

**Acceptance:** both grades render; Kime is marked complete, not one-of; the
4th-dan free work is clearly not machine-graded; all checks pass.

### Phase 4 — 6th dan and the whole ladder (3–4 days)

- Goshin Jutsu form (21 steps, 12 frames), 20-minute free-work requirement.
- Requirements-only grading card; 0-name grade chip; guide section; share page
  for the form.
- Whole-ladder cumulative readiness; “everything below” for 6th dan.
- Mobile pass at 200% text, dark theme, 44 px targets.

**Acceptance:** 6th dan has no empty technique list, no empty grading card and
no empty first lesson/checkpoint; the card says “no new names” and names the
form and the free work; all checks pass.

### Phase 5 — Publish (3–4 days)

- Full `node scripts/build-share.js`; hub grouped by grade; OG cards; commit
  `t/` and `w/`.
- Full audio `--check`; regenerate missing clips.
- `sw.js` `CACHE` bump; README/AGENTS/DAN_SOURCES/FRAME_AUDIT updated.
- Final validation, visual frame audit, content/safety review.

**Acceptance:** the shipped site has a page for every dan row and atom, the
docs match the counts, every shipped card has a source, every weapon form has a
review, and all checks pass.

Total: **33–44 focused days**. The range is wide because the source shoot and
the instructor reviews are outside the code estimate; the low end assumes the
two 2nd-dan clips and the source sprint land on the first attempt.

---

## 6. Risks and open decisions

### 6.1 Risks

| Risk | Impact | Mitigation |
|---|---|---|
| `Gokyo` is the throw sets, not the fifth lock | wrong card, wrong Tanto step 4 | resolve with an instructor before Phase 0 ends; do not link the 2001 Gokyo videos |
| 2nd-dan `Gokyo` / `Ashi Kansetsu Gatame` have no source | 2nd dan cannot ship at full parity | commission two clips in Phase 0; this is the critical path |
| 3rd–5th atemi/uke have no public source | ~14 rows blocked | one-day instructor shoot; do not substitute karate/Aikido clips |
| Tanto (knife) review | highest safety bar | ship Tambo first; Tanto only after a weapons-qualified instructor signs it |
| 6th dan has no names | empty grade, empty pools | requirements-only card, form checkpoint, honest copy; test it |
| Forms enter the name engine | broken lessons, fake “names” | `parseParts` guard + `validate` exemption + tests |
| Cumulative inflation | 6th dan looks permanently fragile | count only assessable rows; show forms separately |
| Old RFEJYDA videos are low quality | poor frames | check contrast; use a second source or instructor clip where needed |
| Spelling variants (Kibishu/Tsukomi/Jitsu) | search and cards disagree | `aliases` + glossary notes; never silently “correct” |
| Share hub grows to 184 rows | unbrowsable | group by grade; `--grade` filter |
| Scope leak into kyu lessons | beginner sees a dan technique | start level + scope test |
| Service worker serves stale data | old counts, missing rows | bump `CACHE` each release |
| 1st-dan frame debt repeats | new frames fail the audit | clear the 48 pending/thumbnail frames in Phase 0; record timestamps |

### 6.2 Decisions still needed

1. **Gokyo.** Is the 2nd-dan `Gokyo` the fifth wrist lock (like `Yonkyo`), or
   the `Gokyo` throw sets? Recommended: the lock; confirm with an instructor.
2. **2nd-dan missing two.** Commission clips, or ship a partial grade?
   Recommended: commission; do not lower the parity bar.
3. **3rd-dan Tambo vs Tanto.** Both are in the programme and the exam asks one.
   Recommended: build both; publish 3rd dan only when both are reviewed. If
   Tanto review fails, publish Tambo and label Tanto “pending review” rather
   than pretend the choice is complete.
4. **6th dan.** Include it as a requirements-only grade. Recommended: yes. It
   is the only way to prove the ladder ends honestly.
5. **Kyu kata conversion.** Convert the 8 existing kata rows to `kind:"form"`?
   Recommended: no, not in this project; it would change existing learner
   history. Document the inconsistency.
6. **Sequence quiz.** Add `sequence_next` / `sequence_order` items for every
   enumerated form? Recommended: yes for 2nd/3rd and for Kime/Goshin once
   transcribed; text-only form pages are a fallback, not the goal.
7. **Aliases.** Add `aliases` to data and search? Recommended: yes, for
   Kibishu/Kibisu, Tsukomi/Tsukkomi and the sheet typo `MOROTE-TSUK`.
8. **Source shoot.** One day with a qualified instructor for the ~16 missing
   rows. Recommended: yes; it is cheaper than an unsourced card.
9. **Start level.** Resolve in the caller or in `buildQueue`? Recommended: in
   the caller (`renderDashboard`, `renderLearn`) so `buildQueue` stays literal and
   the existing tests and shared lessons keep working.
10. **Seiza block.** Page 5 cannot be assigned to a grade from the text layer.
    Recommended: leave it out until the rendered page or an instructor confirms.

---

## 7. Acceptance criteria for the whole project

- 11 grades render, each with a card, a reason to exist and a correct count.
- 184 rows: 44 new named techniques + 7 forms, plus the existing 133.
- Every dan technique has 3–5 frames, a cue, key points, mistakes and a
  credited source, exactly like a kyu.
- Every form has a complete sequence (where the official programme enumerates
  it), a source, a card, a share page and an exam row; it never enters the
  name, proof or speed queues.
- No placeholder card in a shipped grade. A row without a reviewed source
  waits.
- 6th dan has no technique rows and no empty grading card; it names one form
  and one 20-minute free work.
- `examinedAt` matches the exam sheets; “everything below” comes from
  `cumulative`, not duplicated rows.
- The grading card shows “new at this grade” and “everything below”; a 6th-dan
  candidate is not told they have zero work.
- “All grades” includes dan; the lesson builder and daily card start at the
  learner's level, not at a black-belt technique.
- Selecting a kyu never mixes in dan; selecting a dan shows that dan.
- Forms and partial rows do not make a grade look permanently fragile.
- `t/<slug>` and `w/<slug>` exist for every new row and term; the hubs are
  grouped and the counts are correct.
- `node scripts/validate-learn.js`, `node scripts/test-learn.js`,
  `node scripts/audit-frames.js` and `node scripts/validate-guide.js` pass.
- `node scripts/build-audio.js --check` reports no missing clips.
- Existing kyu progress, known-list migration, shared lessons and export/import
  still work unchanged.
- Every weapon form carries the wooden-replica rule and a named reviewer.
- The docs (README, AGENTS, DAN_SOURCES, FRAME_AUDIT) match the counts and the
  scope.

---

## 8. Recommendation

Ship **2nd dan next**, after a short Phase 0 that makes the frame pass
reproducible and builds the form model. 2nd dan is the best next slice because
it is the only later grade whose named list is almost source-complete: six
Kodokan throws, one family card, two RFEJYDA forms, and only two rows
(`Gokyo`, `Ashi Kansetsu Gatame`) that need an instructor clip. It also forces
the two things the rest of the ladder needs: a form that is not a fake
technique, and an exam card that can say “one of two”.

Do not start with 3rd dan because it is the weapon grade and the source gaps
are wider. Do not start with 6th dan because it has no names and would prove the
UI before it proves the content, although its requirements-only card should be
built and tested in Phase 0–1.

The ladder is not finished when the last name is added. It is finished when the
atlas can show a 6th-dan card that honestly says “no new names, one form, a
20-minute free work”, and a 2nd-dan card whose two forms open into real
sequences with real sources. That is the standard this plan asks for.
