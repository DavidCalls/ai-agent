#!/bin/bash
# 矮寨大桥版合成：油画动画片段 + 静态收尾 + 14 秒音轨 + 烧录字幕
# 用法: ./build_bridge.sh [输出前缀] [宽片段] [近片段]
set -e
cd "$(dirname "$0")"

PREFIX=${1:-fenghuang-bridge}
WIDE=${2:-bridge-wide.mp4}
CLOSE=${3:-bridge-close.mp4}
TOTAL=14

W=$(ffprobe -v error -select_streams v:0 -show_entries stream=width -of csv=p=0 "$WIDE")
H=$(ffprobe -v error -select_streams v:0 -show_entries stream=height -of csv=p=0 "$WIDE")
echo "片段规格: ${W}x${H}"

python3 make_subs_bridge.py "$W" "$H"

DW=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$WIDE")
DC=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$CLOSE")
TAIL=$(python3 -c "print(round($TOTAL - $DW - $DC, 3))")
echo "宽片段 ${DW}s + 近片段 ${DC}s + 静态收尾 ${TAIL}s"

# 静态收尾：油画特写缓慢推近
ffmpeg -y -hide_banner -loglevel error -loop 1 -framerate 24 -i oil-bridge-close.jpg \
  -vf "scale=2400:3200,zoompan=z='min(1+on*0.0005,1.08)':d=1:x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)':s=${W}x${H}:fps=24" \
  -t "$TAIL" -r 24 -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p tail-static.mp4

# 拼接三段（滤镜级 concat，避开 concat 复用器的时间戳漂移）
ffmpeg -y -hide_banner -loglevel error \
  -i "$WIDE" -i "$CLOSE" -i tail-static.mp4 -i bridge-audio.wav \
  -loop 1 -framerate 24 -t 14 -i bsub1.png \
  -loop 1 -framerate 24 -t 14 -i bsub2.png \
  -loop 1 -framerate 24 -t 14 -i bsub3.png \
  -loop 1 -framerate 24 -t 14 -i bsub4.png \
  -filter_complex "[0:v]trim=0:${DW},setpts=PTS-STARTPTS[v1];[1:v]trim=0:${DC},setpts=PTS-STARTPTS[v2];[2:v]trim=0:${TAIL},setpts=PTS-STARTPTS[v3];[v1][v2][v3]concat=n=3:v=1:a=0,fade=t=in:st=0:d=0.6,fade=t=out:st=13.4:d=0.6,split=2[vc][vs];[vs][4:v]overlay=enable='between(t,0.10,2.46)'[o1];[o1][5:v]overlay=enable='between(t,2.65,6.06)'[o2];[o2][6:v]overlay=enable='between(t,6.25,9.18)'[o3];[o3][7:v]overlay=enable='between(t,9.37,13.75)'[osub]" \
  -map "[vc]"   -map 3:a -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -r 24 \
                -c:a aac -b:a 192k -movflags +faststart "${PREFIX}.mp4" \
  -map "[osub]" -map 3:a -c:v libx264 -crf 18 -preset medium -pix_fmt yuv420p -r 24 \
                -c:a aac -b:a 192k -movflags +faststart "${PREFIX}-sub.mp4"

printf "%s  " "${PREFIX}-sub.mp4"
ffprobe -v error -show_entries format=duration -of csv=p=0 "${PREFIX}-sub.mp4"
