import io

p = "."
lines = open(p, encoding="utf-8").read().split("\n")
# lines are 0-indexed; file line 288 is index 287, file line 413 (end of block) is index 412
start = None
for i, l in enumerate(lines):
    if l.startswith('"field:Year": {'):
        start = i
        break
assert start is not None
# find the closing "};" of EX after start
end = None
for i in range(start, len(lines)):
    if lines[i].startswith("};"):
        end = i
        break
assert end is not None
block = open(".", encoding="utf-8").read().rstrip("\n")
new = lines[:start] + block.split("\n") + lines[end:]
open(p, "w", encoding="utf-8").write("\n".join(new))
print("replaced lines", start + 1, "to", end, "->", len(new))
