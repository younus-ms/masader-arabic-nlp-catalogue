import re, os

h = open("/downloads/WHO-Health.html", encoding="utf-8").read()
i = h.find("<style>")
j = h.find("</style>")
css = h[i + len("<style>"):j]
os.makedirs(".", exist_ok=True)
open(".", "w", encoding="utf-8").write(css.strip() + "\n")
print("css bytes", len(css))
# list selectors for reference
sels = sorted(set(re.findall(r'(?m)^([.#][a-zA-Z0-9_.\- >]+)\s*\{', css)))
print(len(sels))
print(" ".join(sels))
