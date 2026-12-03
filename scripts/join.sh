#!/usr/bin/env bash
# Joins output/part1..4.mp4 (each 15 s, with audio) into film/wrong_house.mp4:
# hard picture cuts, 40 ms audio fades at each join (no clicks), 1 s audio fade-out at the end.
set -euo pipefail
cd "$(dirname "$0")/.."
mkdir -p film
D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 output/part4.mp4)
OUT_ST=$(node -e "console.log((+process.argv[1]-0.04).toFixed(3))" "$D")
END_ST=$(node -e "console.log((+process.argv[1]-1.07).toFixed(3))" "$D")
ffmpeg -v error -y -i output/part1.mp4 -i output/part2.mp4 -i output/part3.mp4 -i output/part4.mp4 -filter_complex "
[0:a]aresample=48000,afade=t=out:st=$OUT_ST:d=0.04[a0];
[1:a]aresample=48000,afade=t=in:d=0.04,afade=t=out:st=$OUT_ST:d=0.04[a1];
[2:a]aresample=48000,afade=t=in:d=0.04,afade=t=out:st=$OUT_ST:d=0.04[a2];
[3:a]aresample=48000,afade=t=in:d=0.04,afade=t=out:st=$END_ST:d=1.07[a3];
[0:v][a0][1:v][a1][2:v][a2][3:v][a3]concat=n=4:v=1:a=1[v][a];[v]format=yuv420p[vo]" \
  -map "[vo]" -map "[a]" -c:v libx264 -crf 16 -preset slow -c:a aac -b:a 192k -movflags +faststart film/wrong_house.mp4
ffprobe -v error -show_entries format=duration -of csv=p=0 film/wrong_house.mp4
