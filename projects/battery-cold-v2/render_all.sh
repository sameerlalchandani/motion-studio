#!/usr/bin/env bash
# Render all 4 variants (muted; the audio pipeline adds VO + SFX), then mix + QC each.
set -e
cd "$(dirname "$0")/../../engine"
P=../projects/battery-cold-v2
for v in portrait-dark portrait-light landscape-dark landscape-light; do
  start=$(date +%s)
  npx remotion render battery-cold-v2-$v $P/renders/raw_$v.mp4 --codec=h264 --crf=17 --pixel-format=yuv420p --gl=angle --muted --log=error
  echo "render $v: $(( $(date +%s) - start ))s"
  python -P ../scripts/audio/mix.py $P/renders/raw_$v.mp4 --cues $P/cues.json --vo $P/voiceover.wav --words $P/words.json --out $P/renders/battery-cold-v2_$v.mp4 --stems $P/renders/stems_$v 2>&1 | tail -3
done
