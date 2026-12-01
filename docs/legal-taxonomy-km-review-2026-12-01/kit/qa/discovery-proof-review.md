# Independent synthetic proof and discovery challenges

Rerun against the current code with `python sali-complete-candidate/qa/test_discovery_proof_challenges.py` from the workspace root. These fixtures are invented; no holdout or private material was accessed. This is targeted testing, not exhaustive validation.

## Resolved since initial review

The earlier source-parity failures are resolved in the tested revision: a lone opposing motion outcome returns `unverified` with a valid graph; two opposing affirmed motion outcomes return `conflict` with a valid graph; and `assertions: null` returns `unverified` with a valid graph. The proof now accepts explicit `cardinality: single`: opposing affirmed document values then yield `conflict` and pass graph parity. With the default multi cardinality, differing document values can both be supported, so callers must supply correct cardinality where it matters.

## Discovery and remaining boundaries

- Discovery produced zero matches when the work and outcome used different motion IDs, one when both used motion-A through `$motion`, zero for the wrong firm, and zero when an affirmed contradictory motion outcome was added. This demonstrates the tested join and conflict behavior, not all possible relationships.
- Two affirmed display values for one subject returned two matches, Alice and Bob. Displays currently have multi-valued proof semantics; discovery does not offer a cardinality setting. This can be appropriate for aliases but does not establish a unique canonical display. If uniqueness is a product requirement, model and validate that explicitly.
- A direct proof AND over two different resource IDs returned `verified`. This means both specified requirements are supported; it does not by itself establish a same-motion relationship. Discovery's shared variables supply such a join when requested, and callers should use them for relationship claims.
- An assertion for client-A/motion-A/granted passed when its reviewed surfaces and quoted text named client-B/motion-B/denied. This is consistent with the explicitly declared caller-trust boundary: anchor checks do not validate canonical-to-surface identity mappings or assertion meaning. Avoid representing this check as independent verification of identity or outcome semantics.

## Other controls observed

The baseline verified and passed graph parity. Restricted access, unreviewed/non-synthetic source, future effective or observed dates, expired interval, changed source version, wrong proceeding, missing quote, mismatched assertion subject/resource, and invalid status each prevented verification. Empty OR raised `ValueError`. Direct graph substitutions of source and source version were rejected. No new critical defect was found in these targeted tests.

## Order example: independent mutation check

The corrected baseline selected `order-source` and cited the exact O1 quote naming M1 and its grant; the proof and graph agreed, JSONL round-tripped, and revoking either `order-source` or the separate `motion-source` blocked citation. Replacing the separate motion record and assertion with M2 while leaving the request for M1 returned `unverified`, with graph parity.

A further synthetic mutation exposes a remaining boundary: change only `order-source` text and both document assertion quotes from `grants motion M1` to `denies motion M1`, while retaining the separate `motion-source` assertion that M1 was granted. The full structured proof still returns `verified` and the graph validates. The order-to-motion assertion establishes the relationship but does not encode the selected order's disposition; the independent motion outcome comes from another source. Thus the cited order can contradict that outcome without failing the proof. Require an explicitly reviewed, order-sourced outcome and enforce that the selected order itself supplies it; add this negative fixture. All source identity and assertion semantics remain caller-trusted.

### Retest after example repair

The issue above was reproduced against the earlier example and is resolved for the tested flow. With the revised fixture and selection, an affirmed reviewed outcome and the order-to-motion relationship must share the same source, version, and exact anchored span. Independent synthetic mutations produced:

- Missing order-sourced outcome: the scope-wide proof remains `verified` because the separate motion record supports the outcome, but order selection is blocked.
- Order-sourced reviewed denial opposing the separate grant: proof is `conflict`, graph parity passes, and selection is blocked.
- Order rewritten for motion M2 with the same client and negligent-security issue: the M1 request is `unverified`, graph parity passes, and selection is blocked.
- Baseline citation reconstructed from `order-source` offsets as “The written order O1 for Shore Hotel decides motion M1 on negligent security and grants motion M1.” Its SHA-256 matched the citation. The demonstration confirmed JSONL replay, graph parity, and blocked citation after revocation of either the selected source or the distinct motion source.

These checks bind the selected source span to caller-reviewed relationship and outcome assertions; they do not independently determine semantic truth or authenticate the documents. The generic scope-wide proof alone does not require its supporting assertions to come from the selected order; that additional check belongs to this example's selection step.
