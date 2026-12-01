# What the checks establish

## Depth.3 and Claude follow-up

The combined slice suite passed 64 tests with the pinned SALI OWL, including nine role-search tests. Tag-search development checks reproduced the 25 original queries and passed eight new queries. The depth.3 role example keeps the broker actually defended and excludes the co-client, payer-only, separate-engagement, separate-proceeding and other-firm records from our firm's broker results. Tests also exercised disputed, missing, late and expired evidence and explicit plaintiff and defendant roles.

The six additions are driver retention or supervision, negligent entrustment, bodily injury from a physical premises condition, alleged bad-faith failure to settle, insurance agent or broker liability, and privacy and security compliance program work. Claude's larger proposal used authored synthetic relevance judgments. This update evaluates explicit tags and evidence-linked search. Independent relevance judgments and free-text labeling remain open.

Test log (external input omitted; original reference: `qa/depth3-unittests.txt`) · New query results (external input omitted; original reference: `qa/depth3-query-results.json`) · Role-search results (external input omitted; original reference: `qa/depth3-role-results.json`)

## Depth.2 historical evidence

**55 automated tests passed** in the extracted candidate working copy, including the base suite’s 44 and 11 new tests. New checks exercise optional loading, ID and source integrity, same-facet hierarchy, explicit crosswalk retargeting, time-aware issue search combined with representation, and rejection of unsupported queries. All 25 development queries on 29 synthetic records returned their specified IDs. A coarser search using the base tags exists for 22 of the queries. These examples were designed to demonstrate distinctions.

## Independent check

A separate model reviewer authored and sealed 13 records and 10 queries before inspecting implementation or development fixtures. The initial runner rejected the whole batch on one unfamiliar source tag. The final runner reports that tag on stderr, preserves the input, and continues searching the supported tags. An unsupported query term fails explicitly. The final replay returned all 10 specified ID sets. The original and revised receipts preserve hashes and diagnostics. The first run was blind; the final replay reused that set after the repair.

**A matching ID set can still contain a wrong matter.** The sealed labels/expectations are preserved as originally submitted so readers can reproduce this distinction.

| Record | Semantic review | Implication |
| --- | --- | --- |
| `r17` | A passenger shuttle example was tagged with a concept sourced to freight carrier selection. | The final label and exclusion explicitly name the freight boundary. A tagger needs evidence of freight work before applying it. |
| `r75`, `r31` | The summaries mention monitoring without identifying public measures. | Keep public policy monitoring unassigned until a public measure is evidenced. Industry or organization alone also cannot establish the legal practice. |
| `r39` | The implementation reviewer found a premises injury allegation tagged as property **insurance coverage** because a property manager appears. | Route the injury to premises work. A separate insurance issue would require policy evidence. The sealed query still returns this erroneous supplied tag. |

Sealed corpus and expectations (external input omitted; original reference: `qa/holdout.json`) · Initial independent review (external input omitted; original reference: `qa/independent-review.json`) · Final replay (external input omitted; original reference: `qa/independent-review-depth2.json`) · Scope correction replay (external input omitted; original reference: `qa/semantic-correction.json`)

## Limits and acceptance decision

This packet tests retrieval from explicit tags, compatibility with the pinned example, and the consequences of finer concepts in a constructed corpus. It supplies example terms across 13 public sections. Team-level completeness, comparative performance on FMG searches, inference from confidential text, calibration of an AI labeler, and attorney adjudication require separate evaluation. The local run covers the reference slice. The broader repository baseline is documented in the main review packet.

Before adopting a term, ask a practice reviewer to mark one in-scope engagement and one plausible near miss, then have KM compare the resulting search with its current approach. For representation, code adoption or an asserted coverage outcome, require evidence tied to the engagement and retain the review disposition.
