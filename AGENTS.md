# AGENTS.md

Chip-Backed Finance Observatory (AI Transparency Institute): a static site plus a Python feed watcher. Deployed at https://chips-sigma.vercel.app/ (Vercel deploys from git, static, no build step). See MAINTAINING.md for the pipeline, curation routine and file list.

## Key facts
- `index.html` has no inline script or style; all JS is in `app.js`, all CSS in `styles.css`. `vercel.json` sets a CSP that allows only same-origin scripts and styles, so never add inline `<script>`, `<style>`, `style=` or `on*=` handlers (also not in markup that `app.js` generates).
- `app.js` holds a generated `SEED` snapshot (between `SEED:BEGIN`/`SEED:END`). Regenerate it with `python3 update_seed.py`; never edit it by hand. A test fails when it is stale.
- Only `VERIFIED`/`REPORTED` deals are counted and shown in the registry. `PENDING REVIEW` rows are listed apart.
- Deal fields: `id` (unique), `date` (`YYYY-MM` or `YYYY-MM-DD`), `name`, `type`, `amount`, `terms`, `status`, `ver`, `src`; optional `url` (required for `VERIFIED` in the curator page), `outlet`, `sources: [{outlet, url, date, title}]`, and the structured fields in MAINTAINING.md "Deal fields" (`collateral`, `amount_musd`, …). `collateral` decides what is counted: `contract-cashflows` / `none-or-unclear` rows are shown as related financings, not counted. Storing `collateral` is a curator decision: code may only suggest it in the curator form (see `autofill.py`), never write it to the data.
- `config.json` `issuers` drives relevance (an issuer name counts like a chip term), story grouping (`stories.add_entities`) and the per-company EDGAR scan (`Watch.scan_edgar_issuers`). Verify a CIK against sec.gov before adding it.
- `tests/relevance_sample.json` has two sets: `items` (past watcher output; checks precision) and `recall_items` (headlines from outside the watcher; checks for misses). Both must pass.
- `curate.py` serves a local review page (`curator/`, 127.0.0.1 only) where the curator approves or rejects leads. It writes `observatory-data.json`, `state/reviewed.json` and the `app.js` seed. It sets `ver` only to the value the curator picked in the form. Lead forms open prefilled by `autofill.py` (guesses from the headlines, source titles and `primary_hints.json`, marked on the page as auto-filled); `ver` is never prefilled, and generated `terms` are composed from extracted facts, never copied feed text. The same page also runs on the live site at `/curator/`: the Vercel function `api/curator.py` (logic in `curator_web.py`) uses `curate.state()`/`act()` with a `GitHubStore` that reads the files at `main` and saves each change as one non-force commit (`Curator: …`), retrying once if `main` moved. Login: `CURATOR_PASSWORD`, `SESSION_SECRET`, `GITHUB_TOKEN` (fine-grained, this repo only, Contents read/write) in Vercel env vars; see `CURATOR_SETUP.md`. The token owner is the commit author, so it must be an account Vercel deploys for. The watch `publish` job copies `observatory-data.json` only in `direct` mode, so it can't overwrite curator saves.
- `watch.py` (mode `off` by default) writes `candidates.json` (this run's leads plus earlier unreviewed ones, marked `_carried`, kept up to 60 days by `carry_over`), `DIGEST.md`, `state/seen.json`, `state/stories.json`. Story grouping and source tiers live in `stories.py`, which `prevalidate.py` and `merge_pending.py` also use. EDGAR filings are one candidate per filing and are kept out of headline grouping. Full-text EDGAR hits from untracked companies pass a nearby-words check (`edgar_nearby_*` in `config.json`, labelled set in `tests/edgar_sample.json`).
- `triage.py` sorts the open leads into sections and stories for the curator page, the digest and the issue title. It only orders: it never sets `ver`, rejects or drops a lead, and SEC filings are never background. `tests/triage_sample.json` is one real week (84 leads); every labelled `deal` must stay out of background. `vercel.json` `includeFiles` must list every module `curate.py` imports.
- `.github/workflows/watch.yml` has two jobs: `watch` (read-only token, runs third-party code on untrusted feeds) and `publish` (write token, copies only the listed data files, rebuilds `app.js` itself, pushes). Keep that split. Actions are pinned to commit SHAs.
- `requirements-watch.txt` is hash-pinned and generated from `requirements-watch.in` (command in its header). Don't hand-edit it.
- Feed fetches go through `watch.http_get` (size and time caps). Feed text in the issue/digest goes through `stories.md_safe`, links through `stories.md_url`.
- GlobeNewswire's RSS returns 403 to automated clients. Press-release wires are searched through Google News instead. Do not spoof a browser User-Agent.

## Checks
```
python3 -m unittest discover tests && node tests/test_render.mjs
```

## Rules
- Never set `ver` to `VERIFIED` or `REPORTED` from code. Only a human curator does that. Machine entries are `PENDING REVIEW`.
- `watch.py` modifies tracked files (`state/`, digest, and the site data in `direct` mode). Running it locally consumes dedupe state; experiment in a copy of the repo.
- Treat feed content as untrusted: pass every value through `esc()` and link only via `link()`/`safeUrl()` in `app.js`.
- Do not republish feed excerpts on the site. `terms` for machine entries is a neutral note; excerpts stay in `candidates.json` (`_summary`).
- After changing terms in `config.json`, run the tests: every `deal` in the labelled sample must still pass, and no story group may mix two labelled stories.
