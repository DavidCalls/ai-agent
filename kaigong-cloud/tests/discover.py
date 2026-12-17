"""Match a domain's public address to one running Linux instance."""

import unittest

from pathlib import Path
import sys

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "client"))
from cloud import pick_instance  # noqa: E402


def machine(iid, ip, status="Running", os="linux", eip=None):
    item = {"InstanceId": iid, "Status": status, "OSType": os, "PublicIpAddress": {"IpAddress": [ip] if ip else []}}
    if eip:
        item["EipAddress"] = {"IpAddress": eip}
    return item


class Pick(unittest.TestCase):
    def test_matches_public_or_eip(self):
        rows = [machine("i-other", "1.1.1.1"), machine("i-shop", "2.2.2.2"), machine("i-eip", "", eip="3.3.3.3")]
        self.assertEqual(pick_instance(rows, {"2.2.2.2"}), "i-shop")
        self.assertEqual(pick_instance(rows, {"3.3.3.3"}), "i-eip")

    def test_ignores_stopped_and_reports_ambiguity(self):
        rows = [machine("i-down", "2.2.2.2", status="Stopped"), machine("i-shop", "2.2.2.2")]
        self.assertEqual(pick_instance(rows, {"2.2.2.2"}), "i-shop")
        with self.assertRaises(Exception) as error:
            pick_instance([machine("i-a", "2.2.2.2"), machine("i-b", "2.2.2.2")], {"2.2.2.2"})
        self.assertEqual(str(error.exception), "INSTANCE_AMBIGUOUS")
        with self.assertRaises(Exception) as missing:
            pick_instance(rows, {"9.9.9.9"})
        self.assertEqual(str(missing.exception), "INSTANCE_NOT_FOUND")


if __name__ == "__main__":
    unittest.main()
