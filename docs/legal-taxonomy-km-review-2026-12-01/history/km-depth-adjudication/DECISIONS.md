# Claude vocabulary review and incorporation decision

Reviewed against the 47-term optional preview on November 25, 2026. The files beside this note define a separate, proposed 53-term vocabulary. The published candidate and the 47-term preview remain the review baseline. Inclusion in this draft is a decision to test a term with KM and practice reviewers.

## Verify the evidence

- The 12 files named in Claude's seal matched their hashes. Running `compare.py` and `summarize.py` on a scratch copy reproduced the supplied results for all 18 configurations.
- With the pinned SALI LMSS OWL available and its checksum verified, all 55 tests in the original reference slice passed. The prior six failures and errors reproduced in Claude's environment were reported as missing the OWL dependency.
- Across 18 queries expressible by both vocabularies in the tags-only arm, the preview model labeling found 50 of 57 relevant record-query pairs and produced 12 false inclusions. The full 63-term proposal found 49 and produced three false inclusions. These numbers describe a single model run per vocabulary, using relevance judgments from the proposal author. The comparisons also depend on the author's fallback rules.
- The 53-term shortlist composes with the existing vocabulary validator, inherits all 47 exact term records, and reproduces the 25 development query expectations. The six-query shortlist check reuses supplied synthetic tags. It does not measure model labeling with the revised definitions. See [shortlist checks](checks.json) and [Claude's full source report](../km-depth-review-claude/REPORT.md).

## All 16 proposals

| Proposed term | Decision | Reason |
| --- | --- | --- |
| Negligent retention or supervision | Draft with revised scope | Scope to drivers after hiring or engagement, including alleged deficient training. With entrustment, the bundled trucking query kept five matches and dropped five false inclusions in the supplied-tag replay. |
| Negligent entrustment | Draft | Express the duty alleged against the person supplying the instrumentality. Keep a vicarious liability allegation distinct. |
| Bodily injury from a physical premises condition | Draft with revised scope | Require an evidenced physical condition and bodily injury allegation. The narrow query dropped one property-damage false inclusion and missed one loosely tagged mixed fire record. A broad discovery route remains useful for records with generic tags. |
| Bad-faith failure to settle within policy limits | Draft with revised scope | Narrow the definition to an allegation of bad faith so the broader bad-faith link is justified. The sample kept the failure-to-settle record without sweeping in a delay-only allegation. Jurisdiction-specific duties and elements belong in practice review. |
| Insurance agent or broker liability | Draft | Enables producer-specific issue search. Industry and practice tags can reflect the separately evidenced work. The example is thin. |
| Privacy and security compliance program work | Draft | Separates program design and preparedness from response to an actual incident. FMG describes the distinction directly and Claude's synthetic contrast is thin. |
| Duty to indemnify | Defer pending crosswalk | Already represented as an issue in the coverage contract. A retrieval projection should point to the relevant engagement and source without implying that a position is an established obligation. |
| Sovereign or governmental immunity | Queue for practice review | Useful distinction from qualified immunity. Confirm treatment of federal, state and local doctrines before combining labels broadly. |
| Employment discrimination or harassment | Queue for practice review | Decide whether distinct search needs warrant separate discrimination and harassment terms. Test overlapping and retaliation-only allegations. |
| Employment retaliation | Queue for practice review | Useful candidate that can coexist with wage and hour. Add independent examples with varying protected activities and procedural posture. |
| False Claims Act liability | Queue for practice review | Useful cross-practice issue. Pin the definition's statutory scope and test claims and investigations separately. |
| Online tracking privacy claim | Queue for practice review | Useful distinction from breach response. Test claimed interception, unauthorized disclosure and ordinary analytics cases. |
| Federal motor-carrier preemption | Hold for legal scope | The source concerns a narrower freight-broker issue. Verify the precise reach and label against primary legal materials. |
| Alcohol service liability | Hold for legal scope | Establish intended scope and jurisdictional variation before assigning a general definition or broader relation. |
| Civil human trafficking liability | Hold for stronger sources | FMG's public practice title supports relevance. It does not establish the proposed legal elements. |
| Public policy advocacy | Hold for source and practice review | The access and monitoring source does not support the full drafting, comments and testimony definition. Keep advocacy and monitoring conceptually distinct. |

All existing preview records are inherited verbatim. Preserve the freight-carrier-selection and public-policy-monitoring wording and the premises-security source. A driver-hiring note may cross-reference the new sibling later. The securities-arbitration label still needs a separate decision about search aliases and forum.

## Schema finding

Claude's simulated role filter matches a synthetic engagement with two represented clients if one client is a broker and a different client faces the searched claim. Its two conditions can be satisfied by different parties. The executed counterexample is in [checks.json](checks.json). It is a defect in the experimental harness as evidence for the proposed schema. The published schema has no claim-to-party relation, so the test does not establish a defect in its existing role lookup.

For future searches, bind the issue assertion, represented party and counsel to the same party ID and engagement, with proceeding and date when applicable. Retain the separation of payer and client. Test incomplete role evidence and opposite-party assertions as explicit cases. Tag scoped allegations as such and use evidence-linked relations to query whose allegation it is and against whom it was made. Carry this schema proposal separately for review.

## Public pages checked for the shortlist

- [FMG trucking claims discussion](https://www.fmglaw.com/news/a-double-edged-sword-the-defense-of-trucking-claims-in-the-aftermath-of-the-eld-mandate/) supports the practical distinction among hiring, retention, supervision and entrustment.
- [FMG Tort & Catastrophic Liability](https://www.fmglaw.com/practices/tort-catastrophic-liability/) gives a premises liability context and examples.
- [FMG Insurance Coverage & Extra-Contractual Liability](https://www.fmglaw.com/practices/insurance-coverage-and-extra-contractual-liability/) describes coverage and insurer bad-faith work and reports a producer-liability example. It supplies practice context. Applicable legal definitions and elements require authority and review.
- [FMG Compliance & Cyber Risk Management](https://www.fmglaw.com/practices/data-security-privacy-technology/compliance-and-data-breach-preparedness/) identifies proactive policy design, training and tabletop exercises.

The shortlist is stored in [option JSON](shortlist-option.json) and [source ledger](shortlist-research.json).
