# Claude review of LawFirm OS taxonomy 0.1.1+depth.3 (practice-depth-preview-3)

## Verdict

**Ready for KM review as a synthetic, supplied-tag preview.** The code does what it says, and both QA outputs reproduce byte for byte. All 27 of my pre-registered code predictions held. Fresh term tests failed only where I gave records wrong or broad tags. Role search met the stated rule in 18 of 27 fresh cases, failed it in 2, and left 7 as judgment calls.

**Most consequential remaining flaw: role search only sees the present.** `search` keeps only engagements, roles, representations and assertions that are active on `as_of`. When an engagement has ended, its defense disappears from every later query. So "have we defended a freight broker against negligent carrier selection?" misses every concluded matter unless the searcher already knows a date inside that engagement. Matching causes this, not the vocabulary or the evidence. The README says "`as_of` selects effective facts" but never mentions that concluded matters drop out. Reproducer A shows it on Codex's own example.

Next most important is a false positive. Evidence rows carry no engagement, proceeding or firm, and counsel and client roles are checked per engagement. A pleading or engagement letter from another matter can therefore support a match, and the evidence IDs returned look plausible (reproducer C, R11, R12b).

## What I opened and how

- I opened `[LOCAL_PATH_REDACTED]`:
  - option_id `practice-depth-preview-3`, version 0.1.1+depth.3, base commit `d425ccee91c386e1fb9c6b6140b72fd82c7de6b2`;
  - 31 option concepts and 53 expanded concepts.
- I worked in a scratch copy. Before and after the runs, `sha256sum -c` matched 47 of 47 source files, and the source still has 47 files. I did not touch GitHub. All examples are synthetic.
- Before running anything or reading `qa/`, I wrote my expectations to `fixtures/expected-before-run.json` and `fixtures/fresh-term-cases.json`. I hashed both into `results/expectations.sha256`, stamped `2026-11-25T18:26:08Z`, and rechecked the hashes after the runs: both OK.
- Environment: Python 3.12.10 and jsonschema 4.26.0 on Windows.

## Codex's commands (run from the directory containing `interop.py`)

| Command | Exit | Result |
|---|---|---|
| `python -B -m unittest optional_depth.test_depth optional_depth.test_role_search -v` | 0 | `Ran 20 tests in 2.468s`, OK. My 20 test names are a subset of the 64 in `qa/depth3-unittests.txt`. |
| `python -B -m optional_depth.evaluate optional_depth/depth3-examples.json` | 0 | 13 records, 8 queries, 6 comparable, 8/8 passed. Identical to `qa/depth3-query-results.json`. |
| `python -B -m optional_depth.option --depth --role-search optional_depth/role-search.example.json` | 0 | `our-broker-defense` → actual-broker/actual-trial/broker; `our-carrier-defense` → co-clients/co-client-trial/carrier; `outside-broker-defense` → other-firm/other-firm-trial/broker; `second-trial-only` → []; `historical-view` → []. Identical to `qa/depth3-role-results.json`. |

Fresh cases:

- `python -B <OUT>/scripts/run_fresh.py .` exit 0. It ran 27 role cases and 2 controls, and 7 term queries.
- `python -B <OUT>/scripts/repro.py .` exit 0.

No command was blocked.

## Part 2: role search, verified in code

Rule tested: a match needs the same firm, client, engagement and proceeding, plus evidence that the allegation was asserted against that client.

| Case | Result | Verdict | Source |
|---|---|---|---|
| R1 valid positive | e1/p1/brk-1. Evidence IDs exactly as predicted: representation `[e1-letter]`, assertion `[e1-complaint]`, client `[e1-letter]`, counsel `[e1-appear]`, litigation role `[e1-complaint, e1-docket]` | met | — |
| R2 two co-clients, only one targeted | only brk-2 | met | — |
| R3a party that only pays | [] | met | — |
| R3b client that does not pay | mc-1 | met | — |
| R4a disputed assertion, same scope | [] | met | — |
| R4b/R4c disputed in another proceeding or subtype | match, and the control query returns [] | met | — |
| R5a–c assertion superseded by amended complaint (now / before / known_by) | brk-2 / brk-1 / brk-1 | met | — |
| R5d `end_evidence` is an invoice | `ValueError: unsupported end_evidence for e5/brk-1: e5-amended` | met | — |
| R12a other counsel on the same engagement | [] | met | — |
| R13 representation and assertion in different proceedings | [] | met | — |
| R14a–c extra field / `state: superseded` / duplicate query ID | schema error / schema error / `ValueError: duplicate id` | met | — |
| **R6a engagement ended 2025-12-31, query as_of 2026-04-01** | [] (R6b, as_of 2025-06-01: match) | **fail** | matching |
| **R9 defendant also counterclaims** | [] (litigation role resolves to disputed) | **fail** | matching |
| R11 assertion cites a pleading from another engagement | match, accepted | judgment; I count it a failure | evidence model |
| R12b row says firm-b represents brk-1 but cites firm-a's letter | firm-b matches brk-1 | judgment; I count it a failure | evidence model |
| R8 the same allegation defended on appeal (appellee) | [] | judgment | matching |
| R7a query on broader `issue-negligence` | [] (exact issue only; the README says so) | judgment | matching |
| R3c / R10 insurer payer row, or a motor carrier that is a person | `ValueError: transportation client subtype requires an organization: …`, which rejects the **whole packet** | judgment | evidence model |
| R4d one party with two affirmed subtypes | matches both subtype queries with no conflict flag | judgment | evidence model |

### Minimal reproducers (`scripts/repro.py`, each patches Codex's `role-search.example.json`)

```python
# A. A concluded engagement disappears. Output: [] then [('actual-broker','actual-trial','broker')]
for row in bundle["engagements"] + bundle["roles"] + representations + assertions:
    if row.get("engagement", row.get("id")) == "actual-broker": row["period"]["until"] = "2026-03-01"
search(...)                                # query as_of stays 2026-04-01 -> []
queries[0]["as_of"] = "2026-02-01"; search(...)  # -> match

# B. A counterclaim hides the defense. Output: []
evidence.append({"id":"counterclaim","kind":"pleading","date":"2026-01-10","description":"..."})
roles.append({"engagement":"actual-broker","party":"broker","evidence":"counterclaim","period":{"from":"2026-01-02"},
              "state":"affirmed","role":"plaintiff","proceeding":"actual-trial"})

# C. A cross-wired pleading is accepted. Output: [('actual-broker', ['other-pleading'])]
assertions[0]["evidence"] = "other-pleading"   # pleading from the other-firm engagement
```

R8 and R12b packets are in `fixtures/fresh-role-packets.json` under those IDs.

### Suggested fixes

1. **Concluded matters (A).** Add a window or "ever" mode. Evaluate every date where some row starts or ends, and union the matches, reporting the interval each holds. A fix that simply ignores `period` would break the R5 superseded results.
2. **Counterclaim (B).** Treat litigation role as a set per proceeding. Match when "defendant" is affirmed, and flag any other role present, rather than resolving the two to disputed.
3. **Unscoped evidence (C, R11, R12b).** Give evidence an optional `engagement`/`proceeding` scope, and `firm` for representation and appearance kinds. Reject a citation whose scope disagrees with the row. Counsel evidence should corroborate firm-to-client, not just firm-to-engagement.
4. **Appeal (R8).** Either include appellee and appellant where the prior proceeding was a trial defense of the same assertion, or say in the README that defense on appeal is out of scope.
5. **One bad row (R3c, R10).** Reject a bad row and report it, rather than failing the whole packet. Decide whether an owner-operator who is a person can be a motor-carrier client.
6. **Dual subtype (R4d).** Return a `subtype_conflict` flag when one party carries two affirmed subtypes in one scope.

## Part 1: the six terms

Fresh tag tests (`fixtures/fresh-term-cases.json`) passed 0 of 7, exactly as predicted. Every deviation comes from **labeling**: records tagged only broadly are missed by the narrow query, and mislabelled records are returned. The hierarchy expands correctly: `q-bad-faith` finds s-excess through failure-to-settle.

| Term | Wrong match I tried | Broad-only match I tried | Narrower definition: worth the cost? | Decision |
|---|---|---|---|---|
| `issue-negligent-retention-supervision` ("…of a driver") | r-loader-mislabel (kept a dock loader who later assaulted someone) is returned | r-dispatch-broad (staff ignored hours-of-service violations) is missed by narrow, found by broad | **Yes.** It resolves my depth.2 D01 (driver hiring and driver entrustment were scoped to drivers, retention to any worker). The cost is that non-driver retention in transport goes to `issue-negligence`, which still finds it. | **Keep, minor revise.** Split the exclusion "only initial hiring or supervision of a worker whose job does not involve driving" into two bullets; it parses two ways. Say whether dispatch or safety staff who direct drivers count. |
| `issue-negligent-entrustment` | e-lessor is a correct match (lessor and unlicensed driver) | e-broad (farm truck) is missed by narrow, found by broad | Unchanged | **Keep.** |
| `issue-premises-condition` ("Bodily injury from a physical premises condition") | p-lock-mislabel (assault after a broken lock) is returned | p-broad (curb trip) is missed by narrow, found by broad | **Yes.** It drops the property-damage-only false inclusion from depth.2 Q08. The cost is that property damage on premises goes to the broad tag, which is acceptable. | **Keep, revise.** Say wrongful death counts as bodily injury (p-death). Send assaults enabled by a lock or lighting failure explicitly to `issue-premises-security`. |
| `issue-failure-to-settle` ("Alleged bad-faith failure to settle within policy limits") | s-offer-mislabel (statutory offer, no insurer) is returned. The bad-faith qualifier does not prevent this; the insurer and policy-limits wording does. | s-negligent (the complaint pleads only negligence) has **no proper narrow home** under the new exclusion | **Not yet.** The qualifier adds little precision, and it costs recall for any jurisdiction or pleading that frames this as negligence. | **Revise.** Either drop "bad-faith" from the label and exclusion and make the scope note cover any failure-to-settle theory, or add a sibling outside `issue-claims-handling-bad-faith`. An attorney should confirm which theories matter. |
| `issue-insurance-producer-liability` | b-verify-mislabel (freight broker failed to check the carrier's cargo insurance) is returned | the broad `practice-insurance` query returns b-cargo-procure plus 2 coverage records | **Yes.** The broad tag over-includes. | **Keep.** Add an exclusion: "freight broker's failure to verify a motor carrier's insurance → `issue-negligent-carrier-selection`". The current exclusion covers only carrier selection. Placement under a broader term is still open from depth.2. |
| `work-compliance-program` | c-dot-mislabel (DOT drug-testing program) is returned | — | Definition unchanged and sound | **Keep, revise before acceptance.** The generic ID invites mislabelling non-privacy regulatory work. Add an exclusion for non-privacy regulatory compliance programs, or have KM rename it to a privacy- or security-specific ID before acceptance. |

**Evaluator note (code, cosmetic).** `evaluate.compare` builds the base records by stripping option terms, not by mapping them to their base ancestors. The coarse baseline therefore under-credits the base: Codex's walkway record is missed by the broad premises query. In my fresh run, the broad queries miss e-lessor and r-loader for the same reason. Nit: the record ID `outside-limits` names a case that is within limits.

## Verified in code vs. judgment

- **Verified in code:**
  - all command results;
  - every role-search match and non-match above, including the R1 evidence IDs;
  - every exception message;
  - tag expansion through the broader links;
  - the fact that every term-test deviation follows from the tags I supplied.
- **Judgment, not tested:**
  - all six keep, revise or defer decisions;
  - whether a model, or a person, labelling raw matter descriptions would make my `-mislabel` errors, or would tag broadly only;
  - whether negligent failure-to-settle matters in the firm's jurisdictions;
  - whether appeal defense and counterclaims belong in "defense experience".
- I ran no model labelling. Every record carries tags I wrote by hand.

## Files (`[LOCAL_PATH_REDACTED]`)

- `fixtures/`
  - `expected-before-run.json`, `fresh-term-cases.json` (both hashed before the runs);
  - `fresh-role-packets.json`.
- `scripts/`
  - `run_fresh.py`, `repro.py`.
- `results/`
  - `cmd1-unittest.txt`, `cmd2-evaluate.json`, `cmd3-role-search.json` (stderr files empty);
  - `fresh-results.json`, `fresh-run-stdout.txt`, `repro-stdout.txt`, `expectations.sha256`.
