# V3 scope and unresolved verifier safety

`query-fix-v3.patch` is a localized party-name repair against the frozen reference, not a general query verifier or an outcome, date, or jurisdiction fix. It locates the two name occurrences within one explicit tokenized representation clause and excludes only those occurrences from the existing unsupported-word guard. Another occurrence of the same name remains a constraint; ambiguous clause spans defer. The existing visibility and affirmed-role checks still apply. The active reference and previous patches are unchanged.

The requested general constraint-accounting property is **not satisfied**. In a synthetic established-test fixture, both `Find a deposition transcript` and `Find a deposition transcript where the judge vacated the motion` returned `evidence-backed-fixture-match` for `control`, although the latter predicate had no supporting fact. This is a failed safety check, not evidence of a fixed verifier. Until a query grammar accounts for every content-bearing span and has independent adversarial evaluation, do not use the evidence-backed label as proof that all natural-language requirements were satisfied. The limited patch can be reviewed for the name collision independently; it does not make the engine safe for unrestricted queries.

From the workspace root, with a temporary reference copy containing the patch, validation was:

```powershell
$env:LAWFIRM_TAXONOMY_SALI_OWL = (Resolve-Path sali-v2.0.0-LMSS.owl).Path
python -B -m unittest discover -s .authority-v3-temp -p test_*.py
git -C sali-complete-candidate apply --check qa/practice-search-pilot/query-fix-v3.patch
```

The configured suite passed 80 tests; the patch check passed. The temporary copy was removed after validation. The extra novel-predicate probe described above failed the desired property. No practice task, label, or prediction was read for this packet. Results do not establish general natural-language understanding or production readiness.
