"""Operator smoke test with a loopback commercial API and real model/cloud providers."""

import json
import os
import sqlite3

from e2e import Flow


def main():
    region, instance = os.environ["KG_AGENT_SMOKE_TARGET"].split("/")
    public_domain = os.getenv("KG_AGENT_PUBLIC_DOMAIN", "")
    test = Flow()
    try:
        test.setUp()
        test.s.proc.terminate()
        test.s.proc.wait()
        test.s.env.update(
            KG_AGENT_PREVIEW_ACCOUNT="user",
            KG_AGENT_PREVIEW_TARGET=f"aliyun/{region}/{instance}",
            KG_AGENT_PUBLIC_DOMAIN=public_domain,
            KG_AGENT_PUBLIC_IP=os.environ.get("KG_AGENT_PUBLIC_IP", ""),
            KG_PANEL_URL=os.environ.get("KG_PANEL_URL", ""),
            KG_PANEL_KEY=os.environ.get("KG_PANEL_KEY", ""),
            KG_DNS_ALI_KEY=os.environ.get("KG_DNS_ALI_KEY", ""),
            KG_DNS_ALI_SECRET=os.environ.get("KG_DNS_ALI_SECRET", ""),
            KG_DNS_ALI_ZONE=os.environ.get("KG_DNS_ALI_ZONE", ""),
            KG_MODEL_BASE_URL=os.environ["KG_MODEL_BASE_URL"],
            KG_MODEL_ID="MiniMax-M3.1-Flash",
            KG_MODEL_API_KEY=os.environ["OPENCODE_MINIMAX_API_KEY"],
        )
        test.s.start_api()
        test.env.update(
            {k: v for k, v in os.environ.items() if k.startswith("ALIBABA_CLOUD_")}
        )
        test.login()
        order = test.cli("buy")["orderId"]
        assert test.s.notify(order) == b"success"
        test.cli(
            "register",
            "public",
            str(test.dist),
            "--domain",
            public_domain,
            "--cloud",
            "aliyun",
            "--region",
            region,
            "--instance",
            instance,
        )
        result = test.mcp(
            "deploy_app",
            request=f"把这个应用发布到 https://{public_domain}，验证公网 HTTPS 后清理。",
            provider="aliyun",
            region=region,
            instance=instance,
            directory=str(test.dist),
        )
        print(json.dumps(result, ensure_ascii=False), flush=True)
        with sqlite3.connect(test.tmp / "orders.db") as db:
            for phase, context in db.execute("SELECT phase,context FROM agent_runs"):
                print(phase, json.loads(context).get("evidence"), flush=True)
        assert result.get("state") == "PUBLIC_VERIFIED", result
    finally:
        test.doCleanups()


if __name__ == "__main__":
    main()
