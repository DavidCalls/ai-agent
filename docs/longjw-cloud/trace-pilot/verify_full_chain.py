"""Check the real HTTP, Dubbo, Kafka, Redis and PostgreSQL-backed Trace Engine chain."""
import argparse
import json
import os
import secrets
from urllib.error import HTTPError
from urllib.request import Request, urlopen

from pilot import request_json

PILOT = "http://127.0.0.1:8098"
INGEST = "http://127.0.0.1:18080"
QUERY = "http://127.0.0.1:18082"
ENGINE = "http://127.0.0.1:18083"
TENANT = "tenant_demo"
SERVICES = ("browser", "gateway", "booking-rpc", "kafka-producer", "kafka-consumer", "redis")


def submit(fault):
    trace_id, parent = secrets.token_hex(16), secrets.token_hex(8)
    headers = {"traceparent": f"00-{trace_id}-{parent}-01"}
    result = request_json(PILOT + "/run", {"fault": fault}, headers, timeout=25)
    assert result == {"trace_id": trace_id, "ok": not fault,
                      "error": "WRONGTYPE" if fault else None}, result
    assert request_json(PILOT + "/browser", {"duration_ms": 30}, headers)["ok"]
    return trace_id


def diagnose(trace_id):
    return request_json(ENGINE + "/v1/ai/diagnose",
                        {"tenant_id": TENANT, "query": f"这次为什么失败？ {trace_id}"})


def assert_failure(trace_id):
    report = diagnose(trace_id)
    rows = {hit["record"]["tags"]["service"]: hit for hit in report["search_results"]}
    assert set(rows) == set(SERVICES), rows
    records = [rows[service]["record"] for service in SERVICES]
    assert {record["mdc"]["trace_id"] for record in records} == {trace_id}
    assert len({record["mdc"]["span_id"] for record in records}) == len(SERVICES)
    for parent, child in zip(records, records[1:]):
        assert child["mdc"]["parent_span_id"] == parent["mdc"]["span_id"], child
    producer, consumer = (rows[service]["record"]["tags"] for service in ("kafka-producer", "kafka-consumer"))
    assert producer["topic"].startswith("longjw-trace-")
    assert all(producer[key] == consumer[key] for key in ("topic", "partition", "offset"))
    assert report["root_cause"]["service"] == "redis"
    assert report["root_cause"]["exception"] == "WRONGTYPE"
    evidence = rows["redis"]
    assert report["evidence_logs"][0]["log_id"] == evidence["log_id"]
    assert [step["service"] for step in report["propagation_chain"]] == list(SERVICES)
    return evidence


def assert_evidence(evidence):
    url = f"{QUERY}/v1/query/logs/{evidence['log_id']}/context"
    with urlopen(Request(url, headers={"X-Tenant-Id": TENANT}), timeout=5) as result:
        assert json.load(result) == evidence
    try:
        urlopen(Request(url, headers={"X-Tenant-Id": "other-test-tenant"}), timeout=5)
    except HTTPError as error:
        assert error.code == 404
    else:
        raise AssertionError("cross-tenant evidence was returned")


def assert_dedup(trace_id, evidence):
    record = evidence["record"]
    submitted = request_json(INGEST + "/v1/ingest/batch", {
        "access_key": os.environ.get("TRACE_CHAIN_INGEST_KEY", "tk_demo"),
        "collector_id": "longjw-full-chain",
        "batch_id": f"{trace_id}-{record['mdc']['span_id']}",
        "records": [record],
    })
    assert submitted["accepted"] == 1
    result = request_json(QUERY + "/v1/query/logs/search", {"tenant_id": TENANT, "trace_id": trace_id})
    assert result["total"] == 6
    assert [hit for hit in result["hits"] if hit["log_id"] == evidence["log_id"]] == [evidence]


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--trace-id", help="verify a previously captured trace without replaying a request")
    parser.add_argument("--evidence-id", help="require the same stored log identifier after restart")
    args = parser.parse_args()

    trace_id = args.trace_id or submit(True)
    evidence = assert_failure(trace_id)
    assert_evidence(evidence)
    if args.evidence_id:
        assert evidence["log_id"] == args.evidence_id
    if not args.trace_id:
        assert_dedup(trace_id, evidence)
        assert "root_cause" not in diagnose(submit(False))
        assert not diagnose(secrets.token_hex(16))["search_results"]
    print("PASS: six connected spans, real Kafka offsets, Redis WRONGTYPE and tenant-scoped evidence")
    print("Trace ID:", trace_id)
    print("Evidence ID:", evidence["log_id"])


if __name__ == "__main__":
    main()
