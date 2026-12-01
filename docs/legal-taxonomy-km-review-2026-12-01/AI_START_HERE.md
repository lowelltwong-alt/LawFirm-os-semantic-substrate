# Start here with your AI

**Edition: December 1, 2026. Purpose: help a knowledge management director understand, challenge and adapt a SALI-first reference for finding prior work.** The package contains the complete pinned standard, a smaller worked implementation, the research that shaped it and the evidence from testing it. FMG's internal taxonomy is unknown.

Give your AI the GitHub folder that contains this page. If it can read only one file at a time, start with this page and open the links for the question you care about. The two-page [director's guide](KM-directors-guide.pdf) and the [research and decision record](DECISIONS.md) explain the project at different depths.

To look up one SALI concept, use the [alphabetical class index](upstream/lookup/README.md). It splits the pinned ontology into small reading sections. Use the full OWL when the question depends on formal restrictions or other relationships outside that index.

## Mini table of contents

| If the question is… | Start here | Then inspect |
| --- | --- | --- |
| Why was the reference designed this way? | [Decisions, alternatives and change triggers](DECISIONS.md) | [Glossary](kit/KM_GLOSSARY.md) and [dated research sources](ENDPOINTS.md#research) |
| Where is the entire taxonomy? | [Full official release file included here](upstream/LMSS.owl) and [license](upstream/LICENSE) | [SALI count and method](kit/qa/discovery-lmss-inventory.json), [local vocabulary](kit/reference/practice-vocabulary.json), [37-term search lexicon](kit/reference/sali-search-lexicon.json) |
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

**Start from a blank chat.** “Open https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate and read `docs/legal-taxonomy-km-review-2026-12-01/AI_START_HERE.md`, `DECISIONS.md`, and `ENDPOINTS.md` in that same directory. Follow their links to the frozen QA results and the public primary sources. First give me three things worth borrowing, one thing the tests failed to demonstrate, and the evidence for each. Then ask which example I want to explore. If you cannot see this edition, tell me exactly what you could open.”

**Explain it to me.** “Open the December 1 AI front door, the director's guide and DECISIONS.md. In plain English, tell me what I can reuse independently, what SALI supplies, and which decision was most affected by testing. For each claim, link its source and distinguish a design choice from a measured result.”

**Trace a code.** “Use the fictional codebook and SALI alignment in the TOC. Compare DOC-17 with WORK-DEP. Show the source definition, target identifier, relationship, review status and what it permits me to retrieve. Explain what happens if the mapping changes next year. Do not assign these meanings to any FMG code.”

**Challenge a search.** “Use the public search scorecard, the questions, both ranked lists and the court decision. Reconstruct QA5 or QC3. Which result looked right, what did the court actually order, and which field or relationship would the next test need? Include the page and the denominator for each score.”

**Interrogate the graph.** “Trace the fictional hotel matter from represented party to motion M1, order O1 and the selected citation. Which source and version support it? What changed when access was withdrawn? Explain what was actually demonstrated and what a live firm search product would still need to verify.”

**Explore my practice.** “Pick a public FMG practice entry. Follow the relevant court, administrative or ADR source from the endpoint map. Propose a plausible search, a misleading result and a true unknown. Identify which fields could use SALI, which would need local review and what the public sources cannot tell us.”

When reporting back, give the edition, a file link and record ID or page for each material conclusion. If your environment cannot open GitHub's preview for the large OWL file, use its **Raw** download or [the pinned upstream source](https://github.com/sali-legal/LMSS/blob/3f14749f5f24b207d6e8314443f02f6409ae8547/LMSS.owl). If a file cannot be read, name it and limit your conclusion accordingly.
