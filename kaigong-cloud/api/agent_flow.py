"""Authenticated, stateful protocol for MCP runners and the server-side model."""

import json
import os
import re
import secrets

from agent_model import select
from hosting_skill import classify
from node_env import MAX_PREPARE, install_script, missing
from panel_dns import address, cleanup_address, cleanup_dns
from panel_ops import cleanup as panel_cleanup
from panel_ops import create_site, inventory, issue_cert, obtain_cert, prepare
from panel_publish import upload
from payments import Error, now, require

TARGET = {
    "aliyun": r"i-[a-z0-9]{4,40}",
    "tencent": r"ins-[a-z0-9]{4,40}",
}
INPUT = {"request", "provider", "region", "instance", "domain"}
FACTS = {
    "installed",
    "core",
    "agent",
    "docker",
    "runtime",
    "nodes",
    "http_port",
    "https_port",
    "runtime_id",
    "group_id",
    "acme_account",
    "node_ids",
    "os",
    "os_version",
    "python",
    "manager",
    "missing_tools",
}
FLAGS = {"installed", "core", "agent", "docker", "runtime"}
IDS = {"runtime_id", "group_id", "acme_account"}
SITE_PATH = r"/opt/1panel/[a-z0-9-]+/sites/{domain}"
DOMAIN = r"(?=.{3,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}"
PHASES = (
    "probe",
    "ensure",
    "prepare",
    "create_site",
    "upload",
    "issue_cert",
    "obtain_cert",
    "verify",
    "cleanup",
)
NAMESERVERS = ("223.5.5.5", "223.6.6.6")


def fields(job):
    return {
        "job": job["id"],
        "provider": job["provider"],
        "region": job["region"],
        "instance": job["instance"],
        "revision": job["revision"],
    }


def positive(value):
    return type(value) is int and value > 0


def start(db, uid, session, user_name, body):
    require(set(body) == INPUT, "INVALID_REQUEST")
    intent, provider, region, instance, domain = (
        body[key] for key in ("request", "provider", "region", "instance", "domain")
    )
    require(isinstance(intent, str) and 1 <= len(intent) <= 300, "INVALID_REQUEST")
    require(
        provider in TARGET
        and re.fullmatch(TARGET[provider], instance)
        and re.fullmatch(r"[a-z]{2}-[a-z0-9-]{2,35}", region),
        "INVALID_TARGET",
    )
    require(re.fullmatch(DOMAIN, domain), "INVALID_DOMAIN")
    # The private acceptance route is armed for one instance and one authenticated account.
    config = os.getenv("KG_AGENT_PREVIEW_TARGET", "")
    account = os.getenv("KG_AGENT_PREVIEW_ACCOUNT", "")
    require(
        account
        and user_name == account
        and config == "/".join((provider, region, instance)),
        "TARGET_NOT_ENABLED",
        403,
    )
    test_domain = os.getenv("KG_AGENT_PUBLIC_DOMAIN", "")
    if test_domain:
        require(
            domain == test_domain
            and re.fullmatch(r"\d{1,3}(\.\d{1,3}){3}", os.getenv("KG_AGENT_PUBLIC_IP", "")),
            "INVALID_PUBLIC_TEST_DOMAIN",
        )
    registered = {
        row[0] for row in db.execute("SELECT DISTINCT domain FROM jobs WHERE user=?", (uid,))
    }
    require(domain == test_domain or domain in registered, "DOMAIN_NOT_REGISTERED")
    jid = secrets.token_hex(16)
    job = {
        "id": jid,
        "provider": provider,
        "region": region,
        "instance": instance,
        "domain": domain,
        "intent": intent,
        "revision": 0,
        "test": bool(test_domain),
    }
    with db:
        db.execute(
            """INSERT INTO agent_runs VALUES(?,?,?,?,?,?,?)""",
            (jid, uid, session, now() + 1800, 0, "probe", json.dumps(job)),
        )
    return {**fields(job), "action": {"kind": "remote", "script": inventory(job), "timeout": 180}}


def advance(phase, job, facts):
    """Move the run one step. The client reports what the machine returned."""
    if phase == "probe":
        require(set(facts) == FACTS, "INVALID_RESULT")
        require(
            all(type(facts[k]) is int and facts[k] in (0, 1) for k in FLAGS)
            and type(facts["nodes"]) is int
            and -1 <= facts["nodes"] <= 10000
            and all(
                type(facts[k]) is int and 0 <= facts[k] <= 65535
                for k in ("http_port", "https_port")
            )
            and all(type(facts[k]) is int and facts[k] >= 0 for k in IDS)
            and type(facts["node_ids"]) is list
            and len(facts["node_ids"]) <= 20
            and all(isinstance(item, str) and len(item) <= 64 for item in facts["node_ids"])
            and isinstance(facts.get("os"), str)
            and len(facts.get("os") or "") <= 40
            and isinstance(facts.get("python"), str)
            and len(facts.get("python") or "") <= 20
            and isinstance(facts.get("manager"), str)
            and len(facts.get("manager") or "") <= 8
            and type(facts["missing_tools"]) is list
            and len(facts["missing_tools"]) <= 20
            and all(isinstance(item, str) and len(item) <= 40 for item in facts["missing_tools"]),
            "INVALID_RESULT",
        )
        gaps = missing(facts)
        job["gaps"] = gaps
        job["node"] = {
            "os": facts["os"],
            "os_version": facts["os_version"],
            "python": facts["python"],
            "manager": facts["manager"],
        }
        if "OS_UNSUPPORTED" in gaps:
            job["failure"] = "OS_UNSUPPORTED"
            return "stop"
        if gaps and job.get("attempts", 0) < MAX_PREPARE:
            job["attempts"] = job.get("attempts", 0) + 1
            return "ensure"
        if gaps:
            job["failure"] = "NODE_ENV_INCOMPLETE"
            return "stop"
        evidence = {
            **facts,
            "topology": classify(facts),
            "nodes": {
                "registered": facts["nodes"],
                "selectable": (
                    [{"id": "local", "type": "bound_ecs", "status": "ready"}]
                    if facts["runtime"]
                    else []
                )
                + [{"id": item, "type": "remote", "status": "unknown"} for item in facts["node_ids"]],
            },
        }
        job["evidence"] = evidence
        options = ["stop"]
        if facts["agent"] and facts["docker"] and facts["runtime"]:
            options.insert(0, "publish_panel")
        picked = select(job["provider"], job["intent"], [evidence], options, False)
        return "prepare" if picked == "publish_panel" else "stop"
    if phase == "ensure":
        require(type(facts.get("installed")) is list, "INVALID_RESULT")
        job["installed"] = facts["installed"][:40]
        return "probe"
    if phase == "prepare":
        require(facts.get("prepared") is True, "INVALID_RESULT")
        require(
            positive(facts.get("runtime_id"))
            and positive(facts.get("group_id"))
            and positive(facts.get("acme_account"))
            and positive(facts.get("http_port"))
            and positive(facts.get("https_port")),
            "INVALID_RESULT",
        )
        for key in ("runtime_id", "group_id", "acme_account", "http_port", "https_port"):
            job[key] = facts[key]
        if job["test"]:
            job["address_id"], job["address_owned"] = address(
                job, os.environ["KG_AGENT_PUBLIC_IP"]
            )
        return "create_site"
    if phase == "create_site":
        require(facts.get("code") == 200, "INVALID_RESULT")
        site = facts.get("site") or {}
        require(positive(site.get("id")), "INVALID_RESULT")
        path = site.get("path") or ""
        require(
            re.fullmatch(SITE_PATH.format(domain=re.escape(job["domain"])), path),
            "INVALID_SITE_PATH",
        )
        job["site_id"] = site["id"]
        job["site_path"] = path + "/index"
        return "upload"
    if phase == "upload":
        require(facts == {"uploaded": True}, "INVALID_RESULT")
        return "issue_cert"
    if phase == "issue_cert":
        require(facts.get("code") == 200, "INVALID_RESULT")
        cert = facts.get("cert") or {}
        row = facts.get("challenge") or {}
        require(positive(cert.get("id")), "INVALID_RESULT")
        require(
            row.get("name") == "_acme-challenge." + job["domain"]
            and row.get("domain") == job["domain"]
            and re.fullmatch(r"[A-Za-z0-9_-]{43}", row.get("value") or ""),
            "INVALID_DNS_CHALLENGE",
        )
        job["cert_id"] = cert["id"]
        job["challenge_id"] = write_challenge(job, row)
        return "obtain_cert"
    if phase == "obtain_cert":
        require(facts.get("status") == "ready" and facts.get("enabled") is True, "INVALID_RESULT")
        return "verify"
    if phase == "verify":
        require(facts == {"verified": True}, "INVALID_RESULT")
        job["public_verified"] = True
        return "cleanup"
    if phase == "cleanup":
        require(facts.get("removed") is True, "INVALID_RESULT")
        return "cleanup_done"
    raise Error("JOB_ALREADY_FINISHED", 409)


def report(db, uid, session, jid, body):
    require(set(body) == {"revision", "result"}, "INVALID_RESULT")
    row = db.execute(
        "SELECT * FROM agent_runs WHERE id=? AND user=? AND session=?",
        (jid, uid, session),
    ).fetchone()
    require(row and row["expiry"] > now(), "JOB_NOT_FOUND", 404)
    require(row["revision"] == body["revision"], "STALE_ACTION", 409)
    phase = row["phase"]
    require(phase in PHASES, "JOB_ALREADY_FINISHED", 409)
    job = json.loads(row["context"])
    facts = body["result"]
    job["last"] = facts
    require(type(facts) is dict, "INVALID_RESULT")
    try:
        next_phase = advance(phase, job, facts)
    except Error as err:
        job["failure"] = err.code
        next_phase = "cleanup" if job.get("site_id") or job.get("cert_id") else "stop"
        if not job.get("site_id") and job.get("diagnose", 0) < 1:
            # Let the model read the runbook and pick a remediation before giving up.
            try:
                picked = select(
                    job["provider"],
                    job["intent"],
                    [{"failure": err.code, "node": job.get("node", {}), "gaps": job.get("gaps", [])}],
                    ["retry", "stop"],
                    False,
                )
            except Error:
                picked = "stop"
            if picked == "retry":
                job["diagnose"] = job.get("diagnose", 0) + 1
                next_phase = "probe"
    job["revision"] += 1
    with db:
        update = db.execute(
            """UPDATE agent_runs SET revision=?, phase=?, context=? WHERE id=? AND revision=?""",
            (job["revision"], next_phase, json.dumps(job), jid, row["revision"]),
        )
        require(update.rowcount == 1, "STALE_ACTION", 409)
    if next_phase == "prepare":
        return {**fields(job), "action": {"kind": "remote", "script": prepare(job), "timeout": 900}}
    if next_phase == "ensure":
        script = install_script(job, job.get("node", {}))
        return {**fields(job), "action": {"kind": "remote", "script": script, "timeout": 1800}}
    if next_phase == "create_site":
        script = create_site(
            job, job["http_port"], job["runtime_id"], job["group_id"], job["test"]
        )
        return {**fields(job), "action": {"kind": "remote", "script": script, "timeout": 300}}
    if next_phase == "upload":
        return {
            **fields(job),
            "action": {"kind": "remote", "script": upload(job), "artifact": True, "timeout": 300},
        }
    if next_phase == "issue_cert":
        script = issue_cert(job, job["site_id"], job["acme_account"], NAMESERVERS)
        return {**fields(job), "action": {"kind": "remote", "script": script, "timeout": 300}}
    if next_phase == "obtain_cert":
        script = obtain_cert(job, job["cert_id"], job["site_id"], job["https_port"])
        return {**fields(job), "action": {"kind": "remote", "script": script, "timeout": 600}}
    if next_phase == "verify":
        return {**fields(job), "action": {"kind": "verify_https", "domain": job["domain"]}}
    if next_phase == "cleanup":
        script = panel_cleanup(job, job.get("site_id"), job.get("cert_id"))
        return {**fields(job), "action": {"kind": "remote", "script": script, "timeout": 300}}
    if next_phase == "cleanup_done":
        problems = []
        try:
            cleanup_dns(job)
        except Error as err:
            problems.append(err.code)
        try:
            cleanup_address(job)
        except Error as err:
            problems.append(err.code)
        if job.get("public_verified") and not problems:
            return {
                "job": jid,
                "state": "PUBLIC_VERIFIED",
                "url": "https://" + job["domain"],
                "message": "公网 HTTPS 和资源校验通过，本次产生的临时资源已清理。",
            }
        return {
            "job": jid,
            "state": "CLEANUP_REQUIRED" if problems else "STOPPED",
            "message": "部署未完成，已清理本次产生的临时资源。",
            "problems": problems,
            "failure": job.get("failure"),
        }
    return {
        "job": jid,
        "state": "STOPPED",
        "message": "部署验收未完成，请核对目标环境。",
        "failure": job.get("failure"),
    }


def write_challenge(job, challenge_row):
    """Publish the panel's DNS challenge. The credential never reaches the node."""
    from panel_dns import alidns, relative, zone

    name = challenge_row["name"]
    rr = name[: -len("." + zone())]
    require(rr == "_acme-challenge." + relative(job["domain"]), "INVALID_DNS_CHALLENGE")
    added = alidns(
        "AddDomainRecord",
        DomainName=zone(),
        RR=rr,
        Type="TXT",
        Value=challenge_row["value"],
        TTL="600",
    )
    record_id = str(added.get("RecordId") or "")
    require(record_id.isdigit(), "INVALID_DNS_RECORD_ID", 502)
    return record_id
