# FMG matter-finding pressure test

**Decision for KM review.** Show depth.3 as an optional design pilot. It can distinguish several common issues, but does not yet answer a representative range of FMG-style experience questions from tags alone. A public team heading identifies the audience for a test. The useful test asks for a case a lawyer would want and includes a plausible wrong result.

The live directory checked on November 25, 2026 lists **13 practice sections and 36 interdisciplinary teams**. The October inventory recorded 35 teams and omitted Employer Restrictive Covenants. The November 24 design exercise included the 36 teams in its directory matrix, with fixtures pending for several. That exercise's 53 checks concerned a different design. This run used the actual opt-in vocabulary **0.1.1+depth.3**, with 53 concepts. [Official directory](https://www.fmglaw.com/service-areas/) · [Dated names](directory.json) · Earlier design QA (external input omitted; original reference: `../FMG_DEFENSE_BREADTH_QA_REVIEW.md`)

**Start here:** [All 13 section searches and 36 team contrasts](matrix.md) · [Research and three tested SALI examples](RESEARCH.md) · [Detailed search results](results.json)

## What ran

One subagent authored 28 synthetic narratives and a sealed relevance key. A second labeled the records using the existing vocabulary without seeing questions or expected answers. The lead translated the questions without seeing the narratives or key and froze the tag queries and plain-text rules before scoring. A separate agent checked the relevance key, documented the overlap between Q08 and Q15 and independently replayed the final section and team outputs. The labels and expected answers are model judgments. This run provides no attorney or firm validation and uses no production matter data.

| Method on the 13 section questions | Entire expected set returned | Wrong inclusions | Missed relevant records |
| --- | ---: | ---: | ---: |
| Existing depth.3 tags | 5 / 13 | 11 | 2 |
| Text patterns only | 9 / 13 | 4 | 0 |
| Tags with a text filter; text-only if a tag query is unavailable | 11 / 13 | 1 | 1 |

These are counts of record–question pairs across the same 28 narratives. With the two cross-practice questions included, the counts for exact answer sets were 6/15, 9/15 and 11/15 respectively. Q15 overlaps the property-coverage question Q08. The primary 13-section summary avoids counting that near-duplicate twice. A single good result on a small corpus does not establish that a tag fully expresses the question.

Three searches explain the limits:

- **Insurance coverage.** Tags found both property-coverage matters. The cross-practice cyber-policy search missed R44, even though it explicitly described insurer advice. A policy covering cyber risk does not imply that counsel did cybersecurity incident work.
- **Data breach response.** R46 described counsel coordinating the response but did not specify investigation or notices. The blind tagger kept the broad cybersecurity and privacy tags. Forcing either specific work tag would add facts to the matter.
- **On-call trial work.** R66 described assisting a trial team. Using the trial-takeover tag would misstate counsel’s role. Text found R66 but also R38, which expressly said assistance was never provided.

## Team contrasts

All 36 teams received a representative question and synthetic positive/negative examples. After independent fixture review the final team corpus held **89 test records**. It includes deliberately closer negatives that share broad tags. These are authored contrasts with preassigned tags, separate from the sealed section exercise.

- **4 direct queries** found just the target in all four contrasts. They concerned legal malpractice, medical malpractice, negligent selection of a motor carrier, and wage-and-hour issues.
- **30 queries** had a defensible broad filter that omitted a material qualification. Only 6 of those returned exactly the target even within their small contrasts. For example, a generic securities-arbitration matter can involve an expense dispute, and a premises-injury matter can involve a warehouse rather than a hotel.
- **2 queries** lacked a defensible tag filter in this exercise. They concerned electronic discovery and records-production work, and disability discrimination in a housing rental decision.

These results describe one question per team. Other questions within the same teams can have different outcomes. The section labels in the authored challenge include historical aliases. The dated directory preserves the current public headings. The public website establishes neither FMG’s internal codes nor the volume or priority of any case type.

## QA records and replay

From the parent workspace run:

```powershell
python -B fmg-practice-pressure-review/pressure_test.py
python -B fmg-practice-pressure-review/sali_probes.py
```

From `taxonomy-depth-3-preview/examples/slices/04-legal-taxonomy-reference` run the package suite with the verified local OWL dependency:

```powershell
$env:LAWFIRM_TAXONOMY_SALI_OWL = (Resolve-Path ../../../../sali-v2.0.0-LMSS.owl).Path
python -B -m unittest discover -s . -v
```

The first suite run without this setting produced one failure and five errors because the default `LMSS.owl` could not be found. The rerun with the pinned file passed **64/64**. All 47 files in the opt-in folder matched their archived versions after testing. The pressure-test runner checks input identity, rejects unrecognized tags, and compares forward and reversed execution. Its exit code indicates successful execution. Semantic misses are preserved in the results. [Initial suite log](baseline-stderr.txt) · [Pinned suite log](pinned-stderr.txt)

| Evidence | Files |
| --- | --- |
| Questions, case narratives and frozen relevance | [Questions](challenge/queries.json), [records](challenge/records.json), [key](challenge/key.json), pre-scoring hashes (external input omitted; original reference: `challenge/SHA256SUMS`), [independent key corrections](key-review.json) |
| Label and question translation decisions | [Blind tags and rationales](record-tags.json), [frozen query translations and text rules](query-translation.json) |
| Team calibration and corrections | [Initial fixture pairs](team-pairs.json), [review corrections and closer negatives](team-review.json), [results](results.json) |
| Reproduction and next design choices | [Runner](pressure_test.py.txt), [SALI comparison](sali-probe-results.json), [source research](RESEARCH.md) |

The local test and research packet is the only new deliverable. The source package and GitHub were left read-only. Agents were routed to two economy research/checking roles and two balanced, separated fixture-author and labeling roles. Commands performed the retrieval, replay and OWL checks locally. No paid API or vendor access was used. Per-agent token and dollar usage were unavailable.
