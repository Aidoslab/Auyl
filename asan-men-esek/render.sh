#!/bin/bash
# Толық рендер: 4 процесс қатар, сосын дыбыспен біріктіру. CHROME: chrome-headless-shell жолы (міндетті емес).
set -e; cd "$(dirname "$0")"; rm -rf bundle out/full out/seq; mkdir -p out/full out/seq
npx remotion bundle src/index.tsx --out-dir=bundle
pids=(); for r in 0-161 162-323 324-485 486-647; do
  npx remotion render bundle Esek out/full/$r --sequence --frames=$r --image-format=jpeg --jpeg-quality=95 --gl=swangle --concurrency=1 --timeout=240000 ${CHROME:+--browser-executable=$CHROME} > out/full/$r.log 2>&1 & pids+=($!)
done; for p in "${pids[@]}"; do wait $p; done
for f in out/full/*/*.jpeg; do n=$(basename "$f" .jpeg | grep -oE '[0-9]+$'); ln -sf "$PWD/$f" out/seq/$(printf %04d $((10#$n))).jpg; done
ffmpeg -v error -y -framerate 30 -i out/seq/%04d.jpg -i audio/mix.wav -vf "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p" -c:v libx264 -crf 17 -colorspace bt709 -color_primaries bt709 -color_trc bt709 -c:a aac -b:a 192k -movflags +faststart -shortest asan-men-esek.mp4
