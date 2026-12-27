import json, glob, collections

RECS = [json.load(open(f, encoding="utf-8")) for f in sorted(glob.glob("/tmp/masader/datasets/*.json"))]


def dist(field):
    c = collections.Counter()
    for d in RECS:
        v = d.get(field)
        if isinstance(v, list):
            for x in v:
                c[x] += 1
        else:
            c[v] += 1
    return c


for f in ["Tasks", "Dialect", "Domain", "Source", "Annotation Style", "Unit", "Host", "License", "Venue Type"]:
    c = dist(f)
    print("==", f, len(c))
    for k, n in c.most_common():
        print(f"   {n:5d} | {k}")
