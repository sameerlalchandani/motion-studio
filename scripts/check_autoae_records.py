"""Validate Training 02 analysis records against the schema, vocab and clip durations.

Usage: python -P scripts/check_autoae_records.py [codes...]
Exit 1 if any record fails. Prints one line per problem.
"""
import json, re, sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "reference-library" / "autoae"
VOCAB = json.load(open(ROOT / "analysis" / "vocab.json", encoding="utf8"))
FULL_KEYS = ["code", "title", "folder", "sampling", "content", "visual", "typography", "motion", "editing", "camera_3d",
             "graphics", "audio", "story", "production", "patterns", "craft_score", "notable"]
TAGS = {("content", "genre"): "genre", ("content", "use_case"): "use_case", ("content", "tone"): "tone",
        ("visual", "depth"): "depth", ("typography", "kinetic"): "type_kinetic", ("motion", "techniques"): "motion_technique",
        ("camera_3d", "moves"): "camera", (None, "graphics"): "graphics", ("story", "structure"): "story_role"}

def ok_tag(v, vocab): return v in VOCAB[vocab] or (isinstance(v, str) and v.startswith("other:"))

def check(path):
    probs = []
    try: r = json.load(open(path, encoding="utf8"))
    except Exception as e: return [f"bad json: {e}"]
    code = path.stem
    d = ROOT / "data" / f"{code}.json"
    dur = json.load(open(d, encoding="utf8"))["spec"]["duration_s"] if d.exists() else None
    if r.get("code") != code: probs.append("code mismatch")
    if not r.get("sampling"): probs.append("missing sampling")
    if r.get("variant_of") and r.get("variant_note") != "structurally different":
        for k in ("content", "variant_note"):
            if not r.get(k): probs.append(f"variant missing {k}")
        return probs
    for k in FULL_KEYS:
        if k not in r: probs.append(f"missing {k}")
    for (sec, key), voc in TAGS.items():
        vals = (r.get(sec) or {}).get(key) if sec else r.get(key)
        if vals is None: continue
        vals = [vals] if isinstance(vals, str) else vals
        for v in vals:
            if not ok_tag(v, voc): probs.append(f"{sec or ''}.{key}: '{v}' not in vocab")
    for t in (r.get("editing") or {}).get("transitions", []):
        if not ok_tag(t.get("type"), "transition"): probs.append(f"transition type '{t.get('type')}' not in vocab")
    pats = r.get("patterns") or []
    if not pats: probs.append("no patterns")
    for p in pats:
        for k in ("family", "name", "technique_tags", "t_start", "t_end", "what", "why_it_works", "sequence", "timing_easing", "basis"):
            if k not in p: probs.append(f"pattern '{p.get('name','?')}' missing {k}")
        if p.get("family") not in VOCAB["pattern_family"]: probs.append(f"pattern family '{p.get('family')}'")
        if p.get("basis") not in ("measured", "estimated", "mixed"): probs.append(f"pattern basis '{p.get('basis')}'")
        if dur is not None:
            for k in ("t_start", "t_end"):
                if isinstance(p.get(k), (int, float)) and not (0 <= p[k] <= dur + 0.05): probs.append(f"pattern {k}={p[k]} outside 0–{dur}")
    if dur is not None:
        for b in (r.get("story") or {}).get("beats", []):
            if isinstance(b.get("t"), (int, float)) and not (0 <= b["t"] <= dur + 0.05): probs.append(f"beat t={b['t']} outside 0–{dur}")
        for t in (r.get("editing") or {}).get("transitions", []):
            if isinstance(t.get("t"), (int, float)) and not (0 <= t["t"] <= dur + 0.05): probs.append(f"transition t={t['t']} outside 0–{dur}")
    if not isinstance(r.get("craft_score"), int) or not 1 <= r["craft_score"] <= 5: probs.append("craft_score not 1–5")
    return probs

if __name__ == "__main__":
    recs = ROOT / "analysis" / "records"
    paths = [recs / f"{c}.json" for c in sys.argv[1:]] or sorted(recs.glob("*.json"))
    bad = 0
    for p in paths:
        if not p.exists(): print(f"{p.stem}: no record"); bad += 1; continue
        pr = check(p)
        if pr: bad += 1; print(f"{p.stem}: " + "; ".join(pr))
    print(f"{len(paths)} checked, {bad} with problems")
    sys.exit(1 if bad else 0)
