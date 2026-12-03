# KM review: deeper matter-finding vocabulary (km-review-claude-1)

Reviewer: Claude (claude-opus-5-5), acting as an independent legal KM and taxonomy reviewer. Date: 2026-11-25.
Status: evidence and recommendations for Codex to adopt, revise, defer or reject. Nothing here is adopted or canonical. All matters are synthetic, all sources are public, and no attorney reviewed any of it.

**How to read the evidence labels.**

| Label | Meaning |
|---|---|
| executed | The claim comes from a held-out query run. The query has 3 or more relevant records, or the runs show a measured difference in false inclusions. |
| executed-thin | The query has only 1–2 relevant records. The run shows the search becomes expressible and excludes one hard negative. It is not a ranking result. |
| observed | Seen in how the blind labelers behaved, not in a controlled contrast. |
| hypothesis | Reasoned from the sources or the schema, but not tested. |
| not-exercised | No holdout query touches the term. It is kept by default. |

**Abbreviations used below.** FI means a false inclusion. P is precision and R is recall. `a/b` means a hits out of b relevant records. "expr" counts the queries a vocabulary can express at all.

## 1. Files accessed, versions and public sources

**Package used.** I used the extracted folder `[LOCAL_PATH_REDACTED]` (37 files; not a git repository). I did not use the ZIP or GitHub.
- All experiments ran on a scratch copy of the folder.
- I took a sha256 manifest of the source folder before any run and compared it again at the end; the source folder is unchanged.

**Files I read.**
- Read in full:
  - in the package root: `README.md`, `review/KM_REVIEW.md` and `review/ai/START_HERE.md`;
  - in `examples/slices/04-legal-taxonomy-reference`: `README.md`, `practice-vocabulary.json` and `engagement.schema.json`;
  - in `optional_depth`: `README.md`, `option.py`, `evaluate.py`, `test_depth.py`, `QA.md`, `terms.json`, `research.json`, `examples.json` and `qa/semantic-correction.json`.
- Read in part: `interop.py` (the `Vocabulary` class only).
- Not read: `worked-matters.json`, `fictional-firm-crosswalk.json`, the rest of `interop.py`, `engagement.py`, `release.py`, `sali-alignment.proposed.json`, `practice-extension.example.json`, `review/ai/QA.md`, `PROMPTS.md`, `RETRIEVAL_RESEARCH.md`, the other `qa/*.json` files and `unittests.txt`. My findings make no claim about the files I did not read.

**Versions.**
- **Base vocabulary:** version 0.1.1, 22 concepts. Git blob 737116c36033a800e4cce77dc80da564e9a6b4b3; `load_vocabulary` checks this blob on every run, and the check passed.
- **Base commit:** d425ccee91c386e1fb9c6b6140b72fd82c7de6b2, as recorded in the package. I did not check it against GitHub.
- **Codex preview:** 0.1.1+depth.2, which adds 25 terms for 47 concepts in total.
- **My proposal:** option `km-review-claude-1`, version 0.1.1+depth.2.kmr.1, 63 concepts. It contains Codex's 25 terms (4 of them with revised text) plus 16 new terms. I composed it with Codex's own `compose()`, which ran clean.

**Environment.** Python 3.12.10 and jsonschema 4.26.0 on Windows 11. Every command ran with `python -E -B`. I added `-E` beyond your `-B` so that PYTHON* environment variables could not affect imports.

**SALI.** The package pins SALI LMSS v2.0.0 at commit 3f14749f5f24b207d6e8314443f02f6409ae8547 (sha256 6bf82a7b85f0ff6863e86e912fff54918303381413cb330217a46742e76d9a04), supplied through `LAWFIRM_TAXONOMY_SALI_OWL`. That file is not available locally, and I did not download it. So this proposal cites no SALI identifiers and claims no SALI equivalence.

**Public sources.**
- **Directory:** https://www.fmglaw.com/service-areas/, accessed 2026-11-25. All 13 practice sections loaded:
  - Appellate Advocacy; Banking & Financial Services; Commercial Litigation / D&O; Construction & Design; Data Security, Privacy & Technology;
  - Government; Government Relations – Freeman Mathis Decisions; Healthcare; Insurance Coverage & Extra-Contractual Liability;
  - Labor & Employment; On-Call / Trial Advocacy; Professional Liability / E&O; Tort & Catastrophic Liability.
- **Limits of the scan:**
  - I did not expand the roughly 35 interdisciplinary team pages.
  - I read four long pages partly through a fetch summary. `depth-tort` is one of them.
  - On the Data Security page, the Tech E&O link points to the privacy-litigation URL.
  - Every source in the table below has an access date of 2026-11-25.

**Public practice labels versus proposed terms.** The table below lists FMG's public page titles and links each one to the terms it motivated. Those titles are marketing headings. They are not FMG's internal matter codes, and FMG's internal codes and search habits are unknown. None of my term IDs claims to reproduce an FMG code.

{{LABELS}}

## 2. Term-by-term decisions

### 2a. Sixteen new terms

Each term below is listed with:
- its stable ID, facet, broader term, definition, one inclusion and one plausible exclusion;
- its direct source and access date;
- the exact held-out search it improves.

The evidence for each search reads `base gold / blind · preview gold / blind · proposal gold / blind`, measured under the proposed schema. A `-` means the vocabulary cannot express the search.

{{NEW_TERMS}}

### 2b. Codex's 25 terms

Codex's IDs and meanings are kept. I recommend withdrawing two of my own revisions: the carrier-selection wording and the narrowed monitoring definition.

{{CODEX_TERMS}}

**Overlaps to settle at adoption:**
- `issue-negligent-driver-hiring`, `-retention-supervision` and `-entrustment` are siblings, but they are scoped differently: driving work only versus any worker (see D01).
- `issue-claims-handling-bad-faith` is broader than `issue-failure-to-settle`.
- `issue-premises-security`, `issue-premises-condition` and `issue-trafficking-liability` are siblings that can co-occur on one matter.
- `work-policy-monitoring` and `work-policy-advocacy` are siblings that can co-occur.
- `work-compliance-program` sits alongside `work-incident-investigation` and `work-breach-notification`, which require an actual incident.
- `issue-duty-indemnify` and `issue-business-interruption` correspond to fields in `coverage.issue`; see S5.

**Kept distinct throughout.** The terms keep practice, claim or issue, service, represented party, payer, coverage position and outcome distinct. Represented party and payer are role data in the schema, not vocabulary terms. Coverage position and outcome stay in `coverage.kind/value`. No new term encodes either one.

## 3. Executed commands, results and the strongest counterexample

### 3a. Reproducing Codex's checks

These commands ran in the scratch copy's `examples/slices/04-legal-taxonomy-reference`. Their outputs are copied to `results/reproduction/`.

```text
python -E -B -m optional_depth.evaluate > run-evaluate.json 2> run-evaluate.err
python -E -B -m unittest optional_depth.test_depth -v
python -E -B -m unittest discover -s . -v
```

**`optional_depth.evaluate`** exited 0 with an empty stderr.
- It reports base 0.1.1, option 0.1.1+depth.2, 29 records, 25 queries, 22 comparable and 25 passed.
- It describes itself as "synthetic, preassigned terms; author-written development queries".

**`optional_depth.test_depth`** ran 11 tests, all OK:
- `test_all_sections_and_terms_accounted_for`
- `test_cannot_overwrite_existing_term`
- `test_cross_facet_broader_rejected`
- `test_crosswalk_targets_explicit_vocabulary_revision`
- `test_development_expectations_and_full_term_exercise`
- `test_empty_or_unknown_query_never_broadens_search`
- `test_issue_mapping_and_role_query_compose`
- `test_rejects_wrong_predecessor`
- `test_toggle_preserves_base_records_and_order`
- `test_unknown_source_rejected`
- `test_unknown_source_retained_only_in_diagnostic`

**Full suite (I ran it as extra context; it was not requested):** 55 tests ran. 49 passed, 1 failed and 5 errored.

**Missing dependency.** All six problems need the pinned SALI LMSS.owl, which is not present, and none was fixed:
- the failure is `test_interop.test_cli_round_trip_source_and_search`;
- the errors are `test_interop.test_no_exact_sali_chain_from_two_local_concepts`, `test_release_projection_does_not_change_source_engagements` and `test_sali_digest_and_wrong_semantic_parent_are_rejected`, plus `test_release.test_external_source_pin` and `test_snapshot_replay_before_and_after_mapping_withdrawal`.

### 3b. Comparison design

The fixture `fixtures/holdout-v1.json` holds 48 new synthetic records and 30 queries. The records include positive examples, hard negatives, mixed matters and missing-evidence records (`x-bare`, `x-unconfirmed`, and `c-missing` with unknown roles).

**Fixed before tuning.** I wrote and sealed the following before any comparison or labeling run (`fixtures/SEAL.json`, 2026-11-25T16:15:53Z, sha256 of 12 files):
- the records and gold tags;
- the queries and relevance labels;
- the rule for mapping terms down to a smaller vocabulary;
- the proposal vocabulary.

`compare.py` checks the seal before it runs.

**Two kinds of retrieval are kept separate:**
- **Supplied gold tags.** Retrieval runs on tags I wrote, mapped into each vocabulary by the sealed rule: the same term, else the declared fallback, else the nearest ancestor that exists in that vocabulary, else dropped. This tests the vocabulary given perfect tagging by the proposal's author.
- **Blind labels.** Three Claude Sonnet subagents each labeled the raw summaries. Each saw only `INSTRUCTIONS.md`, `summaries.json` and one vocabulary file. The summaries were shuffled with seed 20261125 and given opaque IDs L01–L48, and no labeler saw the fixtures or the gold. This is the only test that labels raw summaries.
  - Each labeler ran once, so there is no variance estimate.
  - Each returned all 48 IDs and no unknown IDs.
  - The instruction to read only those files was not technically enforced.

**Schema levels:**
- **Tags-only:** no role filters.
- **Base-schema roles:** `client_kind`, `client_kind_not` and `payer_kind`, all of which exist in `engagement.schema.json` today.
- **Proposed schema:** adds S1 (`client_subtype`), S2 (`asserted_against_client`) and S3. Under S3, a matter with unconfirmed roles is withheld from role-filtered results and is not counted as a hit.

**Scoring.**
- Each AND-set goes through Codex's own `optional_depth.option.retrieve`, using `interop.Vocabulary`. My harness adds only OR unions, the mapping rule and the role filters.
- A record labelled "unknown" for a query is excluded from both hits and false inclusions.

My pipeline commands, all run with `python -E -B`:
- `scripts/build_proposal.py <REF> <OUT>`
- `scripts/prepare.py <REF> <OUT>`
- `scripts/compare.py <REF> <OUT>`
- `scripts/summarize.py <OUT>`
- `scripts/decide.py <OUT> <REF>`

### 3c. Results: all 30 queries

Each cell reads expressible queries · hits/relevant · false inclusions (FI) · precision · recall.

{{RESULTS}}

**This table is biased toward my proposal.** I wrote the queries in the proposal's vocabulary, so its 30/30 expressibility is circular. The fair comparison is on the queries every compared vocabulary can express:

{{FAIR}}

### 3d. The four required contrasts

1. **Freight-broker carrier selection versus driver hiring (Q01–Q05).**
   - The base has neither term. Both fall back to `issue-negligence` and flood the results: Q01 and Q05 each return 14 false inclusions with gold tags.
   - The preview and the proposal are exact on Q01 and Q03.
   - "Defended a broker" (Q02) and "defended a carrier" (Q03) are exact only when S1 and S2 are applied together. Tags alone still return the mixed matters and the shipper; see the computed evidence under S1–S3. I did not test S1 and S2 separately.
   - Retention, supervision and entrustment (Q04) produce 5 false inclusions in the preview and none in the proposal.
   - Generic negligent hiring (Q05, `t-staffing-hire`) is missed by both the preview and the proposal (counterexample C2).
2. **Premises injury versus property insurance (Q08–Q10).**
   - `issue-premises-condition` removes the false inclusion `p-water` (property damage, no injury) from Q08.
   - The proposal misses `p-fire-mixed`, which carries only generic negligence (C3).
   - Q09 (`practice-property`) is exact with gold tags in all three vocabularies. With blind labels every vocabulary misses `c-delay`, which is S7/D02.
   - `p-cgl` (a coverage duty-to-defend matter on a premises claim) was labelled correctly by all three blind labelers.
3. **Carrier as payer versus represented client (Q13–Q14).**
   - These queries depend on schema roles, not on vocabulary.
   - Under the proposed schema they are exact in every vocabulary and tag source: 8/8 and 2/2, with no false inclusions.
   - With tags only, the proxy `practice-insurance` gives the proposal one false inclusion (`c-policyholder`) and one miss (`c-coclient`) on Q13. Q14 cannot be expressed at all with tags.
   - `c-missing` (roles unknown) is withheld, not returned.
   - So the payer-versus-client distinction is already a base-schema capability. It should stay in roles and should not become a term.
4. **Substantive policy work versus generic monitoring (Q19–Q20).**
   - All three blind labelers left `g-internal` (internal compliance monitoring) and `g-newsletter` (a general alert) untagged, including the labelers working from Codex's unchanged monitoring definition. Codex's text does not state that exclusion explicitly, but my narrowing showed no measured benefit and would change the term's meaning, so I withdraw it. Adding the exclusion as text is optional.
   - The preview has no way to find advocacy. Its blind labeler left the advocacy matters untagged, and Q19 found 1 of 3.

### 3e. A bug in my own harness (disclosed)

- **What went wrong.** The sealed fallback names vocabularies by size (`preview47`), but the harness names them by role (`preview`). In the first run, the declared rule mapping advocacy to monitoring was therefore silently not applied in the preview.
- **Fix.** I added an alias table, made an unknown name fail closed (a guard test printed `guard ok: fallback for work-policy-advocacy names unknown vocabulary preview`), and added seal verification.
- **Effect of the rerun.** Only the preview rows changed. Labels and fixtures did not change.
- **Exposure.** No source or protected state was touched.
- **Reading the gold-tag preview results.** The preview's false inclusions on Q19 and Q20 come from that fallback assumption, which I wrote. The blind preview labeler did not behave that way.

### 3f. Strongest counterexamples to my own proposal

- **C1. Blind-label recall is lowest for the proposal.**
  - On the fair subset (12 queries, 48 relevant records, proposed schema), recall with blind labels is: proposal .854 (41/48), preview .917 (44/48), base .938 (45/48).
  - The proposal pays for its precision (0 false inclusions, against 5 and 42) with recall.
  - Narrow terms are brittle in two ways: a labeler may simply omit a narrow tag, and the mixed-matter convention varies. The proposal labeler tagged only the claims asserted against our client, while the preview labeler tagged every pleaded issue. Neither vocabulary specifies a convention, and with one run per labeler this may be labeler variance.
- **C2. The generic negligent-hiring gap.** Q05 misses `t-staffing-hire` in every preview and proposal configuration. The base finds it only by flooding (14 false inclusions). D01 is untested.
- **C3. Narrow premises queries miss generic records.** `p-fire-mixed` carries only `issue-negligence`, so the narrow premises sets in Q08 cannot reach it, although the base and preview fallbacks do.
- **C4. My own gold is contestable on bad faith.** All three blind labelers put `c-delay` (bad-faith delay on a homeowner's hail claim) under `practice-insurance`, not `practice-property`. That is defensible, because `practice-coverage` is defined as whether and how a policy responds. My relevance label for Q09 is open to dispute.
- **C5. Authorship.** I wrote the proposal, the records, the queries, the gold tags and the relevance labels. The queries use my vocabulary's distinctions.

### 3g. Who wrote the labels, and the resulting limit

I (Claude, claude-opus-5-5) wrote every gold tag and relevance label. No separate human, attorney or KM reviewer was available.
- **Mitigations:**
  - I sealed the labels before any run;
  - I built in deliberate counterexamples against my own terms (for example `t-staffing-hire`, `p-fire-mixed`, `t-shuttle` and `g-internal`);
  - I used blind model labelers that saw only the summaries.
- **What the mitigations do not fix:**
  - The blind labelers are model agents from the same model family, not independent people.
  - Each ran once.
  - Relevance itself was never independently judged.
- **What the numbers can and cannot carry:**
  - Treat them as evidence about expressibility and about false inclusions on contrasts that were set up in advance.
  - Do not treat them as an estimate of real-world retrieval quality on a firm's matters.

## 4. Adoption shortlist, schema work and attorney review

**Adopt; rests on executed comparisons:**
- `issue-negligent-retention-supervision`, after the scope fix in D01, and `issue-negligent-entrustment`: Q04 false inclusions go from 5 to 0.
- `issue-premises-condition`: removes the Q08 false inclusion. Accept the cost shown in C3.
- `issue-failure-to-settle`: removes the Q15 false inclusion, under the broader term `issue-claims-handling-bad-faith`.
- `work-policy-advocacy`: advocacy can be found at all; Q19 and Q20 are exact. Confirm the lobbying-label check first.
- Schema S1 + S2 (tested together) and S3.

**Adopt as gap fills; executed-thin, with 1–2 relevant records each:**
- `issue-duty-indemnify` (with S5) and `issue-insurance-producer-liability` (after the KM decision on practice placement);
- `work-compliance-program` and `issue-sovereign-immunity`;
- `issue-employment-discrimination` and `issue-employment-retaliation`;
- `issue-false-claims-act` and `issue-tracking-technology-privacy`.

**Adopt after attorney review:**
- `issue-motor-carrier-preemption`: label and scope.
- `issue-dram-shop`: broader term.
- `issue-trafficking-liability`: definition; the only source is a title.
- `work-policy-advocacy`: lobbying characterization, and inclusion details that no source supports.

**Codex terms:**
- Keep all 25 IDs and meanings.
- Reject my revisions to `issue-negligent-carrier-selection` and to the `work-policy-monitoring` definition.
- Apply the `issue-negligent-driver-hiring` exclusion change only if retention-supervision is adopted.
- Add a scope note to `practice-securities-arbitration`.
- Optionally add `depth-tort` as a second source for `issue-premises-security`.

**Process item.** Write a tagging rule for mixed matters: tag every pleaded issue, and use S2 to record which party it is asserted against. This is observed in the blind labels and needed regardless of which vocabulary is chosen.

**Schema proposals.** These need schema work; none of them changes an existing field's meaning.

{{SCHEMA}}

**Deferred candidates:**

{{DEFERRED}}

**Needs attorney or KM review:**
- **Terms:** the label and scope of `issue-motor-carrier-preemption`, the broader term of `issue-dram-shop`, and the definition of `issue-trafficking-liability`.
- **Policy work:** whether `work-policy-advocacy` implies a lobbying characterization, and that no change to the meaning of monitoring is intended.
- **Insurance placement:** whether bad faith and extra-contractual work belongs under coverage (D02 and S7), and where `issue-insurance-producer-liability` sits as a practice.
- **Hierarchy and scope:** D01's hierarchy change, D03 ante litem notice, and the scope note for `practice-securities-arbitration`.

**What is executed and what is hypothesis:**
- **Executed:** every number above, and every row marked executed or executed-thin.
- **Observed only:** the mixed-matter tagging divergence, the bad-faith practice placement, and the placement of `c-producer`.
- **Hypothesis:** S4–S8, D01–D08, the business-interruption crosswalk and the securities-arbitration scope note.

**Next test that would most change these conclusions.** Test on a holdout written by someone other than the proposal's author:
- query needs in plain language, mapped into each vocabulary by a separate person;
- relevance judged by an attorney;
- at least three labeler runs per vocabulary, to measure variance;
- arms for D01 and for the mixed-matter tagging rule.

## Appendix A. Per-query outcomes under the proposed schema

Only configurations with a miss, a false inclusion or an unknown record returned are listed; omitted expressible configurations were exact.

{{PERQUERY}}

## Appendix B. Machine-readable artifacts

All files are under `[LOCAL_PATH_REDACTED]`:

{{ARTIFACTS}}
