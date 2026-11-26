"""Render and cache the Earshot SFX library, 2-3 takes per CueKind, and print the manifest.

Usage: python -P scripts/audio/sfx_library.py [--force] [--kind KIND ...] [--json]

Writes assets/sfx/earshot/<kind>/<take>.wav and assets/sfx/earshot/manifest.json.
A take is re-rendered only when its recipe changes (or with --force).

Taste brief: Apple / Stripe product films. Soft air for moves, tactile fitted-recording
touches for UI, restrained low thumps instead of booms, no cartoon pops. Most picks follow
Earshot's own `calm` kit (text-led films); the kinds the kit leaves out (freeze, warm,
drone, shimmer, riser) use the quietest catalogue members, softened with Earshot's knobs.

Sync point per kind (`align`): the moment of the sound that lands on the cue frame.
  onset  the sound starts on the frame (touches, hits, beds)
  peak   the loudest moment lands on the frame plus the kind's lead (whooshes)
  end    the peak lands at frame + durationFrames (risers build into the reveal)
"""
import argparse
import hashlib
import json
import sys
import tempfile
from pathlib import Path

sys.path.insert(0, str(Path(__file__).resolve().parent))
from audio_common import ROOT, listen_proxy, load_audio, run  # noqa: E402

LIB = ROOT / "assets" / "sfx" / "earshot"
EARSHOT = [sys.executable, "-m", "earshot"]

# kind -> align + takes. A take is either a bank sound ("sfx": earshot sfx render <id>)
# or a catalogue design ("make": earshot make --sound <id> + knobs).
RECIPES = {
    "whoosh": {"align": "peak", "loop": False, "takes": [
        {"name": "air-swell", "sfx": "whoosh_big/swell", "seed": 101},
        {"name": "airy-thump", "sfx": "whoosh_big/thump_airy", "seed": 102},
        {"name": "sleeve", "sfx": "whoosh_fast/sleeve", "seed": 103},
    ]},
    "swish-soft": {"align": "peak", "loop": False, "takes": [
        {"name": "bamboo-a", "sfx": "fit/whoosh.short/bamboo_swish", "seed": 201},
        {"name": "bamboo-b", "sfx": "fit/whoosh.short/bamboo_swish", "seed": 202},
        {"name": "cloth", "sfx": "swipe/cloth", "seed": 203},
    ]},
    "impact": {"align": "onset", "loop": False, "takes": [
        {"name": "low-a", "sfx": "pro_impact/short", "seed": 302},
        {"name": "low-b", "sfx": "pro_impact/short", "seed": 309},
        {"name": "low-c", "sfx": "pro_impact/short", "seed": 306},
    ]},
    "tick": {"align": "onset", "loop": False, "takes": [
        {"name": "domino-a", "sfx": "fit/tick/domino", "seed": 401},
        {"name": "domino-b", "sfx": "fit/tick/domino", "seed": 402},
        {"name": "domino-c", "sfx": "fit/tick/domino", "seed": 403},
    ]},
    "ui-tap": {"align": "onset", "loop": False, "takes": [
        {"name": "click-a", "sfx": "fit/click/floss_lid", "seed": 501},
        {"name": "click-b", "sfx": "fit/click/floss_lid", "seed": 502},
        {"name": "click-c", "sfx": "fit/click/floss_lid", "seed": 503},
    ]},
    "pop": {"align": "onset", "loop": False, "takes": [
        {"name": "plop-a", "sfx": "fit/pop/mouth_plop", "seed": 601},
        {"name": "plop-b", "sfx": "fit/pop/mouth_plop", "seed": 604},
        {"name": "plop-c", "sfx": "fit/pop/mouth_plop", "seed": 605},
    ]},
    "riser": {"align": "end", "loop": False, "takes": [
        {"name": "air", "sfx": "riser/air", "seed": 701, "dur": 2.0},
        {"name": "breath", "sfx": "reverse_swell/breath", "seed": 702},
        {"name": "air-short", "sfx": "riser/air", "seed": 703, "dur": 1.4},
    ]},
    "freeze": {"align": "onset", "loop": False, "takes": [
        {"name": "ice-a", "make": "ice/crack", "seed": 0, "knobs": {"hard": -0.5, "bright": -0.2}},
        {"name": "ice-b", "make": "ice/crack", "seed": 1, "knobs": {"hard": -0.5, "bright": -0.2}},
        {"name": "ice-c", "make": "ice/crack", "seed": 2, "knobs": {"hard": -0.6, "bright": -0.3, "space": 0.2}},
    ]},
    "warm": {"align": "onset", "loop": False, "takes": [
        {"name": "pad-a", "make": "pad/warm", "seed": 1, "dur": 3.0, "knobs": {"bright": -0.3}},
        {"name": "pad-b", "make": "pad/warm", "seed": 2, "dur": 3.0, "pitch": "A3", "knobs": {"bright": -0.3}},
        {"name": "pad-c", "make": "pad/warm", "seed": 3, "dur": 3.0, "pitch": "F3", "knobs": {"bright": -0.3}},
    ]},
    "shimmer": {"align": "onset", "loop": False, "takes": [
        {"name": "m1", "sfx": "pro_shimmer/m1", "seed": 901},
        {"name": "m4", "sfx": "pro_shimmer/m4", "seed": 902},
        {"name": "m0", "sfx": "pro_shimmer/m0", "seed": 903},
    ]},
    "drone": {"align": "onset", "loop": True, "takes": [
        {"name": "air-pad", "make": "pad/air", "seed": 1, "dur": 10.0, "knobs": {"bright": -0.4}},
        {"name": "dark", "make": "drone/dark", "seed": 2, "knobs": {"bright": -0.2}},
    ]},
}


def recipe_hash(take):
    return hashlib.sha1(json.dumps(take, sort_keys=True).encode()).hexdigest()[:12]


def render_take(take, dst):
    """Render one take with Earshot to dst (WAV). Returns Earshot's own summary line."""
    dst.parent.mkdir(parents=True, exist_ok=True)
    if "sfx" in take:
        cmd = EARSHOT + ["sfx", "render", take["sfx"], "-o", dst, "--seed", take["seed"], "--sr", 48000, "--json"]
        if "dur" in take:
            cmd += ["--dur", take["dur"]]
        if "pitch" in take:
            cmd += ["--pitch", take["pitch"]]
        res = json.loads(run(cmd).stdout)
        return res["summary"], res.get("meta", {}).get("checks", {}).get("summary", "")
    with tempfile.TemporaryDirectory() as td:
        out = Path(td) / "take.wav"
        cmd = EARSHOT + ["make", "--sound", take["make"], "-o", out, "--seed", take["seed"], "--n", 1, "--json"]
        if "dur" in take:
            cmd += ["--dur", take["dur"]]
        if "pitch" in take:
            cmd += ["--pitch", take["pitch"]]
        for k, v in take.get("knobs", {}).items():
            cmd += [f"--{k}", v]
        res = json.loads(run(cmd, check=True).stdout)
        produced = Path(td) / res["files"][0]
        # make writes at the design's own rate; store 48 kHz like the bank renders
        run(["ffmpeg", "-v", "error", "-y", "-i", produced, "-ar", 48000, "-c:a", "pcm_s24le", dst])
        t = res["takes"][0]
        checks = t.get("checks", {})
        return res["summary"].splitlines()[0], "clean" if checks.get("ok") and not checks.get("warnings") else json.dumps(checks.get("warnings"))


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--kind", nargs="*", help="only these kinds")
    ap.add_argument("--json", action="store_true", help="print the manifest as JSON instead of a table")
    a = ap.parse_args()

    kinds = a.kind or list(RECIPES)
    unknown = set(kinds) - set(RECIPES)
    if unknown:
        sys.exit(f"unknown kinds: {sorted(unknown)}; known: {list(RECIPES)}")

    man_path = LIB / "manifest.json"
    old = json.loads(man_path.read_text(encoding="utf-8")) if man_path.exists() else {"kinds": {}}
    ver = run(EARSHOT + ["--version"]).stdout.strip()
    manifest = {
        "generator": ver,
        "source": "https://github.com/Leonxlnx/earshot",
        "licence": "MIT; rendered outputs are free for commercial use, no credit required",
        "sr": 48000,
        "kinds": dict(old.get("kinds", {})),
    }

    for kind in kinds:
        spec = RECIPES[kind]
        prev = {t["file"]: t for t in old.get("kinds", {}).get(kind, {}).get("takes", [])}
        takes = []
        for take in spec["takes"]:
            rel = f"{kind}/{take['name']}.wav"
            dst = LIB / rel
            h = recipe_hash(take)
            cached = prev.get(rel)
            if dst.exists() and cached and cached.get("recipe_hash") == h and not a.force:
                takes.append(cached)
                continue
            print(f"rendering {rel} ...", file=sys.stderr)
            summary, audit = render_take(take, dst)
            m = listen_proxy(load_audio(dst))
            takes.append({
                "file": rel,
                "recipe": take,
                "recipe_hash": h,
                "earshot_summary": summary,
                "earshot_audit": audit,
                **m,
            })
        manifest["kinds"][kind] = {"align": spec["align"], "loop": spec["loop"], "takes": takes}
        keep = {LIB / t["file"] for t in takes}
        for stale in (LIB / kind).glob("*.wav"):
            if stale not in keep:
                stale.unlink()  # our own render cache: a take dropped from RECIPES

    man_path.parent.mkdir(parents=True, exist_ok=True)
    man_path.write_text(json.dumps(manifest, indent=1), encoding="utf-8")

    if a.json:
        print(json.dumps(manifest, indent=1))
        return
    print(f"{manifest['generator']}  ->  {man_path}")
    print(f"{'file':32} {'align':5} {'dur':>6} {'onset':>6} {'peak@':>6} {'pk dBFS':>8} {'RMS':>7} {'crest':>6} {'centroid':>9} {'LUFSm':>7}  audit")
    flagged = []
    for kind in manifest["kinds"]:
        for t in manifest["kinds"][kind]["takes"]:
            if "warning" in t["earshot_audit"]:
                flagged.append(f"{t['file']}: {t['earshot_audit']}")
            print(f"{t['file']:32} {manifest['kinds'][kind]['align']:5} {t['dur_s']:6.2f} {t['onset_s']:6.3f} {t['peak_s']:6.3f} "
                  f"{t['peak_dbfs']:8.1f} {t['rms_active_dbfs']:7.1f} {t['crest_db']:6.1f} {t['centroid_hz']:7d}Hz {t['lufs_m_max']:7.1f}  {t['earshot_audit'][:40]}")
    print("takes per kind: " + "  ".join(f"{k}={len(v['takes'])}" for k, v in manifest["kinds"].items()))
    for f in flagged:
        print(f"WARN {f}")


if __name__ == "__main__":
    main()
