"""Check which reels have complete analyses and update manifest.csv analysis_status.

Usage: python -P scripts/check_analyses.py <ref_root>
A reel counts as 'analysed' when both its shot-log JSON parses (with shots + patterns)
and its analysis markdown exists with all section headings.
"""
import csv
import json
import sys
from pathlib import Path

SECTIONS = ["## Summary", "## A.", "## B.", "## C.", "## D.", "## E.", "## F.", "## G.", "## Reusable patterns"]


def status(root: Path, name: str) -> str:
    js, md = root / "analysis" / "shotlog" / f"{name}_shots.json", root / "analysis" / f"{name}_analysis.md"
    if not js.exists() and not md.exists():
        return "pending"
    problems = []
    try:
        d = json.loads(js.read_text(encoding="utf-8"))
        if not d.get("shots"):
            problems.append("no shots")
        if not d.get("patterns"):
            problems.append("no patterns")
    except Exception as e:
        problems.append(f"json: {e}")
    if md.exists():
        text = md.read_text(encoding="utf-8")
        missing = [s for s in SECTIONS if s not in text]
        if missing:
            problems.append(f"md missing {missing}")
    else:
        problems.append("no md")
    return "analysed" if not problems else "incomplete: " + "; ".join(problems)


def main(root: Path):
    path = root / "manifest.csv"
    rows = list(csv.DictReader(path.open(encoding="utf-8")))
    for r in rows:
        r["analysis_status"] = status(root, r["filename"][:-4])
    with path.open("w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    done = [r for r in rows if r["analysis_status"] == "analysed"]
    print(f"{len(done)}/{len(rows)} analysed")
    for r in rows:
        if r["analysis_status"] != "analysed":
            print(f"  {r['filename']}: {r['analysis_status']}")


if __name__ == "__main__":
    main(Path(sys.argv[1]))
