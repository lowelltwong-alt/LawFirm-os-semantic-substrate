# What the December 3 audit changed

**For a KM director.** The reference can help a lawyer distinguish the ruling they need from a document that merely mentions it. The evidence for better firm-wide search is still limited. Start with one question: “Did the court actually set aside the appraisal award for bias?”

1. Open [the Viera order, PDF p. 16](https://www.govinfo.gov/content/pkg/USCOURTS-cod-1_20-cv-00495/pdf/USCOURTS-cod-1_20-cv-00495-0.pdf#page=16). The court denied that request without prejudice and granted limited discovery. The same page contains both outcomes.
2. Open [the results](receipt.json) and find **D1**. A document-wide filter combines the requested remedy with the grant of discovery and returns Viera. Requiring the issue, remedy and outcome to occur in one coded ruling gives an empty qualifying set. **D2** and **D3** still find the two genuine rulings.
3. Try **T89** in [the fresh questions](heldout.json). In *Ames*, did the Court reject Ohio’s alternative merits arguments? No. The Court left those arguments for remand. A search for opinions *rejecting* those arguments should exclude Ames. An answer explaining *why* should cite it. The [source passage](https://www.supremecourt.gov/opinions/24pdf/23-1039_c0n2.pdf#page=11) and [regression checks](replay.cjs) show both uses.

**Follow-up using untagged opinions.** In a new full-text experiment, passage plus keyword search found a qualifying decision in the first three for 16/16 answerable queries. Boosting any recognized SALI label found 15/16. Read the [worked failure and seven missing inputs](raw-search/README.md), or the [classifier test design](raw-search/classifier.md).

## Results readers can reproduce

| Evidence | Result | What the comparison measures |
| --- | --- | --- |
| December 1, eight opinions and 12 searches | In all 12, the two displayed practice-filter hits were already the first two keyword hits in the same order. Both arms kept 15 named near misses. | Fewer leads to inspect. There was no improvement in the ordering of those two hits. [Original rank lists](../kit/qa/km-review/federal-medical/fresh-search-results.json) |
| December 3, development panel, four orders and seven questions | Document-wide Boolean filtering returned exactly the expected documents for 6/7. The same-ruling check did so for 7/7. | Both methods received identical manually coded facts, case scope and dates. Development examples expose failure modes. [Inputs and key](development.json) |
| December 3, held-out panel, four new case families and ten questions | Document-wide filtering got 9/10 sets exactly right. The same-ruling check got 10/10, including four empty sets. One question required two decisions. | Tests the join between fields after coding. A second model reader checked all ten positive sets from official opinions and flagged the *Ames* answer-use distinction. [Questions and evidence](heldout.json) · [Both outputs](receipt.json) |
| Claims and citations | The replay rejects a reversed outcome, a wrong ruling, case, date, page, link or quotation. Missing evidence and incomplete queries have distinct statuses. | Structured claims about the bundled evidence. Short quotations are locators. Their legal meaning was checked by reading the surrounding opinion. [Replay](replay.cjs) |

The independent panel author selected four new public decisions, prepared the facts and questions, and withheld the keyed records until the matching rule was frozen. All 40 task–document pairs have a declared judgment. The second reader received only prompts and source URLs. Both are model reviewers. They can share training data and assumptions. The second reader found an alternative official *Ames* link; the locator in the public fixture uses that pagination. These cases are now public regressions. Reserve new case families for the next blind run.

The free-text questions are displayed for people. Code receives the explicitly supplied fields. A case about the wrong product could still match the same legal fields. No result here measures parsing a lawyer’s wording, extracting fields from a PDF, or ranking live firm records.

## Dated rulings in Rymer

| Date | What the document establishes |
| --- | --- |
| July 28, 2022 | The Eighth Circuit reversed the earlier summary judgment and remanded. [First appeal](https://ecf.ca8.uscourts.gov/opndir/22/07/212259P.pdf) |
| June 20, 2023 | The district court denied both summary-judgment motions, sought clarification of the roof appraisal and stayed the case. This remains the correct document for historical question QA5. [ECF 114, p. 9](https://www.govinfo.gov/content/pkg/USCOURTS-mnd-0_19-cv-01025/pdf/USCOURTS-mnd-0_19-cv-01025-1.pdf#page=9) |
| October 21, 2024 | The district court confirmed the clarified award and dismissed the case with prejudice. [ECF 143, p. 9](https://www.govinfo.gov/content/pkg/USCOURTS-mnd-0_19-cv-01025/pdf/USCOURTS-mnd-0_19-cv-01025-2.pdf#page=9) |
| March 27, 2026 | The Eighth Circuit affirmed the district court’s judgment. [Second appeal, p. 8](https://ecf.ca8.uscourts.gov/opndir/26/03/243356P.pdf#page=8) |

The example tests a date cutoff against the 2023 order, the 2024 confirmation and the 2026 affirmance. The timeline records verified events and does not certify subsequent docket or citator status.

## Disposition of all fourteen findings

| ID | Assessment and action |
| --- | --- |
| F1 · AI graded AI | Separate tasks and blinded source access support a claim of procedural separation. Attorney validation and independence of model error remain open. The new panel records who saw the expected answers and when. |
| F2 · Public comparison | Confirmed on these data. The original trial could detect a change in list length; its two arms produced the same leading pair on every question. Preserve that result. The new comparison includes same-document false positives that discriminate the methods. |
| F3 · Accuracy of the keys | Preserve the historical keys. A fresh model source check supported all eight positive keys and four corpus-empty keys on the scored panel. The original New York medical cases also have official HTML sources. [Occhino](https://www.nycourts.gov/reporter/3dseries/2017/2017_05014.htm) · [Flint](https://www.nycourts.gov/reporter/3dseries/2015/2015_05805.htm) |
| F4 · Later history | Confirmed for reuse of the Rymer answer beyond the dated order. The table and cutoff tests separate different rulings in the same case. |
| F5 · Reader agreement | The arithmetic stands. Original panel: 32/32 agreements, including nine shared unknowns; 23/23 after excluding shared unknowns. Overlapping panel: 31/32 including eight shared unknowns; 23/24 after that exclusion. Every insurer-retention response was unknown. Agreement measures consistency on summaries. [Original votes](../kit/qa/km-review/fresh-coding-results.json) · [Overlapping panel](../kit/qa/km-review/federal-medical/fresh-coding-results.json) |
| F6 · Recall and judging | On 24 searches × 45 fictional records, both readers judged all 1,080 pairs; a third audited a selection. Keyword found all five originally agreed useful records in the top three, the SALI arms found zero. Only four of those five survived third review as confirmed. In the separate 147-search × 196-record benchmark, 3,421 of 28,812 pairs were assessed. Tag-assisted keyword retrieved 160 of 223 known positives at five and keyword retrieved 146. All top-five slots were judged; full-corpus recall is unknown. Keep these experiments separate. [24-search pilot](../kit/qa/practice-search-pilot/RESULTS.md) · [147-search benchmark](../history/fmg-search-simulation/README.md) |
| W1 · Scale | The coded panel added four case families. The separate full-text trial locked 24 decisions across six practice groups and 36 questions. Readers judged all 864 pairs. Four complete groups supplied 16 decisions and 24 questions for ranking. The seven missing texts and two unscored groups limit the result. [Full-text trial and sources](raw-search/README.md) |
| W2 · Synthetic proof guard | Retain the existing synthetic-only proof contract. The separate public example consumes expressly bundled, manually reviewed order annotations. No production ingestion or automatic evidence review was added. [Existing contract](../kit/reference/matter_proof.py.txt) |
| W3 · Baseline | BM25 remains a useful lexical control. The new Boolean baseline receives the same fields as the same-ruling method and may combine values from different rulings. In the separate full-text trial, all three methods searched the same 16 decisions. At three results, keyword found 15/16 answerable cases, keyword plus passage search found 16/16, and adding automatic SALI boosts found 15/16. [Paired scores](raw-search/comparison.json) |
| W4 · No match | Confirmed for the public lead list. The new scorer distinguishes an empty qualifying set, a matching fact lacking a citation and an incomplete query. A separate lookup can cite another outcome on the same issue in a named case. An empty collection result alone cannot establish the answer is legally false. |
| W5 · Software readiness | The December 1 run had 24 failures, 247 passes and 11 skips, with the same failing IDs on its comparator. A later standalone run also failed on both revisions. The December 4 hosted comparison used the pinned sibling repositories and bundled SALI ontology. Albert passed 221 tests and the dated baseline passed 217 after registering six existing baseline tests in the isolated checkout. Both AI front-door checks passed. [December 4 receipt](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/actions/runs/47383452660/job/145217400521) · [Historical wrapper receipt](../kit/qa/km-review/wrapper.json) |
| W6 · Memorization | Unproven. BM25 is deterministic. Famous published opinions may be familiar to model labelers, and the original two panels shared six documents and nine questions. We used new case families and withheld the structured key. The replay also swaps the operative ruling between two opaque fictional records and requires the answer to move with it. Independently coded unfamiliar orders are still needed. |
| W7 · One dictionary lineage | Two versions of one invented dictionary rehearsed migration. A second fictional dictionary reuses the same code and version for a different meaning: a billed deposition instead of a transcript. The new crosswalk entry requires the source dictionary separately and rejects a mismatch. These remain fictional semantics. [Second dictionary](second-codebook.json) |
| W8 · Readability | The three-step walkthrough above gives the reader one question, one source page, one misleading hit and one passing check. Observed usability with a KM reader remains unmeasured. |

## Remaining checks and decision rule

1. Complete the two unscored groups if an authorized source holder can supply the seven pinned decisions. Use the existing questions, judgments and frozen ranker. Report results for the expanded pool separately. [Missing source IDs and offline protocol](raw-search/README.md)
2. Keep the keyword-plus-passage baseline for the next trial. All three rankers returned leads on every one of the eight corpus-empty queries. Test passage-level labels and abstention on fresh case families before using a classifier for answers. Record the supporting passage, false affirmatives, missed answers and requests sent to review. [Classifier test design](raw-search/classifier.md)
3. Keep source extraction, query interpretation, retrieval, citation fidelity and answer correctness as separate scores. Grade all changed positives and negatives blind to the method. One wrong affirmative about relief or a leaked restricted record blocks promotion of the answer path. A candidate that suppresses a known positive needs review before adoption. A firm owner must validate real code definitions and representative searches privately.
4. Ask a KM reader to find the Viera disposition and its page, explain the difference between a lead and an answer, and identify what has been tested. Record success and stumbling points. A failed task is a reason to revise the guide.

## Replay

With Node.js, run `node replay.cjs` from this directory. It reads the bundled records and checks both result sets, cited answers, scope and date boundaries against the saved receipt. It makes no network calls. From the repository root, the normal validation unit suite discovers `test_albert_crosswalk_origins.py`. For the multi-repository release checks use the commands in [the repository agent guide](../../../AGENTS.md).
