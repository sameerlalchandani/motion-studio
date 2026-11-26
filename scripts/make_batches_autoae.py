"""Split un-analysed AutoAE clips into batch files for analyst agents. Families stay together, primary first.

Usage: python -P scripts/make_batches_autoae.py [--size 50]
Writes reference-library/autoae/analysis/batches/batch_NN.txt (one line per clip).
"""
import argparse, json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "reference-library" / "autoae"
ap = argparse.ArgumentParser(); ap.add_argument("--size", type=int, default=50); a = ap.parse_args()
rows = {r["code"]: r for r in json.load(open(ROOT / "manifest.json", encoding="utf8"))}
fams = json.load(open(ROOT / "families.json"))
done = {p.stem for p in (ROOT / "analysis" / "records").glob("*.json")}
groups = []
for f, codes in fams.items():
    todo = [c for c in codes if c not in done and rows[c]["preprocess_status"] == "done"]
    if todo: groups.append((rows[codes[0]]["folder"], f, todo))
groups.sort()
batches, cur = [], []
for _, f, codes in groups:
    if cur and len(cur) + len(codes) > a.size:
        batches.append(cur); cur = []
    cur += codes
if cur: batches.append(cur)
out = ROOT / "analysis" / "batches"; out.mkdir(parents=True, exist_ok=True)
for old in out.glob("batch_*.txt"): old.unlink()
for i, b in enumerate(batches, 1):
    lines = ["# code | family | variant_of | spec | shots | theme bg | holds | p95_flow | audio | title | video | sheet"]
    for c in b:
        r = rows[c]; m = json.load(open(ROOT / "data" / f"{c}.json", encoding="utf8"))
        au = "audio-track" if m["spec"]["audio"] else "silent"
        lines.append(" | ".join(str(x) for x in [
            c, r["family"], r["variant_of"] or "-", f'{r["width"]}x{r["height"]} {r["fps"]}fps {r["duration_s"]}s',
            m["shot_count"], f'{m["luma"]["theme"]} {m["background"]}', m["motion"]["holds_s"] or "-", m["motion"]["p95_flow"], au,
            r["title"], r["local_path"], m["sheet"]]))
    (out / f"batch_{i:02d}.txt").write_text("\n".join(lines) + "\n", encoding="utf8")
print(f"{sum(map(len, batches))} clips in {len(batches)} batches:", [len(b) for b in batches])
