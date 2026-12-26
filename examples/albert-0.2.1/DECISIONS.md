# Decision record and reusable lessons

**Albert 0.2.1 · candidate · owner Lowell Wong** · [0.2 baseline](https://github.com/lowelltwong-alt/LawFirm-os-semantic-substrate/tree/a77df381b27c58c662e639bfa2e6d91e622c18dc/examples/albert-0.2) · [Logos attribution](../albert-0.2/DESIGN.md)

The application should distinguish an absent record from an unknown answer. Keep a document's original identifiers, dictionary revision, current access decision, exact source selector and historical correction. The earlier [migration example](../albert-0.2/graph.js) preserves withdrawal and rollback. This edition adds reliability checks around that foundation. All fixtures use fictional data.

## Why these checks exist

| Decision | Reuse and limitation |
|---|---|
| Bind the whole request | [Controls](controls.cjs) compare the user's explicit fields with a separately trusted answer. The [bridge](bridge.cjs) uses the sealed 0.2 fixture engine. The caller must supply trustworthy current permissions and list attestations. Example lists and capped observations cannot enable selection. Unknown inputs hold. A hold carries no dollar amount. |
| Count only the right population | Match metric, unique eligible IDs, denominator, reader scope, revision and half-open dates. This example supports simple positive record-count denominators only. A verifier exception blocks the comparison. |
| Keep a declared key together | [Graph](graph.cjs) matches every ordered pair within one constraint. A shared column alone cannot connect two records. A declared route still provides no legal proof. |
| Inspect evidence at each hop | Prefer fewer inferred hops, then fewer corroborated hops, among equally short permitted paths. Shorter inferred paths can remain investigation leads. Callers supply the support category and grant history. The demonstration does not learn joins. |
| Keep speakers and corrections separate | Require reviewed fragment selectors, effective and recorded dates, source revision and speaker. Rebuild dependent views on reading. Preserve independent siblings. Fragment examples check anchor equality, while the separate assignment exercise checks actual sealed text spans. |
| Keep retrieval distinct from reliance | [Search results](QA.md) explain why strict filtering alone can hide useful documents. The post-review fallback needs new evaluation before adoption. |

Public design references include [NVIDIA Auto Ontology v1.5.0](https://github.com/NVIDIA/auto-ontology/releases/tag/v1.5.0), later changes on [category completeness](https://github.com/NVIDIA/auto-ontology/pull/1252) and [declared composite keys](https://github.com/NVIDIA/auto-ontology/pull/1268), and the [measure conflict example](https://github.com/NVIDIA/auto-ontology/pull/1013). Albert uses independently written examples. Do not copy an advisory fail-open behavior into a reliance decision. Fabric connectivity remains deferred.

## Boundaries and next review

This directory contains standalone test components and examples. The search evaluator, graph checks and assignment bridge exercise different inputs. No end-to-end production integration, authentication service, live graph, pricing engine or extraction model is present. Permission decisions, source authenticity, trusted registers and complete lists require external owners. Use the sealed generator exclusively for synthetic QA. Never trust a caller to mint its own approved answer or seal.

Preserve 0.2 and keep references versioned. Compare in isolation. Roll back by using the old entry point and withdrawing unsupported projections. Never restore old access decisions. Retest after a source, mapping, grant, schema, ranker or policy change. KM, practice counsel, conflicts/access and finance must review separately before adoption. No promotion or external distribution is implied.
