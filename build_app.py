import os

OUT = "."
S = os.path.join(OUT, "src")

head = open(os.path.join(S, "head.html"), encoding="utf-8").read()
css = open(os.path.join(S, "style.css"), encoding="utf-8").read()
head = head.replace("/*__STYLE__*/", css)
data = open(os.path.join(OUT, "data.json"), encoding="utf-8").read()

parts = ["p1-core.js", "p2-explain.js", "p4-screens.js", "p5a-egypt.js", "p5b-time.js",
         "p5c-lang.js", "p5d-form.js", "p5e-task.js", "p5f-lic.js", "p5g-prov.js",
         "p5h-qual.js", "p7a-extra1.js", "p7b-extra2.js", "p7c-extra3.js", "p6a-render.js", "p6b-wire.js"]
js = "\n".join(open(os.path.join(S, p), encoding="utf-8").read() for p in parts)

html = head + '<script id="masader-data" type="application/json">' + data + "</script>\n" + \
    "<script>\n" + js + "\n</script>\n</body>\n</html>\n"

path = os.path.join(OUT, "Masader.html")
open(path, "w", encoding="utf-8").write(html)
print("Masader.html bytes", len(html.encode("utf-8")))
