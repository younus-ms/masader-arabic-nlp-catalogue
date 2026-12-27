const fs = require("fs");
const L = fs.readFileSync("/tmp/t1.js", "utf8").split("\n");
let state = "code", depth = 0;
for (let k = 6; k < 15; k++) {
  const line = L[k - 1] || "";
  const ev = [];
  for (let i = 0; i < line.length; i++) {
    const c = line[i];
    if (state === "code") {
      if (c === '"' || c === "'") { state = c; ev.push("open-str@" + i); continue; }
      if ("([{".includes(c)) { depth++; ev.push("+" + c + "@" + i); continue; }
      if (")]}".includes(c)) { depth--; ev.push("-" + c + "@" + i); continue; }
    } else if (c === state) { state = "code"; ev.push("close-str@" + i); }
  }
  console.log(k, "d=" + depth, "state=" + state, ev.join(" "));
}
