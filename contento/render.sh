#!/usr/bin/env bash
# Render: Remotion -> maestro -> entrega (H.264 yuv420p, faststart, -14 LUFS / -1.5 dBTP en dos pasadas)
set -euo pipefail
cd "$(dirname "$0")"
OUT=${1:-out/VIRTUOSAS_Contentamiento-no-es-resignacion.mp4}
mkdir -p out
npx remotion render Contento out/master.mp4 --log=error --scale=${SCALE:-1}
M=$(ffmpeg -hide_banner -i out/master.mp4 -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | sed -n '/^{/,/^}/p')
g() { echo "$M" | python3 -c "import json,sys;print(json.load(sys.stdin)['$1'])"; }
LN="loudnorm=I=-14:TP=-1.5:LRA=11:linear=true:measured_I=$(g input_i):measured_TP=$(g input_tp):measured_LRA=$(g input_lra):measured_thresh=$(g input_thresh):offset=$(g target_offset)"
ffmpeg -v error -y -i out/master.mp4 -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p \
  -vf "scale=in_range=full:out_range=tv" -color_range tv -profile:v high -movflags +faststart \
  -af "$LN,alimiter=limit=0.84:level=false,aresample=48000" -c:a aac -b:a 192k "$OUT"
rm out/master.mp4
