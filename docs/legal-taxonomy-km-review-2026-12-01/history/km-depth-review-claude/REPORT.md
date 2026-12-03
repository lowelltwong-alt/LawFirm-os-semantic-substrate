# KM review: deeper matter-finding vocabulary (km-review-claude-1)

Reviewer: Claude (claude-opus-5-5), acting as an independent legal KM and taxonomy reviewer. Date: 2026-11-25.
Status: evidence and recommendations for Codex to adopt, revise, defer or reject. Nothing here is adopted or canonical. All matters are synthetic, all sources are public, and no attorney reviewed any of it.

**How to read the evidence labels.**

| Label | Meaning |
|---|---|
| executed | The claim comes from a held-out query run. The query has 3 or more relevant records, or the runs show a measured difference in false inclusions. |
| executed-thin | The query has only 1–2 relevant records. The run shows the search becomes expressible and excludes one hard negative. It is not a ranking result. |
| observed | Seen in how the blind labelers behaved, not in a controlled contrast. |
| hypothesis | Reasoned from the sources or the schema, but not tested. |
| not-exercised | No holdout query touches the term. It is kept by default. |

**Abbreviations used below.** FI means a false inclusion. P is precision and R is recall. `a/b` means a hits out of b relevant records. "expr" counts the queries a vocabulary can express at all.

## 1. Files accessed, versions and public sources

**Package used.** I used the extracted folder `[LOCAL_PATH_REDACTED]` (37 files; not a git repository). I did not use the ZIP or GitHub.
- All experiments ran on a scratch copy of the folder.
- I took a sha256 manifest of the source folder before any run and compared it again at the end; the source folder is unchanged.

**Files I read.**
- Read in full:
  - in the package root: `README.md`, `review/KM_REVIEW.md` and `review/ai/START_HERE.md`;
  - in `examples/slices/04-legal-taxonomy-reference`: `README.md`, `practice-vocabulary.json` and `engagement.schema.json`;
  - in `optional_depth`: `README.md`, `option.py`, `evaluate.py`, `test_depth.py`, `QA.md`, `terms.json`, `research.json`, `examples.json` and `qa/semantic-correction.json`.
- Read in part: `interop.py` (the `Vocabulary` class only).
- Not read: `worked-matters.json`, `fictional-firm-crosswalk.json`, the rest of `interop.py`, `engagement.py`, `release.py`, `sali-alignment.proposed.json`, `practice-extension.example.json`, `review/ai/QA.md`, `PROMPTS.md`, `RETRIEVAL_RESEARCH.md`, the other `qa/*.json` files and `unittests.txt`. My findings make no claim about the files I did not read.

**Versions.**
- **Base vocabulary:** version 0.1.1, 22 concepts. Git blob 737116c36033a800e4cce77dc80da564e9a6b4b3; `load_vocabulary` checks this blob on every run, and the check passed.
- **Base commit:** d425ccee91c386e1fb9c6b6140b72fd82c7de6b2, as recorded in the package. I did not check it against GitHub.
- **Codex preview:** 0.1.1+depth.2, which adds 25 terms for 47 concepts in total.
- **My proposal:** option `km-review-claude-1`, version 0.1.1+depth.2.kmr.1, 63 concepts. It contains Codex's 25 terms (4 of them with revised text) plus 16 new terms. I composed it with Codex's own `compose()`, which ran clean.

**Environment.** Python 3.12.10 and jsonschema 4.26.0 on Windows 11. Every command ran with `python -E -B`. I added `-E` beyond your `-B` so that PYTHON* environment variables could not affect imports.

**SALI.** The package pins SALI LMSS v2.0.0 at commit 3f14749f5f24b207d6e8314443f02f6409ae8547 (sha256 6bf82a7b85f0ff6863e86e912fff54918303381413cb330217a46742e76d9a04), supplied through `LAWFIRM_TAXONOMY_SALI_OWL`. That file is not available locally, and I did not download it. So this proposal cites no SALI identifiers and claims no SALI equivalence.

**Public sources.**
- **Directory:** https://www.fmglaw.com/service-areas/, accessed 2026-11-25. All 13 practice sections loaded:
  - Appellate Advocacy; Banking & Financial Services; Commercial Litigation / D&O; Construction & Design; Data Security, Privacy & Technology;
  - Government; Government Relations – Freeman Mathis Decisions; Healthcare; Insurance Coverage & Extra-Contractual Liability;
  - Labor & Employment; On-Call / Trial Advocacy; Professional Liability / E&O; Tort & Catastrophic Liability.
- **Limits of the scan:**
  - I did not expand the roughly 35 interdisciplinary team pages.
  - I read four long pages partly through a fetch summary. `depth-tort` is one of them.
  - On the Data Security page, the Tech E&O link points to the privacy-litigation URL.
  - Every source in the table below has an access date of 2026-11-25.

**Public practice labels versus proposed terms.** The table below lists FMG's public page titles and links each one to the terms it motivated. Those titles are marketing headings. They are not FMG's internal matter codes, and FMG's internal codes and search habits are unknown. None of my term IDs claims to reproduce an FMG code.

| Public label (FMG page title) | URL path | What the page shows (observation) | Proposed or existing terms it motivated |
|---|---|---|---|
| Appellate Advocacy | /practices/appellate-advocacy/ | Describes briefs, oral advocacy and cross-practice appeals. | `document-appellate-brief`, `issue-qualified-immunity`, `work-appellate-argument` |
| Banking & Financial Services | /practices/financial-services-and-banking/ | Distinguishes arbitration, litigation and counseling involving financial services professionals. | `practice-securities-arbitration` |
| Commercial Litigation / Directors & Officers | /practices/commercial-litigation-directors-officers/ | Section page lists derivative actions, False Claims Act qui tam suits, restrictive covenants, class actions. | `issue-breach-contract`, `issue-false-claims-act` |
| Construction & Design | /practices/construction-and-design-law/ | Distinguishes design and construction defects and identifies contract preparation and payment work. | `issue-construction-workmanship`, `issue-design-defect`, `work-construction-contract-drafting` |
| Data Security, Privacy & Technology | /practices/data-security-privacy-technology/ | Provides a section route for information security, privacy and technology work. | `issue-tracking-technology-privacy`, `work-breach-notification`, `work-compliance-program`, `work-incident-investigation` |
| Government | /practices/government-law/ | Section page lists qualified immunity, ante litem notice, open records, excessive force, sovereign immunity. | `issue-qualified-immunity`, `issue-sovereign-immunity` |
| Government Relations – Freeman Mathis Decisions | /practices/governmental-relations-freeman-mathis-decisions/ | Section page: legislative and executive relationships and tracking of policy changes; drafting and testimony not mentioned; economic development team. | `work-economic-development`, `work-policy-advocacy`, `work-policy-monitoring` |
| Healthcare | /practices/healthcare/ | Section page lists medical malpractice, long-term care, False Claims Act and anti-kickback, licensing and staff proceedings, payor disputes. | `issue-clinical-credentialing`, `issue-false-claims-act`, `issue-professional-licensure` |
| Insurance Coverage & Extra-Contractual Liability | /practices/insurance-coverage-and-extra-contractual-liability/ | Section page lists bad faith and failure to settle, duty to defend and indemnify, insurer contribution, and agent or broker liability. | `issue-business-interruption`, `issue-claims-handling-bad-faith`, `issue-duty-indemnify`, `issue-failure-to-settle`, `issue-insurance-producer-liability`, `issue-policy-exclusion`, `issue-property-causation` |
| Labor & Employment | /practices/labor-and-employment-law/ | Section page lists Title VII, ADEA, ADA, FMLA, harassment, retaliation, wage and hour, NLRB, workers' compensation. | `issue-employment-discrimination`, `issue-employment-restriction`, `issue-employment-retaliation`, `issue-wage-hour` |
| On-Call / Trial Advocacy | /practices/trial-advocacy-trial-on-call/ | Describes takeover by trial counsel approaching trial and trial preparation roundtables. | `work-trial-takeover` |
| Professional Liability / E&O | /practices/professional-liability-errors-and-omissions/ | Describes professional liability and an alleged legal malpractice example. | `issue-design-defect`, `issue-legal-malpractice` |
| Tort & Catastrophic Liability | /practices/tort-catastrophic-liability/ | Section page lists premises and negligent-security claims, slip-and-fall claims, dram shop and trucking defense (via fetch summary of a long page). | `issue-dram-shop`, `issue-motor-carrier-preemption`, `issue-negligent-carrier-selection`, `issue-negligent-driver-hiring`, `issue-negligent-entrustment`, `issue-negligent-retention-supervision`, `issue-premises-condition`, `issue-premises-security`, `issue-trafficking-liability` |
| Freight broker liability | /business-litigation/a-new-look-at-freight-broker-liability/ | Article dated 2026-09-01: broker negligent-hiring (carrier selection) claims, FAAAA preemption and its safety exception, passive-shipper duty. | `issue-motor-carrier-preemption`, `issue-negligent-carrier-selection` |
| Defense of trucking claims | /news/a-double-edged-sword-the-defense-of-trucking-claims-in-the-aftermath-of-the-eld-mandate/ | Article dated 2017-11-08: negligent hiring, retention or supervision, and entrustment claims against motor carriers; ELD data as evidence. | `issue-negligent-driver-hiring`, `issue-negligent-entrustment`, `issue-negligent-retention-supervision` |
| Property Insurance Coverage | /practices/insurance-coverage-and-extra-contractual-liability/property-insurance-coverage/ | Subpage: first-party property, business interruption, covered cause of loss, bad faith; appraisal not mentioned. | `issue-business-interruption`, `issue-policy-exclusion`, `issue-property-causation` |
| Data Breach & Incident Response | /practices/data-security-privacy-technology/24-7-emergency-data-incident-response/ | Distinguishes investigation, notification, regulatory response and remediation. | `work-breach-notification`, `work-incident-investigation` |
| Employer Restrictive Covenants | /practices/labor-and-employment-law/employer-restrictive-covenants/ | Describes enforceability and employee mobility counseling. | `issue-employment-restriction` |
| Wage & Hour | /practices/labor-and-employment-law/wage-and-hour/ | Identifies wage-and-hour practice and FLSA matters. | `issue-wage-hour` |
| Public profile of Amy Dessel | /lawyers/amy-dessel/ | Lists negligent security and slip-and-fall work as examples within premises liability. | - |
| Retail, Hospitality & Beverage | /practices/tort-catastrophic-liability/retail-hospitality-and-beverage-2/ | Lists dram shop and liquor liability work and hotel clients; does not name slip-and-fall or negligent security. | `issue-dram-shop` |
| Sexual Misconduct & Human Trafficking | /practices/tort-catastrophic-liability/sexual-torts/ | Names human trafficking in the title only; body cites no statute and does not mention hotels. Weak definitional source. | `issue-trafficking-liability` |
| Compliance & Cyber Risk Management | /practices/data-security-privacy-technology/compliance-and-data-breach-preparedness/ | Describes privacy and security policies, training, incident response plans and tabletop exercises. | `work-compliance-program` |
| Data Breach & Privacy | /practices/data-security-privacy-technology/privacy-data-breach-litigation/ | Describes data breach class actions and pixel, session-replay and wiretap claims. | `issue-tracking-technology-privacy` |

## 2. Term-by-term decisions

### 2a. Sixteen new terms

Each term below is listed with:
- its stable ID, facet, broader term, definition, one inclusion and one plausible exclusion;
- its direct source and access date;
- the exact held-out search it improves.

The evidence for each search reads `base gold / blind · preview gold / blind · proposal gold / blind`, measured under the proposed schema. A `-` means the vocabulary cannot express the search.

#### `issue-negligent-retention-supervision` — adopt (executed)

- Facet `issue` · label "Negligent retention or supervision of a worker" · broader `issue-negligence` · source `depth-driver` https://www.fmglaw.com/news/a-double-edged-sword-the-defense-of-trucking-claims-in-the-aftermath-of-the-eld-mandate/ (accessed 2026-11-25)
- Definition: An allegation that an employer or principal failed to use reasonable care in keeping, training or supervising a worker or driver after engagement.
- Inclusion: Plaintiff alleges a carrier kept a driver despite repeated logbook violations.
- Exclusion: Complaint challenges only the initial hiring decision.
- Search Q04 "Transportation matters alleging an employer's own negligence in hiring, retaining, supervising or entrusting a vehicle to a driver." — gold / blind: base 5/5 FI5 / 5/5 FI4 · preview 5/5 FI5 / 5/5 FI5 · proposal 5/5 FI0 / 4/5 FI0
- Why: Without it the preview must widen Q04 to issue-negligence and returns 5 false inclusions; with it, none. The blind proposal miss (t-mixed-broker) comes from the mixed-matter tagging convention, not from this definition.
- Before adopting: Settle scope first: this definition covers any worker or driver, but issue-negligent-driver-hiring covers driving work only. Either narrow this term to drivers or add the generic parent D01.
- Overlaps: Sibling of issue-negligent-driver-hiring and issue-negligent-entrustment under issue-negligence. Vicarious liability (t-vicarious) is deliberately outside it.

#### `issue-negligent-entrustment` — adopt (executed)

- Facet `issue` · label "Negligent entrustment" · broader `issue-negligence` · source `depth-driver` https://www.fmglaw.com/news/a-double-edged-sword-the-defense-of-trucking-claims-in-the-aftermath-of-the-eld-mandate/ (accessed 2026-11-25)
- Definition: An allegation that a party negligently allowed another person to use a vehicle or other dangerous instrumentality.
- Inclusion: Owner lent a tractor-trailer to a driver without a commercial license.
- Exclusion: Employer is sued only as the driver's employer for acts within the course of employment.
- Search Q04 "Transportation matters alleging an employer's own negligence in hiring, retaining, supervising or entrusting a vehicle to a driver." — gold / blind: base 5/5 FI5 / 5/5 FI4 · preview 5/5 FI5 / 5/5 FI5 · proposal 5/5 FI0 / 4/5 FI0
- Why: Same Q04 contrast. Otherwise t-entrust is reachable only through issue-negligence.
- Overlaps: Sibling of driver hiring and retention.

#### `issue-motor-carrier-preemption` — adopt-after-review (executed-thin)

- Facet `issue` · label "Federal motor-carrier preemption" · broader `none` · source `depth-selection` https://www.fmglaw.com/business-litigation/a-new-look-at-freight-broker-liability/ (accessed 2026-11-25)
- Definition: An issue about whether federal law governing motor carrier and broker services preempts a state-law claim, including any safety exception.
- Inclusion: Broker moves to dismiss a negligent-selection claim as preempted.
- Exclusion: Carrier disputes a federal hours-of-service violation on the facts without any preemption argument.
- Search Q06 "Matters where a client raised federal motor-carrier preemption." — gold / blind: base - / - · preview - / - · proposal 1/1 FI0 / 1/1 FI0
- Why: The preview cannot express Q06; the proposal finds its one relevant record.
- Before adopting: Attorney to confirm the label and scope. The source discusses FAAAA preemption of claims against brokers and its safety exception; 'motor-carrier preemption' could be read more broadly.
- Overlaps: A defense issue that co-occurs with issue-negligent-carrier-selection (t-broker-sel); no hierarchy link.

#### `issue-premises-condition` — adopt (executed)

- Facet `issue` · label "Dangerous premises condition injury" · broader `issue-negligence` · source `depth-tort` https://www.fmglaw.com/practices/tort-catastrophic-liability/ (accessed 2026-11-25)
- Definition: An allegation that a physical condition of premises, such as a spill, defect or obstruction, caused bodily injury.
- Inclusion: Customer alleges a fall on spilled liquid in a store aisle.
- Exclusion: Guest alleges an assault enabled by deficient door locks.
- Search Q08 "Defense of bodily-injury claims arising from a premises condition or premises security." — gold / blind: base 4/4 FI1 / 3/4 FI0 · preview 4/4 FI1 / 2/4 FI0 · proposal 3/4 FI0 / 3/4 FI0
- Why: Separates bodily injury from a premises condition from mere property damage on premises: the preview returns p-water for Q08 (1 false inclusion) and the proposal does not. Cost: the proposal misses p-fire-mixed, which carries only generic negligence (counterexample C3).
- Overlaps: Sibling of issue-premises-security; practice-premises stays the practice facet.

#### `issue-dram-shop` — adopt-after-review (executed-thin)

- Facet `issue` · label "Alcohol service liability" · broader `none` · source `kmr-retail` https://www.fmglaw.com/practices/tort-catastrophic-liability/retail-hospitality-and-beverage-2/ (accessed 2026-11-25)
- Definition: A claim that a seller or server of alcohol is liable for harm caused by a patron it served.
- Inclusion: Bar allegedly kept serving a visibly intoxicated patron before a crash.
- Exclusion: Patron slips on a wet bar floor.
- Search Q12 "Alcohol service (dram shop) claims." — gold / blind: base - / - · preview - / - · proposal 1/1 FI0 / 1/1 FI0
- Why: The preview cannot express Q12; one relevant record.
- Before adopting: Attorney to decide whether a broader term fits. None is set because the liability basis (statute or negligence) varies by state.
- Overlaps: Co-occurs with hospitality premises matters; no hierarchy link.

#### `issue-trafficking-liability` — adopt-after-review (executed-thin)

- Facet `issue` · label "Civil human-trafficking liability" · broader `none` · source `kmr-trafficking` https://www.fmglaw.com/practices/tort-catastrophic-liability/sexual-torts/ (accessed 2026-11-25)
- Definition: A civil claim alleging that a defendant participated in or knowingly benefited from human trafficking.
- Inclusion: Hotel operator is alleged to have profited from rooms used for trafficking.
- Exclusion: Guest alleges an assault caused by broken locks with no trafficking allegation.
- Search Q11 "Civil human-trafficking claims against hospitality businesses." — gold / blind: base - / - · preview - / - · proposal 2/2 FI0 / 2/2 FI0
- Why: The preview cannot express Q11; the proposal finds both records, including mixed p-traffick-mixed. Weak source.
- Before adopting: Attorney to write or confirm the definition. The only public source names trafficking in a page title and gives no statute or elements.
- Overlaps: Co-occurs with issue-premises-security (p-traffick-mixed); kept as a sibling, not a child.

#### `issue-duty-indemnify` — adopt (executed-thin)

- Facet `issue` · label "Duty to indemnify" · broader `none` · source `depth-coverage` https://www.fmglaw.com/practices/insurance-coverage-and-extra-contractual-liability/ (accessed 2026-11-25)
- Definition: An issue about an insurer's contractual obligation to pay a covered judgment or settlement.
- Inclusion: Carrier asks whether its policy must pay a judgment entered against its insured.
- Exclusion: Carrier asks only whether it must provide a defense.
- Search Q17 "Disputes about an insurer's duty to indemnify." — gold / blind: base - / - · preview - / - · proposal 1/1 FI0 / 1/1 FI0
- Why: The preview cannot express Q17. The base issue-duty-defend is a sibling, and c-indemnity is not a defense dispute.
- Before adopting: Pair with S5 so the tag and coverage.issue = indemnity cannot disagree.
- Overlaps: Overlaps engagement.schema coverage.issue 'indemnity' (a structured position). Equivalence is uncertain: related, not exact.

#### `issue-failure-to-settle` — adopt (executed-thin)

- Facet `issue` · label "Insurer failure to settle within limits" · broader `issue-claims-handling-bad-faith` · source `depth-coverage` https://www.fmglaw.com/practices/insurance-coverage-and-extra-contractual-liability/ (accessed 2026-11-25)
- Definition: An allegation that an insurer unreasonably failed to accept or pursue a settlement within policy limits.
- Inclusion: Insured alleges the carrier refused a limits demand before an excess verdict.
- Exclusion: Policyholder alleges slow adjustment of its own property claim.
- Search Q15 "Insurer failure-to-settle-within-limits claims." — gold / blind: base - / - · preview 1/1 FI1 / 1/1 FI1 · proposal 1/1 FI0 / 1/1 FI0
- Search Q16 "Insurer bad-faith claims of any kind." — gold / blind: base - / - · preview 2/2 FI0 / 2/2 FI0 · proposal 2/2 FI0 / 2/2 FI0
- Why: The preview falls back to issue-claims-handling-bad-faith and returns c-delay for Q15; the proposal does not. Q16 (any bad faith) still finds both records through the broader link.
- Overlaps: Narrower than issue-claims-handling-bad-faith.

#### `issue-insurance-producer-liability` — adopt (executed-thin)

- Facet `issue` · label "Insurance agent or broker liability" · broader `none` · source `depth-coverage` https://www.fmglaw.com/practices/insurance-coverage-and-extra-contractual-liability/ (accessed 2026-11-25)
- Definition: A claim that an insurance agent or broker breached a duty in procuring, placing or servicing insurance.
- Inclusion: Business owner alleges the agent failed to obtain requested flood coverage.
- Exclusion: Freight broker is sued over its selection of a motor carrier.
- Search Q18 "Claims against insurance agents or brokers." — gold / blind: base - / - · preview - / - · proposal 1/1 FI0 / 1/1 FI0
- Why: The preview cannot express Q18.
- Before adopting: KM to decide the practice placement (practice-professional or practice-insurance). Two of three blind labelers put c-producer under practice-insurance.
- Overlaps: A professional-liability sibling of issue-legal-malpractice, not an insurer-obligation issue.

#### `work-policy-advocacy` — adopt-after-review (executed)

- Facet `work-event` · label "Public policy advocacy" · broader `none` · source `depth-policy` https://www.fmglaw.com/practices/governmental-relations-freeman-mathis-decisions/ (accessed 2026-11-25)
- Definition: Presenting a client's position on an identified public measure to legislators, executive officials or agencies, including proposed language, comments or testimony.
- Inclusion: Counsel drafts amendment language and presents it to a legislative committee.
- Exclusion: Counsel tracks a pending bill and reports its implications without presenting a position.
- Search Q19 "Matters where the firm did substantive public-policy work for a client: drafting, comments, or presenting positions to officials." — gold / blind: base - / - · preview 3/3 FI1 / 1/3 FI1 · proposal 3/3 FI0 / 3/3 FI0
- Search Q20 "Matters tracking identified pending public measures for a specific client." — gold / blind: base - / - · preview 2/2 FI2 / 2/2 FI0 · proposal 2/2 FI0 / 2/2 FI0
- Why: The preview has no advocacy term. Under my sealed fallback (advocacy -> monitoring), gold-tag preview runs return g-monitor for Q19 and g-advocacy and g-comment for Q20. The blind preview labeler did not apply that fallback: it left advocacy untagged, so Q19 found only 1 of 3. The proposal is exact on Q19 and Q20 with gold and blind labels.
- Before adopting: Attorney to confirm the label implies no lobbying-registration conclusion. The public source names legislative and executive relationships and policy tracking, not drafting or testimony, so those inclusion details are unsourced.
- Overlaps: Sibling of work-policy-monitoring; g-track-advocate carries both.

#### `work-compliance-program` — adopt (executed-thin)

- Facet `work-event` · label "Privacy and security compliance program work" · broader `none` · source `kmr-compliance` https://www.fmglaw.com/practices/data-security-privacy-technology/compliance-and-data-breach-preparedness/ (accessed 2026-11-25)
- Definition: Designing or revising an organization's privacy or data-security policies, procedures, training or incident response plans outside a specific incident.
- Inclusion: Counsel builds an incident response plan and runs a tabletop exercise.
- Exclusion: Counsel coordinates forensic investigation of an actual intrusion.
- Search Q21 "Privacy or security compliance program work with no active incident." — gold / blind: base - / - · preview - / - · proposal 1/1 FI0 / 1/1 FI0
- Why: The preview cannot express Q21. Hard negative g-forensics (an actual incident) is excluded.
- Before adopting: Map to an engagement service value (S4).
- Overlaps: Distinct from work-incident-investigation and work-breach-notification, which require an actual incident.

#### `issue-sovereign-immunity` — adopt (executed-thin)

- Facet `issue` · label "Sovereign or governmental immunity" · broader `none` · source `depth-gov` https://www.fmglaw.com/practices/government-law/ (accessed 2026-11-25)
- Definition: An issue about whether a public entity's immunity from suit or liability bars a claim.
- Inclusion: County moves to dismiss a road-defect claim on sovereign immunity.
- Exclusion: Individual officer asserts qualified immunity.
- Search Q22 "Sovereign or governmental immunity defenses." — gold / blind: base - / - · preview - / - · proposal 1/1 FI0 / 1/1 FI0
- Why: The preview cannot express Q22. Hard negative o-qi (qualified immunity) is excluded.
- Overlaps: Sibling of issue-qualified-immunity. A shared immunity-defense parent is untested.

#### `issue-employment-discrimination` — adopt (executed-thin)

- Facet `issue` · label "Employment discrimination or harassment" · broader `none` · source `depth-labor` https://www.fmglaw.com/practices/labor-and-employment-law/ (accessed 2026-11-25)
- Definition: A claim that an employer treated a worker adversely, or allowed harassment, because of a protected characteristic.
- Inclusion: Former supervisor alleges age discrimination and a hostile work environment.
- Exclusion: Worker alleges termination for reporting safety violations with no protected-characteristic theory.
- Search Q24 "Employment discrimination or harassment claims." — gold / blind: base - / - · preview - / - · proposal 1/1 FI0 / 1/1 FI0
- Why: The preview cannot express Q24. o-retaliation is excluded.
- Overlaps: Sibling of issue-employment-retaliation and issue-wage-hour.

#### `issue-employment-retaliation` — adopt (executed-thin)

- Facet `issue` · label "Employment retaliation" · broader `none` · source `depth-labor` https://www.fmglaw.com/practices/labor-and-employment-law/ (accessed 2026-11-25)
- Definition: A claim that an employer took adverse action because a worker engaged in protected activity, such as complaining or reporting.
- Inclusion: Employees allege shifts were cut after they complained about unpaid overtime.
- Exclusion: Worker alleges a demotion based on age with no protected activity.
- Search Q25 "Employment retaliation claims." — gold / blind: base - / - · preview - / - · proposal 2/2 FI0 / 2/2 FI0
- Why: The preview cannot express Q25. The proposal also finds o-wage-retal, a mixed wage-and-retaliation matter.
- Overlaps: Co-occurs with issue-wage-hour; no hierarchy link.

#### `issue-false-claims-act` — adopt (executed-thin)

- Facet `issue` · label "False Claims Act liability" · broader `none` · source `depth-health` https://www.fmglaw.com/practices/healthcare/ (accessed 2026-11-25)
- Definition: A claim or investigation alleging false or fraudulent claims for government payment, including qui tam actions.
- Inclusion: Relator alleges a home health agency billed Medicare for unneeded visits.
- Exclusion: Hospital disputes a commercial insurer's payment denial under a network contract.
- Search Q27 "False Claims Act matters." — gold / blind: base - / - · preview - / - · proposal 1/1 FI0 / 1/1 FI0
- Why: The preview cannot express Q27. o-payor (a payor contract dispute) is excluded.
- Overlaps: Not healthcare-only: public sources place it under both Healthcare and Commercial Litigation, so it has no practice-specific broader term.

#### `issue-tracking-technology-privacy` — adopt (executed-thin)

- Facet `issue` · label "Online tracking privacy claim" · broader `none` · source `kmr-privacy-lit` https://www.fmglaw.com/practices/data-security-privacy-technology/privacy-data-breach-litigation/ (accessed 2026-11-25)
- Definition: A claim that website or app tracking technology, such as pixels or session replay, unlawfully collected or intercepted user information.
- Inclusion: Visitors allege a session-replay script intercepted their communications.
- Exclusion: Patients sue over records exposed in a ransomware incident.
- Search Q28 "Online tracking-technology privacy claims." — gold / blind: base - / - · preview - / - · proposal 1/1 FI0 / 1/1 FI0
- Why: The preview cannot express Q28. o-breach-class (a breach class action) is excluded.
- Overlaps: Distinct from breach notification and incident work. Class posture belongs in S6.


### 2b. Codex's 25 terms

Codex's IDs and meanings are kept. I recommend withdrawing two of my own revisions: the carrier-selection wording and the narrowed monitoring definition.

| Codex term | Recommendation | Basis | Search: preview gold / blind -> proposal gold / blind | Change and rationale |
|---|---|---|---|---|
| `issue-negligent-carrier-selection` | keep (revision withdrawn) | executed | Q01 4/4 FI0 / 4/4 FI0 -> 4/4 FI0 / 3/4 FI0; Q02 2/2 FI0 / 2/2 FI0 -> 2/2 FI0 / 2/2 FI0 | None. I proposed new inclusion and exclusion text and now withdraw it. The blind preview labeler, working from Codex's text, tagged the shipper and broker records and left the passenger-shuttle record untagged (Q01 exact). My text showed no measured gain, and the comparison did not isolate wording. |
| `issue-negligent-driver-hiring` | keep; conditional exclusion change | executed | Q03 2/2 FI0 / 2/2 FI0 -> 2/2 FI0 / 2/2 FI0; Q04 5/5 FI5 / 5/5 FI5 -> 5/5 FI0 / 4/5 FI0; Q05 3/4 FI0 / 3/4 FI0 -> 3/4 FI0 / 2/4 FI0 | If issue-negligent-retention-supervision is adopted, use the exclusion 'Carrier kept or supervised a driver after hiring, with no challenge to the hiring decision' to point at the new sibling. Otherwise keep Codex's text. Q03 is exact in the preview and the proposal. Q05 (generic negligent hiring) misses t-staffing-hire in every preview and proposal run, because this term covers driving work only. See D01. |
| `issue-premises-security` | keep | executed | Q08 4/4 FI1 / 2/4 FI0 -> 3/4 FI0 / 3/4 FI0; Q10 2/2 FI0 / 2/2 FI0 -> 2/2 FI0 / 2/2 FI0 | Optional: add depth-tort as a second source. My composed proposal replaced depth-premises (a lawyer profile) with depth-tort (the section page); the definition is unchanged. Q10 is exact in the preview and the proposal; the base floods. |
| `issue-business-interruption` | keep | hypothesis | - | Crosswalk to coverage.issue = business-interruption (S5). No query targets it. |
| `issue-property-causation` | keep | not-exercised | - | No holdout query targets it. |
| `issue-policy-exclusion` | keep | not-exercised | - | No holdout query targets it. |
| `issue-claims-handling-bad-faith` | keep | executed | Q15 1/1 FI1 / 1/1 FI1 -> 1/1 FI0 / 1/1 FI0; Q16 2/2 FI0 / 2/2 FI0 -> 2/2 FI0 / 2/2 FI0 | Becomes the broader term of issue-failure-to-settle. Q16 is exact in the preview and the proposal. |
| `issue-design-defect` | keep | not-exercised | - | No holdout query targets it. |
| `issue-construction-workmanship` | keep | not-exercised | - | No holdout query targets it. |
| `work-construction-contract-drafting` | keep | not-exercised | - | No holdout query targets it. |
| `issue-legal-malpractice` | keep | not-exercised | - | No query; sibling of issue-insurance-producer-liability. |
| `issue-clinical-credentialing` | keep | not-exercised | - | No holdout query targets it. |
| `issue-professional-licensure` | keep | not-exercised | - | No holdout query targets it. |
| `issue-qualified-immunity` | keep | executed | Q23 1/1 FI0 / 1/1 FI0 -> 1/1 FI0 / 1/1 FI0; Q22 - / - -> 1/1 FI0 / 1/1 FI0 | Control Q23 is exact; it is the hard negative for Q22. |
| `issue-wage-hour` | keep | executed | Q26 1/1 FI0 / 1/1 FI0 -> 1/1 FI0 / 1/1 FI0 | Control query is exact. |
| `issue-employment-restriction` | keep | not-exercised | - | No holdout query targets it. |
| `issue-breach-contract` | keep | not-exercised | - | Used only as the hard negative o-payor for Q27. |
| `practice-securities-arbitration` | revise (scope note; keep ID) | hypothesis | - | Record that it combines a forum (arbitration) with a practice (the securities industry), or move the forum to S6 and keep this concept as a precombined search label. No query. FMG's Banking & Financial Services page separates arbitration, litigation and counseling. |
| `work-breach-notification` | keep | not-exercised | - | No holdout query targets it. |
| `work-incident-investigation` | keep | executed | Q29 1/1 FI0 / 1/1 FI0 -> 1/1 FI0 / 1/1 FI0; Q21 - / - -> 1/1 FI0 / 1/1 FI0 | Control Q29 is exact; it is the hard negative for Q21. |
| `work-policy-monitoring` | keep (revision withdrawn) | executed | Q20 2/2 FI2 / 2/2 FI0 -> 2/2 FI0 / 2/2 FI0 | No change to the definition: my narrowing ('identified ... specific client') would change its meaning, so I withdraw it. Optional exclusion text: 'Internal compliance monitoring, or a general client alert with no client-specific analysis.' All three blind labelers left g-internal and g-newsletter untagged, and the blind preview labeler was exact on Q20. The gold-tag preview false inclusions on Q20 come from my own fallback assumption, not from Codex's text. |
| `work-economic-development` | keep | not-exercised | - | No holdout query targets it. |
| `work-trial-takeover` | keep | not-exercised | - | No holdout query targets it. |
| `document-appellate-brief` | keep | not-exercised | - | No holdout query targets it. |
| `work-appellate-argument` | keep | not-exercised | - | No holdout query targets it. |

**Overlaps to settle at adoption:**
- `issue-negligent-driver-hiring`, `-retention-supervision` and `-entrustment` are siblings, but they are scoped differently: driving work only versus any worker (see D01).
- `issue-claims-handling-bad-faith` is broader than `issue-failure-to-settle`.
- `issue-premises-security`, `issue-premises-condition` and `issue-trafficking-liability` are siblings that can co-occur on one matter.
- `work-policy-monitoring` and `work-policy-advocacy` are siblings that can co-occur.
- `work-compliance-program` sits alongside `work-incident-investigation` and `work-breach-notification`, which require an actual incident.
- `issue-duty-indemnify` and `issue-business-interruption` correspond to fields in `coverage.issue`; see S5.

**Kept distinct throughout.** The terms keep practice, claim or issue, service, represented party, payer, coverage position and outcome distinct. Represented party and payer are role data in the schema, not vocabulary terms. Coverage position and outcome stay in `coverage.kind/value`. No new term encodes either one.

## 3. Executed commands, results and the strongest counterexample

### 3a. Reproducing Codex's checks

These commands ran in the scratch copy's `examples/slices/04-legal-taxonomy-reference`. Their outputs are copied to `results/reproduction/`.

```text
python -E -B -m optional_depth.evaluate > run-evaluate.json 2> run-evaluate.err
python -E -B -m unittest optional_depth.test_depth -v
python -E -B -m unittest discover -s . -v
```

**`optional_depth.evaluate`** exited 0 with an empty stderr.
- It reports base 0.1.1, option 0.1.1+depth.2, 29 records, 25 queries, 22 comparable and 25 passed.
- It describes itself as "synthetic, preassigned terms; author-written development queries".

**`optional_depth.test_depth`** ran 11 tests, all OK:
- `test_all_sections_and_terms_accounted_for`
- `test_cannot_overwrite_existing_term`
- `test_cross_facet_broader_rejected`
- `test_crosswalk_targets_explicit_vocabulary_revision`
- `test_development_expectations_and_full_term_exercise`
- `test_empty_or_unknown_query_never_broadens_search`
- `test_issue_mapping_and_role_query_compose`
- `test_rejects_wrong_predecessor`
- `test_toggle_preserves_base_records_and_order`
- `test_unknown_source_rejected`
- `test_unknown_source_retained_only_in_diagnostic`

**Full suite (I ran it as extra context; it was not requested):** 55 tests ran. 49 passed, 1 failed and 5 errored.

**Missing dependency.** All six problems need the pinned SALI LMSS.owl, which is not present, and none was fixed:
- the failure is `test_interop.test_cli_round_trip_source_and_search`;
- the errors are `test_interop.test_no_exact_sali_chain_from_two_local_concepts`, `test_release_projection_does_not_change_source_engagements` and `test_sali_digest_and_wrong_semantic_parent_are_rejected`, plus `test_release.test_external_source_pin` and `test_snapshot_replay_before_and_after_mapping_withdrawal`.

### 3b. Comparison design

The fixture `fixtures/holdout-v1.json` holds 48 new synthetic records and 30 queries. The records include positive examples, hard negatives, mixed matters and missing-evidence records (`x-bare`, `x-unconfirmed`, and `c-missing` with unknown roles).

**Fixed before tuning.** I wrote and sealed the following before any comparison or labeling run (`fixtures/SEAL.json`, 2026-11-25T16:15:53Z, sha256 of 12 files):
- the records and gold tags;
- the queries and relevance labels;
- the rule for mapping terms down to a smaller vocabulary;
- the proposal vocabulary.

`compare.py` checks the seal before it runs.

**Two kinds of retrieval are kept separate:**
- **Supplied gold tags.** Retrieval runs on tags I wrote, mapped into each vocabulary by the sealed rule: the same term, else the declared fallback, else the nearest ancestor that exists in that vocabulary, else dropped. This tests the vocabulary given perfect tagging by the proposal's author.
- **Blind labels.** Three Claude Sonnet subagents each labeled the raw summaries. Each saw only `INSTRUCTIONS.md`, `summaries.json` and one vocabulary file. The summaries were shuffled with seed 20261125 and given opaque IDs L01–L48, and no labeler saw the fixtures or the gold. This is the only test that labels raw summaries.
  - Each labeler ran once, so there is no variance estimate.
  - Each returned all 48 IDs and no unknown IDs.
  - The instruction to read only those files was not technically enforced.

**Schema levels:**
- **Tags-only:** no role filters.
- **Base-schema roles:** `client_kind`, `client_kind_not` and `payer_kind`, all of which exist in `engagement.schema.json` today.
- **Proposed schema:** adds S1 (`client_subtype`), S2 (`asserted_against_client`) and S3. Under S3, a matter with unconfirmed roles is withheld from role-filtered results and is not counted as a hit.

**Scoring.**
- Each AND-set goes through Codex's own `optional_depth.option.retrieve`, using `interop.Vocabulary`. My harness adds only OR unions, the mapping rule and the role filters.
- A record labelled "unknown" for a query is excluded from both hits and false inclusions.

My pipeline commands, all run with `python -E -B`:
- `scripts/build_proposal.py <REF> <OUT>`
- `scripts/prepare.py <REF> <OUT>`
- `scripts/compare.py <REF> <OUT>`
- `scripts/summarize.py <OUT>`
- `scripts/decide.py <OUT> <REF>`

### 3c. Results: all 30 queries

Each cell reads expressible queries · hits/relevant · false inclusions (FI) · precision · recall.

| Vocabulary / tags | Tags only | Base-schema roles | Proposed schema (S1-S3) |
|---|---|---|---|
| base / supplied gold | expr 11/30 · 45/72 · FI 83 · P 0.352 · R 0.625 | expr 12/30 · 48/72 · FI 82 · P 0.369 · R 0.667 | expr 12/30 · 48/72 · FI 54 · P 0.471 · R 0.667 |
| base / blind labels | expr 11/30 · 42/72 · FI 67 · P 0.385 · R 0.583 | expr 12/30 · 45/72 · FI 65 · P 0.409 · R 0.625 | expr 12/30 · 45/72 · FI 42 · P 0.517 · R 0.625 |
| preview / supplied gold | expr 18/30 · 55/72 · FI 14 · P 0.797 · R 0.764 | expr 19/30 · 58/72 · FI 13 · P 0.817 · R 0.806 | expr 19/30 · 58/72 · FI 10 · P 0.853 · R 0.806 |
| preview / blind labels | expr 18/30 · 50/72 · FI 12 · P 0.806 · R 0.694 | expr 19/30 · 53/72 · FI 10 · P 0.841 · R 0.736 | expr 19/30 · 53/72 · FI 7 · P 0.883 · R 0.736 |
| proposal / supplied gold | expr 29/30 · 67/72 · FI 4 · P 0.944 · R 0.931 | expr 30/30 · 70/72 · FI 3 · P 0.959 · R 0.972 | expr 30/30 · 70/72 · FI 0 · P 1.0 · R 0.972 |
| proposal / blind labels | expr 29/30 · 62/72 · FI 3 · P 0.954 · R 0.861 | expr 30/30 · 65/72 · FI 1 · P 0.985 · R 0.903 | expr 30/30 · 65/72 · FI 0 · P 1.0 · R 0.903 |

**This table is biased toward my proposal.** I wrote the queries in the proposal's vocabulary, so its 30/30 expressibility is circular. The fair comparison is on the queries every compared vocabulary can express:


**tags-only/all-three-express** (queries Q01, Q02, Q03, Q04, Q05, Q07, Q08, Q09, Q10, Q13, Q30)

| Vocabulary / tags | Hits / relevant | FI | Exact queries | P | R |
|---|---|---|---|---|---|
| base/gold | 45/46 | 83 | 3/11 | 0.352 | 0.978 |
| base/blind-base | 42/46 | 67 | 1/11 | 0.385 | 0.913 |
| preview/gold | 44/46 | 10 | 5/11 | 0.815 | 0.957 |
| preview/blind-preview | 41/46 | 10 | 4/11 | 0.804 | 0.891 |
| proposal/gold | 43/46 | 4 | 6/11 | 0.915 | 0.935 |
| proposal/blind-proposal | 38/46 | 3 | 3/11 | 0.927 | 0.826 |

**tags-only/preview-and-proposal-express** (queries Q01, Q02, Q03, Q04, Q05, Q07, Q08, Q09, Q10, Q13, Q15, Q16, Q19, Q20, Q23, Q26, Q29, Q30)

| Vocabulary / tags | Hits / relevant | FI | Exact queries | P | R |
|---|---|---|---|---|---|
| preview/gold | 55/57 | 14 | 9/18 | 0.797 | 0.965 |
| preview/blind-preview | 50/57 | 12 | 9/18 | 0.806 | 0.877 |
| proposal/gold | 54/57 | 4 | 13/18 | 0.931 | 0.947 |
| proposal/blind-proposal | 49/57 | 3 | 10/18 | 0.942 | 0.86 |

**proposed-schema/all-three-express** (queries Q01, Q02, Q03, Q04, Q05, Q07, Q08, Q09, Q10, Q13, Q14, Q30)

| Vocabulary / tags | Hits / relevant | FI | Exact queries | P | R |
|---|---|---|---|---|---|
| base/gold | 48/48 | 54 | 6/12 | 0.471 | 1.0 |
| base/blind-base | 45/48 | 42 | 4/12 | 0.517 | 0.938 |
| preview/gold | 47/48 | 6 | 9/12 | 0.887 | 0.979 |
| preview/blind-preview | 44/48 | 5 | 8/12 | 0.898 | 0.917 |
| proposal/gold | 46/48 | 0 | 10/12 | 1.0 | 0.958 |
| proposal/blind-proposal | 41/48 | 0 | 6/12 | 1.0 | 0.854 |

**proposed-schema/preview-and-proposal-express** (queries Q01, Q02, Q03, Q04, Q05, Q07, Q08, Q09, Q10, Q13, Q14, Q15, Q16, Q19, Q20, Q23, Q26, Q29, Q30)

| Vocabulary / tags | Hits / relevant | FI | Exact queries | P | R |
|---|---|---|---|---|---|
| preview/gold | 58/59 | 10 | 13/19 | 0.853 | 0.983 |
| preview/blind-preview | 53/59 | 7 | 13/19 | 0.883 | 0.898 |
| proposal/gold | 57/59 | 0 | 17/19 | 1.0 | 0.966 |
| proposal/blind-proposal | 52/59 | 0 | 13/19 | 1.0 | 0.881 |

### 3d. The four required contrasts

1. **Freight-broker carrier selection versus driver hiring (Q01–Q05).**
   - The base has neither term. Both fall back to `issue-negligence` and flood the results: Q01 and Q05 each return 14 false inclusions with gold tags.
   - The preview and the proposal are exact on Q01 and Q03.
   - "Defended a broker" (Q02) and "defended a carrier" (Q03) are exact only when S1 and S2 are applied together. Tags alone still return the mixed matters and the shipper; see the computed evidence under S1–S3. I did not test S1 and S2 separately.
   - Retention, supervision and entrustment (Q04) produce 5 false inclusions in the preview and none in the proposal.
   - Generic negligent hiring (Q05, `t-staffing-hire`) is missed by both the preview and the proposal (counterexample C2).
2. **Premises injury versus property insurance (Q08–Q10).**
   - `issue-premises-condition` removes the false inclusion `p-water` (property damage, no injury) from Q08.
   - The proposal misses `p-fire-mixed`, which carries only generic negligence (C3).
   - Q09 (`practice-property`) is exact with gold tags in all three vocabularies. With blind labels every vocabulary misses `c-delay`, which is S7/D02.
   - `p-cgl` (a coverage duty-to-defend matter on a premises claim) was labelled correctly by all three blind labelers.
3. **Carrier as payer versus represented client (Q13–Q14).**
   - These queries depend on schema roles, not on vocabulary.
   - Under the proposed schema they are exact in every vocabulary and tag source: 8/8 and 2/2, with no false inclusions.
   - With tags only, the proxy `practice-insurance` gives the proposal one false inclusion (`c-policyholder`) and one miss (`c-coclient`) on Q13. Q14 cannot be expressed at all with tags.
   - `c-missing` (roles unknown) is withheld, not returned.
   - So the payer-versus-client distinction is already a base-schema capability. It should stay in roles and should not become a term.
4. **Substantive policy work versus generic monitoring (Q19–Q20).**
   - All three blind labelers left `g-internal` (internal compliance monitoring) and `g-newsletter` (a general alert) untagged, including the labelers working from Codex's unchanged monitoring definition. Codex's text does not state that exclusion explicitly, but my narrowing showed no measured benefit and would change the term's meaning, so I withdraw it. Adding the exclusion as text is optional.
   - The preview has no way to find advocacy. Its blind labeler left the advocacy matters untagged, and Q19 found 1 of 3.

### 3e. A bug in my own harness (disclosed)

- **What went wrong.** The sealed fallback names vocabularies by size (`preview47`), but the harness names them by role (`preview`). In the first run, the declared rule mapping advocacy to monitoring was therefore silently not applied in the preview.
- **Fix.** I added an alias table, made an unknown name fail closed (a guard test printed `guard ok: fallback for work-policy-advocacy names unknown vocabulary preview`), and added seal verification.
- **Effect of the rerun.** Only the preview rows changed. Labels and fixtures did not change.
- **Exposure.** No source or protected state was touched.
- **Reading the gold-tag preview results.** The preview's false inclusions on Q19 and Q20 come from that fallback assumption, which I wrote. The blind preview labeler did not behave that way.

### 3f. Strongest counterexamples to my own proposal

- **C1. Blind-label recall is lowest for the proposal.**
  - On the fair subset (12 queries, 48 relevant records, proposed schema), recall with blind labels is: proposal .854 (41/48), preview .917 (44/48), base .938 (45/48).
  - The proposal pays for its precision (0 false inclusions, against 5 and 42) with recall.
  - Narrow terms are brittle in two ways: a labeler may simply omit a narrow tag, and the mixed-matter convention varies. The proposal labeler tagged only the claims asserted against our client, while the preview labeler tagged every pleaded issue. Neither vocabulary specifies a convention, and with one run per labeler this may be labeler variance.
- **C2. The generic negligent-hiring gap.** Q05 misses `t-staffing-hire` in every preview and proposal configuration. The base finds it only by flooding (14 false inclusions). D01 is untested.
- **C3. Narrow premises queries miss generic records.** `p-fire-mixed` carries only `issue-negligence`, so the narrow premises sets in Q08 cannot reach it, although the base and preview fallbacks do.
- **C4. My own gold is contestable on bad faith.** All three blind labelers put `c-delay` (bad-faith delay on a homeowner's hail claim) under `practice-insurance`, not `practice-property`. That is defensible, because `practice-coverage` is defined as whether and how a policy responds. My relevance label for Q09 is open to dispute.
- **C5. Authorship.** I wrote the proposal, the records, the queries, the gold tags and the relevance labels. The queries use my vocabulary's distinctions.

### 3g. Who wrote the labels, and the resulting limit

I (Claude, claude-opus-5-5) wrote every gold tag and relevance label. No separate human, attorney or KM reviewer was available.
- **Mitigations:**
  - I sealed the labels before any run;
  - I built in deliberate counterexamples against my own terms (for example `t-staffing-hire`, `p-fire-mixed`, `t-shuttle` and `g-internal`);
  - I used blind model labelers that saw only the summaries.
- **What the mitigations do not fix:**
  - The blind labelers are model agents from the same model family, not independent people.
  - Each ran once.
  - Relevance itself was never independently judged.
- **What the numbers can and cannot carry:**
  - Treat them as evidence about expressibility and about false inclusions on contrasts that were set up in advance.
  - Do not treat them as an estimate of real-world retrieval quality on a firm's matters.

## 4. Adoption shortlist, schema work and attorney review

**Adopt; rests on executed comparisons:**
- `issue-negligent-retention-supervision`, after the scope fix in D01, and `issue-negligent-entrustment`: Q04 false inclusions go from 5 to 0.
- `issue-premises-condition`: removes the Q08 false inclusion. Accept the cost shown in C3.
- `issue-failure-to-settle`: removes the Q15 false inclusion, under the broader term `issue-claims-handling-bad-faith`.
- `work-policy-advocacy`: advocacy can be found at all; Q19 and Q20 are exact. Confirm the lobbying-label check first.
- Schema S1 + S2 (tested together) and S3.

**Adopt as gap fills; executed-thin, with 1–2 relevant records each:**
- `issue-duty-indemnify` (with S5) and `issue-insurance-producer-liability` (after the KM decision on practice placement);
- `work-compliance-program` and `issue-sovereign-immunity`;
- `issue-employment-discrimination` and `issue-employment-retaliation`;
- `issue-false-claims-act` and `issue-tracking-technology-privacy`.

**Adopt after attorney review:**
- `issue-motor-carrier-preemption`: label and scope.
- `issue-dram-shop`: broader term.
- `issue-trafficking-liability`: definition; the only source is a title.
- `work-policy-advocacy`: lobbying characterization, and inclusion details that no source supports.

**Codex terms:**
- Keep all 25 IDs and meanings.
- Reject my revisions to `issue-negligent-carrier-selection` and to the `work-policy-monitoring` definition.
- Apply the `issue-negligent-driver-hiring` exclusion change only if retention-supervision is adopted.
- Add a scope note to `practice-securities-arbitration`.
- Optionally add `depth-tort` as a second source for `issue-premises-security`.

**Process item.** Write a tagging rule for mixed matters: tag every pleaded issue, and use S2 to record which party it is asserted against. This is observed in the blind labels and needed regardless of which vocabulary is chosen.

**Schema proposals.** These need schema work; none of them changes an existing field's meaning.

| ID | Proposal | Basis | Detail |
|---|---|---|---|
| S1 | Party subtype | executed (jointly with S2) | party.kind has no subtype. Add an optional subtype (for example freight-broker, motor-carrier, shipper) or a controlled organization-type list. |
| S2 | Issue-assertion relation | executed (jointly with S1) + observed | Record which party each issue is asserted against, so 'we defended a broker against a carrier-selection claim' differs from 'carrier selection was pleaded against a co-defendant'. Pair it with a written tagging rule: tag every pleaded issue at matter level and record the target through S2. |
| S3 | Role verification state | executed | role.state allows affirmed or disputed. Add unverified (or a record-level flag) so role-filtered searches withhold matters with unconfirmed roles instead of silently including or dropping them. |
| S4 | Service values | hypothesis | engagement.service = underlying-defense, coverage-advice, coverage-litigation, appellate-advocacy, transactional-advice, regulatory-advice. Public-policy work, compliance programs and incident investigation fit only loosely under regulatory-advice. Add values, or document the mapping. |
| S5 | coverage.issue crosswalk | hypothesis | Relate coverage.issue duty-to-defend, indemnity and business-interruption to issue-duty-defend, issue-duty-indemnify and issue-business-interruption, and property-loss to practice-property (most uncertain). The structured field records a position or outcome and the tag supports retrieval, so treat the equivalence as related, not exact. |
| S6 | Forum and aggregation posture | hypothesis | proceeding.stage = trial, appeal, administrative. There is no arbitration forum and no class or collective posture, so practice-securities-arbitration and class cases (o-breach-class) must carry them in practice or issue terms. |
| S7 | Policy-line values and extra-contractual position | observed | policy.line = commercial-liability, commercial-property, umbrella, cyber, professional-liability. It has no personal lines or auto, and c-delay is a homeowner's hail claim. All three blind labelers put the bad-faith records under practice-insurance rather than practice-coverage or practice-property. Consider policy-line values plus D02. |
| S8 | Alternate and hidden labels | hypothesis | Concept records have id, facet, label, definition, inclusion, exclusion, broader, source and status, but no alternate-label field. Synonyms (inadequate security, liquor liability, qui tam, pixel tracking) would help free-text search, which these tests did not measure. |

Computed evidence:
- proposal/supplied-gold: Q02/Q03 false inclusions tags-only {'Q02': ['t-mixed-carrier', 't-shipper'], 'Q03': ['t-mixed-broker']} -> proposed-schema {'Q02': [], 'Q03': []}
- proposal/blind-proposal: Q02/Q03 false inclusions tags-only {'Q02': ['t-shipper'], 'Q03': []} -> proposed-schema {'Q02': [], 'Q03': []}
- S3: proposal/gold proposed-schema withheld 6 record-query pairs with unconfirmed roles; Q13/Q14 withheld {'Q13': ['c-missing', 'x-bare', 'x-unconfirmed'], 'Q14': ['c-missing', 'x-bare', 'x-unconfirmed']}

**Deferred candidates:**

| ID | Candidate | Basis | Source | Note |
|---|---|---|---|---|
| D01 | issue-negligent-hiring (generic parent of issue-negligent-driver-hiring) | hypothesis | depth-selection, depth-driver | Would fix the Q05 miss (t-staffing-hire). It changes driver-hiring's broader link from issue-negligence to the new term; ancestors still include issue-negligence. KM review. |
| D02 | practice-extra-contractual (under practice-insurance) | observed | depth-coverage | FMG's public section pairs coverage with extra-contractual liability. c-delay: all three blind labelers avoided practice-coverage and practice-property. Attorney/KM review, with S7. |
| D03 | issue-ante-litem-notice | hypothesis | depth-gov | Procedural and state-specific. Attorney review. |
| D04 | issue-insurer-contribution | hypothesis | depth-coverage | Listed on the coverage section page. |
| D05 | work-trial-roundtable | hypothesis | depth-trial | Listed on the trial-advocacy page. |
| D06 | long-term-care term (practice or issue) | hypothesis | depth-health | Listed on the healthcare page; facet undecided. |
| D07 | issue-construction-payment (payment or lien) | hypothesis | depth-build | The page names payment work. |
| D08 | R&W insurance claims; amicus briefs; accountant and real-estate E&O | hypothesis | not pinned | Noted during the directory scan, but no page was recorded as a source. Re-verify before use. |

**Needs attorney or KM review:**
- **Terms:** the label and scope of `issue-motor-carrier-preemption`, the broader term of `issue-dram-shop`, and the definition of `issue-trafficking-liability`.
- **Policy work:** whether `work-policy-advocacy` implies a lobbying characterization, and that no change to the meaning of monitoring is intended.
- **Insurance placement:** whether bad faith and extra-contractual work belongs under coverage (D02 and S7), and where `issue-insurance-producer-liability` sits as a practice.
- **Hierarchy and scope:** D01's hierarchy change, D03 ante litem notice, and the scope note for `practice-securities-arbitration`.

**What is executed and what is hypothesis:**
- **Executed:** every number above, and every row marked executed or executed-thin.
- **Observed only:** the mixed-matter tagging divergence, the bad-faith practice placement, and the placement of `c-producer`.
- **Hypothesis:** S4–S8, D01–D08, the business-interruption crosswalk and the securities-arbitration scope note.

**Next test that would most change these conclusions.** Test on a holdout written by someone other than the proposal's author:
- query needs in plain language, mapped into each vocabulary by a separate person;
- relevance judged by an attorney;
- at least three labeler runs per vocabulary, to measure variance;
- arms for D01 and for the mixed-matter tagging rule.

## Appendix A. Per-query outcomes under the proposed schema

Only configurations with a miss, a false inclusion or an unknown record returned are listed; omitted expressible configurations were exact.

- **Q01** (selection-vs-hiring) Matters involving a claim that someone negligently selected a freight carrier. Relevant: t-broker-sel, t-mixed-broker, t-mixed-carrier, t-shipper. Unknown: x-bare.
  - base/gold: FI c-missing, o-breach-class, p-fire-mixed, p-security, p-slip, p-traffick-mixed, p-water, t-carrier-hire, t-carrier-paid, t-entrust, t-retention, t-shuttle, t-staffing-hire, t-vicarious
  - base/blind: FI c-producer, p-dram, p-security, p-slip, p-traffick-mixed, t-carrier-hire, t-entrust, t-retention, t-shuttle, t-staffing-hire, t-vicarious
  - proposal/blind: missed t-mixed-carrier
- **Q02** (selection-vs-hiring) Matters where we defended a freight broker against a negligent carrier-selection claim. Relevant: t-broker-sel, t-mixed-broker. Unknown: x-bare.
- **Q03** (selection-vs-hiring) Matters where we defended a motor carrier against a negligent driver-hiring claim. Relevant: t-carrier-hire, t-mixed-carrier. Unknown: x-bare.
  - base/gold: FI t-carrier-paid, t-entrust, t-retention, t-vicarious
  - base/blind: FI t-entrust, t-retention, t-vicarious
- **Q04** (selection-vs-hiring) Transportation matters alleging an employer's own negligence in hiring, retaining, supervising or entrusting a vehicle to a driver. Relevant: t-carrier-hire, t-mixed-broker, t-mixed-carrier, t-retention, t-entrust. Unknown: x-bare.
  - base/gold: FI t-broker-sel, t-carrier-paid, t-shipper, t-shuttle, t-vicarious
  - base/blind: FI t-broker-sel, t-shipper, t-shuttle, t-vicarious
  - preview/gold: FI t-broker-sel, t-carrier-paid, t-shipper, t-shuttle, t-vicarious
  - preview/blind: FI t-broker-sel, t-carrier-paid, t-shipper, t-shuttle, t-vicarious
  - proposal/blind: missed t-mixed-broker
- **Q05** (selection-vs-hiring) Matters with a claim that an employer negligently hired an employee or driver, in any industry. Relevant: t-carrier-hire, t-mixed-broker, t-mixed-carrier, t-staffing-hire. Unknown: x-bare.
  - base/gold: FI c-missing, o-breach-class, p-fire-mixed, p-security, p-slip, p-traffick-mixed, p-water, t-broker-sel, t-carrier-paid, t-entrust, t-retention, t-shipper, t-shuttle, t-vicarious
  - base/blind: FI c-producer, p-dram, p-security, p-slip, p-traffick-mixed, t-broker-sel, t-entrust, t-retention, t-shipper, t-shuttle, t-vicarious
  - preview/gold: missed t-staffing-hire
  - preview/blind: missed t-staffing-hire
  - proposal/gold: missed t-staffing-hire
  - proposal/blind: missed t-mixed-broker, t-staffing-hire
- **Q06** (selection-vs-hiring) Matters where a client raised federal motor-carrier preemption. Relevant: t-broker-sel. Unknown: x-bare.
- **Q07** (broad-recall) Transportation negligence matters of any kind. Relevant: t-broker-sel, t-carrier-hire, t-mixed-broker, t-mixed-carrier, t-shipper, t-shuttle, t-retention, t-entrust, t-vicarious, t-carrier-paid. Unknown: x-bare.
  - base/blind: missed t-carrier-paid
  - proposal/blind: missed t-carrier-paid
- **Q08** (premises-vs-property) Defense of bodily-injury claims arising from a premises condition or premises security. Relevant: p-slip, p-security, p-traffick-mixed, p-fire-mixed. Unknown: c-missing, x-unconfirmed.
  - base/gold: FI p-water; unknown returned c-missing
  - base/blind: missed p-fire-mixed
  - preview/gold: FI p-water; unknown returned c-missing
  - preview/blind: missed p-fire-mixed, p-slip
  - proposal/gold: missed p-fire-mixed; unknown returned c-missing
  - proposal/blind: missed p-fire-mixed
- **Q09** (premises-vs-property) First-party property insurance coverage matters. Relevant: p-wind, p-fire-mixed, c-policyholder, c-delay.
  - base/blind: missed c-delay
  - preview/blind: missed c-delay
  - proposal/blind: missed c-delay
- **Q10** (premises-vs-property) Negligent security claims. Relevant: p-security, p-traffick-mixed. Unknown: x-unconfirmed.
  - base/gold: FI c-missing, o-breach-class, p-fire-mixed, p-slip, p-water, t-broker-sel, t-carrier-hire, t-carrier-paid, t-entrust, t-mixed-broker, t-mixed-carrier, t-retention, t-shipper, t-shuttle, t-staffing-hire, t-vicarious
  - base/blind: FI c-producer, p-dram, p-slip, t-broker-sel, t-carrier-hire, t-entrust, t-mixed-broker, t-mixed-carrier, t-retention, t-shipper, t-shuttle, t-staffing-hire, t-vicarious
- **Q11** (premises-vs-property) Civil human-trafficking claims against hospitality businesses. Relevant: p-traffick, p-traffick-mixed. Unknown: x-unconfirmed.
- **Q12** (premises-vs-property) Alcohol service (dram shop) claims. Relevant: p-dram.
- **Q13** (payer-vs-client) Matters where we represented an insurer as a client. Relevant: p-cgl, p-wind, p-fire-mixed, c-advice, c-limits, c-delay, c-indemnity, c-coclient. Unknown: c-missing, x-unconfirmed.
- **Q14** (payer-vs-client) Defense matters where an insurer paid our fees but was not our client. Relevant: t-carrier-paid, p-security. Unknown: c-missing, x-unconfirmed.
- **Q15** (coverage-depth) Insurer failure-to-settle-within-limits claims. Relevant: c-limits.
  - preview/gold: FI c-delay
  - preview/blind: FI c-delay
- **Q16** (coverage-depth) Insurer bad-faith claims of any kind. Relevant: c-limits, c-delay.
- **Q17** (coverage-depth) Disputes about an insurer's duty to indemnify. Relevant: c-indemnity.
- **Q18** (coverage-depth) Claims against insurance agents or brokers. Relevant: c-producer.
- **Q19** (policy-vs-monitoring) Matters where the firm did substantive public-policy work for a client: drafting, comments, or presenting positions to officials. Relevant: g-advocacy, g-comment, g-track-advocate.
  - preview/gold: FI g-monitor
  - preview/blind: missed g-advocacy, g-comment; FI g-monitor
- **Q20** (policy-vs-monitoring) Matters tracking identified pending public measures for a specific client. Relevant: g-monitor, g-track-advocate.
  - preview/gold: FI g-advocacy, g-comment
- **Q21** (nonlitigation) Privacy or security compliance program work with no active incident. Relevant: g-compliance.
- **Q22** (gap-fill) Sovereign or governmental immunity defenses. Relevant: o-sovereign.
- **Q23** (control) Qualified immunity defenses. Relevant: o-qi.
- **Q24** (gap-fill) Employment discrimination or harassment claims. Relevant: o-discrim.
- **Q25** (gap-fill) Employment retaliation claims. Relevant: o-retaliation, o-wage-retal.
- **Q26** (control) Wage and hour claims. Relevant: o-wage-retal.
- **Q27** (gap-fill) False Claims Act matters. Relevant: o-fca.
- **Q28** (gap-fill) Online tracking-technology privacy claims. Relevant: o-pixel.
- **Q29** (control) Counsel-directed investigation of an actual data incident. Relevant: g-forensics.
- **Q30** (control) Duty-to-defend coverage questions. Relevant: p-cgl.

## Appendix B. Machine-readable artifacts

All files are under `[LOCAL_PATH_REDACTED]`:

- `proposal/kmr-decisions.json` sha256 `47183c5bad5b4edc...`
- `proposal/kmr-option.json` sha256 `731620d25264960c...`
- `proposal/kmr-research.json` sha256 `372089ff8f3b5696...`
- `proposal/kmr-composed-vocabulary.json` sha256 `7bfc06e06b572198...`
- `fixtures/holdout-v1.json` sha256 `d203ec5749f38516...`
- `fixtures/label-key.json` sha256 `3c92051ce5d62edb...`
- `fixtures/SEAL.json` sha256 `1b53ed1c64c9cdfe...`
- `labeling/inputs/INSTRUCTIONS.md` sha256 `2a2ac28034fc346c...`
- `labeling/inputs/summaries.json` sha256 `9da2c66ca750d529...`
- `labeling/outputs/labels-base.json` sha256 `bdace8441b4952f7...`
- `labeling/outputs/labels-preview.json` sha256 `6cea46de4dbd4493...`
- `labeling/outputs/labels-proposal.json` sha256 `1c260a73014aa548...`
- `results/compare-results.json` sha256 `63c67fe74b62fdbf...`
- `results/summary.json` sha256 `2cdeb945e108b831...`
- `results/reproduction/run-evaluate.json` sha256 `42c1c1a084375a5c...`
- `results/reproduction/run-test_depth.txt` sha256 `83cd371b7772b5cc...`
- `results/reproduction/run-full-suite.txt` sha256 `d1e3a0aafae2f2d5...`
- `scripts/build_proposal.py` sha256 `1e385ef252738070...`
- `scripts/prepare.py` sha256 `8e1357347c92e53f...`
- `scripts/compare.py` sha256 `cab18ac9c7f85e57...`
- `scripts/summarize.py` sha256 `5d412416cce62395...`
- `scripts/decide.py` sha256 `b9d641150cd79d9c...`
