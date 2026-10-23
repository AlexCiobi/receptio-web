#!/bin/sh
# Louder master for phones: the raw render sits at about -16 LUFS and needed
# 80% volume to be heard (23 Oct). Compress gently, then bring it to -10 LUFS
# with peaks held under -1.5 dBTP. The picture is copied untouched.
set -e
in=${1:-out/receptio-3d-vertical.mp4}
out=${2:-out/receptio-3d-vertical-loud.mp4}
ffmpeg -loglevel error -y -i "$in" -c:v copy \
  -af "acompressor=threshold=-22dB:ratio=3:attack=5:release=150:makeup=4,loudnorm=I=-10:TP=-1.5:LRA=6,aresample=48000" \
  -c:a aac -b:a 192k -movflags +faststart "$out"
