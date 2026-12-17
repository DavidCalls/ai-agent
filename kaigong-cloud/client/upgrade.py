"""Verify a distribution against the key in the installed client."""
import json
import re
import subprocess
import tarfile
import tempfile
from pathlib import Path
from core import request,ensure,sha

SOURCE="https://kaigong.mrtecn.com/downloads/"
FILES={"install.sh","install.ps1","CLIENT.md","client/kaigong.py","client/core.py","client/cloud.py","client/agent_runner.py","client/upgrade.py","client/release.pub","skills/kaigong-cloud/SKILL.md"}

def update(current,check):
    meta=json.loads(request(SOURCE+"latest.json",binary=True,limit=2048))
    version=meta["version"]
    name=f"kaigong-cloud-client-{version}.tar.gz"
    ensure(re.fullmatch(r"\d{1,5}\.\d{1,5}\.\d{1,5}",version) and name==meta["file"],"BAD_RELEASE")
    newer=tuple(map(int,version.split(".")))>tuple(map(int,current.split(".")))
    result={"current":current,"latest":version,"updateAvailable":newer}
    if check or not newer:
        return result
    with tempfile.TemporaryDirectory() as tmp:
        f=Path(tmp)/name
        data=request(SOURCE+name,binary=True,limit=2**20)
        ensure(sha(data)==meta["sha256"],"CHECKSUM_FAILED")
        f.write_bytes(data)
        signature=Path(tmp)/"signature"
        signature.write_bytes(request(SOURCE+name+".sig",binary=True,limit=1024))
        public=Path(__file__).with_name("release.pub")
        ensure(subprocess.run(["openssl","dgst","-sha256","-verify",str(public),"-signature",str(signature),str(f)],capture_output=True).returncode==0,"SIGNATURE_FAILED")
        with tarfile.open(f,"r:gz") as archive:
            ensure(len(archive.getmembers())==len(FILES) and set(archive.getnames())==FILES,"BAD_RELEASE")
            for member in archive.getmembers():
                ensure(member.isfile() and member.size<1024*1024,"BAD_RELEASE")
                dest=Path(tmp)/member.name
                dest.parent.mkdir(parents=True,exist_ok=True)
                dest.write_bytes(archive.extractfile(member).read())
        ensure(('VERSION = "'+version+'"') in (Path(tmp)/"client/kaigong.py").read_text(),"VERSION_MISMATCH")
        ensure(subprocess.run(["bash","install.sh"],cwd=tmp,capture_output=True).returncode==0,"UPDATE_FAILED")
    return {"installed":version}
