# Independent v2 fix review

**Decision: revise for the bounded offline candidate; not ready for live use.** V2 repairs the specific prior counterexamples and preserves the tested controls, but three open probes remain unmet and new common paraphrases still silently broaden constrained requests.

## Method and results

Copied the `reference` directory and open `qa/probe_search_requirements.py` into a temporary package. Applied `query-fix-v2.patch` there with `git apply --check` and `git apply`; both exited 0. No active candidate was modified. With `LAWFIRM_TAXONOMY_SALI_OWL` pointing to the absolute path of `sali-v2.0.0-LMSS.owl`, ran the full reference unittest wrapper:

```text
python -B -m unittest discover -s reference -p test_*.py
Ran 81 tests in 30.242s
OK
```

Ran `python -B qa/probe_search_requirements.py --sali-owl <absolute path to sali-v2.0.0-LMSS.owl>`: exit 1; **7 fulfilled, 3 explicitly deferred, 3 unmet**. Unmet: `either-document-or-event` silently yields no-supported-match, `role-on-related-record` misses same-engagement/proceeding role evidence, and `irrelevant-but-valid-span` returns a match with a misassigned tag. Filing location, filing date, and winning motion are explicitly deferred. Document, event, carrier scope and prose, role-on-document, unrelated-role rejection, and all-motions controls were fulfilled. Deferral is not successful support for the underlying constraint.

## Independent checks

Using the fixture in `reference/search-example.json` with both visibility dates `2026-06-20`, the following behaved as intended:

- `Find a deposition transcript in the file` and `... in the case` returned `example-hotel-transcript`, as did the plain transcript control.
- `... lodged with the court in Georgia` and `... entered in 2019` returned unavailable with filing jurisdiction and filing date reasons respectively.
- `... where the judge rejected the motion` returned unavailable with a motion outcome reason.
- Mixed-case `harper counsel represented DELTA INDEMNITY` returned the coverage event; an additional `and indemnity was paid` returned unavailable.
- For a clone with the client renamed `Indemnity`, the plain role request matched; adding a separate `involving indemnity` returned unavailable. The earlier global-masking collision is fixed for this case.

Two further unhandled wordings returned `evidence-backed-fixture-match` for `example-hotel-transcript`, although the requested facts were not established:

1. `Find a deposition transcript where the motion was struck` — `struck` is not in the motion-outcome guard.
2. `Find a deposition transcript submitted in 2019` — `submitted` is not in the filing-action guard.

Both are reproducible with the same fixture and dates above. A bounded patch can be adopted once its intended supported query language and remaining open failures are explicitly resolved or conservatively deferred, with regressions covered. The regex controls do not establish general understanding or production readiness; live use also requires independently validated indexing, security and access controls, substantive relevance evaluation, and human review. This review did not inspect practice keys, inputs, or predictions.
