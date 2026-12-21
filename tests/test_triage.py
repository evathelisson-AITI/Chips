"""
Tests for triage.py: the order and headings of the open leads. Run from the repo root:
  python3 -m unittest discover tests
"""
import json
import os
import sys
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
import stories  # noqa: E402
import triage  # noqa: E402


def load(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return json.load(f)


stories.add_entities(load("config.json")["issuers"])
WEEK = load("tests/triage_sample.json")["leads"]
SAMPLE = load("tests/relevance_sample.json")
DDTL = {"id": "d1", "ver": "REPORTED", "date": "2026-12-11", "closed": "2026-12-11", "amount": "4,300 M", "amount_musd": 4300,
        "name": "CoreWeave DDTL 4.5 — USD 4.3bn GPU-backed loan tied to Meta contract (Morgan Stanley, MUFG)"}
SPACEX = {"id": "d2", "ver": "VERIFIED", "date": "2026-11-20", "amount": "44,000 M", "amount_musd": 44000,
          "name": "SpaceX — USD 44bn GPU lease financing (Apollo, Goldman Sachs)"}


def kind(title, **kw):
    return triage.classify({"name": title, "date": "2026-12-01", "url": "https://x.example/1", **kw})[0]


class LabelledHeadlines(unittest.TestCase):
    def test_no_real_deal_is_hidden(self):
        for x in SAMPLE["items"] + SAMPLE["recall_items"]:
            if x["label"] == "deal":
                self.assertIn(kind(x["title"]), ("deal", "planned"), x["title"])

    def test_most_commentary_is_background(self):
        rows = [x for x in SAMPLE["items"] if x["label"] != "deal"]
        folded = [x for x in rows if kind(x["title"]) == "background"]
        self.assertGreaterEqual(len(folded) / len(rows), 0.9)

    def test_stress_signal_keeps_its_heading(self):
        self.assertEqual(kind("Neocloud defaults on $300 million GPU loan", _signal="stress"), "stress")


class OneWeek(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.result = triage.triage(WEEK, [DDTL, SPACEX])

    def test_nothing_is_lost(self):
        self.assertEqual(sorted(m["url"] for s in self.result for m in s["members"]), sorted(c["url"] for c in WEEK))

    def test_checked_stories_are_whole_and_unmixed(self):
        for label in {c["story"] for c in WEEK if c.get("story")}:
            got = [s for s in self.result if any(m.get("story") == label for m in s["members"])]
            self.assertEqual(len(got), 1, f"{label} is split")
            self.assertEqual({m.get("story") for m in got[0]["members"]}, {label})

    def test_sections(self):
        by = {m["story"]: s["kind"] for s in self.result for m in s["members"] if m.get("story")}
        self.assertEqual(by, {"sharon-ai-brookfield": "deal", "hyundai-kdb": "deal",
                              "anthropic-17bn": "planned", "market-total-232bn": "background"})
        self.assertLessEqual(triage.counts(self.result)["deal"], 5)

    def test_filings_are_never_background(self):
        for s in self.result:
            if any(triage.is_filing(m) for m in s["members"]):
                self.assertNotEqual(s["kind"], "background")

    def test_filing_joins_its_deal(self):
        s = next(s for s in self.result if any(m.get("story") == "sharon-ai-brookfield" for m in s["members"]))
        self.assertEqual([triage.is_filing(f) for f in s["filings"]], [True])

    def test_deals_already_on_the_site(self):
        same = {s["lead"]["name"].split(" - ")[0][:40]: s["match"]["id"] for s in self.result if s["match"]}
        self.assertEqual(same["CoreWeave Closes $4.3 Billion Investment"], "d1")
        self.assertEqual(same["Space company SpaceX raises $44 billion "], "d2")


class HandledLeads(unittest.TestCase):
    def test_report_leaves_out_decided_leads(self):
        import subprocess
        import tempfile
        rows = [{"date": "2026-12-01", "name": f"{n} secures $1bn GPU-backed loan - Blog", "url": f"https://x.example/{n}",
                 "outlet": "Blog", "sources": []} for n in ("Rejected", "Published", "Open")]
        with tempfile.TemporaryDirectory() as d:
            def put(name, obj):
                with open(os.path.join(d, name), "w", encoding="utf-8") as f:
                    json.dump(obj, f)
            put("c.json", rows)
            put("r.json", [stories.lead_key(rows[0])])
            put("db.json", {"deals": [{"name": "A deal", "date": "2026-12", "ver": "REPORTED", "url": rows[1]["url"]}]})
            subprocess.run([sys.executable, os.path.join(ROOT, "prevalidate.py"), "--db", "db.json", "--candidates", "c.json",
                            "--reviewed", "r.json", "--out", "o.json", "--md", "o.md"], cwd=d, check=True, capture_output=True)
            with open(os.path.join(d, "o.json"), encoding="utf-8") as f:
                names = [i["name"] for i in json.load(f)["items"].values()]
        self.assertEqual(names, [rows[2]["name"]])


class OnSite(unittest.TestCase):
    def check(self, name, date, deals=(DDTL,)):
        m = triage.on_site({"name": name, "date": date, "url": "https://x.example/1"}, deals)
        return m and m["id"]

    def test_limits(self):
        self.assertEqual(self.check("CoreWeave closes $4.3bn GPU loan", "2026-12-14"), "d1")
        self.assertIsNone(self.check("CoreWeave closes $2.6bn GPU loan", "2026-12-14"), "other amount")
        self.assertIsNone(self.check("CoreWeave closes $4.3bn GPU loan", "2027-04-14"), "months later")
        self.assertIsNone(self.check("Lambda closes $4.3bn GPU loan", "2026-12-14"), "other company")
        self.assertIsNone(self.check("CoreWeave closes $4.3bn GPU loan", "2026-12-14",
                                     [{**DDTL, "ver": "PENDING REVIEW"}]), "not published")


if __name__ == "__main__":
    unittest.main()
