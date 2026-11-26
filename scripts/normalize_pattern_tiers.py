"""Recompute every canonical pattern's tier with one strict, evidence-based rule (agents' tiers kept as tier_proposed).

Usage: python -P scripts/normalize_pattern_tiers.py
Rule (per pattern, from its aliased source clips' records):
  signature  = max craft >= 4, OR (>= 5 distinct clips AND max craft >= 3)   -> premium or proven-and-good
  common     = >= 3 distinct clips (and not signature)                       -> recurring stock technique
  occasional = everything else
Also refreshes frequency.clips / frequency.instances from aliases. Idempotent.
"""
import json
from collections import Counter
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]
REC = BASE / "reference-library" / "autoae" / "analysis" / "records"
PAT = BASE / "knowledge-base" / "universal" / "patterns"
craft = {p.stem: json.load(open(p, encoding="utf8")).get("craft_score") or 0 for p in REC.glob("*.json")}
tot = Counter()
for f in sorted(PAT.glob("*.json")):
    if f.stem.startswith("_"): continue
    pats = json.load(open(f, encoding="utf8"))
    for p in pats:
        clips = {a.split("#")[0] for a in p.get("aliases", [])}
        mc = max((craft.get(c, 0) for c in clips), default=0)
        p.setdefault("tier_proposed", p.get("tier"))
        p["tier"] = "signature" if mc >= 4 or (len(clips) >= 5 and mc >= 3) else "common" if len(clips) >= 3 else "occasional"
        p["frequency"] = {"clips": len(clips), "instances": len(p.get("aliases", []))}
        p["max_craft"] = mc
        tot[(f.stem, p["tier"])] += 1
    json.dump(pats, open(f, "w", encoding="utf8"), indent=1, ensure_ascii=False)
fams = sorted({k[0] for k in tot})
for fm in fams:
    print(fm, {t: tot[(fm, t)] for t in ("signature", "common", "occasional")})
print("total", {t: sum(v for (f, tt), v in tot.items() if tt == t) for t in ("signature", "common", "occasional")})
