# AI reviewer guide

Review the **0.2.2 reference candidate** at one repository revision. [Human brief](../KM_REVIEW.md) · [Reference example](../../README.md). The example is synthetic and its mappings are proposed.

## Mini table of contents

1. [Vocabulary, schemas and crosswalks](#vocabulary-schemas-and-crosswalks)
2. [Executable entry points](#executable-entry-points)
3. [QA and limits](QA.md)
4. [Prompts to run](PROMPTS.md)
5. [Retrieval research and proposed pilot measures](RETRIEVAL_RESEARCH.md)

## Vocabulary, schemas and crosswalks

| To inspect | Source |
| --- | --- |
| All implemented definitions, facets, and hierarchy | [Practice vocabulary](../../practice-vocabulary.json) |
| Matters, engagements, evidence, parties, filing, and proceedings | [Engagement schema](../../engagement.schema.json) · [Worked records](../../worked-matters.json) |
| Original codes, mapping versions, assignment evidence, and unresolved components | [Fictional-code crosswalk](../../fictional-firm-crosswalk.json) · [Interop schema](../../interop.schema.json) |
| External identity, source pin, relation, review status, and license | [Proposed SALI LMSS v2.0.0 crosswalk](../../sali-alignment.proposed.json) |
| Adding a practice | [Environmental and Toxic Tort extension example](../../practice-extension.example.json) |
| Verified outputs and later research limits | [QA and exceptions](QA.md) · [Evidence index](../evidence/LATER-QA.md) |

## Executable entry points

Run from `examples/slices/04-legal-taxonomy-reference` using Python 3.12 and `jsonschema`.

| Task | Entry point |
| --- | --- |
| Set up the pinned SALI input, run tests, and replay the demo | [verify_review.py](../../verify_review.py) · `python -B verify_review.py --sali-owl /path/to/LMSS.owl` or `python -B verify_review.py --download` |
| Validate synthetic engagement evidence | [engagement.py](../../engagement.py) · `python -B engagement.py worked-matters.json` |
| Inspect actual search, mapping and reverse logic | [interop.py](../../interop.py) · Outputs `search`, `reverse`, `mapped_sources` and `sali_candidates` |
| Inspect cutoff assertions and snapshot behavior | [test_interop.py](../../test_interop.py) · [test_release.py](../../test_release.py) |

Cite files and object IDs. Label claims read from source and results you reproduced. Keep hypothetical examples and proposed mappings explicitly labeled. Use the [review prompts](PROMPTS.md) for a reproducible walkthrough.
