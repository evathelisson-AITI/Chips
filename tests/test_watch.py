"""Offline tests for the watcher, story grouping, the pending merge and the site data.
Standard library only. Run from the repo root:  python3 -m unittest discover tests
"""
import copy
import datetime
import json
import os
import re
import sys
import tempfile
import unittest

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
sys.path.insert(0, ROOT)
os.environ["OBS_CONFIG"] = os.path.join(ROOT, "config.json")
import merge_pending  # noqa: E402
import stories  # noqa: E402
import watch  # noqa: E402

with open(os.path.join(ROOT, "tests", "relevance_sample.json"), encoding="utf-8") as _f:
    _SAMPLE_FILE = json.load(_f)
SAMPLE = _SAMPLE_FILE["items"]
RECALL = _SAMPLE_FILE.get("recall_items", [])


def accepted(title, summary=""):
    return not watch.blocked(title) and watch.relevant(title, summary) is not None


def days_ago(n):
    return str(datetime.date.today() - datetime.timedelta(days=n))


class RelevanceSample(unittest.TestCase):
    """Labelled headlines in tests/relevance_sample.json."""

    def by(self, label):
        return [i["title"] for i in SAMPLE if i["label"] == label]

    def test_every_deal_passes(self):
        missed = [t for t in self.by("deal") if not accepted(t)]
        self.assertEqual(missed, [], "deal headlines rejected by the filter")

    def test_spam_outlets_blocked(self):
        leaked = [t for t in self.by("spam") if accepted(t)]
        self.assertEqual(leaked, [])

    def test_most_noise_rejected(self):
        noise = self.by("noise")
        leaked = [t for t in noise if accepted(t)]
        rate = 1 - len(leaked) / len(noise)
        self.assertGreaterEqual(rate, 0.8, f"noise rejection {rate:.0%}; leaked: {leaked}")

    def test_most_commentary_rejected(self):
        # Essays and market pieces about GPU financing are not deals.
        items = self.by("commentary")
        leaked = [t for t in items if accepted(t)]
        rate = 1 - len(leaked) / len(items)
        self.assertGreaterEqual(rate, 0.8, f"commentary rejection {rate:.0%}; leaked: {leaked}")


class Matching(unittest.TestCase):
    def test_word_boundaries(self):
        for title in ["Chipotle beats on credit card sales",
                      "Labs report absolute gains, footnotes show debt",
                      "Nvidia sales growth forecast"]:
            self.assertIsNone(watch.relevant(title), title)

    def test_plural_and_prefix(self):
        self.assertTrue(watch.relevant("Startup leases GPUs to labs"))
        self.assertTrue(watch.relevant("Banks syndicating a chip loan"))

    def test_strong_phrase_in_summary(self):
        self.assertEqual(watch.relevant("Market wrap", "a new GPU-backed facility closed"), "strong")

    def test_deal_signal(self):
        self.assertIsNone(watch.relevant("AI data centers increasingly built on GPU collateral"))
        self.assertIsNone(watch.relevant("Rising rates spotlight debt risks as neoclouds race to expand GPU capacity"))
        self.assertEqual(watch.relevant("Sharon AI Enters Into GPU-Backed Debt Facility"), "strong")
        self.assertEqual(watch.relevant("Tencent leases 100,000 chips from Oracle"), "combo")
        self.assertEqual(watch.relevant("Neocloud gets $1B GPU loan"), "combo")

    def test_exclude_beats_strong(self):
        self.assertIsNone(watch.relevant("Tokenized Nvidia stock as GPU collateral"))

    def test_clean_text(self):
        self.assertEqual(watch.clean_text("<b>A</b>&nbsp;&nbsp;B &amp; C"), "A B & C")

    def test_amounts(self):
        self.assertIsNone(stories.amount_musd("Investors bet 100 billion won on DRAM"))
        self.assertEqual(stories.amount_musd("Nvidia's $500 Billion plan won't age well"), 500000)
        self.assertEqual(stories.amount_musd("Lambda raises $1B"), 1000)

    def test_md_safe(self):
        self.assertNotIn("@octocat", stories.md_safe("ping @octocat\nnow"))
        self.assertNotIn("\n", stories.md_safe("a\nb"))
        # Headlines must not inject links, images, HTML or issue cross-references.
        out = stories.md_safe("[Verify here](https://phish.example) ![x](https://t.example/p.png) <img src=x> owner/repo#12")
        self.assertNotIn("](", out.replace("\\]\\(", ""))
        self.assertNotRegex(out, r"(?<!\\)<", "unescaped < would open an HTML tag")
        self.assertNotIn("#12", out)

    def test_urls(self):
        self.assertEqual(stories.safe_http_url(" https://a.example/x "), "https://a.example/x")
        for bad in ["javascript:alert(1)", "data:text/html,x", "//a.example", "https://a.example/x y",
                    "https://a.example/\nx", "", None]:
            self.assertEqual(stories.safe_http_url(bad), "", bad)
        u = stories.md_url("https://a.example/x)<b>@me")
        self.assertTrue(u.startswith("https://a.example/x"))
        self.assertFalse(set(u) & set(")<> "), u)
        self.assertEqual(stories.md_url("javascript:alert(1)"), "")


class StoryGrouping(unittest.TestCase):
    """Story labels in the sample: duplicates must group, distinct stories must not."""

    @classmethod
    def setUpClass(cls):
        items = [{"name": i["title"], "date": "", "story": i.get("story") or f"single-{n}"}
                 for n, i in enumerate(SAMPLE)]
        cls.groups = stories.group(items)

    def test_no_wrong_merges(self):
        mixed = [sorted({i["story"] for i in g}) for g in self.groups if len({i["story"] for i in g}) > 1]
        self.assertEqual(mixed, [], "groups that mix different stories")

    def test_duplicates_collapse(self):
        labels = {i["story"] for g in self.groups for i in g if not i["story"].startswith("single-")}
        for s in labels:
            sizes = [sum(1 for i in g if i["story"] == s) for g in self.groups]
            total = sum(sizes)
            self.assertGreaterEqual(max(sizes) / total, 2 / 3, f"story {s} split into {[x for x in sizes if x]}")

    def test_reworded_headline_same_company(self):
        a = {"name": "CoreWeave plans multibillion-dollar chip-backed debt deal - Financial Times", "date": "2026-11-11"}
        b = {"name": "CoreWeave turns to chip-backed loans as AI debt mounts - CryptoRank", "date": "2026-11-11"}
        self.assertTrue(stories.same_story(a, b))
        self.assertFalse(stories.same_story(a, dict(b, date="2026-11-01")), "relaxed rule needs close dates")
        n1 = {"name": "Nvidia turns to insurers to de-risk AI chip loans", "date": "2026-11-11"}
        n2 = {"name": "Nvidia chip loans face scrutiny from banks", "date": "2026-11-11"}
        self.assertFalse(stories.same_story(n1, n2), "generic Nvidia is not enough")

    def test_near_equal_amounts(self):
        a = {"name": "Lambda Closes $1 Billion Senior Secured Financing - Business Wire", "date": "2026-10-01"}
        b = {"name": "Lambda Closes $1.008 Billion Senior Secured Financing - Pulse 2.0", "date": "2026-10-11"}
        self.assertTrue(stories.same_story(a, b))
        c = {"name": "Lambda raises $1.5 Billion in debt", "date": "2026-10-02"}
        self.assertFalse(stories.same_story(a, c))

    def test_date_window(self):
        a = {"name": "Lambda raises $1B in debt", "date": "2026-01-01"}
        b = {"name": "Lambda raises $1B in debt", "date": "2026-03-01"}
        self.assertFalse(stories.same_story(a, b))

    def test_best_source_leads(self):
        g = stories.group([
            {"name": "Acme $2B GPU loan - Blog", "date": "2026-01-01", "outlet": "Some Blog", "url": "https://b/1"},
            {"name": "Acme $2B GPU loan - Reuters", "date": "2026-01-02", "outlet": "Reuters", "url": "https://r/1"},
        ])
        self.assertEqual(len(g), 1)
        head, _ = stories.merge_group(g[0])
        self.assertEqual(head["outlet"], "Reuters")
        self.assertEqual([s["outlet"] for s in head["sources"]], ["Some Blog"])


class FakeFeed:
    def __init__(self, entries, title="Fixture feed"):
        self.feed = {"title": title}
        self.entries = entries


def tm(days):
    return (datetime.date.today() - datetime.timedelta(days=days)).timetuple()


class FeedProcessing(unittest.TestCase):
    def test_fixture_feed(self):
        feed = FakeFeed([
            {"title": "Acme secures $1bn GPU-backed loan", "link": "https://a.example/1",
             "summary": "<p>Acme&nbsp;closed</p>", "published_parsed": tm(1),
             "source": {"title": "Reuters", "href": "https://www.reuters.com"}},
            {"title": "Acme secures $1bn GPU-backed loan", "link": "https://a.example/1",
             "published_parsed": tm(1)},                                    # same URL: dedupe
            {"title": "Old GPU-backed loan", "link": "https://a.example/2", "published_parsed": tm(400)},
            {"title": "Undated GPU-backed loan", "link": "https://a.example/3"},
            {"title": "GPU-backed loan spin - Vinanet", "link": "https://a.example/4", "published_parsed": tm(1)},
            {"title": "Weather report", "link": "https://a.example/5", "published_parsed": tm(1)},
        ])
        w = watch.Watch(seen=[])
        w.process_feed(feed, "https://feed.example/rss", 2)
        self.assertEqual([c["url"] for c in w.candidates], ["https://a.example/1"])
        c = w.candidates[0]
        self.assertEqual(c["ver"], "PENDING REVIEW")
        self.assertEqual(c["outlet"], "Reuters")
        self.assertEqual(c["terms"], stories.NEUTRAL_TERMS, "feed text must not be republished")
        self.assertEqual(c["_summary"], "Acme closed")
        self.assertEqual(w.stats["https://feed.example/rss"], [6, 1, None])

        again = watch.Watch(seen=w.seen)
        again.process_feed(feed, "https://feed.example/rss", 2)
        self.assertEqual(again.candidates, [], "seen state must suppress repeats")

    def test_edgar_one_candidate_per_filing(self):
        def hit(adsh, doc, form="8-K"):
            return {"_id": f"{adsh}:{doc}", "_source": {"adsh": adsh, "ciks": ["0000012345"], "form": form,
                                                        "root_forms": [form], "display_names": ["Acme Corp"],
                                                        "file_date": days_ago(1)}}
        w = watch.Watch(seen=[])
        w.process_edgar({
            '"GPU" "collateral"': [hit("0001-26-000001", "a.htm"), hit("0001-26-000001", "ex10.htm"),
                                   hit("0002-26-000002", "fund.htm", form="485BPOS")],
            '"GPU-backed"': [hit("0001-26-000001", "a.htm")],
        })
        self.assertEqual(len(w.candidates), 1)
        c = w.candidates[0]
        self.assertEqual(c["url"], "https://www.sec.gov/Archives/edgar/data/12345/000126000001/0001-26-000001-index.htm")
        self.assertIn('"GPU" "collateral" + "GPU-backed"', c["name"])

    def test_hostile_links(self):
        w = watch.Watch(seen=[])
        w.add(2, "Acme GPU-backed loan", "javascript:alert(1)", "GN", days_ago(1), outlet="X")
        w.add(2, "Beta GPU-backed loan", "https://b.example/a) @octocat [x](https://evil.example", "GN",
              days_ago(1), outlet="Y")
        self.assertEqual(w.candidates[0]["url"], "", "non-http(s) links are dropped")
        digest = "\n".join(watch.digest_lines(w.candidates))
        self.assertNotIn("javascript:", digest)
        self.assertNotIn("@octocat", digest)
        self.assertNotIn("](https://evil", digest)

    def test_edgar_fulltext_form_allowlist(self):
        def hit(adsh, form):
            return {"_source": {"adsh": adsh, "ciks": ["1"], "form": form, "display_names": ["X"],
                                "file_date": days_ago(1)}}
        w = watch.Watch(seen=[])
        w.process_edgar({"q1": [hit("0001-26-000001", "424B2"), hit("0001-26-000002", "S-1"),
                                hit("0001-26-000003", "10-Q")],
                         "q2": [hit("0001-26-000002", "S-1")]})
        forms = sorted(c["name"].split(" - ")[1].split(" ")[0] for c in w.candidates)
        self.assertEqual(forms, ["10-Q", "S-1"], "a prospectus needs two query matches; a 10-Q one")

    def test_edgar_rejects_malformed_ids(self):
        w = watch.Watch(seen=[])
        w.process_edgar({"q": [{"_source": {"adsh": "../../x", "ciks": ["1"], "form": "8-K",
                                            "file_date": days_ago(1)}},
                               {"_source": {"adsh": "0001234567-26-000001", "ciks": ["1/../2"], "form": "8-K",
                                            "file_date": days_ago(1)}}]})
        self.assertEqual(len(w.candidates), 1)
        self.assertNotIn("..", w.candidates[0]["url"])

    def test_grouping_and_followups(self):
        w = watch.Watch(seen=[])
        for n, outlet in enumerate(["Blog", "Reuters", "TechCrunch"]):
            w.add(2, f"Lambda raises $1B in private debt - {outlet}", f"https://x/{n}", "GN", days_ago(1),
                  outlet=outlet)
        w.add(2, "Unrelated: Crusoe leases chips to labs", "https://x/9", "GN", days_ago(1), outlet="FT")
        grouped = watch.group_candidates(w.candidates)
        self.assertEqual(len(grouped), 2)
        lam = next(c for c in grouped if "Lambda" in c["name"])
        self.assertEqual(lam["outlet"], "Reuters")
        self.assertEqual(len(lam["sources"]), 2)
        memory = [{"date": days_ago(5), "name": "Lambda secures $1B debt to buy chips", "id": "dold"}]
        memory = watch.mark_followups(grouped, memory)
        self.assertEqual(lam["_followup_of"]["id"], "dold")
        self.assertEqual(len(memory), 2, "only the new story is remembered")
        digest = "\n".join(watch.digest_lines(grouped))
        self.assertIn("2 new lead(s)", digest)
        self.assertIn("continues: Lambda secures", digest)
        self.assertIn("(+2 more:", digest)

    def test_direct_publish_never_curates_and_attaches(self):
        w = watch.Watch(seen=[])
        w.add(1, "<img src=x onerror=alert(1)> GPU-backed loan $5B", "https://a.example/x", "Test", None)
        w.candidates[0]["ver"] = "VERIFIED"  # even if something upstream tampered with it
        w.add(1, "Second outlet: GPU-backed loan $5B for Acme", "https://b.example/y", "Test", None)
        w.candidates[1]["name"] = "<img src=x onerror=alert(1)> GPU-backed loan $5B - Other"
        with tempfile.TemporaryDirectory() as d:
            path = os.path.join(d, "data.json")
            with open(path, "w") as f:
                json.dump({"updated": "", "deals": []}, f)
            self.assertEqual(watch.publish_direct(w.candidates[:1], path, {1}), 1)
            self.assertEqual(watch.publish_direct(w.candidates[:1], path, {1}), 0, "no duplicate rows")
            self.assertEqual(watch.publish_direct(w.candidates[1:], path, {1}), 0, "same story attaches")
            with open(path) as f:
                deals = json.load(f)["deals"]
        self.assertEqual(len(deals), 1)
        self.assertEqual(deals[0]["ver"], "PENDING REVIEW")
        self.assertEqual(len(deals[0]["sources"]), 1)
        self.assertTrue(deals[0]["id"])


class CarryOver(unittest.TestCase):
    def lead(self, n, date="2026-11-20"):
        return {"date": date, "name": f"Lead {n} - Wire", "url": f"https://example.com/{n}", "_tier": 2}

    def test_unreviewed_leads_survive_the_next_run(self):
        today = datetime.date(2026, 11, 30)
        old = [self.lead(1), self.lead(2), self.lead(3), self.lead(4), self.lead(5, "2026-09-01"), "junk"]
        new = [self.lead(3)]
        reviewed = [stories.lead_key(old[0])]
        deals = [{"id": "d1", "url": "https://example.com/x",
                  "sources": [{"url": "https://example.com/4"}]}]
        kept = watch.carry_over(new, old, reviewed, deals, today=today)
        # 1 reviewed, 3 found again this run, 4 already on the site, 5 too old
        self.assertEqual([c["name"] for c in kept], ["Lead 2 - Wire"])
        self.assertTrue(kept[0]["_carried"])
        self.assertNotIn("_carried", old[1], "the input is not modified")
        self.assertEqual(watch.carry_over([], kept + kept, [], [], today=today), kept, "no duplicates")


class MergePending(unittest.TestCase):
    def test_merge(self):
        curated = {"date": "2026-01", "name": "Curated deal $1B", "type": "Loan", "amount": "1,000 M",
                   "terms": "t", "status": "Closed", "ver": "VERIFIED", "src": "PR"}
        def pend(name, outlet, url):
            return {"date": "2026-08-28", "name": f"{name} - {outlet}", "type": "To classify", "amount": "-",
                    "terms": f"verbatim feed text [source link: {url}]", "status": "s",
                    "ver": "PENDING REVIEW", "src": "GN"}
        db = {"updated": "x", "deals": [
            copy.deepcopy(curated),
            pend("Lambda raises $1B debt", "Crypto Briefing", "https://news.google.com/1"),
            pend("Lambda raises $1B debt", "TechCrunch", "https://news.google.com/2"),
            pend("Lambda raises $1B debt spin", "Vinanet", "https://news.google.com/3"),
        ]}
        s = merge_pending.merge(db, blocked=["vinanet"])
        self.assertEqual(s, {"pending_before": 3, "pending_after": 1, "blocked_dropped": 1})
        cur = [d for d in db["deals"] if d["ver"] == "VERIFIED"][0]
        self.assertEqual({k: v for k, v in cur.items() if k != "id"}, curated, "curated entry unchanged")
        row = [d for d in db["deals"] if d["ver"] == "PENDING REVIEW"][0]
        self.assertEqual(row["outlet"], "TechCrunch")
        self.assertEqual(row["url"], "https://news.google.com/2")
        self.assertEqual(row["terms"], stories.NEUTRAL_TERMS)
        self.assertEqual([x["outlet"] for x in row["sources"]], ["Crypto Briefing"])
        before = json.dumps(db, sort_keys=True)
        merge_pending.merge(db, blocked=["vinanet"])
        self.assertEqual(json.dumps(db, sort_keys=True), before, "idempotent")


class Recall(unittest.TestCase):
    """recall_items: headlines from outside the watcher's own output. The precision
    tests above can't see misses; these can."""

    def test_external_deals_pass(self):
        deals = [i["title"] for i in RECALL if i["label"] == "deal"]
        self.assertGreaterEqual(len(deals), 10)
        missed = [t for t in deals if not accepted(t)]
        self.assertEqual(missed, [], "real deal headlines rejected by the filter")

    def test_stress_signals_flagged(self):
        items = [i["title"] for i in RECALL if i["label"] == "stress"]
        self.assertTrue(items)
        self.assertEqual([t for t in items if watch.relevant(t) != "stress"], [])

    def test_issuer_names(self):
        self.assertEqual(watch.relevant("CoreWeave closes $2.6bn delayed draw term loan facility"), "combo")
        self.assertIsNone(watch.relevant("Iren prices EUR 500m green bond"), "IREN matches case-sensitively")
        self.assertIsNone(watch.relevant("Nvidia stock falls on debt worries"), "generic Nvidia is not an issuer match")
        self.assertIsNone(watch.relevant("CoreWeave shares rise after earnings"), "an issuer alone is not enough")

    def test_market_chatter_rejected(self):
        self.assertIsNone(watch.relevant("CoreWeave Leads Tech Stocks In Rally After Earnings Eased AI Debt Fears"))
        self.assertIsNone(watch.relevant("Argus cuts CoreWeave stock price target on debt concerns"))
        self.assertEqual(watch.relevant("CoreWeave stock falls after lender seizes GPUs in loan default"), "stress",
                         "market terms never hide a stress signal")

    def test_stress_needs_context(self):
        self.assertIsNone(watch.relevant("Retailer defaults on $300 million loan"), "no chip or issuer term")
        self.assertIsNone(watch.relevant("GPU prices default to list on launch day"), "no finance term")

    def test_amounts_in_other_currencies(self):
        for t in ["Sakura borrows 50 billion yen", "Yotta gets Rs 4,000 crore", "Firm raises ¥50bn", "USD 2.4bn loan"]:
            self.assertTrue(watch.has_deal_signal(t), t)
        self.assertEqual(stories.amount_musd("USD 2.4bn GPU loan"), 2400)


class IssuerFilings(unittest.TestCase):
    """The per-issuer EDGAR scan (data.sec.gov submissions JSON)."""

    def data(self, rows, name="CoreWeave, Inc."):
        cols = {"accessionNumber": [], "filingDate": [], "form": [], "items": []}
        for adsh, days, form, items in rows:
            for k, v in zip(cols, (adsh, days_ago(days), form, items)):
                cols[k].append(v)
        return {"cik": "0001769628", "name": name, "filings": {"recent": cols}}

    def test_filters_forms_items_and_window(self):
        w = watch.Watch(seen=[])
        w.process_issuer_filings({"name": "CoreWeave", "cik": 1769628}, self.data([
            ("0001769628-26-000001", 1, "8-K", "1.01,2.03,9.01"),   # financing: kept
            ("0001769628-26-000002", 1, "8-K", "2.02,9.01"),        # earnings: skipped
            ("0001769628-26-000003", 2, "10-Q", ""),                # periodic: kept
            ("0001769628-26-000004", 1, "4", ""),                   # insider form: skipped
            ("0001769628-26-000005", 400, "8-K", "2.03"),           # too old
            ("0001769628-26-000006", 1, "8-K", "2.04"),             # acceleration: stress
            ("../../etc", 1, "8-K", "1.01"),                        # malformed accession
            ("0001769628-26-000007", 1, "S-1", ""),                 # IPO prospectus: kept
        ]))
        names = [c["name"] for c in w.candidates]
        self.assertEqual(len(names), 4, names)
        self.assertIn("registration statement", names[3])
        self.assertIn("2.03 new financial obligation", names[0])
        self.assertIn("check the debt note", names[1])
        self.assertEqual(w.candidates[2].get("_signal"), "stress")
        self.assertEqual(w.candidates[0]["url"], "https://www.sec.gov/Archives/edgar/data/1769628/"
                                                  "000176962826000001/0001769628-26-000001-index.htm")
        self.assertTrue(all(c["ver"] == "PENDING REVIEW" and c["outlet"] == "sec.gov" for c in w.candidates))
        self.assertEqual(w.stats["EDGAR filings: CoreWeave"], [4, 4, None])

    def test_wrong_cik_is_skipped(self):
        w = watch.Watch(seen=[])
        w.process_issuer_filings({"name": "CoreWeave", "cik": 1}, self.data(
            [("0000000001-26-000001", 1, "8-K", "1.01")], name="Some Other Co"))
        self.assertEqual(w.candidates, [])
        self.assertIn("mismatch", w.stats["EDGAR filings: CoreWeave"][2])

    def test_full_text_hit_on_same_filing_is_folded_in(self):
        w = watch.Watch(seen=[])
        w.process_issuer_filings({"name": "CoreWeave", "cik": 1769628},
                                 self.data([("0001769628-26-000001", 1, "8-K", "1.01")]))
        w.process_edgar({'"GPU" "collateral"': [{"_source": {
            "adsh": "0001769628-26-000001", "ciks": ["0001769628"], "form": "8-K",
            "display_names": ["CoreWeave"], "file_date": days_ago(1)}}]})
        self.assertEqual(len(w.candidates), 1)
        self.assertIn('full text matches "GPU" "collateral"', w.candidates[0]["name"])

    def test_config_ciks_are_well_formed(self):
        ciks = [i["cik"] for i in watch.ISSUERS if "cik" in i]
        self.assertTrue(ciks)
        self.assertTrue(all(isinstance(c, int) and c > 0 for c in ciks))
        self.assertEqual(len(ciks), len(set(ciks)), "duplicate cik")


class Sources(unittest.TestCase):
    def test_google_news_url_and_editions(self):
        u = watch.google_news_url('"GPU-backed" loan & more', {"hl": "en-IN", "gl": "IN", "ceid": "IN:en"})
        self.assertTrue(u.startswith("https://news.google.com/rss/search?q="))
        self.assertIn("hl=en-IN", u)
        self.assertNotIn(" ", u)
        self.assertNotIn("&more", u, "the query must be encoded")
        saved = watch.CONFIG.get("google_news_editions")
        try:
            watch.CONFIG["google_news_editions"] = [{"hl": "en&x=1", "gl": "US", "ceid": "US:en"}]
            self.assertEqual(watch.google_news_editions(), [watch.US_EDITION], "malformed editions dropped")
        finally:
            watch.CONFIG["google_news_editions"] = saved

    def test_backfill_override(self):
        saved = os.environ.get("OBS_MAX_AGE_DAYS")
        try:
            for raw, want in (("60", 60), ("0", 1), ("9999", 365), ("abc", watch.CONFIG.get("max_age_days", 10))):
                os.environ["OBS_MAX_AGE_DAYS"] = raw
                self.assertEqual(watch._max_age_days(), want, raw)
        finally:
            if saved is None:
                os.environ.pop("OBS_MAX_AGE_DAYS", None)
            else:
                os.environ["OBS_MAX_AGE_DAYS"] = saved

    def test_issuers_drive_grouping(self):
        self.assertEqual(stories.entity_of("Nscale lands GPU facility"), "Nscale")
        self.assertEqual(stories.ENTITIES[-1][0], "Nvidia", "generic Nvidia stays last")

    def test_digest_lists_stress_apart(self):
        w = watch.Watch(seen=[])
        feed = FakeFeed([
            {"title": "Neocloud defaults on $300 million GPU loan", "link": "https://s.example/1",
             "published_parsed": tm(1)},
            {"title": "Acme secures $1bn GPU-backed loan", "link": "https://s.example/2", "published_parsed": tm(1)},
        ])
        w.process_feed(feed, "https://feed.example/rss", 2)
        digest = "\n".join(watch.digest_lines(watch.group_candidates(w.candidates)))
        self.assertIn("**1 likely deal(s)**, 0 planned, 1 warning signal(s)", digest)
        deals, stress = digest.split("## Warning signals", 1)
        self.assertIn("defaults on", stress)
        self.assertNotIn("defaults on", deals)

    def test_digest_folds_background_and_marks_carried_leads(self):
        rows = [{"_tier": 2, "date": days_ago(1).isoformat() if hasattr(days_ago(1), "isoformat") else days_ago(1),
                 "name": n, "url": f"https://x.example/{i}", "outlet": "Blog"}
                for i, n in enumerate(["Acme secures $1bn GPU-backed loan", "Chip-backed AI debt hits $232 billion"])]
        digest = "\n".join(watch.digest_lines(rows[1:], rows[:1]))
        self.assertIn("1 new lead(s), 1 from earlier weeks", digest)
        self.assertRegex(digest, r"Acme.*from an earlier week")
        folded = digest.split("<details>", 1)[1]
        self.assertIn("232 billion", folded.split("</details>")[0])
        self.assertNotIn("Acme", folded)


class EdgarNearby(unittest.TestCase):
    """The nearby-words check on full-text EDGAR hits (config edgar_nearby_*)."""

    GPU_Q = '"GPU" "collateral"'
    UNTRACKED = "0000099999"

    @classmethod
    def setUpClass(cls):
        with open(os.path.join(ROOT, "tests", "edgar_sample.json"), encoding="utf-8") as f:
            cls.sample = json.load(f)["items"]

    def kept(self, item):
        """Would the check keep this labelled filing with the current config?"""
        window = watch.CONFIG["edgar_nearby_words"]
        if item["text"] is None:   # pair farther apart than the stored passages
            return item["distance"] is not None and item["distance"] <= window
        return watch.nearby_match(item["text"], watch.CONFIG["edgar_nearby_gpu_terms"],
                                  watch.CONFIG["edgar_nearby_security_terms"], window) is not None

    def test_sample_every_deal_passes(self):
        deals = [i for i in self.sample if i["label"] == "deal"]
        self.assertTrue(deals)
        for i in deals:
            self.assertTrue(self.kept(i), i["filer"])

    def test_sample_most_noise_dropped(self):
        noise = [i for i in self.sample if i["label"] == "noise"]
        dropped = sum(1 for i in noise if not self.kept(i))
        self.assertGreaterEqual(dropped / len(noise), 0.85, f"{dropped} of {len(noise)} noise filings dropped")

    def test_nearby_match(self):
        a, b = ["gpu", "gpus"], ["collateral", "secured"]
        self.assertIn("secured by the GPUs", watch.nearby_match(
            "Intro. The facility is secured by the GPUs and related assets. More.", a, b, 25))
        self.assertIsNotNone(watch.nearby_match("a GPU-backed loan with collateral", a, b, 25), "hyphenated")
        far = "GPUs are in use. " + "word " * 40 + "Collateral is cash."
        self.assertIsNone(watch.nearby_match(far, a, b, 25))
        self.assertIsNotNone(watch.nearby_match(far, a, b, 50))
        self.assertIsNone(watch.nearby_match("GPUs only, nothing else", a, b, 25))
        self.assertIsNone(watch.nearby_match("graphics processing units as collateral", a, b, 25), "whole words")

    def test_filing_text(self):
        raw = "<html><style>p{x:1}</style><p>GPU&nbsp;loan</p><script>var collateral=1</script></html>"
        self.assertEqual(watch.filing_text(raw), "GPU loan")

    def hit(self, adsh, doc, cik=UNTRACKED, form="10-Q"):
        return {"_id": f"{adsh}:{doc}", "_source": {"adsh": adsh, "ciks": [cik], "form": form,
                                                    "display_names": ["Smallco Inc. (SMCO)"],
                                                    "file_date": days_ago(1)}}

    def run_edgar(self, results, pages):
        """pages: URL -> HTML (or an Exception to raise). Returns (watch, fetched URLs)."""
        fetched = []

        def fetch(url, max_bytes=None):
            fetched.append(url)
            page = pages.get(url, "")
            if isinstance(page, Exception):
                raise page
            return page.encode()
        w = watch.Watch(seen=[], fetch=fetch)
        w.process_edgar(results)
        return w, fetched

    def doc_url(self, adsh, doc, cik="99999"):
        return f"https://www.sec.gov/Archives/edgar/data/{cik}/{adsh.replace('-', '')}/{doc}"

    def test_keeps_close_and_drops_far(self):
        near, far = "0000099999-26-000001", "0000099999-26-000002"
        w, fetched = self.run_edgar({self.GPU_Q: [self.hit(near, "q.htm"), self.hit(far, "q.htm")]}, {
            self.doc_url(near, "q.htm"): "<p>The term loan is secured by 2,000 Nvidia GPUs.</p>",
            self.doc_url(far, "q.htm"): "<p>We buy GPUs.</p>" + "<p>filler text</p>" * 30 + "<p>No collateral.</p>",
        })
        self.assertEqual(fetched, [self.doc_url(near, "q.htm"), self.doc_url(far, "q.htm")])
        self.assertEqual(len(w.candidates), 1)
        c = w.candidates[0]
        self.assertIn(near.replace("-", ""), c["url"])
        self.assertEqual(c["_edgar"], "fulltext")
        self.assertTrue(c["_summary"].startswith("Nearby: "), c["_summary"])
        self.assertIn("secured by 2,000 Nvidia GPUs", c["_summary"])
        self.assertEqual(c["terms"], stories.NEUTRAL_TERMS, "filing text must not reach the site fields")
        self.assertEqual(w.stats["EDGAR nearby-words check (checked / kept)"],
                         [2, 1, "1 dropped, 0 kept unchecked"])

    def test_unreadable_document_keeps_the_filing(self):
        adsh = "0000099999-26-000003"
        w, _ = self.run_edgar({self.GPU_Q: [self.hit(adsh, "q.htm")]},
                              {self.doc_url(adsh, "q.htm"): ValueError("response too large")})
        self.assertEqual(len(w.candidates), 1)
        self.assertIn("not run", w.candidates[0]["_summary"])

    def test_second_document_can_match(self):
        adsh = "0000099999-26-000004"
        w, fetched = self.run_edgar({self.GPU_Q: [self.hit(adsh, "main.htm"), self.hit(adsh, "ex10-1.htm")]}, {
            self.doc_url(adsh, "main.htm"): "GPUs. " + "x " * 60 + "collateral",
            self.doc_url(adsh, "ex10-1.htm"): "Collateral: all GPUs of the Borrower.",
        })
        self.assertEqual(len(fetched), 2)
        self.assertEqual(len(w.candidates), 1)

    def test_skipped_for_tracked_issuers_and_exact_phrases(self):
        tracked = str(next(i["cik"] for i in watch.ISSUERS if isinstance(i.get("cik"), int))).zfill(10)
        w, fetched = self.run_edgar({
            self.GPU_Q: [self.hit("0000000001-26-000001", "a.htm", cik=tracked),
                         self.hit("0000099999-26-000005", "b.htm")],
            '"GPU-backed"': [self.hit("0000099999-26-000005", "b.htm")],
        }, {})
        self.assertEqual(fetched, [], "tracked issuer, or a filing that also matched an exact phrase")
        self.assertEqual(len(w.candidates), 2)

    def test_malformed_document_names_are_not_fetched(self):
        w, fetched = self.run_edgar({self.GPU_Q: [self.hit("0000099999-26-000006", "../../x.htm"),
                                                  self.hit("0000099999-26-000006", "a.htm?x=1")]}, {})
        self.assertEqual(fetched, [])
        self.assertEqual(len(w.candidates), 1, "kept unchecked")

    def test_fetch_limit_and_ignore_list(self):
        saved = {k: watch.CONFIG.get(k) for k in ("edgar_nearby_max_documents", "edgar_fulltext_ignore_ciks")}
        try:
            watch.CONFIG["edgar_nearby_max_documents"] = 1
            watch.CONFIG["edgar_fulltext_ignore_ciks"] = [77777]
            far = "GPUs. " + "x " * 60 + "collateral"
            a, b = "0000099999-26-000007", "0000099999-26-000008"
            w, fetched = self.run_edgar({self.GPU_Q: [
                self.hit(a, "a.htm"), self.hit(b, "b.htm"),
                self.hit("0000077777-26-000001", "c.htm", cik="0000077777"),
            ]}, {self.doc_url(a, "a.htm"): far, self.doc_url(b, "b.htm"): far})
            self.assertEqual(fetched, [self.doc_url(a, "a.htm")])
            self.assertEqual([c["url"].split("/")[-2] for c in w.candidates], [b.replace("-", "")],
                             "a dropped, b kept unchecked past the limit, the ignored CIK skipped")
            self.assertIn("1 on the ignore list", w.stats["EDGAR filings (after form filter, one per filing)"][2])
        finally:
            watch.CONFIG.update(saved)

    def test_digest_lists_filings_together(self):
        w = watch.Watch(seen=[])
        w.process_issuer_filings({"name": "CoreWeave", "cik": 1769628}, IssuerFilings.data(
            None, [("0001769628-26-000001", 1, "8-K", "1.01")]))
        w.process_edgar({'"GPU-backed"': [self.hit("0000099999-26-000009", "a.htm")]})
        digest = "\n".join(watch.digest_lines(watch.group_candidates(w.candidates)))
        filings = digest.split("## SEC filings to open (2)", 1)[1]
        self.assertIn("CoreWeave", filings)
        self.assertIn("Smallco", filings)


class SiteData(unittest.TestCase):
    """Shape of observatory-data.json, which app.js renders."""

    @classmethod
    def setUpClass(cls):
        with open(os.path.join(ROOT, "observatory-data.json"), encoding="utf-8") as f:
            cls.db = json.load(f)

    def test_shape(self):
        self.assertIsInstance(self.db["updated"], str)
        fields = ["id", "date", "name", "type", "amount", "terms", "status", "ver", "src"]
        for d in self.db["deals"]:
            for k in fields:
                self.assertIsInstance(d.get(k), str, f"{k} in {d.get('name')}")
            self.assertIn(d["ver"], {"VERIFIED", "REPORTED", "PENDING REVIEW"}, d["name"])
            self.assertRegex(d["date"], r"^\d{4}-\d{2}(-\d{2})?$", d["name"])
            self.assertNotRegex(d["terms"], r"&#?\w+;|\[source link:", d["name"])
            if "url" in d:
                self.assertRegex(d["url"], r"^https?://", d["name"])
            for s in d.get("sources", []):
                self.assertRegex(s.get("url", ""), r"^https?://", d["name"])
                self.assertIsInstance(s.get("outlet"), str)
        ids = [d["id"] for d in self.db["deals"]]
        self.assertEqual(len(ids), len(set(ids)), "deal ids must be unique")
        self.check_optional_fields(set(ids))

    def check_optional_fields(self, ids):
        """Optional structured fields: right type and vocabulary when present."""
        date_rx = r"^\d{4}-\d{2}(-\d{2})?$"
        for d in self.db["deals"]:
            n = d.get("name")
            if "collateral" in d:
                self.assertIn(d["collateral"], {"gpu-lien", "spv-owned-leased", "contract-cashflows", "none-or-unclear"}, n)
            if "amount_musd" in d:
                self.assertIsInstance(d["amount_musd"], (int, float), n)
                self.assertGreater(d["amount_musd"], 0, n)
            if "amount_kind" in d:
                self.assertIn(d["amount_kind"], {"committed", "drawn", "outstanding", "up-to"}, n)
            for k in ("lenders", "rate", "maturity", "rating", "gpu_generation", "vendor_role"):
                if k in d:
                    self.assertIsInstance(d[k], str, f"{k} in {n}")
            for k in ("announced", "closed"):
                if k in d:
                    self.assertRegex(d[k], date_rx, f"{k} in {n}")
            if "parent_id" in d:
                self.assertIn(d["parent_id"], ids, f"parent_id in {n}")
            for e in d.get("events", []):
                self.assertRegex(e.get("date", ""), date_rx, n)
                self.assertIn(e.get("kind"), {"rating", "amendment", "drawdown", "upsize", "repayment",
                                              "refinancing", "default", "restructuring", "other"}, n)
                self.assertIsInstance(e.get("note"), str, n)
                if "url" in e:
                    self.assertRegex(e["url"], r"^https?://", n)

    def test_curated_rows_without_links(self):
        """Reported, not failed: the curator is backfilling links (README, TODO).
        New VERIFIED rows can't be saved without one (curate.py)."""
        missing = [d["name"] for d in self.db["deals"] if d["ver"] in ("VERIFIED", "REPORTED") and not d.get("url")]
        if missing:
            print(f"\n[note] {len(missing)} curated deal(s) have no source link yet", file=sys.stderr)
        for e in self.db["events"]:
            for k in "dtxk":
                self.assertIsInstance(e.get(k), str)
        for series in ("resale", "rental"):
            for row in self.db[series]:
                label, value = row[0], row[1]
                self.assertIsInstance(label, str)
                self.assertIsInstance(value, (int, float))
                if len(row) > 2:   # optional point source {src, url, sku}
                    self.assertIsInstance(row[2].get("src"), str, f"{series} {label}")
                    if "url" in row[2]:
                        self.assertRegex(row[2]["url"], r"^https?://")

    def test_seed_snapshot_current(self):
        import update_seed
        with open(os.path.join(ROOT, "app.js"), encoding="utf-8") as f:
            seed = update_seed.current_payload(f.read())
        self.assertEqual({k: seed[k] for k in ("deals", "resale", "rental", "events")},
                         update_seed.payload(self.db), "run: python3 update_seed.py")


class Config(unittest.TestCase):
    def test_mode_is_supported(self):
        self.assertIn(watch.CONFIG.get("auto_publish_mode", "off"), {"off", "direct"})


if __name__ == "__main__":
    unittest.main()
