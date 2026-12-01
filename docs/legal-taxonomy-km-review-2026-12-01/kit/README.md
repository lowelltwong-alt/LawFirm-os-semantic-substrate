# SALI-first legal matter search and evidence graph

**For the KM director:** [Start with a legal search and see what the taxonomy contributes](KM_START_HERE.md). **For her AI:** [Open the endpoint map and copyable prompts](AI_REVIEW.md). **For a reviewer:** [Inspect the three tests and their evidence](qa/km-review/README.md).

**Start with the [worked demonstration and search-quality results](DISCOVERY_BUILD.md).** The default search returns leads from fictional matter records. A separate evidence check can establish a specific firm's role, the proceeding, or the disposition of a particular motion when reviewed sources support the claim. The demonstration shows how an AI can cite an authorized source and what happens if access changes.

## Try the hotel example

For the current limits of this demonstration, see the [search-quality findings and repair plan](qa/SEARCH_REPAIR_PLAN.md). The [test receipt](qa/search-requirements-20261201.json) includes a realistic case in which the first result was correct and the next two were unsuitable.

“Find a deposition transcript in Tort Trial where Atlas Counsel represented Shore Hotel.” The fictional hotel defense has a transcript and representation evidence. The related coverage engagement has a deposition event and different counsel. The search should retrieve only the first record. Before June 5 the transcript was not known, so the same search should return no supported result. [Fictional inputs](reference/search-example.json) · [Search engine](reference/evidence_search.py.txt)

The software is offline and source-pinned. Supply the exact v2.0.0 LMSS OWL artifact listed in [the source record](reference/sali-alignment.proposed.json). Python 3.12 and the existing jsonschema dependency are used for the search. Graph export also uses rdflib and the graph verifier uses pyshacl.

From the `reference` directory, run:

```text
python -B evidence_search.py --mode sali_with_context --sali-owl /path/to/LMSS.owl --input search-example.json --question "Find a deposition transcript in Tort Trial where Atlas Counsel represented Shore Hotel" --as-of 2026-06-20 --known-by 2026-06-20
python -B search_graph.py --sali-owl /path/to/LMSS.owl --input search-example.json --question "Find a deposition transcript in Tort Trial where Atlas Counsel represented Shore Hotel" --as-of 2026-06-20 --known-by 2026-06-20 --format turtle
python -B verify_review.py --sali-owl /path/to/LMSS.owl
```

Use separate `--firm`, `--client`, and `--proceeding` selectors when a natural-language request cannot identify them reliably. A valid ontology ID, a string match, an exact quote, and an approved legal classification serve different purposes. The engine verifies the source pin and quote offsets. The synthetic fixture supplies the reviewed assignments. Suggestions that lack review stay in the review lane.

## Review materials

- [AI reading order and prompts](AI_REVIEW.md)
- [Knowledge graph and Logos reuse](GRAPH_VIEW.md)
- [DeepJudge and CoCounsel interoperability and practice-search tests](SEARCH_INTEROP.md)
- [SALI search lexicon](reference/sali-search-lexicon.json)
- [Worked matters and mappings](reference/worked-matters.json) · [Legacy-to-SALI decisions for review](coverage/legacy-migration-review.json)
- [Public FMG inventory](coverage/fmg-directory.json) · [State and territory evidence](coverage/state-forums.json) · [Federal forum inventory](coverage/federal-forums.json)
- [Synthetic development corpus](qa/synthetic-matters.json)
- [Implementation and release evidence](qa/STATUS.md)

The public FMG directory is a source for dated organization labels. The reference vocabulary and synthetic evidence contracts are a separate layer. Finite query-language support, adjudication, corpus permissions, and source rights require review when using this design on firm data.
