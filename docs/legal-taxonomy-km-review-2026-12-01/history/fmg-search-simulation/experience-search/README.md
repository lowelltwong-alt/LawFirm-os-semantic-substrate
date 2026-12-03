# Experience search: evidence and scorecard

This local review candidate explores how to find prior legal work by the represented client, issue, claim direction, proceeding, evidence and time. It is a **synthetic design pilot**, not a production release or a verified account of any firm's matters. Its strongest result is a working, reviewable way to express narrower experience questions; the measurements below are small tests with different inputs and denominators, not a single head-to-head accuracy claim. The [exception register](../permutations/public-qa/EXCEPTION-REGISTER.md) records known failures and their disposition.

| Test | Observed result | What it does and does not show |
| --- | --- | --- |
| [147 ranked searches](metrics/README.md) | Text vs tag-assisted: confirmed hit@1 **82 vs 90**, hit@5 **121 vs 128**, and confirmed P@5 **146/735 vs 160/735**. There were 8, 7 and 13 per-query gains respectively and no confirmed losses on those measures. | Fictional narratives, selected and correlated questions, and pooled judgments. Uncertain slots produce P@5 bounds of 19.9–22.6% vs 21.8–24.8%; no global recall estimate is justified. Query-level rows, bounds and descriptive paired bootstrap intervals are in [ranked results](metrics/ranked-results.json). |
| [Native-format blind fixture](metrics/native-results-scored.json) | Old API: 5 TP, 1 FP, 0 FN across 4 queries × 9 engagements; new API: 10 TP, 0 FP, 0 FN across 6 × 9. Both returned results for every query. | The query sets and time semantics differ; rates are not a paired before/after effect. The old false positive concerns generic assertion versus claim direction and source annotation; it is not automatically an implementation bug. All records and attestations are invented. |
| [Neutral structured-fact fixture](metrics/blind-results.json) | A frozen projection scored 16 TP, 18 FP, 6 FN across 12 × 20; a model reading the structured facts scored 22 TP, 0 FP, 0 FN. | The projection is not a native API. Both actual APIs were incompatible with this fixture's evidence schema; N/A was not scored as an empty result. The model saw structured facts, not raw documents. |
| [Eight narrative evidence probes](ai-probe/score.json) | The independent model's proposals matched 16/16 field labels, including 8 unknown targets; no unsupported assertion was scored and required citation IDs were present. | Synthetic short narratives, a model-generated frozen key and bounded checks. Citation-ID checks do not authenticate evidence; this is not a real-document extraction benchmark. |
| [Public evidence packet](../permutations/public-qa/README.md) | Hashed public datasets and decision excerpts support source and inference-boundary checks. | Public aggregate reports and a handful of decisions do not identify private firm experience or establish broad coverage. |

For the ranked panel, confirmed top-five precision is a practical signal-to-noise measure: 160 confirmed relevant results among 735 assisted slots, with 553 confirmed irrelevant and 22 uncertain. An uncertainty upper bound is not proof that uncertain items are useful. The unranked neutral and native fixtures instead report micro precision, recall, coverage and query-conditioned mutual information in bits; this information measure is calculated within each query over its fixed record universe, not by calling every returned item signal. These numbers cannot be combined across fixtures or converted into savings. The diagnostic [feature ablation](metrics/ablation-results.json) uses a separate reference predicate, not either API, and is conditional on the small hand-built neutral fixture.

The [candidate implementation and contract](candidate/README.md) preserve the legacy interface and add a separate historical, claim-scoped search. Its evidence and status attestations are supplied inputs: the program does not authenticate them or establish legal truth. Scope, source dates, review, status, privacy and authorization remain operational responsibilities. No attorney or actual firm user validated these measurements, and no outcome here authorizes vocabulary promotion, release or deployment.

## Reproduce the saved checks

For the full regression and CLI replay run `python -B fmg-search-simulation/experience-search/review/replay_candidate.py` from the workspace root. The [saved result](review/replay-summary.txt) includes both suites. The [source-boundary replay](review/replay_source_boundaries.py.txt) independently exercises the final program with a future date and an unsupported evidence type. Its [case-by-case receipt](review/source-boundary-results.json) records the actual CLI errors and source hashes.

Run from the workspace root with Python 3; the scripts score saved artifacts locally and do not invoke a paid model. Some commands regenerate tracked local result files.

```powershell
python -B fmg-search-simulation/experience-search/metrics/ranked.py
python -B fmg-search-simulation/experience-search/metrics/blind_score.py fmg-search-simulation/experience-search/evaluation/preflight.json fmg-search-simulation/experience-search/ai-probe/reader-results.json
python -B fmg-search-simulation/experience-search/metrics/score_native.py
python -B fmg-search-simulation/experience-search/metrics/ablate.py
python -B fmg-search-simulation/experience-search/ai-probe/score.py
```

For candidate regression tests, run from `fmg-search-simulation/experience-search/candidate`: `python -B -m unittest discover -s optional_depth -p "test_*.py"`. The [candidate receipts](candidate/README.md), [native fixture contract](blind-native/SPEC.md), [neutral contract](blind/SPEC.md), [evaluation adapter](evaluation/run_native.py.txt), and [full metric methods](metrics/README.md) provide source hashes, scopes, and replay details. [Original study](../README.md) includes the retrieval protocol, judges and corpus.
