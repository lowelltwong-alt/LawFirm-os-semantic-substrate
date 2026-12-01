# Independent breadth-panel audit

Scope: development diagnostic only. I re-read all five distinct disagreement tokens across both arms, two agreed usable and two agreed wrong, using the blinded question and text. A token can occur in more than one arm; five distinct disagreements correspond to eight task-arm votes. I use “usable” for a passage supporting the requested material elements, “partial” for a related lead missing a material element, and “wrong” for a different matter or an explicit contradiction. These are audit judgments, not edits to the original votes or rankings.

| Token | Panel A / B | Audit decision and specific evidence |
|---|---|---|
| 59f1e94f7508 | partial / wrong | **Partial, weak**: reviewing a proposed noncompetition agreement relates to the subject, but occurs before hiring; no dispute or enforcement appears. A user looking for disputes cannot treat this as an answer. |
| 8465df1b74ef | partial / usable | **Partial**: a liability insurer seeks advice about whether a restaurant injury complaint triggers the defense duty; a dispute over that duty is not stated. Advice alone is not a dispute. |
| 8d29fd41b59e | partial / wrong | **Partial, weak**: a hotel reviews premises safety policies before any guest injury or misconduct allegation; it is a preventive hospitality lead, not a guest-security claim. |
| e203bad71846 | usable / partial | **Partial**: a trucking company and driver defend a highway collision involving serious injuries, but the text does not state that negligence is alleged or establish its cause. |
| e599c0674b3b | partial / wrong | **Partial, weak**: employer benefit-plan administration guidance is explicitly before any claim; there is no denial or dispute. |
| 27ba76f2fcb6 | usable / usable | **Usable**: a school district claims its architect failed to specify required fire separations in a school design, causing smoke spread. This is an alleged faulty building design claim. |
| 373eef605f07 | usable / usable | **Usable**: a manufacturer defends a design-defect suit alleging burns, matching a product defect suit alleging unsafe design. |
| 070068e330b3 | wrong / wrong | **Wrong**: a regulator investigates cloud safeguards and the text expressly says no data breach was reported; neither breach containment nor incident response is established. |
| 15945f30ed47 | wrong / wrong | **Wrong**: the disability accommodation dispute is a professor's employment claim against a university, not housing discrimination. |

The material usable-versus-partial disagreements concern an unstated dispute (8465df1b74ef) and an unstated negligence allegation (e203bad71846). The other three differ on whether a related preventive matter deserves a partial lead; neither reader claims it satisfies the query. This small audit does not establish a systematic grading error: it reveals an inconsistent category boundary and a risk of counting partial leads as answers. A consistent rubric should state whether absence of a requested dispute/claim is partial or wrong, and require explicit support for material elements before usable. No quantitative regrading is inferred from this sample.

## Priority miss trace: accountants' professional liability

Question: “Find accountants sued over an allegedly deficient audit?” The development run used 300 synthetic narrative-only records, no supplied tags or representation, and returned up to five candidates. In rank order:

| Rank | Lexical | Discovery |
|---|---|---|
| 1 | NEW-071: appraiser sued over an inflated valuation | NEW-073: managed service provider sued over backups |
| 2 | DEV-ODD-75-2: workers sued an employer over unpaid time | NEW-071: appraiser valuation suit |
| 3 | NEW-073: managed service provider and backups | DEV-ODD-75-2: unpaid time |
| 4 | DEV-ODD-53-1: employer sues over a personal loan | DEV-ODD-53-1: personal loan |
| 5 | DEV-ODD-41-2: accounting firm defended allegations that an inaccurate audit caused lender financial losses | NEW-026: home health agency requests reimbursement documentation advice after a payer audit |

DEV-ODD-41-2 is a credible positive: an accounting firm defended allegations of an inaccurate audit causing loss; “defended allegations” supports a defense matter, although the excerpt does not explicitly say a suit was filed. This qualification matters because the question says “sued.” Other audit/accountant mentions found by inspecting the full corpus include DEV-ODD-41-3 (regulatory inquiry about audit procedures), DEV-EVEN-62-4 (accountant's allegedly negligent financial statements, not an audit), and DEV-ODD-39-2 (professional errors unspecified). None of those excerpts establishes a deficient-audit suit. Thus the evidence supports a substantive relevant lead at lexical rank five and discovery outside top five, not a proven exact filed-suit positive or an exhaustive semantic ground truth for all 300 records.

The ranked text suggests overlap on generic lawsuit words can outrank the profession-and-audit relationship; discovery's top five also includes a payer audit unrelated to accountant negligence. This is an observed ranking failure, not a proven internal causal diagnosis. Next, test profession, challenged service, allegation and proceeding jointly with human-judged positives and hard negatives, preserving uncertainty about filing posture; compare the ranks before considering tuning.
