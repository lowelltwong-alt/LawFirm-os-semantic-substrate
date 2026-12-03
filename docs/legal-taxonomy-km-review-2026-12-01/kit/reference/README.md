# Legal matter taxonomy reference candidate

For the current local build, use the [package overview](../README.md), [QA record](../qa/STATUS.md), and [AI reading order](../AI_REVIEW.md). The rest of this document describes the historical compatibility example.

A fictional example of an engagement record, practice vocabulary, and optional
crosswalk from a fictional firm's codes. The candidate keeps the firm code and
its version and distinguishes the represented party, payer, counsel, and
litigation role. A public service directory may help reviewers find practice
examples. The dictionary here does not describe any real firm's internal data.

The hotel example separates underlying liability defense from a coverage dispute
over the same incident. The property example shows coverage advice without
inferring litigation. The export makes proposed links to SALI LMSS v2.0.0;
existence of an identifier and its parent does not validate legal equivalence.

## Run the example

Use Python 3.12 with `jsonschema` installed. From this directory:

```text
python -B verify_review.py --sali-owl /path/to/LMSS.owl
```

Or run `python -B verify_review.py --download` to fetch the official immutable revision for this run. The runner checks the SHA-256, then runs the example suite and prints the demonstration results. See [SALI pin and upstream license](sali-alignment.proposed.json). If `jsonschema` is missing, install it with `python -m pip install jsonschema` in your Python environment.

Candidate version 0.1.0 keeps a fictional transcript mapping. Version 0.1.1 is
a rollback exercise that withdraws that mapping. It preserves source codes and
leaves other searches unchanged. The snapshot tool can verify the predecessor
and source checksum with the command below, where the archives are supplied
separately.

    python -B release.py verify release-0.1.1.candidate.zip --predecessor release-0.1.0.candidate.zip

The package is for technical and legal review. No canonical concept IDs or
runtime integrations change. Attorney-adjudicated evaluation and a comparative
search benchmark remain future work.

## Version 0.2.1

This review candidate uses the two prior snapshots as reproducibility examples.
It preserves the vocabulary and crosswalk truth of 0.1.0. The 0.1.1 snapshot
is a separate synthetic withdrawal exercise. The 0.2.1 packaging revision adds the repository's example addresses. No canonical concept changes.

## Version 0.2.2

This package retains the 0.2.1 vocabulary and mappings. Crosswalk search now inherits the evidence view's knowledge cutoff. An explicit cutoff argument still selects the assignment-search cutoff. The new regression checks the day before and the day of an observed assignment.

The published snapshot includes its own KM director brief and AI review materials. [Published 0.2.2 reference example on GitHub](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/tree/b8e0f8fd16e85823bd786bbcbff4532d3943ee87/examples/slices/04-legal-taxonomy-reference)
