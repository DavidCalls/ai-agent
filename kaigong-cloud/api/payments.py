"""Payment boundary: reuse the Java gateway, persist one grant per paid order."""

import json
import os
import re
import secrets
import subprocess
import time
from decimal import Decimal
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PRICE = 4900
PERIOD = 30 * 86400


class Error(Exception):
    def __init__(self, code, status=400):
        self.code, self.status = code, status
        super().__init__(code)


def require(condition, code, status=400):
    if not condition:
        raise Error(code, status)


def now():
    return int(time.time())


class Payments:
    def __init__(self, origin):
        if os.getenv("KG_PAYMENT_FILE"):
            config = json.loads(Path(os.environ["KG_PAYMENT_FILE"]).read_text())
            for key in ("XORPAY_AID", "XORPAY_SECRET"):
                os.environ[key] = config[key]
        self.origin = origin
        self.provider = os.environ.get("KG_PROVIDER")
        require(self.provider in ("alipay", "xorpay"), "SET_KG_PROVIDER")
        prefix = self.provider.upper()
        self.merchant = os.environ.get("ALIPAY_APP_ID" if prefix == "ALIPAY" else "XORPAY_AID")
        require(os.environ.get(prefix + "_NOTIFY_URL") == origin + "/v1/pay/notify", "CHECK_NOTIFY_URL")
        gateway = os.environ.get("ALIPAY_GATEWAY", "")
        if self.provider == "alipay":
            if origin.startswith("http://127.0.0.1:"):
                require(
                    re.fullmatch(r"http://127\.0\.0\.1:[0-9]+/gateway.do", gateway), "LOCAL_GATEWAY_ONLY"
                )
            else:
                require(
                    gateway
                    in (
                        "",
                        "https://openapi.alipay.com/gateway.do",
                        "https://openapi-sandbox.dl.alipaydev.com/gateway.do",
                    ),
                    "CHECK_GATEWAY",
                )
        else:
            require(origin.startswith("https://"), "HTTPS_REQUIRED")
        self.java = os.environ.get("KG_JAVA", "java")
        self.bridge("check", {})

    def bridge(self, command, args):
        try:
            p = subprocess.run(
                [self.java, "-cp", str(ROOT / ".build/classes"), "PaymentBridge", command],
                input=json.dumps(args).encode(),
                capture_output=True,
                timeout=28,
                check=True,
            )
            return json.loads(p.stdout)
        except (OSError, ValueError, subprocess.SubprocessError):
            raise Error("PAYMENT_GATEWAY_" + command.upper(), 502) from None

    def checkout(self, db, user, body):
        require(set(body) == {"sku", "key"} and body["sku"] == "pro_30", "INVALID_SKU")
        require(re.fullmatch("[A-Za-z0-9_-]{16,80}", body["key"]), "INVALID_KEY")
        with db:
            db.execute("BEGIN IMMEDIATE")
            order = db.execute(
                "SELECT * FROM orders WHERE user=? AND nonce=?", (user, body["key"])
            ).fetchone()
            if not order:
                order = db.execute(
                    """SELECT * FROM orders WHERE user=? AND provider=? AND merchant=?
                    AND paid IS NULL AND created>? ORDER BY created DESC LIMIT 1""",
                    (user, self.provider, self.merchant, now() - 900),
                ).fetchone()
            if order:
                return self.view(order)
            oid = "KG" + secrets.token_hex(16)
            db.execute(
                """INSERT INTO orders(id,user,provider,merchant,price,created,nonce)
                        VALUES(?,?,?,?,?,?,?)""",
                (oid, user, self.provider, self.merchant, PRICE, now(), body["key"]),
            )
        # An early callback can settle the durable pending row before the QR response.
        result = self.bridge(
            "create", {"id": oid, "amount": format(Decimal(PRICE) / 100, ".2f"), "buyer": str(user)}
        )
        require(result.get("qr") and result.get("reference"), "INVALID_CHECKOUT", 502)
        with db:
            db.execute(
                "UPDATE orders SET qr=?, reference=? WHERE id=?",
                (result["qr"], result["reference"], oid),
            )
        return self.view(db.execute("SELECT * FROM orders WHERE id=?", (oid,)).fetchone())

    def view(self, row):
        require(row, "ORDER_NOT_FOUND", 404)
        return {
            "orderId": row["id"],
            "amountFen": row["price"],
            "paid": bool(row["paid"]),
            "until": row["until"],
            "checkout": self.origin + "/pay/" + row["id"] if row["qr"] and not row["paid"] else None,
        }

    def settle(self, db, fact):
        require(fact.get("paid") is True and fact.get("id") and fact.get("trade"), "INVALID_RECEIPT")
        amount = str(fact.get("amount"))
        require(re.fullmatch(r"[0-9]{1,12}(\.[0-9]{1,2})?", amount), "INVALID_AMOUNT")
        with db:
            db.execute("BEGIN IMMEDIATE")
            row = db.execute(
                "SELECT * FROM orders WHERE id=? AND provider=? AND merchant=?",
                (fact["id"], self.provider, self.merchant),
            ).fetchone()
            require(row and Decimal(amount) * 100 == row["price"], "ORDER_MISMATCH", 409)
            if self.provider == "xorpay":
                require(row["reference"] == fact["trade"], "REFERENCE_MISMATCH", 409)
            if row["paid"]:
                require(row["trade"] == fact["trade"], "TRADE_CONFLICT", 409)
                return
            last = db.execute("SELECT max(until) FROM orders WHERE user=?", (row["user"],)).fetchone()[0]
            start = max(last or 0, now())
            db.execute(
                "UPDATE orders SET trade=?, paid=?, start=?, until=? WHERE id=?",
                (fact["trade"], now(), start, start + PERIOD, row["id"]),
            )

    def notify(self, db, form):
        require(form.get("sign"), "INVALID_NOTIFICATION")
        result = self.bridge("notify", form)
        require(result.get("verified"), "INVALID_SIGNATURE", 403)
        if result["paid"]:
            self.settle(db, result)
        return result["ack"]

    def query(self, db, user, oid):
        row = db.execute("SELECT * FROM orders WHERE user=? AND id=?", (user, oid)).fetchone()
        require(row, "ORDER_NOT_FOUND", 404)
        if (
            not row["paid"]
            and self.provider == "alipay"
            and row["provider"] == self.provider
            and row["merchant"] == self.merchant
        ):
            with db:
                changed = db.execute(
                    "UPDATE orders SET last_query=? WHERE id=? AND last_query<?",
                    (now(), oid, now() - 10),
                ).rowcount
            if changed:
                fact = self.bridge("query", {"id": oid})
                require(fact.get("id") == oid, "ORDER_MISMATCH", 409)
                if fact.get("paid"):
                    self.settle(db, fact)
        return self.view(db.execute("SELECT * FROM orders WHERE id=?", (oid,)).fetchone())
