"""Full install, Layer A: fetch the 44 speedy_devv reference reels from the owner's Google Drive folder, then verify.

Usage: python -P scripts/fetch_speedy.py --folder <drive_folder_id>
The folder ID is in reference-library/speedy_devv/SOURCE.md. Downloads into a fresh tmp dir, then
scripts/verify_references.py renames to video_NNN.mp4, probes, decodes and checks against the committed
checksums. Needs access to the folder (it is shared by link with the owner's account).
"""
import argparse, subprocess, sys, tempfile
from pathlib import Path
import gdown

ROOT = Path(__file__).resolve().parents[1]
REF = ROOT / "reference-library" / "speedy_devv"
ap = argparse.ArgumentParser(); ap.add_argument("--folder", required=True); a = ap.parse_args()
tmp = Path(tempfile.mkdtemp(prefix="speedy_"))
gdown.download_folder(id=a.folder, output=str(tmp), quiet=False, remaining_ok=True)
vids = REF / "videos"; vids.mkdir(parents=True, exist_ok=True)
for p in tmp.rglob("*.mp4"):
    if not (vids / p.name).exists(): p.replace(vids / p.name)
subprocess.run([sys.executable, "-P", str(ROOT / "scripts" / "verify_references.py"), str(vids), str(REF)], check=True)
print("now compare: cd reference-library/speedy_devv && sha256sum -c checksums.sha256")
