# Optional practice vocabulary for experience search

**Review decision.** Would these distinctions help a lawyer find an appropriate prior engagement? The option adds 31 proposed terms to the released example's 22. It includes six additions from the Claude comparison review.

## Try three searches

| Experience requested | Coarse search in the development examples | With the option |
| --- | --- | --- |
| Alleged negligence in choosing a freight carrier | Transportation liability retrieves three collision engagements | Requiring freight carrier selection returns the broker-selection matter. Driver hiring and driver inattention drop out. |
| Business interruption under a property policy | Property coverage retrieves three engagements | Requiring business interruption returns the interrupted-production engagement. The causation/exclusion and bad-faith matters drop out. |
| Counsel tracking public legislation | The base dictionary has no dedicated monitoring term | Public policy monitoring retrieves the trade-group engagement. An insurance policy review and an economic development strategy are different work. |

The examples use explicitly assigned tags. Tag search intersects terms within a single record and follows same-facet broader links. For “Find freight brokers our firm defended against carrier-selection claims,” use the separate evidence-backed defense search. It links the firm and client subtype to the exact party named in the allegation, within the same engagement and proceeding. Each match returns source IDs for representation, the allegation, and the defendant role. [Synthetic defense cases](role-search.example.json) · [Role-search contract](role-search.schema.json)

## What is in the option

| Public practice area | Proposed distinctions to review |
| --- | --- |
| Tort & Catastrophic Liability | Freight carrier selection, driver hiring, driver retention or supervision, negligent entrustment, negligent security, bodily injury from a physical premises condition |
| Insurance Coverage & Extra-Contractual Liability | Business interruption, cause of property loss, policy exclusions, alleged claims-handling bad faith, alleged bad-faith failure to settle, insurance agent or broker liability |
| Construction & Design | Errors in design, defects in workmanship, construction contract drafting |
| Professional Liability / E&O | Alleged legal malpractice, construction design defect where professional responsibility is involved |
| Healthcare | Clinical privileges and credentialing, professional licensing |
| Government | Qualified immunity raised for an official |
| Labor & Employment | Wage and hour issues, employment restrictive covenants |
| Commercial Litigation / Directors & Officers | Alleged breach of contract. Further D&O-specific depth is open. |
| Banking & Financial Services | Securities arbitration practice |
| Data Security, Privacy & Technology | Incident investigation coordination, breach notification, privacy and security compliance program work |
| Government Relations | Monitoring public measures, advising on economic development strategy |
| On-Call / Trial Advocacy | A new lawyer or firm assuming trial responsibility |
| Appellate Advocacy | An appellate brief as a document, appellate oral argument as an activity |

Each new entry has an ID, facet, definition, inclusion, exclusion and source reference. Public practice names route questions to possible reviewers. The transportation client subtypes in the role-search contract are limited to the synthetic broker, motor-carrier and shipper examples. The option is proposed and has no new SALI mappings.

## Source and AI review index

1. [Term inventory](terms.json) and [research ledger](research.json). The ledger gives the public page, access date, evidence summary and suggested section routes.
2. [Worked corpus and queries](examples.json). Trace explicit tags from a synthetic summary to a search.
3. [Option and CLI](option.py.txt) and [development comparison](evaluate.py.txt).
4. [QA and interpretation](QA.md), detailed test log (external input omitted; original reference: `qa/unittests.txt`), development results (external input omitted; original reference: `qa/development-results.json`), original independent findings (external input omitted; original reference: `qa/independent-review.json`) and revised replay (external input omitted; original reference: `qa/independent-review-depth2.json`).
5. [Six-term development corpus](depth3-examples.json), depth.3 test log (external input omitted; original reference: `qa/depth3-unittests.txt`), new query results (external input omitted; original reference: `qa/depth3-query-results.json`) and evidenced role results (external input omitted; original reference: `qa/depth3-role-results.json`). The QA files in item 4 with no depth.3 prefix are historical.

**Suggested prompt.** Compare freight carrier selection with driver hiring. Read both definitions and their sources, execute the two example queries, and show which records drop out when the issue is required. Then trace the held-out shuttle example and explain how a faulty input label can survive a correct search. Cite IDs and distinguish executed results from your legal judgment.

**Suggested prompt.** Pick one of the 13 section routes. Identify one search the candidate supports and one it cannot yet answer. Determine whether the missing information is a term, an engagement relationship, evidence, or local firm data. Propose one positive example and one near miss for practice review.

## Run and roll back

Run from the candidate directory containing `interop.py`. Use the base README's Python and dependency instructions. Only the combined conformance suite needs the separately supplied pinned SALI ontology.

```text
python -B -m optional_depth.option
python -B -m optional_depth.option --depth
python -B -m optional_depth.option --depth --export
python -B -m optional_depth.option --depth --search optional_depth/examples.json
python -B -m optional_depth.option --depth --role-search optional_depth/role-search.example.json
python -B -m optional_depth.evaluate
python -B -m optional_depth.evaluate optional_depth/depth3-examples.json
python -B -m unittest discover -s . -v
```

Base release 0.2.1 contains vocabulary revision `0.1.1`. The optional preview uses vocabulary revision `0.1.1+depth.3`. Run without `--depth` to select the original dictionary. Crosswalks must name the vocabulary revision they target. The word `active` enables a proposed term in the synthetic preview.

The defense search matches an exact issue ID. It requires a supported allegation and documented representation for a defendant. Contested or missing evidence produces no confirmed match. `as_of` selects effective facts, and optional `known_by` controls evidence visibility. The synthetic query checks an allegation's presence and scope. Liability, coverage and labeling accuracy are separate review questions.
