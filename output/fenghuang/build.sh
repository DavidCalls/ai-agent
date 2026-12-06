#!/bin/bash
# 合成湘西民国短片：视频 + 混音 + 烧录字幕
# 用法: ./build.sh [输出前缀] [视频源]
set -e
cd "$(dirname "$0")"

PREFIX=${1:-fenghuang-12s}
VIDEO=${2:-shot-2.mp4}

SIZE=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$VIDEO" | tr ',' 'x')
W=${SIZE%x*}
H=${SIZE#*x}
echo "视频源: $VIDEO  ${W}x${H}"

python3 make_subs.py "$W" "$H"

# 字幕显示区间（与音轨时间轴一致）
ffmpeg -y -hide_banner -loglevel error \
  -i "$VIDEO" -i audio-mix.wav \
  -loop 1 -framerate 24 -t 12 -i sub1.png \
  -loop 1 -framerate 24 -t 12 -i sub2.png \
  -loop 1 -framerate 24 -t 12 -i sub3.png \
  -loop 1 -framerate 24 -t 12 -i sub4.png \
  -filter_complex "\
[0:v]fade=t=in:st=0:d=0.5,fade=t=out:st=11.4:d=0.6,split=2[vc][vs];\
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
