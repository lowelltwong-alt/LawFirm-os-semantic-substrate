# Endpoint map

An endpoint here is a file you can open. No account with an AI or graph vendor is required to read the examples. Start at the [human guide](README.md) or [AI entry point](AI_START_HERE.md). The archived guides under `kit/` describe the implementation at the time it was tested. Their “local” status and earlier GitHub links are historical observations.

## Read these first for the KM walkthrough

| What the reader wants | Read first | Open next |
| --- | --- | --- |
| What did the December 3 review find? | [One question, source page and finding list](audit-2026-12-03/README.md) | [Fresh panel](audit-2026-12-03/heldout.json) · [Both methods’ results](audit-2026-12-03/receipt.json) · [Collision between two fictional dictionaries](audit-2026-12-03/second-codebook.json) |
| What can I borrow today? | [Source-linked first answer](AI_START_HERE.md#a-first-answer-for-the-km-director) | [Human guide](README.md) · [Decision record](DECISIONS.md) |
| How does a result support its claim? | [Shore Hotel answer and cited passage](kit/qa/discovery-demo.json) | [Source facts](kit/reference/matter-proof-example.json) · [Independent repair tests](kit/qa/discovery-proof-review.md) · [Graph walkthrough](kit/GRAPH_VIEW.md) |
| How do I keep my firm's codes? | [Fictional codebook](kit/reference/fictional-firm-crosswalk.json) | [Proposed SALI links](kit/reference/sali-alignment.proposed.json) · [What changed when a mapping was withdrawn](kit/qa/synthetic-readiness/migration-results.json) |
| What passed in software validation? | [December 4 hosted comparison](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/actions/runs/47383452660/job/145217400521) | 221 Albert tests, 217 dated-baseline tests and both AI front-door checks passed. |
| What did the historical search tests measure? | [Paired wins, losses and research for the next test](audit-2026-12-03/raw-search/README.md#how-to-test-a-search-improvement) | [Original graded results](kit/qa/breadth-first-results.json) · [Full-text comparisons](audit-2026-12-03/raw-search/comparison.json) |
| How might I use this with existing systems? | [iManage, Litify, and SharePoint workflow examples](AI_START_HERE.md#how-this-could-fit-existing-systems) | [Search and integration evidence](kit/SEARCH_INTEROP.md) · [Access and citation tests](kit/qa/km-review/graph-ai-check.json) |
| Can we find discovery documents across folders? | [Proposed discovery search exercise](AI_START_HERE.md#finding-discovery-documents-across-folders) | [SALI Discovery Documents](upstream/lookup/classes-012.md#discovery-documents) · [SALI Interrogatories](upstream/lookup/classes-021.md#interrogatories) · [Existing test methodology](kit/qa/km-review/README.md) |
| Can I explore everything in a browser? | [Complete file inventory](MANIFEST.json) · [SALI class index](upstream/lookup/README.md) | [Original and published artifact index](KIT_INDEX.json) · [Earlier research and tests](history/README.md) |

## Full taxonomy files

| What you want to see | Where to open it |
| --- | --- |
| Every named SALI class in the pinned edition | [Browse all 10,487 classes](upstream/lookup/README.md). Choose one of the 53 GitHub pages by label range. Each page shows up to 200 identifiers with the labels, definitions and direct named parents supplied. Seven entries appear as unlabelled. Try [Interrogatories](upstream/lookup/classes-021.md#interrogatories) or [Responses to Requests for Production](upstream/lookup/classes-041.md#responses-to-requests-for-production). |
| The complete original SALI ontology, including formal axioms and restrictions | Open the [bundled LMSS.owl file](upstream/LMSS.owl) and choose **View raw**. GitHub's normal preview does not display this 5.71 MiB file. The archived file matches the [original at SALI's pinned revision](https://github.com/sali-legal/LMSS/blob/3f14749f5f24b207d6e8314443f02f6409ae8547/LMSS.owl). [Pin and SHA-256](kit/reference/sali-alignment.proposed.json) · [License supplied with this revision](upstream/LICENSE) |
| Every term in the local reference vocabulary and the terms used by the search example | [Full local vocabulary](kit/reference/practice-vocabulary.json) · [37-concept search lexicon](kit/reference/sali-search-lexicon.json) · [Local legacy dispositions](kit/coverage/legacy-migration-review.json) |

For a browser-only review, use the linked class pages. They cover the complete set of named classes. Use the OWL source to inspect axioms and restrictions omitted from those pages.

## Research

| Question | Primary source | Project's interpretation or observation |
| --- | --- | --- |
| Which vocabulary did we test? | [Pinned SALI LMSS release](https://github.com/sali-legal/LMSS/releases/tag/v2.0.0) · [Browse the classes or open the complete OWL](#full-taxonomy-files) · [Release license](upstream/LICENSE) | [Exact commit and hash](kit/reference/sali-alignment.proposed.json) · [Inventory](kit/qa/discovery-lmss-inventory.json). SALI's [online viewer](https://sali.org/explore-the-standard/) can evolve independently. |
| Why use graph standards? | [W3C RDF](https://www.w3.org/TR/rdf11-concepts/) · [SKOS](https://www.w3.org/TR/skos-reference/) · [SHACL](https://www.w3.org/TR/shacl/) · [PROV-O](https://www.w3.org/TR/prov-o/) | [Glossary](kit/KM_GLOSSARY.md) · [Graph design and boundaries](kit/GRAPH_VIEW.md) |
| How are practice and jurisdiction represented? | [FMG service directory](https://www.fmglaw.com/service-areas/) · official URLs inside each inventory row | [Dated organization map](kit/coverage/fmg-directory.json) · [Practice-to-SALI candidates](kit/coverage/fmg-sali-candidates.json) · [State and territory profiles](kit/coverage/state-forums.json) · [Federal and ADR references](kit/coverage/federal-forums.json) |
| Why did the project make these choices? | [Decisions and supporting evidence](DECISIONS.md) | [Earlier research, decisions and exceptions](history/README.md) · [Search product evidence and integration limits](kit/SEARCH_INTEROP.md) |

## Meaning, mapping and evidence

| To inspect | Open | Find |
| --- | --- | --- |
| Local terms, aliases and proposed dispositions | [Practice vocabulary](kit/reference/practice-vocabulary.json) · [Search lexicon](kit/reference/sali-search-lexicon.json) · [22 legacy dispositions](kit/coverage/legacy-migration-review.json) | Stable IDs, definitions, synonyms, and the status of proposed changes |
| Firm codes across time | [Codebook](kit/reference/fictional-firm-crosswalk.json) · [Mapping contract](kit/reference/interop.schema.json) · [Rehearsal](kit/qa/synthetic-readiness/migration-results.json) | Definition, vintage, partial mapping, withdrawn mapping and historical totals |
| Evidence for an affirmative answer | [Input facts](kit/reference/matter-proof-example.json) · [Worked output](kit/qa/discovery-demo.json) · [Source-level checker](kit/reference/matter_proof.py.txt) | Same firm, client and proceeding, motion, order, issue, result and source version |
| Graph and AI exchange | [Turtle](kit/qa/km-review/shore-hotel-order.ttl) · [JSON-LD](kit/qa/km-review/shore-hotel-order.jsonld) · [Export hashes](kit/qa/km-review/graph-exports.json) · [Handoff source](kit/reference/ai_handoff.py.txt) | One synthetic proof graph in two formats, plus the rules for selecting and citing evidence |

## Testing and receipts

| Question | Inputs or protocol | Findings and limits |
| --- | --- | --- |
| Did the readers agree? | [Rubric](kit/qa/km-review/coding-rubric.json) · [Anonymous passages](kit/qa/km-review/federal-medical/blind-passages.json) | [Votes including unknown and disputed fields](kit/qa/km-review/federal-medical/fresh-coding-results.json) |
| Did the right opinion come back? | [Tort and property appraisal queries](kit/qa/km-review/practice-a.json) · [Employment and original medical cases](kit/qa/km-review/practice-b.json) · [Federal medical replacement](kit/qa/km-review/practice-med-federal.json) · [Frozen protocol](kit/qa/km-review/federal-medical/scoring-protocol.json) | [Ranks and official source fingerprints](kit/qa/km-review/federal-medical/fresh-search-results.json) · [Cross-practice key review](kit/qa/km-review/federal-medical/panel-review.md) · [Earlier blocked downloads](kit/qa/km-review/fresh-search-results.json) |
| Can a firm undo a mapping? | [Before independent review](kit/qa/synthetic-readiness/migration-before-review-20261201.json) · [Migration test source](kit/qa/synthetic-readiness/migration_rehearsal.py.txt) | [After review and rollback](kit/qa/synthetic-readiness/migration-results.json) · [SALI comparison and withheld assignments](kit/qa/synthetic-readiness/migration-sali-results.json) |
| What broke and what changed? | [Open search diagnostic](kit/qa/search-requirements-20261201.json) · [Tracked exceptions](kit/qa/discovery-exceptions.json) | [Repair and retest narrative](kit/DISCOVERY_BUILD.md) · [Final search probes](kit/qa/discovery-probe-final.json) |
| What did broader testing establish? | [49-practice breadth results](kit/qa/breadth-first-results.json) · [Historical evidence](history/README.md) | [Technical coverage and gaps](kit/qa/discovery-completeness.json) · [Earlier test outcomes](history/INDEX.json) |
| What can I reproduce? | [Replay instructions](REPLAY.md) · [Independent graph check](kit/qa/km-review/graph-ai-check.json) | [Five portable checks](kit/qa/km-review/three-test-replay.json) · [Full repository wrapper with failures](kit/qa/km-review/wrapper.json) · [Scorecard](kit/qa/km-review/README.md) |

## Complete inventories

- [Alphabetical SALI lookup](upstream/lookup/README.md) divides the named classes into pages small enough for a GitHub-reading assistant to inspect selectively. The [complete OWL source](#full-taxonomy-files) is the authority for this pin.

- [KIT_INDEX.json](KIT_INDEX.json) lists each current source artifact, its original hash, its distributable path and hash, and any presentation change. A source listing ending in `.py.txt` holds the Python code. The replay tool restores its original name.
- [Historical inventory](history/INDEX.json) identifies selected prior tests, research, judgments and receipts. [History coverage](history/README.md) explains gaps and source rights. Official court files, commercial search products and a firm's internal codebook are separate sources.
- [Package manifest](MANIFEST.json) lists the files supplied in this edition by relative path, byte count and SHA-256. Original hashed test receipts describe their own run. Some archived diagnostics have machine paths removed or only their public result summary retained.
