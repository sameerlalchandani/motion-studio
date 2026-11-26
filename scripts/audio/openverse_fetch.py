"""Search and download commercially safe audio from Openverse, with an attribution ledger.

Usage:
  python -P scripts/audio/openverse_fetch.py search "calm ambient piano" [--category music] [--min-sec 60] [--max-sec 300] [--n 20] [--json]
  python -P scripts/audio/openverse_fetch.py fetch <openverse-id> --purpose "music bed: <project>" [--dest assets/music/openverse]

Licences allowed: cc0, pdm, by, by-sa. NC and ND are rejected at search AND again at
fetch time (the record is re-read from the API, never trusted from a stale search).
Every download is appended to assets/ledger.jsonl:
  id, title, creator, source_url, licence, licence_url, attribution, local_path, purpose, ...
Anonymous API access (no token); Openverse rate-limits anonymous clients, so keep it light.
"""
import argparse
import datetime as dt
import json
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from audio_common import ROOT  # noqa: E402

API = "https://api.openverse.org/v1"
ALLOWED = {"cc0", "pdm", "by", "by-sa"}
LEDGER = ROOT / "assets" / "ledger.jsonl"
UA = "motion-studio-audio/1.0 (+https://api.openverse.org)"
EXT_OK = {"mp3", "wav", "flac", "ogg", "oga", "opus", "m4a", "aac", "aif", "aiff"}


def get_json(url, tries=4):
    """GET JSON; backs off on 429 (anonymous clients are throttled)."""
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept": "application/json"})
    for i in range(tries):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                return json.loads(r.read().decode("utf-8"))
        except urllib.error.HTTPError as e:
            if e.code != 429 or i == tries - 1:
                raise SystemExit(f"Openverse HTTP {e.code} for {url}: {e.read()[:300]!r}")
            wait = int(e.headers.get("Retry-After") or 0) or 15 * (i + 1)
            print(f"rate limited, waiting {wait}s", file=sys.stderr)
            time.sleep(min(wait, 120))


def licence_ok(rec):
    lic = (rec.get("license") or "").lower()
    return lic in ALLOWED and "nc" not in lic.split("-") and "nd" not in lic.split("-")


def search(q, category=None, min_sec=None, max_sec=None, n=20, page=1):
    params = {"q": q, "license": ",".join(sorted(ALLOWED)), "page_size": min(n, 20), "page": page,  # anonymous cap is 20
              "mature": "false"}
    if category:
        params["category"] = category
    data = get_json(f"{API}/audio/?{urllib.parse.urlencode(params)}")
    out = []
    for r in data.get("results", []):
        if not licence_ok(r):
            continue  # belt and braces: the API filter should already exclude these
        sec = (r.get("duration") or 0) / 1000
        if min_sec and sec < min_sec:
            continue
        if max_sec and sec > max_sec:
            continue
        out.append(r)
    return out, data.get("result_count", 0)


def short(r):
    return {
        "id": r["id"], "title": r.get("title"), "creator": r.get("creator"),
        "licence": f"{r.get('license')} {r.get('license_version') or ''}".strip(),
        "sec": round((r.get("duration") or 0) / 1000, 1), "filetype": r.get("filetype"),
        "provider": r.get("provider"), "source": r.get("source"),
        "genres": r.get("genres"), "tags": [t.get("name") for t in (r.get("tags") or [])][:10],
        "landing": r.get("foreign_landing_url"),
    }


def safe_name(s):
    return re.sub(r"[^A-Za-z0-9._-]+", "-", s).strip("-")[:60] or "audio"


def fetch(oid, purpose, dest):
    if not re.fullmatch(r"[0-9a-fA-F-]{36}", oid):
        sys.exit(f"not an Openverse id: {oid}")
    rec = get_json(f"{API}/audio/{oid}/")
    if not licence_ok(rec):
        sys.exit(f"REJECTED {oid}: licence '{rec.get('license')}' is not one of {sorted(ALLOWED)}")
    url = rec.get("url")
    if not url or not url.lower().startswith("https://"):
        sys.exit(f"no https download url for {oid}: {url}")
    ext = (rec.get("filetype") or Path(urllib.parse.urlparse(url).path).suffix.lstrip(".") or "mp3").lower()
    ext = {"mp31": "mp3", "mp32": "mp3", "oga": "ogg"}.get(ext, ext)  # Jamendo format codes
    if ext not in EXT_OK:
        sys.exit(f"unexpected file type '{ext}' for {oid}")
    dest = Path(dest)
    if not dest.is_absolute():
        dest = ROOT / dest
    dest = dest / oid  # each download in its own folder (untrusted data)
    dest.mkdir(parents=True, exist_ok=True)
    local = dest / f"{safe_name(rec.get('title') or oid)}.{ext}"
    req = urllib.request.Request(url, headers={"User-Agent": UA})
    with urllib.request.urlopen(req, timeout=180) as r, open(local, "wb") as f:
        while chunk := r.read(1 << 16):
            f.write(chunk)
    entry = {
        "id": rec["id"],
        "title": rec.get("title"),
        "creator": rec.get("creator"),
        "creator_url": rec.get("creator_url"),
        "source_url": rec.get("foreign_landing_url"),
        "download_url": url,
        "provider": rec.get("provider"),
        "licence": f"{rec.get('license')} {rec.get('license_version') or ''}".strip(),
        "licence_url": rec.get("license_url"),
        "attribution": rec.get("attribution"),
        "local_path": local.relative_to(ROOT).as_posix(),
        "purpose": purpose,
        "bytes": local.stat().st_size,
        "fetched": dt.datetime.now(dt.timezone.utc).isoformat(timespec="seconds"),
        "via": "openverse api v1 (anonymous)",
    }
    LEDGER.parent.mkdir(parents=True, exist_ok=True)
    with open(LEDGER, "a", encoding="utf-8") as f:
        f.write(json.dumps(entry, ensure_ascii=False) + "\n")
    print(json.dumps(entry, indent=1, ensure_ascii=False))


def main():
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("search")
    s.add_argument("q")
    s.add_argument("--category", choices=["music", "sound_effect", "podcast", "audiobook", "news"])
    s.add_argument("--min-sec", type=float)
    s.add_argument("--max-sec", type=float)
    s.add_argument("--n", type=int, default=20)
    s.add_argument("--page", type=int, default=1)
    s.add_argument("--json", action="store_true")
    f = sub.add_parser("fetch")
    f.add_argument("id")
    f.add_argument("--purpose", required=True)
    f.add_argument("--dest", default="assets/music/openverse")
    a = ap.parse_args()

    if a.cmd == "search":
        res, total = search(a.q, a.category, a.min_sec, a.max_sec, a.n, a.page)
        rows = [short(r) for r in res]
        if a.json:
            print(json.dumps(rows, indent=1, ensure_ascii=False))
            return
        print(f"{len(rows)} shown of {total} for '{a.q}' (licences {sorted(ALLOWED)})")
        for r in rows:
            print(f"{r['id']}  {r['sec']:6.1f}s  {r['licence']:10} {r['provider'] or '':10} {(r['title'] or '')[:40]:40} | {(r['creator'] or '')[:24]} | {','.join(r['genres'] or [])[:30]} | {','.join(r['tags'])[:60]}")
    else:
        fetch(a.id, a.purpose, a.dest)


if __name__ == "__main__":
    main()
