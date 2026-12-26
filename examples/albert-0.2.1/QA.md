# What passed, what failed and how to reproduce it

Run `node examples/albert-0.2.1/replay.cjs` from the repository root with modern Node. No package installation, credentials or network service are needed for the candidate replay. [Hosted workflow](../../.github/workflows/validate.yml) runs both versions on the 0.2.1 branch in the isolated comparison, alongside the repository wrapper and AI entry validation. Check the exact head in GitHub Actions before relying on a run.

## Regression inventory

| Checks | Source | Coverage |
|---:|---|---|
| 625 | [Controls](tests.cjs) | Missing and conflicting request fields, altered clauses, current permissions, vocabulary status, population drift |
| 450 | [Graph](graph.cjs) | 50 variations across nine scopes, covering tuples, route direction, grants, fragment provenance and withdrawal |
| 81 | [Assignment bridge](bridge.cjs) | Three positive sealed comparisons and incomplete, conflicting, unavailable or revoked alternatives, including undated C |
| **1,156** | [Replay](replay.cjs) | Assertions include repeated variations. Independent challenges and retrieval questions are separate. |

[Saved expectations](results.json) include the control names, graph example, scores and rankings. Bridge assertions execute directly against the [original 0.2 seals](../albert-0.2/assignment-book.json) and freshly recreated source exhibits using SHA-256. A mismatch throws. The tested comparison returns a clause or a hold. No pricing engine runs.

## Independent challenges and fixes

A separate model reviewer froze 203 core probes and ten extended probes. All core probes passed on retest. Eight extended checks agreed. Two assumed callbacks that receive different objects from the actual source and ID checks. Preserve those differences as interface caveats. The reviewer reproduced and then retested these fixes.

* A permission callback could mutate a previously checked population. Recheck the complete group after the last callback.
* Unverified category entries now give unknown. A failed category read also returns unknown.
* An array hole could omit a declared key pair. A mutable registry could be replaced with an empty constraint. Require dense pairs and a read-only compiled lookup.
* A description could claim review before its evidence existed. Check both recorded and effective order.
* A future denial could suppress a currently valid grant. Separate disjoint intervals, fail closed on overlapping decisions and require explicit direction. Independent graph retest passed 13 regression and 10 direction probes. A simultaneous forward allow and reverse deny conservatively blocks the edge.

The independent probes were ephemeral V8 exercises. The repository retains the principal regressions. No attorney or finance-owner grading occurred.

## Search experiment

[Ranker lock](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/commit/b4226083ba22fd183a41d7121a9ef4175cc5445c) preceded access to the separate evaluator's [panel](panel.cjs). The custodian's original blob was `45f0af6fcae469bcf8dc63499c2cebe890a03a32`. The only panel edit corrected authorship in a comment. A separate model agent recounted the original results. The two methods share the same access filter, tokenization and BM25 score. Only the exact method uses supplied filters. Rankings are produced before opening answer keys. [Evaluator](evaluate.cjs) · [All rankings and labels](results.json)

| On 60 questions in 12 families | BM25 | Exact field filter |
|---|---:|---:|
| Correct first hit on answerable queries | 38/49 | 49/49 |
| Relevant matches returned at five | 57/57 | 50/57 |
| Irrelevant matches shown | 217 | 3 |
| Returned something on an empty key | 11/11 | 1/11 |
| Restricted IDs returned | 0 | 0 |

Each family reuses five documents. Structured constraints often carry information absent from the text. Eight questions have multiple relevant answers. Every missed relevant record had a more completely tagged alternative. Three restricted documents exercised the shared filter. Absence of a leak here is limited to these examples. The two public chronology and scheduling records share tags and appear together on access-wall-1 and -2. On settlement-scope-5 a visible release surfaced for a request for private instructions. That is a specificity error. The restricted record remained hidden.

## After opening the answers

A deliberate stress test removed the alphabetically first matching requested field from the sole relevant record on 41 single-answer questions. Exact matching missed all 41, returned nothing on 39, and returned a wrong result on two. This is a constructed failure condition. It does not estimate how often a firm has missing fields.

The [exploratory review list](review.cjs) keeps text leads with at least one matching field, a gap and no known contradiction. On the original panel it recovered seven missing matches plus 21 irrelevant leads. On the masked panel it recovered 40 of 41 plus 13 irrelevant leads. Fire-origin-4 lost its only requested field. The list correctly withheld it under this rule. The lead list is optional, separate from exact results and never evidence for assigning legal roles.

**Next unseen test.** Commission different writers and independent adjudicators. Freeze eligible IDs per reader, time, revision and metric before ranking. Judge the union of the methods' top results and keep unjudged records separate. Include incomplete sole positives, changed access, conflicting versions, dates, appeals and ambiguous scopes. Compare equal-information baselines with calibrated abstention at matched recall. Measure first supported answer, missed evidence, review minutes and leakage. These prospective checks have no results yet.
