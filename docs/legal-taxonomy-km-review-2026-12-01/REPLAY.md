# Verify a receipt or repeat a test

**Reading the evidence requires only GitHub.** Open the [scorecard](kit/qa/km-review/README.md), follow its source and search-result links, and compare the expected answer with the actual ranking. The instructions below are optional for someone with a local Python environment.

The [December 3 audit supplement](audit-2026-12-03/README.md) has an offline check of coded court rulings. With Node.js installed, run `node audit-2026-12-03/replay.cjs` from this edition’s directory. The archived December 1 runs below retain their original inputs and result files.

## Check the package

From a checkout of this edition's directory, run the following with Python 3.12. The first command uses the standard library and reads only local files. It verifies the SHA-256 values in the package manifest. Use GitHub's commit history to establish which version of the manifest you trust.

```text
python -B restore_review.py
python -B restore_review.py --restore ../km-review-replay
```

The second command creates a new directory with the current test inputs and original Python filenames. It also copies the complete pinned SALI OWL and its license. The displayed source listings have the suffix `.py.txt` so someone browsing the evidence encounters source text. The archive leaves the hosting repository's test discovery and application behavior intact. The historical research collection is separately browsable.

## Run the sample and tests

From the newly created replay directory, use the following commands. The recorded environment used Python 3.12.10, jsonschema 4.26.0 and pypdf 6.12.1. The graph checks also use RDFLib and pySHACL. The three-test and public search replays need HTTPS access to the named government PDFs. The focused suite, graph and discovery example can run offline with the bundled pin.

```text
python -B reference/verify_review.py --sali-owl upstream/LMSS.owl
python -B qa/verify_case_graph.py --sali-owl upstream/LMSS.owl
python -B qa/replay_discovery.py --sali-owl upstream/LMSS.owl
python -B qa/km-review/replay_three.py --sali-owl upstream/LMSS.owl
python -B qa/km-review/fresh_public.py coding --panel federal-medical
python -B qa/km-review/fresh_public.py search --panel federal-medical
```

The frozen-corpus comparisons check that outcomes and source fingerprints match. A changed court download or missing input can prevent a replay. Save that discrepancy as new evidence and preserve the original receipt. The full parent repository wrapper requires its declared sibling checkouts. Its [command, result, and failure comparison](kit/qa/km-review/wrapper.json) are supplied separately.

## What is original, and what is presented for sharing?

- [KIT_INDEX.json](KIT_INDEX.json) and [history/INDEX.json](history/INDEX.json) identify original and distributed bytes. A published log that contained a private process environment includes the safe failure IDs and summary plus the fingerprint of the original log. Other presentation differences include local path redaction and adjusted links to code listings.
- The project includes original input fixtures, source URLs, selected public-decision summaries and fingerprints for downloaded court PDFs. Retrieve third-party files from their official locations under the applicable terms. The [official SALI source](kit/reference/sali-alignment.proposed.json) and [included MIT license](upstream/LICENSE) govern the pinned ontology.
- The underlying package [has its own archived verification receipt](kit/qa/km-review/delivery-receipt.json). Its hashes describe that run. The [distribution manifest](MANIFEST.json) describes what you can download here.
