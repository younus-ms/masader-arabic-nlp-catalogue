import json, glob, collections

R = [json.load(open(f, encoding="utf-8")) for f in sorted(glob.glob("/tmp/masader/datasets/*.json"))]
N = len(R)
EG = [r for r in R if r["Dialect"] == "Egypt"]
print("N", N, "EG", len(EG))

def by(recs, f, multi=False):
    c = collections.Counter()
    for r in recs:
        v = r.get(f)
        if isinstance(v, list):
            for x in v:
                c[x] += 1
        else:
            c[v] += 1
    return c

print("\nEG form", by(EG, "Form"))
print("EG access", by(EG, "Access"))
print("EG license", by(EG, "License").most_common(12))
print("EG domain", by(EG, "Domain").most_common(8))
print("EG tasks", by(EG, "Tasks").most_common(8))
print("EG unit", by(EG, "Unit"))
print("EG years", sorted(collections.Counter(r["Year"] for r in EG).items()))
print("EG host", by(EG, "Host").most_common(6))
print("EG provider", by(EG, "Provider").most_common(10))
print("EG ann", by(EG, "Annotation Style"))
print("EG script", by(EG, "Script"))
print("EG splits", sum(1 for r in EG if r["Has Splits"]), "partial", sum(1 for r in EG if r["Partial"]))
print("EG addedby", by(EG, "Added By").most_common(5))
print("EG source", by(EG, "Source").most_common(6))
print("EG hf", sum(1 for r in EG if r["HF Link"]), "nopaper", sum(1 for r in EG if not r["Paper Link"]))

# all catalogue
print("\nALL form", by(R, "Form"))
print("ALL access", by(R, "Access"))
print("ALL unit", by(R, "Unit"))
print("ALL lang", by(R, "Language"))
print("ALL tasks per rec", collections.Counter(len(r["Tasks"]) for r in R))
print("ALL domain per rec", collections.Counter(len(r["Domain"]) for r in R))
print("ALL ann", by(R, "Annotation Style"))
print("ALL venue", by(R, "Venue Type"))
print("ALL host", by(R, "Host").most_common(8))
print("ALL provider top", by(R, "Provider").most_common(10))
print("ALL aff count", len(by(R, "Affiliations")))
print("ALL addedby", by(R, "Added By").most_common(5), "n contributors", len(by(R, "Added By")))
print("ALL script", by(R, "Script"))
print("ALL tokenized", sum(1 for r in R if r["Tokenized"]))
print("ALL splits", sum(1 for r in R if r["Has Splits"]), "partial", sum(1 for r in R if r["Partial"]))
print("ALL hf", sum(1 for r in R if r["HF Link"]), "paper", sum(1 for r in R if r["Paper Link"]), "link", sum(1 for r in R if r["Link"]))
print("ALL abstract", sum(1 for r in R if not r["Abstract"]))
print("ALL provider empty", sum(1 for r in R if not r["Provider"]))
print("ALL derived", sum(1 for r in R if r["Derived From"]))
print("ALL ethical", [r["Name"] for r in R if "Ethical Risks" in r])
print("ALL multi domain", sum(1 for r in R if len(r["Domain"]) > 1))
print("ALL multi task", sum(1 for r in R if len(r["Tasks"]) > 1))
print("ALL years", sorted(collections.Counter(r["Year"] for r in R).items()))
# hours
hrs = [r for r in R if r["Unit"] == "hours"]
print("hours recs", len(hrs), "sum", sum(r["Volume"] for r in hrs))
hrs_eg = [r for r in hrs if r["Dialect"] == "Egypt"]
print("hours EG", len(hrs_eg), "sum", sum(r["Volume"] for r in hrs_eg))
# tokens
tok = [r for r in R if r["Unit"] == "tokens"]
print("tokens recs", len(tok), "sum", sum(r["Volume"] for r in tok))
print("top tokens", sorted(((r["Volume"], r["Name"]) for r in tok), reverse=True)[:6])
# sentences
sen = [r for r in R if r["Unit"] == "sentences"]
print("sent recs", len(sen), "sum", sum(r["Volume"] for r in sen))
# country counts
for c in ["Egypt", "Saudi Arabia", "Morocco", "Jordan", "Algeria", "Tunisia", "Palestine", "Lebanon", "Syria", "Iraq", "United Arab Emirates", "Qatar", "Bahrain", "Kuwait", "Oman", "Yemen", "Sudan"]:
    main = sum(1 for r in R if r["Dialect"] == c)
    sub = sum(1 for r in R if r["Dialect"] != c and any(s.get("Dialect") == c for s in r["Dialect Subsets"]))
    print(f"  {c}: main {main} sub {sub}")
# licence groups
def grp(l):
    NC = ["CC BY-NC 1.0","CC BY-NC 2.0","CC BY-NC 3.0","CC BY-NC 4.0","CC BY-NC-ND 1.0","CC BY-NC-ND 2.0","CC BY-NC-ND 3.0","CC BY-NC-ND 4.0","CC BY-NC-SA 1.0","CC BY-NC-SA 2.0","CC BY-NC-SA 3.0","CC BY-NC-SA 4.0","Non Commercial Use - ELRA END USER","LDC User Agreement","BigScience RAIL License"]
    if l in NC: return "nc"
    if l == "unknown": return "unknown"
    if l == "custom": return "custom"
    return "ok"
print("licgroups", collections.Counter(grp(r["License"]) for r in R))
print("EG licgroups", collections.Counter(grp(r["License"]) for r in EG))
# zero volumes
print("zero vol", [(r["Name"], r["Unit"], r["Year"]) for r in R if r["Volume"] == 0])
# 2026
print("2026 count", sum(1 for r in R if r["Year"] == 2026))
# subsets
print("subsets recs", sum(1 for r in R if r["Dialect Subsets"]))
print("EG in subsets", sum(1 for r in R if any(s.get("Dialect") == "Egypt" for s in r["Dialect Subsets"])))
print("EG union", sum(1 for r in R if r["Dialect"] == "Egypt" or any(s.get("Dialect") == "Egypt" for s in r["Dialect Subsets"])))
# EG institutions
import re
EGY_RE = re.compile(r"egypt|cairo|alexandria|ain shams|mansoura|assiut|assuit|zagazig|helwan|beni|fayoum|tanta|minya|sohag|aswan|port said|ismailia|suez|zewail|nile", re.I)
print("EG provider recs", sum(1 for r in R if any(EGY_RE.search(p) for p in r["Provider"])))
print("EG aff recs", sum(1 for r in R if any(EGY_RE.search(a) for a in r["Affiliations"])))
print("EG either inst", sum(1 for r in R if any(EGY_RE.search(p) for p in r["Provider"]) or any(EGY_RE.search(a) for a in r["Affiliations"])))
print("EG aff names", collections.Counter(a for r in R for a in r["Affiliations"] if EGY_RE.search(a)).most_common(12))
# language by year recent
yrs = sorted(set(r["Year"] for r in R))
print("years", yrs[0], yrs[-1], len(yrs))
# tasks distinct
print("tasks distinct", len(by(R, "Tasks")))
print("domains", len(by(R, "Domain")))
# top volume by unit for tables
print("top hours", sorted(((r["Volume"], r["Name"], r["Year"], r["Dialect"]) for r in hrs), reverse=True)[:6])
