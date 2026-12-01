"""
Tests for curate.py (the local review page's server). Each test works on a copy of
the data in a temporary directory. Run from the repo root:
  python3 -m unittest discover tests
"""
import json
import os
import shutil
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import curate  # noqa: E402
import update_seed  # noqa: E402
from fixtures import with_pending  # noqa: E402

FORM = {"date": "2026-09", "name": "Test deal", "type": "GPU-backed loan", "amount": "100 M",
        "terms": "Lender X, SOFR+5%", "status": "Closed", "src": "Issuer press release, 09/2026",
        "url": "https://example.com/pr", "ver": "REPORTED"}


class Curate(unittest.TestCase):
    def setUp(self):
        self.dir = tempfile.mkdtemp()
        for f in ("observatory-data.json", "candidates.json", "prevalidation.json", "app.js"):
            shutil.copy(os.path.join(ROOT, f), self.dir)
        with open(self.path(curate.DATA), encoding="utf-8") as f:
            data = with_pending(f.read())
        with open(self.path(curate.DATA), "w", encoding="utf-8") as f:
            f.write(data)
        self.saved = curate.STORE
        curate.STORE = curate.DiskStore(self.dir)

    def tearDown(self):
        curate.STORE = self.saved
        shutil.rmtree(self.dir)

    def path(self, rel):
        return os.path.join(self.dir, rel)

    def db(self):
        with open(self.path(curate.DATA), encoding="utf-8") as f:
            return json.load(f)

    def test_form_validation(self):
        for bad, msg in ((dict(ver=""), "VERIFIED"), (dict(ver="PENDING REVIEW"), "VERIFIED"),
                         (dict(url="javascript:alert(1)"), "http"), (dict(date="Sept 2026"), "YYYY"),
                         (dict(terms=""), "terms"), (dict(type="To classify"), "type")):
            with self.assertRaisesRegex(curate.Invalid, msg):
                curate.clean({**FORM, **bad})

    def test_verified_needs_a_link(self):
        with self.assertRaisesRegex(curate.Invalid, "primary source"):
            curate.clean({**FORM, "ver": "VERIFIED", "url": ""})
        self.assertEqual(curate.clean({**FORM, "ver": "REPORTED", "url": ""})["url"], "")

    def test_structured_fields(self):
        for bad, msg in ((dict(collateral="chips"), "Collateral"), (dict(amount_kind="maybe"), "Amount is"),
                         (dict(amount_musd="lots"), "number"), (dict(amount_musd="-5"), "wrong"),
                         (dict(closed="soon"), "Closed")):
            with self.assertRaisesRegex(curate.Invalid, msg):
                curate.clean({**FORM, **bad})
        form = curate.clean({**FORM, "collateral": "gpu-lien", "amount_musd": "2,400", "lenders": "Blue Owl"})
        curate.act("approve", {"kind": "new", "ref": "", "form": {**FORM, "collateral": "gpu-lien",
                                                                  "amount_musd": "2,400", "lenders": "Blue Owl"}})
        row = next(d for d in self.db()["deals"] if d["name"] == "Test deal")
        self.assertEqual((row["collateral"], row["amount_musd"], row["lenders"]), ("gpu-lien", 2400, "Blue Owl"))
        self.assertNotIn("rate", row, "empty optional fields are not stored")
        self.assertEqual(form["amount_musd"], 2400.0)
        pub = next(v for v in curate.state()["published"] if v["ref"] == row["id"])
        self.assertEqual(pub["draft"]["amount_musd"], "2400")
        curate.act("approve", {"kind": "published", "ref": row["id"], "form": {**pub["draft"], "lenders": ""}})
        row = next(d for d in self.db()["deals"] if d["id"] == row["id"])
        self.assertNotIn("lenders", row, "clearing a field removes it")

    def test_approve_pending_keeps_sources_and_refreshes_seed(self):
        pending = [d for d in self.db()["deals"] if d["ver"] == "PENDING REVIEW" and d.get("sources")][0]
        curate.act("approve", {"kind": "pending", "ref": pending["id"], "form": FORM})
        row = next(d for d in self.db()["deals"] if d["id"] == pending["id"])
        self.assertEqual(row["ver"], "REPORTED")
        self.assertEqual(row["sources"], pending["sources"])
        with open(self.path(curate.APP), encoding="utf-8") as f:
            seed = update_seed.current_payload(f.read())
        self.assertIn(pending["id"], [d["id"] for d in seed["deals"]])

    def test_reject_and_undo(self):
        before = self.db()
        pending = next(d for d in before["deals"] if d["ver"] == "PENDING REVIEW")
        curate.act("reject", {"kind": "pending", "ref": pending["id"]})
        self.assertNotIn(pending["id"], [d["id"] for d in self.db()["deals"]])
        curate.act("undo", {})
        self.assertEqual(self.db(), before)

    def test_new_deal_and_candidate(self):
        curate.act("approve", {"kind": "new", "ref": "", "form": FORM})
        ids = [d["id"] for d in self.db()["deals"]]
        self.assertEqual(len(ids), len(set(ids)))
        with open(self.path(curate.CANDIDATES), "w", encoding="utf-8") as f:
            json.dump([{"_tier": 1, "_summary": "x", "date": "2026-11-11", "name": "Fresh lead - FT",
                        "url": "https://example.com/fresh", "ver": "PENDING REVIEW"}], f)
        lead = next(l for l in curate.state()["leads"] if l["kind"] == "candidate")
        curate.act("reject", {"kind": "candidate", "ref": lead["ref"]})
        self.assertFalse([l for l in curate.state()["leads"] if l["kind"] == "candidate"])
        curate.act("undo", {})
        lead = next(l for l in curate.state()["leads"] if l["kind"] == "candidate")
        curate.act("approve", {"kind": "candidate", "ref": lead["ref"], "form": FORM})
        row = next(d for d in self.db()["deals"] if d["name"] == "Test deal" and d.get("url") == FORM["url"]
                   and d["id"] not in ids)
        self.assertFalse([k for k in row if k.startswith("_")], "feed excerpts must not reach the site data")
        self.assertFalse([l for l in curate.state()["leads"] if l["kind"] == "candidate"])


if __name__ == "__main__":
    unittest.main()
