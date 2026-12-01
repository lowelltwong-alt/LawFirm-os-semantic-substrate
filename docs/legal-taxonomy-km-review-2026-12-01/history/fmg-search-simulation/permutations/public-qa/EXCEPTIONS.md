# What to do when a matter search breaks

## Record enough to repeat the decision

Give a new exception a permanent ID in the [source register](exception-evidence.json). Capture the facts below at first observation, including uncertainty. A person outside the original review should be able to open the material, find the same passage or record, run the example and understand the decision.

| Preserve | What a future reviewer needs |
| --- | --- |
| The search | Record the user’s actual question, the facet and relationship at issue, effective period, knowledge cutoff, and expected and observed results. Include the affected query, claim, party, proceeding or test IDs when applicable. |
| The source | Record the publisher or fixture author, title, release, date, original URL or approved restricted record identifier, retrieval date and exact pinpoint. A page, paragraph, docket entry, dataset row and field, or fixture and evidence ID lets the reader check the assertion. Separate the primary material, any extracted representation, and the reviewer’s inference. |
| What was retained | Preserve SHA-256 and byte size for retained local evidence, using paths relative to the package root specified in the register. Mark a missing first-run code hash, an unavailable original, a mutable webpage or an excerpt explicitly. For compressed or converted files, identify which version each digest describes. Record source access and reuse limits. |
| The test and decision | Capture the smallest reproducer, the original result or error, a nearby case that should still work, the commands or manual checks, and the code or data revision. Preserve the first expectation and subsequent results separately. State whether the fix belongs in a shared rule, a scoped mapping, an answer key or reviewer guidance. |
| Ownership and lifecycle | Record the disposition, affected searches, unresolved questions, functional reviewer, actual reviewer or approval only if evidenced, and the condition for retest. On a new edition or contrary evidence add a dated follow-up referencing the existing ID, prior digest and decision. Retain the earlier receipt when changing a pin. |

Use fictional inputs for shareable regressions. For confidential material, use the authorized record identifier, restricted locator and access owner. Keep the document and sensitive text inside the approved system. A public docket, a firm's service label and a model-suggested annotation each require their own source attribution.

After reviewing a new record and its source bytes, run `python -B verify_exception_evidence.py --render` from this folder. Review the diff, then run `python -B verify_exception_evidence.py`. The renderer does not regenerate source digests. Manually revisit any externally hosted original identified as unarchived in its card.

Start with the search a practitioner actually tried. Save the smallest example that reproduces the result, plus a similar example that should still work. Identify the specific assertion that failed. A docket can establish a filing while leaving the payer or client unknown.

| Observation | Immediate behavior | Repair and owner |
| --- | --- | --- |
| The source is silent, withheld or contradictory | Return unknown on that field and keep supported fields searchable. Preserve competing assertions and dates. | The evidence reviewer identifies the document that would resolve the field. Source silence alone requires no vocabulary change. |
| The software joined the wrong client, court, proceeding, document or time period | Withhold the affected match. Save the failing query, evidence IDs and a valid positive control. | The engineer repairs the shared join or evidence rule. Replay other practice areas that use the same code and every supported input format. |
| A local term or court name is valid for a particular time and place | Save the original label and its source. Keep the broad supported tag. | A local source reviewer proposes a jurisdiction- and date-qualified alias or mapping. Use an explicit relationship for split, merged or multi-county entities. |
| Two fundamentally different things share a field or term | Keep the input verbatim and flag the distinction. | KM reviews the common facet or relationship across the vocabulary. For example, distinguish a hearing, a hearing notice, a signed order and an adjudicated outcome. Test siblings such as mediation, arbitration and administrative review. |
| A practitioner needs a more specific concept | Keep the supported broader concept and record the missing search. | KM and a practice reviewer examine the definition, exclusions, near misses and retrieval benefit. A supported local extension can serve as the MVP. A stable identifier whose meaning would change needs versioning, crosswalk and migration review. |
| The expected answer was wrong, or the question has two defensible readings | Preserve the locked original key. Record the ambiguity or adjudicated correction separately. | An independent reviewer checks the source, revises the rubric prospectively and supplies a fresh blind example. The reused example becomes a regression. |
| The result could cross an access boundary or falsely claim representation | Suppress the sensitive result or unsupported role; broad non-sensitive results may still be shown. | Escalate to the designated access or legal reviewer before enabling that path. Use synthetic tenant and co-client controls for replay. |

## Choose the smallest change that fixes the class of error

1. **Reproduce.** Record dataset and code hashes, query, actual result, expected result, evidence span, effective date and confidence in the expectation. Keep protected or identifying content in its authorized location. Share a synthetic reproducer where possible.
2. **Find the common cause.** Check the source record, gold label, ontology, crosswalk, labeler, retrieval predicates and display in that order where applicable. List all readers and writers of the faulty field. One high-consequence finding can justify a shared correction even with no second observed incident.
3. **Contain.** Withhold only the unsupported assertion. An optional rule or scoped overlay is a useful MVP when the evidence supports that narrow scope. A broad rule requires evidence that it generalizes.
4. **Test the repair.** Save the failing baseline first. Then run the original case, a true positive, a plausible wrong match, an unknown, and a sibling from another practice or forum. Re-run existing fixtures and report regressions. Preserve the original holdout; after reuse, reserve unseen cases for evaluation.
5. **Review and release.** Record the responsible reviewer, decision, affected IDs and interfaces, version, rollback and outstanding limitations. Revalidate dependent mappings and compare actual result IDs on known queries. An ambiguous legal meaning stays provisional until a qualified practice reviewer resolves it.

The actionable outcomes are **verified local fix**, **reviewable shared fix**, **source or test correction**, **documented limitation**, or **open with an owner and evidence needed**. A passing synthetic test closes its particular reproduction; broader claims need their own evidence.

## Minimal issue record

| Field | What to record |
| --- | --- |
| Trigger | Query, affected user or workflow, and observed impact |
| Evidence | Public source and pinpoint or synthetic fixture, as-of date, input version, actual and expected result |
| Diagnosis | Error class, missing facts, plausible alternative explanations and similar fields/groups |
| Decision | Narrowest justified fix, owner, affected identifiers and downstream consuming systems |
| Proof | Before/after test receipts, protected positive and negative controls, blind check, remaining exception |
| Release | Review status, candidate version, reversibility, migration needed and prior result retained |

See the [worked exception register](EXCEPTION-REGISTER.md), independent review (external input omitted; original reference: `../independent/report.md`), and [proposed public validation design](VALIDATION-DESIGN.md).
