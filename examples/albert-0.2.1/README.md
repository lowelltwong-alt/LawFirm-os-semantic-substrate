# Albert Taxonomy 0.2.1

**Knowledge graph reliability · Lowell Wong · synthetic review candidate**

[Explore with an AI](AI_START_HERE.md) · [Tests and findings](QA.md) · [Browse the cases](panel.cjs) · [Decision record](DECISIONS.md) · [Complete 0.2 foundation](../albert-0.2/README.md)

## A defense assignment that could easily go wrong

In the fictional Borrowed Fleet case, the old edition allowed route reconstruction without prior approval. The new one requires approval. A keyword search for guidance ranked the older edition first. Exact metadata moved the correct edition to the top. It also hid a relevant scan whose program and version were missing.

**Show the more specific candidate first. Keep the incomplete scan available as a separate investigation lead.** Before relying on a rule, verify the actual assignment, source, scope and approvals. A search ranking cannot make that decision.

[Read the Road example](panel.cjs) · [Inspect the rankings under road-guidelines-1](results.json) · [Compare the separate sealed assignment tests](../albert-0.2/assignment-review.md)

## What changed

| Question | 0.2.1 behavior |
|---|---|
| Could another program exist? | An omitted value establishes absence only in a verified, complete, uncapped list at the requested scope and revision. |
| Does this request match the reviewed assignment? | Check all required request fields, including client, program, carrier, grade, task, date, clause and revision. Hold on disagreement. |
| Did the answer use the right records? | Check metric, denominator, eligible ID set, reader scope, revision and time window. Equal counts alone cannot pass. |
| Which graph path is stronger? | Check the entire declared key, current grant and direction. Prefer fewer inferred links among equally short routes. |
| What happens after a correction? | Trace each statement to a speaker and dated source selector. Remove dependent projections while retaining unaffected siblings. |

## What the tests showed

The locked search comparison found a keyed first hit on **49 of 49** answerable questions with exact filtering and **38 of 49** with BM25. The filter missed 7 of 57 relevant document matches. In a separate deliberate stress test, removing a required field from each sole relevant document made exact filtering miss all 41. An exploratory review list recovered 40 and added 13 irrelevant leads.

These five-document groups are small. The filter receives structured inputs and the original cases favor complete first hits. These results support keeping an investigation path open. They do not establish a general improvement over keyword search.

## How the parts fit

```mermaid
flowchart TD
  A[Authorized synthetic records] --> B[Text ranking]
  B --> C[Exact field matches]
  B --> D[Incomplete leads for review]
  E[Reviewed assignment and source register] --> F[Check scope, date and current access]
  F --> G[Compare a clause or hold]
  H[Reviewed graph bindings] --> I[Check keys, time, directions and withdrawals]
  I --> J[Permitted reference views]
```

The [SALI foundation and legal sources](../albert-0.2/LAW_AND_SOURCES.md), [84 relationships](../albert-0.2/RELATIONSHIPS.md), [litigation stages](../albert-0.2/OPERATIONS.md) and [financial examples](../albert-0.2/FINANCE.md) remain available in their original version. This edition adds checks and examples. It creates no new canonical legal terms and cannot authorize representation, billing, settlement or disclosure.

Lowell Wong's Logos project is an intellectual parent. See [the original design history](../albert-0.2/DESIGN.md) and [repository terms](../../LICENSE.md).
