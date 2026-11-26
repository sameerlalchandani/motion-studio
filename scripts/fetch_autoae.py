"""Download the AutoAE template-preview collection from the shared Drive folder by file ID.
Usage: python -P scripts/fetch_autoae.py [--workers 6]
Reads reference-library/autoae/drive_listing.json (made by autoae_list_drive.py). Skips files already
present with a non-zero size. Writes download_log.jsonl. Never modifies existing files."""
import json, re, sys, time, argparse, pathlib, concurrent.futures as cf
import gdown
ROOT = pathlib.Path(__file__).resolve().parents[1] / "reference-library" / "autoae"
def safe(name): return re.sub(r'[<>:"/\|?*\x00-\x1f]', "_", name).strip().rstrip(".")
def local_path(entry):
    folder, name = entry["path"].strip("/").split("/", 1)
    return ROOT / "videos" / folder / safe(name)
def fetch(entry):
    out = local_path(entry); out.parent.mkdir(parents=True, exist_ok=True)
    if out.exists() and out.stat().st_size > 0: return entry["id"], "exists", str(out)
    for attempt in range(4):
        try:
            gdown.download(id=entry["id"], output=str(out), quiet=True)
            if out.exists() and out.stat().st_size > 0: return entry["id"], "ok", str(out)
        except Exception as e: err = str(e)[:200]
        time.sleep(3 * (attempt + 1))
    return entry["id"], "failed", str(out)
if __name__ == "__main__":
    ap = argparse.ArgumentParser(); ap.add_argument("--workers", type=int, default=6); a = ap.parse_args()
    listing = json.load(open(ROOT / "drive_listing.json", encoding="utf8"))
    log = open(ROOT / "download_log.jsonl", "a", encoding="utf8"); n = {"ok": 0, "exists": 0, "failed": 0}
    with cf.ThreadPoolExecutor(a.workers) as ex:
        for i, (fid, status, path) in enumerate(ex.map(fetch, listing), 1):
            n[status] += 1; log.write(json.dumps({"id": fid, "status": status, "path": path, "t": time.time()}) + "\n"); log.flush()
            if i % 50 == 0: print(i, n, flush=True)
    print("done", n)
