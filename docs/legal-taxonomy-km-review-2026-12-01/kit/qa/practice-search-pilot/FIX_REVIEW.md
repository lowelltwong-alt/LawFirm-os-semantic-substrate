# Independent query-fix review

Decision: **revise**. The patch applies cleanly and improves the verified insurer-name control, but still returns apparently supported matches when material outcome or date constraints are unverified. Its name masking can also erase an independent constraint.

## Reproduction

Copied `sali-complete-candidate/reference` and `qa/probe_search_requirements.py` into an isolated temporary package. Ran `git apply --check fix.patch` and `git apply fix.patch` there; both exited 0. No active reference files were modified. The patch was reviewed against the local reference implementation.

With `LAWFIRM_TAXONOMY_SALI_OWL` set to the absolute path of `sali-v2.0.0-LMSS.owl`, ran `python -B -m unittest discover -s reference -p test_*.py`: **81 tests passed**. An initial unconfigured run failed because the OWL environment variable was absent; that was an environment setup failure, not the configured result.

Ran `python -B qa/probe_search_requirements.py --sali-owl <absolute path to sali-v2.0.0-LMSS.owl>` from the temp package: exit 1, **7 fulfilled, 2 explicitly deferred, 4 unmet**. Unmet cases were `unknown-filing-date` (the reason fails the probe's specific date explanation), `either-document-or-event`, `role-on-related-record`, and `irrelevant-but-valid-span`. The document and event controls, explicit and prose carrier representation, same-record representation, unrelated-record rejection, and all-motions control were fulfilled. Unknown forum and winning motion were explicitly deferred, not fully implemented.

## Additional counterexamples

Using the fixture `search-example.json`, the patched `EvidenceSearch`, and `as_of=known_by=2026-06-20`:

1. `Find a deposition transcript where the judge rejected the motion` returned `evidence-backed-fixture-match` with `example-hotel-transcript`. No motion outcome was established. `rejected` is absent from the outcome guard; the requested constraint was silently discarded. The equivalent wording using `granted` is deferred by the patch.
2. `Find a deposition transcript entered in 2019` returned `evidence-backed-fixture-match` with `example-hotel-transcript` despite no evidence for the requested entry date. `entered` is outside the filing/date guard. The engine should either resolve the requested date against a verified fact or disclose that it cannot.

For an explicit name collision, clone the hotel fixture, replace `Shore Hotel` with client name `Indemnity` in the text and representation evidence, and query `Find a deposition transcript where Atlas Counsel represented Indemnity involving indemnity`. The patched engine returned the clone as an evidence-backed match, although the independent indemnity qualifier is unsupported. Global substitution masks **both** occurrences of the verified name, not just the role-clause span. Match exact occurrence spans and preserve remaining tokens; tokenized name matching and the regex name masking also use different punctuation/spacing rules. Overlapping names can be ambiguous and require an explicit defer instead of choosing or masking an unintended substring.

Safe controls observed: `Find a deposition transcript` returned the fixture transcript; `... filed in Georgia` deferred with a filing reason; mixed-case `harper counsel represented DELTA INDEMNITY` returned the correct coverage event; adding `and indemnity was paid` to the Delta Indemnity query deferred. `lodged with the court in Georgia` happened to defer through the generic `with` qualifier guard, not the filing-specific guard; other paraphrases should not be assumed safe.

These are synthetic fixture observations. The tests do not establish general natural-language understanding, reliable role resolution across all names, or production readiness. Add span-aware masking, explicit handling or conservative deferral for unsupported constraints, and regression tests for these examples before adoption.
