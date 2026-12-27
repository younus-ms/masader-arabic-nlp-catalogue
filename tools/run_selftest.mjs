import { launch, newPage } from "./cdp.mjs";
import { writeFileSync } from "node:fs";

const FILE = "file:///workspace/masader/Masader.html";
const b = await launch();
const page = await newPage(b);
const out = { ok: false, errors: [], selftest: null, screens: {} };

try {
  await page.goto(FILE + "?selftest=1&lang=ar");
  await new Promise(r => setTimeout(r, 800));
  const st = await page.eval("JSON.stringify(window.__SELFTEST__ || null)");
  out.selftest = st ? JSON.parse(st) : null;
  out.errors = page.consoleErrors();
  out.ok = !!out.selftest && out.errors.length === 0;
  writeFileSync("/workspace/masader/selftest.json", JSON.stringify(out, null, 1));
  console.log("ok", out.ok, "errors", out.errors.length);
  if (out.selftest) {
    console.log("analyses", out.selftest.counts.analyses, "sections", out.selftest.counts.sections);
    for (const lg of ["ar", "en"]) {
      const r = out.selftest.langs[lg];
      console.log(lg, "screens", Object.keys(r.screens).length, "analysesOK", r.analyses,
        "charts", r.charts, "tables", r.tables, "explains", r.explains, "figs", r.figs, "controls", r.controls);
    }
    console.log("selftest errors", JSON.stringify(out.selftest.errors));
  }
  if (out.errors.length) console.log(JSON.stringify(out.errors.slice(0, 6), null, 1));
} catch (e) {
  console.log("FAIL", e.message);
  out.errors.push(String(e.message));
  writeFileSync("/workspace/masader/selftest.json", JSON.stringify(out, null, 1));
} finally {
  b.proc.kill("SIGKILL");
}
