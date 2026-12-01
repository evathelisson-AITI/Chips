"""Test data shared by the curator tests.

The live observatory-data.json may hold no PENDING REVIEW rows (the curator clears
them), so tests that approve or reject a pending row add this one to their copy.
"""
import json

PENDING = {
    "id": "d-test-pending",
    "date": "2026-11-20",
    "name": "Test lead - Example Wire",
    "type": "To classify",
    "amount": "-",
    "terms": "Auto-detected; details to be completed after reading the source",
    "status": "Auto-added - awaiting human verification",
    "ver": "PENDING REVIEW",
    "src": "\"GPU-backed loan\" - Google News, 2026-11-20",
    "url": "https://example.com/test-lead",
    "outlet": "Example Wire",
    "sources": [
        {"outlet": "Example Wire", "url": "https://example.com/test-lead", "date": "2026-11-20",
         "title": "Test lead"},
        {"outlet": "Other Wire", "url": "https://example.com/test-lead-2", "date": "2026-11-21",
         "title": "Test lead, second report"},
    ],
}


def with_pending(text):
    """Return observatory-data.json text with the test pending row added."""
    db = json.loads(text)
    db["deals"] = [d for d in db["deals"] if d.get("id") != PENDING["id"]] + [json.loads(json.dumps(PENDING))]
    return json.dumps(db, ensure_ascii=False, indent=2) + "\n"
