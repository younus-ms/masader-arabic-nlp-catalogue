// Browser-side verification: reads the figures the rendered page prints and
// compares them with verify.py's independent recomputation, then clicks through
// every screen and control in both languages and records any JS error.
import { launch, newPage } from "./cdp.mjs";
import { readFileSync, writeFileSync } from "node:fs";

const EXP = JSON.parse(readFileSync("/workspace/masader/verify-expected.json", "utf8"));
const FILE = "file:///workspace/masader/Masader.html";
const b = await launch();
const page = await newPage(b);
const report = { checked: 0, matched: 0, failed: [], errors: [], clicks: 0, screens: {}, langs: {} };

function num(s) {
  if (s === null || s === undefined) return null;
  const t = String(s).replace(/,/g, "").replace(/[٬\s]/g, "");
  const m = t.match(/-?\d+(\.\d+)?/);
  return m ? Number(m[0]) : null;
}
function close(a, b) {
  if (a === null || b === null) return false;
  if (a === b) return true;
  const d = Math.abs(a - b), tol = Math.max(Math.abs(b) * 0.005, 0.51);
  return d <= tol;
}

try {
  for (const lg of ["ar", "en"]) {
    await page.goto(`${FILE}?lang=${lg}#analyses`);
    await new Promise(r => setTimeout(r, 500));
    // click through every tab, open every explanation, exercise every select
    const tabs = await page.eval(`Array.from(document.querySelectorAll('[data-tab]')).map(b=>b.getAttribute('data-tab'))`);
    for (const tab of tabs) {
      await page.eval(`document.querySelector('[data-tab="${tab}"]').click()`);
      report.clicks++;
      const info = await page.eval(`(()=>{const v=document.getElementById('view');return {
        chars:(v.textContent||'').length,
        charts:v.querySelectorAll('svg.chart').length,
        tables:v.querySelectorAll('table').length,
        explains:v.querySelectorAll('details.explain').length};})()`);
      report.screens[lg + ":" + tab] = info;
      const nSel = await page.eval(`document.querySelectorAll('#view select').length`);
      for (let i = 0; i < nSel; i++) {
        const nOpt = await page.eval(`document.querySelectorAll('#view select')[${i}].options.length`);
        for (let j = 0; j < nOpt; j++) {
          await page.eval(`(()=>{const s=document.querySelectorAll('#view select')[${i}];
            s.selectedIndex=${j}; s.dispatchEvent(new Event('change',{bubbles:true}));})()`);
          report.clicks++;
        }
      }
      await page.eval(`document.querySelectorAll('details.explain').forEach(d=>d.open=true)`);
    }
    await page.eval(`document.querySelector('[data-tab="analyses"]').click()`);
    const printed = await page.eval(`(()=>{const o={};document.querySelectorAll('[data-f]').forEach(x=>{o[x.getAttribute('data-f')]=x.textContent.trim()});return o;})()`);
    const cards = await page.eval(`document.querySelectorAll('section.ana').length`);
    const complete = await page.eval(`Array.from(document.querySelectorAll('section.ana')).filter(c=>
      c.querySelector('.formula') && c.querySelector('.concl') && c.querySelector('details.explain') && (c.textContent||'').length>150).length`);
    const explains = await page.eval(`document.querySelectorAll('details.explain').length`);
    report.langs[lg] = { printed: Object.keys(printed).length, cards, complete, explains };
    if (lg === "ar") {
      for (const k of Object.keys(EXP.figures)) {
        const exp = EXP.figures[k].value;
        const got = num(printed[k]);
        report.checked++;
        if (close(got, exp)) report.matched++;
        else report.failed.push({ fig: k, label: EXP.figures[k].label, printed: printed[k] ?? null, expected: exp });
      }
    }
  }
  report.errors = page.consoleErrors();
  report.ok = report.failed.length === 0 && report.errors.length === 0;
  writeFileSync("/workspace/masader/verify-report.json", JSON.stringify(report, null, 1));
  console.log("checked", report.checked, "matched", report.matched, "failed", report.failed.length, "errors", report.errors.length, "clicks", report.clicks);
  console.log("langs", JSON.stringify(report.langs));
  if (report.failed.length) console.log(JSON.stringify(report.failed.slice(0, 10)));
  if (report.errors.length) console.log(JSON.stringify(report.errors.slice(0, 5)));
} catch (e) {
  console.log("FAIL", e.message);
  writeFileSync("/workspace/masader/verify-report.json", JSON.stringify({ ...report, fatal: e.message }, null, 1));
} finally {
  b.proc.kill("SIGKILL");
}
