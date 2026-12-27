import json, glob, os, subprocess, sys, datetime

sys.path.insert(0, ".")
from vocab_data import vocab

SRC = "/tmp/masader"
OUT = "."
REC_DIR = os.path.join(SRC, "datasets")

recs_raw = []
for f in sorted(glob.glob(os.path.join(REC_DIR, "*.json"))):
    recs_raw.append(json.load(open(f, encoding="utf-8")))

def commit_info():
    sha = subprocess.check_output(["git", "-C", SRC, "rev-parse", "HEAD"]).decode().strip()
    date = subprocess.check_output(["git", "-C", SRC, "log", "-1", "--format=%cI"]).decode().strip()
    return sha, date

sha, cdate = commit_info()
snapshot_date = cdate[:10]
snapshot_year = int(snapshot_date[:4])

def url_of(r):
    u = (r.get("HF Link") or "").strip() or (r.get("Link") or "").strip()
    return u

recs = []
for r in recs_raw:
    recs.append({
        "n": r["Name"],
        "y": r["Year"],
        "l": 0 if r["Language"] == "ar" else 1,
        "d": r["Dialect"],
        "f": r["Form"],
        "s": [[s.get("Dialect", ""), s.get("Volume"), s.get("Unit", "")] for s in (r.get("Dialect Subsets") or [])],
        "u": r["Unit"],
        "v": r["Volume"],
        "p": r.get("Provider") or [],
        "aff": r.get("Affiliations") or [],
        "li": r["License"],
        "ac": r["Access"],
        "co": r.get("Cost") or "",
        "sc": r["Script"],
        "tz": bool(r["Tokenized"]),
        "sp": bool(r["Has Splits"]),
        "pa": bool(r["Partial"]),
        "h": r["Host"],
        "src": r.get("Source") or [],
        "dom": r.get("Domain") or [],
        "ann": r.get("Annotation Style") or [],
        "tk": r.get("Tasks") or [],
        "url": url_of(r),
        "lk": (r.get("Link") or "").strip(),
        "hf": (r.get("HF Link") or "").strip(),
        "pp": bool((r.get("Paper Link") or "").strip()),
        "ap": bool((r.get("Abstract") or "").strip()),
        "vt": r.get("Venue Type") or "other",
        "df": len(r.get("Derived From") or []),
        "ab": r.get("Added By") or "",
    })

api_count = 1162
meta = {
    "app_ar": "كتالوج مسادر",
    "app_en": "Masader Arabic NLP catalogue",
    "sub_ar": "مصادر — كتالوج البيانات العربية · ARBML · لقطة " + snapshot_date,
    "sub_en": "Masader — Arabic NLP data catalogue · ARBML · snapshot " + snapshot_date,
    "publisher_ar": "مبادرة ARBML المجتمعية (مصادر — Masader)",
    "publisher_en": "The ARBML community project (Masader)",
    "repo": "https://github.com/ARBML/masader",
    "site": "https://arbml.github.io/masader/",
    "api": "https://web-production-25a2.up.railway.app/datasets",
    "commit": sha,
    "commit_date": cdate,
    "snapshot_date": snapshot_date,
    "snapshot_year": snapshot_year,
    "partial_year": snapshot_year,
    "retrieved_utc": datetime.datetime.utcnow().strftime("%Y-%m-%dT%H:%M:%SZ"),
    "repo_count": len(recs),
    "api_count": api_count,
    "schema_year_max": 2025,
    "papers": [
        ["Alyafeai et al. 2021", "Masader: Metadata Sourcing for Arabic Text and Speech Data Resources", "https://arxiv.org/abs/2110.06744"],
        ["Altaher et al. 2022", "Masader Plus: A New Interface for Exploring +500 Arabic NLP Datasets", "https://arxiv.org/abs/2208.00932"],
    ],
    "licence_repo": "GPL-3.0 (the repository, as GitHub reports it)",
    "licence_data_ar": "الكتالوج نفسه منشور في مستودع عام على GitHub بترخيص GPL-3.0، وكل سجل بيعلن ترخيص بياناته على حدة.",
    "licence_data_en": "The catalogue itself is published in a public GitHub repository under GPL-3.0, and every record declares its own data licence separately.",
}

D = {"meta": meta, "dict": {"vocab": vocab()}, "recs": recs}
data_json = json.dumps(D, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")

open(os.path.join(OUT, "data.json"), "w", encoding="utf-8").write(data_json)

# raw concatenation shipped in the zip, for the independent verify script
raw_path = os.path.join(OUT, "data", "records.json")
os.makedirs(os.path.dirname(raw_path), exist_ok=True)
json.dump({"commit": sha, "commit_date": cdate, "records": recs_raw}, open(raw_path, "w", encoding="utf-8"), ensure_ascii=False)

print("records", len(recs), "data.json bytes", len(data_json), "commit", sha[:8], snapshot_date)
