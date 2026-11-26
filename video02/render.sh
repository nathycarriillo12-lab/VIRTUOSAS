#!/usr/bin/env bash
# Render completo: Remotion -> MP4 maestro -> entrega final (H.264 yuv420p, -14 LUFS, faststart)
set -euo pipefail
cd "$(dirname "$0")"
mkdir -p out
npx remotion render Video02 out/master.mp4 --log=error
ffmpeg -v error -y -i out/master.mp4 -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p \
  -vf "scale=in_range=full:out_range=tv" -color_range tv -profile:v high -movflags +faststart \
  -af "loudnorm=I=-14:TP=-1.5:LRA=11,aresample=48000" -c:a aac -b:a 192k \
  out/VIRTUOSAS_Video02_Tu-vida-no-esta-en-pausa.mp4
rm out/master.mp4
