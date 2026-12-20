"""Verify real local pilot requests and optionally export a two-trace fixture for Java tests."""
import argparse
import json
import secrets
from pathlib import Path
from urllib.error import HTTPError

from pilot import request_json


def run(port, output):
    base = f"http://127.0.0.1:{port}"

    def post(path, data, carrier=None, extra=None):
        headers = dict(extra or {})
        if carrier:
            headers["traceparent"] = carrier
        return request_json(base + path, data, headers)

    def submit(fault):
        trace, parent = secrets.token_hex(16), secrets.token_hex(8)
        carrier = f"00-{trace}-{parent}-01"
        result = post("/run", {"fault": fault}, carrier)
        assert result == {"trace_id": trace, "ok": not fault, "error": "WRONGTYPE" if fault else None}
        assert post("/browser", {"duration_ms": 18}, carrier)["ok"]
        return trace

    broken, healthy = submit(True), submit(False)
    report = post("/diagnose", {"question": "最近一笔预约为什么在 Redis 失败？"})
    assert report["trace_id"] == broken
    spans = report["timeline"]
    assert [row["service"] for row in spans] == ["browser", "gateway", "inventory", "redis"]
    assert all(row["trace_id"] == broken for row in spans)
    assert all(child["parent_span_id"] == parent["span_id"] for parent, child in zip(spans, spans[1:]))
    assert report["evidence_ids"] == [spans[-1]["span_id"]]
    assert not post("/diagnose", {"question": "Redis 超时"})["timeline"]
    assert post("/diagnose", {"question": "排查请求 " + healthy})["trace_id"] == healthy
    try:
        post("/diagnose", {"question": "Redis"}, extra={"Origin": "http://example.com"})
    except HTTPError as error:
        assert error.code == 403
    else:
        raise AssertionError("cross-origin request was accepted")

    batches = [post("/trace-engine-batch", {"trace_id": trace}) for trace in (broken, healthy)]
    assert all(batch["access_key"] == "tk_demo" and len(batch["records"]) == 4 for batch in batches)
    assert all(row["mdc"]["trace_id"] == broken for row in batches[0]["records"])
    if output:
        # The Java smoke test gets two traces and one legacy MDC sample in a real batch.
        browser = next(log for log in batches[0]["records"] if log["logger"] == "browser")
        browser["mdc"]["traceId"] = browser["mdc"].pop("trace_id")
        batches[0]["records"].extend(batches[1]["records"])
        output.write_text(json.dumps(batches[0], ensure_ascii=False), encoding="utf-8")

    print("PASS: HTTP/Redis failure, parentage, evidence, healthy-trace isolation and batch export")


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8097)
    parser.add_argument("--batch", type=Path)
    args = parser.parse_args()
    run(args.port, args.batch)
