# Public full-text search experiment

**Full-text result.** Out of 24 decisions, 17 were retrieved. Four complete sets yielded 16 decisions and 24 queries. In that common 16-document pool, whole-document BM25 found a usable decision in the first three for 15/16 answerable questions. Combining document and passage ranks found 16/16. Automatically boosting SALI labels found 15/16. All three returned leads on all eight unanswerable questions. [Rankings and fingerprints](first-run.json) · [Cross-panel judgments](blinded-judgments.json) · [Recount and both run logs](comparison.json)

Take AQ1: a property owner defeated a parking-lot robbery claim because the visitor supplied no evidence of the burden of additional security. Lexical search put *Petrie* first. The only recognized SALI concept was **Appeal**. Boosting it moved the hotel cybersecurity decision *Wyndham* first. The [proposed display](lead_preview.py) retains document-and-passage order and returns the SALI label separately as a suggested filter. It makes no claim that a result supplies the requested ruling. Its equal ranking to that comparator is a design decision.

The panel contains 24 public decisions and 36 lawyer-style questions. Six curators prepared four case families and six questions each. They withheld the cases and keys until the ranking code was frozen at SHA-256 `626c9352d3cefd18677d011e95438cbf9129a6a3d85cf45e6ec3b91f2edac3b7`. This is a model-authored research panel. Treat the rulings as dated.

[Sources and questions without labels](blind-inputs.json) · [Judgments within each four-document panel](panel.json) · [Frozen methods](ranker.py)

The methods take only an untagged document ID, its full text, and the lawyer's query. BM25 uses the existing reference implementation. The second arm combines document BM25 with BM25 over overlapping 200-token passages using reciprocal rank fusion. The third adds a ranked list from unambiguous matches to labels and aliases in the existing 37-concept SALI search lexicon. It gives no credit for a zero-overlap match. All arms return leads with the same result limit for scoring. They do not certify the requested holding.

## Reproduce a run

From the [review edition](../../README.md) run `python -B restore_review.py --restore ../km-replay` into a new directory. Collect the individually identified public documents from the source URLs. Save them in a separate directory as A1.pdf, D1.html, and so on, using the media type in the source record. The runner uses pypdf 6.12.1 for PDFs and the Python standard library for HTML. Run `python -B audit-2026-12-03/raw-search/run.py --documents YOUR_INPUT_DIR --reference ../km-replay/reference --out YOUR_NEW_RESULT.json`. Source files stay outside Git. The compiler checks media availability, records source and extracted-text hashes and retains explicit errors for incomplete panels.

Six different model readers checked all 36 queries against 24 sources without seeing ranks or curator keys. Their qualifying sets agreed with the curators on the within-panel pairs, and they added no cross-panel positives. Three readers screened two unrelated EEOC decisions using the official docket-specific digest on their six questions each (36 pairs). The C1 PDF spells the pseudonym *Shelia D.* and the EEOC index uses *Sheila D.* Petition 2021001103 identifies the decision. The D3 holding predates later legislation; consult [Delk](https://www.nycourts.gov/reporter/3dseries/2021/2021_00604.htm) and check current law before use.

Both the official-source and independent-reporter attempts returned HTTP 403 for seven New York decisions. The California board order was available, but its paired set was incomplete. Finish the locked trial by supplying lawfully obtained copies to the offline runner with all other pinned inputs. [First failure receipt](first-run-sources.json) · [Reporter attempt](reporter-retry.json)

Run `python recount.py` here to verify the saved metrics, or add `--reference PATH_TO_RESTORED_REFERENCE` to exercise a raw query and the proposed label display. [How a classifier could be evaluated](classifier.md)

Within each four-document panel all 24 task-document pairs have a curator judgment. Report first usable, known positives retrieved in the first three, misleading leads, and any lead returned for deliberately empty queries. All-document ranks are available for separate cross-panel judging. Model reviewers cannot establish attorney accuracy or the representativeness of these search frequencies.
