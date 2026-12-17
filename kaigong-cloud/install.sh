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
for f in kaigong.py core.py cloud.py agent_runner.py upgrade.py release.pub; do
  install -m 600 "client/$f" "$lib/$f"
done
install -m 600 skills/kaigong-cloud/SKILL.md "$skill/SKILL.md"
printf '#!/usr/bin/env bash\nexec %q -E -s %q "$@"\n' "$py" "$lib/kaigong.py" > "$bin"
chmod 700 "$bin"
"$bin" --version
echo "客户端已安装 $bin"

register_codex() {
  if ! command -v codex >/dev/null 2>&1; then
    echo "未找到 codex，跳过。稍后可执行：codex mcp add kaigong-cloud -- $bin mcp"
    return
  fi
  if codex mcp get kaigong-cloud >/dev/null 2>&1; then
    echo "Codex 已有 kaigong-cloud，保留原配置"
  else
    codex mcp add kaigong-cloud -- "$bin" mcp
    echo "已注册到 Codex"
  fi
}

register_json() {
  python3 - "$1" "$2" "$bin" << 'PY'
import json, os, sys
kind, path, command = sys.argv[1:]
os.makedirs(os.path.dirname(path), mode=0o700, exist_ok=True)
data = {}
if os.path.exists(path):
    with open(path) as handle:
        data = json.load(handle)
    if not isinstance(data, dict):
        raise SystemExit(kind + " 配置不是对象，未改动")
entry = {"command": command, "args": ["mcp"]} if kind == "cursor" else {
    "type": "local", "command": [command, "mcp"], "enabled": True
}
key = "mcpServers" if kind == "cursor" else "mcp"
bucket = data.setdefault(key, {})
if not isinstance(bucket, dict):
    raise SystemExit(kind + " 的 MCP 配置不是对象，未改动")
bucket["kaigong-cloud"] = entry
tmp = path + ".kaigong-tmp"
with open(tmp, "w") as handle:
    json.dump(data, handle, ensure_ascii=False, indent=2)
    handle.write("\n")
os.replace(tmp, path)
print("已注册到 " + kind + "：" + path)
PY
}

want_codex=0 want_opencode=0 want_cursor=0
for arg in "$@"; do
  case "$arg" in
    --agents) want_codex=1; want_opencode=1; want_cursor=1 ;;
    --codex) want_codex=1 ;;
    --opencode) want_opencode=1 ;;
    --cursor) want_cursor=1 ;;
    *) echo "未知参数 $arg" >&2; exit 1 ;;
  esac
done
if [[ "$want_codex$want_opencode$want_cursor" == 000 ]]; then
  printf 'codex mcp add kaigong-cloud -- %q mcp\n' "$bin"
  printf 'bash %q --cursor\n' "$0"
  printf 'bash %q --opencode\n' "$0"
  echo "一次注册三个客户端：bash $0 --agents"
else
  [[ "$want_codex" == 1 ]] && register_codex
  [[ "$want_cursor" == 1 ]] && register_json cursor "$HOME/.cursor/mcp.json"
  [[ "$want_opencode" == 1 ]] && register_json opencode "${XDG_CONFIG_HOME:-$HOME/.config}/opencode/opencode.json"
fi
