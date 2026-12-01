# Before/after comparison prediction lock

Frozen before running the following planned comparison. Use the preregistered freight-broker synthetic `actual-broker` fixture, whose existing representation explicitly provides subtype, and the same packet and evidence for both APIs. One query window contains the day of the 2026-02-01 defense. Expected IDs under correctly supported data:

- Active original, endpoint and experience: old `actual-broker`; new claim `c`.
- Completed original: endpoint after completion old empty; historical window new `c`, if supported end evidence and dates are available. Repeated as-of old during the active window should find `actual-broker`.
- Defendant original plus its own counterclaim: expected new `c`; old role logic can suppress where simultaneous plaintiff/defendant capacities are encoded.
- Plaintiff defending a counterclaim: new returns the counterclaim if explicitly represented as a directed defended claim; old role logic may suppress dual roles.
- Assertion without defended claim, payer-only or irrelevant party: new empty; old must not imply representation from payer status. Prior role search consumes role/assertion rather than the new directed-claim object, so comparisons are scope-approximate, not identical ground truth.

Do not infer any subtype for the independent 20-case benchmark. Query result identities are engagement for old API and claim for new; do not compare them as interchangeable entities. Keep this lock unchanged when recording actual runs.
