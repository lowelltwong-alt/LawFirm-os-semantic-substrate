# Current as-built wrapper results

The final citation fixture and its consumers were synced and all reference files matched the disposable snapshot by SHA-256. [Reference hashes](discovery-repository-current-reference-hashes.json) and [exact failure/error IDs and log hashes](discovery-repository-current-comparison.json) capture the tested state. No ranking-code changes were made for this correction.

- [Pinned full wrapper](discovery-repository-current-pinned.log): **24 failed, 247 passed, 11 skipped, zero errors**; identical failure IDs to pinned clean baseline, no new failures or errors; exit 1.
- [Unconfigured full wrapper](discovery-repository-current-unpinned.log): **30 failed, 204 passed, 11 skipped, 37 errors**; identical failure IDs to unconfigured clean baseline; 37 new setup errors from missing `LAWFIRM_TAXONOMY_SALI_OWL`; exit 1.
- The intervening [unpinned](discovery-repository-asbuilt-unpinned.log) and [pinned](discovery-repository-asbuilt-pinned.log) runs exposed a new matter-proof fixture/test mismatch; the corrected final runs above no longer have that failure. All prior receipts remain available.
- The earlier frozen front-door validator result remains exit 1, byte-identical to clean, with missing sibling integration artifacts. The final four changed slice files do not change that validator.

Neither wrapper passed. Baseline failure causes and resource limitations are detailed below.
# Repository wrapper comparison

**Read the frozen re-run below for the current candidate.** With the pinned ontology the final candidate had 245 passed, 24 failed and 11 skipped. Without it there were also 37 new setup errors. The earlier comparison below records the intermediate revision. [Final test-ID comparison](discovery-repository-frozen-comparison.json)

Run against disposable `repository-qa/clean-baseline` and `repository-qa/candidate`, with the reference slice overlaid onto candidate before final runs. Full wrapper is `python -B scripts/run_full_pytest.py`; raw logs and exit codes are alongside this file. Both candidate wrappers exited 1. The candidate snapshot was synced before subsequent search explanation and OPEN_FIRST edits, so rerun after those changes.

| Environment | Clean baseline | Candidate | Comparison |
|---|---|---|---|
| No OWL environment variable | 30 failed, 176 passed, 11 skipped | 30 failed, 202 passed, 11 skipped, 36 errors | 30 identical failure IDs; 36 new setup errors |
| Explicit local pinned OWL | 24 failed, 182 passed, 11 skipped | 24 failed, 244 passed, 11 skipped | 24 identical failure IDs; zero new errors |

All 36 new unpinned errors are `KeyError: LAWFIRM_TAXONOMY_SALI_OWL` during setup in candidate slice tests. They are new resource/setup failures and must not be hidden by comparing failures alone. The pinned run exercised those cases successfully. The local `sali-v2.0.0-LMSS.owl` SHA-256 `6bf82a7b85f0ff6863e86e912fff54918303381413cb330217a46742e76d9a04` matches the reference pin. The six unpinned failures absent in the pinned clean run are OWL-dependent interop/release tests. The remaining 24 failures exist in both pinned snapshots and largely concern missing sibling workspace resources / git topology in this disposable setup; consult full tracebacks rather than assuming a clean repository gate.

`python -B scripts/validate_ai_front_door.py` returned 1 in both snapshots with identical output: integration files and indexes from sibling repositories are absent in this layout. The exact logs, exit receipts, IDs, and checksums are recorded in `discovery-repository-comparison.json`. Failure and error counts are not a claim that the wrapper passed. The stored baseline unpinned receipt was previously produced in the same layout; its environment was inferred from missing OWL failures rather than independently captured.

## Frozen re-run

After the strict-reason implementation and test freeze, the candidate slice was resynced and both authoritative full wrappers rerun without skips or suppression. The frozen reference file hashes are in `discovery-repository-frozen-reference-hashes.json`; exact test IDs and log hashes are in `discovery-repository-frozen-comparison.json`. Prior logs remain intact.

- Unpinned: **30 failed, 202 passed, 11 skipped, 37 errors**. All 30 failure IDs match the clean unpinned baseline; all 37 new setup errors explicitly report missing `LAWFIRM_TAXONOMY_SALI_OWL`. One additional error relative to the prior run is the newly added test.
- Pinned: **24 failed, 245 passed, 11 skipped, zero errors**. All 24 failure IDs match the pinned clean baseline, with zero new failure or error IDs. Both wrapper exit statuses are 1.
- Frozen direct front-door validation exits 1 and its output is byte-identical to clean; missing sibling integration artifacts are listed in the raw logs.

The pinned baseline failures have distinct causes in the captured tracebacks: the front door reports absent sibling integration artifacts; architecture, 16 CI routing cases, control-plane and onboarding tests cannot find the expected `LawFirm-os-semantic-substrate` workspace directory or registry; the contract-surface provenance test obtains `working_tree` instead of `committed_tree` and `git rev-parse` confirms the clean snapshot is not a Git repository; three managed-patch preservation tests fail Git init/add with `Filename too long` under the sandbox temp path. These are observed baseline failures, not passes. The six additional unpinned baseline failures are OWL-dependent. No OWL was copied into either repository.

