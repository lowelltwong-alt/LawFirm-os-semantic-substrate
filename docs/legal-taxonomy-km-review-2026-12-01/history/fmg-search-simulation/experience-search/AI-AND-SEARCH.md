# What a better model can do with this taxonomy

A lawyer asks, “Have we defended a shipper on this allegation before, including matters that closed years ago?” A useful result identifies the represented client, the count the other party asserted, the proceeding, and a date when the firm's defense assignment and that count overlapped. The closing date explains why the matter can appear in an experience search while being absent from a current-work search. A counterclaim the shipper brought against somebody else remains separately searchable.

## Use the taxonomy in three places

| Job | What the model can propose | What the system must check |
| --- | --- | --- |
| Understand the question | Recognize that “have we ever defended” asks for past experience, “still handling” asks about active work, and “we brought the counterclaim” specifies a direction and a client. | Use the correct time window and represented party. When the question genuinely has two meanings, show or ask about the differing interpretations. |
| Read the file | Propose typed facts with stable identifiers, exact source passages, document version, effective dates, and an explicit unknown for missing evidence. | Resolve identifiers, verify scope, dates and source eligibility, and authenticate access and any human attestation before a result is represented as verified. |
| Retrieve and explain | Find broadly relevant matters through text or semantic similarity and summarize the evidence for a result in language a practitioner understands. | Enforce the access rules of the actual matter system first. Apply the stricter facts for a verified-experience query. Return the matched claim and supporting evidence. Clearly identify lower-confidence discovery suggestions. |

A change of model can improve extraction or ranking while preserving the existing concept IDs, relationships, dated mappings, examples and test questions. Preserve the original wording alongside every label so a later model can reconsider a proposal. A previously accepted or rejected model suggestion should carry its model/version, evidence and review status. The local prototype uses synthetic data. Authentication of a production matter system, confidential document ingestion and access control integration require separate verification.

## Where the signal comes from

For a particular query, the unknown is whether a candidate matter is relevant. Judge relevance at that level. A rare county name can distinguish almost every file and still be useless for finding who defended an allegation. In contrast, the identity of the party against whom a count was asserted can eliminate a plausible but wrong result.

Measure first-result relevance, confirmed relevant documents per five reviewed, and missed known relevant matters on a completely judged subset. For a binary filter, compare the uncertainty about relevance before observing pass/fail with the remaining uncertainty after observing it, within each query. The difference is conditional mutual information in bits. This is a diagnostic: a filter that selects *only wrong* matters can also convey information. Always inspect precision, recall and the actual IDs alongside the bits. An abstention should be visible and distinct from a supported negative decision. [Information retrieval evaluation](https://nlp.stanford.edu/IR-book/html/htmledition/information-retrieval-system-evaluation-1.html) · [Entropy and information gain](https://www.teach.cs.toronto.edu/~csc311notes/decision_trees/dt_infogain.html)

## What would justify switching models

Freeze the corpus, access rules, query intents, taxonomy version and evidence policy. Run the existing and proposed models on the same unseen source documents. First score field accuracy, citation entailment, unsupported assertions and appropriate abstentions. Then run the same retrieval engine on each model's proposed fields and compare the ranked results. Separately compare the existing and proposed rankers with labels held fixed. This isolates improvements in reading from improvements in ranking.

Before a real rollout, have KM and practice reviewers independently judge representative searches using the current workflow as the baseline. Collect time to first usable matter and how many wrong results a lawyer inspected. Retain difficult cases with unknown payer, co-clients, cross-proceeding evidence and completed assignments. A change that saves reading time while continuing to return the right matters has earned its place.

The [eight-record reading probe](ai-probe/score.json) demonstrates one model proposing fields with passage IDs. The [search evaluation](metrics/README.md) tests other stages separately. Neither exercise measures the accuracy of a future model or establishes that a public source reveals who retained FMG.
