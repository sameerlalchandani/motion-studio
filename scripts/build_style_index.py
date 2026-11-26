"""Build knowledge-base/style-index.json and reusable-patterns.md from knowledge-base/patterns/*.json.

Usage: python -P scripts/build_style_index.py <knowledge_base_dir>

style-index.json  = searchable index: every canonical pattern (compact), alias -> id map,
                    and lookups by family, tier, format and keyword.
reusable-patterns.md = the human-readable catalogue with the 9 required fields per pattern.
Fails loudly if an id or alias appears twice.
"""
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

FAMILY_FILES = [("captions", "Captions"), ("typography", "Stage typography"), ("audio-sync", "Audio sync"),
                ("ui", "Interface animation"), ("objects", "Object motion"), ("camera", "Camera"),
                ("effects", "Effects"), ("transitions", "Transitions"), ("diagrams", "Diagrams & metaphors")]
TIER_ORDER = {"core": 0, "common": 1, "signature": 2, "rare": 3}
STOP = set("a an the and or of to in on for with by from as at is are be it its this that into over under then than when".split())


def words(*texts):
    out = set()
    for t in texts:
        for w in re.findall(r"[a-z][a-z0-9-]{2,}", str(t).lower()):
            if w not in STOP:
                out.add(w)
    return out


def fmt_refs(refs):
    return "; ".join(f"{r.get('video')} @ {r.get('time_range', '')}" + (f" ({r['note']})" if r.get("note") else "") for r in refs[:5])


def main(kb: Path):
    pats, alias, seen = [], {}, {}
    for slug, label in FAMILY_FILES:
        f = kb / "patterns" / f"{slug}.json"
        if not f.exists():
            print(f"MISSING {f}")
            continue
        for p in json.loads(f.read_text(encoding="utf-8")):
            p["_file"], p["_label"] = f"patterns/{slug}.json", label
            for i in [p["id"], *p.get("aliases", [])]:
                if i in seen and seen[i] != p["id"]:
                    raise SystemExit(f"duplicate id/alias {i}: {seen[i]} and {p['id']}")
                seen[i] = p["id"]
                if i != p["id"]:
                    alias[i] = p["id"]
            pats.append(p)

    by = {k: defaultdict(list) for k in ("family", "tier", "format", "keyword")}
    index = []
    for p in pats:
        kw = sorted(words(p.get("name"), p.get("when_to_use"), p.get("description"))) [:40]
        entry = {"id": p["id"], "name": p.get("name"), "family": p.get("family"), "tier": p.get("tier"),
                 "frequency": p.get("frequency"), "formats": p.get("formats", []), "aliases": p.get("aliases", []),
                 "when_to_use": p.get("when_to_use"), "duration_s": p.get("duration_s"), "easing": p.get("easing"),
                 "references": p.get("references", [])[:3], "keywords": kw, "file": p["_file"]}
        index.append(entry)
        by["family"][p.get("family")].append(p["id"])
        by["tier"][p.get("tier")].append(p["id"])
        for fm in p.get("formats", []):
            by["format"][fm].append(p["id"])
        for w in kw:
            by["keyword"][w].append(p["id"])
    index.sort(key=lambda e: (TIER_ORDER.get(e["tier"], 9), -(e.get("frequency") or {}).get("videos", 0)))
    out = {"version": 1, "source": "44 speedy_devv reference reels (reference-derived patterns only)",
           "how_to_search": "Find by keyword/format/tier here, then read the full spec in the listed file. Aliases map old per-reel IDs to canonical IDs.",
           "counts": {"patterns": len(pats), "aliases": len(alias), **{f"tier_{k}": len(v) for k, v in by["tier"].items()}},
           "patterns": index, "alias_to_id": alias,
           "by_family": by["family"], "by_tier": by["tier"], "by_format": by["format"],
           "by_keyword": {k: v for k, v in sorted(by["keyword"].items()) if len(v) <= 25}}
    (kb / "style-index.json").write_text(json.dumps(out, indent=1, ensure_ascii=False), encoding="utf-8")

    md = ["# Reusable patterns", "",
          f"{len(pats)} canonical animation patterns merged from 463 per-reel specs (44 reference reels). "
          "Reference-derived only. Full machine-readable specs live in `patterns/*.json`, and the search index is `style-index.json`.",
          "", "Tiers: **core** (house grammar, 8+ reels) · **common** (3–7) · **signature** (1–2, distinctive) · **rare** (narrow/one-off).", ""]
    for slug, label in FAMILY_FILES:
        group = sorted([p for p in pats if p["_file"].endswith(f"/{slug}.json")],
                       key=lambda p: (TIER_ORDER.get(p.get("tier"), 9), -(p.get("frequency") or {}).get("videos", 0)))
        if not group:
            continue
        md += [f"## {label}", ""]
        for p in group:
            fr = p.get("frequency") or {}
            seq = p.get("animation_sequence") or []
            md += [f"### {p['id']} — {p.get('name', '')}",
                   f"*{p.get('tier', '?')} · {fr.get('videos', '?')} reels · formats: {', '.join(p.get('formats', [])) or '—'}*", "",
                   f"1. **Name:** {p.get('name', '')}",
                   f"2. **Reference videos:** {', '.join(sorted({str(r.get('video')) for r in p.get('references', [])}))}",
                   f"3. **Timestamps:** {fmt_refs(p.get('references', []))}",
                   f"4. **Description:** {p.get('description', '')}" + (f" *When:* {p['when_to_use']}" if p.get("when_to_use") else ""),
                   "5. **Animation sequence:** " + (" → ".join(map(str, seq)) if seq else "—"),
                   f"6. **Duration / easing:** {p.get('duration_s', '—')} s · {p.get('easing', '—')}",
                   f"7. **Visual requirements:** {p.get('visual_requirements', '—')}",
                   f"8. **Reproduction:** {p.get('reproduction', '—')}",
                   f"9. **Implementation params:** `{json.dumps(p.get('parameters', {}), ensure_ascii=False)}`",
                   f"   Basis: {p.get('basis', '?')}" + (f" · Aliases: {', '.join(p['aliases'])}" if p.get("aliases") else ""), ""]
    (kb / "reusable-patterns.md").write_text("\n".join(md), encoding="utf-8")
    print(json.dumps(out["counts"]))


if __name__ == "__main__":
    main(Path(sys.argv[1]))
