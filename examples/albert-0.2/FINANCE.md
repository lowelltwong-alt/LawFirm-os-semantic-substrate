# How a defense bill, retainer and reimbursement differ

[Start with the parties](INSURANCE.md) · [Controls and test results](QA.md) · [Jurisdiction and billing sources](LAW_AND_SOURCES.md)

These are **separate synthetic scenarios**. Each shows a different question the accounting records can answer. Never combine their balances. All machine amounts use integer US cents.

## 1. Who did the work, who brought it in and who gets credit?

Jo, an associate, researched the admissibility of prior deposition testimony for 90 minutes at $300 per hour. Sam supervised Jo. Pat is the relationship partner and client originator. Lee originated this matter and reviews bills. Robin coordinates discovery as a paralegal. Kai submits the bill. A title alone establishes none of these assignments.

| Step | Amount | Why it matters |
|---|---:|---|
| Recorded work | $450 | Time and rate describe work value. |
| Voluntary prebill reduction | −$50 | The firm submits $400. |
| Reviewer reduction, then partial restoration | −$50 then +$20 | $370 remains on the adjusted basis. Track the $30 difference separately for review. |
| Gross cash | $200 carrier + $50 insured | Two receipts apply to one bill. |
| Carrier reversal | −$10 | Carrier net $190. Combined net $240. Open on adjusted basis $130. |
| Illustrative internal credit | $144 Pat + $96 Lee | The fictional plan splits net collections 60/40. Actual compensation, partner distributions and fee sharing are outside this example. |

[Fee line and results](finance.json) · [Replay the arithmetic and rejection tests](finance.js) · [Finance relationships](operations.json)

The Uniform Task-Based Management System (UTBMS) supplies codes. **L330** describes deposition work and **A102** describes research in the selected schedules. Their combination is illustrative and requires billing-guideline review. A research entry cannot prove a deposition occurred. The Legal Electronic Data Exchange Standard (LEDES) describes invoice exchange. The sample records a format name and does not emit a compliant invoice. Use a separate, versioned mapping for each payer's billing guidelines. Never infer billability, client identity, permission to disclose a narrative or an employee's pay from codes.

## 2. Where did the cash go?

One claim can involve multiple insureds, policies and payment routes. In [the remittance example](remittance.json) an approved $120 split gives the company's invoice $80 and the driver's $40. A TPA transmits $100 for the first carrier, with instructions applying only $60. The company line stays open for $20. The driver line stays open for $40, even though $40 of cash remains unapplied. The identical bank import can be replayed without counting it twice. A conflicting import stops the calculation.

A separate $40 carrier reimbursement goes directly to the insured. A $1,000 client advance goes into a separate review category. Neither increases the $60 applied. [The tests](remittance.js) also keep a documented deductible reimbursement and contribution between carriers out of firm cash. Apply actual policy terms before tracking defense costs, erosion, priority, self-insured retentions (SIRs) or attachment. A retention case with insufficient terms returns no calculation.

The sample uses one service-date rule. June work has a $175 rate. July has a $200 rate recorded in August. A July inquiry made before August leaves the rate unknown. Overlapping authority also leaves it unknown.

## 3. What does “retainer” mean here?

First identify what the agreement funds. Then identify how money arrived. This demo uses a fictional reviewed policy called **DemoRules**. Its account choices illustrate controls, without prescribing state law.

| Classification | Example treatment |
|---|---|
| Advance against future fees | Track separately while held. Record earning against the invoice before any approved transfer. |
| Advance for costs | Require the expense voucher. Keep separate from fee revenue. |
| Replenishing or evergreen advance | Treat each replenishment as a separate receipt lot. The demo checks one lot at a time. |
| True availability fee | The demo requires express reviewed availability terms before showing an operating receipt. Refund rights still require review. |
| Flat fee, mixed payment or ambiguous “retainer” | Stop for classification and any required split, disclosures, authorization and local rule review. |

[Compare the four methods](retainers.json) · [Explore the event rules](retainers.js)

A parent pays a **$5,000 advance** for MotorCo. This synthetic agreement identifies MotorCo as the owner and refund recipient. A card authorization or capture alone leaves cleared funds at zero. A check, automated clearing house (ACH) payment or wire receipt also requires separate clearing evidence. With the card, the demo records a $150 processor fee separately against operating funds. It preserves the full $5,000 in the example trust ledger. After a $1,250 earned transfer and $3,250 refund, **$500 remains held in dispute**.

Use only synthetic instrument identifiers. No card number, account number or security code is needed. The fixture requires the recorded refund destination and instrument, matching receipt, payee, approval and debit account. A chargeback requires reconciliation even when charged to operating. A check return requires a linked entry. Each invoice, voucher, objection or approval reference is single-use per lot in this conservative example. Partial reuses need a more detailed allocation register. Missing, mismatched and unclassified transactions go to review.

## Before real use

A controller and responsible lawyer must establish trusted source systems, permission boundaries, effective engagement terms, reviewer identities, refund rights and exception handling. Restrict compensation data separately from general knowledge search. The demonstration assumes reviewed inputs. Independently reconcile bank statements, client subledgers and control accounts. Test full reversals, partial chargebacks, mixed transactions, disputed earnings, currency conversions and duplicate evidence across batches before any operational pilot. The code cannot move funds, certify balances or decide professional obligations.
