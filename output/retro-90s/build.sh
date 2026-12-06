#!/bin/bash
# 拼接三镜头 + 混音 + 字幕。用法：./build.sh [输出前缀] [镜头2文件]
set -e
cd "$(dirname "$0")"

PREFIX=${1:-retro-90s-16s}
SHOT1=clip-a2-street-kids-10s.mp4
SHOT2=${2:-clip-c-street-talk-6s.mp4}
SHOT3=clip-b2-home-kids-6s.mp4

python3 make_subs.py

# 镜头1/2 全长 5.875s，镜头3 取后 4.25s（小女孩转头看阿大那段），合计 16.000s
ffmpeg -y -hide_banner -loglevel error \
  -i "$SHOT1" -i "$SHOT2" -i "$SHOT3" -i audio-mix.wav \
  -loop 1 -framerate 24 -t 16 -i sub1.png \
  -loop 1 -framerate 24 -t 16 -i sub2.png \
  -loop 1 -framerate 24 -t 16 -i sub3.png \
  -loop 1 -framerate 24 -t 16 -i sub4.png \
  -filter_complex "
    [0:v]scale=1366:768,fps=24,setsar=1,trim=0:5.875,setpts=PTS-STARTPTS[v1];
    [1:v]scale=1366:768,fps=24,setsar=1,trim=0:5.875,setpts=PTS-STARTPTS[v2];
    [2:v]scale=1366:768,fps=24,setsar=1,trim=1.625:5.875,setpts=PTS-STARTPTS[v3];
    [v1][v2][v3]concat=n=3:v=1:a=0,fade=t=in:st=0:d=0.4,fade=t=out:st=15.4:d=0.6,split=2[vc][vs];
    [vs][4:v]overlay=enable='between(t,0.9,3.55)'[o1];
    [o1][5:v]overlay=enable='between(t,6.3,11.35)'[o2];
    [o2][6:v]overlay=enable='between(t,12.4,14.4)'[o3];
    [o3][7:v]overlay=enable='between(t,14.7,15.7)'[osub]
  " \
  -map "[vc]"   -map 3:a -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -r 24 \
                -c:a aac -b:a 192k -movflags +faststart "${PREFIX}.mp4" \
  -map "[osub]" -map 3:a -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -r 24 \
                -c:a aac -b:a 192k -movflags +faststart "${PREFIX}-sub.mp4"

cp retro-90s.srt "${PREFIX}.srt"
for f in "${PREFIX}.mp4" "${PREFIX}-sub.mp4"; do
  printf "%s  " "$f"
  ffprobe -v error -show_entries format=duration -of csv=p=0 "$f"
done
