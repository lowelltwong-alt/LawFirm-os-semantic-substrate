# Albert Taxonomy

**December 1, 2026 review edition.** A reference taxonomy for finding prior legal work and evaluating what a search result can support, part of the [Albert project family](https://github.com/lowelltwong-alt/albert-copilot-studio-design).

[License and attribution for the original materials](LICENSE.md) · [Citation metadata](CITATION.cff)

## A first answer for the KM director

**Search value remains an open question.** In the 49-question development test, Albert gained two usable first results and lost one compared with keyword search. In a separate public-opinion trial, keyword plus passage search found a qualifying decision in the first three on 16/16 answerable questions, versus 15/16 for whole-document keyword search. Both offered leads on all eight empty queries. The readers were AI models. For a practical example, see the court order that granted discovery while denying the requested relief. [Paired comparisons and next test](audit-2026-12-03/raw-search/README.md#how-to-test-a-search-improvement) · [Worked order](audit-2026-12-03/README.md)

### What we built and what we propose

**What we built.** A legal reference vocabulary, a versioned crosswalk, and a worked search example. The design tracks practice, client role, issue, document type, and outcome separately. The worked search links the answer to the supporting order. Open our [full local vocabulary](kit/reference/practice-vocabulary.json), [proposed SALI mappings](kit/reference/sali-alignment.proposed.json), [fictional firm crosswalk](kit/reference/fictional-firm-crosswalk.json), and [worked search result](kit/qa/discovery-demo.json).

**What we propose.** Use a pinned SALI release wherever its concepts fit. Keep the firm's own codes, definitions, and history. Map the parts that support a real search need. Propose a local term when the existing standard cannot express a useful distinction. Start with one read-only test and use the results to decide what to adopt. [Design decisions and reasons](DECISIONS.md)

### What we tested and what to test next

**December 1 results.** The original practice filter reduced 60 displayed leads to 24 across 12 queries. Both methods placed the same two opinions first in the same order on all 12. The focused software suite passed 110 tests. The repository wrapper recorded 24 failures, also present on its clean comparator. The fictional crosswalk rehearsal mapped 12 of 26 assignments fully, seven partly and sent seven to review. [Original ranks](kit/qa/km-review/federal-medical/fresh-search-results.json) · [Wrapper receipt](kit/qa/km-review/wrapper.json) · [Migration results](kit/qa/synthetic-readiness/migration-results.json)

**Proposed.** Compare current search with a reviewed document-type filter. Ask for the served responses to a request for production. Verify who was represented and what establishes service. Use the same authorized corpus and result limit for both methods. Include a verified response, the original request, a draft, and a motion that quotes a response. Include a separate query with no supported answer. Set expected results before ranking. Record usable rank, missed matches, wrong matches, correct no-match responses, and time to the supporting source. Have a practice reviewer judge the results on unseen examples. [Discovery search exercise](#finding-discovery-documents-across-folders)

### Complete taxonomy files

[Browse all 10,487 named SALI classes](upstream/lookup/README.md) across 53 GitHub pages. Seven classes appear under [unlabelled in the first lookup page](upstream/lookup/classes-001.md). All entries have identifiers. Labels, definitions and direct named parents appear where supplied. The [complete original OWL file and source instructions](ENDPOINTS.md#full-taxonomy-files) cover the formal axioms and restrictions.[^owl-axioms] The [local vocabulary](kit/reference/practice-vocabulary.json) and [37-concept search lexicon](kit/reference/sali-search-lexicon.json) show what this implementation adds and uses.

### How to govern and maintain it

1. **Name the reviewers.** KM maintains definitions, mappings, and an exception log. A practice reviewer checks the legal meaning. The relevant system owner checks field behavior, source access, and reporting.
2. **Keep definitions and versions.** Record the original code, definition, effective dates, target vocabulary and version, mapping strength, rationale, and reviewer. When a meaning changes, preserve the original and add a dated replacement or new code with a crosswalk.
3. **Review before approval.** Turn a recurring search failure or a new SALI release into a documented proposal. Check the target definition and scope. Add a positive, a plausible wrong match, and an unknown to the tests. Leave ambiguous mappings partial or unresolved until a reviewer records the evidence. Publish only approved changes with their effective dates.
4. **Retest and keep a way back.** Before release, check search and confirm that revoked sources can no longer be cited. Reproduce and reconcile a historical report using the archived codebook, mapping version, and pinned standard. Rehearse withdrawing the new mapping and restoring the prior report. Record failures and unresolved items for the next review.

**Budget and ownership.** Start with one workflow. KM logs minutes for each new term, mapping exception and retired code. A practice reviewer approves meaning, a data owner reconciles historical reports, and the access owner approves visibility. Estimate monthly effort from actual volumes times the median time for each activity, plus the observed time for release checks. Staffing and cost remain unmeasured. When SALI changes, compare the two pinned releases by identifier, definition, parents and deprecations. Retest affected searches and retain both pins for rollback.

**Ethical walls and privilege.** Before any firm trial, test with two synthetic users who have different matter permissions. Revoking access must also remove passages, autocomplete, counts, cached answers and graph neighbors that expose restricted material. A privilege decision belongs to the firm's designated reviewer. A taxonomy label cannot authorize disclosure. Stop the trial if any restricted content or its existence leaks.

**Billing.** UTBMS classifies work on a bill. LEDES specifies how e-billing records travel. A fictional L330 line for preparing a witness supports a billing-task search. It does not establish that testimony occurred or that the file contains a transcript. Preserve the source code, schedule, version and client-specific rules. Confirm each dictionary's use with its owner. The repository has an alignment scaffold; a real billing crosswalk still needs that review. [Pinned L330 class](upstream/lookup/classes-025.md#R7KLFf3gPDu1CcoHKnJjwpQ) · [UTBMS scaffold](../../ontology/alignments/utbms-alignment.ttl) · [LEDES 98B format](https://ledes.org/ledes-98b-format/)

**SALI equivalence.** The archived alignment proposes exact matches for the deposition event and transcript, and a close match for acquisition due diligence. Each has a verified identifier and parent but lacks definition text in this pin. Before using either exact match for expansion, record an owner-approved scope, one qualifying example and one exclusion. Keep the proposal available for review. [Mapping rationales](kit/reference/sali-alignment.proposed.json) · [Deposition classes](upstream/lookup/classes-012.md#R9lGDb8R7BEFaHDwz4Qe1vB) · [Due diligence](upstream/lookup/classes-013.md#RXAOdy7NJAxWjMtDJP9Bw6)

[Review decisions and open questions](DECISIONS.md) · [Mapping record format](kit/reference/interop.schema.json) · [Withdrawal and restoration rehearsal](kit/qa/synthetic-readiness/migration-results.json) · [QA replay](REPLAY.md)

### Worked example and evidence

Use this page for a short, source-linked first response. Open the evidence for any claim you expand. Distinguish saved results you read from checks you ran. The [browser guide for the director](README.md) gives a quick human overview.

**See what a result has to prove.** In the fictional Shore Hotel matter, the request is for the order granting the hotel's motion on negligent security. A representation record ties the firm to the hotel. Order O1 decides motion M1. The returned citation points to `order-source`, version `v1`, at the passage recording the grant. An earlier repair could accept a grant from another record while the selected order recorded a denial. The revised selection requires the selected order's own outcome evidence. The retests challenged a denial, a missing outcome, and a different motion. [Example inputs](kit/reference/matter-proof-example.json) · [Answer and citation](kit/qa/discovery-demo.json) · [Repair and retests](kit/qa/discovery-proof-review.md)

**What the standards add.** SALI LMSS supplies shared legal concept identifiers. OWL expresses formal relationships. SKOS supplies terms for labels, hierarchies, and mappings. RDF connects records such as an order and the motion it decides. SHACL checks graph rules, including whether required evidence is present. Provenance records where a claim came from. Open these materials in ordinary GitHub web pages. A spreadsheet is enough for reviewing a first group of code definitions. A graph helps express relationships between parties, proceedings, orders, and citations. [Glossary](kit/KM_GLOSSARY.md) · [Graph and citation checks](kit/qa/km-review/graph-ai-check.json)

**How to keep your own codes.** In the fictional dictionary, `DOC-17` means a written deposition transcript. It maps to the local document concept, with a separate proposed match to SALI's *Deposition Transcript*. `WORK-DEP` records a billed or logged event. The event code leaves the existence of a transcript unknown. Start with your own definition, effective date, proposed target and mapping strength, evidence, reviewer, and approval status. Keep the original code and historical totals as you revise or withdraw mappings. Firm owners decide which changes to approve. [Fictional dictionary](kit/reference/fictional-firm-crosswalk.json) · [Proposed SALI targets](kit/reference/sali-alignment.proposed.json) · [Reversal and historical reporting test](kit/qa/synthetic-readiness/migration-results.json)

**What a misleading result looked like.** In QC3 both methods ranked *Monestime* first for a damages cap covering every relevant count. The judge granted it on V–VI and denied it on III–IV. The structured Shore Hotel example demonstrates the evidence check on reviewed fictional inputs. Attorney relevance and live firm search performance remain open. [QC3 rankings and expected results](kit/qa/km-review/federal-medical/fresh-search-results.json) · [Official order, p. 15](https://www.govinfo.gov/content/pkg/USCOURTS-mad-1_21-cv-10403/pdf/USCOURTS-mad-1_21-cv-10403-1.pdf#page=15)

**Try one search next.** Compare today's search with a proposed approach on unseen premises cases. Ask for a signed defense summary-judgment order on notice. Include a correct order, a plausible ruling on a different issue, and a case with only a motion requesting relief. Set expected results before either run. Record usable rank, missed matches, wrong-side or wrong-outcome hits, correct “no supported match” responses, and time to the relevant passage. [Audit one search](kit/qa/km-review/search-audit.md) · [Test review and replay](REPLAY.md)

## How this could fit existing systems

Treat these as examples of where evidence may already live. Confirm the authoritative field, document link, and permissions with the people who own each system.

| If your firm uses… | Consider for a first review |
| --- | --- |
| **Litify** | Start with approved matter IDs and code definitions where the firm maintains them. Map definitions in a separate review sheet. Confirm what the configured fields mean with the matter-system owner. [Litify platform overview](https://www.litify.com/platform) |
| **iManage** | Where it holds the source document, use a permission-checked link to the exact version of an order, pleading, or transcript. Check that the reviewer can open the supporting passage. [iManage document management](https://imanage.com/imanage-products/document-email-management/) · [iManage item permissions](https://docs.imanage.com/cloud/work-web-help/en-US/Editing_user_group_permissions_of_items_in_bulk.html) |
| **SharePoint** | Where the firm already uses an approved SharePoint library for KM, consider publishing approved playbooks, mapping decisions, or a pilot worksheet there. Identify the owner and how version history and access work in that library. [Microsoft versioning guidance](https://support.microsoft.com/en-us/sharepoint/lists/documents-and-library/enable-and-configure-versioning-for-a-list-or-library) |

A first trial can use a spreadsheet with a matter ID, source link and version, proposed tag, and observed test result. For the Shore Hotel example that means starting at the matter, locating the authorized order, and recording the passage proving the disposition. Treat product-to-product relationships and access as questions to test in the firm's approved environment. The public review uses fictional records and public decisions. [Search and integration evidence](kit/SEARCH_INTEROP.md) · [Saved access and citation tests](kit/qa/km-review/graph-ai-check.json)

## Finding discovery documents across folders

Use the folder path to locate a file. Give the file a separate document-type label based on its content. A response to a request for production can be in a general case folder, attached to a motion to compel, or copied into a shared library. Those locations leave its document type unchanged. A motion quoting the response and a court order resolving the motion have their own types. The pinned SALI index has separate entries for these distinctions. [Discovery Documents](upstream/lookup/classes-012.md#discovery-documents) · [Discovery Motions](upstream/lookup/classes-012.md#discovery-motions) · [Requests for Production](upstream/lookup/classes-041.md#requests-for-production) · [Responses to Requests for Production](upstream/lookup/classes-041.md#responses-to-requests-for-production) · [Pleadings](upstream/lookup/classes-039.md#pleadings)

Try a small, read-only exercise with fictional or approved examples. Ask, “Find our client's served responses to the plaintiff's first requests for production.” Compare the current search with a manually reviewed document-type filter. Include a verified response in a general case folder, the request, a draft response, and a motion that quotes the response. Treat service as unknown if the available record cannot establish it. If the response appears as an exhibit, identify its page range and whether those pages support the answer. Record the first usable result, missed responses, wrong document types surfaced, and time to the source. This is a proposed exercise. The package's saved results cover the separate public-opinion and synthetic proof tests. [Existing search QA](kit/qa/km-review/README.md) · [Scope and passage example](kit/qa/discovery-demo.json)

For a first pass, track matter ID, file link and version, folder, reviewed type, and service evidence in the trial worksheet. Use the results to decide whether a Discovery folder, document-type metadata, filing guidance, or a combination would help. Keep internal matter and document access inside the firm's approved systems.

## Mini table of contents

| If the question is… | Start here | Then inspect |
| --- | --- | --- |
| What did we build and what are we proposing? | [Our reference and proposal](#what-we-built-and-what-we-propose) | [Full local vocabulary](kit/reference/practice-vocabulary.json) · [Design decisions](DECISIONS.md) |
| What have we tested and what should we test next? | [Completed and proposed tests](#what-we-tested-and-what-to-test-next) | [QA scorecard](kit/qa/km-review/README.md) · [Discovery search exercise](#finding-discovery-documents-across-folders) |
| Who owns updates and approvals? | [Governance and maintenance](#how-to-govern-and-maintain-it) | [Mapping and rollback rehearsal](kit/qa/synthetic-readiness/migration-results.json) |
| What should I tell a KM director first? | [A first answer for the KM director](#a-first-answer-for-the-km-director) | [Recommended routes](ENDPOINTS.md#read-these-first-for-the-km-walkthrough) |
| Why was the reference designed this way? | [Decisions, alternatives and change triggers](DECISIONS.md) | [Glossary](kit/KM_GLOSSARY.md) and [dated research sources](ENDPOINTS.md#research) |
| Where is the entire taxonomy? | [Browse all 10,487 named SALI classes](upstream/lookup/README.md) · [Complete original OWL and how to open it](ENDPOINTS.md#full-taxonomy-files) | [Full local reference vocabulary](kit/reference/practice-vocabulary.json) · [37-term search lexicon](kit/reference/sali-search-lexicon.json) · [SALI count and method](kit/qa/discovery-lmss-inventory.json) |
| Can we find discovery documents across folders? | [Discovery search exercise](#finding-discovery-documents-across-folders) | [SALI Discovery Documents](upstream/lookup/classes-012.md#discovery-documents) · [Existing QA method](kit/qa/km-review/README.md) |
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

When reporting back, give the edition, a file link and record ID or page for each material conclusion. Use the [browser-friendly SALI class index](upstream/lookup/README.md) for concept lookups and the [full-source route](ENDPOINTS.md#full-taxonomy-files) for formal OWL restrictions. Say which source material you could inspect and what remains open.

[^owl-axioms]: An OWL axiom is a formal statement software can interpret, such as a relationship between classes. In the pinned SALI release, *Deposition Transcript* is a subclass of *Transcripts and Recordings*. In software that applies that axiom, a document already classified as a deposition transcript also fits the broader category. This helps tools apply the same meaning when broadening a search or sharing tags. A reviewer still checks how the individual document was classified and what it proves. [SALI transcript class](upstream/lookup/classes-012.md#deposition-transcript) · [SALI parent class](upstream/lookup/classes-047.md#transcripts-and-recordings) · [W3C rule for subclasses](https://www.w3.org/TR/owl2-syntax/#Subclass_Axioms)
