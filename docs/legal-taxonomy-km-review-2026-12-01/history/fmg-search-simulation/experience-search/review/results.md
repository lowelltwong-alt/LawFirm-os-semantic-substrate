# Independent result and comparison

`python -m unittest discover -s fmg-search-simulation/experience-search/review -p test_independent.py -v`: six tests pass. They exercise wrong claim-kind/proceeding proof, knowledge cutoff, non-overlap, disputed order invariance, source typing, and rejection of unsupported claim kinds. The candidate was edited concurrently: an earlier run failed because its schema changed during execution; after aligning the fixture with the current schema, the tests pass. Earlier code review found claim-kind omitted from proof context; the current implementation includes it, and the wrong-kind repro returns no hit. These checks are bounded, synthetic and not a legal opinion.

`python fmg-search-simulation/experience-search/review/old_comparison.py` and `python fmg-search-simulation/experience-search/review/new_comparison.py` use the same original synthetic freight-broker evidence and scope, with explicit subtype in the original representation. Predictions were recorded in comparison-lock.md before execution. Results (IDs differ by API):

| Scenario | Old role search | New experience search |
|---|---|---|
| Active original defense | 1 engagement: actual-broker | 1 claim: c |
| Same party also has plaintiff role | 0 | 1 claim: c |
| Completed: endpoint after close | 0 | historical window: 1 claim: c |
| Completed: repeat old as-of during active period | 1 engagement: actual-broker | historical window: 1 claim: c |
| Explicit defended counterclaim | no comparable claim-direction operation | 1 claim: c |
| Assertion without defended attestation | no comparable claim-direction operation | 0 |

This is a targeted example, not a controlled corpus-level accuracy estimate. Old search accepts the original packet without the new `proof_mode`/typed scope attestations; the new API needs additional explicit typed proof and directed claim metadata, so inputs are semantically related but not identical schema or evidentiary strength. One repeated old as-of date is shown, not an exhaustive daily old search. The historical new result uses a defined earlier witness date and closed interval, not a status-as-of completion test; no evaluation of disputed termination authenticity is inferred. Counterclaim comparison changes the explicit claim type for the same respondent, and does not independently prove a full plaintiff-defending-counterclaim scenario. Payer/irrelevant and 20-case benchmark comparisons were not executed here. Earlier end-evidence setup errored due to adding an unsupported engagement property; the final fixture removes it. No hidden key or output was read.
