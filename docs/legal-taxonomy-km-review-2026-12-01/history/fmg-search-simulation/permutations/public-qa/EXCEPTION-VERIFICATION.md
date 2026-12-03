# Exception evidence verification, November 25, 2026

The local snapshot (external input omitted; original reference: `exception-evidence-2026-11-25.zip`) contains 54 files and is 3,419,758 bytes. Its SHA-256 is `26dd63a7094ac68155b8dc0606168d888cb4dd7916b8dcb4ef3cef1f3fb7a14f`. It preserves the current source cards, data, verifier, verifier tests, every locally cited file and instructions for reading them offline. Check the digest before extraction with `Get-FileHash -Algorithm SHA256 .\exception-evidence-2026-11-25.zip`.

| Check actually run | Result |
| --- | --- |
| `python -B verify_exception_evidence.py` from the working public-qa folder | Exit 0. All 18 IDs, 73 local references to 49 distinct files, 61 text anchors and two retained upstream snapshots verified. Six external source descriptions passed their metadata checks. |
| `python -B -m unittest test_verify_exception_evidence -v` | Five tests passed. They include a changed upstream snapshot, an empty register, a missing locator and missing provenance or replay information. |
| Extract the ZIP into an empty temporary directory and rerun both commands from its public-qa folder | Both exited 0 with the same counts. The ZIP member integrity check also passed. |
| Check the main register’s ID links against generated card anchors | All 18 IDs resolve. |
| `python -B -m unittest verify.EvidenceTests -v` from the working claims folder | Three checks passed on the retained Florida regulator PDF, including a check against an unsupported claim-level inference. |
| `python -B fmg-search-simulation/experience-search/review/replay_source_boundaries.py` from the workspace root | The unmodified native example matched. The original neutral fixture and the single evidence-kind mutation failed validation for their recorded reasons. The future-only query returned zero matches. [Inputs, digests and exact results](../../experience-search/review/source-boundary-results.json) |

The offline verification checks the identity of the retained material. The [independent trace review](../../experience-search/review/source-trace-check.md) inspected four representative entries. External sites may change, and some original documents were read without retaining their bytes. Each affected card records how to reacquire the source or what cannot be recovered. Running every software regression requires the working research package. The local archive includes third-party material whose redistribution conditions still apply.
