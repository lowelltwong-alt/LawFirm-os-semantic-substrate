# Build and QA record

**December 1 KM review.** The [three-test scorecard](km-review/README.md) links the portable replay, independent coding, public decisions, crosswalk rollback, and graph and AI evidence. The [director's guide](../KM_START_HERE.md) explains what those results support.

**Current December 1 revision.** See the [build and evaluated results](../DISCOVERY_BUILD.md), [fresh scored rankings](discovery-fresh-score-current.json), [open challenge rerun](discovery-probe-final.json) and [current reference suite](discovery-reference-suite.log). Earlier entries below describe prior builds.

Local review candidate, November 30, 2026. Public base `b8e0f8fd16e85823bd786bbcbff4532d3943ee87` (0.2.2). This candidate implements a bounded synthetic matter-search path. The release checklist remains open.

## December 1 search diagnostic

The local reference wrapper passed all 79 existing tests with LMSS v2.0.0. The earlier fixes covered shorthand for deposition transcripts, explicit query scopes and conflicting representation requests. Independent inspection identified weaknesses in the earlier evaluation pool and in how a first draft of the new diagnostic checked evidence. The revised diagnostic checks the expected claim, cited text, source, engagement and proceeding per hit. It rejected six deliberately corrupted answers and recognized a specific, justified deferral. [Earlier regression log](search-root-fixes-after.log) · [Requirements and evidence grader](probe_search_requirements.py.txt)

Of 13 open development probes, **six met their requirements and seven exposed gaps**. The search returned both a denied motion and an unfiled draft as evidence-backed answers to a request for a motion the court granted. Filing location and date could also be silently dropped. These are targeted diagnostic outcomes. Fresh blind retrieval evaluation and live product testing remain pending. The table below records the earlier frozen build for comparison. [Full search repair and evaluation plan](SEARCH_REPAIR_PLAN.md) · [December 1 machine-readable receipt](search-requirements-20261201.json)

## What is implemented

- Use official LMSS v2.0.0 identifiers as the default, checked against the pinned ontology bytes before search runs. The verified search lexicon covers 37 official terms. An ambiguous or unavailable assignment stays in review. The 22 legacy records have proposed dispositions (5 SALI reuse, 4 aliases, 13 local extensions). Each still requires the applicable semantic review. [SALI pin and license reference](../reference/sali-alignment.proposed.json) · [Legacy mapping proposals](../coverage/legacy-migration-review.json)
- Answer a bounded search question from structured, synthetic matter records. A supported result requires the review state, as-of and observed-by dates, and any requested firm, client, proceeding, and representation evidence. Source facts can narrow the search without receiving an invented LMSS identifier. The lexical comparison is also available. [Search engine](../reference/evidence_search.py.txt) · [Worked example](hotel-search-example.json)
- Export a read-only RDF graph of the matching record, assignment and representation, and source-span fingerprints. Turtle and JSON-LD round-trip with the same graph. SHACL rejects an orphaned source span. Exported source facts omit their raw labels. The graph is the provenance view of a search result. [Graph guide](../GRAPH_VIEW.md) · [Graph checks](anchored-graph-final.log)

## Defects found and fixed

| Failure observed | Correction and regression check |
| --- | --- |
| A search for “deposition transcripts” could fall back to the deposition event. | The plural now maps to the verified transcript term. The event-only fixture is excluded. |
| An unhandled “except” qualifier could be silently dropped. | The search abstains when it cannot enforce a qualifier. A partly supported phrase is also checked. |
| A source fact observed later could influence an earlier search even when its record was hidden. | The engine resolves source facts from the visible scope at both time cutoffs. The test uses a later, longer phrase that previously suppressed an earlier match. |
| A short source phrase could be emitted literally in the graph. | The exported fact uses a fingerprint and a source-span link. The verifier checks that the raw phrase is absent. |

[Search regression cases](../reference/test_evidence_search.py.txt) · [Span regression cases](../reference/test_evidence_anchors.py.txt)

## Reproduced technical and retrieval checks

| Check | Result |
| --- | --- |
| Focused reference suite | 75 passed, including search, context, source anchors and prior contracts. [Log](focused-final.log) |
| Typed assignment matrix | 10,752 queries in each traversal order, zero mismatches. The matrix covers six sample terms and synthetic scope, role, and date combinations. [Receipt](qa-receipt.json) |
| Repository full-test wrapper | Candidate 212 passed, 24 failed, 11 skipped. Clean base 182 passed, 24 failed, 11 skipped. The 24 failing test IDs are identical. [Comparison](repository-comparison-final.json) · [Candidate log](candidate-full-final.log) · [Clean log](clean-baseline-full.log) |
| Repository AI front-door validator | Same 13 missing sibling inputs on candidate and clean base. [Candidate log](candidate-front-door-final.log) · [Clean log](clean-baseline-front-door.log) |

An independent model lane wrote and sealed the last synthetic evaluation before scoring. A separate lane verified the input, judgment, and final prediction SHA-256 values before running the deterministic scorer. The evaluation contains 90 matters, 120 queries, 360 within-family judgments, and 90 judged relevant pairs. The earlier holdout used to diagnose input compatibility was demoted to regression evidence. The superseded score is historical.

| Arm | Relevant found | Known wrong | Uncertain | Unjudged returned | Empty queries | Judged recall | Judged-only precision |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Lexical | 60 | 56 | 5 | 329 | 30 | 60/90 | 60/116 |
| SALI only | 25 | 0 | 0 | 145 | 70 | 25/90 | 25/25 |
| SALI with matter context | 35 | 0 | 0 | 145 | 60 | 35/90 | 35/35 |

Matter context recovered ten additional judged relevant pairs over SALI alone. Compared with lexical search, it returned fewer known wrong hits and also found 25 fewer judged relevant pairs. That misses a comparable-recall demonstration. Unjudged and uncertain hits are excluded from the precision denominators. This pool cannot establish overall precision@5 or satisfy a release criterion that requires it. The evaluation is synthetic and model-adjudicated. It does not estimate FMG live search quality or establish the incremental effect of using a graph database. [Evaluation protocol](interop-holdout/manifest.json) · [Final predictions](interop-predictions-final.json) · [Independent scorer output](interop-score-final.json)

### Follow-up audit of query quality

The 120 query rows have 91 distinct requests when grouped by exact question, as-of date, and knowledge cutoff. Each of 30 families has four template rows. “Which files contain a civil complaint pleading?” repeats 30 times with the same dates and identical predictions within each arm. Its labels are scoped to 30 separate families, a restriction the query never supplies to the search engine. This overweights one request and leaves potentially relevant cross-family results unjudged. In the frozen score, lexical search placed 56 judged relevant results first and only one known wrong result first. Rank two accounted for 51 of its 56 known wrong hits. This is a more informative view of the keyword baseline for users who start with the first result.

A small development probe used the existing fictional hotel fixture with both cutoffs set to 2026-06-20. These variants test phrasing on one known result. They provide no new independent score.

| Query | SALI with context | Lexical |
| --- | --- | --- |
| Find a deposition transcript in Tort Trial where Atlas Counsel represented Shore Hotel | Expected transcript only | Expected transcript first, related coverage event second |
| Shore Hotel Tort Trial deposition transcript | Expected transcript only | Same two results |
| Deposition transcripts for Shore Hotel in Tort Trial | Expected transcript only | Same two results |
| Do we have a deposition transcript from the Shore Hotel tort trial? | Expected transcript only | Same two results |
| Shore Hotel Tort Trial depo transcript | No result | Same two results |
| Shore Hotel Tort Trial depositon transcript | No result | Same two results |

Keep this frozen benchmark as historical evidence. Use a fresh collection of KM tasks for a future comparison. Include reusable work product, similar matters, experience search, and accurate empty results. Judge the merged top five from each tested method across the corpus, with known positives and plausible wrong-side, wrong-forum, and wrong-document controls. Record whether a result is usable, merely related, or materially wrong. Use survey or interview evidence to weight FMG demand when available. [NIST TREC evaluation and pooling methodology](https://trec.nist.gov/pubs/trec33/papers/overview_33.pdf)

## How to rerun

From the package root, point the commands to the exact LMSS OWL file listed in the source record.

```text
python -B reference/verify_review.py --sali-owl /path/to/LMSS.owl
python -B qa/verify_search_graph.py --sali-owl /path/to/LMSS.owl
python -B qa/verify_candidate.py --sali-owl /path/to/LMSS.owl --require-complete
```

The last command exited 1 as expected while the release gates are open. It verified that the final holdout score matches the sealed inputs, predictions, pinned source, and engine revision. The result is independent of how the repository wrappers resolve sibling checkouts. [Matrix and strict-gate output](matrix-final.log)

## Coverage and release decisions

- The public FMG directory inventory records 13 sections and 36 teams. The development set includes 300 narratives across all 49 groups. Of 49 directory entries, 38 have limited collection candidates, five only a single official example, and six lack a matched public collection or example. The 11 collection gaps stay open. Collection access and use rights require separate review. [Directory evidence](../coverage/fmg-directory.json) · [Draft SALI mapping](../coverage/fmg-sali-candidates.json) · [Synthetic narratives](synthetic-matters.json)
- The geographic inventory covers 56 state, District of Columbia, and territory profiles with workers' compensation pointers, and 51 have named jurisdiction-wide or district employment-agency pointers of varying scope. The federal inventory includes 226 court, agency, ADR, and source records, including 94 district courts and 90 bankruptcy courts. These are source inventories. County and municipal rosters, agency practice, document names, procedure, authority dates, and jurisdiction-sensitive facts still need local verification. [State and territory evidence](../coverage/state-forums.json) · [Federal evidence](../coverage/federal-forums.json)
- The DAD CLI preflight ended with `TimeoutExpired` at 35 seconds. There is no successful preflight receipt or postflight attestation for this release. The registered role model used for independent model lanes was requested as `gpt-6.1-terra` at medium effort on the existing default tier. Role scopes covered SALI curation, source coverage, graph evidence, adversarial testing, independent evaluation authoring, and scoring. No paid API calls were used for this build. [Preflight receipt](release-preflight.json)
- Before handoff as a verified release, obtain the release gate disposition and a passing repository-level run in its required topology. For dependable search comparisons, use a new held-out evaluation with judged top results and measurable recall, reviewed by legal/KM users, including plausible ineligible results. Approve individual mapping and source-rights decisions through existing human review. Use the practice and forum evidence gaps to target additional cases and record each exception with its jurisdiction, issue, source URL, date, observed behavior, and disposition.
