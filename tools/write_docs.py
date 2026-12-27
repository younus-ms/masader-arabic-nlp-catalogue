import os

OUT = "."

README = """# كتالوج مسادر — Masader Arabic NLP catalogue
### تطبيق تحليل من كتالوج البيانات العربية (مصادر / ARBML) — ملف HTML واحد يعمل بدون إنترنت

**الملف:** `Masader.html` (حوالي 1.2 ميجابايت، البيانات مخزّنة جواه). افتحه بالدبل كليك، مفيش تثبيت ومفيش إنترنت.

## بالعربي

### إيه ده؟
تطبيق واحد بيحلّل **كتالوج مسادر** للبيانات العربية: 1,164 سجلاً، كل سجل بيانات أو مجموعة بيانات عربية بميتاداتا كاملة (اللهجة، الشكل، الحجم، الترخيص، المهام، الجهة، السنة). اللقطة من المستودع الرسمي `ARBML/masader` عند الإصدار `8425256` بتاريخ 2026-12-13.

### الشاشات
| الشاشة | فيها إيه |
|---|---|
| نظرة عامة | 8 أرقام رئيسية (الكتالوج، مصر، الساعات، التراخيص)، أربع جمل محسوبة، رسم النشر سنة بسنة، جدول تغطية كامل |
| السلاسل الزمنية | 10 مقاييس تختار منها (عدد، تراكمي، شكل، لغة، مصر، مؤسسة مصرية، غير تجاري، ساعات) من 2001 لـ 2026 |
| مقارنة الدول | مصر جنب 22 دولة عربية و3 أقاليم على 7 أبعاد (لهجة، شكل، وصول، ترخيص، موضوع، مهمة، استضافة) |
| محاكاة | إسقاط تراكمي 2027–2035 بمعادلة ظاهرة وحد أعلى وأدنى، مفصول عن المقاس |
| التحليلات المرقّمة | **101 تحليل** في 8 أقسام، كل واحد بمعادلة بأرقامها وافتراض وخلاصة مستخرجة من البيانات |
| المصادر والمنهج | الناشر، الإصدار، الترخيص بالحرف، قيد الاستخدام التجاري، مسار السحب، حدود المصدر، قاموس 18 حقلاً |

### المبادئ
- **مصر أولاً:** قسم كامل من 12+ تحليل عن مصر، وتعريفان معلنان (حقل اللهجة = Egypt يعطي 57، والتعريف الأوسع يعطي 127).
- **مفيش اختراع رقم:** كل رقم بيتحسب من اللقطة، وكل تحليل بيعرض معادلته بأرقامها.
- **الفراغات تفضل فراغات:** السنة الجزئية معلّمة، والأصفار المنشورة (5 سجلات) بتتعامل كفراغ مش كصفر.
- **مفيش جمع بين وحدات:** الجمل والتوكنات والساعات والوثائق بتتحسب كل واحدة لوحدها.
- **الأقاليم مش دول:** سجلات «الشام» و«الخليج» و«شمال أفريقيا» و«مختلط» مش بتُحسب لأي دولة.

### التحقق
- `verify.py`: يعيد حساب **44 رقماً** من الملفات الخام بكود مستقل تماماً عن التطبيق.
- `tools/verify_page.mjs`: يفتح التطبيق في كروم حقيقي، يقرأ الأرقام المطبوعة، يقارنها، ويضغط كل شاشة وكل قائمة في اللغتين.
- النتيجة: **44/44 مطابق، 0 خطأ JavaScript، 101/101 تحليل مكتمل في اللغتين**.
- 16 لقطة شاشة حقيقية في `screenshots/`.

## English

### What it is
A single offline HTML app analysing the **Masader** catalogue of Arabic datasets: 1,164 records, each an Arabic dataset with full metadata (dialect, form, volume, licence, tasks, provider, year). Snapshot from the official `ARBML/masader` repository at commit `8425256`, dated 2026-12-13.

### Screens
| Screen | What it holds |
|---|---|
| Overview | 8 headline figures (catalogue, Egypt, hours, licences), four computed sentences, a publication-year chart, a full coverage table |
| Time series | 10 selectable measures (count, cumulative, form, language, Egypt, Egyptian institution, non-commercial, hours) from 2001 to 2026 |
| Country comparison | Egypt beside 22 Arabic countries and 3 regions across 7 dimensions (dialect, form, access, licence, domain, task, host) |
| Simulation | Cumulative projection 2027–2035 with a printed formula and upper/lower bounds, kept apart from measured figures |
| Numbered analyses | **101 analyses** in 8 sections, each with the formula and its real numbers, an assumption and a conclusion drawn from the data |
| Sources and method | Publisher, release, licence word for word, the commercial-use restriction, the download path, the source's limits, a dictionary of 18 fields |

### Principles
- **Egypt first:** a full section of 12+ Egypt analyses, with two declared definitions (Dialect = Egypt gives 57; the wider definition gives 127).
- **No invented numbers:** every figure is computed from the snapshot, and every analysis prints its formula with its numbers.
- **Gaps stay gaps:** the partial year is marked, and the five published zeros are treated as gaps, not zeros.
- **No summing across units:** sentences, tokens, hours and documents are counted separately.
- **Regions are not countries:** Levant, Gulf, North Africa and mixed records enter no country figure.

### Verification
- `verify.py` recomputes **44 figures** from the raw record files with code entirely independent of the app.
- `tools/verify_page.mjs` opens the app in a real Chrome, reads the printed figures, compares them, and clicks every screen and control in both languages.
- Result: **44/44 matched, 0 JavaScript errors, 101/101 analyses complete in both languages**.
- 16 real screenshots in `screenshots/`.

### Source, licence and commercial use
The catalogue is published in a public GitHub repository under **GPL-3.0** (as GitHub reports it). Each record declares its own data licence: 408 records do not bar commercial use, **369 are non-commercial** (CC BY-NC, LDC agreement, ELRA, RAIL), 326 are unknown and 61 custom. "Unknown" is not permission. This app redistributes no one's data; it analyses the catalogue's metadata and cites it.

### Files
```
Masader.html          the app (single file, offline)
data/records.json     the untouched 1,164 record files at the snapshot commit
build_data.py         builds the compact payload from the records
build_app.py          assembles Masader.html from src/
src/                  the app's parts (core, explanations, screens, analyses, sources, wiring)
verify.py             independent recomputation of 44 figures
verify-expected.json  its output
tools/                CDP driver, self-test, page verification, screenshots
screenshots/          real screenshots, both languages
LOG.md                what was done, in order, with the numbers
CODE-GUIDE.md         how the app is built, part by part
```
"""

LOG = """# سجل العمل — Masader Open Data project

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
"""

CODE = """# دليل الكود — CODE-GUIDE

The app is one HTML file with one inline `<script>`, built from parts in `src/`. Everything is plain ES5-style JavaScript inside a single IIFE, with no dependency of any kind.

## Build
```
python3 build_data.py     # raw records -> data/records.json + data.json
python3 build_app.py      # head.html + style.css + data.json + src/*.js -> Masader.html
```

## Parts, in load order
| File | What it does |
|---|---|
| `src/head.html` | document head, the sticky header, tabs, position bar, `#view`, footer, toast. `/*__STYLE__*/` is replaced by the CSS at build time |
| `src/style.css` | the whole design system (surfaces, type scale, cards, figures, formula blocks, analysis cards, explanations, charts) |
| `src/p1-core.js` | parses the embedded JSON, language state (`ar`/`en`, default language in `localStorage`), number and date formatting, record accessors, volume-gap rule, Egypt rules, licence groups, fragment helpers (`figs`, `formula`, `note`, `concl`, `cap`, `tbl`), CSV export, hand-written SVG charts (`svgLine`, `svgColumns`, `svgBars`, `legend`) |
| `src/p2-explain.js` | the `EX` dictionary: a plain explanation for every screen, chart, table, control and catalogue field, each with four fields in both languages |
| `src/p4-screens.js` | `state`, the six tabs, the overview, time-series, comparison and simulation screens |
| `src/p5a..p5h` | numbered analyses 1–61 in eight sections |
| `src/p7a..p7c` | numbered analyses 62–101 (`an2()` helper: section, titles, subtitles, four explanation strings, run function) |
| `src/p6a-render.js` | analysis cards, search and table of contents, CSV builders, the sources and method screen |
| `src/p6b-wire.js` | `view()`, header/tabs/footer/position-bar rendering, hash routing, click and change handlers, the built-in self-test, `boot()` |

## Rules the code enforces
- `vol(r)` returns `null` when `Volume === 0`: a published zero is a gap, never a measurement, and never enters a mean or a sum.
- `sumUnit(records, unit)` sums inside one unit only. There is no cross-unit total anywhere.
- `namesEGY(r)` is true when the record's own `Dialect` is Egypt or an Egyptian sub-dialect appears in its list; `mixed` records are never counted for Egypt. `egyProvider` / `egyAff` match Egyptian institution names only.
- `completeYears()` excludes the snapshot year, so no comparison ever puts a partial year against a complete one.
- Every analysis returns `{html, f, as, cn}`: figures, formula with real numbers, assumption, conclusion.
- Figures meant for the independent check carry a `data-f` identifier (e.g. `F27`); nothing else depends on it.

## Adding an analysis
```js
an2("eg", "العنوان", "Title", "الوصف", "Subtitle",
  "ما الذي يقيسه", "What it measures",
  "مثال من الحياة", "An everyday analogy",
  "لماذا يهم", "Why it matters",
  function () {
    return { html: figs([...]), f: "formula with real numbers", as: t("...","..."), cn: t("...","...") };
  });
```
Then rebuild. The numbering, the table of contents, the search index, the position bar and the self-test all pick it up automatically.

## Verification tooling
- `verify.py` — independent recomputation from `data/records.json`; writes `verify-expected.json`.
- `tools/cdp.mjs` — a minimal Chrome DevTools Protocol driver (Node 22, global `WebSocket`, no packages).
- `tools/verify_page.mjs` — real-browser click-through plus figure comparison; writes `verify-report.json`.
- `tools/run_selftest.mjs` — runs the app's own `?selftest=1`.
- `tools/shots.mjs` — screenshots of every screen in both languages.
"""

for name, text in [("README.md", README), ("LOG.md", LOG), ("CODE-GUIDE.md", CODE)]:
    open(os.path.join(OUT, name), "w", encoding="utf-8").write(text)
    print(name, len(text.encode("utf-8")))
