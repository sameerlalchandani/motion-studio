"""Validate canonical Layer B patterns for one or more families against their instance export.

Usage: python -P scripts/check_universal_patterns.py [FAMILY ...]   (default: every family with an output file)
"""
import json, re, sys
from pathlib import Path

BASE = Path(__file__).resolve().parents[1]
CONS = BASE / "reference-library" / "autoae" / "analysis" / "_consolidation"
PAT = BASE / "knowledge-base" / "universal" / "patterns"
REQ = ["id", "name", "family", "tier", "frequency", "sources", "genres", "use_cases", "tags", "communicates", "why_it_works",
       "visual_elements", "sequence", "timing", "easing", "suitable_for", "unsuitable_for", "complexity", "tools", "recipe",
       "variations", "combines_with", "aliases", "basis"]
BANNED = re.compile(r"autoae|template", re.I)

def check(fam):
    probs = []
    insts = {json.loads(l)["inst"] for l in open(CONS / f"{fam}.jsonl", encoding="utf8")}
    try:
        pats = json.load(open(PAT / f"{fam}.json", encoding="utf8")); mp = json.load(open(PAT / f"_map_{fam}.json", encoding="utf8"))
    except Exception as e:
        return [f"missing/invalid output: {e}"]
    ids = [p.get("id") for p in pats]
    if len(ids) != len(set(ids)): probs.append("duplicate ids")
    for p in pats:
        pid = p.get("id", "?")
        for k in REQ:
            if k not in p: probs.append(f"{pid}: missing {k}")
        if not re.fullmatch(rf"U-{fam}-[A-Z0-9-]+", pid or ""): probs.append(f"{pid}: bad id format")
        if p.get("tier") not in ("signature", "common", "occasional"): probs.append(f"{pid}: tier")
        if p.get("basis") not in ("measured", "estimated"): probs.append(f"{pid}: basis")
        if BANNED.search(p.get("name", "") + pid): probs.append(f"{pid}: name mentions template/autoae")
        for a in p.get("aliases", []):
            if a not in insts: probs.append(f"{pid}: unknown alias {a}")
            elif mp.get("mapped", {}).get(a) != pid: probs.append(f"{pid}: alias {a} not mapped to it in _map")
        if not p.get("sources"): probs.append(f"{pid}: no sources")
    covered = set(mp.get("mapped", {})) | set(mp.get("rejected", {}))
    if insts - covered: probs.append(f"{len(insts - covered)} instances unmapped, e.g. {sorted(insts - covered)[:5]}")
    if set(mp.get("mapped", {})) & set(mp.get("rejected", {})): probs.append("instances both mapped and rejected")
    bad_target = {v for v in mp.get("mapped", {}).values()} - set(ids)
    if bad_target: probs.append(f"map points to unknown ids {sorted(bad_target)[:5]}")
    return probs

if __name__ == "__main__":
    fams = sys.argv[1:] or sorted(p.stem for p in PAT.glob("*.json") if not p.stem.startswith("_"))
    bad = 0
    for f in fams:
        pr = check(f)
        print(f"{f}: " + ("OK" if not pr else f"{len(pr)} problems"))
        for x in pr[:40]: print("   ", x)
        bad += bool(pr)
    sys.exit(1 if bad else 0)
