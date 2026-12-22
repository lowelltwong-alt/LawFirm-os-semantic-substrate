# Who is the client when someone else pays?

**Albert Taxonomy 0.2 · synthetic insurance defense example · candidate for review**

A carrier appoints a law firm and pays its invoice. A trucking company is the named insured. An employee was driving. A second firm advises the carrier about coverage. Search for matters where **we represented the carrier**. Which engagement belongs in the result?

Only the separately evidenced coverage engagement establishes that relationship in this example. The defense firm's engagement expressly excludes the carrier. The driver's coverage is recorded, while the driver's engagement remains unknown. A search for carrier-funded defenses asks a different question.

```mermaid
flowchart LR
    P[Parent] -->|holds| X[Primary policy]
    X -->|issued by| C[Carrier]
    M[MotorCo] -->|named insured| X
    D[Driver] -->|employed by| M
    C -->|appoints and pays| F[Defense firm]
    F -->|represents in tort| M
    G[Coverage firm] -->|represents on coverage| C
    A[Administrator] -->|acts under delegation| C
```

[Read the case record](defense-example.js) · [Trace six assertions in the graph](insurance-graph.json) · [Browse the relationship dictionary](RELATIONSHIPS.md) · [Check the legal sources](LAW_AND_SOURCES.md) · [Follow the money](FINANCE.md) · [Explore litigation and firm functions](OPERATIONS.md) · [Run the tests](QA.md)

## Ask six independent questions

| Question | Evidence and result in this example | What remains open |
|---|---|---|
| Who is insured? | Parent holds Primary. MotorCo is named. Driver has a claim-specific determination. | A shipper tendered for additional-insured status. Its endorsement is disputed. |
| Who represents whom? | `rep` supports MotorCo. `nonclient` expressly negates the carrier for that defense. `coverage-counsel` has a different firm and proceeding. | A separate joint-engagement test adds two affirmative records. Check conflicts, adversity, former clients and any required consent. |
| Who funds the defense? | Carrier accepted defense, appointed Defense, paid a bill and reserved a specific issue. | Indemnity, denial, policy exhaustion and who ultimately bears costs each need evidence. |
| Who can act? | A third-party administrator (TPA) acts for the carrier. An adjuster may negotiate. | Negotiation alone leaves settlement power unknown. A synthetic $250,000 limit still requires separate consent review. One cent more triggers escalation. |
| Who may see what? | A reporting review permits a status item and expressly excludes a private memo. | Review privilege, client directions, purpose and recipient again for invoice narratives, outside auditors and coverage advice. Source access is a separate check. |
| Who owns the money? | A payer, owner, refund recipient and beneficiary are recorded separately for a funding lot. | Actual trust treatment, transfer approval, refunds and any entitlement to compensation require outside authority. |

## What the evidence checker does

An assertion identifies the parties, relation, tenant, firm, matter, engagement, proceeding, jurisdiction, policy, claim, issue, purpose and item. The caller supplies a user, effective date and date by which the evidence was known. Proposed assertions cannot support a result. An ending or replacement must reference the old record. End dates are exclusive. Missing evidence and inaccessible evidence both yield **unknown**. An accessible explicit denial yields **negated**. Incompatible reviewed claims or a dispute yield **conflict**. Only matching affirmative evidence yields **supported**.

[The checker](relationships.js) verifies a controlled synthetic source line, including version and review identity. Its graph uses JSON-LD assertion nodes with polarity, dates and PROV provenance. Never turn a negative assertion into an affirmative edge. Only requested supported or negated records appear. A combined request must keep a single user, tenant, purpose and snapshot. [The ruling example](defense-example.js) also requires matching litigation evidence. These are structured queries. They do not extract facts from raw text.

## Decisions still belong to people

Representation can differ by jurisdiction, engagement and time. Preserve both insured-only and documented co-client arrangements. Reopen review when a reservation, adverse position, excess exposure, new insured, withdrawal, substituted counsel, changed demand or new proceeding appears. Never grant document access, waive privilege, clear conflicts, release funds, calculate a deadline or approve settlement from a graph edge.

The reader supplies authentic identities and current access decisions. Examples use day precision, synthetic review identities and short controlled evidence lines. The settlement screen compares one documented single-party demand in cents. It always returns review. Intraday deadlines, competing claims, aggregate limits, complex releases, policy interpretation and real-time revocation require independent systems and human review. This is a reference design for discussion.

[Return to Albert](README.md) · [AI reading path](AI_START_HERE.md)
