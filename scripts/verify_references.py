"""Verify the reference reels and write manifest.csv + checksums.

Usage: python -I scripts/verify_references.py <videos_dir> <out_dir>

Expects files named like "01_DfrdxmWMhY4.mp4" (number_instagramShortcode).
Renames each to video_001.mp4 etc., probes it with ffprobe, fully decodes it
with ffmpeg to catch corruption, and records a SHA-256 checksum.
"""
import csv
import hashlib
import json
import re
import subprocess
import sys
from pathlib import Path

NAME_RE = re.compile(r"^(\d{2,3})_(.+)\.mp4$")
CANON_RE = re.compile(r"^video_(\d{3})\.mp4$")


def sha256(path: Path) -> str:
    h = hashlib.sha256()
    with path.open("rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def probe(path: Path) -> dict:
    out = subprocess.run(
        ["ffprobe", "-v", "error", "-print_format", "json", "-show_format", "-show_streams", str(path)],
        capture_output=True, text=True, check=True,
    )
    return json.loads(out.stdout)


def decode_errors(path: Path) -> str:
    out = subprocess.run(
        ["ffmpeg", "-v", "error", "-i", str(path), "-f", "null", "-"],
        capture_output=True, text=True,
    )
    return out.stderr.strip()


def fps(stream: dict) -> float:
    num, den = stream.get("avg_frame_rate", "0/1").split("/")
    return round(int(num) / int(den), 3) if int(den) else 0.0


def main(videos_dir: Path, out_dir: Path) -> None:
    map_path = out_dir / "metadata" / "source_names.json"
    map_path.parent.mkdir(parents=True, exist_ok=True)
    names = json.loads(map_path.read_text()) if map_path.exists() else {}

    # Rename source files to canonical names, remembering the original name.
    for f in sorted(videos_dir.glob("*.mp4")):
        m = NAME_RE.match(f.name)
        if not m or CANON_RE.match(f.name):
            continue
        canon = f"video_{int(m.group(1)):03d}.mp4"
        names[canon] = f.name
        f.rename(videos_dir / canon)
    map_path.write_text(json.dumps(names, indent=2))

    rows, sums = [], []
    for f in sorted(videos_dir.glob("video_*.mp4")):
        num = int(CANON_RE.match(f.name).group(1))
        src = names.get(f.name, "")
        code = NAME_RE.match(src).group(2) if NAME_RE.match(src) else ""
        row = {
            "video_number": num,
            "instagram_url": f"https://www.instagram.com/reel/{code}/" if code else "",
            "filename": f.name,
            "source_filename": src,
            "caption": "",
            "duration_s": "", "width": "", "height": "", "fps": "",
            "video_codec": "", "has_audio": "",
            "file_size_bytes": f.stat().st_size,
            "sha256": "",
            "download_status": "downloaded",
            "verify_status": "",
            "analysis_status": "pending",
            "limitations": "Received via shared Google Drive folder; caption and post metadata not available from Instagram",
        }
        try:
            info = probe(f)
            v = next(s for s in info["streams"] if s["codec_type"] == "video")
            row.update(
                duration_s=round(float(info["format"]["duration"]), 2),
                width=v["width"], height=v["height"], fps=fps(v),
                video_codec=v["codec_name"],
                has_audio=any(s["codec_type"] == "audio" for s in info["streams"]),
            )
            errs = decode_errors(f)
            row["verify_status"] = "ok" if not errs else f"decode warnings: {errs[:200]}"
        except Exception as e:  # report, don't hide
            row["verify_status"] = f"FAILED: {e}"
        row["sha256"] = sha256(f)
        sums.append(f"{row['sha256']}  videos/{f.name}")
        rows.append(row)
        print(f"{f.name}: {row['verify_status']} {row['width']}x{row['height']} {row['fps']}fps {row['duration_s']}s")

    with (out_dir / "manifest.csv").open("w", newline="", encoding="utf-8") as fh:
        w = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
        w.writeheader()
        w.writerows(rows)
    (out_dir / "checksums.sha256").write_text("\n".join(sums) + "\n")
    ok = sum(r["verify_status"] == "ok" for r in rows)
    print(f"\n{len(rows)} files, {ok} verified ok")


if __name__ == "__main__":
    main(Path(sys.argv[1]), Path(sys.argv[2]))
