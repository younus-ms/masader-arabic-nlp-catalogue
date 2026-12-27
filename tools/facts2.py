import json, glob, collections, re

R = [json.load(open(f, encoding="utf-8")) for f in sorted(glob.glob("/tmp/masader/datasets/*.json"))]
N = len(R)

# unit vs form consistency
pair = collections.Counter((r["Form"], r["Unit"]) for r in R)
print("form/unit pairs:")
for k, v in sorted(pair.items()):
    print("  ", k, v)

print("\nunit hours but form != audio:")
for r in R:
    if r["Unit"] == "hours" and r["Form"] != "audio":
        print("   ", r["Name"], "|", r["Form"], "|", r["Volume"], r["Unit"])
print("\nform audio but unit != hours:")
for r in R:
    if r["Form"] == "audio" and r["Unit"] != "hours":
        print("   ", r["Name"], "|", r["Unit"], "|", r["Volume"])
print("\nform images but unit not images:")
for r in R:
    if r["Form"] == "images" and r["Unit"] != "images":
        print("   ", r["Name"], "|", r["Unit"], r["Volume"])
print("\nform videos but unit not videos:")
for r in R:
    if r["Form"] == "videos" and r["Unit"] != "videos":
        print("   ", r["Name"], "|", r["Unit"], r["Volume"])

# tasks above schema max
print("\ntasks>5:", [(r["Name"], len(r["Tasks"])) for r in R if len(r["Tasks"]) > 5])
print("domains>13:", [(r["Name"], len(r["Domain"])) for r in R if len(r["Domain"]) > 13])
print("source>17:", [(r["Name"], len(r["Source"])) for r in R if len(r["Source"]) > 17])
print("ann>5:", [(r["Name"], len(r["Annotation Style"])) for r in R if len(r["Annotation Style"]) > 5])

# near duplicate names
def norm(s):
    return re.sub(r"[^a-z0-9]", "", s.lower())
by = collections.defaultdict(list)
for r in R:
    by[norm(r["Name"])].append(r["Name"])
print("\nnear-dup names:", [(k, v) for k, v in by.items() if len(v) > 1])

# duplicate links
links = collections.defaultdict(list)
for r in R:
    if r["Link"]:
        links[r["Link"].strip().lower()].append((r["Name"], r["Year"]))
dups = {k: v for k, v in links.items() if len(v) > 1}
print("\nlinks shared by >1 record:", len(dups))
for k, v in list(dups.items())[:12]:
    print("   ", k[:70], v)

# dialect subset volumes vs parent
mis = []
for r in R:
    s = r["Dialect Subsets"]
    if not s:
        continue
    us = set(x.get("Unit") for x in s)
    if len(us) == 1 and r["Unit"] in us and all(isinstance(x.get("Volume"), (int, float)) for x in s):
        tot = sum(x["Volume"] for x in s)
        if r["Volume"] and abs(tot - r["Volume"]) / r["Volume"] > 0.02:
            mis.append((r["Name"], r["Volume"], round(tot, 1), r["Unit"], round(tot / r["Volume"], 2) if r["Volume"] else None))
print("\nsubset sum mismatches:", len(mis))
for m in mis:
    print("   ", m)

# years by country for egypt share
print("\n2026 records with Year 2026 and HF link:", sum(1 for r in R if r["Year"] == 2026 and r["HF Link"]))
print("2025 vs 2024:", sum(1 for r in R if r["Year"] == 2025), sum(1 for r in R if r["Year"] == 2024))
print("recent 5y lang:", collections.Counter(r["Language"] for r in R if r["Year"] >= 2021 and r["Year"] <= 2025))
print("recent 5y form:", collections.Counter(r["Form"] for r in R if r["Year"] >= 2021 and r["Year"] <= 2025))
print("old (<=2010) form:", collections.Counter(r["Form"] for r in R if r["Year"] <= 2010))
print("pre-2016 count:", sum(1 for r in R if r["Year"] < 2016))
print("median year all:", sorted(r["Year"] for r in R)[N // 2])
print("median year EG:", sorted(r["Year"] for r in R if r["Dialect"] == "Egypt")[28])
print("\nEG by access & year 2025:", [(r["Name"], r["Access"], r["Year"]) for r in R if r["Dialect"] == "Egypt" and r["Year"] == 2025])
print("\nDistinct providers:", len(set(p for r in R for p in r["Provider"])))
print("aff with egypt variants:", sorted(set(a for r in R for a in r["Affiliations"] if re.search("nile univ", a, re.I))))
