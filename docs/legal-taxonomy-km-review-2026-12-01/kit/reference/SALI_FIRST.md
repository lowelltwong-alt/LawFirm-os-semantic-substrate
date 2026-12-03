# SALI-first taxonomy preview 0.3.0

This guide records the initial prototype. Start with the [current build overview](../README.md) and the [later migration review](../coverage/legacy-migration-review.json) for updated scope and counts.

The preview makes the pinned SALI source the standard vocabulary. It indexes 10,480 named classes with labels. The synthetic matter-search demonstration currently connects two of those identifiers to the existing example assignments. The existing source codes and engagement facts remain available for comparison. It accounts for all 22 existing local vocabulary entries. The [decision record](sali-first.profile.json) marks 2 direct reuse candidates, 2 retained local search extensions, and 18 entries that need review before automatic mapping.

## Try one search

The fictional hotel liability defense has a transcript tag. A separate coverage proceeding from the same incident has a deposition event tag. The SALI document and event identifiers return different engagements. The engagement evidence also identifies who retained counsel and who paid. The [worked records](worked-matters.json) give the original evidence.

SALI already has a Negligent Security on Property term. A broader premises label alone is insufficient evidence for that claim. See the [read-only catalog and search example](sali_first.py.txt).

## Use the pinned source

The preview uses SALI v2.0.0 at commit `3f14749f5f24b207d6e8314443f02f6409ae8547`. This follows the baseline pin for a reproducible comparison. The file is verified before parsing. [Official release](https://github.com/sali-legal/LMSS/releases/tag/v2.0.0) · [Exact source and license links](sali-alignment.proposed.json).

From this folder, use Python 3.12 and the baseline's jsonschema dependency:

```text
python -B sali_first.py --sali-owl /path/to/LMSS.owl
python -B verify_review.py --sali-owl /path/to/LMSS.owl
```

## Review boundary

Use the term, legal facet, and source evidence together. Preserve legacy IDs and original assignments. A direct match in this synthetic draft is an operational proposal. Legal review remains required before broader adoption. The current preview indexes named top-level OWL classes with labels. It only projects legacy assignments when the release-compatible mapping is enabled. It retains two insurance coverage rollups for synthetic compatibility while a reviewer tests whether a newer SALI release or a combination of existing fields can replace them. Check the terms of the exact SALI distribution before sharing derived vocabulary files.
