# Independent native replay

From the workspace root, `python -B fmg-search-simulation/search.py` exited 0 and reproduced its results with reversed input order. Then `python -B fmg-search-simulation/score.py` exited 0. Both had empty stderr. The three output files had identical SHA-256 digests before and after.

| Output | Before and after SHA-256 |
| --- | --- |
| retrieval.json | 7afb6d54e62f7776967ceb25cc7fe8a3aab26e6c41a3c457e1f423cc58a076c0 |
| scores.json | e190126b779bbdc5c660b5641387c2c4b1610a09bfd6402fe26e7e3cfaaa885e |
| GROUPS.md | 2a103edb026c261cf70f74d1218497fcb41de866586ddcee1d3c8ef8e133bfb4 |

Independently counted 147 questions over 196 matters, totaling 28,812 possible pairs. Each question's fixed and supplemental pools are disjoint. The pools contain 2,880 fixed and 541 supplemental pairs, totaling 3,421 reviewed pairs (223 positive, 41 uncertain, 3,157 negative) and 25,391 unreviewed pairs.

| Method | Global top-five pairs | Positive | Negative | Uncertain | Unjudged | Questions with a confirmed hit |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Text | 735 | 146 | 569 | 20 | 0 | 121 |
| Tag-assisted text | 735 | 160 | 553 | 22 | 0 | 128 |

Always-all returned 28,812 pairs, with 223 positives, 3,157 negatives, 41 uncertain, 25,391 unjudged, and zero missed positives. Always-none returned zero and missed all 223 confirmed positives. Tag-only returned 587 unjudged pairs.

All 47 original package-lock paths matched by raw SHA-256 in both the original `lawfirm-taxonomy-optional-depth-3.zip` and the current `taxonomy-depth-3-preview` tree. Both inventories contain exactly 47 files. Package-lock SHA-256 is `d689c45ce4ff075c575d64d2640b0401f45e11f4bd97571af8deeae23fcd6c2d`. Archive SHA-256 is `fe87c7dfeec468f7d0bf22a4c949cd9b181bbdef3813d7888c716401825f42a9`. The simulation source lock matched 20 of 20 entries and its retrieval lock matched 6 of 6 after replay.

This is deterministic replay of saved synthetic records, supplied tags, translations and adjudicated pools. Top-five judging includes uncertain cases. The 25,391 unreviewed pairs prevent corpus-wide recall and full-set tag precision claims. This replay provides no evidence about live matter retrieval or tagging accuracy.
