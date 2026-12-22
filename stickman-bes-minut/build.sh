#!/bin/bash
# Барлығын жинау: дыбыс → кадрлар → дайын ролик (керек: node+playwright, ffmpeg, python3 numpy scipy)
set -e; cd "$(dirname "$0")"; mkdir -p out
${PY:-python3} audio.py; node render.js
ffmpeg -v error -y -i out/video.mp4 -i out/mix.wav -af loudnorm=I=-15:TP=-1.5 -ar 48000 -c:v copy -c:a aac -b:a 192k -shortest -movflags +faststart bes-minut.mp4
