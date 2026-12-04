# Albert Taxonomy

**A practical guide to finding prior legal work | December 2026**

Part of the [Albert project family](https://github.com/lowelltwong-alt/albert-copilot-studio-design).

Albert Taxonomy is a SALI-first reference for law-firm knowledge management. It shows how a firm can keep its existing matter codes, map selected meanings to SALI, and help lawyers find prior work by client role, legal issue, document type, and outcome. It includes a worked crosswalk, documented search tests and their limitations, and practical rules for reviewing, versioning, and maintaining the taxonomy.

[License and attribution](LICENSE.md) · [Citation metadata](CITATION.cff)

**Start with the [Albert reference vocabulary](kit/reference/practice-vocabulary.json), [SALI base vocabulary](upstream/lookup/README.md), and [hosted QA receipt](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/actions/runs/47383452660/job/145217400521).** Albert’s local reference file contains 22 concepts. The separate [proposed SALI alignment](kit/reference/sali-alignment.proposed.json) describes 10 possible mappings. The pinned SALI release has 10,487 named classes.

[December 1 printable overview](KM-directors-guide.pdf) | [See the test scorecard](kit/qa/km-review/README.md) | [Explore the fictional example](kit/reference/matter-proof-example.json)

**Try one search in three minutes.** Could a lawyer cite an order as setting aside an appraisal award when the court only allowed more discovery? Trace the answer from the question to the court’s own words. [Worked example and December 3 audit](audit-2026-12-03/README.md)

## What this offers

SALI's Legal Matter Specification Standard is a shared vocabulary for legal work. A firm can keep its own codes and record where their meaning matches, partly matches, or needs review against that vocabulary. [Browse all 10,487 class identifiers](upstream/lookup/README.md) in GitHub, or see [how to open the complete OWL and local vocabulary](ENDPOINTS.md#full-taxonomy-files). The [pinned release license](upstream/LICENSE) is included. The [SALI Alliance explains the standard](https://sali.org/explore-the-standard/).

The example also contains a working local knowledge graph: linked records show which party the firm represented and which order supports a motion's outcome. It runs in local files; no blockchain or public ledger is needed. [Graph and citation checks](kit/qa/km-review/graph-ai-check.json).

## What the tests actually show

**December 4 software validation.** The hosted offline comparison passed 221 tests for Albert and 217 on the dated baseline after registering six existing baseline tests in the isolated checkout. Both AI front-door checks passed. [Hosted QA receipt](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/actions/runs/47383452660/job/145217400521)

**Historical search comparison.** Model reviewers found a usable first result in 13 of 49 queries for Albert and 12 for keyword search. All 300 synthetic search records had empty tags. This comparison leaves the value of taxonomy tags unmeasured. [Archived rankings and limits](audit-2026-12-03/raw-search/README.md#how-to-test-a-search-improvement)

In a small public-opinion search exercise, a practice filter reduced displayed leads from **60 to 24** across 12 questions. Both approaches placed a useful opinion first on **7 of 8** answerable questions; both offered leads on **all 4** questions with no qualifying opinion in the test set. The filter did not eliminate the named misleading results. In one, *Monestime* appeared to answer a question about a damages cap on every count, but the court did not apply the cap to the nurse-related counts. [Official order, pp. 14-15](https://www.govinfo.gov/content/pkg/USCOURTS-mad-1_21-cv-10403/pdf/USCOURTS-mad-1_21-cv-10403-1.pdf#page=14).

A rehearsal of **26 fictional code assignments** left 12 mapped, seven partly mapped and seven needing review. The December 1 software logs remain available for historical comparison. [Mapping results](kit/qa/km-review/portable-results.md) · [December 1 test receipt](kit/qa/km-review/wrapper.json).

## How to use it

Choose one common search and define what makes a result usable. Compare the current search with a proposed approach on unseen matters; record wrong-side or wrong-outcome results and whether the source supports the answer. For a mapping discussion, start with your code definitions and effective dates. Adapt the fields, questions and evidence requirements to your firm's needs.

The materials use public decisions and fictional records. They are a reviewed reference design and local demonstration, not evidence of deployment or live vendor performance. Confidential work requires your firm's approved environment and access controls. No firm endorsement is implied. [AI reading guide](AI_START_HERE.md) | [Decisions and limits](DECISIONS.md) | [Endpoint index](ENDPOINTS.md)
