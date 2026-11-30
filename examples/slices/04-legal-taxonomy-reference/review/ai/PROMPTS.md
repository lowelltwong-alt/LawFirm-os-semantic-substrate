# Prompts for reviewing the taxonomy

## Paste this first

> Open the 0.2.2 AI reviewer guide at `examples/slices/04-legal-taxonomy-reference/review/ai/START_HERE.md`. Use its links at the same commit and verify the version in the example README. Work read-only with the supplied synthetic examples. Cite relative paths, object IDs, and test names. Label results as read, reproduced, inferred, or unverified. Report any inaccessible source or tool.

## 1. Trace two matters

> In the June 20 example, which engagements belong in the search for “Our Firm’s insurer clients”? Trace the hotel liability defense, the related coverage proceeding, and the warehouse property engagement. Identify the represented party, payer, and law firm in the applicable engagement and proceeding. Explain how the design keeps liability defense and coverage distinct across engagements and proceedings and cite the worked records and one test.

## 2. Audit both crosswalks

> Trace `DOC-17`, `DOC-ALT`, and `WORK-DEP` from source code to a local tag and any proposed SALI reference. Explain how the reverse lookup handles ambiguity. Report the exact SALI release and distinguish checking identifiers and parents from approving legal equivalence. Name a mapping the search withholds and explain why.

## 3. Reproduce or trace the withheld result

> Check the deposition transcript at effective date June 20, 2026, with knowledge cutoffs June 4 and June 5. What should the inherited cutoff return each time? Explain the distinction between the date the fact applies and the date it was observed. Use the review runner if available. Name what ran and what was read from a receipt.

## 4. Critique search quality

> Pick one recurring KM search. Explain which structured fields are most likely to reduce false matches and design a blinded comparison against current search using near misses. Read the later QA and list two limits that affect your conclusion. State which evidence would justify piloting the design with FMG and which could justify a vocabulary or ontology change.
