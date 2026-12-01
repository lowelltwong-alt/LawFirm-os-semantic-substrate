# Civil matter scenario overlays

A separate, offline scratch entry point joins the 49 authored practice groups, their 147 original scenario questions and their 196 original synthetic matters to a selected Census 2020 ID. Each selected question is paired with all four home-group matters as candidate context; no pair is presented as a relevant answer. Intent is the author's routine, unusual, or confusable scenario type. Native tags come from [record-tags.json](../../record-tags.json); they are prior synthetic annotations, not independently validated facts or new labels. Original [replay scores](../../scores.json) are unchanged and remain separate.

The location is an explicitly hypothetical overlay, not a statement that any described matter, practice, incident, client, or activity exists there. Place–county joins use the supplied 2020 Census relationship table, may be many-to-many, and do not establish present boundaries, legal venue or court jurisdiction. See geography documentation (external input omitted; original reference: `../geography/README.md`). No group–geography applicability is inferred. Counts count cross-product rows, not cases, relevance judgments or validated questions.

From workspace root, examples using a 2020 municipality ID:

```powershell
python fmg-search-simulation/permutations/scenarios/generate.py --group 74 --location-id census2020:place:1221850 --intent unusual --limit 1
python fmg-search-simulation/permutations/scenarios/generate.py --group 40 --county-id census2020:county:12041 --count
python fmg-search-simulation/permutations/scenarios/generate.py --group 36 --location-id census2020:place:1221850 --tag practice-insurance --limit 2
python -m unittest discover -s fmg-search-simulation/permutations/scenarios -v
```

Group IDs: 40 Tort & Catastrophic Liability, 74 Transportation, 36 Insurance Coverage & Extra-Contractual Liability. Other exact IDs and names are in [GROUPS.md](../../GROUPS.md). Exact IDs are required; a county selection uses its explicit relationships to select places, including multi-county places. Use `--intent` to select routine, unusual or confusable; `--tag` filters only the existing matter tags. Unknown IDs/tags fail, while a valid filter with no rows returns none. Output is JSON Lines, bounded by `--limit` (default 12, maximum 100,000); `--count` counts without emitting rows. [Three generated examples](sample.json) include routine, unusual and confusable intents. Their individual query–matter pairs are not relevance labels.
