"""Independent recomputation of the app's figures from the raw catalogue records.

No code is shared with Masader.html: this script re-derives each figure from
data/records.json (the untouched record files) using its own logic, and writes
verify-expected.json for the browser-side comparison to read.
"""
import json, collections, re, statistics

RAW = json.load(open(".", encoding="utf-8"))
R = RAW["records"]
N = len(R)
EGY = re.compile(r"egypt|cairo|alexandria|ain shams|mansoura|assiut|assuit|zagazig|helwan|beni|fayoum|tanta|minya|sohag|aswan|port said|ismailia|suez|zewail|nile", re.I)
NC = {"CC BY-NC 1.0", "CC BY-NC 2.0", "CC BY-NC 3.0", "CC BY-NC 4.0", "CC BY-NC-ND 1.0",
      "CC BY-NC-ND 2.0", "CC BY-NC-ND 3.0", "CC BY-NC-ND 4.0", "CC BY-NC-SA 1.0", "CC BY-NC-SA 2.0",
      "CC BY-NC-SA 3.0", "CC BY-NC-SA 4.0", "Non Commercial Use - ELRA END USER", "LDC User Agreement",
      "BigScience RAIL License"}
OK = {"CC0", "CC BY 1.0", "CC BY 2.0", "CC BY 2.5", "CC BY 3.0", "CC BY 4.0", "CC BY-SA 1.0",
      "CC BY-SA 2.0", "CC BY-SA 3.0", "CC BY-SA 4.0", "MIT License", "Apache-1.0", "Apache-2.0", "BSD",
      "ODC-By", "DbCL", "CDLA-Permissive-1.0", "CDLA-Permissive-2.0", "CDLA-SHARING-1.0", "AFL-3.0",
      "MPL-1.0", "MPL-2.0", "GPL-1.0", "GPL-2.0", "GPL-3.0", "LGPL-2.0", "LGPL-3.0"}
COUNTRIES = ["Egypt", "Saudi Arabia", "Morocco", "Jordan", "Algeria", "Tunisia", "Palestine", "Lebanon",
             "Syria", "Iraq", "United Arab Emirates", "Qatar", "Bahrain", "Kuwait", "Oman", "Yemen",
             "Sudan", "Libya", "Mauritania", "Djibouti", "Comoros", "Somalia", "South Sudan"]
PARTIAL = 2026


def group(lic):
    if lic in NC:
        return "nc"
    if lic == "unknown":
        return "unknown"
    if lic == "custom":
        return "custom"
    if lic in OK:
        return "ok"
    return "custom"


def volume(r):
    v = r.get("Volume")
    return None if v in (0, None) else v


def subset_has(r, d):
    return any(s.get("Dialect") == d for s in (r.get("Dialect Subsets") or []))


E = {}
E["F1"] = sum(1 for r in R if r["Dialect"] == "Egypt")
E["F2"] = E["F1"]
E["F3"] = sum(1 for r in R if r["Dialect"] == "Egypt" or subset_has(r, "Egypt"))
E["F9"] = sum(1 for r in R if any(EGY.search(a) for a in (r.get("Affiliations") or [])))
E["F10"] = sum(r["Volume"] for r in R if r["Dialect"] == "Egypt" and r["Unit"] == "hours" and volume(r) is not None)

ym = collections.Counter(r["Year"] for r in R)
E["F13"] = sum(ym[y] for y in range(2015, 2020)) / 5
E["F14"] = sum(ym[y] for y in range(2021, 2026)) / 5
E["F16"] = sum(1 for r in R if r["Year"] <= 2010)
E["F17"] = ym[2020]
E["F19"] = statistics.median([r["Year"] for r in R])
E["F20"] = sum(1 for r in R if r["Language"] == "ar")
E["F21"] = sum(1 for r in R if r["Dialect"] == "Modern Standard Arabic")
have = [c for c in COUNTRIES if any(r["Dialect"] == c for r in R)]
E["F22"] = len(have)
E["F23"] = len(COUNTRIES) - len(have)
E["F24"] = sum(1 for r in R if r["Script"] == "Arab")
E["F25"] = sum(1 for r in R if r["Tokenized"])
p1 = [r for r in R if 2001 <= r["Year"] <= 2015]
E["F26"] = 100.0 * sum(1 for r in p1 if r["Language"] == "multilingual") / len(p1)
E["F27"] = sum(r["Volume"] for r in R if r["Unit"] == "hours" and volume(r) is not None)
E["F28"] = sum(r["Volume"] for r in R if r["Unit"] == "tokens" and volume(r) is not None)
E["F29"] = sum(1 for r in R if r.get("Volume") == 0)
sen = [r for r in R if r["Unit"] == "sentences" and volume(r) is not None]
E["F30"] = sum(volume(r) for r in sen) / len(sen)
E["F31"] = sum(1 for r in R if r["Has Splits"])
E["F32"] = sum(1 for r in R if r["Partial"])
E["F33"] = sum(len(r.get("Tasks") or []) for r in R)
tc = collections.Counter()
for r in R:
    for x in (r.get("Tasks") or []):
        tc[x] += 1
E["F34"] = sum(n for _, n in tc.most_common(5))
E["F35"] = sum(1 for r in R if len(r.get("Tasks") or []) == 1)
E["F36"] = sum(1 for _, n in tc.items() if n == 1)
dc = collections.Counter()
for r in R:
    for x in (r.get("Domain") or []):
        dc[x] += 1
E["F37"] = dc["general"]
E["F38"] = sum(1 for r in R if r["License"] == "unknown")
E["F39"] = sum(1 for r in R if r["License"] == "LDC User Agreement")
E["F40"] = sum(1 for r in R if r["Access"] == "Free" and group(r["License"]) == "ok")
E["F41"] = sum(1 for r in R if r["Host"] in ("GitHub", "HuggingFace", "GitLab"))
E["F42"] = sum(1 for r in R if (r.get("HF Link") or "").strip())
E["F43"] = sum(1 for r in R if r["Dialect"] == "Egypt" and r["Access"] == "Free" and group(r["License"]) == "ok")
E["F45"] = sum(1 for r in R if "Multiple Institutions" in (r.get("Provider") or []))
E["F46"] = sum(1 for r in R if not (r.get("Provider") or []))
E["F47"] = sum(1 for r in R if (r.get("Affiliations") or []))
E["F48"] = sum(1 for r in R if (r.get("Derived From") or []))
lk = collections.Counter((r.get("Link") or "").strip().lower() for r in R if (r.get("Link") or "").strip())
E["F49"] = sum(1 for k, v in lk.items() if v > 1)
mis = 0
for r in R:
    s = r.get("Dialect Subsets") or []
    if not s:
        continue
    us = {x.get("Unit") for x in s}
    if len(us) != 1 or r["Unit"] not in us:
        continue
    if not all(isinstance(x.get("Volume"), (int, float)) for x in s):
        continue
    if not r.get("Volume"):
        continue
    tot = sum(x["Volume"] for x in s)
    if abs(tot - r["Volume"]) / r["Volume"] > 0.02:
        mis += 1
E["F50"] = mis
E["F51"] = sum(1 for r in R if r["Year"] > 2025)
E["F52"] = sum(1 for r in R if len(r.get("Tasks") or []) > 5)
E["F53"] = sum(1 for r in R if (r["Form"] == "text" and r["Unit"] in ("images", "videos"))
            or (r["Form"] == "images" and r["Unit"] in ("videos", "hours"))
            or (r["Form"] == "audio" and r["Unit"] in ("images", "videos")))
E["F54"] = N

labels = {
    "F1": "records whose Dialect field is Egypt", "F2": "same, shown on the wider-definition card",
    "F3": "records naming Egypt in Dialect or sub-dialects", "F9": "records with an Egyptian affiliation",
    "F10": "Egyptian audio hours (unit = hours)", "F13": "mean records/year 2015-2019",
    "F14": "mean records/year 2021-2025", "F16": "records published up to 2010",
    "F17": "records published in 2020", "F19": "median publication year",
    "F20": "records with Language = ar", "F21": "records with Dialect = modern standard",
    "F22": "Arabic countries with at least one record", "F23": "Arabic countries with none",
    "F24": "records in Arabic script", "F25": "records marked tokenized",
    "F26": "multilingual share 2001-2015 (%)", "F27": "audio hours, whole catalogue",
    "F28": "tokens, whole catalogue", "F29": "records with Volume = 0",
    "F30": "mean sentences excluding the zeros", "F31": "records with splits",
    "F32": "records marked partial", "F33": "task declarations, total",
    "F34": "task declarations in the top five", "F35": "records with exactly one task",
    "F36": "tasks appearing in exactly one record", "F37": "records in domain general",
    "F38": "records with licence unknown", "F39": "records under the LDC agreement",
    "F40": "free and commercial-allowed", "F41": "records on GitHub/HuggingFace/GitLab",
    "F42": "records with a HuggingFace link", "F43": "Egyptian free and commercial-allowed",
    "F45": "records whose provider is multiple institutions", "F46": "records with no provider",
    "F47": "records with an affiliation", "F48": "records derived from other data",
    "F49": "links shared by more than one record", "F50": "sub-dialect lists that do not add up",
    "F51": "records above the schema's 2025 ceiling", "F52": "records with more than five tasks",
    "F53": "records whose unit cannot describe their form", "F54": "records in the snapshot",
}
out = {"commit": RAW["commit"], "records": N, "figures": {k: {"value": v, "label": labels[k]} for k, v in E.items()}}
json.dump(out, open(".", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
print("recomputed", len(E), "figures from", N, "raw records")
for k in sorted(E, key=lambda x: int(x[1:])):
    print(f"  {k:4s} {E[k]!r:>22}  {labels[k]}")
