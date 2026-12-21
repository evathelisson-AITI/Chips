# Maintaining the observatory

How the pipeline, the weekly review and the data file work. For what the project is and how to use the data, see [README.md](README.md). First-time setup of the online review page: [CURATOR_SETUP.md](CURATOR_SETUP.md). Rules for coding agents: [AGENTS.md](AGENTS.md).

## How it works

```
 sources ──► watch.py ──► candidates.json / DIGEST.md ──► GitHub issue ──► curator ──► observatory-data.json ──► site
 (EDGAR, press wires,     (filters, groups duplicates     (prevalidate.py adds         (adds real deals by hand,
  FT, Google News)         into stories)                   suggestions)                 VERIFIED or REPORTED)
```

- **Site**: `index.html` + `app.js`, static, no build step. Vercel deploys from `main`. The page loads `observatory-data.json` at every visit. If that fails, it shows an embedded snapshot with a notice.
- **Registry**: only entries a curator marked `VERIFIED` (primary source) or `REPORTED` (press only) are counted and shown in the deal table. Older machine-collected `PENDING REVIEW` leads are listed apart, uncounted, until the curator reviews them.
- **Source watch**: `.github/workflows/watch.yml` runs every Monday at 07:00 UTC, or by hand from the Actions tab. It does not change the site data (`auto_publish_mode: "off"` in `config.json`). It opens an issue that lists every open lead, one line per story, with likely deals first and background folded. Opening it closes the previous weekly issue, so at most one is open; issues opened by people are never touched.

## Curation routine
**On the website (no install):** open https://chips-sigma.vercel.app/curator/ and log in with the curator password. It is the same page as the local tool below, but every button saves straight to `main` as one commit (`Curator: …`), and the site updates about a minute later. Undo reverts the last save as long as nothing was committed after it. One-time setup: see `CURATOR_SETUP.md`.

**Locally (fallback):**
1. Pull the latest `main` (the watch run commits new leads to `candidates.json`). Leads you have not approved or rejected stay in the file for up to 60 days, marked `_carried`, so nothing is lost if you skip a week; the review issue lists them too, marked "from an earlier week".
2. Run `python3 curate.py`. It opens a review page at http://127.0.0.1:8765 that lists the new leads and the `PENDING REVIEW` rows, with the `prevalidate.py` suggestions and links to look for a primary source.
3. Leads come sorted (`triage.py`): likely deals, planned, warning signals, SEC filings to open, probably already on the site, and background (folded). One card is one story, so a decision covers all its articles. Open the source, then click one button:
   - **VERIFIED** (you read the filing or the issuer's own release) or **REPORTED** (press only) shows a summary filled in by `autofill.py`. Compare it with the source, then publish. If something required is missing, the form opens and says what. The flag is never prefilled. To make the guesses better, add known lenders to `known_lenders` in `config.json` and known primary sources to `primary_hints.json`.
   - **Not a deal** hides the lead (remembered in `state/reviewed.json`).
   - **Clear all background leads** hides the whole background section in one change.
   - Every change can be undone from the message at the bottom of the page.
   - **+ Add a deal by hand** is for deals you found yourself. On the **Published** tab, click VERIFIED or REPORTED to change a deal's flag, or edit or remove the deal.

   The page also refreshes the fallback snapshot in `app.js`, so you don't run `update_seed.py` yourself.
4. Stop the tool (Ctrl+C), run the checks and commit:
   ```
   python3 -m unittest discover tests && node tests/test_render.mjs
   git add observatory-data.json app.js state/reviewed.json && git commit -m "Curate deals"
   ```

To edit by hand instead, add an entry to `deals` in `observatory-data.json`:
```json
{"id": "d-coreweave-ddtl6", "date": "2026-11", "name": "…", "type": "GPU-backed loan",
 "amount": "2,000 M", "terms": "…", "status": "Closed", "ver": "VERIFIED",
 "src": "CoreWeave press release, 11/2026", "url": "https://…"}
```
Each `id` must be unique. Then run `python3 update_seed.py` and the checks.

### Deal fields
Required: `id`, `date`, `name`, `type`, `amount` (display text), `terms`, `status`, `ver`, `src`. A `VERIFIED` deal needs a `url` to the primary source (the curator page enforces this).

Optional structured fields, set in the curator page under "Structured details". They drive the counts and totals:

| Field | Meaning |
|---|---|
| `collateral` | `gpu-lien` (lien on GPUs/servers) or `spv-owned-leased` (chips owned by a vehicle and leased out) are **counted**. `contract-cashflows` (backed by compute contracts, not chips) and `none-or-unclear` (vendor commitments, corporate debt) are listed apart as related financings and **not counted**. Missing = counted, shown as "not yet classified". |
| `amount_musd` | Headline amount in USD millions, as a number. Only this field is summed on the site. |
| `amount_kind` | `committed`, `drawn`, `outstanding` or `up-to` |
| `lenders`, `rate`, `maturity`, `rating`, `gpu_generation`, `vendor_role` | short text |
| `announced`, `closed` | `YYYY-MM-DD` (day precision helps event studies) |
| `parent_id` | `id` of the deal this one upsizes, refinances or adds a tranche to |
| `events` | later history, edited by hand: `[{"date", "kind", "note", "url"}]`, `kind` one of `rating`, `amendment`, `drawdown`, `upsize`, `repayment`, `refinancing`, `default`, `restructuring`, `other` |

Price series rows may carry their source as a third element: `["2026-Q2", 8000, {"src": "…", "url": "https://…", "sku": "H100 SXM"}]`. The site lists point sources under each chart and plots points on a real time axis.

## Configuration (`config.json`)
- Terms: `strong_phrases`, `tech_terms`, `context_terms`, `finance_terms`, `strong_finance_terms`, `exclude_terms`. A name from `issuers` in a headline counts like a tech term, because companies write "CoreWeave closes $2.6bn loan", not "GPU". A headline must also show a deal signal, either an amount or one of `deal_verbs` (secures, closes, provides, leases, …), so commentary about GPU financing is dropped. `market_terms` (stock, shares, earnings, …) reject the loose combo matches. `stress_terms` (default, seized, downgrade, covenant, …) next to a chip/issuer term and a finance term are kept without a deal signal and listed under "Warning signals". Matching is whole-word, plurals are automatic, and a trailing `*` makes a prefix. After changing terms, run the tests: every real deal in `tests/relevance_sample.json` (`items` and `recall_items`) must still pass.
- `issuers`: the companies we track (`name`, `aliases`, `cik`, `match_case`, `generic`). With a `cik`, the watcher reads the company's EDGAR filing list: 8-Ks with an item in `edgar_8k_items` (1.01 agreement, 2.03 new obligation, 2.04 acceleration, 2.06 impairment), periodic reports (`edgar_periodic_forms`; their debt notes list every facility) and IPO registration statements (`edgar_registration_forms`). A CIK whose EDGAR name doesn't match is skipped and reported in the digest. Check a new CIK at sec.gov before adding it.
- EDGAR full-text noise filter: a two-term query such as `"GPU" "collateral"` matches any filing that has both words anywhere. For hits from companies not in `issuers` whose only matches are `edgar_nearby_queries`, the watcher opens the matched document and keeps the filing only if a word from `edgar_nearby_gpu_terms` is within `edgar_nearby_words` words of one from `edgar_nearby_security_terms` (the passage goes into `candidates.json` `_summary`; a document it cannot read is kept unchecked; at most `edgar_nearby_max_documents` fetches per run). `edgar_fulltext_ignore_ciks` drops full-text hits from companies that keep matching without being relevant. The digest lists all filings under "SEC filings to open". After changing these terms, re-measure `tests/edgar_sample.json` (labelled filings; every `deal` must still pass).
- Sources: `tier1_edgar_queries` (full-text search; + `edgar_fulltext_forms`, `edgar_min_queries_other_forms`, `edgar_exclude_forms`, `edgar_max_hits`), `tier1_press_release_feeds` (Nvidia newsroom), `tier1_google_news_queries` (press-release wires, rating agencies), `tier2_ft_feeds`, `tier2_google_news_queries` (run once per entry in `google_news_editions`), `tier3_extra_rss`. Outlets in `blocked_sources` are skipped.
- `auto_publish_mode`: `off` (recommended) or `direct` (adds `PENDING REVIEW` rows to the site data, attaching duplicates to existing rows).

### Backfill
The watcher only looks back `max_age_days` (14). After a pause, run it once with a longer window: Actions → Observatory source watch → Run workflow → `max_age_days` = e.g. 60 (locally: `OBS_MAX_AGE_DAYS=60 python3 watch.py`, in a copy of the repo).

## Files
| File | Purpose |
|---|---|
| `index.html`, `app.js`, `styles.css` | the site; `app.js` escapes all data and holds the fallback snapshot |
| `observatory-data.json` | the data: `updated`, `deals`, `resale`, `rental`, `events` |
| `vercel.json` | security headers (CSP allows only same-origin scripts and styles, HSTS, COOP/CORP) |
| `requirements-watch.in`, `requirements-watch.txt` | watcher dependencies; `.txt` is the hash-pinned lock |
| `watch.py` | source watch |
| `stories.py` | shared helpers: outlet, source tier, story grouping |
| `prevalidate.py`, `primary_hints.json` | suggestions for the curator (never changes data) |
| `merge_pending.py` | folds duplicate `PENDING REVIEW` rows into one row with a `sources` list |
| `update_seed.py` | regenerates the fallback snapshot in `app.js` |
| `curate.py`, `curator/` | review page for the curator (approve, reject, edit deals); `python3 curate.py` runs it locally |
| `curator_web.py`, `api/curator.py` | the same page on the live site at `/curator/`: password login, saves by committing to GitHub (setup: `CURATOR_SETUP.md`) |
| `state/reviewed.json` | watch leads the curator rejected or already handled |
| `state/seen.json`, `state/stories.json` | watcher memory: articles seen, stories seen (60 days) |
| `tests/` | offline tests (Python stdlib, Node) |

## Run locally
```
python3 -m http.server 8000            # http://localhost:8000
pip install --require-hashes -r requirements-watch.txt
python3 watch.py                       # network; updates state/ and the digest
```
Running `watch.py` locally marks articles as seen, so the scheduled run won't report them again. To experiment, run it in a copy of the repo.
