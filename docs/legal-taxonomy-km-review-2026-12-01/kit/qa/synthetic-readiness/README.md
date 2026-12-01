# What public records and synthetic matters can establish

Local development evidence, December 1, 2026. Three questions can be tested before FMG shares any codes. Can two reviewers apply the same definitions? Can search distinguish a useful decision from a similar-looking one? Can a versioned crosswalk preserve a firm's history? Actual FMG code meanings, usage, reporting totals and user benefit require firm-side confirmation.

| Test | Result | How to interpret it |
| --- | --- | --- |
| Two independent model readers coded six short paraphrases from earlier public decisions | 36/36 field judgments agreed. Twelve of the 36 were shared unknowns concerning insurer retention or an indemnity decision. Three fictional contrasts exercised express support, contradiction and silence on those two fields. Both readers matched the six prewritten expectations. | Reading agreement on selected text can coexist with omissions from the text. The QA field choices are local. [Guide](coding-guide.json) · [Counts, disagreement check and input hashes](coding-results.json) |
| Historical source replay | Two freshly downloaded federal PDFs matched both archived hashes and passed ten page checks. Three Florida regulator PDF checks and eight checks on four archived government datasets also passed. | Florida's report supports aggregate claim counts and cost categories. Individual litigation outcomes require document-level evidence. [Court replay](replay-historical-court.json) · [Regulator replay](replay-historical-claims.json) · [Government data replay](replay-historical-sector-tests.json) |
| Search across the full text of the two federal decisions | The existing keyword ranker put the right document first on both answerable questions. On each of two deliberately unanswerable questions it also ranked a topical, unusable document first. | Returning a source as a lead and certifying that it answers the question are different operations. A retailer's summary judgment cannot satisfy a request for a jury verdict. An order referring the amount of reimbursement for later determination cannot supply a dollar award. These are two chosen documents and four prewritten tasks. [Questions](federal-questions.json) · [Ranks and hashes](public-search-results.json) |
| Separate coverage comparison | The same pattern appeared on two answerable and two unanswerable questions using independently prepared case paraphrases. | A full-text fetch of the mixed federal and state pair received HTTP 403. Only the federal pair above was scored on full text. [Official links, pinpoints and prewritten judgments](public-coverage-review.json) |
| Versioned custom-code migration | The fictional dictionaries contain 21 distinct code strings across two versions. Of 26 assignments, 12 mapped, seven mapped partially and seven required review. Independent review caught two unsupported proposals. All original assignments and per-version code counts remained recoverable, and restoring the prior mapping reproduced the earlier projection. | The test intentionally retains the source codes. Several source codes can lead to the same target, making recovery from target labels alone ambiguous. The rehearsal targets the local vocabulary. [Initial receipt](migration-before-review-20261201.json) · [Corrected receipt](migration-results.json) · [Executable rehearsal](migration_rehearsal.py.txt) |

## From a custom code to SALI

The separate [SALI interoperability probe](migration-sali-results.json) passed nine source assignments through the local crosswalk and checked two official concepts against the pinned LMSS v2.0.0 bytes. The demonstration proposed transcript comparisons for two historical code/version pairs and a conditional deposition-event comparison for one other. It withheld six, including the reused examination code and incomplete or broader mappings. Neither a paid deposition billing line nor a vocabulary match establishes that particular testimony occurred. [Runnable SALI probe](migration_sali_probe.py.txt)

## A real opinion changed the test

In *Lakhman v. Federal Express*, a plaintiff sought summary judgment following a truck collision. The trial court granted the liability branch but denied the comparative-fault branch. The appellate court affirmed the latter ruling. The earlier project paraphrase accurately described the appeal but omitted the trial-level grant. A reviewer working from that paragraph alone could miss an important distinction even with perfect inter-reviewer agreement. The opinion supports separate entries for the motion, issue, decision level and party benefiting from each ruling. It supplies no defense jury verdict. [Official decision, 2025 NY Slip Op 03712](https://www.nycourts.gov/REPORTER/3dseries/2025/2025_03712.htm)

We built a fictional counterpart and ran 13 requests against each of two versions through the existing structured proof engine. Changing only the comparative-fault ruling changed only the two corresponding answers. The engine withheld unsupported assertions about an overall winner, a jury defense verdict and insurer funding. This exercises reviewed assertions supplied to the engine. Automatic extraction from an unannotated court order and the quality of a firm's natural-language searches need their own tests. [Probe](split_ruling_probe.py.txt) · [26 expected and observed results](split-ruling-results.json)

## What to do with the evidence

* Use official opinions for the procedural history, claims and rulings they actually document. Keep pinpoints and separately record the trial order, appeal and issues reached. Use regulator tables to check data definitions and units such as paid indemnity versus defense expenses.
* Pair each material public example with a fictional near miss that changes one fact. Check positive, opposite and genuinely unknown outcomes. Keep new cases from the same dispute together when splitting development and evaluation data.
* Judge new natural-language searches across untouched case families. Sample wins, losses, mixed dispositions, procedural decisions and absent evidence across high-priority practices. Keep official-source relevance separate from evidence that a particular firm handled the matter. Published opinions underrepresent settlements, advisory work and private arbitration.
* FMG can evaluate a small sample of its own codes internally using definitions, version dates, intended reports and nonconfidential examples. Client files are unnecessary for the initial crosswalk. Practice approval, report reconciliation and live permission tests remain separate decisions.

## Replay

From the package root, run the following commands. The public search probe fetches two hash-pinned federal PDFs and keeps their text in memory. The historical court replay also needs public HTTPS access.

```text
python -B qa/synthetic-readiness/score_coding.py
python -B qa/synthetic-readiness/migration_rehearsal.py
python -B qa/synthetic-readiness/migration_sali_probe.py
python -B qa/synthetic-readiness/split_ruling_probe.py
python -B qa/synthetic-readiness/public_search_probe.py
python -B qa/synthetic-readiness/replay_historical_public.py court
python -B qa/synthetic-readiness/replay_historical_public.py claims
python -B qa/synthetic-readiness/replay_historical_public.py sector-tests
```
