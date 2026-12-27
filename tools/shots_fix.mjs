import { launch, newPage } from "./cdp.mjs";
import { writeFileSync } from "node:fs";
const FILE = "file:///workspace/masader/Masader.html";
const OUT = "/workspace/masader/screenshots/";
const b = await launch();
const page = await newPage(b);
const shots = [];
try {
  await page.goto(FILE + "?lang=ar#compare");
  await new Promise(r => setTimeout(r, 400));
  shots.push({ f: "ar-compare.png", ...(await page.shot(OUT + "ar-compare.png", { width: 1440, height: 2400 })) });
  await page.goto(FILE + "?lang=ar#simulate");
  await new Promise(r => setTimeout(r, 400));
  shots.push({ f: "ar-simulate.png", ...(await page.shot(OUT + "ar-simulate.png", { width: 1440, height: 2100 })) });
  await page.goto(FILE + "?lang=en#compare");
  await new Promise(r => setTimeout(r, 400));
  shots.push({ f: "en-compare.png", ...(await page.shot(OUT + "en-compare.png", { width: 1440, height: 2400 })) });
  await page.goto(FILE + "?lang=en#simulate");
  await new Promise(r => setTimeout(r, 400));
  shots.push({ f: "en-simulate.png", ...(await page.shot(OUT + "en-simulate.png", { width: 1440, height: 2100 })) });
  writeFileSync(OUT + "index-fix.json", JSON.stringify(shots, null, 1));
  console.log(shots.map(s => s.f + " " + s.width + "x" + s.height).join("\n"));
} catch (e) { console.log("FAIL", e.message); } finally { b.proc.kill("SIGKILL"); }
