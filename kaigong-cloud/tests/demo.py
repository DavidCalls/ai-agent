"""Run interactive, disposable checkout and deployment. All credentials are invented."""

import json
import os
import subprocess
import tempfile
import time
from pathlib import Path

from loopback import attach
from fixtures import DOMAIN, PANEL_KEY, ROOT, Stack


def main():
    subprocess.run(["bash", "api/build.sh"], cwd=ROOT, check=True)
    with tempfile.TemporaryDirectory() as base:
        tmp = Path(base)
        s = Stack(tmp)
        try:
            home = tmp / "local"
            env = {"HOME": str(home), "PATH": os.environ["PATH"], "KG_PANEL_KEY": PANEL_KEY}
            subprocess.run(["bash", "install.sh"], cwd=ROOT, env=env, check=True)

            def cli(*args):

                out = subprocess.check_output([home / ".local/bin/kaigong", *args], env=env)
                data = json.loads(out)
                print(json.dumps(data, ensure_ascii=False, indent=2), flush=True)
                return data

            print("仅本地演示，不产生交易。使用临时用户名和密码，不要填写真实凭据。")
            attach(home,s.panel)
            cli("init", s.origin)
            cli(
                "register", "sample", str(ROOT / "examples/site"), "--domain", DOMAIN, "--cloud","aliyun","--region","cn-beijing","--instance","i-fixture"
            )
            pair = cli("login")
            print("在浏览器打开", pair["url"], "输入配对码并注册本次演示账号。", flush=True)
            while True:
                time.sleep(2)

                state = json.loads(
                    subprocess.check_output([home / ".local/bin/kaigong", "status"], env=env)
                )
                if not state.get("pending"):
                    break
            order = cli("buy")
            print("在本机浏览器打开以下地址模拟付款，无需扫码。", flush=True)
            print(s.panel + "/demo/" + order["orderId"], flush=True)
            while True:
                time.sleep(1)
                state = json.loads(
                    subprocess.check_output([home / ".local/bin/kaigong", "status"], env=env)
                )
                if state.get("plan") == "pro":
                    break
            cli("status")
            job = cli("plan", "sample")["jobId"]
            cli("apply", job)
            cli("job", job)
            print("本地站点", s.panel + "/public/")
            input("按回车停止演示并清理临时账号、密钥和数据。")
        finally:
            s.close()


if __name__ == "__main__":
    main()
