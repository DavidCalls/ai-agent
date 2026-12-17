"""Local artifact and cloud transport. Workflow remains in the commercial API."""

import http.client
import json
import os
import re
import socket
import ssl
import subprocess
import sys
import time

from cloud import ECS, archive, b64
from core import Fault, api, bundle, ensure, project_for_directory

MAX_BODY = 16 * 1024 * 1024


class Tencent:
    def __init__(self, region, instance):
        self.region = region
        self.instance = instance

    def query(self, action, **fields):
        args = ["tccli", "tat", action, "--region", self.region, "--output", "json"]
        for key, value in fields.items():
            args.extend(
                ["--" + key, value if isinstance(value, str) else json.dumps(value)]
            )
        try:
            proc = subprocess.run(args, check=True, capture_output=True, timeout=25)
            return json.loads(proc.stdout)
        except (OSError, ValueError, subprocess.SubprocessError):
            raise Fault("CLOUD_TRANSPORT_ERROR") from None

    def execute(self, script):
        command = b64(("#!/bin/bash\nset -euo pipefail\numask 077\n" + script).encode())
        response = self.query(
            "RunCommand",
            CommandName="kaigong-preview",
            CommandType="SHELL",
            Content=command,
            InstanceIds=[self.instance],
            SaveCommand=False,
            Timeout=90,
        )
        invoke = response["InvocationId"]
        deadline = time.monotonic() + 120
        while time.monotonic() < deadline:
            time.sleep(2)
            query = self.query(
                "DescribeInvocationTasks",
                Filters=[{"Name": "invocation-id", "Values": [invoke]}],
            )
            tasks = query["InvocationTaskSet"]
            if not tasks:
                continue
            ensure(
                len(tasks) == 1
                and tasks[0]["InstanceId"] == self.instance
                and tasks[0]["InvocationId"] == invoke,
                "CLOUD_RESULT_MISMATCH",
            )
            result = tasks[0]
            if result["TaskStatus"] in (
                "PENDING",
                "DELIVERING",
                "DELIVERY_DELAYED",
                "RUNNING",
            ):
                continue
            ensure(result["TaskStatus"] == "SUCCESS", "HOST_TASK_FAILED")
            import base64

            return base64.b64decode(result["TaskResult"]["Output"]).decode().strip()
        raise Fault("HOST_TASK_TIMEOUT")


def fetch(host, ip, path):
    """Read the public site from the node's own address, keeping the domain for TLS."""
    context = ssl.create_default_context()
    with socket.create_connection((ip, 443), timeout=25) as sock:
        with context.wrap_socket(sock, server_hostname=host) as tls:
            connection = http.client.HTTPConnection(host, 443, timeout=25)
            connection.sock = tls
            connection.request("GET", path, headers={"Host": host, "User-Agent": "kaigong-cloud"})
            response = connection.getresponse()
            body = response.read(MAX_BODY + 1)
            status = response.status
    ensure(len(body) <= MAX_BODY, "RESPONSE_TOO_LARGE")
    ensure(status == 200, "PUBLIC_STATUS_" + str(status))
    return body


def verify_public(domain, files, ip):
    deadline = time.monotonic() + 85
    reason = "PUBLIC_TIMEOUT"
    while time.monotonic() < deadline:
        try:
            for path, data in files.items():
                relative = "/" if path == "index.html" else "/" + path
                ensure(fetch(domain, ip, relative) == data, "PUBLIC_CONTENT_MISMATCH")
            return {"verified": True}
        except (Fault, OSError) as err:
            reason = str(err)[:64]
            time.sleep(3)
    return {"failed": True, "reason": reason}


def run(args):
    ensure(
        set(args) <= {"request", "provider", "region", "instance", "directory"}
        and {"request", "directory"} <= set(args),
        "INVALID_ARGUMENTS",
    )
    ensure(all(type(value) is str for value in args.values()), "INVALID_ARGUMENTS")
    project = project_for_directory(args["directory"])
    ensure(project, "REGISTER_PROJECT_FIRST")
    domain = project["domain"]
    provider = args.get("provider") or project["cloud"]
    region = args.get("region") or project["region"]
    instance = args.get("instance") or project.get("instance", "")
    patterns = {"aliyun": r"i-[a-z0-9]{4,40}", "tencent": r"ins-[a-z0-9]{4,40}"}
    ensure(
        provider in patterns
        and re.fullmatch(patterns[provider], instance)
        and re.fullmatch(r"[a-z]{2}-[a-z0-9-]{2,35}", region),
        "INVALID_TARGET",
    )
    files = bundle(project)
    payload = archive(files, list(files))
    ensure(len(payload) <= 8000, "PREVIEW_MAX_8KB")
    cloud = None
    if provider == "aliyun":
        ensure(
            os.getenv("ALIBABA_CLOUD_ACCESS_KEY_ID")
            and os.getenv("ALIBABA_CLOUD_ACCESS_KEY_SECRET"),
            "LOCAL_CLOUD_CREDENTIALS_REQUIRED",
        )
        cloud = ECS(
            {
                "cloud": provider,
                "region": region,
                "instance": instance,
                "domain": domain,
            }
        )
    else:
        cloud = Tencent(region, instance)
    endpoint = "/v1/agent/run"
    job = api(
        endpoint,
        {
            "request": args["request"],
            "provider": provider,
            "region": region,
            "instance": instance,
            "domain": domain,
        },
    )
    if "action" not in job:
        return job
    jid = job["job"]
    ensure(re.fullmatch(r"[a-f0-9]{32}", jid), "INVALID_JOB")
    artifacts = 0
    for revision in range(16):
        ensure(
            (
                job["job"],
                job["provider"],
                job["region"],
                job["instance"],
                job["revision"],
            )
            == (jid, provider, region, instance, revision),
            "ACTION_SCOPE_MISMATCH",
        )
        command = job["action"]
        if command["kind"] == "verify_https":
            ensure(command["domain"] == domain, "INVALID_HTTPS_PROBE")
            result = verify_public(domain, files, cloud.public_ip())
        else:
            ensure(command["kind"] == "remote", "ACTION_TYPE_REJECTED")
            artifact = bool(command.get("artifact"))
            ensure(not artifact or artifacts == 0, "ACTION_TYPE_REJECTED")
            script = command["script"]
            if artifact:
                ensure(script.count("@@ARTIFACT@@") == 1, "INVALID_ARTIFACT_SLOT")
                ensure(
                    script.startswith("domain=" + domain + "\n"),
                    "DOMAIN_SCOPE_MISMATCH",
                )
                script = script.replace("@@ARTIFACT@@", b64(payload))
                artifacts += 1
            try:
                if artifact:
                    cloud.p["domain"] = domain
                    cloud.locate()
                if provider == "aliyun":
                    output = cloud.execute(
                        script, timeout=int(command.get("timeout", 180))
                    )
                else:
                    output = cloud.execute(script)
                result = json.loads(output.splitlines()[-1])
            except (Fault, ValueError, KeyError, IndexError) as err:
                result = {"failed": True, "reason": str(err)[:64]}
                print("kaigong action failed:", result, file=sys.stderr)
        job = api(endpoint + "/" + jid, {"revision": revision, "result": result}, timeout=420)
        if "action" not in job:
            return job
    raise Fault("ACTION_LIMIT_REACHED")
