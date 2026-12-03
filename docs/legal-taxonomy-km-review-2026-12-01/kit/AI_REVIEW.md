# AI reviewer entry point

**Use this with the KM director.** Open [the human guide](KM_START_HERE.md) first. Read the [published GitHub example](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/tree/b8e0f8fd16e85823bd786bbcbff4532d3943ee87/examples/slices/04-legal-taxonomy-reference) if you need the earlier baseline. To discuss the December 1 tests, your AI needs access to the local review edition containing `qa/km-review/`. Ask it to state the edition it actually opened.

### Mini table of contents

| Follow the question | Open these endpoints |
| --- | --- |
| What does the whole taxonomy include, and which terms are actually searchable? | [Official pinned SALI OWL](https://github.com/sali-legal/LMSS/blob/3f14749f5f24b207d6e8314443f02f6409ae8547/LMSS.owl) · [Inventory](qa/discovery-lmss-inventory.json) · [Search lexicon](reference/sali-search-lexicon.json) · [Plain-English glossary](KM_GLOSSARY.md) |
| How could we map existing codes and keep our history? | [Fictional firm dictionary](reference/fictional-firm-crosswalk.json) · [Local-to-SALI proposals](reference/sali-alignment.proposed.json) · [Codebook rollback](qa/synthetic-readiness/migration-results.json) · [Upstream comparison](qa/synthetic-readiness/migration-sali-results.json) |
| Where are the QA questions, expected answers, misses and commands? | [QA scorecard and raw evidence index](qa/km-review/README.md) · [Three-test replay](qa/km-review/three-test-replay.json) · [Earlier 49-practice breadth test](qa/breadth-first-results.json) |
| Where is the working graph? Can an AI cite an authorized document? | [Graph design](GRAPH_VIEW.md) · [Proof example](reference/matter-proof-example.json) · [AI handoff code](reference/ai_handoff.py.txt) · [Independent commands and outcomes](qa/km-review/graph-ai-check.json) |
| Can I give my assistant the example graph directly? | [Turtle file](qa/km-review/shore-hotel-order.ttl) · [JSON-LD file](qa/km-review/shore-hotel-order.jsonld) · [Source, commands, and graph equivalence](qa/km-review/graph-exports.json) |

### Copy one prompt into your AI

1. **Understand the reference.** “Read `KM_START_HERE.md`, `qa/discovery-lmss-inventory.json`, `reference/sali-search-lexicon.json`, and `coverage/fmg-directory.json`. Use `KM_GLOSSARY.md` to explain the terms. Tell me how big the standard is, which part the search demonstration uses, and what FMG's public directory tells us. Give one example I could borrow. Identify the edition and link the evidence.”
2. **Try one crosswalk.** “Open `reference/fictional-firm-crosswalk.json`, `reference/sali-alignment.proposed.json` and `qa/synthetic-readiness/migration-sali-results.json`. Compare DOC-17 and WORK-DEP. Tell me what I could find with each, which mapping was proposed, and what evidence I would need to approve it for a firm. Show the source definition before suggesting a target.”
3. **Challenge the search result.** “Read `qa/km-review/README.md`, follow the links to the public queries and both ranking lists, and pick one search for which the right answer is empty. Show the closest misleading decision, why a lawyer should reject it, and the supporting page. Tell me whether the practice filter addressed that problem. Then tell me what would count as a fair comparison against my current search.”
4. **Challenge the AI.** “Read `reference/matter-proof-example.json`, `qa/discovery-demo.json`, and `qa/km-review/graph-ai-check.json`. Trace the Shore Hotel answer to the exact order and source version. Explain what happens if access to the supporting motion changes. Say which steps were actually run and what a live CoCounsel or DeepJudge integration would still have to prove.”

Use public and fictional examples. For every conclusion, distinguish a source fact, a local mapping proposal, a model judgment, and an unknown where those distinctions apply. If a named file is unavailable, identify the missing file and edition.

### Technical review paths

Start with the [current build, evaluation and limits](DISCOVERY_BUILD.md). The following endpoints cover the December 1 revision.

| Question to give your AI | Files to inspect |
| --- | --- |
| Who handled the employer's wage-and-hour matter? Trace the person, client, firm and proceeding through the same source-backed relationships. Show where an unrelated engagement is excluded. | [Request and evidence](reference/matter-discovery-example.json) · [Discovery](reference/matter_discovery.py.txt) · [Recorded output](qa/discovery-demo.json) |
| Did the court grant our client's motion on this issue? Identify every required fact and its source. Explain what would happen if the order were withdrawn or an opposing decision appeared. | [Fictional matter](reference/matter-proof-example.json) · [Evidence check](reference/matter_proof.py.txt) · [RDF projection](reference/proof_graph.py.txt) · [Independent challenge](qa/discovery-proof-review.md) |
| Did discovery make searching better? Compare ranks, misses and returned counts on the same queries. Identify a remaining material near miss. | [Frozen queries](qa/discovery-holdout/inputs.json) · [Scored rankings](qa/discovery-fresh-score-current.json) · [Six control queries](qa/discovery-controls-score-current.json) · [Practice-workflow results](qa/discovery-practice-score-current.json) |
| What must a future AI connector enforce? Show which evidence must still be available at selection and citation. Identify who supplies current permission and who reviews mappings. | [Local handoff](reference/ai_handoff.py.txt) · [Independent replay and revocation checks](qa/discovery-handoff-review.md) · [Product evidence](SEARCH_INTEROP.md) |

Open the [human overview](README.md) and [verification status](qa/STATUS.md). Follow these prompts using the local files at the same revision. The illustrated matters and codes are fictional.

1. **Explain what the user can find.** Read [the fictional inputs](reference/search-example.json), the [query engine](reference/evidence_search.py.txt), and its [regression checks](reference/test_evidence_search.py.txt). Trace the transcript search through the verified SALI identifier, the same firm and client, the requested proceeding, and the source-span fingerprint. Say which similar event is excluded and why.
2. **Explain SALI and the local work.** Read [the source pin and original mappings](reference/sali-alignment.proposed.json), the [latest mapping proposals](coverage/legacy-migration-review.json), and the [search aliases](reference/sali-search-lexicon.json). Explain which assertions are verified source facts, which are local query aliases, and which need human mapping review.
3. **Challenge the evidence.** Read [the graph guide](GRAPH_VIEW.md) and [QA](qa/STATUS.md). Tell me what the graph proves about a fictional result and what evidence would be needed for real ones. Discuss a wrong client, a false negative due to unsupported query wording, and a case in a forum where official coverage is incomplete.
4. **Assess breadth for one practice group.** Use [FMG’s directory observations](coverage/fmg-directory.json), [state and territorial sources](coverage/state-forums.json), and [federal references](coverage/federal-forums.json). Pick one verified entry and propose an evidence-backed search, a near miss, and an unknown. Check rights before suggesting copying source material. Keep unsupported firm-specific data out.

Report paths, IDs, exact query inputs, as-of and knowledge dates, and results. Distinguish what you reproduced from what you read.

For a provider comparison, use the [interoperability guide and practice questions](SEARCH_INTEROP.md). Identify the evidence for each product capability and mark tenant-specific behavior as unverified until tested.

To audit search quality, compare the [original diagnostic](qa/search-requirements-20261201.json) with the [rerun on the repaired build](qa/discovery-probe-final.json) and the [acceptance criteria](qa/SEARCH_REPAIR_PLAN.md). Explain why a correct first result could hide a bad second result, and which improvements could come from returning fewer answers. All published questions are available for future regression testing. A future blind test needs new unseen questions and records.
