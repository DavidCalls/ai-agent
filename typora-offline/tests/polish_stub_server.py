#!/usr/bin/env python3
"""Stub model server for the polish stream tests.

Routes:
  /sse         a Server-Sent Events stream, one frame per piece, with one
               frame deliberately split across two TCP writes
  /json        a plain JSON completion, as if the server ignored "stream": true
  /status500   an error status with a plain body
  /status404   a missing route
  /echo        echoes the request body as plain text, so the test can
               inspect what the client asked for
"""

import json
import socket
import sys
import threading
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer

PIECES = ["# 春日偶成\n\n", "庭前芍药妖无格，", "池上芙蕖净少情。", "唯有牡丹真国色。"]


class Handler(BaseHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *args):
        pass

    def do_POST(self):
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length else b""
        path = self.path

        if path == "/sse":
            self.send_response(200)
            self.send_header("Content-Type", "text/event-stream")
            self.send_header("Cache-Control", "no-cache")
            self.send_header("Connection", "close")
            self.end_headers()

            for piece in PIECES[:-1]:
                frame = json.dumps({"choices": [{"delta": {"content": piece}}]})
                self.wfile.write(f"data: {frame}\n\n".encode("utf-8"))
                self.wfile.flush()

            # Split the last frame across two writes on purpose.
            frame = json.dumps({"choices": [{"delta": {"content": PIECES[-1]}}]})
            blob = f"data: {frame}\n\n".encode("utf-8")
            self.wfile.write(blob[:12])
            self.wfile.flush()
            self.wfile.write(blob[12:])
            self.wfile.flush()

            self.wfile.write(b": keep-alive\n\n")
            self.wfile.write(b"data: [DONE]\n\n")
            self.wfile.flush()
            self.close_connection = True
            return

        if path == "/json":
            payload = json.dumps({"choices": [{"message": {"content": "".join(PIECES)}}]}, ensure_ascii=False)
            data = payload.encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        if path.startswith("/status"):
            code = int(path.replace("/status", "") or 500)
            data = b"boom"
            self.send_response(code)
            self.send_header("Content-Type", "text/plain")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        if path == "/echo":
            # The request is echoed back inside a completion shape, so the
            # test can check what the client asked for.
            try:
                asked = json.loads(raw.decode("utf-8")) if raw else {}
            except Exception:
                asked = {"raw": raw.decode("utf-8", "replace")}
            data = json.dumps(
                {"choices": [{"message": {"content": json.dumps(asked, ensure_ascii=False)}}]},
                ensure_ascii=False,
            ).encode("utf-8")
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Content-Length", str(len(data)))
            self.end_headers()
            self.wfile.write(data)
            return

        self.send_response(404)
        self.send_header("Content-Length", "0")
        self.end_headers()


def main():
    # A threading server: one streamed answer leaves its connection open,
    # so the next request must not have to wait for it.
    server = ThreadingHTTPServer(("localhost", 0), Handler)
    server.daemon_threads = True
    # Listen on both stacks, so a client that prefers IPv6 still finds it.
    server.address_family = socket.AF_INET6
    port = server.server_address[1]
    with open(sys.argv[1], "w") as handle:
        handle.write(str(port))
    thread = threading.Thread(target=server.serve_forever, daemon=True)
    thread.start()
    try:
        while True:
            thread.join(0.5)
    except KeyboardInterrupt:
        pass


if __name__ == "__main__":
    main()
