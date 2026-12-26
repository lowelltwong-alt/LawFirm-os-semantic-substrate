# Litigation vocabulary and mapping worksheet

[Insurance relationship dictionary](RELATIONSHIPS.md) · [Underlying SALI terms](LAW_AND_SOURCES.md) · [Case example](INSURANCE.md)

Start with [Albert’s original terms and definitions](../../docs/legal-taxonomy-km-review-2026-12-01/kit/reference/practice-vocabulary.json), [the complete SALI index](../../docs/legal-taxonomy-km-review-2026-12-01/upstream/lookup/README.md) and [proposed alignment](../../docs/legal-taxonomy-km-review-2026-12-01/kit/reference/sali-alignment.proposed.json). This version adds scoped distinctions for review. These field values are examples, with no claim of exact SALI equivalence.

| Facet | Meaning in this example | Common false inference |
|---|---|---|
| Representation | Firm engaged for a particular client in a proceeding | Treating an invoice payer or co-defendant as the client |
| Litigation side | Defendant, plaintiff, petitioner or respondent in that proceeding | Assuming the insured is always a defendant |
| Motion role | Movant or opposing party on this request | Assuming a defendant opposed every motion |
| Authority | The operative portion of a court order | Treating a dissent or a quoted allegation as a ruling |
| Target | Specific motion or objection tied to a distinct issue or count | Applying relief on one count to the entire case |
| Disposition | Granted, denied, sustained or overruled as the source permits | Inferring a result from a request |
| Change | Reviewed withdrawal, supersession or vacatur of a named relation | Erasing unrelated parties or targets |
| Evidence | Exact clause, source ID, version and offset | Treating a broad excerpt containing all keywords as proof |
| Time | Effective date and date the system learned the fact | Applying a later reversal to an earlier knowledge snapshot |

The search fixture uses respondent for the party opposing a motion. Store that value in a motion-role field when adapting it. The proof fixture independently uses respondent as a proceeding role. Scope the two meanings separately.

## Practice examples for reviewers

| Context | Ask for | Exclude or check |
|---|---|---|
| Trucking defense | Order compelling electronic logs | Motion requesting production or an unrelated driver |
| Premises liability | Order preserving camera footage | Separate order extending a deadline |
| Coverage litigation | Bifurcation of the bad-faith claim | A ruling deciding liability in the underlying tort |
| Medical malpractice | Order striking a standard-of-care affidavit | Exclusion of a different expert |
| Employment | Order compelling personnel records | A request or unserved draft |
| Property subrogation | Grant on renewed fire-origin motion | Earlier denial and wrong party |

Open [all 20 synthetic families](panel.js) and [their results](summary.json). They are search scenarios. An actual mapping would need the source owner to supply definitions, effective dates, examples, exclusions and access rules. Track unmapped values and approval decisions. Keep old reports reproducible through a versioned crosswalk. [Worked migration](../../docs/legal-taxonomy-km-review-2026-12-01/kit/reference/fictional-firm-crosswalk.json)
