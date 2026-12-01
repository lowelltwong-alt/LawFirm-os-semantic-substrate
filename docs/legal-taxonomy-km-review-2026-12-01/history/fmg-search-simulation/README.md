# Finding prior matters across FMG practice areas

[Nationwide geography, practice and forum search package](permutations/README.md) · [Public-file tests and exception handling](permutations/public-qa/README.md)

**Verdict.** Use depth.3 for a KM design pilot. Tags can retrieve a useful candidate set; claims about precisely who defended what still need evidence at the party, proceeding and allegation level. Boosting a plain-text search with the tags produced modest gains in this synthetic test and still surfaced many irrelevant matters.

[Practice-by-practice results and all 147 questions](GROUPS.md) · [Actual returned records](retrieval.json) · [Judgments and scores](scores.json) · Claude findings reproduced (external input omitted; original reference: `claude-replay/VERDICT.md`)

## Scale and method

The 13 practice sections and 36 interdisciplinary teams each contributed three distinct questions and four short matters. The three prompts covered familiar work, a plausible unusual situation, and a commonly confused need. Authors linked their reasoning to public practice descriptions. Examples include accounting firms responding to regulators, an air carrier defending hangar damage, disputed warranty coverage after an acquisition and a former trial defendant becoming the appellant. The public sources do not disclose the firm's matter volumes or prove any of the fictional files belonged to FMG. [Public directory](https://www.fmglaw.com/service-areas/) · Source and case packets (external input omitted; original reference: `authors/`)

All **147 searches** ran on the same **196 narratives**. Comparing every query to every record produced **28,812 possible pairs**. Reviewers assessed **3,421 distinct pairs**, including 2,880 preselected topical comparisons and 541 supplemental comparisons. The supplemental set included every previously unjudged result in either global top five and one additional control per question. Of the reviewed pairs, 223 were relevant, 3,157 irrelevant and 41 uncertain after adjudication. The other 25,391 pairs have no relevance label. Eight queries had no confirmed positive in the judged set.

The native engine searched model-assigned depth.3 tags. Thirty queries had no defensible tag filter; 47 narratives received no active term. Two experimental ranked methods used BM25, with ties resolved by opaque record ID. The assisted method boosted an existing lexical candidate's score by 50% if it matched the tag query. No corpus group, answer key or judge decision was used by retrieval. [Protocol](PROTOCOL.md) · [Implementation](search.py.txt) · [Inputs and hashes](source-lock.json)

| Metric | Plain text | Tag-assisted text |
| --- | ---: | ---: |
| Searches with a confirmed relevant first result | 82 / 147 | 90 / 147 |
| Searches with a confirmed relevant matter anywhere in the first five | 121 / 147 | 128 / 147 |
| Confirmed relevant results in all 735 first-five slots | 146 | 160 |
| Confirmed irrelevant results in those slots | 569 | 553 |
| Uncertain results in those slots | 20 | 22 |

Across 49 queries per intent, the number with a confirmed hit in the first five went from **45 to 47** for ordinary questions, **40 to 42** for unusual situations, and **36 to 39** for easily confused needs. The unranked native tag engine returned 1,279 query–record pairs, including 149 confirmed relevant, 512 confirmed irrelevant, 31 uncertain and 587 unjudged. Its output is an unranked set and has a different denominator from a five-result list.

## Quality controls that changed the work

The high-reasoning reviewer rejected drafts with off-specialty queries, predictable answer positions and unrelated decoys. Authors rewrote them before sealing. The reviewer accepted the revised corpus as a synthetic challenge while flagging near-duplicate questions and terse narratives. Separate workers translated only the masked questions and tagged only the masked records. Independent judges reviewed entire assigned pools. Authors and judges disagreed about at least one home-pool record on 39 questions, counting uncertainty. Author keys did not drive the scores. [Precheck](quality/PRECHECK.md) · Blind inputs (external input omitted; original reference: `blind/`)

A second blinded read covered 248 pairs. The judges agreed on 237. Fourteen pairs were positive for both reviewers, and sixteen were positive for at least one. All eleven disagreements were adjudicated individually. One buyer alleged earn-out manipulation; the summary never said a lawsuit was filed. The adjudicated label for a search requiring a filed suit was uncertain. The high-reasoning audit also found a hospital-injury query translated too narrowly to require negligence and a potentially overstated medical-malpractice tag. Results measure one labeling and translation pass. [Disagreements](quality/judge-comparison.json) · [Adjudication](quality/adjudication.json) · [Higher-reasoning audit](quality/POSTCHECK.md)

Returning everything produced 3,157 known false inclusions. Returning nothing missed all 223 known positives. Retrieval was invariant to reversing input order. A separate technical reviewer reproduced both native commands and verified frozen output hashes and all 47 package files. No attorney or actual FMG user validated these results, and no empirical cost or token telemetry was available. All scoring used local deterministic code; no external paid classification service was used. [Replay record](quality/REPLAY.md)

## What Claude's report changes

The review used five local scratch runs. All 27 prespecified role-search predictions reproduced; the reviewer classified 18 as meeting its rule, two as failing and seven as judgment calls. The seven term searches with deliberately wrong or broad tags reproduced their predicted mismatches. Those are useful stress tests of supplied labels.

1. Highest integrity priority: a pleading from another matter or letter for another firm could support an apparent match. Bind source, client, count, proceeding and mandate before calling a result confirmed defense experience.
2. Add an explicit historical experience mode that preserves effective intervals and which evidence was available. Current point-in-time matching legitimately loses a concluded case; an “ever handled” search needs a different operation. Model counterclaims as distinct capacities/claims so they cannot erase a supported defense.
3. Clarify the driver, premises-security, insurance-producer and privacy-program boundaries. Keep the existing bad-faith term stable. Ask a jurisdiction-competent reviewer about a separately mapped negligence-only failure-to-settle theory. Federal or state court location alone cannot decide the governing law or theory.

## Replay

Run these commands from the workspace containing the original depth.3 package. The explicit output files are local QA artifacts.

```powershell
python -B fmg-search-simulation/prepare.py
python -B fmg-search-simulation/search.py
python -B fmg-search-simulation/compare_judges.py
python -B fmg-search-simulation/score.py
```

For state, federal and administrative coverage, see the [jurisdiction test packet](courts/README.md).

For the consolidated experience-search scorecard, native and model-reading comparisons, and reproducible checks, see [Experience search: evidence and scorecard](experience-search/README.md).
