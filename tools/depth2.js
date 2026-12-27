const fs = require("fs");
const f = process.argv[2];
const src = fs.readFileSync(f, "utf8");
let i = 0, line = 1, depth = 0, state = "code";
const atLine = {};
while (i < src.length) {
  const c = src[i], n = src[i + 1];
  if (c === "\n") { line++; i++; atLine[line] = { d: depth, s: state }; continue; }
  if (state === "code") {
    if (c === "/" && n === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
    if (c === '"' || c === "'" || c === "`") { state = c; i++; continue; }
    if ("([{".includes(c)) { depth++; i++; continue; }
    if (")]}".includes(c)) { depth--; i++; continue; }
    i++; continue;
  } else {
    if (c === "\\") { i += 2; continue; }
    if (c === state) { state = "code"; i++; continue; }
    i++; continue;
  }
}
const lines = src.split("\n");
for (let k = 5; k <= 32 && k < lines.length; k++) {
  const a = atLine[k] || { d: 0, s: "?" };
  console.log(String(k).padStart(3), "d=" + a.d, "state=" + a.s, lines[k - 1].slice(0, 60));
}
