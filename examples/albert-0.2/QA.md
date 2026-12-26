# What Albert 0.2 tested

[Assignment prerequisite](assignment-review.md) · [323 additional checks](assignment.json) · [Mutation and access tests](assignment-checks.js). This separate suite leaves the existing 400 ranking keys and eleven prior receipts unchanged.

The [panel](panel.js) was [frozen](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/commit/b89e915d94687b0d3e15431a4b37a065c9fade83) by a separate agent. The ranking developer received the interface only. [The five methods were locked](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/commit/e90627dc4cb930652c8a3a63fdb9db855a5eaf13) before the evaluator opened the panel. The custodian independently recounted results. Future runs on these public keys are regressions. Use unseen families to measure future improvements.

## Insurance defense and firm operations

**340 additional synthetic checks** replay separately from the search comparison. These are assertions, including repeated variations, rather than 340 different matters or lawyer judgments. No new rankings were measured.

| Count | Receipt | What was exercised |
|---:|---|---|
| 51 | [Evidence checks](insurance.json) | Role scope, settlement review, controlled assertion content, dated graphs, revocation, linkage to litigation proof |
| 20 | [Independent challenge set](independent-insurance.js) | A different agent specified adversarial cases for the relationship API. Its limitation notes describe that interface at test design time. |
| 50 | [Litigation](litigation.json) | Exact event evidence, including holds, deposition records, judgments and appeal |
| 50 + 12 | [Operations](operations.json) | Paired evidence lookups across 25 functions and additional relationship and access checks |
| 48 | [Finance](finance.json) | Time, adjustments, role separation, split receipts, reversals and credit |
| 68 | [Retainers](retainers.json) | Card, check, ACH and wire examples, classification, custody, disputes and refund controls |
| 41 | [Remittance](remittance.json) | Split invoices, delegation, duplicate imports, rates and interparty transfers |

### What broke and what changed

* **A carrier relationship could appear in the wrong context.** Added exact policy, item and issue checks and separated graph identifiers by engagement and snapshot. A positive representation requires its own source.
* **A correctly named payee could be attached to the wrong refund.** A separate reviewer demonstrated a mismatched instrument and unrelated receipt. Require a matching destination, account and original receipt plus a scoped approval. Test reuse of the same invoice, voucher and objection.
* **A valid-looking reference could point nowhere.** Retest found missing refund approvals and unsupported return entries. The lot now checks a separate fixture authority list. Missing or disputed support stops review calculations.
* **An administrator's revoked instruction could apply cash, and renamed imports could duplicate it.** Check record status, a separate source snapshot, bank trace and allocation identity. Replay the original receipt, a conflicting copy and a relabeled copy.
* **Same-day reversals could be ordered by arbitrary names.** Use recorded sequence and reject overpayment at each step. Keep a remaining reduction separate from a write-off.

A separate agent reproduced the initial retainer repairs, then found the second set of authority and remittance gaps. The primary implementer added those regressions. Replay tests the fixtures with known answers. Authenticated evidence, durable idempotency across batches, privilege, conflicts, ethics, actual billing policies and lawyer usefulness remain unverified. Require independent legal, finance and access review before operational use.

## 400 synthetic questions

Twenty litigation families × ten fact patterns × two questions. Each fact pattern has five documents. Florida, Georgia, Texas, Illinois and Ohio are context labels, with no jurisdiction-specific procedural validation. Of 1,400 facts, 342 lack one field by design. The 400 queries have 80 empty keys, 260 single-document keys and 60 two-document keys. The author supplied the structured request and keyed documents. The answers were model-authored. No firm data or attorney grading was involved.

| Method | Correct first of 320 | Recall at 5 | Precision at 5 | Mean reciprocal rank | Correct empty of 80 | False empty |
|---|---:|---:|---:|---:|---:|---:|
| Document BM25 | 241 | 100% | 23.75% | .855 | 0 | 0 |
| Document and passage BM25 | 237 | 100% | 23.75% | .849 | 0 | 0 |
| Local word co-occurrence | 97 | 86.72% | 20.50% | .500 | 0 | 0 |
| Hybrid with practice and location tags | 202 | 100% | 23.75% | .768 | 0 | 0 |
| Hybrid with same-fact constraint | 259 | 77.81% | 18.44% | .809 | 80 | 61 |

[Per-practice metrics and tag ablation](summary.json) · [All keys and top-five lists](results.json) · [Worked documents](examples.json)

Ranking averages use 320 answerable questions, counting five slots for precision even when fewer candidates return. Reciprocal rank uses the first qualifying document across the full list. Empty means no candidates. The four ranking baselines produce leads without a calibrated abstention threshold. Only the fifth arm uses structured requests and facts. It returned zero wrong documents on this fixture and missed 85 relevant ones across 81 searches. Repeated wording and small clusters make lexical recall unusually easy. These observations do not establish better live search, AI extraction or performance against commercial systems.

Removing the two tags changed two hybrid top-five lists, zero first hits and zero grounded lists. The evidence favors testing same-ruling constraints. It gives no reason to boost all SALI labels. The distributional comparator learns from the synthetic corpus and represents no commercial embedding model.

**Follow-up after opening the keys.** A separate review list in [evaluate.js](evaluate.js) retained the missed 85 documents from the original BM25 top five, including 20 incomplete answers where a partial result already existed. A long list can add noise. Among the 141 empty structured results, 640 of 705 keyword leads were irrelevant. Keep those leads optional. The five documents sharing each scenario make this recovery rate optimistic.

## Evidence, role and graph QA

- [1,300 checks](matrix.js) use 52 assertions across 25 synthetic scopes. Each has two ten-check groups for role and evidence and four eight-check groups for authority, dates, discovery and access. These are controlled variations.
- [41 independent checks](independent.js) include 36 controls and five challenges. The first verifier failed all five challenges. An unsourced change, an inapplicable withdrawal, invalid speaker and restricted change could suppress an opposing ruling. A malformed source could throw. The revised checker requires scoped change evidence and handles null records.
- [Graph and migration](graph.js) exercise 10 and 15 assertion designs across 15 fixtures for 150 and 225 checks. Independent review exposed input-order dependence, unapproved states, blank dates and Boolean mapping targets. Those inputs now yield diagnostics.
- [14 projection and evidence checks](projection.js) cover candidate suggestions, blocked sources, change dates, reviewer identity and graph rendering. Independent review found a duplicate candidate could replace the reviewed fact during projection. The graph now uses scalars returned by the verifier. A vacatur is a change node without an inherited ruling outcome.

**1,730 checks plus 400 search questions.** The [QA receipt](checks.json) records test outcomes. These counts describe different forms of evidence and include repetitions. The 400 questions have measured misses. The proof tests use controlled English, reviewed metadata and an illustrative permission callback. Natural-language attribution, full docket history, identity authentication, production authorization and lawyer usefulness remain open.

## Reproduce

From this directory with modern Node.js run `node replay.cjs`. The script loads the local modules, regenerates all rows, and compares twelve saved JSON receipts using a separate assignment seal book. No package installation or network service is required. The implementation and checks ran in hosted V8. The [first GitHub native run](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/actions/runs/51071427916/job/157692720636) matched all four receipts, with 221 candidate and 217 dated baseline pytest passes and one warning each. Both AI entry checks passed. The separate repository drift check failed on two top-level JSON arrays. We wrapped both in a rows object and updated the replay. Verify the latest branch run for the final result. Earlier edition CI results belong to their own commits.

For the next blind trial, hold out new case families and writers, include unrelated high-overlap documents, missing roles, appealed decisions and access restrictions. Freeze an equally tuned keyword abstention comparator. Record first usable passage, missed matches, review time and exposure violations. Have practice counsel grade unseen results before deployment.
