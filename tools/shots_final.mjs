import { launch, newPage } from "./cdp.mjs";
import { writeFileSync } from "node:fs";
const FILE = "file:///workspace/masader/Masader.html";
const OUT = "/workspace/masader/screenshots/";
const b = await launch();
const page = await newPage(b);
const shots = [];
try {
  for (const lg of ["ar", "en"]) {
    await page.goto(`${FILE}?lang=${lg}#analyses`);
    await new Promise(r => setTimeout(r, 500));
    shots.push({ f: `${lg}-analyses.png`, ...(await page.shot(OUT + `${lg}-analyses.png`, { width: 1440, height: 2200 })) });
    await page.goto(`${FILE}?lang=${lg}#overview`);
    await new Promise(r => setTimeout(r, 400));
    shots.push({ f: `${lg}-overview.png`, ...(await page.shot(OUT + `${lg}-overview.png`, { width: 1440, height: 2200 })) });
  }
  writeFileSync(OUT + "index-final.json", JSON.stringify(shots, null, 1));
  console.log(shots.map(s => s.f + " " + s.width + "x" + s.height).join("\n"));
} catch (e) { console.log("FAIL", e.message); } finally { b.proc.kill("SIGKILL"); }
