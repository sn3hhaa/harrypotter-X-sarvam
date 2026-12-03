#!/usr/bin/env bash
# Cuts the three .webp reference sheets in references/ into the 9 clean PNG reference images
# Seedance uses (one subject per image). Sheet labels are covered, the blue sheet background is
# keyed out to neutral cream, and every image is upscaled so its shortest side is >= 600 px.
# The 10th reference, style_ref.png (the drawing-style frame), is supplied by hand and not committed.
set -euo pipefail
cd "$(dirname "$0")/.."
SRC=references
OUT=references/cutouts
mkdir -p "$OUT"
K="$SRC/Retro Kevin Character Model Sheet.webp"
H="$SRC/Home Alone Character Reference Sheet.webp"
A="$SRC/Retro Home Alone Asset Sheet.webp"
BG=0x587DB0      # sampled sheet blue
CREAM=0xF2ECDD

# cut <src> <name> <x> <y> <w> <h> <label-cover drawbox filters or ""> <key bg: 1|0>
cut() {
  local src="$1" name="$2" x="$3" y="$4" w="$5" h="$6" pre="$7" key="$8"
  local f="${pre:+$pre,}crop=$w:$h:$x:$y"
  local up="scale='if(lt(iw,ih),max(600,iw),-2)':'if(lt(iw,ih),-2,max(600,ih))':flags=lanczos"
  if [ "$key" = 1 ]; then
    f="$f,format=rgba,colorkey=$BG:0.17:0.06[fg];color=c=$CREAM:s=${w}x${h}[bg];[bg][fg]overlay=format=auto,$up"
    ffmpeg -v error -y -i "$src" -filter_complex "$f" -frames:v 1 "$OUT/$name.png"
  else
    ffmpeg -v error -y -i "$src" -vf "$f,$up" -frames:v 1 "$OUT/$name.png"
  fi
}

KL="drawbox=x=10:y=10:w=265:h=90:color=$BG:t=fill"
HL="drawbox=x=0:y=0:w=166:h=65:color=$BG:t=fill,drawbox=x=166:y=0:w=5:h=64:color=$BG:t=fill,drawbox=x=0:y=332:w=182:h=70:color=$BG:t=fill"

# Characters (front views)
cut "$K" kevin_front        25 105 222 510 "$KL" 1
cut "$H" harry_front       110  20 200 300 "$HL" 1
cut "$H" marv_front        145 335 190 365 "$HL" 1
# The burglars' green 1950s sedan
cut "$A" sedan_hero         15  90 535 305 "" 1
# Locations (painted, not keyed)
cut "$H" house_exterior_2   12 765 553 250 "" 0
cut "$A" living_room       634 482 432 214 "" 0
cut "$A" kevins_room      1090 748 428 215 "" 0
cut "$A" foyer_staircase  1090 482 428 214 "" 0
# Trap props: red toy car, paint can, rope (top row of the props panel only)
cut "$A" props_full        940  45 585 375 "drawbox=x=935:y=5:w=282:h=62:color=$BG:t=fill" 1
ffmpeg -v error -y -i "$OUT/props_full.png" -vf "crop=iw:225:0:15,pad=iw:400:0:87:color=$CREAM" "$OUT/props_trio.png"
rm -f "$OUT/props_full.png"
ls -la "$OUT"
