"""Aggregate the 44 per-reel analyses into build inputs for the knowledge base.

Usage: python -P scripts/aggregate_analysis.py <ref_root> <out_dir>

Writes to <out_dir> (knowledge-base/_build):
  patterns_all.json            every pattern spec from every shot log, tagged with its video
  usage.json                   pattern ID -> list of {video, shot, start, end} where shots use it
  family_<PREFIX>.md           compact table per family for merging (id, name, uses, duration, easing, description)
  family_<PREFIX>.json         full specs for that family
  stats.json                   per-reel + overall measured stats
  summaries.md                 each reel's Summary + Differences-from-house-style sections
"""
import csv
import json
import re
import statistics as st
import sys
from collections import defaultdict
from pathlib import Path


def section(md: str, heading: str) -> str:
    m = re.search(rf"^## {re.escape(heading)}[^\n]*\n(.*?)(?=^## |\Z)", md, re.S | re.M)
    return m.group(1).strip() if m else ""


def main(root: Path, out: Path):
    out.mkdir(parents=True, exist_ok=True)
    an = root / "analysis"
    manifest = {r["filename"][:-4]: r for r in csv.DictReader((root / "manifest.csv").open(encoding="utf-8"))}

    patterns, usage = [], defaultdict(list)
    per_video, summaries = [], []
    for js in sorted((an / "shotlog").glob("video_*_shots.json")):
        d = json.loads(js.read_text(encoding="utf-8"))
        v = d["video"]
        for p in d.get("patterns", []):
            patterns.append({"video": v, **p})
        shots = d.get("shots", [])
        for s in shots:
            for pid in s.get("pattern_ids", []) or []:
                usage[pid.strip()].append({"video": v, "shot": s.get("id"), "start": s.get("start"), "end": s.get("end")})
        ev = json.loads((an / "data" / f"{v}_events.json").read_text())
        tr = json.loads((an / "data" / f"{v}_transcript.json").read_text())
        lens = [s["end"] - s["start"] for s in shots if isinstance(s.get("end"), (int, float)) and isinstance(s.get("start"), (int, float))]
        per_video.append({
            "video": v, "topic": d.get("topic", ""), "url": manifest[v]["instagram_url"],
            "duration_s": float(manifest[v]["duration_s"]), "fps": float(manifest[v]["fps"]),
            "shots": len(shots), "mean_shot_s": round(st.mean(lens), 2) if lens else None,
            "median_shot_s": round(st.median(lens), 2) if lens else None,
            "words_per_min": tr.get("words_per_min"), "mean_luma": ev["summary"]["mean_luma"],
            "caption_changes_per_min": round(ev["summary"]["caption_change_count"] / ev["duration_s"] * 60, 1),
            "median_motion_burst_s": ev["summary"]["median_burst_s"],
            "pattern_specs": len(d.get("patterns", [])),
        })
        md = (an / f"{v}_analysis.md").read_text(encoding="utf-8")
        summaries.append(f"### {v} — {d.get('topic', '')}\n{section(md, 'Summary')}\n\n**Differences:** {section(md, 'Differences from house style')}\n")

    (out / "patterns_all.json").write_text(json.dumps(patterns, indent=1, ensure_ascii=False), encoding="utf-8")
    (out / "usage.json").write_text(json.dumps(usage, indent=1), encoding="utf-8")
    (out / "summaries.md").write_text("\n".join(summaries), encoding="utf-8")

    fam = defaultdict(list)
    for p in patterns:
        fam[p.get("id", "?").split("-")[0]].append(p)
    # IDs that appear only in shot usage (no spec) still need to be visible to mergers
    spec_ids = {p.get("id") for p in patterns}
    seen_lines = (an / "patterns_seen.txt").read_text(encoding="utf-8").splitlines()
    seen = {l.split("|")[0].strip(): l for l in seen_lines if l.strip()}
    for prefix, items in fam.items():
        (out / f"family_{prefix}.json").write_text(json.dumps(items, indent=1, ensure_ascii=False), encoding="utf-8")
        rows = ["| id | spec from | name | used in (videos) | duration_s | easing | description |", "|---|---|---|---|---|---|---|"]
        for p in sorted(items, key=lambda x: x.get("id", "")):
            pid = p.get("id", "")
            vids = sorted({u["video"][-3:] for u in usage.get(pid, [])})
            desc = re.sub(r"\s+", " ", str(p.get("description", "")))[:220]
            rows.append(f"| {pid} | {p['video'][-3:]} | {p.get('name', '')} | {','.join(vids)} ({len(usage.get(pid, []))}) | {p.get('duration_s', '')} | {str(p.get('easing', ''))[:60]} | {desc} |")
        orphans = [i for i in seen if i.startswith(prefix + "-") and i not in spec_ids]
        if orphans:
            rows.append("\n**IDs registered/used without a full spec:**")
            for i in orphans:
                vids = sorted({u["video"][-3:] for u in usage.get(i, [])})
                rows.append(f"- {seen[i]} — used in {','.join(vids)} ({len(usage.get(i, []))})")
        (out / f"family_{prefix}.md").write_text("\n".join(rows), encoding="utf-8")

    def agg(key):
        vals = [x[key] for x in per_video if isinstance(x[key], (int, float))]
        return {"min": min(vals), "median": round(st.median(vals), 2), "max": max(vals)} if vals else None

    stats = {"reels": len(per_video), "total_duration_s": round(sum(x["duration_s"] for x in per_video), 1),
             "fps_counts": {str(f): sum(1 for x in per_video if x["fps"] == f) for f in sorted({x["fps"] for x in per_video})},
             **{k: agg(k) for k in ("duration_s", "shots", "mean_shot_s", "median_shot_s", "words_per_min", "mean_luma",
                                     "caption_changes_per_min", "median_motion_burst_s")},
             "total_shots": sum(x["shots"] for x in per_video), "total_pattern_specs": len(patterns),
             "family_spec_counts": {k: len(v) for k, v in sorted(fam.items())}, "per_video": per_video}
    (out / "stats.json").write_text(json.dumps(stats, indent=1, ensure_ascii=False), encoding="utf-8")
    print(json.dumps({k: v for k, v in stats.items() if k != "per_video"}, indent=1))


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
