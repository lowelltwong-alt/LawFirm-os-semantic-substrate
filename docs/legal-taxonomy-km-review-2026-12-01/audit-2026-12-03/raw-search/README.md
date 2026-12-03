# Public full-text search experiment

The panel contains 24 public decisions and 36 lawyer-style questions. Six curators prepared four case families and six questions each. They withheld the cases and keys until the ranking code was frozen at SHA-256 `626c9352d3cefd18677d011e95438cbf9129a6a3d85cf45e6ec3b91f2edac3b7`. This is a model-authored research panel. Treat the rulings as dated.

[Sources and questions without labels](blind-inputs.json) · [Judgments within each four-document panel](panel.json) · [Frozen methods](ranker.py)

The methods take only an untagged document ID, its full text, and the lawyer's query. BM25 uses the existing reference implementation. The second arm combines document BM25 with BM25 over overlapping 200-token passages using reciprocal rank fusion. The third adds a ranked list from unambiguous matches to labels and aliases in the existing 37-concept SALI search lexicon. It gives no credit for a zero-overlap match. All arms return leads with the same result limit for scoring. They do not certify the requested holding.

## Reproduce a run

From the [review edition](../../README.md) run `python -B restore_review.py --restore ../km-replay` into a new directory. Collect the individually identified public documents from the source URLs. Save them in a separate directory as A1.pdf, D1.html, and so on, using the media type in the source record. The runner uses pypdf 6.12.1 for PDFs and the Python standard library for HTML. Run `python -B audit-2026-12-03/raw-search/run.py --documents YOUR_INPUT_DIR --reference ../km-replay/reference --out YOUR_NEW_RESULT.json`. Source files stay outside Git. The compiler checks media availability, records source and extracted-text hashes and retains explicit errors for incomplete panels.

Within each four-document panel all 24 task-document pairs have a curator judgment. Report first usable, known positives retrieved in the first three, misleading leads, and any lead returned for deliberately empty queries. All-document ranks are available for separate cross-panel judging. Model reviewers cannot establish attorney accuracy or the representativeness of these search frequencies.
