# Taxonomy QA, public research and fixes

**If a search fails, start with the [exception procedure](EXCEPTIONS.md).** It covers unknown evidence, bad joins, local terminology, shared vocabulary defects and incorrect answer keys. The [exception register](EXCEPTION-REGISTER.md) shows actual examples and their disposition.

## What the public files establish

| Evidence and test | Verified result | Limit |
| --- | --- | --- |
| [Florida professional-liability report](claims/RECEIPT.md) | Three checks passed on a hashed regulator PDF. It reports 3,651 closed claims and separates indemnity from defense-counsel expenses and other loss-adjustment expenses. | Aggregate evidence. A particular claim, lawsuit, firm or attorney engagement cannot be identified from those totals. |
| [Two federal opinions](court/manifest.json) | Ten source-page checks distinguished an underlying premises case from a separate dispute over defense and coverage. One docket’s “Insurance” category illustrates the risk of using an administrative code as a role label. | The official PDFs were read and hashed in memory. The manifest retains references and pinpoints. A court's decision does not identify an insurer’s engagement of counsel unless the document supports it. |
| [Four government datasets](sector-tests/README.md) | Source-byte and field checks passed on FTC complaint data, U.S. Courts district filings, BLS workplace fatalities and BJS state tort trials. Eight positive or negative inference checks passed. | The statistics have different years, units and denominators. They are suitable for vocabulary, realistic scenario design and guarding against unsupported inferences. |
| [Blind public decision passages](public-holdout/grades.json) | A separate model answered five questions about six decisions. The grader found agreement on all five answer sets and six evidence units. The original challenge, key and provenance hashes matched. | Five cases came from New York. Human-written or model-assisted passage selection and model grading cannot establish attorney-validated accuracy. Full-source file bytes were not archived for this six-case exercise. |
| [Practice-by-practice public source fit](practice-sources/README.md) | Scouts identified candidate sources for 49 practice sections and teams and assessed each of 147 representative questions. The first source selected was a direct fit for 5, partial for 66 and a gap for 76. | This is a research map. A gap for one source says little about alternative public sources. Private advice, local codes and firm-specific roles can require approved internal evidence. |

Review the report sources directly when working with a new data release. Florida OIR provides a public professional-liability tracking system. The New York Law Reporting Bureau publishes decisions that distinguish coverage proceedings from underlying liability claims. The federal statistical database supplies administrative case metadata. Each serves a different purpose in the test design. [Florida OIR](https://floir.gov/tools-and-data/professional-liability-tracking-system) · [Example New York coverage opinion](https://www.nycourts.gov/Reporter/3dseries/2017/2017_04384.htm) · [Federal Judicial Center](https://www.fjc.gov/research/idb)

## Implementation decision

Checking alternate public files improved six of eight reexamined source fits. Across the full 147-question map, the resulting assessment is 7 direct, 68 partial and 72 unresolved for the sources inspected. This records how much the public collection can establish. It is a separate question from whether the taxonomy can express the answer. [Alternate sources and exact pinpoints](practice-sources/second-pass.json)

The [reviewable role-search candidate](fix-candidate/REVIEW-CANDIDATE.md) adds scoped proof for the same firm, client, engagement, proceeding and allegation. A reviewer attests to each piece of supporting evidence. Two independent historical counterexamples led to a shared time rule: which evidence was known at the time of the search and when the assertion was effective are separate facts. The opt-in verified entry point reports its assurance level.

The original and candidate each passed the same 64 existing tests with the pinned SALI ontology. The candidate also passed 14 strict-mode tests. The original missing-ontology run and its failure output remain available. [Original failure](fix-candidate/AFTER-TESTS.txt) · [Final existing suite](fix-candidate/FINAL-SUITE.txt) · [Strict suite](fix-candidate/FINAL-STRICT.txt) · [Independent review](fix-review/REPORT.md)

The legacy search retains its original behavior. Human-attested results depend on the evidence actually being reviewed and the asserted scope being truthful. Historical experience search for a concluded engagement and claim-level representation in a counterclaim still need separate design and review.

The query generator (external input omitted; original reference: `../engine/ITEM-INTERPRETATION-RECEIPT.md`) received a second, smaller correction across all 53 family–item pairs. Its original label remains accessible, with a separate kind for an artifact, activity or mixed term. Unreviewed additions fail validation.

## What to do next

Prioritize the two unresolved search needs that change a practitioner’s answer: past engagements and claim-specific roles when parties counterclaim. For each, reserve fresh independently adjudicated positives, confusable negatives and genuinely unknowns. Track unsupported firm or client claims separately from ordinary ranking misses. Compare the first five results against the current search and document the evidence behind each true positive. A working group can review this local candidate while KM and practice owners decide what evidence their environment can supply. [Evaluation design and proposed decision gates](VALIDATION-DESIGN.md)

For commands and recorded outputs, use the [packet replay receipt](../QA-REPLAY.json). The [nationwide package](../README.md) indexes geography, agency, court and SALI evidence. All QA here uses public or synthetic material.

For the consolidated experience-search scorecard and its blind-test limitations, see [Experience search: evidence and scorecard](../../experience-search/README.md).
