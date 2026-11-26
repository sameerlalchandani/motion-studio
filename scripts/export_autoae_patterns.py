"""Export every pattern instance from the Training 02 records, grouped by family, for consolidation.

Usage: python -P scripts/export_autoae_patterns.py
Writes reference-library/autoae/analysis/_consolidation/<FAMILY>.jsonl: one compact line per pattern instance
(source code + timestamps + clip context), plus summary.json with counts.
"""
import json
from collections import Counter, defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "reference-library" / "autoae"
out = ROOT / "analysis" / "_consolidation"; out.mkdir(parents=True, exist_ok=True)
by_fam = defaultdict(list)
for p in sorted((ROOT / "analysis" / "records").glob("*.json")):
    r = json.load(open(p, encoding="utf8"))
    for i, pt in enumerate(r.get("patterns") or []):
        by_fam[pt.get("family", "?")].append({
            "inst": f'{r["code"]}#{i}', "code": r["code"], "t": [pt.get("t_start"), pt.get("t_end")],
            "name": pt.get("name"), "tags": pt.get("technique_tags", []), "what": pt.get("what"), "why": pt.get("why_it_works"),
            "sequence": pt.get("sequence"), "timing": pt.get("timing_easing"), "basis": pt.get("basis"),
            "req": pt.get("requirements"), "good": pt.get("suitable_for"), "bad": pt.get("unsuitable_for"), "var": pt.get("variations"),
            "clip": {"genre": r["content"].get("genre"), "use": r["content"].get("use_case"), "tone": r["content"].get("tone"),
                     "aspect": json.load(open(ROOT / "data" / f'{r["code"]}.json', encoding="utf8"))["spec"]["aspect"],
                     "depth": (r.get("visual") or {}).get("depth"), "craft": r.get("craft_score")},
        })
for f, rows in by_fam.items():
    with open(out / f"{f}.jsonl", "w", encoding="utf8") as fh:
        for row in rows: fh.write(json.dumps(row, ensure_ascii=False) + "\n")
summary = {f: {"instances": len(v), "clips": len({x["code"] for x in v}), "top_tags": Counter(t for x in v for t in x["tags"]).most_common(12)} for f, v in by_fam.items()}
json.dump(summary, open(out / "summary.json", "w"), indent=1)
print({f: s["instances"] for f, s in sorted(summary.items())})
