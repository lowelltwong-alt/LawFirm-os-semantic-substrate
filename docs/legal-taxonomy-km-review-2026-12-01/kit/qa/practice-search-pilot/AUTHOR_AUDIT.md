# Practice search pilot author audit

Read-only inspection of the corpus files present at audit time; no sealed labels or predictions were inspected. The requested `tasks.json` was not present in `qa/practice-search-pilot`, so task diversity, question wording, and task-to-record judgments cannot yet be verified.

| Corpus | Records | Families | Records with no tags | Records with representation | Restricted |
| --- | ---: | ---: | ---: | ---: | ---: |
| `tort-health.json` | 21 | 4 | 21 | 1 | 0 |
| `coverage-employment-other.json` | 24 | 12 | 18 | 24 | 0 |

The first corpus has zero tags; the second has eight tags on six records. This matters because the current SALI retrieval path requires indexed terms or recognized source facts: an arm relying on that metadata may be unable to retrieve records that lexical search can see. The sharply different representation coverage also affects role-filtered tasks, and no restricted record is available to test access exclusions. These are corpus properties, not evidence that a vendor system would behave similarly.

Before comparative scoring, independently review and document consistent annotation opportunities and missingness across both corpora, including source-anchored tags and representation at the intended record or engagement scope. Preserve an unannotated condition if studying metadata cost, and report coverage by corpus and task rather than silently treating missing annotations as negatives. Once tasks are present, count exact and near duplicates using request plus scope and time, verify each has an independently defensible answer and plausible ineligible controls, and inspect the union of results across methods for judgment. Avoid tuning on a set called held out; reserve a separately sealed evaluation for a frozen implementation. These recommendations do not assert that any particular task is absent or that either search method would win.
