#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
umask 077
prefix="${KG_PREFIX:-$HOME/.local}"
bin="$prefix/bin/kaigong"
lib="$prefix/share/kaigong-cloud"
skill="$HOME/.agents/skills/kaigong-cloud"
py="$(command -v python3)"
"$py" -c 'import sys; assert sys.version_info >= (3,9), "Python >= 3.9 required"'
for f in "$lib" "$skill"; do
  if [[ -L "$f" || ( -e "$f" && ! -f "$f/.kaigong-install" ) ]]; then
    echo "拒绝覆盖非托管目录 $f" >&2; exit 1
  fi
done
if [[ -L "$bin" || ( -e "$bin" && ! -f "$lib/.kaigong-install" ) ]]; then
  echo "拒绝覆盖 $bin" >&2; exit 1
fi
mkdir -p "$lib" "$skill" "$prefix/bin"
touch "$lib/.kaigong-install" "$skill/.kaigong-install"
for f in kaigong.py core.py cloud.py upgrade.py release.pub; do
  install -m 600 "client/$f" "$lib/$f"
done
install -m 600 skills/kaigong-cloud/SKILL.md "$skill/SKILL.md"
printf '#!/usr/bin/env bash\nexec %q -E -s %q "$@"\n' "$py" "$lib/kaigong.py" > "$bin"
chmod 700 "$bin"
"$bin" --version
echo "客户端已安装 $bin"
if [[ "${1:-}" == "--codex" ]]; then
  if codex mcp get kaigong-cloud >/dev/null 2>&1; then
    echo "已有 kaigong-cloud 注册，保留原配置，请核对命令路径"
  else
    codex mcp add kaigong-cloud -- "$bin" mcp
  fi
else
  printf 'codex mcp add kaigong-cloud -- %q mcp\n' "$bin"
fi
