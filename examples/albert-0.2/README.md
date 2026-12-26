# Albert Taxonomy 0.2

**A litigation search experiment by Lowell Wong.** This separate candidate extends the [December reference](../../docs/legal-taxonomy-km-review-2026-12-01/README.md). **Lowell Wong’s Logos project is an intellectual parent of Albert 0.2.** Its work on evidence, review and the exact scope of a claim shaped how Albert evaluates legal records. [Design history and credits](DESIGN.md)

[Explore with an AI](AI_START_HERE.md) · [Vocabulary and roles](VOCABULARY.md) · [QA and blind comparison](QA.md) · [Browse four worked examples](examples.json)

## Which instruction applies?

[Compare three assignments from the same carrier](assignment-review.md). A Road chronology has a different limit from Yard. Missing dates put the comparison on hold. Review who can instruct counsel, what a reader may see, and why none of the examples authorizes work.

## Who is the client when the carrier pays?

[Follow a trucking defense](INSURANCE.md) from appointment to settlement review. Compare two firms, an employee and a disputed additional insured. Then [trace the bill and retainer](FINANCE.md). See how $40 of unapplied carrier cash can coexist with a $40 open invoice.

[84 candidate relationships](RELATIONSHIPS.md) · [17 litigation stages and 25 firm functions](OPERATIONS.md) · [Legal sources and SALI anchors](LAW_AND_SOURCES.md) · [340 additional synthetic checks](QA.md)

## Start with a real search problem

Imagine asking for orders granting a motion to exclude fire origin testimony. The first order denied it. On renewal the court granted it. A keyword search ranked the denial first. Matching the party, issue, requested result, document type and party's role **within the same ruling** selected the grant. See Q1271 in the [synthetic examples](examples.json).

Now look at Q1377. The order says the court denied the motion. The coded record omits the outcome. A strict filter loses the right document. A lawyer still benefits from a separate list of possible leads and a direct link to the passage.

**Recommendation for a pilot** — Show screened candidates and keyword leads separately. Require a reviewer to open the underlying source before relying on a conclusion. A missing field should trigger review.

## What we learned

| On the frozen synthetic panel | Keyword | Same-ruling filter |
|---|---:|---:|
| Right first hit on 320 answerable searches | 241 | 259 |
| Correct empty list on 80 searches with no answer | 0 | 80 |
| Answerable searches with an empty list | 0 | 61 |
| Average share of relevant documents found in the first five | 100% | 77.8% |

The filter had structured information the keyword baseline did not have. Removing practice and state tags changed zero first results. **The study leaves the value of taxonomy tags in real firm search open.** [Full comparison](QA.md)

## How to explore

1. Browse [Albert’s 22 local concepts](../../docs/legal-taxonomy-km-review-2026-12-01/kit/reference/practice-vocabulary.json) and [the SALI base](../../docs/legal-taxonomy-km-review-2026-12-01/upstream/lookup/README.md). The new [litigation guide](VOCABULARY.md) describes the added distinctions.
2. Trace one synthetic result from [source and engagement](matrix.js) through the [evidence checker](proof.js) to [two linked claims](graph.json).
3. Inspect [all 400 ranking records](results.json) or the [breakdown by practice](summary.json). The [test log](checks.json) includes independent challenges.
4. Take one workflow to a practice reviewer. Try two similar orders, a motion asking for the same relief, an appeal, a restricted source and an example with no answer. Keep case materials in the firm's approved environment.

The project uses synthetic inputs here. It is a reference for discussion and testing. It has no live firm integration or attorney validation. The earlier [attribution terms](../../docs/legal-taxonomy-km-review-2026-12-01/LICENSE.md) describe the materials covered in that edition. SALI retains its own terms.
