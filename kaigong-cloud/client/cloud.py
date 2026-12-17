"""Only local credentials are used to contact the customer's cloud account."""
import base64
import hashlib
import ipaddress
import io
import json
import os
import hmac
import re
import sys
import time
import tarfile
import secrets
import socket
from getpass import getpass
from urllib.parse import quote, urlencode
from urllib.request import ProxyHandler, Request, build_opener

from core import DOMAIN, Fault, ensure, request, save, sha

def b64(buf):
    return base64.b64encode(buf).decode("ascii")

def target(p):
    ensure(p.get("cloud")=="aliyun" and re.fullmatch(DOMAIN,p["domain"])
        and re.fullmatch(r"[a-z]{2}-[a-z0-9-]{2,35}",p["region"]), "INVALID_CLOUD_TARGET")
    if p.get("instance"):
        ensure(re.fullmatch(r"i-[a-z0-9]{4,40}",p["instance"]), "INVALID_CLOUD_TARGET")
    return f"阿里云 {p['region']} / {p.get('instance') or '按域名匹配'}"

def domain_ips(domain):
    try:
        resolved={r[4][0] for r in socket.getaddrinfo(domain,443,type=socket.SOCK_STREAM)}
    except OSError:
        resolved=set()
    if not resolved or all(ipaddress.ip_address(a) in ipaddress.ip_network("198.18.0.0/15") for a in resolved):
        # Local resolvers may synthesize benchmarking addresses or hold nothing yet.
        # The authoritative records decide.
        resolved=set()
        for kind in ("A","AAAA"):
            response=request("https://dns.alidns.com/resolve?name="+domain+"&type="+kind)
            ensure(response.get("Status")==0,"DNS_NOT_READY")
            resolved.update(r["data"] for r in response.get("Answer",[]) if r.get("type") in (1,28))
    ensure(resolved,"DNS_NOT_READY")
    return resolved

def instance_rows(payload):
    raw=(payload.get("Instances") or {}).get("Instance") or []
    return raw if isinstance(raw, list) else [raw]

def host_addresses(item):
    found=set((item.get("PublicIpAddress") or {}).get("IpAddress") or [])
    eip=(item.get("EipAddress") or {}).get("IpAddress")
    if eip:
        found.add(eip)
    return {ip for ip in found if ip}

def pick_instance(instances, resolved):
    hits=[item["InstanceId"] for item in instances
        if item.get("Status")=="Running" and item.get("OSType")=="linux" and host_addresses(item)&resolved]
    ensure(len(set(hits))==1, "INSTANCE_AMBIGUOUS" if len(hits)>1 else "INSTANCE_NOT_FOUND")
    return hits[0]

def credential(name):
    value=os.environ.get("ALIBABA_CLOUD_"+name)
    if not value:
        ensure(sys.stdin.isatty(),"LOCAL_CREDENTIALS_REQUIRED")
        value=getpass("阿里云 "+name+"（仅用于本次操作）> ")
    ensure(value and value.strip()==value,"INVALID_CREDENTIALS")
    return value

class ECS:
    def __init__(self,p):
        target(p)
        self.p=p
        self.access=credential("ACCESS_KEY_ID")
        self.secret=credential("ACCESS_KEY_SECRET")
        if not self.p.get("instance"):
            self.p["instance"]=self.find_instance()
            target(self.p)

    def rpc(self,action,**params):
        region=self.p["region"]
        fields=dict(params,Action=action,AccessKeyId=self.access,RegionId=region,Format="JSON",
            Timestamp=time.strftime("%Y-%m-%dT%H:%M:%SZ",time.gmtime()),Version="2014-05-26",
            SignatureNonce=secrets.token_hex(16),SignatureMethod="HMAC-SHA1",SignatureVersion="1.0")
        if os.getenv("ALIBABA_CLOUD_SECURITY_TOKEN"):
            fields["SecurityToken"]=os.environ["ALIBABA_CLOUD_SECURITY_TOKEN"]
        payload=urlencode(sorted(fields.items()),quote_via=quote)
        sign="POST&%2F&"+quote(payload,safe="")
        signature=b64(hmac.digest((self.secret+"&").encode(),sign.encode(),"sha1"))
        url=f"https://ecs.{region}.aliyuncs.com/"
        try:
            return request(url,(payload+"&Signature="+quote(signature,safe="")).encode(),
                {"Content-Type":"application/x-www-form-urlencoded","User-Agent":"kaigong-cloud/0.2"})
        except Fault as e:
            raise Fault("ECS_"+action+"_"+str(e)) from None

    def find_instance(self):
        resolved=domain_ips(self.p["domain"])
        collected=[]
        page=1
        while page<=20:
            data=self.rpc("DescribeInstances", PageNumber=str(page), PageSize="50")
            collected.extend(instance_rows(data))
            total=int(data.get("TotalCount") or 0)
            if page*50>=total:
                break
            page+=1
        return pick_instance(collected, resolved)

    def locate(self):
        rows=instance_rows(self.rpc("DescribeInstances",InstanceIds='["'+self.p["instance"]+'"]'))
        ensure(len(rows)==1 and rows[0]["InstanceId"]==self.p["instance"] and rows[0]["Status"]=="Running"
            and rows[0].get("OSType")=="linux","INSTANCE_NOT_READY")
        ensure(domain_ips(self.p["domain"])<=host_addresses(rows[0]),"DNS_TARGET_MISMATCH")

    def public_ip(self):
        rows=instance_rows(self.rpc("DescribeInstances",InstanceIds='["'+self.p["instance"]+'"]'))
        ensure(len(rows)==1 and rows[0]["InstanceId"]==self.p["instance"],"INSTANCE_NOT_READY")
        addresses=host_addresses(rows[0])
        ensure(addresses,"INSTANCE_ADDRESS_MISSING")
        return sorted(addresses)[0]

    def execute(self,script,timeout=90):
        raw=("#!/bin/bash\nset -euo pipefail\numask 077\n"+script+"\n").encode()
        ensure(len(raw)<=16384,"COMMAND_TOO_LARGE")
        iid=self.p["instance"]
        invoke=self.rpc("RunCommand",**{"InstanceId.1":iid},Type="RunShellScript",
             CommandContent=b64(raw),ContentEncoding="Base64",Timeout=str(timeout),KeepCommand="false",
             Name="kaigong-site",ClientToken=secrets.token_hex(16))["InvokeId"]
        stop=time.monotonic()+timeout+40
        while time.monotonic()<stop:
            time.sleep(2)
            results=self.rpc("DescribeInvocationResults",InvokeId=invoke,InstanceId=iid)
            rows=results["Invocation"]["InvocationResults"]["InvocationResult"] or []
            if not rows:continue
            row=rows[0]
            ensure(row["InstanceId"]==iid and row["InvokeId"]==invoke,"WRONG_CLOUD_RESULT")
            status=row["InvocationStatus"]
            if status in ("Pending","Running","Scheduled","Stopping","Sent","InProgress"):continue
            ensure(status=="Success" and str(row.get("ExitCode"))=="0","HOST_TASK_FAILED")
            return base64.b64decode(row.get("Output") or "").decode().strip()
        raise Fault("CLOUD_TIMEOUT_CHECK_INSTANCE")

class Tencent:
    """Tencent Cloud TAT over signed API calls. No external CLI, so it works on Windows."""

    HOST = "tat.tencentcloudapi.com"
    SERVICE = "tat"
    VERSION = "2020-10-28"

    def __init__(self, region, instance, secret_id=None, secret_key=None):
        self.region = region
        self.instance = instance
        self.secret_id = secret_id or os.environ.get("TENCENTCLOUD_SECRET_ID")
        self.secret_key = secret_key or os.environ.get("TENCENTCLOUD_SECRET_KEY")
        ensure(self.secret_id and self.secret_key, "LOCAL_CLOUD_CREDENTIALS_REQUIRED")

    def sign(self, action, payload):
        moment = time.gmtime()
        date = time.strftime("%Y-%m-%d", moment)
        stamp = time.strftime("%Y-%m-%dT%H:%M:%SZ", moment)
        headers = "content-type:application/json; charset=utf-8\nhost:%s\nx-tc-action:%s\n" % (
            self.HOST,
            action.lower(),
        )
        signed = "content-type;host;x-tc-action"
        canonical = "\n".join(
            [
                "POST",
                "/",
                "",
                headers,
                signed,
                hashlib.sha256(payload.encode()).hexdigest(),
            ]
        )
        scope = "%s/%s/tc3_request" % (date, self.SERVICE)
        to_sign = "\n".join(
            [
                "TC3-HMAC-SHA256",
                stamp,
                scope,
                hashlib.sha256(canonical.encode()).hexdigest(),
            ]
        )

        def sign_bytes(key, message):
            return hmac.new(key, message.encode(), hashlib.sha256).digest()

        secret_date = sign_bytes(("TC3" + self.secret_key).encode(), date)
        secret_service = sign_bytes(secret_date, self.SERVICE)
        secret_signing = sign_bytes(secret_service, "tc3_request")
        signature = hmac.new(secret_signing, to_sign.encode(), hashlib.sha256).hexdigest()
        return {
            "Authorization": "TC3-HMAC-SHA256 Credential=%s/%s, SignedHeaders=%s, Signature=%s"
            % (self.secret_id, scope, signed, signature),
            "Content-Type": "application/json; charset=utf-8",
            "Host": self.HOST,
            "X-TC-Action": action,
            "X-TC-Version": self.VERSION,
            "X-TC-Timestamp": stamp,
            "X-TC-Region": self.region,
        }

    def rpc(self, action, **params):
        payload = json.dumps(params, separators=(",", ":"))
        req = Request(
            "https://" + self.HOST + "/", data=payload.encode(), headers=self.sign(action, payload)
        )
        try:
            with build_opener(ProxyHandler({})).open(req, timeout=30) as response:
                reply = json.loads(response.read())
        except (OSError, ValueError):
            raise Fault("CLOUD_TRANSPORT_ERROR") from None
        body = reply.get("Response") or {}
        if body.get("Error"):
            raise Fault("CLOUD_" + action.upper())
        return body

    def execute(self, script, timeout=180):
        command = b64(
            ("#!/bin/bash\nset -euo pipefail\numask 077\n" + script).encode()
        )
        task = self.rpc(
            "RunCommand",
            InstanceIds=[self.instance],
            Content=command,
            ContentEncoding="Base64",
            CommandType="SHELL",
            Timeout=str(timeout),
            SaveCommand=False,
        )["TaskId"]
        stop = time.monotonic() + timeout + 40
        while time.monotonic() < stop:
            time.sleep(2)
            tasks = self.rpc(
                "DescribeInvocationTasks",
                Filters=[{"Name": "invocation-id", "Values": [task]}],
            )["InvocationTaskSet"]
            if not tasks:
                continue
            result = tasks[0]
            ensure(
                len(tasks) == 1
                and result["InstanceId"] == self.instance
                and result["InvocationId"] == task,
                "CLOUD_RESULT_MISMATCH",
            )
            if result["TaskStatus"] in ("Pending", "Running", "Delivering", "InProgress"):
                continue
            ensure(result["TaskStatus"] == "Success", "HOST_TASK_FAILED")
            return base64.b64decode(result.get("Output") or "").decode().strip()
        raise Fault("CLOUD_TIMEOUT_CHECK_INSTANCE")

def verify(p,files):
    for name,data in files.items():
        path="/" if name=="index.html" else "/"+name
        ensure(request("https://"+p["domain"]+path+"?kg="+sha(data)[:12],binary=True)==data,"PUBLIC_VERIFY_FAILED")

def archive(files,names):
    buf=io.BytesIO()
    with tarfile.open(mode="w:gz",fileobj=buf,format=tarfile.GNU_FORMAT) as tar:
        for name in names:
            f=tarfile.TarInfo(name)
            f.mode=0o644
            f.size=len(files[name])
            tar.addfile(f,io.BytesIO(files[name]))
    data=buf.getvalue()
    ensure(len(data)<=2*1024*1024,"COMPRESSED_LIMIT_2MB")
    return data

RUNTIME_SHA="c258a385edc9aef1cc3b3e8c03a51850e1ded779b344d817c19876aac06740c2"

def prefix(e):
    target(e.p)
    domain=e.p["domain"]
    return f'cd /opt/kaigong-sites/{domain}\ntest "$(cat managed)" = {domain}\n'

def restore(e,record):
    job=record["job"]
    old=record["previous"]
    ensure(all(re.fullmatch("[0-9a-f]{32}",n) for n in (job,old)),"NO_PREVIOUS_RELEASE")
    e.execute(prefix(e)+f"""
exec 9>../.lock
flock -n 9
test "$(readlink www/current)" = {job}
test -f www/{old}/index.html
ln -s {old} www/.restore-{job}
mv -Tf www/.restore-{job} www/current
""")
    return {"restored":True}

def publish(e,files,jid,deadline,lease):
    names=list(files)
    seq=lease["sequence"]
    ensure(all(type(i)==int for i in seq) and sorted(seq)==list(range(len(names))) and names[seq[-1]]=="index.html","INVALID_SEQUENCE")
    data=archive(files,[names[i] for i in seq])
    script=lease["runtime"]
    ensure(sha(script.encode())==RUNTIME_SHA,"UPDATE_REQUIRED")
    ensure(re.fullmatch("[a-f0-9]{32}",jid),"INVALID_JOB")
    def remaining(margin):
        ensure(time.monotonic()+margin<deadline,"LEASE_EXPIRED")
    remaining(360 if e.p.get("initialize") else 180)
    init="yes" if e.p.get("initialize") else "no"
    previous=e.execute(f"domain={e.p['domain']}\njob={jid}\ninit={init}\n"+script,360)
    ensure(re.fullmatch("empty|[a-f0-9]{32}",previous),"UNEXPECTED_RELEASE")
    record={"project":e.p,"job":jid,"previous":previous}
    save("recovery/"+jid+".json",record)
    header=prefix(e)
    for i in range(0,len(data),11000):
        remaining(90)
        part=b64(data[i:i+11000])
        e.execute(header+f"printf '%s' '{part}' | base64 -d > {jid}/{i:08d}.part")
    remaining(75)
    e.execute(header+f"""
exec 9>../.lock
flock -n 9
test "$(readlink www/current || echo empty)" = {previous}
cat {jid}/*.part > {jid}/site.tar.gz
echo '{sha(data)}  {jid}/site.tar.gz' | sha256sum -c - >/dev/null
mkdir {jid}/files
umask 022
tar -xzf {jid}/site.tar.gz --no-same-owner -C {jid}/files
test -f {jid}/files/index.html
chmod 755 {jid}/files
test ! -e www/{jid}
mv -T {jid}/files www/{jid}
ln -s {jid} www/.next-{jid}
mv -Tf www/.next-{jid} www/current
""")
    try:
        for attempt in range(12):
            try:
                verify(e.p,files)
                return {"state":"SUCCEEDED","verified":len(files),"changed":len(files)}
            except Fault:
                if attempt==11 or time.monotonic()+6>=deadline:raise
                time.sleep(5)
    except (Exception,KeyboardInterrupt):
        if previous=="empty":
            e.execute(header+f"""exec 9>../.lock
flock -n 9
test "$(readlink www/current)" = {jid}
mv -T www/current {jid}/unverified""")
        else:
            restore(e,record)
        return {"state":"RESTORED","error":"PUBLIC_VERIFY_FAILED"}
