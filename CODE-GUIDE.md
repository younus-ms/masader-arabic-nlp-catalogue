# دليل الكود — CODE-GUIDE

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
