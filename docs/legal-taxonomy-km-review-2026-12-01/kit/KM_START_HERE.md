# Can we find the right prior matter?

**A reference taxonomy for knowledge management · December 1, 2026 · local review edition**

A lawyer asks, “Can I see the order granting our hotel client's motion on negligent security?” Searching for *hotel*, *negligent security* and *motion* could surface the other side's brief, a denied motion, or the hotel's separate insurance dispute. The useful result is one the lawyer can open and check. This project shows how to describe those differences, keep a firm's own vocabulary, and give a search tool enough evidence to make a narrower claim.

This is a reference you can take apart. A KM director could use the field definitions, the crosswalk method, or just the questions we used to test search. FMG's public service directory illustrates practice coverage. Its internal matter codes, lawyer assignments, client files and adoption decisions are unknown. [Practice directory observations](coverage/fmg-directory.json) · [QA and results](qa/km-review/README.md)

## Follow one result

| What the lawyer needs | What the reference checks |
| --- | --- |
| **Our client** | Which firm represented which party, in which engagement and proceeding? An insurer paying an invoice does not establish that the firm represented the insurer. |
| **The right decision** | Which motion, issue and ruling? In the fictional Shore Hotel example, the court's order must support the outcome for motion M1. A party asking for relief supplies evidence of the request only. |
| **A citation I can open** | The demonstration returns the version of the order and the exact supporting passage. Revoking access to either the order or its supporting motion before citation caused the handoff to refuse the citation. |

You can see the [worked example and its result](DISCOVERY_BUILD.md), [inspect the fictional source records](reference/matter-proof-example.json), or [check the independently rerun graph and citation tests](qa/km-review/graph-ai-check.json).

## Where the whole taxonomy lives

| Layer | What you can use | Open |
| --- | --- | --- |
| **The legal standard** | SALI's Legal Matter Specification Standard (LMSS) supplies stable concept identifiers. The tested v2.0.0 file contains 10,487 named SALI classes, including 3,699 with a definition in that file. Pinning a version lets someone reproduce what a code meant at review time. | [Entire pinned SALI ontology](https://github.com/sali-legal/LMSS/blob/3f14749f5f24b207d6e8314443f02f6409ae8547/LMSS.owl) · [Count and method](qa/discovery-lmss-inventory.json) |
| **The reference implementation** | The search example recognizes 37 curated official concepts. The local vocabulary adds practical distinctions when needed. There are 22 proposed dispositions for legacy concepts. Reviewers can inspect the reason for reusing an official concept, keeping an alias, or proposing an extension. | [Search vocabulary](reference/sali-search-lexicon.json) · [Local practice vocabulary](reference/practice-vocabulary.json) · [Mapping proposals](coverage/legacy-migration-review.json) |
| **A firm's codes** | Retain the original code, its definition, its effective dates and its owner. A crosswalk records how much of that meaning translates. A reviewer can withdraw a mapping and reproduce the old report. Public practice group names form a separate dated directory. | [Fictional firm crosswalk](reference/fictional-firm-crosswalk.json) · [Migration rehearsal](qa/synthetic-readiness/migration-results.json) · [FMG directory](coverage/fmg-directory.json) |

For example, a code for a **written deposition transcript** can guide a document search. A code recording that a **deposition event was billed or logged as performed** cannot establish that a transcript exists. Giving each its own meaning lets the firm keep both codes while helping a lawyer find something they can actually read. [Worked mapping from code to SALI](KM_GLOSSARY.md)

## Is it ready for an AI or a knowledge graph?

**There is a working knowledge graph.** In the engagement example, a graph query found the represented hotel and excluded the payer. The 148 relationships and statements survived export and reload in two standard formats. A separate, 104-statement graph for the motion example agreed with its underlying evidence in both formats. The formats are Turtle and JSON-LD. A firm can inspect these files without buying a graph database. [Graph overview](GRAPH_VIEW.md) · [Verification receipt](qa/km-review/graph-ai-check.json)

Open the actual Shore Hotel graph as [Turtle](qa/km-review/shore-hotel-order.ttl) or [JSON-LD](qa/km-review/shore-hotel-order.jsonld). The [export record](qa/km-review/graph-exports.json) identifies the synthetic source file, commands and fingerprints.

**An AI can use the reference today to explore the design and rehearse citing a source.** The offline handoff demonstrates selecting authorized evidence, recovering the same result from an exchange file and rechecking access at citation time. Generated prose remains marked unverified. For confidential matters, the firm would need to supply a trusted identity and permissions service, enforce client access boundaries, and test the actual connector and review workflow. Automatic labeling of unstructured client files and performance in a live DeepJudge or CoCounsel tenant remain untested. [AI reading guide and prompts](AI_REVIEW.md) · [Product evidence and limits](SEARCH_INTEROP.md)

The “Web 3” idea used here is the **Semantic Web**. It gives software shared ways to identify things, link facts and trace a claim to evidence. It works locally and requires no blockchain or public ledger. [Plain-English glossary, including OWL, SKOS, SHACL and provenance](KM_GLOSSARY.md)

## What the tests mean for a KM decision

Start with the [QA scorecard](qa/km-review/README.md). It answers three questions separately. Can readers apply the fields consistently? Does a search return a decision worth opening? Can a revised mapping preserve historical reporting? Passing one answers little about the other two. The scorecard includes the wrong results, the queries, the two readers' answers, public source links, and instructions to repeat the exercises.

In the new public test, adding the practice filter cut the reading list from **60 leads to 24** across 12 searches. Both methods still put a useful opinion first on **7 of 8** answerable searches. Both returned leads for all **4** questions that had no qualifying opinion. For example, the top malpractice result discussed the precise damages cap being requested but the court applied it to only some counts. That distinction is a practical reason to keep the legal issue and its actual disposition connected in the graph. [Read the question and both rankings](qa/km-review/federal-medical/fresh-search-results.json)

**Best use now:** review the reference and borrow the parts that help. For an internal trial, pick one actual search, such as finding a defense summary-judgment order in a premises case. Have the KM owner define what counts as usable. Compare today's search with the proposed one on unseen matters and record the first useful result, wrong-side or wrong-outcome hits, and time to the source. A first code-mapping discussion needs code definitions and version dates only. Any later test using confidential material belongs inside the firm's approved environment.

**Which edition am I reading?** This page and its December QA files are in the local review package. The [published GitHub reference at 0.2.2](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/tree/b8e0f8fd16e85823bd786bbcbff4532d3943ee87/examples/slices/04-legal-taxonomy-reference) is an earlier edition. The [release evidence](qa/STATUS.md) records the outstanding repository and governance checks.
