#!/bin/bash
#
# Exercises the polish chain against a local stub that speaks the
# OpenAI-compatible streaming format.
#
# It checks the parts that are easy to break and hard to notice:
#   - the SSE parser splits chunks on frame boundaries, not on TCP reads
#   - a chunk may be split across two TCP writes
#   - the [DONE] sentinel ends the stream
#   - a plain JSON body still works when the server ignores "stream": true
#
# Usage: tests/polish_stream.sh
#
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
WORK="$(mktemp -d /tmp/mojian-polish.XXXXXX)"
trap 'rm -rf "$WORK"' EXIT

PY="$WORK/stub.py"
cat > "$PY" <<'PY'
import json, sys, threading
from http.server import BaseHTTPRequestHandler, HTTPServer

MODE = sys.argv[1] if len(sys.argv) > 1 else "sse"
CHUNKS = ["# 春日偶成\n\n", "庭前芍药妖无格，", "池上芙蕖净少情。"]

class Handler(BaseHTTPRequestHandler):
    def log_message(self, *args):
        pass

    def do_POST(self):
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length)
        body = json.loads(raw.decode("utf-8"))
        assert body.get("stream") is True, "client must request a stream"
        assert body.get("model"), "model is required"
        assert body.get("messages"), "messages are required"

        if MODE == "json":
            # The server ignores the stream flag and answers in one piece.
            payload = {
                "choices": [{"message": {"content": "".join(CHUNKS)}}]
            }
            data = json.dumps(payload).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        self.send_response(200)
        self.send_header("Content-Type", "text/event-stream")
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()

        for piece in CHUNKS:
            frame = json.dumps({"choices": [{"delta": {"content": piece}}]})
            self.wfile.write(f"data: {frame}\n\n".encode("utf-8"))
            self.wfile.flush()

        # A frame split across two writes must not break the parser.
        frame = json.dumps({"choices": [{"delta": {"content": "唯有牡丹真国色。"}}]})
        blob = f"data: {frame}\n\n".encode("utf-8")
        self.wfile.write(blob[:10])
        self.wfile.flush()
        self.wfile.write(blob[10:])
        self.wfile.flush()

        # A keep-alive comment must be ignored.
        self.wfile.write(b": keep-alive\n\n")
        self.wfile.flush()

        self.wfile.write(b"data: [DONE]\n\n")
        self.wfile.flush()

server = HTTPServer(("127.0.0.1", 0), Handler)
port = server.server_address[1]
with open(sys.argv[2], "w") as handle:
    handle.write(str(port))
server.serve_forever()
PY

run_case() {
  local mode="$1"
  local expect="$2"
  local name="$3"

  local portfile="$WORK/port-$mode"
  rm -f "$portfile"
  python3 "$PY" "$mode" "$portfile" &
  local pid=$!
  local port=""
  for _ in $(seq 1 50); do
    if [[ -s "$portfile" ]]; then
      port="$(cat "$portfile")"
      break
    fi
    sleep 0.1
  done
  if [[ -z "$port" ]]; then
    echo "FAIL [$name] stub server did not start"
    kill "$pid" 2>/dev/null || true
    exit 1
  fi

  local got
  got="$(MODE="$mode" PORT="$port" node "$ROOT/tests/polish_stream.test.js")"

  kill "$pid" 2>/dev/null || true
  wait "$pid" 2>/dev/null || true

  if [[ "$got" != *"$expect"* ]]; then
    echo "FAIL [$name] mode=$mode"
    echo "  expected to contain: $expect"
    echo "  got: $got"
    exit 1
  fi
  echo "ok  [$name] mode=$mode"
}

run_case sse "庭前芍药妖无格" "sse 逐帧"
run_case sse "唯有牡丹真国色" "sse 跨包拼接"
run_case sse "池上芙蕖净少情" "sse 连续帧"
run_case json "庭前芍药妖无格" "json 回退"

echo "polish stream checks passed"
