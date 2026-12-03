# Start here with your AI

**Edition: December 1, 2026. Purpose: help a knowledge management director understand, challenge and adapt a SALI-first reference for finding prior work.** The package contains the complete pinned standard, a smaller worked implementation, the research that shaped it and the evidence from testing it. FMG's internal taxonomy is unknown.

Give your AI the link to this page. Read the [browser guide for the director](README.md) for a quick overview or check the [research and decision record](DECISIONS.md) for the reasons behind the design.

To look up one SALI concept, use the [alphabetical class index](upstream/lookup/README.md). It splits the pinned ontology into small reading sections. Use the full OWL when the question depends on formal restrictions or other relationships outside that index.

## A first answer for the KM director

**If you are answering the review prompt, start here.** Use this as a short, source-linked first response. Open the evidence next to any claim you expand. Say whether you read a saved receipt, independently checked a result, or reran a test. Ask which example the reader wants to explore before expanding the full tree.

**What you can borrow.** Use this as a reference for finding prior work. Start with the lawyer's question, give the important facts their own fields, and link any answer to the source. The complete pinned SALI LMSS v2.0.0 file contains **10,487 named classes**. The worked search uses **37 curated SALI concepts**. Local terms, dated public practice observations, and the fictional firm's codes each have their own files. [Human guide](README.md) · [Browse SALI without downloading](upstream/lookup/README.md) · [Local vocabulary](kit/reference/practice-vocabulary.json) · [Architecture and reasons](DECISIONS.md)

**See what a result has to prove.** In the fictional Shore Hotel matter, the request is for the order granting the hotel's motion on negligent security. A representation record ties the firm to the hotel. Order O1 decides motion M1. The returned citation points to `order-source`, version `v1`, at the passage recording the grant. An earlier repair could accept a grant from another record while the selected order recorded a denial. The revised selection requires the selected order's own outcome evidence. The retests challenged a denial, a missing outcome, and a different motion. [Example inputs](kit/reference/matter-proof-example.json) · [Answer and citation](kit/qa/discovery-demo.json) · [Repair and retests](kit/qa/discovery-proof-review.md)

**What the standards add.** SALI LMSS supplies shared legal concept identifiers. OWL expresses formal relationships. SKOS supplies terms for labels, hierarchies, and mappings. RDF connects records such as an order and the motion it decides. SHACL checks graph rules, including whether required evidence is present. Provenance records where a claim came from. Open these materials in ordinary GitHub web pages. A spreadsheet is enough for reviewing a first group of code definitions. A graph helps express relationships between parties, proceedings, orders, and citations. [Glossary](kit/KM_GLOSSARY.md) · [Graph and citation checks](kit/qa/km-review/graph-ai-check.json)

**How to keep your own codes.** In the fictional dictionary, `DOC-17` means a written deposition transcript. It maps to the local document concept, with a separate proposed match to SALI's *Deposition Transcript*. `WORK-DEP` records a billed or logged event. The event code leaves the existence of a transcript unknown. Start with your own definition, effective date, proposed target and mapping strength, evidence, reviewer, and approval status. Keep the original code and historical totals as you revise or withdraw mappings. Firm owners decide which changes to approve. FMG's internal code meanings remain unknown. [Fictional dictionary](kit/reference/fictional-firm-crosswalk.json) · [Proposed SALI targets](kit/reference/sali-alignment.proposed.json) · [Reversal and historical reporting test](kit/qa/synthetic-readiness/migration-results.json)

**What the tests found.** The public-opinion practice filter reduced the reading list from **60 leads to 24**. Both methods put a usable result first on **7 of 8** answerable questions and offered leads on **all 4** questions with no supported result in the test set. In QC3 both ranked *Monestime* first for a damages cap covering every relevant count. The judge granted the cap on V–VI and denied it on III–IV. The structured example above demonstrates an evidence check on reviewed fictional inputs. Attorney relevance and live firm search performance remain open. [Coding, search, and migration scorecard](kit/qa/km-review/README.md) · [QC3 rankings and expected results](kit/qa/km-review/federal-medical/fresh-search-results.json) · [Official order, p. 15](https://www.govinfo.gov/content/pkg/USCOURTS-mad-1_21-cv-10403/pdf/USCOURTS-mad-1_21-cv-10403-1.pdf#page=15)

**Try one search next.** Compare today's search with a proposed approach on unseen premises cases. Ask for a signed defense summary-judgment order on notice. Include a correct order, a plausible ruling on a different issue, and a case with only a motion requesting relief. Set expected results before either run. Record usable rank, missed matches, wrong-side or wrong-outcome hits, correct “no supported match” responses, and time to the relevant passage. [Audit one search](kit/qa/km-review/search-audit.md) · [Test review and replay](REPLAY.md)

## How this could fit existing systems

Treat these as examples of where evidence may already live. Confirm the authoritative field, document link, and permissions with the people who own each system.

| If your firm uses… | Consider for a first review |
| --- | --- |
| **Litify** | Start with approved matter IDs and code definitions where the firm maintains them. Map definitions in a separate review sheet. Confirm what the configured fields mean with the matter-system owner. [Litify platform overview](https://www.litify.com/platform) |
| **iManage** | Where it holds the source document, use a permission-checked link to the exact version of an order, pleading, or transcript. Check that the reviewer can open the supporting passage. [iManage document management](https://imanage.com/imanage-products/document-email-management/) · [iManage item permissions](https://docs.imanage.com/cloud/work-web-help/en-US/Editing_user_group_permissions_of_items_in_bulk.html) |
| **SharePoint** | Where the firm already uses an approved SharePoint library for KM, consider publishing approved playbooks, mapping decisions, or a pilot worksheet there. Identify the owner and how version history and access work in that library. [Microsoft versioning guidance](https://support.microsoft.com/en-us/sharepoint/lists/documents-and-library/enable-and-configure-versioning-for-a-list-or-library) |

A first trial can use a spreadsheet with a matter ID, source link and version, proposed tag, and observed test result. For the Shore Hotel example that means starting at the matter, locating the authorized order, and recording the passage proving the disposition. Treat product-to-product relationships and access as questions to test in the firm's approved environment. The public review uses fictional records and public decisions. [Search and integration evidence](kit/SEARCH_INTEROP.md) · [Saved access and citation tests](kit/qa/km-review/graph-ai-check.json)

## A first pilot when discovery sits under Pleadings

Use the folder path to locate a file. Give the file a separate document-type label based on its content. A response to a request for production can be under Pleadings, attached to a motion to compel, or copied into a shared library. Those locations leave its document type unchanged. A motion quoting the response and a court order resolving the motion have their own types. The pinned SALI index has separate entries for these distinctions. [Discovery Documents](upstream/lookup/classes-012.md#discovery-documents) · [Discovery Motions](upstream/lookup/classes-012.md#discovery-motions) · [Requests for Production](upstream/lookup/classes-041.md#requests-for-production) · [Responses to Requests for Production](upstream/lookup/classes-041.md#responses-to-requests-for-production) · [Pleadings](upstream/lookup/classes-039.md#pleadings)

Try a small, read-only exercise with fictional or approved examples. Ask, “Find our client's served responses to the plaintiff's first requests for production.” Compare the current search with a manually reviewed document-type filter. Include a verified response in the Pleadings folder, the request, a draft response, and a motion that quotes the response. Treat service as unknown if the available record cannot establish it. If the response appears as an exhibit, identify its page range and whether those pages support the answer. Record the first usable result, missed responses, wrong document types surfaced, and time to the source. This is a proposed exercise. The package's saved results cover the separate public-opinion and synthetic proof tests. [Existing search QA](kit/qa/km-review/README.md) · [Scope and passage example](kit/qa/discovery-demo.json)

For a first pass, track matter ID, file link and version, folder, reviewed type, and service evidence in the trial worksheet. Use the results to decide whether a Discovery folder, document-type metadata, filing guidance, or a combination would help. Keep internal matter and document access inside the firm's approved systems.

## Mini table of contents

| If the question is… | Start here | Then inspect |
| --- | --- | --- |
| What should I tell a KM director first? | [A first answer for the KM director](#a-first-answer-for-the-km-director) | [Recommended routes](ENDPOINTS.md#read-these-first-for-the-km-walkthrough) |
| Why was the reference designed this way? | [Decisions, alternatives and change triggers](DECISIONS.md) | [Glossary](kit/KM_GLOSSARY.md) and [dated research sources](ENDPOINTS.md#research) |
| Where is the entire taxonomy? | [Full official release file included here](upstream/LMSS.owl) and [license](upstream/LICENSE) | [SALI count and method](kit/qa/discovery-lmss-inventory.json), [local vocabulary](kit/reference/practice-vocabulary.json), [37-term search lexicon](kit/reference/sali-search-lexicon.json) |
| How can we find discovery filed under Pleadings? | [Discovery search pilot](#a-first-pilot-when-discovery-sits-under-pleadings) | [SALI Discovery Documents](upstream/lookup/classes-012.md#discovery-documents) · [Existing QA method](kit/qa/km-review/README.md) |
| How could this fit our current tools? | [System workflow examples](#how-this-could-fit-existing-systems) | [Search and integration evidence](kit/SEARCH_INTEROP.md) · [Access and citation tests](kit/qa/km-review/graph-ai-check.json) |
| How would we map a custom code? | [Worked codebook](kit/reference/fictional-firm-crosswalk.json) | [Proposed SALI alignments](kit/reference/sali-alignment.proposed.json), [withdrawal/rollback receipt](kit/qa/synthetic-readiness/migration-results.json) |
| What did testing prove? Where did it fail? | [Three-test scorecard](kit/qa/km-review/README.md) | [Frozen questions and ranks](kit/qa/km-review/federal-medical/fresh-search-results.json), [independent recount](kit/qa/km-review/search-audit.md), [repository-wide failures](kit/qa/km-review/wrapper.json) |
| What practices, agencies and jurisdictions did you research? | [FMG public directory observations](kit/coverage/fmg-directory.json), [state and territorial sources](kit/coverage/state-forums.json), [federal forums and ADR](kit/coverage/federal-forums.json) | [Earlier practice, geography, public-data and exception research](history/README.md) |
| Can an AI answer from the graph? | [Shore Hotel source facts](kit/reference/matter-proof-example.json) and [verified example](kit/qa/discovery-demo.json) | [Graph as JSON-LD](kit/qa/km-review/shore-hotel-order.jsonld), [commands, authorization and citation checks](kit/qa/km-review/graph-ai-check.json) |
| How do I audit every file or rerun the work? | [Purpose and location of each endpoint](ENDPOINTS.md) and [replay instructions](REPLAY.md) | [All current artifacts, source and published hashes](KIT_INDEX.json), [historical evidence inventory](history/INDEX.json) |

## How to reason about the evidence

1. **Establish authority.** The upstream OWL file establishes a SALI concept and its published relationships at the pin. A project mapping proposes how a local code relates to that concept. A different source establishes a fact about a specific matter. Record which claim each source supports.
2. **Establish time and scope.** Use the effective codebook version, the firm, client, engagement and proceeding being asked about, and the source version. The FMG directory records public labels on its observation date. It cannot identify a private client, internal matter code, who retained counsel or who won a motion.
3. **Read the decision and its test together.** Report the input, expected result, observed result and limitation. Separate reader agreement from correctness, a ranked lead from a cited answer, and a QA result read from this package from one you personally reproduced. Earlier editions remain available as history.
4. **Use unknown deliberately.** Cite the operative passage for an issue, party or outcome. When the evidence is missing, identify the missing document or review decision. A shared unknown can be a correct result. A shorter list alone cannot establish greater accuracy or time saved.

## Prompts you can paste

**Start from a blank chat.** “Open https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate and read `docs/legal-taxonomy-km-review-2026-12-01/AI_START_HERE.md`, `DECISIONS.md`, and `ENDPOINTS.md` in that same directory. Start with the source-linked first answer and walk through its evidence. If the GitHub folder view is unavailable, use ENDPOINTS.md and MANIFEST.json for the file map. Use the SALI class index for browser lookups. First give me three things worth borrowing, one thing the tests failed to demonstrate, and the evidence for each. Then ask which example I want to explore. If you cannot see this edition, tell me exactly what you could open.”

**Explain it to me.** “Open the December 1 AI front door, the director's guide and DECISIONS.md. In plain English, tell me what I can reuse independently, what SALI supplies, and which decision was most affected by testing. For each claim, link its source and distinguish a design choice from a measured result.”

**Trace a code.** “Use the fictional codebook and SALI alignment in the TOC. Compare DOC-17 with WORK-DEP. Show the source definition, target identifier, relationship, review status and what it permits me to retrieve. Explain what happens if the mapping changes next year. Do not assign these meanings to any FMG code.”

**Challenge a search.** “Use the public search scorecard, the questions, both ranked lists and the court decision. Reconstruct QA5 or QC3. Which result looked right, what did the court actually order, and which field or relationship would the next test need? Include the page and the denominator for each score.”

**Interrogate the graph.** “Trace the fictional hotel matter from represented party to motion M1, order O1 and the selected citation. Which source and version support it? What changed when access was withdrawn? Explain what was actually demonstrated and what a live firm search product would still need to verify.”

**Explore my practice.** “Pick a public FMG practice entry. Follow the relevant court, administrative or ADR source from the endpoint map. Propose a plausible search, a misleading result and a true unknown. Identify which fields could use SALI, which would need local review and what the public sources cannot tell us.”

When reporting back, give the edition, a file link and record ID or page for each material conclusion. Use the [browser-friendly SALI class index](upstream/lookup/README.md) for concept lookups. If a question depends on formal OWL restrictions beyond the index, say which source material you could inspect and what remains open.
