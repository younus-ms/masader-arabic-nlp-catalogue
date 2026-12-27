import { launch, newPage } from "./cdp.mjs";
import { writeFileSync, readdirSync } from "node:fs";

const FILE = "file:///workspace/masader/Masader.html";
const OUT = "/workspace/masader/screenshots/";
const b = await launch();
const page = await newPage(b);
const shots = [];
const screens = ["overview", "series", "compare", "simulate", "analyses", "sources"];
try {
  for (const lg of ["ar", "en"]) {
    for (const s of screens) {
      await page.goto(`${FILE}?lang=${lg}#${s}`);
      await new Promise(r => setTimeout(r, 350));
      const cap = s === "analyses" ? 2000 : 2200;
      const r = await page.shot(`${OUT}${lg}-${s}.png`, { width: 1440, height: cap });
      shots.push({ file: `${lg}-${s}.png`, ...r });
      // second viewport further down the page for the long screens
      if (s === "overview" || s === "analyses") {
        const r2 = await page.shot(`${OUT}${lg}-${s}-b.png`, { width: 1440, height: 1600, y: cap });
        shots.push({ file: `${lg}-${s}-b.png`, ...r2 });
      }
    }
  }
  writeFileSync(OUT + "index.json", JSON.stringify(shots, null, 1));
  console.log("shots", shots.length);
  console.log(shots.map(s => `${s.file} ${s.width}x${s.height}/${s.full}`).join("\n"));
} catch (e) {
  console.log("FAIL", e.message);
} finally {
  b.proc.kill("SIGKILL");
}
