const fs = require("fs");
const files = process.argv.slice(2);
for (const f of files) {
  const src = fs.readFileSync(f, "utf8");
  let i = 0, line = 1, stack = [], state = "code", startLine = 1;
  const push = (ch) => { stack.push({ ch, line }); };
  while (i < src.length) {
    const c = src[i], n = src[i + 1];
    if (c === "\n") { line++; i++; continue; }
    if (state === "code") {
      if (c === "/" && n === "/") { while (i < src.length && src[i] !== "\n") i++; continue; }
      if (c === "/" && n === "*") { i += 2; while (i < src.length && !(src[i] === "*" && src[i + 1] === "/")) { if (src[i] === "\n") line++; i++; } i += 2; continue; }
      if (c === '"' || c === "'" || c === "`") { state = c; startLine = line; i++; continue; }
      if (c === "(" || c === "[" || c === "{") { push(c); i++; continue; }
      if (c === ")" || c === "]" || c === "}") {
        const open = stack.pop();
        const want = c === ")" ? "(" : c === "]" ? "[" : "{";
        if (!open || open.ch !== want) { console.log(f, "MISMATCH at line", line, "found", c, "expected close of", open && open.ch, "opened line", open && open.line); break; }
        i++; continue;
      }
      i++; continue;
    } else {
      if (c === "\\") { i += 2; continue; }
      if (c === state) { state = "code"; i++; continue; }
      i++; continue;
    }
  }
  if (state !== "code") console.log(f, "UNTERMINATED string starting line", startLine);
  if (stack.length) console.log(f, "UNCLOSED", stack.slice(-3).map(s => s.ch + "@" + s.line).join(" "));
  if (state === "code" && !stack.length) console.log(f, "balanced");
}
