# Independent v3 fix review

**Decision: retain as experiment; do not install in the active candidate.** V3 fixes the plain party-name false deferral and masks only role-clause name spans, but that newly enables false verification of queries containing other unsupported conditions. The risk is not confined to the word `indemnity`.

I copied the reference into separate baseline and patched temporary directories and ran `git apply --check` and `git apply` for `query-fix-v3.patch`; both exited 0. With `LAWFIRM_TAXONOMY_SALI_OWL` set to the local pinned SALI OWL, `python -B -m unittest discover -s reference -p test_evidence_search.py` passed all 16 tests. Active reference was not edited. Tests used only `reference/search-example.json`, not pilot records.

Independent comparison, with `as_of=known_by=2026-06-20`:

- `Find a deposition event where Harper Counsel represented Delta Indemnity` changed from unavailable to the evidenced `example-coverage-event`; mixed-case names also matched. Plain deposition event and Atlas/Shore representation controls retained their results.
- Appending `involving indemnity` or `and indemnity was paid` remained unavailable; an unknown client was also unavailable.
- Appending `and the hearing was cancelled` changed from unavailable to `evidence-backed-fixture-match` for `example-coverage-event`, although no evidence verifies cancellation. Appending `after the case settled` produced the same new false verification. These qualifiers survive the role-name masking but are never checked by the remaining parser. The previous baseline withheld both because the client name triggered its guard.

The change cannot safely be adopted merely as a name-specific repair: it removes a guard that previously withheld these complete queries without establishing that every remaining condition has been understood and verified. A safe path needs a bounded, explicit query contract that accounts for every requested constraint or defers, rather than another keyword list. The targeted passing tests do not establish general constraint completeness or live readiness.
