# FMG KM design review readiness

Checked November 30, 2026. The intended use is a review of an optional matter-finding taxonomy that FMG can adapt. The review asks for feedback on one recurring search. The example mappings use fictional codes, and the SALI LMSS v2.0.0 links are proposed.

## Verification

- GitHub PR 18 merged the public example at `d425ccee91c386e1fb9c6b6140b72fd82c7de6b2`. The 14 example blobs on main matched the corresponding bytes in `lawfirm-taxonomy-km-review-0.2.1.zip`.
- The ZIP also includes `review/KM_REVIEW.md` and `review/ai/START_HERE.md`, `PROMPTS.md`, `QA.md` and `RETRIEVAL_RESEARCH.md`. The later coverage-campaign and experience-search files are outside the ZIP. The public root AI navigation does not route to this taxonomy package.
- In a fresh scratch directory containing only the exact 14 example files, `python -B -m unittest discover -s . -q` ran 44 tests. Without `LAWFIRM_TAXONOMY_SALI_OWL` or a local `LMSS.owl`, it exited 1 with one failure and five errors. With the pinned SALI `LMSS.owl` supplied through that environment variable, it exited 0 and all 44 passed. This was the focused example suite.
- With `EngagementView` as of June 20 and known by June 4, 2026, `Crosswalk.search('document-deposition', view)` returned `['underlying-defense']`. Passing `known_by='2026-06-04'` explicitly returned `[]`. The historical crosswalk query must inherit its view's cutoff, and a new regression must verify results before and after the June 5 observation.

## Before sending

1. Correct the cutoff and provide one reliable setup for the pinned SALI dependency. Rerun the cutoff regression and the focused suite from a clean copy.
2. Refresh the KM ZIP and publish only the agreed review artifact or share it directly. Keep the human overview separate from the AI index, which should point to the vocabulary, both crosswalks, worked matters, selected current QA, exceptions, replay instructions and prompts. Pin the source revision and keep local-only paths out of recipient links.
3. Open the exact handoff as an external reviewer. Walk through a liability and coverage split, one mapped or ambiguous code, and one search that should return no result. Run the AI prompts on that same package and check that answers cite the right files and describe the evidence limits accurately.

The nationwide local-tribunal roster, real FMG search quality, and any mapping of FMG's internal codes remain future validation work. The review needs no client files or code changes at FMG.
