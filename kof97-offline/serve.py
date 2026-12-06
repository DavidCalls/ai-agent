#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
kof97-offline —— 本地离线静态服务器

EmulatorJS 的运行时需要通过 XHR/fetch 读取 .wasm / .data / .zip 资源，
浏览器在 file:// 协议下会因同源策略拒绝这些请求，因此离线版用一个
最小化的本地静态服务器提供服务（仅监听 127.0.0.1，不对外暴露）。

用法:
    python3 serve.py                # 默认 http://127.0.0.1:8765 并自动打开浏览器
    python3 serve.py --port 9000
    python3 serve.py --no-browser
"""

import argparse
import http.server
import os
import re
import socket
import socketserver
import sys
import threading
import webbrowser

ROOT = os.path.dirname(os.path.abspath(__file__))


class _RangeReader:
    """把文件对象包装成只读 N 字节的流，用于响应 206 Partial Content。"""

    def __init__(self, fp, remaining):
        self.fp = fp
        self.remaining = remaining

    def read(self, n=-1):
        if self.remaining <= 0:
            return b""
        if n is None or n < 0 or n > self.remaining:
            n = self.remaining
        data = self.fp.read(n)
        self.remaining -= len(data)
        return data

    def close(self):
        self.fp.close()


class Handler(http.server.SimpleHTTPRequestHandler):
    extensions_map = {
        **http.server.SimpleHTTPRequestHandler.extensions_map,
        ".js": "text/javascript",
        ".mjs": "text/javascript",
        ".css": "text/css",
        ".json": "application/json",
        ".wasm": "application/wasm",
        ".data": "application/octet-stream",
        ".zip": "application/zip",
        ".png": "image/png",
        ".jpg": "image/jpeg",
        ".svg": "image/svg+xml",
        ".ico": "image/x-icon",
    }

    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT, **kwargs)

    def guess_type(self, path):
        ext = os.path.splitext(path)[1].lower()
        if ext in self.extensions_map:
            return self.extensions_map[ext]
        return super().guess_type(path)

    def log_message(self, fmt, *args):
        sys.stderr.write("  %s - %s\n" % (self.address_string(), fmt % args))

    def send_head(self):
        """在标准实现的基础上补充 HTTP Range 支持（206 分片响应）。"""
        path = self.translate_path(self.path)
        if os.path.isdir(path):
            return super().send_head()

        try:
            f = open(path, "rb")
        except OSError:
            self.send_error(404, "File not found")
            return None

        size = os.fstat(f.fileno()).st_size
        ctype = self.guess_type(path)
        start, end, status = 0, size - 1, 200

        range_header = self.headers.get("Range")
        if range_header:
            m = re.match(r"^bytes=(\d*)-(\d*)$", range_header.strip())
            if m:
                first, last = m.group(1), m.group(2)
                if first == "" and last:
                    start = max(0, size - int(last))
                elif first:
                    start = int(first)
                    end = int(last) if last else size - 1
                if start >= size or start > end:
                    f.close()
                    self.send_response(416)
                    self.send_header("Content-Range", "bytes */%d" % size)
                    self.send_header("Content-Length", "0")
                    self.end_headers()
                    return None
                end = min(end, size - 1)
                status = 206

        self.send_response(status)
        self.send_header("Content-type", ctype)
        self.send_header("Accept-Ranges", "bytes")
        self.send_header("Content-Length", str(end - start + 1))
        if status == 206:
            self.send_header("Content-Range", "bytes %d-%d/%d" % (start, end, size))
        self.send_header("Cache-Control", "no-cache")
        self.end_headers()

        f.seek(start)
        return _RangeReader(f, end - start + 1)


class Server(socketserver.ThreadingTCPServer):
    allow_reuse_address = True
    daemon_threads = True


def free_port(preferred):
    for port in [preferred] + list(range(preferred + 1, preferred + 50)):
        with socket.socket(socket.AF_INET, socket.SOCK_STREAM) as s:
            try:
                s.bind(("127.0.0.1", port))
                return port
            except OSError:
                continue
    raise SystemExit("找不到可用端口")


def main():
    parser = argparse.ArgumentParser(description="KOF97 离线版本地服务器")
    parser.add_argument("--port", type=int, default=8765, help="监听端口（默认 8765）")
    parser.add_argument("--host", default="127.0.0.1", help="监听地址（默认 127.0.0.1）")
    parser.add_argument("--no-browser", action="store_true", help="不自动打开浏览器")
    args = parser.parse_args()

    port = free_port(args.port)
    url = "http://%s:%d/index.html" % (args.host, port)

    with Server((args.host, port), Handler) as httpd:
        print("=" * 62)
        print("  《拳皇'97》离线版已启动")
        print("  地址: %s" % url)
        print("  资源: %s" % ROOT)
        print("  提示: 关闭此窗口或按 Ctrl+C 即可停止服务")
        print("=" * 62, flush=True)

        if not args.no_browser:
            threading.Timer(0.8, lambda: webbrowser.open(url)).start()

        try:
            httpd.serve_forever()
        except KeyboardInterrupt:
            print("\n已停止。")


if __name__ == "__main__":
    main()
