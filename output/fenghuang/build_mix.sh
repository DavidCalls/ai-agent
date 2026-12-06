#!/bin/bash
# 最终合成：视频原生环境声 + TTS 对白 + 烧录字幕
# 用法: ./build_mix.sh [输出前缀] [视频源]
set -e
cd "$(dirname "$0")"

PREFIX=${1:-fenghuang-12s}
VIDEO=${2:-shot-2.mp4}
DUR=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$VIDEO" | cut -d. -f1)
echo "视频源: $VIDEO  时长 ${DUR}s"

SIZE=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height -of csv=p=0 "$VIDEO" | tr ',' 'x')
W=${SIZE%x*}; H=${SIZE#*x}
python3 make_subs.py "$W" "$H"

# 1) 只含对白的干声轨（与 audio-mix.wav 同一条时间轴）
ffmpeg -y -hide_banner -loglevel error \
  -i l1.mp3 -i l2.mp3 -i l3.mp3 -i l4.mp3 \
  -filter_complex "\
[0:a]silenceremove=start_periods=1:start_duration=0:start_threshold=-40dB:stop_periods=-1:stop_duration=0.12:stop_threshold=-40dB,atrim=0:1.79,asetpts=PTS-STARTPTS,aresample=48000,volume=1.6,adelay=150:all=1[a1];\
[1:a]silenceremove=start_periods=1:start_duration=0:start_threshold=-40dB:stop_periods=-1:stop_duration=0.12:stop_threshold=-40dB,atrim=0:3.09,asetpts=PTS-STARTPTS,aresample=48000,volume=1.6,adelay=2060:all=1[a2];\
[2:a]silenceremove=start_periods=1:start_duration=0:start_threshold=-40dB:stop_periods=-1:stop_duration=0.12:stop_threshold=-40dB,atrim=0:2.52,asetpts=PTS-STARTPTS,aresample=48000,volume=1.6,adelay=5270:all=1[a3];\
[3:a]silenceremove=start_periods=1:start_duration=0:start_threshold=-40dB:stop_periods=-1:stop_duration=0.12:stop_threshold=-40dB,atrim=0:3.80,asetpts=PTS-STARTPTS,aresample=48000,volume=1.6,adelay=7910:all=1[a4];\
[a1][a2][a3][a4]amix=inputs=4:normalize=0:duration=longest,atrim=0:11.8[dlg]" \
  -map "[dlg]" -ac 2 -ar 48000 -c:a pcm_s16le dlg.wav

# 2) 视频原生环境声压低作为底噪，与对白混合
if ffprobe -v error -select_streams a -show_entries stream=codec_type -of csv=p=0 "$VIDEO" | grep -q audio; then
  ffmpeg -y -hide_banner -loglevel error -i "$VIDEO" -i dlg.wav \
    -filter_complex "[0:a]volume=0.40,atrim=0:${DUR},afade=t=out:st=$((DUR-1)):d=1[n];\
                    [1:a]volume=1.0[d];\
                    [n][d]amix=inputs=2:normalize=0:duration=longest,alimiter=limit=0.95[m]" \
    -map "[m]" -ac 2 -ar 48000 -c:a pcm_s16le final-audio.wav
  echo "混音：原生环境声 + TTS 对白"
else
  cp audio-mix.wav final-audio.wav
  echo "混音：视频无音轨，改用合成音轨"
fi

# 3) 烧字幕并封装
ffmpeg -y -hide_banner -loglevel error \
  -i "$VIDEO" -i final-audio.wav \
  -loop 1 -framerate 24 -t 12 -i sub1.png \
  -loop 1 -framerate 24 -t 12 -i sub2.png \
  -loop 1 -framerate 24 -t 12 -i sub3.png \
  -loop 1 -framerate 24 -t 12 -i sub4.png \
  -filter_complex "\
[0:v]trim=0:12,setpts=PTS-STARTPTS,fade=t=in:st=0:d=0.5,fade=t=out:st=11.4:d=0.6,split=2[vc][vs];\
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
