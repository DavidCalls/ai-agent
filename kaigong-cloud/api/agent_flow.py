"""Authenticated, stateful protocol for MCP runners and the server-side model."""

import json
import os
import re
import secrets

from agent_model import select
from hosting_skill import action, classify
from panel_dns import address, challenge, cleanup_address, cleanup_dns
from panel_publish import upload
from panel_skill import Panel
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
    "python",
    "ingress",
    "runtime",
    "nodes",
}
DOMAIN = r"(?=.{3,253}$)(?:[a-z0-9](?:[a-z0-9-]{0,61}[a-z0-9])?\.)+[a-z]{2,63}"
PHASES = ("probe", "panel_upload", "panel_verify")


def fields(job):
    return {
        "job": job["id"],
        "provider": job["provider"],
        "region": job["region"],
        "instance": job["instance"],
        "revision": job["revision"],
    }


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
    require(
        domain == test_domain or domain in registered,
        "DOMAIN_NOT_REGISTERED",
    )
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
    # The first step is fixed: the model only decides once the node facts exist.
    try:
        runtime_port = Panel().runtime()[1]
    except Error:
        runtime_port = 0
    with db:
        db.execute(
            """INSERT INTO agent_runs VALUES(?,?,?,?,?,?,?)""",
            (jid, uid, session, now() + 600, 0, "probe", json.dumps(job)),
        )
    return {**fields(job), "action": action("probe", job, runtime_port)}


def cleanup(job):
    """Remove everything this run created on the node, in the panel and in DNS."""
    problems = []
    try:
        cleanup_dns(job)
    except Error as err:
        problems.append(err.code)
    try:
        Panel().remove_site(job)
    except Error as err:
        problems.append(err.code)
    try:
        if job.get("cert_id"):
            Panel().remove_certificate(job["cert_id"])
    except Error as err:
        problems.append(err.code)
    try:
        cleanup_address(job)
    except Error as err:
        problems.append(err.code)
    return problems


def failed(facts, ok_key):
    """A runner may explain why it could not finish its step."""
    require(
        facts == {ok_key: True}
        or (
            facts.get("failed") is True
            and set(facts) <= {"failed", "reason"}
            and isinstance(facts.get("reason", ""), str)
        ),
        "INVALID_RESULT",
    )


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
    require(type(facts) is dict, "INVALID_RESULT")
    next_phase = "stop"
    if phase == "probe":
        require(set(facts) == FACTS, "INVALID_RESULT")
        require(
            all(type(facts[k]) is int and facts[k] in (0, 1) for k in FACTS - {"nodes"})
            and type(facts["nodes"]) is int
            and -1 <= facts["nodes"] <= 10000,
            "INVALID_RESULT",
        )
        options = ["stop"]
        evidence = {**facts, "topology": classify(facts)}
        panel = None
        try:
            panel = Panel()
            evidence["panel"] = panel.inventory()
            _, _, https_port = panel.runtime()
            ready = facts["agent"] and facts["docker"] and facts["runtime"]
            free = not facts["ingress"] or https_port == 443
            if ready and free:
                options.insert(0, "publish_panel")
        except Error as err:
            job["panel_error"] = err.code
        job["evidence"] = evidence
        next_phase = select(job["provider"], job["intent"], [evidence], options, False)
        if next_phase == "publish_panel":
            site, root, https_port = panel.create(job)
            job["site_id"] = site["id"]
            job["site_path"] = root
            job["https_port"] = https_port
            try:
                job["address_id"], job["address_owned"] = address(
                    job, os.environ["KG_AGENT_PUBLIC_IP"]
                )
            except Error:
                cleanup(job)
                raise
            next_phase = "panel_upload"
    elif phase == "panel_upload":
        failed(facts, "uploaded")
        if facts.get("uploaded"):
            panel = Panel()
            try:
                cert, account = panel.certificate(job, job["site_id"])
                job["cert_id"] = cert["id"]
                job["challenge_id"] = challenge(panel, job, cert, account)
                panel.obtain(cert["id"])
                panel.enable_tls(job["site_id"], cert["id"], job["https_port"])
                next_phase = "panel_verify"
            except Error as err:
                job["failure"] = err.code
                next_phase = "failed"
        else:
            job["failure"] = facts.get("reason")
            next_phase = "failed"
    elif phase == "panel_verify":
        failed(facts, "verified")
        job["public_verified"] = bool(facts.get("verified"))
        job["failure"] = facts.get("reason")
        next_phase = (
            "published"
            if job["public_verified"] and not job["test"]
            else ("verified" if job["public_verified"] else "failed")
        )
    job["revision"] += 1
    with db:
        update = db.execute(
            """UPDATE agent_runs SET revision=?, phase=?, context=? WHERE id=? AND revision=?""",
            (job["revision"], next_phase, json.dumps(job), jid, row["revision"]),
        )
        require(update.rowcount == 1, "STALE_ACTION", 409)
    if next_phase == "panel_upload":
        return {**fields(job), "action": {"kind": "remote", "script": upload(job), "artifact": True}}
    if next_phase == "panel_verify":
        return {
            **fields(job),
            "action": {"kind": "verify_https", "domain": job["domain"]},
        }
    if next_phase in ("verified", "failed"):
        problems = cleanup(job)
        if next_phase == "verified" and not problems:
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
    if next_phase == "published":
        return {
            "job": jid,
            "state": "PUBLISHED",
            "url": "https://" + job["domain"],
            "message": "站点已发布并启用 HTTPS。",
        }
    return {
        "job": jid,
        "state": "STOPPED",
        "message": "部署验收未完成，请核对目标环境。",
    }
