# Independent discovery query review

Reviewed the live reference entrypoint and `reference/search-example.json` against the pinned `../sali-v2.0.0-LMSS.owl`. No fresh holdout, labels, or evaluation sets were consulted or modified. The implementation was changing concurrently, so observations below distinguish the final retest from earlier observations.

## Remaining finding: weak lexical filler presented as leads

Normal CLI reproduction from this directory:

```powershell
python -B reference/evidence_search.py --sali-owl ../sali-v2.0.0-LMSS.owl --input reference/search-example.json --as-of 2026-12-01 --known-by 2026-12-01 --question 'Find a deposition transcript for a hospital'
```

The result was `candidates`: `example-hotel-transcript` and `example-coverage-event`. The former is a hotel rather than a hospital; the latter is a coverage deposition event, not a transcript. The output calls these leads and disclaims verification, so this is a relevance finding rather than a false verified answer. Nonetheless neither example supports the requested client type, and the second has no matched IRI. Common-word lexical overlap can make unrelated material look actionable. Evaluate additional natural queries and consider whether evidence of substantive overlap or clear qualification of unresolved constraints is needed.

## Retested controls

- `Find deposition transcript where Shore Hotel represented Atlas Counsel` now returns unavailable, correctly rejecting reverse role direction. Earlier in the concurrent edit it inferred the opposite direction and returned the hotel record; this was reported promptly and fixed before retest.
- `Show deposition transcript excluding Tort Trial` now returns unavailable with an exclusion reason. Earlier it positively scoped to Tort Trial and returned that row; this was also fixed before retest.
- `Find deposition transcript for Atlas Counsel` returned the hotel record scoped to that firm; `Find depositions for Shore Hotel` returned it scoped to that client. These are single-name discovery requests, not exact pairs.
- In verified `sali_with_context` mode, the co-client query `Find a deposition transcript where Atlas Counsel represented Shore Hotel and Delta Indemnity` and the unsupported negative qualifier `Find a deposition transcript in Tort Trial where Atlas Counsel represented Shore Hotel without assault` both returned unavailable and no matches. The positive exact-pair control returned an evidence-backed fixture match. These are limited checks, not a proof against all false verification.
- Normal CLI `--help` and actual query executed after a transient duplicate `--requirements` argparse failure observed during concurrent edits. The failure was reported; it no longer reproduced on retest.

## Existing open diagnostics

`python -B qa/probe_search_requirements.py --sali-owl ../sali-v2.0.0-LMSS.owl` exited 1 with 4 fulfilled, 0 explicitly deferred, and 9 unmet of 13. The earlier saved `qa/search-requirements-20261201.json` reports 6 fulfilled and 7 unmet. On this run, document-control, role-on-document, role-on-unrelated-record, and irrelevant-but-valid-span were fulfilled; event-control, unknown-forum, unknown-filing-date, either-document-or-event, explicit-carrier, carrier-in-prose, role-on-related-record, all-motions, and winning-motion were unmet. All six deliberate bad-answer mutations were rejected. These probes target the default verified API and its evidence contract; they are not a direct measure of discovery lead ranking. The runtime was changing concurrently, so rerun against the final frozen candidate before interpreting the comparison.
