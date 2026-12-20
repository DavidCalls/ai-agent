"""Launch the loopback full-chain test. Requires a broker and the two prebuilt Java projects."""
import argparse
import os
import secrets
import subprocess
import sys
import tempfile
import time
from pathlib import Path

ROOT = Path(__file__).resolve().parent


def wait_for(child, name, log, marker, timeout=50):
    deadline = time.monotonic() + timeout
    while time.monotonic() < deadline:
        text = log.read_text(encoding="utf-8", errors="replace")
        if marker.lower() in text.lower() and child.poll() is None:
            return
        if child.poll() is not None:
            break
        time.sleep(0.15)
    raise RuntimeError(f"{name} 未就绪，退出码 {child.poll()}，日志 {log}")


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--engine-platform", type=Path, required=True)
    parser.add_argument("--java", default="java")
    parser.add_argument("--broker-port", type=int, default=19092)
    parser.add_argument("--class-path", help="可选，覆盖链路模块的 Maven runtime classpath")
    args = parser.parse_args()

    engine = args.engine_platform.resolve()
    query = engine / "trace-query/target/trace-query-0.1.0-SNAPSHOT-exec.jar"
    ai = engine / "trace-ai/target/trace-ai-0.1.0-SNAPSHOT.jar"
    classpath = args.class_path or f"{ROOT}/full-chain/target/classes:{ROOT}/full-chain/target/dependency/*"
    ingest = engine / "trace-ingest-gateway/target/trace-ingest-gateway-0.1.0-SNAPSHOT.jar"
    if not all(service.is_file() for service in (query, ai, ingest)):
        parser.error("先构建 Trace Engine 的 trace-ingest-gateway、trace-query 和 trace-ai")
    for key in ("TRACE_STORAGE_POSTGRES_URL", "TRACE_STORAGE_POSTGRES_USERNAME",
                "TRACE_STORAGE_POSTGRES_PASSWORD", "TRACE_CHAIN_INGEST_KEY"):
        if not os.environ.get(key):
            parser.error(f"缺少 {key}")

    run = Path(tempfile.mkdtemp(prefix="ljw-chain-", dir="/tmp"))
    children = []
    env = {**os.environ, "TRACE_CHAIN_TOKEN": secrets.token_hex(24),
           "TRACE_CHAIN_TOPIC": "longjw-trace-" + secrets.token_hex(6),
           "TRACE_CHAIN_KAFKA_PORT": str(args.broker_port),
           "TRACE_CHAIN_REDIS_SOCKET": str(run / "cache.sock"),
           "TRACE_STORAGE_POSTGRES_ENABLED": "true"}
    print(f"运行目录 {run}", flush=True)

    def start(name, cmd, ready_marker=None):
        log = run / (name + ".log")
        with log.open("wb") as output:
            child = subprocess.Popen(cmd, env=env, stdout=output, stderr=subprocess.STDOUT)
        children.append((name, child))
        if ready_marker:
            wait_for(child, name, log, ready_marker)
        return child

    try:
        socket = env["TRACE_CHAIN_REDIS_SOCKET"]
        start("redis", ["redis-server", "--port", "0", "--save", "", "--appendonly", "no",
                        "--unixsocket", socket, "--unixsocketperm", "700"], "ready to accept connections")
        subprocess.run(["redis-cli", "-s", socket, "-e", "HSET", "pilot:inventory", "sku", "5"],
                       stdout=subprocess.DEVNULL, check=True)
        subprocess.run(["redis-cli", "-s", socket, "-e", "SET", "pilot:wrong-type", "invalid type"],
                       stdout=subprocess.DEVNULL, check=True)
        start("trace-ingest", [args.java, "-jar", str(ingest), "--server.address=127.0.0.1",
                               "--server.port=18080"], "Started GatewayApplication")
        start("trace-query", [args.java, "-jar", str(query), "--server.address=127.0.0.1",
                              "--server.port=18082"], "Tomcat started")
        start("pilot", [sys.executable, "-B", str(ROOT / "pilot.py"), "--port", "8098",
                        "--gateway-port", "18097", "--trace-engine-port", "18083", "--trace-ingest-port", "18080"],
              "http://127.0.0.1:8098")
        start("trace-ai", [args.java, "-jar", str(ai), "--server.address=127.0.0.1", "--server.port=18083",
                           "--trace.ai.query-base-url=http://127.0.0.1:18082",
                           "--trace.ai.observed-evidence=true"], "Tomcat started")
        java = [args.java, "-cp", classpath, "com.mrtecn.trace.pilot.ChainApp"]
        start("consumer", java + ["consumer"], "TRACE_READY consumer")
        start("provider", java + ["provider"], "TRACE_READY provider")
        start("gateway", java + ["gateway"], "TRACE_READY gateway")
        print(f"完整链路可用：http://127.0.0.1:8098/  存储 PostgreSQL  Kafka Topic {env['TRACE_CHAIN_TOPIC']}", flush=True)
        while all(child.poll() is None for _, child in children):
            time.sleep(0.5)
        stopped = [name for name, child in children if child.poll() is not None]
        raise RuntimeError(f"意外退出：{', '.join(stopped)}；运行日志 {run}")
    except KeyboardInterrupt:
        pass
    finally:
        for _, child in reversed(children):
            if child.poll() is None:
                child.terminate()
        for _, child in reversed(children):
            try:
                child.wait(timeout=4)
            except subprocess.TimeoutExpired:
                child.kill()
                child.wait()


if __name__ == "__main__":
    main()
