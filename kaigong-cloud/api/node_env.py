"""What the node must provide before the run can work, and how the gaps get closed.

The server states the requirement, the client checks the node and installs what is
missing. Docker comes first because the panel runtime and every site depend on it.
"""

SUPPORTED_OS = {
    "debian",
    "ubuntu",
    "centos",
    "rhel",
    "rocky",
    "almalinux",
    "alinux",
    "aliyun",
    "anolis",
    "openeuler",
    "kylin",
    "opencloudos",
}
PACKAGE_MANAGER = {
    "debian": "apt",
    "ubuntu": "apt",
    "kylin": "apt",
    "deepin": "apt",
}
TOOLS = ("bash", "curl", "ss", "openssl", "tar", "python3")
MIN_PYTHON = (3, 6)
MAX_PREPARE = 2


def family(facts):
    """The package manager the node uses. The binary decides, not the name."""
    manager = facts.get("manager") or ""
    if manager in ("apt", "yum"):
        return manager
    return PACKAGE_MANAGER.get(facts.get("os") or "", "")


def missing(facts):
    """The gaps between the node and the requirement."""
    gaps = []
    os_id = facts.get("os") or ""
    if os_id not in SUPPORTED_OS:
        gaps.append("OS_UNSUPPORTED")
    version = facts.get("python") or ""
    if not version:
        gaps.append("PYTHON_MISSING")
    else:
        parts = version.split(".")
        try:
            if (int(parts[0]), int(parts[1])) < MIN_PYTHON:
                gaps.append("PYTHON_TOO_OLD")
        except ValueError:
            gaps.append("PYTHON_UNKNOWN")
    if not facts.get("docker"):
        gaps.append("DOCKER_MISSING")
    for tool in facts.get("missing_tools") or []:
        gaps.append("TOOL_MISSING:" + tool)
    return gaps


def install_script(job, facts):
    """Install the missing tooling on the node. The package manager follows the node."""
    manager = family(facts)
    packages = {
        "apt": "python3 curl iproute2 openssl tar",
        "yum": "python3 curl iproute openssl tar",
    }.get(manager, "")
    return (
        "set -euo pipefail\n"
        "umask 077\n"
        'export KG_DOMAIN="%s"\n' % job["domain"]
        + 'export KG_JOB="%s"\n' % job["id"]
        + "python3 - <<'PY'\n"
        + r'''
import json
import os
import shutil
import subprocess
import time

DOMAIN = os.environ["KG_DOMAIN"]
JOB = os.environ["KG_JOB"]
MANAGER = "@MANAGER@"
PACKAGES = "@PACKAGES@"


def run(args, timeout=1800):
    done = subprocess.run(
        args,
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        universal_newlines=True,
        timeout=timeout,
    )
    return done.returncode, done.stdout


def have(command):
    return shutil.which(command) is not None


installed = []
if MANAGER == "apt":
    environment = dict(os.environ)
    environment["DEBIAN_FRONTEND"] = "noninteractive"
    run(["apt-get", "update"])
elif MANAGER == "yum":
    run(["yum", "makecache"])
for tool in PACKAGES.split():
    if have(tool):
        continue
    if MANAGER == "apt":
        code, out = run(["apt-get", "install", "-y", tool])
    else:
        code, out = run(["yum", "install", "-y", tool])
    if code != 0:
        print(json.dumps({"installed": installed, "failed": tool}, separators=(",", ":")))
        raise SystemExit(31)
    installed.append(tool)
if not have("docker"):
    code, out = run(["sh", "-c", "curl -fsSL https://get.docker.com | sh"])
    if code != 0:
        print(json.dumps({"installed": installed, "failed": "docker"}, separators=(",", ":")))
        raise SystemExit(32)
    installed.append("docker")
    run(["systemctl", "enable", "--now", "docker"])
for _ in range(30):
    done = subprocess.run(
        ["docker", "info"], stdout=subprocess.PIPE, stderr=subprocess.PIPE, universal_newlines=True
    )
    if done.returncode == 0:
        break
    time.sleep(2)
print(json.dumps({"installed": installed, "docker": have("docker")}, separators=(",", ":")))
'''
        + "\nPY\n"
    ).replace("@MANAGER@", manager).replace("@PACKAGES@", packages)
