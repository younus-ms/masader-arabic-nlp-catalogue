# سجل العمل — Masader Open Data project

## 1. المصدر — Source
- Catalogue: `https://github.com/ARBML/masader` (official repository of Masader, the ARBML Arabic NLP data catalogue).
- Version used: commit `84252569c52d83a3aada8eff3dcf206d01f4bcf6`, commit date `2026-12-13T10:13:07+03:00`.
- Download path: `git clone` + `git checkout <commit>`, then read every file in `datasets/` — 1,164 JSON files, one record each. No API call is made at run time.
- Cross-check, same day: the site's own endpoint `https://web-production-25a2.up.railway.app/datasets` returned **1,162** records. The two missing from the endpoint are `AraMS-28k` and `SHAMS`, both recent additions. The app counts from the repository (the complete source) and records the gap in analysis 61.
- Licence: repository GPL-3.0 (as GitHub reports it; the licence file is the full GPL-3.0 text). Each record declares its own data licence.

## 2. البناء — Build
1. `build_data.py` reads the 1,164 raw records, writes `data/records.json` (untouched) and `data.json` (compact payload, 758 KB, interned vocabularies, no abstract/description text).
2. `build_app.py` assembles `Masader.html` = head + CSS + `<script id="masader-data">` + the parts in `src/` (core, explanations, screens, analyses 1–61, analyses 62–101, sources, wiring).
3. The app computes every figure at run time from the embedded snapshot. No external library, no network call, hand-written SVG charts.

## 3. المحتوى — Content
- Screens: overview, time series, country comparison, simulation, 101 numbered analyses in 8 sections, sources and method.
- 8 sections: مصر أولاً (12), الزمن (12), اللغة واللهجة والكتابة (7), الشكل والحجم (13), المهام والموضوعات (12), الترخيص والوصول (13), الجهات والنشر (9), جودة السجل (15). Total **101**.
- Every screen, chart, table and control carries a collapsed plain explanation (what it measures, an everyday analogy, where the numbers come from, why it matters), in Arabic and English.
- Every analysis prints: the computed figures, the formula with its real numbers, the assumption, and a conclusion drawn from the data.

## 4. أخطاء بيانات اتكشفت — Data errors found
| # | What | Count | How the app handles it |
|---|---|---|---|
| 1 | Records with `Volume = 0` (impossible as a measurement: a dataset of 0 sentences/hours is not a dataset) | 5 (`ALUE`, `Arabic Wiki data Dump 2018`, `ARL Arabic Dependency Treebank`, `TRECVID 2005 Keyframes & Transcripts`, `XTREME`) | Treated as gaps, excluded from every mean and sum, named in analysis 30 |
| 2 | Records whose unit cannot describe their form (text counted in images; images counted in videos) | 2 (`ArAIEval 2024 Task 2`, `PSL-STEM`) | Left in the catalogue, flagged in analysis 60 |
| 3 | Records above the schema's declared maximum year (2025) | 57 at 2026 | Reported in analysis 58; 2026 handled as a partial year everywhere |
| 4 | Records declaring more than the schema's five-task maximum | 8 (largest: `BALSAM` with 20) | Counted as declared, flagged in analysis 59 |
| 5 | Sub-dialect lists whose parts do not add up to the record's own volume (mostly exact multiples 2×, 4×, 5×, 9×) | 8 of 93 | The record's own volume is always used; parts are shown as parts, never summed (analyses 11, 57) |
| 6 | Duplicate records: same link, year, volume and unit under two names | 1 clear pair (`NEMLAR: Written Corpus` / `NEMLAR Written Corpus`, one text and one audio, same 500,000 tokens) | Counted as the source counts (1,164), named in analyses 56 and 100 |
| 7 | Repository and endpoint disagree | 1,164 vs 1,162 | Analysis 61; the app counts from the repository and states the difference |

## 5. التحقق — Verification
- `python3 verify.py` → recomputes **44 figures** from `data/records.json` with independent code (no shared function with the app) → `verify-expected.json`.
- `node tools/verify_page.mjs` → opens `Masader.html` in real Chrome (CDP), clicks every tab and every option of every select in both languages, opens every explanation, reads the `[data-f]` figures the page prints, and compares them with the independent recomputation.
- Result: **44/44 matched, 0 failed, 0 JavaScript errors, 76 control clicks, 101/101 analysis cards complete in Arabic and English**.
- `node tools/run_selftest.mjs` → the app's own `?selftest=1` run: 0 errors, 6 screens, 16 charts, 24 tables, 117 explanations.
- Screenshots: 16 real PNGs in `screenshots/`, reviewed visually; three defects found and fixed: median years printed with a thousands separator (`2,020`), a `0.0` axis tick on a zero-decimals chart, and a bidi-mangled rate expression in the simulation assumptions.

## 6. القيود — Limits
- Türkiye and South Africa are **not covered** by this source: its dialect field describes Arabic dialects and neither country has one. Stated on the sources screen with pointers to the sibling projects in the same Drive folder that do cover them.
- No prices: the `Cost` field is empty in most paid records.
- No update dates: the only time field is the publication year.
- The sub-dialect lists are incomplete (93 of 1,164 records), so the wider Egypt definition is a floor, not a ceiling.
