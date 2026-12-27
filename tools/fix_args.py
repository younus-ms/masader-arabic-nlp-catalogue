import io

TARGET = chr(34) + "),"


def fix(path):
    L = open(path, encoding="utf-8").read().split("\n")
    n = 0
    for i in range(len(L) - 1):
        nxt = L[i + 1].lstrip()
        cur = L[i].rstrip()
        if nxt.startswith("function () {") and cur.endswith(TARGET):
            L[i] = cur[:-3] + '",'
            n += 1
    open(path, "w", encoding="utf-8").write("\n".join(L))
    return n


for p in ["src/p7a-extra1.js", "src/p7b-extra2.js", "src/p7c-extra3.js"]:
    print(p, "fixed", fix(p))
