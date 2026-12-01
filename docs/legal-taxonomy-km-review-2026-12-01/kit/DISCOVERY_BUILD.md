# Finding prior work with a SALI-first taxonomy

**Local review candidate · December 1, 2026.** A KM director can use this package to explore two different questions. “Which files should I open?” returns ranked leads. “What evidence connects our client to this particular motion and decision?” can be answered when the necessary reviewed facts are available. The second question exposes a common search error. A plaintiff's trucking verdict can contain nearly every word in a request for a trucking defense win.

## Take the five-minute tour

| Try this | What happened in the local demonstration |
| --- | --- |
| Find someone at the fictional firm who handled employer-side wage-and-hour work. Start without a lawyer or client name. | The search returned Maya Chen in the Northstar Foods trial engagement. The employer in the representation record had to match the employer in the work record. A change of proceeding, client or firm broke the tested join. [Inputs and request](reference/matter-discovery-example.json) · [Discovery tests](reference/test_matter_discovery.py.txt) |
| Find the order on Shore Hotel's motion M1. Show who represented the hotel, the ruling on negligent security and the written order. | The structured request checks representation, the issue-specific outcome, the document type and the order-to-motion relationship. A citation needs the order itself to support the requested ruling. [Inputs and request](reference/matter-proof-example.json) · [Demo output with source IDs](qa/discovery-demo.json) |
| Select a result, then withdraw access to a supporting document before citation. | The handoff refused the citation. The test also rejected a secondary source whose version changed while its text remained identical. An exported copy already held by someone else requires its own access controls. [Independent retest](qa/discovery-handoff-review.md) |

```mermaid
flowchart LR
    Q["Lawyer's question"] --> L["Ranked file leads"]
    Q --> R["Explicit facts to check"]
    S["Authorized, versioned sources"] --> L
    S --> V["Check facts in the same engagement and proceeding"]
    R --> V
    V --> G["RDF evidence graph"]
    L --> C["Select a source and recheck access"]
    V --> C
    C --> E["Citation to an exact source span"]
```

### Where SALI fits

The full pinned LMSS v2.0.0 OWL artifact contains 10,487 named classes in SALI's namespace. Of those, 3,699 have a SKOS definition in the file. The curated search lexicon uses 37 official concepts. The larger ontology is available to check a proposed term, while the lexicon records the terms admitted to this retrieval example. Local evidence fields express case-specific roles, versions, review decisions and proceedings. Public FMG practice names live in a dated organization map. The crosswalk to internal firm codes uses a fictional firm. The 22 legacy dispositions are proposals requiring a human decision. [Count, method and digest](qa/discovery-lmss-inventory.json) · [Official pinned LMSS source and license links](reference/sali-alignment.proposed.json) · [Search lexicon](reference/sali-search-lexicon.json) · [Migration proposals](coverage/legacy-migration-review.json) · [Firm crosswalk example](reference/fictional-firm-crosswalk.json) · [FMG directory evidence](coverage/fmg-directory.json)

The package preserves the source IDs if a practice changes its name or a new team appears. To extend it, add the dated public observation, check the pinned SALI edition for the meaning, record a proposed mapping and exercise a positive, a plausible wrong match and an unknown. An accepted equivalence needs a review record. A new ontology edition needs its own pin, mapping diff and replay. Earlier mappings and source versions support historical queries. [Versioned search and mapping implementation](reference/interop.py.txt) · [Mapping and release tests](reference/test_release.py.txt)

## What the search tests found

All relevance judgments below are synthetic. Independently assigned model judgments can challenge the software and one another. Actual search frequency, lawyers' judgments and time saved at FMG are unknown.

For the fresh holdout, the implementation lane received no answer key. Prediction and scoring are separate operations. The scorer checks the input manifest, the ontology bytes, the ranking code, and the judgments used. The lanes share a workspace, so the blinding relied on task separation. These disclosed queries can now serve as regressions. A later independent evaluation needs new questions and matter families. [Holdout manifest](qa/discovery-holdout/manifest.json) · [Prediction and scoring code](qa/evaluate_discovery.py.txt)

| Trial | Keyword baseline | Discovery | Interpretation |
| --- | --- | --- | --- |
| Fresh holdout, 20 questions over 28 records | 16/16 agreed usable records in the top three. 29 agreed material near misses among 85 displayed leads. | 16/16 in the top three. 21 agreed material near misses among 63 displayed leads. | Both had 16 usable hits across 80 available top-five slots on answerable questions. Discovery displayed eight fewer agreed near misses and 22 fewer hits overall. [Queries](qa/discovery-holdout/inputs.json) · [Graded ranks and fingerprints](qa/discovery-fresh-score-current.json) |
| Six known-answer controls | 6/6 usable found, six material near misses | 6/6 usable found, six material near misses | Each control includes a useful case and tempting alternatives. Remaining unjudged hits are visible. [Scores](qa/discovery-controls-score-current.json) |
| Twenty-four practice-workflow questions | 4/4 agreed usable records found, nine material near misses | 4/4 agreed usable records found, nine material near misses | Only four questions had a known usable record after review. The corpus often lacked the requested facts. [Per-query scores](qa/discovery-practice-score-current.json) · [Corpus author audit](qa/practice-search-pilot/AUTHOR_AUDIT.md) |
| One question for each of 13 public sections and 36 teams, over 300 narratives | First result judged usable on 12/49, partial on 16, wrong on 17, reviewers split on four | First result usable on 13/49, partial on 16, wrong on 15, reviewers split on four, one empty | Two readers reviewed 60 distinct question–first-result pairs with the search method hidden. A third checked every disagreement and sampled agreements. This is a breadth diagnostic with one question per entry. [Per-practice results](qa/breadth-first-results.json) · [First panel](qa/breadth-panel-a.json) · [Second panel](qa/breadth-panel-b.json) · [Independent audit](qa/breadth-panel-audit.md) |

The fresh panel met the proposed 25% reduction in the **count** of agreed near misses while retaining known recall. Fixed-slot precision showed no improvement. Near-miss judgments were nonexhaustive, both discovery and keyword search showed 20% known usable slots, and the other two scored panels showed no reduction in agreed near misses. Strict verification returned zero hits on these narrative panels. The demonstrations of verified answers use richer reviewed records. The evidence supports further KM evaluation. A claim of consistently better search would require stronger results on unseen representative matters. [Prespecified comparison rule](qa/SEARCH_REPAIR_PLAN.md)

The separate deterministic check exercised 10,752 combinations in each traversal direction with zero mismatches on six exact terms, dates, role and proceeding constraints. For geography the package carries 56 state, DC and territory profiles and 226 federal and ADR entries. These counts measure contract consistency and source inventory. The 49 practice questions provide the separate, much smaller measure of search usefulness. [Matrix, scope and unresolved coverage](qa/discovery-completeness.json) · [State and territorial inventory](coverage/state-forums.json) · [Federal and ADR inventory](coverage/federal-forums.json)

### Two remaining search failures worth seeing

* **Wrong side and outcome.** For “Defense verdict for a trucking company after a road collision,” discovery put the injured driver's jury award first, the defense verdict second, and another plaintiff verdict third. A top-three success metric alone conceals the first wrong answer. A production adapter should be tested on the *beneficiary of the disposition*, the represented party and the proceeding. [T01 and records H03, H01 and H26](qa/discovery-holdout/inputs.json) · [Graded rankings](qa/discovery-fresh-score-current.json)
* **Wrong professional and service.** For accountants sued over a deficient audit, discovery ranked a backup service provider first. An accounting firm defending inaccurate-audit allegations appeared fifth under keyword search and outside discovery's first five. Even that relevant lead lacked explicit filing evidence. Test the profession, professional service, allegation and proceeding together. [Exact records and audit](qa/breadth-panel-audit.md)

### What broke and how we fixed it

The [exception record](qa/discovery-exceptions.json) keeps source paths, exact affected records and reproduction details for the observed failures. It distinguishes verified causes from ranking hypotheses.

| Observed failure | Repair and the test that would catch a recurrence |
| --- | --- |
| The verifier accepted an unsupported forum or outcome. A diagnostic also accepted a generic explanation that echoed the user's question. | The strict parser accounts for remaining qualifiers and identifies unsupported requirements. The grader checks the reason code and substantive explanation. Of 14 open probes, ten returned the required result and four explicitly deferred. All 11 deliberately corrupted outputs failed grading. The four deferrals cover filing forum, filing date, alternatives and motion outcome in free text. [Original diagnostic](qa/search-requirements-20261201.json) · [Final diagnostic](qa/discovery-probe-final.json) |
| A transcript disappeared when representation was evidenced by a different document in the same proceeding. Reversed role language could also be interpreted in the wrong direction. | The verifier joins eligible representation evidence within the engagement and proceeding. Scope, denial, reverse-role, wrong-proceeding and authentic-but-irrelevant quote tests exercise both acceptance and rejection. [Search regressions](reference/test_discovery_search.py.txt) · [Evidence tests](reference/test_evidence_search.py.txt) |
| An opposing disposition could produce a graph that disagreed with a source-based proof. | The graph validator checks the source evidence and proof status. Matched motions, different motions, conflicting decisions, version substitutions and an invalid assertion collection have explicit challenge cases. [Independent graph review](qa/discovery-proof-review.md) · [Challenge output](qa/discovery-proof-challenges.log) |
| A request for an order cited the motion. The first repair still accepted a different source's grant when the selected order itself lacked evidence of the grant. | Selection now requires the reviewed order-to-motion link and the requested outcome on the same source version and quoted span. The independent checker reconstructed the order citation and tested a missing outcome, an opposing denial and the wrong motion. A real order may spread its ruling across pages. That case requires a reviewed multi-span method. [Selected citation](qa/discovery-demo.json) · [Independent retest](qa/discovery-proof-review.md) |
| A result could still be exported, selected or cited after access to a different supporting source changed. A fabricated span identifier could survive export. | Each operation revalidates its sources and dependencies, including present access, version, digest and span identity, against a caller-maintained registry. The independent checker exercised revocation, expiry, a changed version with identical bytes and forged evidence. [Handoff regressions](reference/test_ai_handoff.py.txt) · [Independent retest](qa/discovery-handoff-review.md) |

## Reproduce the local build

Use Python and the dependencies listed in the [package overview](README.md). From this package directory, point to the exact pinned OWL file. A different path works with the same bytes.

```text
python -B reference/demo_discovery.py --sali-owl ../sali-v2.0.0-LMSS.owl
python -B reference/matter_discovery.py reference/matter-discovery-example.json
python -B reference/proof_graph.py --cases reference/matter-proof-example.json --format turtle
python -B qa/replay_discovery.py --sali-owl ../sali-v2.0.0-LMSS.owl
python -B reference/verify_review.py --sali-owl ../sali-v2.0.0-LMSS.owl
```

The replay compares the demo, open diagnostic, predictions, source fingerprints and task-level scores with the recorded files. For the directory-wide rank-one evaluation, run `python -B qa/practice_breadth.py` with the pinned file in the location shown, then `python -B qa/breadth_review.py score`. Both commands write refreshed development receipts. The blinded grading input and both panels stay available. [Replay output](qa/discovery-replay.log) · [Reference suite](qa/discovery-reference-suite.log) · [Repository comparison, commands and exit status](qa/discovery-repository-review.md)

## Release and safe use

The current GitHub `main` checked for this report points to the [published 0.2.2 review example](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/tree/b8e0f8fd16e85823bd786bbcbff4532d3943ee87/examples/slices/04-legal-taxonomy-reference). The December 1 files described here are local to this candidate.

This build used deterministic local ranking, graph and replay code and independent model reviewers. For the two directory-wide panels, the requested routing was `gpt-6.1-terra` at medium and high reasoning respectively. Both saw questions and texts with the ranker identity hidden. A separate reviewer checked their disagreements and traced an actual result. The parent routing request was `gpt-6.1-sol` high with the existing default service tier. Runtime billing, exact backend selection and per-lane token totals were unavailable. No paid vendor API or external model endpoint was used.

* **Mapping and confidentiality.** A result labeled verified means the explicit requirement was supported by reviewed synthetic assertions at the specified cutoffs. The caller supplies the identity mapping, evidence authority, clock and access decisions. An exact quote does not determine the legal meaning. Real internal codes, access controls and confidential content would require the firm's own review. [Evidence model and limits](qa/discovery-proof-review.md)
* **AI portability.** JSON/JSONL, source identities and RDF Turtle/JSON-LD are exercised locally. A future DeepJudge, CoCounsel or other adapter must supply real entitlements and pass the same source-selection, revocation and citation tests. A generated sentence stays unverified. [Interoperability and vendor evidence](SEARCH_INTEROP.md)
* **Compatibility and rollback.** The search CLI defaults to discovery. Existing Python callers retain their strict default. Pass `--mode sali_with_context` to the search CLI to request the strict behavior. The proposed changes can be set aside as a local package without migrating firm data. The [base manifest](base-manifest.json) and [legacy review table](coverage/legacy-migration-review.json) identify the comparison point and proposals.
* **Release status.** The [current focused suite](qa/discovery-reference-suite.log) uses the pinned ontology. The repository wrapper and DAD release preflight remain open. The release check also identifies public-source, geography and human-review gaps. A state directory pointer establishes a research starting point. Detailed local courts, agencies, procedures, document names and all practice combinations require further source work. [Repository comparison](qa/discovery-repository-review.md) · [DAD status](qa/discovery-dad-status.md) · [Strict completeness result](qa/discovery-completeness.json)

For a stakeholder using an AI assistant, the [AI reading order and suggested prompts](AI_REVIEW.md) map each question to its inputs, implementation and QA.
