"""AliDNS writes for the short-lived ACME challenge. No DNS credential reaches the host."""

import base64
import hashlib
import hmac
import json
import os
import re
import secrets
import time
from urllib.parse import quote, urlencode
from urllib.request import Request, build_opener

from agent_model import NoRedirect
from payments import Error, require

TOKEN = r"[A-Za-z0-9_-]{43}"


def alidns(action, **fields):
    key = os.environ.get("KG_DNS_ALI_KEY")
    secret = os.environ.get("KG_DNS_ALI_SECRET")
    require(key and secret, "CERTIFICATE_DNS_NOT_CONFIGURED", 503)
    fields.update(
        Action=action,
        AccessKeyId=key,
        Version="2015-01-09",
        Format="JSON",
        Timestamp=time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
        SignatureNonce=secrets.token_hex(16),
        SignatureMethod="HMAC-SHA1",
        SignatureVersion="1.0",
    )
    payload = urlencode(sorted(fields.items()), quote_via=quote)
    checksum = hmac.new(
        (secret + "&").encode(),
        ("POST&%2F&" + quote(payload, safe="")).encode(),
        hashlib.sha1,
    ).digest()
    request = Request(
        "https://alidns.aliyuncs.com/",
        (payload + "&Signature=" + quote(base64.b64encode(checksum).decode(), safe="")).encode(),
        {"Content-Type": "application/x-www-form-urlencoded"},
    )
    try:
        with build_opener(NoRedirect).open(request, timeout=12) as reply:
            return json.loads(reply.read(256 * 1024))
    except (OSError, ValueError):
        raise Error("CERTIFICATE_DNS_REQUEST_FAILED", 502) from None


def zone():
    name = os.environ.get("KG_DNS_ALI_ZONE", "")
    require(re.fullmatch(r"[a-z0-9.-]+\.[a-z]{2,63}", name), "CERTIFICATE_DNS_NOT_CONFIGURED", 503)
    return name


def relative(domain):
    name = zone()
    require(domain.endswith("." + name), "DOMAIN_OUTSIDE_DNS_ZONE", 409)
    return domain[: -(len(name) + 1)]


def records(rr, kind):
    rows = alidns("DescribeSubDomainRecords", SubDomain=rr + "." + zone(), Type=kind)
    return (rows.get("DomainRecords") or {}).get("Record") or []


def challenge(panel, job, cert, account):
    """Publish the panel's manual DNS challenge, then let the panel issue the certificate."""
    rows = panel.challenge(cert["id"], account)
    entry = rows[0]
    require(not entry.get("err"), "INVALID_DNS_CHALLENGE", 502)
    token = entry.get("value", "")
    require(re.fullmatch(TOKEN, token), "INVALID_DNS_CHALLENGE", 502)
    name = entry.get("resolve", "").rstrip(".")
    require(name == "_acme-challenge." + job["domain"], "INVALID_DNS_CHALLENGE", 502)
    require(entry.get("domain", "").rstrip(".") == job["domain"], "INVALID_DNS_CHALLENGE", 502)
    rr = "_acme-challenge." + relative(job["domain"])
    require(not records(rr, "TXT"), "CERTIFICATE_DNS_RECORD_EXISTS", 409)
    added = alidns(
        "AddDomainRecord",
        DomainName=zone(),
        RR=rr,
        Type="TXT",
        Value=token,
        TTL="600",
    )
    record_id = str(added.get("RecordId") or "")
    require(record_id.isdigit(), "INVALID_DNS_RECORD_ID", 502)
    return record_id


def address(job, ip):
    """Point the disposable domain at the bound node for the duration of the acceptance."""
    rr = relative(job["domain"])
    existing = records(rr, "A")
    for row in existing:
        require(row.get("Value") == ip, "CERTIFICATE_DNS_RECORD_EXISTS", 409)
    if existing:
        return str(existing[0].get("RecordId")), False
    added = alidns("AddDomainRecord", DomainName=zone(), RR=rr, Type="A", Value=ip, TTL="600")
    record_id = str(added.get("RecordId") or "")
    require(record_id.isdigit(), "INVALID_DNS_RECORD_ID", 502)
    return record_id, True


def remove(record_id, rr, kind):
    if not record_id:
        return
    for row in records(rr, kind):
        if str(row.get("RecordId")) == str(record_id):
            alidns("DeleteDomainRecord", RecordId=str(record_id))


def cleanup_dns(job):
    remove(job.get("challenge_id"), "_acme-challenge." + relative(job["domain"]), "TXT")


def cleanup_address(job):
    if job.get("address_owned"):
        remove(job.get("address_id"), relative(job["domain"]), "A")
