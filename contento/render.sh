#!/usr/bin/env bash
# Render: Remotion -> maestro -> entrega final (H.264 yuv420p, -14 LUFS, faststart)
set -euo pipefail
cd "$(dirname "$0")"
OUT=${1:-out/VIRTUOSAS_Contentamiento-no-es-resignacion.mp4}
mkdir -p out
npx remotion render Contento out/master.mp4 --log=error --scale=${SCALE:-1}
ffmpeg -v error -y -i out/master.mp4 -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p \
  -vf "scale=in_range=full:out_range=tv" -color_range tv -profile:v high -movflags +faststart \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -c:a aac -b:a 192k "$OUT"
rm out/master.mp4
