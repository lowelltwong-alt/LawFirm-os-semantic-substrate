# Albert Taxonomy

**A practical guide to finding prior legal work | December 2026**

Part of the [Albert project family](https://github.com/lowelltwong-alt/albert-copilot-studio-design).

Albert Taxonomy is a SALI-first reference for law-firm knowledge management. It shows how a firm can keep its existing matter codes, map selected meanings to SALI, and help lawyers find prior work by client role, legal issue, document type, and outcome. It includes a worked crosswalk, documented search tests and their limitations, and practical rules for reviewing, versioning, and maintaining the taxonomy.

[License and attribution](LICENSE.md) · [Citation metadata](CITATION.cff)

**Does it beat keyword search?** On 49 practice-inspired questions, reviewers found the first result usable on 13 for Albert and 12 for keyword. Albert gained two and lost one. On 35 questions neither first result earned a usable grade. The reviewers were AI models. We have yet to measure lawyer time saved. [Paired results and next test](audit-2026-12-03/raw-search/README.md#how-to-test-a-search-improvement)

[December 1 printable overview](KM-directors-guide.pdf) | [See the test scorecard](kit/qa/km-review/README.md) | [Explore the fictional example](kit/reference/matter-proof-example.json)

**Try one search in three minutes.** Could a lawyer cite an order as setting aside an appraisal award when the court only allowed more discovery? Trace the answer from the question to the court’s own words. [Worked example and December 3 audit](audit-2026-12-03/README.md)

## What this offers

SALI's Legal Matter Specification Standard is a shared vocabulary for legal work. A firm can keep its own codes and record where their meaning matches, partly matches, or needs review against that vocabulary. [Browse all 10,487 class identifiers](upstream/lookup/README.md) in GitHub, or see [how to open the complete OWL and local vocabulary](ENDPOINTS.md#full-taxonomy-files). The [pinned release license](upstream/LICENSE) is included. The [SALI Alliance explains the standard](https://sali.org/explore-the-standard/).

The example also contains a working local knowledge graph: linked records show which party the firm represented and which order supports a motion's outcome. It runs in local files; no blockchain or public ledger is needed. [Graph and citation checks](kit/qa/km-review/graph-ai-check.json).

## What the tests actually show

In a small public-opinion search exercise, a practice filter reduced displayed leads from **60 to 24** across 12 questions. Both approaches placed a useful opinion first on **7 of 8** answerable questions; both offered leads on **all 4** questions with no qualifying opinion in the test set. The filter did not eliminate the named misleading results. In one, *Monestime* appeared to answer a question about a damages cap on every count, but the court did not apply the cap to the nurse-related counts. [Official order, pp. 14-15](https://www.govinfo.gov/content/pkg/USCOURTS-mad-1_21-cv-10403/pdf/USCOURTS-mad-1_21-cv-10403-1.pdf#page=14).

A rehearsal of **26 fictional code assignments** left 12 mapped, seven partly mapped and seven needing review. The focused software suite passed **110 tests**; the wider repository run had **24 failures**, matching the recorded baseline. [Mapping results](kit/qa/km-review/portable-results.md) | [Test comparison](kit/qa/km-review/wrapper.json).

## How to use it

Choose one common search and define what makes a result usable. Compare the current search with a proposed approach on unseen matters; record wrong-side or wrong-outcome results and whether the source supports the answer. For a mapping discussion, start with your code definitions and effective dates. Adapt the fields, questions and evidence requirements to your firm's needs.

The materials use public decisions and fictional records. They are a reviewed reference design and local demonstration, not evidence of deployment or live vendor performance. Confidential work requires your firm's approved environment and access controls. No firm endorsement is implied. [AI reading guide](AI_START_HERE.md) | [Decisions and limits](DECISIONS.md) | [Endpoint index](ENDPOINTS.md)
