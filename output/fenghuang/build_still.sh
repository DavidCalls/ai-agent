#!/bin/bash
# 静态回忆版：底图缓慢推镜 + 12 秒混音 + 烧录字幕
set -e
cd "$(dirname "$0")"

PREFIX=${1:-fenghuang-still}
W=768; H=1024

python3 make_subs.py "$W" "$H"

ffmpeg -y -hide_banner -loglevel error \
  -loop 1 -framerate 24 -i base-frame-2.jpg \
  -i audio-mix.wav \
  -loop 1 -framerate 24 -t 12 -i sub1.png \
  -loop 1 -framerate 24 -t 12 -i sub2.png \
  -loop 1 -framerate 24 -t 12 -i sub3.png \
  -loop 1 -framerate 24 -t 12 -i sub4.png \
  -filter_complex "\
[0:v]scale=2400:3200,zoompan=z='min(1+on*0.00045,1.13)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=${W}x${H}:fps=24,fade=t=in:st=0:d=0.5,fade=t=out:st=11.4:d=0.6,split=2[vc][vs];\
[vs][2:v]overlay=enable='between(t,0.15,1.94)'[o1];\
[o1][3:v]overlay=enable='between(t,2.06,5.15)'[o2];\
[o2][4:v]overlay=enable='between(t,5.27,7.79)'[o3];\
[o3][5:v]overlay=enable='between(t,7.91,11.71)'[osub]" \
  -map "[vc]"   -map 1:a -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -r 24 \
                -c:a aac -b:a 192k -movflags +faststart "${PREFIX}.mp4" \
  -map "[osub]" -map 1:a -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -r 24 \
                -c:a aac -b:a 192k -movflags +faststart "${PREFIX}-sub.mp4"

printf "%s  " "${PREFIX}-sub.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "${PREFIX}-sub.mp4"
