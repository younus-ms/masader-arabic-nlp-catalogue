const fs = require("fs");
const f = process.argv[2];
const src = fs.readFileSync(f, "utf8");
let i = 0, line = 1, depth = 0, state = "code";
const drops = [];
while (i < src.length) {
  const c = src[i], n = src[i + 1];
  if (c === "\n") { if (depth < 1 && line > 5) drops.push(line + ":" + depth); line++; i++; continue; }
  if (state === "code") {
    if (c === "/" && n === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (c === '"' || c === "'" || c === "`") { state = c; i++; continue; }
    if ("([{".includes(c)) { depth++; i++; continue; }
    if (")]}".includes(c)) { depth--; if (depth < 0) drops.push("NEG@" + line); i++; continue; }
    i++; continue;
  } else {
    if (c === "\\") { i += 2; continue; }
    if (c === state) { state = "code"; i++; continue; }
    i++; continue;
  }
}
console.log(f, "first drops:", drops.slice(0, 5).join(" "), "final depth", depth, "state", state);
