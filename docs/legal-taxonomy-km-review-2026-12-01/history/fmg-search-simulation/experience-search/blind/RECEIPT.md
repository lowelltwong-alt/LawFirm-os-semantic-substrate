# Blind benchmark receipt

Before candidate code, predictions or group ranks were inspected, the reviewer sealed 20 synthetic records and 12 practitioner questions across premises, employment and transportation. Input SHA-256 `2BCA7A11BD3D1C4D3803F527518C6ABCF0B52A71953F733AFE3108A5DF764821`; SPEC SHA-256 `0F9A99CB828582E75F9374A7BAA7B69E03DBF2B05F6A986D6D1535404E47CDA8`; independent KEY SHA-256 `52B5D900DA644E1CF01AE9EE6B96944BE8A8BA4C71D51FC2842645AF17708D89`. Each record has case, claim, party, firm, engagement, proceeding and evidence identifiers, effective intervals and as-known dates. It includes active/completed, defended/asserted counterclaim, co-client other/same target, payer-only, future knowledge, disputed and no-overlap controls. This is a finite closed-world structured-fact set, not production recall, extraction or verification of actual documents; co-client background is expressly not an additional evidenced representation.

Neutral SPEC.md and input.json were shared with the adapter implementer `/root/combination_engine`, not the candidate coder. KEY.json was provided only by path to independent grader `/root/geography_inventory`; no answer sets were sent to implementer. Candidate/adapter must be frozen before grades. Synthetic facts may be mapped to test-only attestations, with no claim of human review, plus a separate unannotated abstention path.

The frozen projection was subsequently graded as described below.

## Frozen projection comparison

The adapter froze `evaluation/preflight.json` SHA-256 24119A8284B793CF8F08C7DBB1B94BB02D07D02F800C4E89E0D9EAD35DF56EA5 before grading. Reviewer independently compared its `projection_predictions` against KEY.json: 2/12 exact (Q09, Q10). Completed R02, R11 and R15 are omitted in affected queries, while other mismatches include conflation of claim type or direction. This is a point-in-time projection under the full neutral question key; it is neither an actual old nor new API result and must not be presented as either. Both verified APIs were N/A on this corpus as supplied because its evidence types are not native. The separate native cohort evaluates executable APIs with different cases and questions.

