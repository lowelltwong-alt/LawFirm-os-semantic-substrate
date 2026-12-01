# Does the taxonomy help someone find useful work?

**KM review scorecard · December 1, 2026.** We tested three different things a firm would need from a reference taxonomy. The inputs were public court decisions and fictional matters and codebooks. The judgments came from independent model readers. Direct trials with FMG's code owners, lawyers, and search systems remain open. [Director's guide](../../KM_START_HERE.md) · [AI guide and prompts](../../AI_REVIEW.md)

| KM question | What we did | What to inspect |
| --- | --- | --- |
| **1. Can readers apply the same fields?** | Two readers independently coded source synopses with opaque IDs. Each supplied four labels, a supporting quotation and a rationale. They saw the same rubric and no search questions, expected matches or rankings. | [Rubric](coding-rubric.json) · [Blinded inputs](blind-passages.json) · [Reader A](coder-a.json) · [Reader B](coder-b.json) · [Field-by-field results](fresh-coding-results.json) |
| **2. Does a search surface a usable decision?** | Two source reviewers chose paired official decisions and wrote lawyer-style questions, expected answers, nearby wrong answers and page references before ranking. Another reviewer checked each question against every synopsis. We ranked full PDF text and inspected the failures. | [Tort and coverage](practice-a.json) · [Employment and original malpractice sources](practice-b.json) · [Alternative federal malpractice sources](practice-med-federal.json) · [All-question challenge](federal-medical/panel-review.md) |
| **3. Can we map existing codes and reproduce history?** | We applied two versions of a fictional firm's dictionary, withdrew a mapping, restored it and compared source assignments and totals. We checked proposed translations against the pinned SALI file. | [What changed, with examples](portable-results.md) · [Migration output](../synthetic-readiness/migration-results.json) · [SALI decisions](../synthetic-readiness/migration-sali-results.json) |

## What the coding and migration results establish

In the first eight-opinion panel the readers agreed on **32 of 32 field decisions**. Nine agreements were shared unknowns, including every answer about who retained defense counsel. The passages describe public litigation and generally say little about the retention agreement. An affirmed verdict alone also left the existence of a jury *award* unknown in one synopsis. These are four local QA fields coded from short human-readable synopses. The test does not measure automatic extraction from full files. [Original results](fresh-coding-results.json) · [Earlier six-case replay and contrasts](portable-results.md)

On the panel used for full-text search, reader B retained six original judgments and coded two new passages. A fresh reader C independently coded all eight. They agreed on **31/32**, including **8 shared unknowns** about insurer retention. They disagreed on whether the White synopsis supports a damages award. It names an upheld verdict. The opinion explicitly records compensatory damages on page 59. For a damages-specific search, require the passage supporting damages or return unknown. Keep both blind votes in the record. [Votes and disagreement](federal-medical/fresh-coding-results.json) · [Reader B](federal-medical/coder-b.json) · [Reader C](federal-medical/coder-c.json) · [Official opinion, printed p. 59](https://www.govinfo.gov/content/pkg/USREPORTS-548/pdf/USREPORTS-548-53.pdf#page=7)

Of **26 fictional source assignments**, 12 mapped, seven mapped in part and seven required review. Independent review had caught two unsupported translations, including treating delayed diagnosis as proof of malpractice. Withdrawing the fleet mapping changed two derived assignments. Restoring it reproduced the prior projection and preserved the original codes and totals. In the separate SALI check, nine sample assignments yielded three codebook-level comparisons to two official concepts and zero authorized matter-level assignments. This is a rehearsal FMG could repeat privately with its own definitions. [Before and after](portable-results.md)

## Public search experiment

We paired two federal retail-premises orders, two property-appraisal rulings, two Supreme Court employment opinions and two malpractice rulings. Each practice has two questions with a usable decision and one with no qualifying decision. “No qualifying decision” refers to these eight documents. A researcher could find one elsewhere.

Two New York state malpractice PDFs returned HTTP 403 to the runner. The original eight-opinion key and coding stand. The first search attempt saved six downloaded-document fingerprints and withheld all scores. Before inspecting any ranking, the medical reviewer chose two individual federal malpractice orders available from GovInfo. Six documents and nine questions carried over. The two new cases and three new questions received a separate lock and an independent check. The two panels overlap and must never be counted as independent replications. [First failure receipt](fresh-search-results.json) · [Original panel review](panel-review.md) · [Replacement panel lock](federal-medical/source-lock.json)

The keyword baseline used the package's existing BM25 word-ranking function. The second arm took that same ranking and kept documents whose practice both blind readers had assigned to the specified practice. The experiment assumes the practice is supplied correctly by the user and the records have been coded. The judges' usable-document keys played no part in the filter. The experimental filter is a comparison outside the synthetic reference search engine. Each arm displayed up to five leads. [Exact implementation](fresh_public.py.txt)

| Result on the same 12 questions | Keyword | Practice filter plus keyword |
| --- | ---: | ---: |
| Usable first result, among 8 answerable questions | 7/8 | 7/8 |
| Usable result in the first three, among 8 answerable questions | 8/8 | 8/8 |
| Showed a lead even though no document satisfied the question | 4/4 | 4/4 |
| Total leads displayed across 12 questions | 60 | 24 |
| Appearances of an explicitly named misleading decision | 15 | 15 |

**The practice filter shortened the reading list. It did not improve the first result or remove any of the named misleading decisions.** On QA5 both methods ranked *Viera* first. *Rymer* was the useful decision in second place: the judge denied both summary-judgment motions and asked the appraisal panel to clarify its roof award. On QC3 both ranked *Monestime* first for a damages cap supposedly granted on every count. That order declined to apply the cap to the nurse-related counts. These are reasonable research leads and unsafe affirmative answers. The next comparison should test whether requiring the issue, party, count, motion and actual disposition produces a cited answer or a justified “no supported match.” Test on unseen disputes. [All ranked lists and source fingerprints](federal-medical/fresh-search-results.json) · [Frozen scoring protocol](federal-medical/scoring-protocol.json) · [Rymer, pp. 8–9](https://www.govinfo.gov/content/pkg/USCOURTS-mnd-0_19-cv-01025/pdf/USCOURTS-mnd-0_19-cv-01025-1.pdf#page=8) · [Monestime, pp. 14–15](https://www.govinfo.gov/content/pkg/USCOURTS-mad-1_21-cv-10403/pdf/USCOURTS-mad-1_21-cv-10403-1.pdf#page=14)

For a worked no-answer search and an independent recount of both result lists, follow the [prompt smoke test](search-audit.md). For the replacement panel, the scorer rejected a reader file with two misnamed metadata keys before any ranking took place. Renaming the keys preserved the votes, quotations and reasons. The [format check](federal-medical/reader-format-check.json) records the fingerprint of the normalized values.

## What happened when the software made a stronger claim?

The focused reference suite passed **110 tests**. The graph check queried which client the firm represented and rejected a payer-only match. Both Turtle and JSON-LD preserved the 148-statement engagement graph and separately the 104-statement motion proof graph. A deliberately orphaned source span failed validation. The offline AI handoff cited `order-source`, version `v1`, characters 0–98, for the synthetic Shore Hotel order. Withdrawing access to the supporting motion caused citation to fail as well. Generated text retained its own unverified status. [Graph and AI test commands, hashes and outputs](graph-ai-check.json)

The full repository wrapper exited 1 with **247 passed, 24 failed and 11 skipped**. All 24 failure IDs matched both the prior pinned candidate and clean baseline. All 28 reference Python files matched the tested snapshot byte for byte. This leaves an open repository release gate alongside the DAD disposition. [Full comparison](wrapper.json) · [Raw wrapper log](wrapper-pinned.log)

Past QA exposed two errors a lawyer would notice. An order search cited a motion requesting relief, and an answer could still be cited after access to a supporting source changed. The repairs require the order itself to support the ruling and recheck all necessary evidence when it is selected or cited. Those repairs are covered in the replayed suite. [Repair evidence and further limits](../../DISCOVERY_BUILD.md)

## Reproduce and audit

Run from the package root with Python and the [exact pinned OWL file](../../reference/sali-alignment.proposed.json). The portable replay records its dependencies and all five component commands. The graph checks also require RDFLib and pySHACL. Public PDF tests need HTTPS access to the named official sources. Source bytes are fingerprinted; the package stores locators, brief synopses, and results. Preserve the frozen answers for regression. Use new, unseen cases and independent reviewers for a new estimate of search quality.

```text
python -B qa/km-review/replay_three.py --sali-owl /path/to/LMSS.owl
python -B qa/km-review/fresh_public.py prepare --panel federal-medical
python -B qa/km-review/fresh_public.py coding --panel federal-medical
python -B qa/km-review/fresh_public.py search --panel federal-medical
python -B qa/replay_discovery.py --sali-owl /path/to/LMSS.owl
python -B reference/verify_review.py --sali-owl /path/to/LMSS.owl
python -B qa/verify_case_graph.py --sali-owl /path/to/LMSS.owl
```

The portable replay reproduced five saved outputs from an isolated temporary copy. The discovery replay reproduced the worked demo, the failure probes, and the prior frozen, control, and practice search results. The previously recorded breadth test found a usable first result on 13 of 49 practice-directory questions for the discovery method and 12 of 49 for keyword search. It used one question per public entry. Neither that comparison nor the much smaller public test measures time saved by FMG lawyers, all-state procedural coverage, or live vendor performance. [Portable run](three-test-replay.json) · [Breadth results](../breadth-first-results.json) · [Local release status](../discovery-dad-status.md)
