# Find a legal matter by practice, geography and forum

This is the research and QA entry point for the optional FMG practice-depth reference. Start with the search a lawyer or KM professional wants to run. A city can be the incident site, a client address, a courthouse location or an arbitration seat. Each describes a different property of the matter.

**For a reviewer:** [how we handle breakdowns](public-qa/EXCEPTIONS.md) · [actual failures and remedies](public-qa/EXCEPTION-REGISTER.md) · [public sources for all 49 groups](public-qa/practice-sources/README.md) · [candidate proof fix](public-qa/fix-candidate/REVIEW-CANDIDATE.md).

The [QA assignments and independent checks](QA-ROUTING.md) identify which workers built, challenged and replayed each part.

The nationwide coverage checks (external input omitted; original reference: `coverage-campaign/README.md`) show the current local results for all 56 jurisdictions, practice groups, ordered proceeding facts, legal communications, and the source gaps still open. Each run links to its inputs and detailed results.

## Which part answers my question?

| Question | Start here |
| --- | --- |
| Which searches did the practices contribute? | [147 practice questions and original retrieval results](../GROUPS.md) and [three sample overlays with their queries](scenarios/README.md) |
| Which legal and noncourt bodies could matter? | [49-group practice and agency guide](../courts/PRACTICE-ENTITIES.md), [56 jurisdiction profiles](../courts/JURISDICTIONS.md), [court levels and gaps](../courts/COURT-LEVELS.md) and [named federal inventory](../courts/FEDERAL-ROSTER.md) |
| Where can a state or local agency occur in a search? | [315 geographically scoped source leads](authority-index.json), [worked examples](local-evidence/MATRIX.md) and EEOC area tests (external input omitted; original reference: `eeoc/README.md`) |
| Which counties or municipalities may be referenced? | Census inventory and relationship sources (external input omitted; original reference: `geography/README.md`), 2026 geography changes (external input omitted; original reference: `geography/latest_2026/README.md`) and [per-jurisdiction counts](coverage-by-jurisdiction.csv) |
| Which IDs interoperate with SALI? | [Pinned SALI findings](sali/SALI.md), [crosswalk decisions](sali/crosswalk.json), [three role distinctions](sali/ROLE-EXAMPLES.md) and lexical screening (external input omitted; original reference: `sali/screening/`) |
| What happens when a user asks for a real search? | Filters and exports (external input omitted; original reference: `engine/README.md`), [public evidence QA](public-qa/README.md), independent geographic challenge (external input omitted; original reference: `independent/report.md`) and [offline execution logs](QA-REPLAY.json) |

## How the combinations work

The 2020 Census source supplies compatible identifiers and explicit place–county intersections. The legal profiles cover the 50 states, DC and five inhabited territories. The three source rows for the U.S. Minor Outlying Islands have no legal profile here. An independent city may itself be a county equivalent. A Census-designated place may help locate an incident while having no incorporated municipality of that name. Some county subdivisions are functioning local governments. The native geography file retains the class and function codes.

The 49 practice sections and teams share 22 noncourt families. Those families contain 53 distinct family–item pairs, including documents, procedural activities and mixed terms. The practice research selected 270 group–family–item links. For each link, choose one location record and one of five roles. A second index uses an explicit place–county pair. These are overlapping views of the same research design.

| Geography basis | Records | Candidate questions using the listed links and all five roles |
| --- | ---: | ---: |
| Individually identified location | 72,117 | 97,357,950 |
| Explicit Census place–county intersection | 33,618 | 45,384,300 |

Every tuple has a reproducible rank. An unrestricted exploratory mode admits group and family pairs absent from the practice research. A number identifies a *possible question* such as whether a document exists in a proceeding. It contributes zero evidence that a filing occurred, a particular court has jurisdiction or a client retained a firm. [Ordinal specification and input hashes](query-index.json) · Independent review (external input omitted; original reference: `independent/index-check.md`) · Pair validation (external input omitted; original reference: `independent/place-county-check.md`)

**Example.** Fanning Springs, Florida intersects Gilchrist and Levy counties in the pinned geography. A synthetic crash identified only as “in Fanning Springs” can be found by city. Keep the specific incident county unresolved until the address or another source supports it. A lawsuit about the crash may be filed elsewhere. A state agency's geographic coverage and a firm's filing or appearance each need their own evidence. [Census place-by-county methodology](https://www.census.gov/library/reference/code-lists/ansi.2020.html)

## Reproduce the work

From the task workspace, the following commands decode one multi-county example, list statewide insurance regulator evidence for Florida, and rerun the offline packet checks.

```powershell
python -B fmg-search-simulation/permutations/query_index.py --geography-basis place-county --show 23780
python -B fmg-search-simulation/permutations/authority_index.py --jurisdiction FL --subject insurance-regulator
python -B fmg-search-simulation/permutations/replay_packet.py
```

## Expansion plan and release decision

1. **Evidence.** Version the geography, authority, SALI and FMG mappings independently. Check same-name places, reorganization dates, unincorporated areas, named agency programs and county-spanning courts. Retain a source and a date for any asserted relationship. The 2026 Gazetteer update still needs a verified same-vintage place–county source before using those joins.
2. **Testing.** Select the questions that matter most to KM. Include cases that should match, near misses, incomplete documents, disputed evidence and a positive from a different practice. Use public files for observable facts and synthetic records for confidential or counterfactual conditions. Hold related cases and appeals together. [Evaluation design](public-qa/VALIDATION-DESIGN.md)
3. **Repair.** Reproduce and correct the common source, evidence, schema or search rule when appropriate. Check all consumers of that rule. Document exceptions limited by jurisdiction, procedural posture or time. [Decision procedure](public-qa/EXCEPTIONS.md)
4. **Promotion.** A practice reviewer adjudicates disputed legal meanings and representation evidence. KM reviews actual search utility and false positives. A systems reviewer checks access, compatibility and rollback before any promotion. The candidate here is suitable for that review. Current geographic tables, partial court inventories, public labels and synthetic results do not establish complete production coverage.
