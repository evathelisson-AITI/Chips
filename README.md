# Chip-Backed Finance Observatory

**An open database of debt secured by AI chips.** It records who borrows against GPUs, who lends, on what terms, and how we know.

**[Open the observatory →](https://chips-sigma.vercel.app/)**

A project of the AI Transparency Institute, a non-profit organization.

## Why it exists

AI companies now borrow billions against the chips they buy. These loans are leased, syndicated, rated and resold, so the risk can end up with insurers and pension funds. The collateral is unusual: it loses value each time a new chip generation arrives, on a schedule set by the company that sells the chips and often supports the financing.

No systematic public dataset existed. This one is built in the open, before the asset class is first tested.

## What you will find

| Section | Content |
|---|---|
| **Deal tracker** | Loans, leases, bonds and securitizations since August 2023, each with its source and a verification flag |
| **GPU collateral price index** | Indicative resale and rental prices for the Nvidia H100 |
| **Event calendar** | Chip announcements and financing events, past and expected |
| **Holdings map** | Who ultimately holds the risk (in progress) |

## How to read the data

Every published deal is approved by a person, never by the software, and carries one of two flags:

- **VERIFIED**: checked against a primary source, such as a regulatory filing or the issuer's own press release.
- **REPORTED**: known from press coverage only.

**Counted as chip-backed debt**, whatever the chip brand:

- loans and notes secured by AI chips or AI servers
- vehicles that own chips and lease them out

**Listed separately and not counted:** vendor commitments and guarantees, financings backed only by compute contracts, and corporate debt with no stated chip collateral.

Please keep in mind:

- Amounts are headline figures as announced, not outstanding balances. Some deals are still in preparation; check the status.
- Entries marked "not yet classified" are counted until their collateral is confirmed.
- Some older entries do not have a source link yet.
- The database covers deals found in public sources. It is not complete.

## Use the data

Everything is in one file, [`observatory-data.json`](observatory-data.json):

```python
import json
from urllib.request import urlopen

URL = "https://raw.githubusercontent.com/evathelisson-AITI/Chips/main/observatory-data.json"
deals = json.load(urlopen(URL))["deals"]

for d in deals:
    print(d["date"], d["ver"], d["amount"], d["name"])
```

The fields are described in [MAINTAINING.md](MAINTAINING.md#deal-fields).

**Suggested citation**

> AI Transparency Institute (2026). *Chip-Backed Finance Observatory* [Data set]. https://chips-sigma.vercel.app/ (accessed DD Month YYYY).

The data changes often, so please include the access date. Companion research: E. Thelisson, *Silicon as Collateral: Vendor-Supported Chip-Backed Debt and the Financing of the AI Buildout*, working paper, 2026.

## How it works

1. **Search.** Every Monday, a program scans SEC filings, press-release wires, the Financial Times and Google News.
2. **Sort.** It groups repeated stories and puts likely deals first.
3. **Check.** A curator opens the source, then marks the deal VERIFIED or REPORTED, or rejects it.
4. **Publish.** The website updates within minutes. Every change is visible in this repository's history.

## Contribute

- **Suggest a missing deal or a correction:** [open an issue](https://github.com/evathelisson-AITI/Chips/issues/new) with a link to the source, or write to contact@aitransparencyinstitute.com. Filings and company press releases help most.
- **Work on the code:** start with [MAINTAINING.md](MAINTAINING.md), then run the tests:

  ```
  python3 -m unittest discover tests && node tests/test_render.mjs
  ```

- **Report a security problem:** see [SECURITY.md](SECURITY.md). Please do not open a public issue.

## Independence

The Institute takes no positions in, and accepts no funding from, the firms whose transactions are documented here. The observatory is a research tool and gives no investment, legal or accounting advice.

## License

- **Code:** [Apache License 2.0](LICENSE)
- **Data and site content:** [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). You may reuse them if you credit the AI Transparency Institute.
