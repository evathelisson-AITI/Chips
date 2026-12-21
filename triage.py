"""
Sorts the open leads so the curator sees the few that matter first. Every lead stays
visible; this only decides the order and the heading. Used by the curator page
(curate.py), the weekly digest (watch.py) and the title of the weekly issue.

Sections, in this order:
  deal        a company borrowed or leased against chips (signed, closed, priced)
  planned     the same, but only in talks or being marketed
  stress      a default, seizure, downgrade or bankruptcy signal
  filing      an SEC filing: the headline says nothing, so it has to be opened
  published   looks like a deal that is already on the site
  background  market totals, commentary, stock news

Suggestions only: nothing here sets `ver`, rejects a lead or touches the site data.
Standard library only.
"""
import json
import re
import sys

import stories

ORDER = ("deal", "planned", "stress", "filing", "published", "background")
LABELS = {
    "deal": "Likely deals", "planned": "Planned, not signed yet", "stress": "Warning signals",
    "filing": "SEC filings to open", "published": "Probably already on your site",
    "background": "Background, probably not deals",
}

CHIP = re.compile(r"\b(?:gpu|chip|tpu|server|accelerator|processor|blackwell|gb[23]00|[bh][1-3]00|nvidia|ai factory|compute|data cent(?:er|re))s?\b", re.I)
DEBT = re.compile(r"\b(?:loans?|debt|financing|facility|credit|notes|bonds?|leas(?:e|es|ed|ing)|leaseback|securiti[sz]ation|"
                  r"abs|borrow\w*|ddtl|spv|lend\w*|raises?|ratings?|tranche)\b", re.I)
DONE = re.compile(r"\b(?:secur(?:es|ed)|clos(?:es|ed)|completes?d?|rais(?:es|ed)|sign(?:s|ed)|inks?|inked|lands?|landed|"
                  r"obtain(?:s|ed)|arrang(?:es|ed)|borrow(?:s|ed)|provid(?:es|ed)|back(?:s|ed)|commit(?:s|ted)|enters? into|"
                  r"pric(?:es|ed)|upsiz(?:es|ed)|refinanc(?:es|ed)|leas(?:es|ed)|leads?|led|anchors?|issu(?:es|ed)|makes|"
                  r"assigns?|rates|expands|gets|wins|agrees)\b", re.I)
PLAN = re.compile(r"\b(?:talks?|plans?|planning|weighs?|eyes|seeks?|considers?|explor(?:es|ing)|mulls?|markets|launches|"
                  r"to raise|to borrow|preparing|nears|speeds|expects? to rate|increases .{0,20}plan)\b", re.I)
TALK = re.compile(r"\?|\bexplained|\bgamble|\bblind spots|won.t age|\breality|\bhow (?:is|to|\w+,)|\bwhy\b|\bwhen (?:gpus|compute)|"
                  r"\b(?:top|best) .{0,20}stocks|\brisks?\b|\bcrisis|\brecap\b|\bstocks?\b|\bshares\b|\bpioneer|\bshifts?\b|"
                  r"\bboom\b|\bcould\b|\bmay need|\bred flag|\bwarn|\bsays\b|\bceo\b|\bflags\b|\bmodel for\b|\bpauses?\b|"
                  r"\byear of the\b|\bis coming\b|\breal loser|\bcredit market\b|\breshape|\btighte[nr]|\bshorten|\bforce\b|"
                  r"\bmaturities down\b|-year (?:chip )?(?:loan )?terms|\bsqueeze\b|\bdoubt|\bsubstack|\badvances financing strategy|"
                  r"\bmarket on\b|\byields on\b|\bstrategy\b|\bdecided\b|\bmost of\b", re.I)
# Renting power and floor space ("590 MW leased") is not a financing of chips.
SITE_LEASE = re.compile(r"\bMW\b|megawatt", re.I)
CHIP_WORD = re.compile(r"\b(?:gpu|chip)s?\b", re.I)
CLOSE_DAYS, DEAL_DAYS = 3, 45
AGREEMENT = re.compile(r"\b8-K\b.*\b(?:1\.01|2\.03)\b")


def is_filing(c):
    return stories.outlet_of(c) == "sec.gov"


def _days(a, b):
    a, b = stories._date(a), stories._date(b)
    return abs((a - b).days) if a and b else 9999


def _titles(c):
    return [c.get("name", "")] + [s.get("title", "") for s in c.get("sources") or [] if isinstance(s, dict)]


def classify(c):
    """(kind, reason) from the headline alone. See the module text for the kinds."""
    if is_filing(c):
        return "filing", "The headline can't say what was signed. Open the filing and look for a loan secured by GPUs."
    title = stories.headline(c.get("name", ""))
    if stories.market_total(title):
        return "background", "The size of the whole market, not one deal."
    if c.get("_signal") == "stress":
        return "stress", "A default, downgrade or bankruptcy signal. Record it only if a lender or company acted."
    if TALK.search(title):
        return "background", "Commentary or market news, no new financing in the headline."
    if SITE_LEASE.search(title) and not CHIP_WORD.search(title):
        return "background", "A data-centre lease (power and space), not chips."
    named = stories.entity_of(title) or CHIP.search(title)
    if not (named and DEBT.search(title)):
        return "background", "No chip financing in the headline."
    if PLAN.search(title):
        return "planned", "Reported as planned or in talks. Leave it here until it is signed, or record it as REPORTED."
    if DONE.search(title) or stories.amount_musd(title):
        return "deal", "The headline describes one financing."
    return "background", "No transaction in the headline."


def _borrower(d):
    # Published names read "SpaceX — USD 44bn GPU lease financing (Apollo, Goldman Sachs)":
    # the company is in front of the dash, lenders come after it.
    name = d.get("name", "")
    return stories.entity_of(re.split(r"\s[—–]\s", name)[0]) or stories.entity_of(name)


def on_site(c, deals):
    """The published deal this story looks like: same company, close amount and date.
    Only a suggestion: a company can sign two similar loans in a row."""
    entity = next((e for e in map(stories.entity_of, _titles(c)[:1]) if e), None)
    if entity in (None, "Nvidia"):
        return None
    amounts = stories.amounts_musd(c.get("name", ""))
    best = None
    for d in deals:
        if d.get("ver") not in ("VERIFIED", "REPORTED") or _borrower(d) != entity:
            continue
        days = min(_days(c.get("date"), d.get(k)) for k in ("date", "announced", "closed"))
        if is_filing(c) or not amounts:   # no amount to compare: only a very close date counts
            if is_filing(c) and not AGREEMENT.search(c.get("name", "")) or days > CLOSE_DAYS:
                continue
            gap = 0
        else:
            known = d.get("amount_musd") or stories.amount_musd("$" + str(d.get("amount", "")).replace(" M", "M"))
            if not known or days > DEAL_DAYS:
                continue
            gap = min(abs(a - known) / max(a, known) for a in amounts)
            if gap > 0.1:
                continue
        if best is None or (gap, days) < best[0]:
            best = ((gap, days), d)
    return best[1] if best else None


def triage(leads, deals=()):
    """Group the open leads into stories and sort them. Returns a list of
    {kind, reason, lead, members, filings, match}: `lead` is the best-sourced article,
    `members` all leads of the story, `filings` the SEC filings folded into it."""
    news = [c for c in leads if not is_filing(c)]
    filings = [c for c in leads if is_filing(c)]
    out = []
    for members in stories.group(sorted(news, key=lambda c: c.get("date", ""))):
        found = [(ORDER.index(classify(m)[0]), i, m) for i, m in enumerate(members)]
        kind_i, _, lead = min(found, key=lambda t: t[:2])
        kind, reason = classify(lead)
        # One signed deal among comments on it is still a deal, but not the other way round:
        # a stress signal or a market total keeps its own heading.
        match = next((d for d in (on_site(m, deals) for m in members) if d), None)
        if match and kind in ("deal", "planned", "background"):
            kind, reason = "published", "Same company, similar amount and date as a deal you already published."
        out.append({"kind": kind, "reason": reason, "lead": lead, "members": members, "filings": [], "match": match})
    batches = {}   # one form filed several times on a day (prospectus supplements) is one item
    for f in filings:
        batches.setdefault((f.get("name"), f.get("date")), []).append(f)
    for batch in batches.values():
        f = batch[0]
        entity = stories.entity_of(f.get("name", ""))
        story = next((s for s in out if s["kind"] == "deal" and entity not in (None, "Nvidia")
                      and AGREEMENT.search(f.get("name", ""))
                      and stories.entity_of(s["lead"].get("name", "")) == entity
                      and _days(f.get("date"), s["lead"].get("date")) <= CLOSE_DAYS), None)
        if story:
            story["filings"] += batch
            story["members"] = story["members"] + batch
            continue
        match = on_site(f, deals)
        kind, reason = classify(f)
        if match:
            kind, reason = "published", "Filed within days of a deal you already published. It is probably the filing for it."
        out.append({"kind": kind, "reason": reason, "lead": f, "members": batch, "filings": [], "match": match})
    out.sort(key=lambda s: s["lead"].get("date", ""), reverse=True)
    out.sort(key=lambda s: ORDER.index(s["kind"]))
    return out


def counts(result):
    return {k: sum(1 for s in result if s["kind"] == k) for k in ORDER}


def open_leads(candidates, reviewed, deals):
    """The leads the curator has not handled yet (same rule as the curator page)."""
    known = {d.get("url") for d in deals} | {s.get("url") for d in deals for s in d.get("sources") or []
                                             if isinstance(s, dict)}
    known.discard(None)
    done = set(reviewed)
    return [c for c in candidates if isinstance(c, dict) and stories.lead_key(c) not in done
            and c.get("url") not in known]


def _load(path, default):
    try:
        with open(path, encoding="utf-8") as f:
            return json.load(f)
    except (OSError, ValueError):
        return default


def main():
    """Prints the title of the weekly issue (numbers only, no feed text)."""
    stories.add_entities(_load("config.json", {}).get("issuers"))
    deals = _load("observatory-data.json", {}).get("deals", [])
    result = triage(open_leads(_load("candidates.json", []), _load("state/reviewed.json", []), deals), deals)
    n = counts(result)
    if "--list" in sys.argv:
        for s in result:
            print(f"{s['kind']:10} x{len(s['members'])} {s['lead'].get('date')} {s['lead'].get('name')[:110]}"
                  + (f"  == {s['match']['name'][:50]}" if s["match"] else ""))
            if "--all" in sys.argv:
                for m in s["members"]:
                    print("              .", m.get("name")[:130])
    print(f"{n['deal']} likely deal(s), {n['planned']} planned, {n['filing']} filing(s) to open")


if __name__ == "__main__":
    main()
