# Why Albert 0.2 works this way

## Intellectual lineage

**Lowell Wong’s Logos project is an intellectual parent of Albert Taxonomy 0.2.** The legal adaptation is Lowell Wong’s Albert work. SALI supplies the shared vocabulary foundation. Logos contributed methods for separating a claim from its evidence, preserving history and scrutinizing model agreement. No theological classification is needed to use the legal example.

| Logos source | Adaptation in Albert | Test |
|---|---|---|
| [Evidence and provenance spine](https://github.com/lowelltwong-alt/logos-governance-architecture/blob/b8d4ff1698d78d32908ad6aac7d15cd630ffdc7a/docs/governance/evidence-provenance-spine.md) | Give a representation and a ruling distinct relation IDs, citations and review records. | Change the client in the order while retaining the engagement. |
| [T472 calibration and provenance correction](https://github.com/lowelltwong-alt/logos-scripture-graph/blob/0de82406e233d902c6b805dcf4675a39d566e561/docs/roadmap/T472_MODEL_PANEL_CALIBRATION_AND_PROVENANCE_CORRECTION.md) | Pin the supporting clause. A search region can contain multiple inconsistent propositions. | Reject a quotation attributed to counsel and a grant on another motion. |
| [ADR-0007 provenance design](https://github.com/lowelltwong-alt/logos-scripture-graph/blob/0de82406e233d902c6b805dcf4675a39d566e561/docs/architecture/ADR-0007-provenance-canonicalization.md) | Keep source identity and revision separate from the claim. Retain lineage through a change. | Try a source substitution and replay a dated withdrawal. |

## Two experiments and their connection

1. Retrieval ranks short synthetic documents. A candidate must match all requested fields on one fact to pass the strict filter. Practice tags are weak hints. The BM25 review list retains leads after filtering. A candidate can be wrong when its coding is wrong.
2. Proof uses separately authored synthetic sources and a narrow sentence grammar. The engagement and court evidence must agree on firm, client, engagement, proceeding, target, issue and role. The caller supplies a trusted source register and access decision. The checker verifies the complete clause, author/reviewer separation, court authority, revision, relevant date and knowledge cutoff. A withdrawn or superseded relation needs independently reviewed change evidence. A current contradiction blocks a supported answer.

A production bridge would need reviewed identities and permissions before sending any candidate to proof. The tests do not extract those identities from legal prose. The rule-based suggestion function recognizes a few controlled clauses and returns a candidate. Actual AI extraction quality remains unmeasured.

## Graph decisions

[Proof projection](projection.js) links source versions to claims using PROV-O. The [sample JSON-LD](graph.json) carries scoped facts and text positions. The separate [restricted JSON-LD exchange experiment](graph.js) checks a smaller claim profile and rejects lossy projections. It also rehearses dated code replacement, withdrawal and rollback. These exercises do not verify a graph database import, arbitrary JSON-LD equivalence or a SHACL implementation.

Reuse SALI LMSS identifiers when reviewed definitions fit. Keep the firm's code, codebook version, evidence and mapping decision. RDF expresses relationships. OWL carries formal ontology relationships. SKOS supports labels and mapping decisions. SHACL can check graph requirements. Keep billing activities, legal events and documents distinct. The [earlier standards guide](../../docs/legal-taxonomy-km-review-2026-12-01/AI_START_HERE.md) links to the underlying sources.

## Lessons for reuse

- Test the withdrawal of contradictory evidence as rigorously as the original grant. Preserve change citations alongside active evidence.
- Freeze questions before building a ranker. Publish scores with a tag-removal comparison and failures. When incomplete coding hides relevant records, offer a visibly separate queue for human review.
- Preserve dependencies and reviewer identity. A field marked reviewed is only as strong as the external register behind it.
- Keep the real access decision authoritative. Test restrictions before retrieval and again before display, including snippets, caches, totals and graph neighbors. The example tests a synthetic callback and suppresses unsupported graph nodes. It does not connect to a live source or enforce a firm's ethical walls.

### Decision record

Route: retrieval and access reference example. Owner: Lowell Wong. Next reviewers: practice counsel, KM and access owner. Status: separate candidate branch. Escalate before any production integration or promotion. The prior edition supplies reference material. No canonical identifier changes are proposed. For rollback, use the previous edition and retain this branch for audit. This file is the lessons handoff for DAD. The build used direct project sources and synthetic data. DAD delivery is pending.

## Lessons from insurance defense

A single client field loses the difference between engagement, coverage, payment and economic responsibility. A single payment field loses the difference between a remitter, principal, owner and authorized recipient. Keep the evidence on each relationship, with its dates and purpose. Link reviewed events by scoped identity. Expose only a permission-checked projection.

A controlled label alone cannot establish evidence. The red team changed payment and approval identifiers without changing amounts. Independent references and stable transaction identities caught cases where arithmetic still reconciled. Treat the demonstration registers as synthetic inputs. Authentication, atomic updates, immutable source ownership, policy review, segregation of duties and access enforcement belong outside this example.

[Read the case](INSURANCE.md) · [Review the failures](QA.md) · [Inspect the replay](insurance-review.js)
