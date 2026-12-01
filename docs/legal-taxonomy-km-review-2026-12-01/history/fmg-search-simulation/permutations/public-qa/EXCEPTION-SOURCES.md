# Exception source cards

Read the original source alongside the saved test. A matching fingerprint identifies the recorded bytes. The approval and provenance fields describe who interpreted them.

<a id="lf-ex-001"></a>
## LF-EX-001 — Docket insurance label and actual representation

**Observed on**  
2026-11-25

**Kind**  
source misinterpretation

**Question**  
Find matters where insurer-retained counsel defended a premises claim.

**Observed**  
GovInfo labels the nature of suit Insurance. Document 22 describes the premises-liability claim on PDF page 6 and the disposition on page 13.

**Required**  
Use docket subject as an administrative observation. Require separate client and engagement evidence for representation.

**Affected searches**  
Any search claiming experience from a docket subject or carrier mention.

**Disposition**  
Unsupported role withheld

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Practice reviewer and KM mapper

**Reopen when**  
Recheck on source recoding or change to role mapping.

**How to reproduce**  
Open the GovInfo details and document 22 separately. Compare the PDF hash with court/manifest.json, then inspect PDF pp.6 and 13. Check which source, if any, actually names a retaining client.

**What remains unknown**  
Retaining party and involvement of a particular law firm remain unknown. No local copy of the opinion or the metadata HTML is archived. Reacquire the opinion and compare its recorded byte digest before relying on the same edition.

**Evidence provenance**  
Distinct public sources supply different facts: the government metadata supplies the category and the judicial opinion supplies the premises claim and disposition. The local manifest is an extraction receipt.

**Access**  
Public judicial record; local receipts retain selected metadata and hashes.

**External sources**

- [U.S. District Court for the Southern District of Texas via GovInfo](https://www.govinfo.gov/content/pkg/USCOURTS-txsd-4_22-cv-02458/pdf/USCOURTS-txsd-4_22-cv-02458-0.pdf) · 2023-07-05, docket 4:22-cv-02458, document 22. PDF pages 6 and 13; package metadata has a different evidentiary role. Accessed 2026-11-25. PDF read in memory; hash retained in manifest.
  Source SHA-256 `a66c90ee368168ec79961d64b49a8fa51175bab97f11d857a04e0fe4df5feb17`.
- [U.S. Government Publishing Office, GovInfo case details](https://www.govinfo.gov/app/details/USCOURTS-txsd-4_22-cv-02458/USCOURTS-txsd-4_22-cv-02458-0) · No. 4:22-cv-02458, S.D. Tex., July 5, 2023, doc. 22. Nature of Suit metadata field, reported as Insurance. The opinion itself supplies the claim and disposition. Accessed 2026-11-25. Page URL and observed category are recorded in court-sources.json. HTML bytes were not retained.

**Local QA and supporting artifacts**

- [court-sources.json](court-sources.json) · opinion_examples[0], case 4:22-cv-02458; compare metadata_url vs opinion URL. SHA-256 `3b8849ffa86c5c4475b03a12d686b9d388fdebc103890e700e5eda07355eea2b`.
- [manifest.json](court/manifest.json) · checks premises_claim p.6 and dismissed_with_prejudice p.13; negative_control. SHA-256 `eb4ce82ea687df06d3a22978fb06ec8bfb137770701e27ef354a94aa5ca13432`.
- [source-trace-check.md](../../experience-search/review/source-trace-check.md) · Independent provenance check on this specific exception; consult the matching LF-EX heading. SHA-256 `ff7856d1a17fe5f381130b722ca4071733d75fef165bb65ab12d517a146beb2b`.

<a id="lf-ex-002"></a>
## LF-EX-002 — Pleading from another proceeding

**Observed on**  
2026-11-25

**Kind**  
evidence join

**Question**  
Did this firm defend this client's particular count?

**Observed**  
Original role search returned actual-broker relying on other-pleading.

**Required**  
Bind party, firm, engagement, proceeding and allegation to supporting documents. Keep a properly scoped opposing-authored pleading eligible.

**Affected searches**  
Role, side and assertion evidence in every practice and all consumers of the verified entry point.

**Disposition**  
Fixed in opt-in verified candidate

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Search engineer and evidence reviewer

**Reopen when**  
Rerun when scope fields, accepted evidence kinds or caller entry points change.

**How to reproduce**  
Use the in-memory other-pleading example from BEFORE-REPRO.txt. Compare it with verified F08 (opposing author) in the first candidate review; preserve both outputs.

**What remains unknown**  
Fabricated reviewer attestations can still produce a false result. Legacy mode is compatible and unverified.

**Evidence provenance**  
First-run local reproducer plus independently designed structured synthetic proof and adverse controls. No authentic counsel engagement is supplied.

**Access**  
Synthetic local testing material. No client files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [BEFORE-REPRO.txt](fix-candidate/BEFORE-REPRO.txt) · observed actual-broker -> other-pleading. SHA-256 `0d82cbd2ef4e132956c6b0e102bbade7631befbd21b66a444d567142922a7e86`.
- [REPORT.md](fix-review/REPORT.md) · F08 opposing-author control; F09/F11 attestation limitation. SHA-256 `9b09e96cbc259db465f64bc4367be685ecbb4310e38525caf48534e36050ee8b`.
- [REVIEW-CANDIDATE.md](fix-candidate/REVIEW-CANDIDATE.md) · verified_search contract and FINAL-SUITE/FINAL-STRICT history. SHA-256 `ed9edb77a7a26a0db9dcc0fd0402a599fe5fc66082c2849215d5eaf3c6d8ed9e`.
- [F08.json](fix-review/F08.json) · F08 legitimate opposing-authored evidence control, compare with F08 report. SHA-256 `bea73276d8444d7d16fe66428ffe5ba82250dbcdb28d68955d9bb66809386d32`.

<a id="lf-ex-003"></a>
## LF-EX-003 — Process item mistaken for a document

**Observed on**  
2026-11-25

**Kind**  
facet defect

**Question**  
Does an OSHA inspection or administrative hearing prove a filing or an outcome?

**Observed**  
The input puts inspection and administrative hearing in a documents list.

**Required**  
Keep the original label, distinguish document/activity/mixed, and specify evidence required for each stronger assertion.

**Affected searches**  
All 22 noncourt families, exported fields and ordinal decoder.

**Disposition**  
Local generator fixed across all 53 family–item pairs

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Taxonomy steward

**Reopen when**  
When any source family item changes or new output consumer is added.

**How to reproduce**  
From task-2 run python -B -m unittest discover -s fmg-search-simulation/permutations/engine -q and inspect the F03/F05 family entries.

**What remains unknown**  
Classification of an item does not prove the item exists for any particular matter.

**Evidence provenance**  
Source is the locally curated family inventory. The interpretation map and before/after run document a field semantics change in the generator.

**Access**  
Synthetic local testing material. No client files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [practice-noncourt.json](../../courts/practice-noncourt.json) · family F03, documents: inspection and administrative hearing. SHA-256 `0e2f934107416fdce6585ef89708e8f0f12c4b5912160c238c32ad908c3bdea0`.
- item-interpretations.json (external input omitted; original reference: `../engine/item-interpretations.json`) · items with family_id F03 and F05. SHA-256 `e18c605ae562ac8ddb2341c966a76e1efa5c3dd07854561d13aaa9a2bd9af833`.
- ITEM-INTERPRETATION-RECEIPT.md (external input omitted; original reference: `../engine/ITEM-INTERPRETATION-RECEIPT.md`) · before/after and fail-closed new-item check. SHA-256 `bdf7675609a2362b39293716abeeb235a019e231f08034def5a2fb3c4d5b5bb4`.

<a id="lf-ex-004"></a>
## LF-EX-004 — Duplicate geographic ID inflates the count

**Observed on**  
2026-11-25

**Kind**  
identifier integrity

**Question**  
How many unique places match a filtered practice question?

**Observed**  
Two incompatible locations used ID X and inflated the first filtered count.

**Required**  
Reject duplicate IDs before returning any candidates. Keep genuine same-name places with distinct IDs.

**Affected searches**  
Location catalog, count, export and all search-space analyses.

**Disposition**  
Input-loader correction independently replayed

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Registry maintainer

**Reopen when**  
Any change of input adapter, snapshot or identifier namespace.

**How to reproduce**  
Use the two X rows in duplicate_control.csv as the location input and compare the original and fixed count in independent/report.md. Rerun the engine suite specified under LF-EX-003.

**What remains unknown**  
A unique ID does not verify a source's legal authority.

**Evidence provenance**  
Independent reviewer supplied the duplicate input. The first output, corrected output and loader tests are local QA.

**Access**  
Synthetic local testing material. No client files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- duplicate_control.csv (external input omitted; original reference: `../independent/duplicate_control.csv`) · two rows with location_id X. SHA-256 `bde424ad6c977105fbcecb64cdeb46538682368daa1ee137c90b51a8b68f8990`.
- report.md (external input omitted; original reference: `../independent/report.md`) · duplicate-ID original result and rerun. SHA-256 `16aee10ec3ec51e42c5498f34678d6bcd93aacd23919c447c675f4b522ec4e0c`.
- test_generate.py (external input omitted; original reference: `../engine/test_generate.py`) · duplicate/cycle, missing parent and relationship tests. SHA-256 `9fd46b87c8b21293fb2059ccd6c8b5170807867eb47f32d5051d6b94aa579436`.

<a id="lf-ex-005"></a>
## LF-EX-005 — Municipality crosses county boundaries

**Observed on**  
2026-11-25

**Kind**  
geography relationship

**Question**  
In which Florida county did a Fanning Springs incident occur?

**Observed**  
Census places Fanning Springs city in both Gilchrist and Levy counties.

**Required**  
Record both geographic intersections; the city name alone leaves incident county, hearing place and venue unresolved.

**Affected searches**  
County filters, local authority candidates and incident vs hearing vs office fields.

**Disposition**  
Explicit same-vintage relationships retained

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Geography source steward

**Reopen when**  
When a Census release, dissolution, annexation or administrative boundary changes.

**How to reproduce**  
Use the saved upstream 2020 table and derived place_county.csv.gz. Compare the two Florida Fanning Springs parent IDs and the single-county control in place-county-check.md.

**What remains unknown**  
2020 boundaries are historical. A rule, court or venue assertion needs separate current authority.

**Evidence provenance**  
Primary source is the Census Bureau place-by-county table. Compare the derived geography against the raw table of the same vintage.

**Access**  
Public Census geography and synthetic search examples.

**External sources**

- [U.S. Census Bureau](https://www2.census.gov/geo/docs/reference/codes2020/national_place_by_county2020.txt) · 2020 Census ANSI, national place-by-county table. Florida place code 21850, Gilchrist 041 and Levy 075. Accessed 2026-11-25. Locally compressed copy of the original text. geography/manifest.json records the digest for the uncompressed download.

**Local QA and supporting artifacts**

- place_county.csv.gz (external input omitted; original reference: `../geography/place_county.csv.gz`) · place census2020:place:1221850, counties census2020:county:12041 and :12075. SHA-256 `795e653ac66a570bf974d4620b53f616f15d611973083f9b4c128130c38d7409`.
- place-county-check.md (external input omitted; original reference: `../independent/place-county-check.md`) · Fanning Springs ranks 23780 and 24815; Alachua control. SHA-256 `795b115c9d5cdee3218202eb81e8356c1bec84a1629a011d08d4354365ad0ac2`.
- national_place_by_county2020.txt.gz (external input omitted; original reference: `../geography/sources/national_place_by_county2020.txt.gz`) · 2020 Census place-by-county source; filter Florida Fanning Springs and retain both counties. SHA below identifies locally compressed bytes. SHA-256 `3bd7cad27926c33cf13bb008e51cbea5be2d63bfc556f818c39773a1821c704d`.
- manifest.json (external input omitted; original reference: `../geography/manifest.json`) · Source entry for national_place_by_county2020.txt; original uncompressed download URL and SHA-256. SHA-256 `b1130034604881741c9b723d21c5591a95a1885e7646b7525797f049da86bb17`.

<a id="lf-ex-006"></a>
## LF-EX-006 — Aggregate defense expense misread as a case label

**Observed on**  
2026-11-25

**Kind**  
denominator and unit

**Question**  
Does a closed claim establish a lawsuit or panel-counsel assignment?

**Observed**  
OIR reports 3,651 closed claims and separate indemnity and defense-counsel expense totals for the reporting cohort.

**Required**  
Preserve period, population, units and missingness. Withhold individual case and counsel labels.

**Affected searches**  
Aggregate regulator, enforcement and safety datasets used as test sources.

**Disposition**  
Unsupported case-level inference withheld

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Research data steward

**Reopen when**  
When report year, definition of closed claim or reporting requirements change.

**How to reproduce**  
From the claims directory run python -B -m unittest verify.EvidenceTests -v. Read the original PDF at pp.9 and 86, including the missingness note.

**What remains unknown**  
The data cannot identify a counsel engagement or establish that every reported claim reached litigation. On PDF p.86 the narrative refers to settled claims while the table says closed. Economic and noneconomic loss fields are incomplete.

**Evidence provenance**  
The regulator PDF is the original retained source. The extraction and independent page inspection are separate QA artifacts.

**Access**  
Public aggregate only. No identification or linkage of claimants.

**External sources**

- [Florida Office of Insurance Regulation](https://floir.com/docs-sf/default-source/property-and-casualty/medical-malpractice-closed-claim-database-and-rate-filing-annual-report/october-1-2024-medical-malpractice-report-%281%29.pdf?sfvrsn=949e7af6_3) · Medical malpractice report dated 2024-10-01, claims closed in 2023. PDF pp. 9 and 86; defense-counsel LAE and incomplete loss fields. Accessed 2026-11-25. Public regulator PDF stored locally; redistribution rights not separately established.
  Source SHA-256 `6a41b32bfb7f8c24b7fb0c448bb06c8a0555f3d5b99df7aa2e5d54fef203612f`.
  Retained snapshot (external input omitted; original reference: `claims/fl-oir-2024-report.pdf`).

**Local QA and supporting artifacts**

- fl-oir-2024-report.pdf (external input omitted; original reference: `claims/fl-oir-2024-report.pdf`) · PDF pages 9 and 86; 2023 closed claims and financial fields. SHA-256 `6a41b32bfb7f8c24b7fb0c448bb06c8a0555f3d5b99df7aa2e5d54fef203612f`.
- [verify.py](claims/verify.py.txt) · extract(); verify count on p9, financial fields and missingness on p86. SHA-256 `96dc7074ee098f38751eab1b73d422ede827eb13530c65fad97bae3a7e911e8f`.
- [RECEIPT.md](claims/RECEIPT.md) · SHA-256 and original download and test outcomes. SHA-256 `eb96ad2d0326c32377a6587d40c9a346d1f2b47881141724da30f3c55b74a0d5`.
- [source-trace-check.md](../../experience-search/review/source-trace-check.md) · Independent provenance check on this specific exception; consult the matching LF-EX heading. SHA-256 `ff7856d1a17fe5f381130b722ca4071733d75fef165bb65ab12d517a146beb2b`.

<a id="lf-ex-007"></a>
## LF-EX-007 — Signed agreement and settlement conflated in gold key

**Observed on**  
2026-11-25

**Kind**  
evaluation ambiguity

**Question**  
Which matters have explicit evidence of a signed settlement agreement?

**Observed**  
The first locked Q20 included G06 without explicit signature evidence. G11 mentions a signed agreement after mediation without naming its legal effect.

**Required**  
Preserve first key and score. Distinguish signature, instrument type, settlement and final disposition.

**Affected searches**  
Document event classification, training labels, settlement/disposition searches.

**Disposition**  
Original key preserved; interpretation qualified

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Independent test adjudicator

**Reopen when**  
When signature, settlement or disposition rules or the source fixture change.

**How to reproduce**  
Compare G06, G11 and G01 against the signature condition in the original Q20 key and independent report. Score the first key separately from any revised interpretation.

**What remains unknown**  
G11 remains conditional on a contextual interpretation. Fresh records are necessary for an independent retest.

**Evidence provenance**  
Origin is a held-out synthetic challenge and locked model-authored key. The later reviewer qualification is retained separately from the original.

**Access**  
Synthetic local testing material. No client files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- challenge.md (external input omitted; original reference: `../independent/challenge.md`) · records G01, G06 and G11; query Q20. SHA-256 `7fe2087e2d4a085783636deb0690b38f4ea10bfdfe3211500b409cf059f43397`.
- key.md (external input omitted; original reference: `../independent/key.md`) · original locked Q20. SHA-256 `06ca0333a9c5c14338f8e96cbfbb806b07ccfde29952cdb878d5596bc9a187e3`.
- report.md (external input omitted; original reference: `../independent/report.md`) · first locked result, signature issue and qualification for G11. SHA-256 `16aee10ec3ec51e42c5498f34678d6bcd93aacd23919c447c675f4b522ec4e0c`.

<a id="lf-ex-008"></a>
## LF-EX-008 — SALI court name mistaken for a county identifier

**Observed on**  
2026-11-25

**Kind**  
crosswalk type mismatch

**Question**  
Is the Florida circuit court named for Broward County itself the county geography?

**Observed**  
A shared name connects a court label to a geography in ordinary text and can look like exact equivalence.

**Required**  
Preserve the court IRI, geographic identifier and versioned relationship separately. Inspect asserted parent and sense.

**Affected searches**  
Court, contact address, agency, location and venue fields.

**Disposition**  
Candidate mapping review; exact equivalence withheld

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Ontology steward

**Reopen when**  
When SALI, Census or official local court structure changes.

**How to reproduce**  
From task-2 run python -B fmg-search-simulation/permutations/sali/extract.py "Florida Circuit Court - Broward" "Contact County". Compare the named IRI and its asserted parent in the pinned OWL.

**What remains unknown**  
The screened strings are not a current directory or an attorney-approved equivalence.

**Evidence provenance**  
SALI OWL v2.0.0 is the external vocabulary source. The project role examples and crosswalk are candidate interpretations.

**Access**  
Published standard. External redistribution requires checking the applicable distribution license.

**External sources**

- [SALI Alliance](https://github.com/sali-legal/LMSS/releases/tag/v2.0.0) · LMSS v2.0.0 release OWL. rdfs:subClassOf on the named Florida court IRI. Accessed 2026-11-25. Local pinned release. License differences among distributions remain documented.
  Source SHA-256 `6bf82a7b85f0ff6863e86e912fff54918303381413cb330217a46742e76d9a04`.
  Retained snapshot (external input omitted; original reference: `../../../sali-v2.0.0-LMSS.owl`).

**Local QA and supporting artifacts**

- [ROLE-EXAMPLES.md](../sali/ROLE-EXAMPLES.md) · example 1; court RDUw6Gmues6LVh20PiP901W and asserted parent R3Q1HDu5jO8nvhdbr2Uj0c. SHA-256 `1e0a1bcde5b49a1424e27371b34662807c3edf6ac3f6d757ef0da5656402bbab`.
- [crosswalk.json](../sali/crosswalk.json) · source_concept Broward County court; compare county in a contact address. SHA-256 `36a74f7ec9f22b680af2d935e9b99da23c07545f1aff8dc41616d6361bd1efc8`.
- sali-v2.0.0-LMSS.owl (external input omitted; original reference: `../../../sali-v2.0.0-LMSS.owl`) · named class http://lmss.sali.org/RDUw6Gmues6LVh20PiP901W. SHA-256 `6bf82a7b85f0ff6863e86e912fff54918303381413cb330217a46742e76d9a04`.

<a id="lf-ex-009"></a>
## LF-EX-009 — Aggregate statistics are too coarse for a source-fit question

**Observed on**  
2026-11-25

**Kind**  
research source selection

**Question**  
Find merits-stage amicus briefing before the Supreme Court following a circuit split.

**Observed**  
Court workload tables indicate volume; they cannot identify filed briefs for a particular case.

**Required**  
Check a docket and brief cover for filings and signers, then consult independent authority for the split.

**Affected searches**  
Any search requesting counsel, filing, role or stage from aggregates.

**Disposition**  
Alternate primary source opened; partial source fit

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Public-source research reviewer

**Reopen when**  
On adding a stronger source or a new version of the scenario.

**How to reproduce**  
Open question qef5af30 and compare the original source-fit observation with Supreme Court docket 22-451 and the dated amicus entries. Test the circuit-split condition separately.

**What remains unknown**  
Circuit split and FMG engagement remain unproven by these docket entries.

**Evidence provenance**  
The original synthetic question and first source-fit review are distinct from the alternate public court docket. The second review documents which part of the question remained unresolved.

**Access**  
Public judicial docket; research observations only.

**External sources**

- [Supreme Court of the United States](https://www.supremecourt.gov/docket/docketfiles/html/public/22-451.html) · Docket 22-451, 2023 merits stage. 2023-05-01 grant; July/September 2023 amicus filings. Accessed 2026-11-25. Web-read docket. No immutable copy of docket HTML was captured.

**Local QA and supporting artifacts**

- [second-pass.json](practice-sources/second-pass.json) · rows, query_id qef5af30, docket 22-451. SHA-256 `c822031fa30a7dc0eccaf28cd32bf36a5272e85ab1d1d0fffee7be0b5fd51236`.
- [part-a.json](practice-sources/part-a.json) · Appellate Advocacy, unusual search. SHA-256 `a2fdf5944cadf873f3949c8cac2ebfb27160a7b1af7fbd4e2f9767a7a086afc0`.

<a id="lf-ex-010"></a>
## LF-EX-010 — Time of evidence conflated with time of experience

**Observed on**  
2026-11-25

**Kind**  
temporal defect

**Question**  
What was known about a defense assignment on February 1 before its later termination?

**Observed**  
In the first strict candidate, a later termination or later dispute suppressed an earlier supported match.

**Required**  
Evaluate effective dates and evidence known-by dates independently. Require evidence valid in both dimensions.

**Affected searches**  
All dated roles, claim assertions and proof attestations.

**Disposition**  
Repaired in strict candidate and independently replayed

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Search engineer and evidence reviewer

**Reopen when**  
When status, attestation versioning, or retrospective query behavior changes.

**How to reproduce**  
Compare candidate and patched F06past and F12 results from the independent fix-review. Inspect the two distinct times and the adverse ended-and-known control.

**What remains unknown**  
Historical records that lack versioned attestations must remain unresolved.

**Evidence provenance**  
Independent reviewer produced the scoped synthetic F06/F12 inputs and recorded successive candidate outputs. These probes test temporal behavior only.

**Access**  
Synthetic local testing material. No client files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [CHALLENGE.md](fix-review/CHALLENGE.md) · F06past closed-later and F12 knowledge-bound checks. SHA-256 `d6e2f0b203d4a6299ecce1b8228661f2a739df74421895c02f59ce72589ffaef`.
- [REPORT.md](fix-review/REPORT.md) · temporal false negatives, adverse ended-and-known control and final retest. SHA-256 `9b09e96cbc259db465f64bc4367be685ecbb4310e38525caf48534e36050ee8b`.

<a id="lf-ex-011"></a>
## LF-EX-011 — Concluded engagement lost in active-only search

**Observed on**  
2026-11-25

**Kind**  
query intent

**Question**  
Has the firm ever defended this claim during a particular period, including closed work?

**Observed**  
A present-day active-only lookup omitted past experience that had valid overlapping records earlier.

**Required**  
Use a bounded experience window, a knowledge cutoff and a separately proved completed-state anchor when requested.

**Affected searches**  
Experience vs current caseload, role proofs, entity/date joins.

**Disposition**  
Implemented in local experience candidate; see current comparison

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Search engineer; practice reviewer for real evidence

**Reopen when**  
When window boundaries, end evidence or query interpretation changes.

**How to reproduce**  
From task-2 run python -B -m unittest discover -s fmg-search-simulation/experience-search/review -p test_independent.py -v. Compare the active-at-earlier-date control and completed-as-of-later-date claim in results.md.

**What remains unknown**  
Gap or missing contemporaneous evidence cannot be filled from memory or an office address.

**Evidence provenance**  
Developer and independent reviewer reproduced the limit on structured records. A separate preregistered native sample tests completed work using stated fictional source kinds.

**Access**  
Synthetic local testing material. No client files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [comparison-lock.md](../../experience-search/review/comparison-lock.md) · preregistered historical comparison. SHA-256 `4d994a2e1db9e729528e78d47dd15e9646543db0e4cfe05f1f6010c5b654a12f`.
- [results.md](../../experience-search/review/results.md) · old closed endpoint vs new historical example; earlier old-date result is a control. SHA-256 `0171baffa1ce0ef5ebdbcd2a8e64a0c40e30a5c0176b6a0b61d076a1973afa02`.
- [REVIEW-CANDIDATE.md](fix-candidate/REVIEW-CANDIDATE.md) · prior active-only limitation. SHA-256 `ed9edb77a7a26a0db9dcc0fd0402a599fe5fc66082c2849215d5eaf3c6d8ed9e`.
- [native-input.json](../../experience-search/blind-native/native-input.json) · Native source. Nine fictional engagements, including the claim the client asserted in N02 and concluded work. Inspect claims, dated status and original source descriptions. SHA-256 `a92b9e3fae1e88c1da11d46fe608d7532a8e4b1e588422682d9ceb890e45f762`.
- [native-results.json](../../experience-search/evaluation/native-results.json) · Frozen outputs per query, input and code hashes. Verify reversible decoding of eng-N02, then compare O1 and X1 for direction. Different windows prevent a direct accuracy comparison. SHA-256 `76f330bcb7e55f660447ef2fb74e4a54dff76950d637933ae9364ad02c071ca9`.
- [REPORT.md](../../experience-search/blind-native/REPORT.md) · Independent two-API replay, first-locked key and semantic limits. SHA-256 `9bd46f52cccafd72b52384497a7535a44b6af8a4b3180628909e69e69cbf5dd0`.

<a id="lf-ex-012"></a>
## LF-EX-012 — Counterclaim and original defense collapse to one side

**Observed on**  
2026-11-25

**Kind**  
query intent and representation

**Question**  
Who defended the original allegation when the client also asserted a counterclaim?

**Observed**  
A single proceeding-side condition can suppress a party with both roles or misattribute the client’s own count.

**Required**  
Use the directed count, represented party, proceeding, claimant, respondent, role and evidence IDs for every match.

**Affected searches**  
Original claims, counterclaims, co-clients and opposing counsel roles.

**Disposition**  
Implemented in local experience candidate; see current comparison

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Practice reviewer and search engineer

**Reopen when**  
When admitting new claim kinds or sources of direction.

**How to reproduce**  
From the experience-search candidate run python -B -m unittest optional_depth.test_experience_search -v. Compare the defended original and asserted counterclaim; see independent comparison and native O1/X1 limits.

**What remains unknown**  
Appeals, crossclaims, third-party practice and unreviewed documents need their own policy and evidence.

**Evidence provenance**  
The same-input development comparison and independently locked native cohort serve different purposes. Review the direction of the sourced claim and note the deliberate synthetic misattestation.

**Access**  
Synthetic local testing material. No client files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [comparison-lock.md](../../experience-search/review/comparison-lock.md) · dual-role comparison predictions. SHA-256 `4d994a2e1db9e729528e78d47dd15e9646543db0e4cfe05f1f6010c5b654a12f`.
- [results.md](../../experience-search/review/results.md) · dual-role original, defended counterclaim, asserted-only negative. SHA-256 `0171baffa1ce0ef5ebdbcd2a8e64a0c40e30a5c0176b6a0b61d076a1973afa02`.
- [preregistered.md](../../experience-search/review/preregistered.md) · direction and co-client scope controls. SHA-256 `c967dc3d9933786088868bcfca4534003b160e7fe9b10f382d0a798499327438`.
- [native-input.json](../../experience-search/blind-native/native-input.json) · Native source. Nine fictional engagements, including the claim the client asserted in N02 and concluded work. Inspect claims, dated status and original source descriptions. SHA-256 `a92b9e3fae1e88c1da11d46fe608d7532a8e4b1e588422682d9ceb890e45f762`.
- [native-results.json](../../experience-search/evaluation/native-results.json) · Frozen outputs per query, input and code hashes. Verify reversible decoding of eng-N02, then compare O1 and X1 for direction. Different windows prevent a direct accuracy comparison. SHA-256 `76f330bcb7e55f660447ef2fb74e4a54dff76950d637933ae9364ad02c071ca9`.
- [REPORT.md](../../experience-search/blind-native/REPORT.md) · Independent two-API replay, first-locked key and semantic limits. SHA-256 `9bd46f52cccafd72b52384497a7535a44b6af8a4b3180628909e69e69cbf5dd0`.

<a id="lf-ex-013"></a>
## LF-EX-013 — Generic engagement record cannot be promoted to verified evidence

**Observed on**  
2026-11-25

**Kind**  
input coverage

**Question**  
Can both strict engines answer the sealed generic challenge as supplied?

**Observed**  
The generic input has engagement-record and lacks typed source/authentication information required by the native schema.

**Required**  
Report unavailable and distinguish fixture-only diagnostic methods. Use literal supported source types in a separate native benchmark.

**Affected searches**  
Ingest adapters, exchange formats, model extraction, comparisons between systems.

**Disposition**  
Documented compatibility boundary

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Adapter maintainer and evidence reviewer

**Reopen when**  
When a new reviewed source type is proposed or an original record becomes available.

**How to reproduce**  
From task-2 run python -B fmg-search-simulation/experience-search/review/replay_source_boundaries.py. Inspect unaltered_neutral and native_example_with_L01_kind_only separately.

**What remains unknown**  
A generic record could contain good evidence; its label alone cannot prove it is an engagement letter or confirmation. The neutral input has a different top-level schema. A typed source is a reviewed representation of evidence, not authentication of a real document.

**Evidence provenance**  
The neutral input originates with the blind reviewer. The earlier capability receipt varies a separate development example. The final replay tests the untouched neutral packet and the transfer of L01.kind alone into the frozen native example. Only the single-field control isolates the type rejection.

**Access**  
Synthetic local testing material. No client files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [input.json](../../experience-search/blind/input.json) · records[0].evidence entry L01 kind engagement-record. SHA-256 `2bca7a11bd3d1c4d3803f527518c6abcf0b52a71953f733afe3108a5df764821`.
- [SPEC.md](../../experience-search/blind/SPEC.md) · closed-world fixture meaning; independently declared facts. SHA-256 `0f9a99cb828582e75f9374a7baa7b69e03dbf2b05f6a986d6d1535404e47cda8`.
- [capability-receipt.json](../../experience-search/evaluation/capability-receipt.json) · example unchanged vs same example with generic source kind. SHA-256 `8aef2d5a55c1ffbda9b986f2a587136dcffcfb1077c9bd9603b7e036c0190361`.
- [replay_source_boundaries.py](../../experience-search/review/replay_source_boundaries.py.txt) · Public CLI replay; unmodified inputs, isolated evidence-kind mutation, and future-only window. SHA-256 `dd48978dff8ff0bc1b036f43631768d90d6648dd6005561af933d021c67974da`.
- [source-boundary-results.json](../../experience-search/review/source-boundary-results.json) · Final snapshot input/code hashes, exit status and exact output for each of the four paired/control invocations. SHA-256 `01966df20459db0a1f662a8aa9ade69b52dbeed7f611dd3b76d29286460d7106`.
- [source-trace-check.md](../../experience-search/review/source-trace-check.md) · Independent provenance check on this specific exception; consult the matching LF-EX heading. SHA-256 `ff7856d1a17fe5f381130b722ca4071733d75fef165bb65ab12d517a146beb2b`.

<a id="lf-ex-014"></a>
## LF-EX-014 — Projected future work returned as historical experience

**Observed on**  
2026-11-25

**Kind**  
temporal defect

**Question**  
Can a lookup known by February 2026 return a 2030 experience date?

**Observed**  
The intermediate candidate returned claim-1 with witness_date 2030-06-01 using actual-letter and actual-pleading known by 2026-02-01.

**Required**  
Never claim experience after the search's knowledge horizon. Keep supported dates in a straddling window and test future-only windows.

**Affected searches**  
Prior experience and active/completed status time filters.

**Disposition**  
Fixed in the frozen local candidate; public CLI replay passes.

**Review status**  
No legal or canonical promotion recorded.

**Proposed reviewer**  
Search engineer

**Reopen when**  
When witness generation, status anchors or cutoff comparisons change.

**How to reproduce**  
From task-2 run python -B fmg-search-simulation/experience-search/review/replay_source_boundaries.py. Inspect window_after_known_by and compare with the original selected transcription. Rerun the straddling-window control in the candidate regression suite.

**What remains unknown**  
The first failure receipt is a selected transcription from a running development copy without an immutable code digest. Its input path is relative to experience-search. Only the final revision can be replayed byte for byte from retained code and synthetic inputs.

**Evidence provenance**  
Parent QA observed and transcribed the intermediate failure. An independent source reviewer identified the missing intermediate hash. The final CLI replay uses frozen input and code hashes.

**Access**  
Synthetic local testing material. No client files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [future-window-first-run.json](../../experience-search/review/future-window-first-run.json) · exact example mutation, expected/observed result, source IDs and limit. SHA-256 `5b9c2d13970a460780524848f3dc8ff15256fd133417cf52e47e975f2e9ff2e2`.
- [replay_source_boundaries.py](../../experience-search/review/replay_source_boundaries.py.txt) · Public CLI replay; unmodified inputs, isolated evidence-kind mutation, and future-only window. SHA-256 `dd48978dff8ff0bc1b036f43631768d90d6648dd6005561af933d021c67974da`.
- [source-boundary-results.json](../../experience-search/review/source-boundary-results.json) · Final snapshot input/code hashes, exit status and exact output for each of the four paired/control invocations. SHA-256 `01966df20459db0a1f662a8aa9ade69b52dbeed7f611dd3b76d29286460d7106`.
- [source-trace-check.md](../../experience-search/review/source-trace-check.md) · Independent provenance check on this specific exception; consult the matching LF-EX heading. SHA-256 `ff7856d1a17fe5f381130b722ca4071733d75fef165bb65ab12d517a146beb2b`.
- [experience.example.json](../../experience-search/candidate/optional_depth/experience.example.json) · Final version of the input file; mutate only the example query as recorded in replay_source_boundaries.py. SHA-256 `97e2f44b3fb72fc5d8ca93395879d3200fedb8c3f2ddb3df23d18ee2d1f3b15a`.
- [EXPERIENCE-TESTS.txt](../../experience-search/candidate/EXPERIENCE-TESTS.txt) · Future-only and straddling-window regression tests, plus independently anchored status. SHA-256 `50f7e3fa4588ac4b5e0e8893bcbfc444fb53174e24d426a791ef68bb13178a1f`.
- [CANDIDATE-SHA256.txt](../../experience-search/candidate/CANDIDATE-SHA256.txt) · Final implementation and schema identified by digest. SHA-256 `3ec162f85c2901386a7f6812c913ceec338ff4f2a6e10d5b002531f1378b5ff7`.

<a id="lf-ex-015"></a>
## LF-EX-015 — Appellee label cannot establish trial defense

**Observed on**  
2026-11-25

**Kind**  
unsupported role

**Question**  
Find appellate experience defending the underlying allegation.

**Observed**  
R8-appeal returned no verified defense match when the supplied role was appellee.

**Required**  
Keep appellate posture separate from the claim, the stage and the client represented at that stage.

**Affected searches**  
Any cross-stage experience query that carries an underlying claim or represented side into an appeal.

**Disposition**  
Open practice-policy question; default abstention retained.

**Review status**  
Proposed for review. No attorney or firm policy decision recorded.

**Proposed reviewer**  
Appellate practice and KM reviewers

**Reopen when**  
Recheck when a reviewed trial-to-appeal relationship is added. Include party substitutions and cross-appeals.

**How to reproduce**  
From fmg-search-simulation/claude-replay/slice run python -B ../review/scripts/run_fresh.py . and compare the named record to the preserved first-run output.

**What remains unknown**  
A party can change counsel or posture between stages. Evidence linking the proceedings and representation remains necessary.

**Evidence provenance**  
Original input, expectations and first output come from the user-supplied Claude depth.3 review. Codex separately ran the supplied fixtures against the copied revision. These are synthetic judgments.

**Access**  
Synthetic QA source; no client or case files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [expected-before-run.json](../../../km-depth3-review-claude/fixtures/expected-before-run.json) · First-locked role expectations and scenario; find R8 or its fixture prefix. SHA-256 `6c962fb163768239c6ccbcb5a7137d05e6bb2fe8ff9d87c05196b1139ca79198`.
- [fresh-role-packets.json](../../../km-depth3-review-claude/fixtures/fresh-role-packets.json) · Original synthetic bundles and query values; find R8 or its fixture prefix. SHA-256 `a715f1360f74558455d642951fd1e5e72b6fb386e718426044c69ae5b15f5f60`.
- [fresh-results.json](../../../km-depth3-review-claude/results/fresh-results.json) · First returned results; find R8 or its fixture prefix. SHA-256 `9bafa1ea30eee97ba5e8f70f53666d15f80221dc2269ab939a9cfba0a02c9286`.
- VERDICT.md (external input omitted; original reference: `../../claude-replay/VERDICT.md`) · Independent reproduction and recommended scope; find R8 or its fixture prefix. SHA-256 `a2ed36eaa8885edd523c343a20fd765d88d371f77c558655d6e0d022e362050f`.

<a id="lf-ex-016"></a>
## LF-EX-016 — Owner-operators and dual transportation capacities

**Observed on**  
2026-11-25

**Kind**  
entity type and scope

**Question**  
Can this client have supported motor-carrier and broker roles on the same matter, or act as an individual?

**Observed**  
R10 rejected a person in the organization subtype pathway. R4d accepted two affirmed subtype rows. R3c also showed whole-packet rejection for an invalid payer row.

**Required**  
Separate entity type from capacity on a particular engagement and claim. Preserve valid rows without silently treating another party or payer as the client.

**Affected searches**  
Transportation searches involving sole proprietors, dual-capacity businesses or mixed valid and invalid inputs.

**Disposition**  
Open transport-policy and input-contract decisions.

**Review status**  
Proposed for review. No attorney or firm policy decision recorded.

**Proposed reviewer**  
Transportation practice reviewer and ingestion owner

**Reopen when**  
Recheck when individual client subtype handling, capacity conflict rules or packet rejection changes.

**How to reproduce**  
From fmg-search-simulation/claude-replay/slice run python -B ../review/scripts/run_fresh.py . and compare the named record to the preserved first-run output.

**What remains unknown**  
Neither fixture establishes how an actual client acted, or whether FMG prefers atomic rejection. Review both positive and adverse records before a shared schema change.

**Evidence provenance**  
Original input, expectations and first output come from the user-supplied Claude depth.3 review. Codex separately ran the supplied fixtures against the copied revision. These are synthetic judgments.

**Access**  
Synthetic QA source; no client or case files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [expected-before-run.json](../../../km-depth3-review-claude/fixtures/expected-before-run.json) · First-locked role expectations and scenario; find R10 or its fixture prefix. SHA-256 `6c962fb163768239c6ccbcb5a7137d05e6bb2fe8ff9d87c05196b1139ca79198`.
- [fresh-role-packets.json](../../../km-depth3-review-claude/fixtures/fresh-role-packets.json) · Original synthetic bundles and query values; find R10 or its fixture prefix. SHA-256 `a715f1360f74558455d642951fd1e5e72b6fb386e718426044c69ae5b15f5f60`.
- [fresh-results.json](../../../km-depth3-review-claude/results/fresh-results.json) · First returned results; find R10 or its fixture prefix. SHA-256 `9bafa1ea30eee97ba5e8f70f53666d15f80221dc2269ab939a9cfba0a02c9286`.
- VERDICT.md (external input omitted; original reference: `../../claude-replay/VERDICT.md`) · Independent reproduction and recommended scope; find R10 or its fixture prefix. SHA-256 `a2ed36eaa8885edd523c343a20fd765d88d371f77c558655d6e0d022e362050f`.

<a id="lf-ex-017"></a>
## LF-EX-017 — A broad issue tag cannot supply a narrower allegation

**Observed on**  
2026-11-25

**Kind**  
retrieval contract

**Question**  
Find verified defense against a specific allegation when a related broader issue is all that was tagged.

**Observed**  
R7a returned an empty set on the broader query. Fresh term cases also showed missed narrow results from broad-only tagging and false candidates from wrong tags.

**Required**  
Distinguish an evidence-backed allegation search from ancestor or related-term discovery. Report “possibly relevant” separately where the evidence supports only a broad tag.

**Affected searches**  
Any feature using hierarchy expansion or a projected coarse baseline to estimate search gain.

**Disposition**  
Known coverage limit. KM wording and retrieval policy remain subject to review.

**Review status**  
Proposed for review. No attorney or firm policy decision recorded.

**Proposed reviewer**  
KM vocabulary reviewer and search relevance owner

**Reopen when**  
Recheck when the ancestor-expansion, UI semantics, labeling guidance or comparison baseline changes.

**How to reproduce**  
From fmg-search-simulation/claude-replay/slice run python -B ../review/scripts/run_fresh.py . and compare the named record to the preserved first-run output.

**What remains unknown**  
The supplied tags were explicit inputs. These cases do not measure how a model labels raw text or prove the quality of ancestor projection.

**Evidence provenance**  
Original input, expectations and first output come from the user-supplied Claude depth.3 review. Codex separately ran the supplied fixtures against the copied revision. These are synthetic judgments.

**Access**  
Synthetic QA source; no client or case files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [expected-before-run.json](../../../km-depth3-review-claude/fixtures/expected-before-run.json) · First-locked role expectations and scenario; find R7a or its fixture prefix. SHA-256 `6c962fb163768239c6ccbcb5a7137d05e6bb2fe8ff9d87c05196b1139ca79198`.
- [fresh-role-packets.json](../../../km-depth3-review-claude/fixtures/fresh-role-packets.json) · Original synthetic bundles and query values; find R7a or its fixture prefix. SHA-256 `a715f1360f74558455d642951fd1e5e72b6fb386e718426044c69ae5b15f5f60`.
- [fresh-results.json](../../../km-depth3-review-claude/results/fresh-results.json) · First returned results; find R7a or its fixture prefix. SHA-256 `9bafa1ea30eee97ba5e8f70f53666d15f80221dc2269ab939a9cfba0a02c9286`.
- VERDICT.md (external input omitted; original reference: `../../claude-replay/VERDICT.md`) · Independent reproduction and recommended scope; find R7a or its fixture prefix. SHA-256 `a2ed36eaa8885edd523c343a20fd765d88d371f77c558655d6e0d022e362050f`.
- [fresh-term-cases.json](../../../km-depth3-review-claude/fixtures/fresh-term-cases.json) · Compare r-loader-mislabel with r-dispatch-broad. SHA-256 `5b9b0ec2669d8b2354c8f2be6618ac4fd4e70d4423053590d6d0159c5315c8b1`.

<a id="lf-ex-018"></a>
## LF-EX-018 — Falsely attested claim direction can survive structural proof

**Observed on**  
2026-11-25

**Kind**  
attestation reliability

**Question**  
Did this firm defend the client against the issue in the old O1 query?

**Observed**  
O1 returned eng-N02. The synthetic attestation claimed the allegation was against the client; the original fictional material says the client asserted the counterclaim.

**Required**  
Distinguish the underlying source statement from the structured assertion and its review. Verify claimant and respondent in the cited document before crediting defense experience.

**Affected searches**  
Any role-aware retrieval fed by mistaken human or machine assertions.

**Disposition**  
Open source-authentication risk. Recorded as an adverse result on the old search.

**Review status**  
Proposed for review. No attorney or firm policy decision recorded.

**Proposed reviewer**  
KM evidence reviewer and source-system owner

**Reopen when**  
Retest each proof contract with independently labeled source text and a plausible wrong attestation. Reopen on changes to the ingestion or adjudication workflow.

**How to reproduce**  
Inspect O1 for eng-N02 in the raw old results and compare the underlying N02 source and first-locked KEY. Use the independent replay documented in blind-native/REPORT.md.

**What remains unknown**  
The newer benchmark answered its six own questions correctly. That does not demonstrate that the new code detects a fabricated attestation consistent with all its input rows.

**Evidence provenance**  
Independent reviewer authored and locked synthetic inputs and key. A technical worker produced native results and the reviewer independently ran and decoded both entry points.

**Access**  
Synthetic QA source; no client or case files.

**External sources**

This record originates in the local or supplied QA material linked below.


**Local QA and supporting artifacts**

- [native-input.json](../../experience-search/blind-native/native-input.json) · N02 source material and adverse structured attestation. SHA-256 `a92b9e3fae1e88c1da11d46fe608d7532a8e4b1e588422682d9ceb890e45f762`.
- [KEY.json](../../experience-search/blind-native/KEY.json) · Original O1 expected set, locked before scoring. SHA-256 `73a348dcd7fbd3ccbbcb4cb8da3a1290af190bdb98ceda6aecc70327787d96e3`.
- [native-results.json](../../experience-search/evaluation/native-results.json) · Frozen results from real entry points. SHA-256 `76f330bcb7e55f660447ef2fb74e4a54dff76950d637933ae9364ad02c071ca9`.
- [REPORT.md](../../experience-search/blind-native/REPORT.md) · Reviewer explanation and independent decoding of the disputed hit. SHA-256 `9bd46f52cccafd72b52384497a7535a44b6af8a4b3180628909e69e69cbf5dd0`.

