"""Convert a local video into a silent, portrait frame clip for the live card."""
import argparse
import json
from pathlib import Path
import shutil
import subprocess
import tempfile
import uuid


def import_clip(source, kind, root, seconds=6, fps=12):
    source = Path(source).resolve()
    if not source.is_file():
        raise ValueError('素材文件不存在')
    if kind not in ('dance', 'funny', 'gift'):
        raise ValueError('不支持的效果类型')
    if not 1 <= seconds <= 10 or not 1 <= fps <= 15:
        raise ValueError('时长须为 1—10 秒，帧率须为 1—15')
    ffmpeg = shutil.which('ffmpeg')
    if not ffmpeg:
        raise ValueError('需要先安装 FFmpeg')
    assets = Path(root).resolve() / 'assets'
    assets.mkdir(parents=True, exist_ok=True)
    folder = kind + '-' + uuid.uuid4().hex[:8]
    with tempfile.TemporaryDirectory(dir=assets) as staging:
        subprocess.run([ffmpeg, '-nostdin', '-hide_banner', '-loglevel', 'error',
                        '-i', str(source), '-t', str(seconds), '-an',
                        '-vf', f'fps={fps},scale=240:426:force_original_aspect_ratio=increase,crop=240:426',
                        '-frames:v', str(seconds * fps), '-q:v', '3',
                        str(Path(staging) / 'frame-%04d.jpg')], check=True)
        frames = sorted(Path(staging).glob('frame-*.jpg'))
        if not frames:
            raise ValueError('视频中没有可读取的画面')
        shutil.move(staging, assets / folder)
    manifest_path = assets / 'clips.json'
    manifest = json.loads(manifest_path.read_text()) if manifest_path.exists() else {}
    manifest[kind] = {'fps': fps, 'frames': [f'/assets/{folder}/{p.name}' for p in frames]}
    temporary = assets / ('clips-' + uuid.uuid4().hex + '.json')
    temporary.write_text(json.dumps(manifest, ensure_ascii=False, indent=2))
    temporary.replace(manifest_path)
    # The live-plugin compiler does not support require() of JSON modules.
    js_temporary = assets / ('clips-' + uuid.uuid4().hex + '.js')
    js_temporary.write_text('module.exports = ' + json.dumps(manifest, ensure_ascii=False) + ';\n')
    js_temporary.replace(assets / 'clips.js')
    return manifest[kind]


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('video', type=Path)
    parser.add_argument('--kind', choices=['dance', 'funny', 'gift'], default='dance')
    parser.add_argument('--seconds', type=int, default=6)
    parser.add_argument('--fps', type=int, default=12)
    args = parser.parse_args()
    try:
        result = import_clip(args.video, args.kind, Path(__file__).resolve().parents[1], args.seconds, args.fps)
        print(f'已导入 {len(result["frames"])} 帧，{result["fps"]} fps。重新编译后试播；不包含音轨。')
    except (ValueError, subprocess.CalledProcessError) as error:
        parser.exit(1, f'导入失败：{error}\n')
