"""Private 1Panel adapter for one bound node. The panel never reaches the user."""

import hashlib
import hmac
import json
import os
import re
import time
from urllib.error import URLError
from urllib.request import Request, build_opener

from agent_model import NoRedirect
from payments import Error, require

SITE_PATH = r"/opt/1panel/[a-z0-9-]+/sites/{domain}"


class Panel:
    def __init__(self):
        self.base = os.environ.get("KG_PANEL_URL", "")
        self.key = os.environ.get("KG_PANEL_KEY", "")
        require(
            self.base == "https://ops-aliyun.mrtecn.com" and self.key,
            "MANAGED_SITE_NOT_CONFIGURED",
            503,
        )

    def call(self, path, body=None, timeout=20):
        timestamp = str(int(time.time()))
        signature = hmac.new(
            self.key.encode(), ("1panel:" + timestamp).encode(), hashlib.sha256
        ).hexdigest()
        headers = {
            "1Panel-Timestamp": timestamp,
            "1Panel-Token": signature,
            "Accept": "application/json",
        }
        if body is not None:
            headers["Content-Type"] = "application/json"
        req = Request(
            self.base + "/api/v2" + path,
            headers=headers,
            data=None if body is None else json.dumps(body).encode(),
        )
        try:
            with build_opener(NoRedirect).open(req, timeout=timeout) as response:
                reply = json.loads(response.read(1024 * 1024))
        except (OSError, ValueError, URLError):
            raise Error("MANAGED_OPERATION_FAILED", 502) from None
        require(reply.get("code") == 200, "MANAGED_OPERATION_FAILED", 502)
        return reply.get("data")

    def inventory(self):
        """Registered nodes plus the bound node form the selectable set."""
        rows = self.call("/core/nodes/list", {})
        if isinstance(rows, dict):
            rows = rows.get("items")
        require(rows is None or isinstance(rows, list), "MANAGED_INVENTORY_FAILED", 502)
        nodes = [{"id": "local", "type": "bound_ecs", "status": "ready"}]
        for row in rows or []:
            nodes.append(
                {
                    "id": str(row.get("id")),
                    "type": "remote",
                    "status": str(row.get("status") or "unknown"),
                }
            )
        return {
            "registered_remote_nodes": len(nodes) - 1,
            "selectable_nodes": nodes,
        }

    def runtime(self):
        """The site's web runtime. The panel owns it, so its ports are the site's ports."""
        installed = self.call("/apps/installed/list") or []
        entry = next((row for row in installed if row.get("key") == "openresty"), None)
        require(entry and entry.get("id"), "SITE_RUNTIME_MISSING", 503)
        records = self.call(
            "/apps/installed/search",
            {"page": 1, "pageSize": 50, "name": entry.get("name") or ""},
        )
        record = next(
            (
                row
                for row in (records.get("items") or [])
                if row.get("id") == entry["id"] and row.get("status") in ("Normal", "Running")
            ),
            None,
        )
        require(record, "SITE_RUNTIME_NOT_READY", 503)
        http_port = int(record.get("httpPort") or 0)
        https_port = int(record.get("httpsPort") or 0)
        require(0 < http_port < 65536 and 0 < https_port < 65536, "SITE_RUNTIME_INVALID", 503)
        return entry["id"], http_port, https_port

    def group(self):
        groups = self.call("/core/groups/search", {"page": 1, "pageSize": 20, "type": "website"})
        row = next((item for item in (groups or []) if item.get("isDefault")), None)
        require(row and row.get("id"), "SITE_GROUP_MISSING", 503)
        return row["id"]

    def sites(self, domain):
        records = self.call(
            "/websites/search",
            {
                "page": 1,
                "pageSize": 20,
                "name": domain,
                "orderBy": "createdAt",
                "order": "descending",
            },
        )
        sites = [row for row in (records.get("items") or []) if row.get("primaryDomain") == domain]
        require(len(sites) <= 1, "SITE_CONFLICT", 409)
        return sites

    def owner(self, job):
        return "kaigong-test-" + job["id"]

    def create(self, job):
        domain = job["domain"]
        require(not self.sites(domain), "SITE_CONFLICT", 409)
        runtime, http_port, https_port = self.runtime()
        self.call(
            "/websites",
            {
                "type": "static",
                "alias": domain,
                "remark": self.owner(job),
                "websiteGroupId": self.group(),
                "ipv6": False,
                "enableSSL": False,
                "createDb": False,
                "runtimeId": runtime,
                "appType": "installed",
                "domains": [{"domain": domain, "port": http_port, "ssl": False}],
                "port": http_port,
            },
            timeout=90,
        )
        rows = self.sites(domain)
        require(len(rows) == 1 and rows[0].get("remark") == self.owner(job), "SITE_NOT_CONFIRMED", 502)
        site = rows[0]
        root = site.get("sitePath", "")
        require(
            re.fullmatch(SITE_PATH.format(domain=re.escape(domain)), root),
            "INVALID_SITE_PATH",
            502,
        )
        return site, root + "/index", https_port

    def certificate(self, job, site_id):
        accounts = self.call("/websites/acme/search", {"page": 1, "pageSize": 50})
        account = next(
            (row["id"] for row in (accounts.get("items") or []) if row.get("type") == "letsencrypt"),
            0,
        )
        require(account, "FREE_CERTIFICATE_ACCOUNT_REQUIRED", 503)
        cert = self.call(
            "/websites/ssl",
            {
                "primaryDomain": job["domain"],
                "provider": "dnsManual",
                "acmeAccountId": account,
                "keyType": "EC256",
                "autoRenew": False,
                "apply": False,
                "id": site_id,
                "description": self.owner(job),
                "disableCNAME": True,
                "nameserver1": os.environ.get("KG_DNS_NAMESERVER1", "223.5.5.5"),
                "nameserver2": os.environ.get("KG_DNS_NAMESERVER2", "223.6.6.6"),
            },
            timeout=60,
        )
        require(isinstance(cert, dict) and cert.get("id"), "CERTIFICATE_NOT_CREATED", 502)
        return cert, account

    def challenge(self, cert_id, account):
        rows = self.call(
            "/websites/ssl/resolve",
            {"websiteSSLId": cert_id, "acmeAccountId": account},
            timeout=60,
        )
        require(isinstance(rows, list) and rows, "INVALID_DNS_CHALLENGE", 502)
        return rows

    def issued(self, cert_id, timeout=240):
        """The panel applies in the background, so wait for the record to settle."""
        deadline = time.monotonic() + timeout
        while time.monotonic() < deadline:
            cert = self.call(f"/websites/ssl/{cert_id}") or {}
            if cert.get("status") == "ready" and cert.get("pem"):
                return cert
            if cert.get("status") in ("applyError", "error"):
                raise Error("CERTIFICATE_NOT_ISSUED", 502)
            time.sleep(5)
        raise Error("CERTIFICATE_TIMEOUT", 502)

    def obtain(self, cert_id):
        self.call("/websites/ssl/obtain", {"ID": cert_id}, timeout=60)
        return self.issued(cert_id)

    def enable_tls(self, site_id, cert_id, https_port):
        self.call(
            f"/websites/{site_id}/https",
            {
                "websiteId": site_id,
                "enable": True,
                "websiteSSLId": cert_id,
                "type": "existed",
                "httpConfig": "HTTPAlso",
                "SSLProtocol": ["TLSv1.2", "TLSv1.3"],
                "hsts": False,
                "http3": False,
                "httpsPorts": [https_port],
            },
            timeout=60,
        )

    def remove_site(self, job):
        rows = self.sites(job["domain"])
        if rows:
            require(rows[0].get("remark") == self.owner(job), "SITE_OWNERSHIP_MISMATCH", 409)
            self.call(
                "/websites/del",
                {
                    "id": rows[0]["id"],
                    "deleteApp": False,
                    "deleteBackup": False,
                    "deleteDB": False,
                    "forceDelete": False,
                },
                timeout=90,
            )
        require(not self.sites(job["domain"]), "MANAGED_CLEANUP_FAILED", 502)

    def remove_certificate(self, cert_id):
        self.call("/websites/ssl/del", {"ids": [cert_id]}, timeout=60)
