# Pre-freeze quality check

Decision: accept these inputs as a synthetic retrieval regression and challenge corpus, subject to independent relevance judgment and the limitations below. They do not establish representative FMG matter mix, frequency, legal outcomes, or attorney-validated relevance.

Input SHA-256 at inspection:

- `authors/even.json`: `70F29D8C3611C74DDB592C44F75E0512A9C97E05927BBCD5319BF2821843BE8F`
- `authors/odd.json`: `08DA6F4036D6B01D182B812C7A88D2FF8C6C17C1D5EDBB313BE956EFCF9A762B`

The current drafts contain 25 even and 24 odd groups. The even file now has an `edge_basis` for every group; the odd file has the same field. The revised odd examples generally test practice-specific roles or stages instead of the previously identified unrelated third questions. The even appellate example now specifies a loss and appeal, and the government-advisory queries describe distinct tasks. No specific factual error found in this spot check requires another edit before sealing.

Limits: Edge notes describe useful less-usual dimensions and source scope; they do not prove statistical rarity. The corpus is authored, short, and uneven in detail, with some conspicuous negations. Odd group 71 has near-duplicate hospitality trafficking questions; odd group 61 includes similar IP licensing examples; odd group 43's broad pre-claim question may also match the specific complaint matter. Other overlaps may exist across groups. Reviewers should independently judge the actual pool, including overlaps, ambiguous records, and sampled nonretrieved matters, instead of treating author keys or all other records as established negatives. These are limitations on interpretation, not failures of deterministic execution.

Spot-checked public FMG pages for accountants, aviation, life sciences, and transactional risks support the general practice topics; they do not validate these fictional cases or their prevalence. This was a pre-freeze content check, not a full source-by-source legal review or post-scoring audit. Recheck the hashes immediately at sealing and record any later changes separately.
