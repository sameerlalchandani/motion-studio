"""Inventory the AutoAE collection: verify downloads, checksum, specs, duplicates, families, status.

Usage: python -P scripts/inventory_autoae.py
Reads drive_listing.json, videos/, data/<code>.json (from preprocess_autoae.py) and analysis/records/.
Writes (reference-library/autoae/):
  manifest.csv, manifest.json   one row per Drive file
  checksums.sha256              sha256  relative/path
  families.json                 family_id -> [codes]; primary first
Never modifies source videos. Duplicates are flagged, never removed.
"""
import csv, hashlib, json, re, subprocess
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1] / "reference-library" / "autoae"
CODE_RE = re.compile(r"\s*\[([a-z0-9]+)\]\.mp4$")
VARIANT_RE = re.compile(r"\s+(Purple|Teal|Blue|Red|Green|Orange|Pink|Yellow|Dark|Light|White|Black|Gold|Silver|Neon|Pastel|Version\s*\d+|Ver\.?\s*\d+|V\d+|\d+)$", re.I)
def safe(name): return re.sub(r'[<>:"/\\|?*\x00-\x1f]', "_", name).strip().rstrip(".")
def sha256(p):
    h = hashlib.sha256()
    with open(p, "rb") as f:
        for b in iter(lambda: f.read(1 << 20), b""): h.update(b)
    return h.hexdigest()
def ham(a, b): return bin(int(a, 16) ^ int(b, 16)).count("1")
def stem(title):
    s = title
    while True:
        t = VARIANT_RE.sub("", s).strip()
        if t == s: return s.lower()
        s = t

listing = json.load(open(ROOT / "drive_listing.json", encoding="utf8"))
rows = []
for e in listing:
    folder, name = e["path"].strip("/").split("/", 1)
    code = CODE_RE.search(name).group(1); title = CODE_RE.sub("", name).strip()
    p = ROOT / "videos" / folder / safe(name)
    r = {"code": code, "drive_file_id": e["id"], "folder": folder, "original_name": name, "local_path": str(p.relative_to(ROOT)).replace("\\", "/"),
         "title": title, "drive_modified": e.get("modified", ""), "download_status": "missing", "size_bytes": "", "sha256": "",
         "width": "", "height": "", "aspect": "", "fps": "", "duration_s": "", "codec": "", "pix_fmt": "", "audio": "", "audio_codec": "",
         "audio_sample_rate": "", "audio_channels": "", "audio_mean_db": "", "audio_silent": "", "decode_ok": "", "exact_dup_of": "", "near_dup_of": "",
         "family": "", "variant_of": "", "preprocess_status": "pending", "analysis_status": "pending"}
    if p.exists() and p.stat().st_size > 0:
        r["download_status"] = "ok"; r["size_bytes"] = p.stat().st_size; r["sha256"] = sha256(p)
        d = ROOT / "data" / f"{code}.json"
        if d.exists():
            m = json.load(open(d, encoding="utf8")); s = m["spec"]
            r.update(width=s["width"], height=s["height"], aspect=s["aspect"], fps=s["fps"], duration_s=s["duration_s"], codec=s["codec"],
                     pix_fmt=s.get("pix_fmt", ""), audio=bool(s["audio"]), decode_ok=m["frames_decoded"] > 0, preprocess_status="done")
            if s["audio"]:
                a = s["audio"]; r.update(audio_codec=a["codec"], audio_sample_rate=a["sample_rate"], audio_channels=a["channels"],
                                         audio_mean_db=a.get("mean_db"), audio_silent=a.get("silent"))
            r["_dhash"] = m["dhash"]
        else:
            ok = subprocess.run(["ffprobe", "-v", "error", "-select_streams", "v:0", "-show_entries", "stream=codec_name", "-of", "csv=p=0", str(p)],
                                capture_output=True, text=True).stdout.strip()
            r["decode_ok"] = bool(ok)
        rec = ROOT / "analysis" / "records" / f"{code}.json"
        if rec.exists(): r["analysis_status"] = "analysed"
    rows.append(r)

# exact duplicates (same bytes)
first = {}
for r in rows:
    if r["sha256"]:
        if r["sha256"] in first: r["exact_dup_of"] = first[r["sha256"]]
        else: first[r["sha256"]] = r["code"]
# near duplicates: same duration (±5%) AND 5 thumbnails (32x18 grey, at 10/30/50/70/90%) within mean |diff| < 6.
# (dHash alone matched unrelated mostly-black templates, so it is only a cheap pre-filter now.)
import cv2, numpy as np
cache_p = ROOT / "data" / "_thumbs.npz"
cache = dict(np.load(cache_p)) if cache_p.exists() else {}
def thumbs(r):
    if r["code"] in cache: return cache[r["code"]]
    cap = cv2.VideoCapture(str(ROOT / r["local_path"])); n = int(cap.get(cv2.CAP_PROP_FRAME_COUNT)) or 1; out = []
    for q in (0.1, 0.3, 0.5, 0.7, 0.9):
        cap.set(cv2.CAP_PROP_POS_FRAMES, int(q * (n - 1))); ok, fr = cap.read()
        out.append(cv2.resize(cv2.cvtColor(fr, cv2.COLOR_BGR2GRAY), (32, 18), interpolation=cv2.INTER_AREA) if ok else np.zeros((18, 32), np.uint8))
    cap.release(); cache[r["code"]] = np.stack(out); return cache[r["code"]]
seen = []
for r in rows:
    if r["exact_dup_of"] or r["duration_s"] == "": continue
    d = float(r["duration_s"]); t = thumbs(r).astype(np.int16)
    for c, d2, t2 in seen:
        if abs(d - d2) <= 0.05 * max(d, d2) and float(np.abs(t - t2).mean()) < 6: r["near_dup_of"] = c; break
    else: seen.append((r["code"], d, t))
np.savez_compressed(cache_p, **cache)
# families: title stem (colour/version suffixes removed); duplicates join their original's family
fam = defaultdict(list)
for r in rows: fam[stem(r["title"])].append(r["code"])
code2fam = {}
for i, (k, codes) in enumerate(sorted(fam.items())):
    for c in codes: code2fam[c] = f"fam{i:04d}"
byc = {r["code"]: r for r in rows}
for r in rows:
    tgt = r["exact_dup_of"] or r["near_dup_of"]
    if tgt: code2fam[r["code"]] = code2fam[tgt]
families = defaultdict(list)
for r in rows: r["family"] = code2fam[r["code"]]; families[r["family"]].append(r["code"])
for f, codes in families.items():
    codes.sort(key=lambda c: (bool(byc[c]["exact_dup_of"] or byc[c]["near_dup_of"]), len(byc[c]["title"]), c))
    for c in codes[1:]: byc[c]["variant_of"] = codes[0]

# analysts' judgement wins over the title/thumbnail heuristic: a clip is a variant only if its record says so
for r in rows:
    rec = ROOT / "analysis" / "records" / f'{r["code"]}.json'
    if rec.exists():
        j = json.load(open(rec, encoding="utf8"))
        r["variant_of"] = j["variant_of"] if j.get("variant_of") and j.get("variant_note") != "structurally different" else ""
for r in rows: r.pop("_dhash", None)
cols = list(rows[0].keys())
with open(ROOT / "manifest.csv", "w", newline="", encoding="utf8") as f:
    w = csv.DictWriter(f, fieldnames=cols); w.writeheader(); w.writerows(rows)
json.dump(rows, open(ROOT / "manifest.json", "w", encoding="utf8"), indent=1, ensure_ascii=False)
with open(ROOT / "checksums.sha256", "w", encoding="utf8") as f:
    for r in rows:
        if r["sha256"]: f.write(f'{r["sha256"]}  {r["local_path"]}\n')
json.dump(dict(sorted(families.items())), open(ROOT / "families.json", "w"), indent=1)
n = lambda k, v=True: sum(1 for r in rows if (r[k] == v if v is not True else bool(r[k])))
print(f"listed {len(rows)} | downloaded {n('download_status','ok')} | preprocessed {n('preprocess_status','done')} | analysed {n('analysis_status','analysed')}")
print(f"exact dups {n('exact_dup_of')} | near dups {n('near_dup_of')} | families {len(families)} | variants {n('variant_of')} | with audio track {n('audio')}")
