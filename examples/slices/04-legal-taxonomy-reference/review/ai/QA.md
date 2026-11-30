# QA and open validation

## Reproduce the candidate

From `examples/slices/04-legal-taxonomy-reference`, use Python 3.12 with `jsonschema`. Run `python -B verify_review.py --sali-owl /path/to/LMSS.owl` with the [recorded LMSS file](https://github.com/sali-legal/LMSS/blob/3f14749f5f24b207d6e8314443f02f6409ae8547/LMSS.owl), or run `python -B verify_review.py --download` for the pinned public source. The command verifies the SHA-256 before running the test suite and replaying the demo. The distribution's [license](https://github.com/sali-legal/LMSS/blob/3f14749f5f24b207d6e8314443f02f6409ae8547/LICENSE) accompanies the upstream source.

The clean-copy run with the local pin passed all 45 tests. The missing-input and incorrect-checksum controls returned the expected errors. The network download attempt was blocked by DNS in the test environment. The supplied-file route completed successfully.

## Expected results

| Check | Accepted outcome |
| --- | --- |
| Our Firm’s insurer clients | `first-party-advice` only |
| Reverse lookup for deposition transcript | `needs-review` with `DOC-17` and `DOC-ALT` |
| Deposition transcript as of June 20, known by June 4 | No result |
| Same search with knowledge through June 5 | `underlying-defense` |
| SALI technical verification | Ten identifiers, labels and named parents checked. All ten semantic mappings are proposed. |

The cutoff test failed on 0.2.1 and passed with the 0.2.2 cutoff fix. See [later QA and exceptions](../evidence/LATER-QA.md) for the separate search research and its limits.

The [0.2.1 GitHub record](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/pull/18) records 185 passes, 20 failures matching its clean repository baseline, and 11 skips for the wider suite, and a separate front-door report with missing sibling inputs. This package tests the exact review example. Full repository validation and publication review are separate.

## What remains relevant for a firm pilot

Ask a practice reviewer and KM reviewer to judge a small test set before seeing results. Compare existing search with taxonomy-assisted search using the same queries and corpus. Measure false positives, missed relevant results, abstentions, and labeling effort. Keep crossclaims, third-party claims, local source gaps, and unresolved mappings visible in test results. Use the internal code list only when FMG chooses to make it available.


## Pilot holdout procedure

1. Freeze the selection rules and success measures before building. Include routine searches, hard near misses, and several matters with missing role or filing evidence. Split by matter or connected proceeding so related records cannot appear on both sides.
2. Have a KM reviewer and a practice reviewer judge the holdout without seeing either system's results. Resolve disagreements or keep an explicit uncertain label. Give the implementation team development labels and withhold the holdout judgments.
3. Save the frozen queries, corpus and judgments with a revision and checksum. Compare the two systems against that same reference. Report false positives, misses, abstentions and cases with uncertain labels.
4. Once a holdout case is used to tune the system, move it into regression testing and reserve fresh cases for the next independent measurement.
