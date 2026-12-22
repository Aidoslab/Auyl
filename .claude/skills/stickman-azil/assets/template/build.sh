#!/bin/bash
# Толық жинау: тайминг → дыбыс → кадрлар → out/final.mp4. Python-ды PY=… арқылы ауыстыруға болады.
set -e; cd "$(dirname "$0")"; PY=${PY:-python3}
$PY prep.py; $PY sound.py; node render.js
ffmpeg -v error -y -i out/video.mp4 -i out/mix.wav -af loudnorm=I=-15:TP=-1.5 -ar 48000 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart out/final.mp4
ffprobe -v error -show_entries format=duration,size -of compact out/final.mp4
