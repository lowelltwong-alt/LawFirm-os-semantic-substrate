# FMG practice pressure tests

Each section question ran against the same 28 synthetic records. A check mark means the returned IDs exactly matched the sealed synthetic answer for that question. A broad proxy can pass on a small corpus.

| Section / search question | Tags | Text | Combined | What the tags cannot guarantee |
| --- | --- | --- | --- | --- |
| Appellate Advocacy — Find experience preparing friend-of-the-court briefs in appeals. | No | Yes | Yes | Amicus role and preparation are unencoded. |
| Commercial Litigation/Directors & Officers — Find commercial disputes handled as proposed class actions. | No | Yes | Yes | Proposed class posture. |
| Construction & Design Law — Find claims involving alleged errors in an architect’s building design. | Yes | Yes | Yes | Designer profession; the issue includes engineering design. |
| Data Security, Privacy & Technology — Find counsel-led responses to actual data breaches. | No | Yes | No | These activities cover part of breach response; investigation alone also covers suspected incidents. |
| Financial Services & Banking — Find litigation concerning a bank’s financial services transaction. | No | No | Yes | Banking transaction and contested litigation. |
| Government Law — Find representation of public schools in education disputes. | No | Yes | Yes | Public-school party and education dispute. |
| Healthcare — Find advice for assisted living facilities about aging services. | No | Yes | Yes | Assisted living context and advisory engagement. |
| Insurance Coverage & Extra-Contractual Liability — Find insurer coverage opinions concerning property damage. | Yes | No | Yes | Represented insurer and delivery of an opinion. |
| Labor & Employment Law — Find employer defense of unpaid overtime claims. | Yes | Yes | Yes | Overtime subtype and employer-side representation. |
| Professional Liability/Errors & Omissions — Find defense of claims about accountants’ professional work. | No | Yes | Yes | Accountant profession, claim and represented side. |
| Tort & Catastrophic Liability — Find product defect claims involving consumer injury. | Yes | Yes | Yes | Injury to a consumer and product defect. |
| Trial Advocacy/Trial On-Call — Find on-call assistance to an existing team during trial. | No | No | No | Consulting alongside trial counsel differs from taking over a trial. |
| Government Relations – Freeman Mathis Decisions — Find work tracking pending public measures for a client. | Yes | No | Yes | Direct concept |
| Cross-practice — Find insurer coverage advice under a cyber risk policy after a data breach. | No | No | No | Cyber insurance product, represented carrier, breach and advice. |
| Cross-practice — Find insurer coverage advice involving damage to insured property. | Yes | No | No | Property policy, represented carrier and coverage advice are partly encoded. |

## Interdisciplinary teams

Each row tests one representative search in its own synthetic contrast set. Direct means the query expresses the distinction. Broad indicates missing meaning or scope. Unavailable indicates no defensible search was used. Wrong inclusions and misses are counted against that team's target.

| Public team and question | Translation | Records | Wrong inclusions | Missed target | Missing distinction |
| --- | --- | ---: | ---: | ---: | --- |
| Accountants Professional Liability — Which file concerns an accountant's alleged negligent audit? | Broad | 3 | 1 | 0 | No accountant-specific professional liability concept. |
| ADA & Accessibility — Which matter concerns an accessibility accommodation dispute? | Broad | 2 | 1 | 0 | Disability accommodation; employment is too narrow for accessibility in public facilities. |
| Aging Services & Long-Term Care — Which claim concerns injury allegedly caused by deficient care at a long-term-care facility? | Broad | 2 | 1 | 0 | No long-term-care facility or institutional neglect concept. |
| Architects & Engineers Design Liability — Which dispute alleges a defect in the design of a building project? | Broad | 3 | 1 | 0 | Building type versus other built projects. |
| Aviation — Which file involves alleged liability arising from an aircraft operation? | Broad | 3 | 1 | 0 | No aviation-specific liability concept. |
| Class Action — Which matter alleges a class-wide wage-and-hour violation? | Broad | 2 | 1 | 0 | No class-action procedure concept to distinguish aggregation from the underlying claim. |
| Compliance & Cyber Risk Management — Which engagement is ongoing privacy and security compliance-program work? | Broad | 3 | 1 | 0 | The work type is supported. Recurring rather than one-off advice is not recorded. |
| Cyber Risk Insurance Coverage — Which file asks whether a cyber policy covers losses from a ransomware incident? | Broad | 3 | 1 | 0 | Cyber insurance product, specific peril and link to covered loss. |
| Data Breach & Incident Response — Which engagement coordinates investigation and notification after a data breach? | Broad | 3 | 1 | 0 | Specific incident work is supported. A confirmed breach is stronger than a suspected incident. |
| Data Breach & Privacy — Which case alleges unlawful disclosure of personal information and seeks relief for the disclosure? | Broad | 2 | 1 | 0 | No data-breach privacy litigation concept distinct from response work. |
| eDiscovery & Records Management — Which engagement is limited to discovery and records-management support in litigation? | Unavailable | 2 | 0 | 1 | Litigation discovery and electronic records-production work. |
| Education — Which civil-rights matter involves a public school and an official raising qualified immunity? | Broad | 3 | 1 | 0 | Education setting and civil-rights claim. |
| Employer Restrictive Covenants — Which dispute concerns enforcement of an employee's post-employment restrictive covenant? | Broad | 3 | 1 | 0 | Post-employment enforcement proceeding. |
| Environment — Which matter concerns alleged liability for environmental contamination or toxic exposure? | Broad | 3 | 1 | 0 | No environmental liability or toxic-exposure issue concept. |
| ERISA & Employee Benefits — Which dispute concerns administration of an employee benefit plan? | Broad | 2 | 1 | 0 | No ERISA or employee-benefit-plan administration concept. |
| Fair Housing — Which claim alleges unlawful housing discrimination in a rental decision? | Unavailable | 2 | 0 | 1 | No fair-housing or housing-discrimination issue concept; available broad tags do not reliably represent the claim. |
| Financial Services — Which matter concerns alleged securities misconduct by a financial-services firm? | Broad | 3 | 1 | 0 | Alleged securities misconduct, financial-services firm, and arbitrated versus court-filed claims. |
| Healthcare Management Liability — Which matter concerns a provider organization's credentialing decision? | Broad | 2 | 0 | 0 | Link from the provider organization to the particular credentialing decision. |
| Homeowners Associations (HOA) — Which dispute concerns an HOA's contractual or governing-document obligations? | Broad | 2 | 0 | 0 | No HOA governance or association-liability concept. |
| Insurance Premium & Deductible Collection — Which matter seeks collection of an unpaid insurance premium or deductible? | Broad | 2 | 0 | 0 | No premium or deductible collection concept distinct from other insurance-contract disputes. |
| Intellectual Property — Which dispute alleges infringement of intellectual-property rights? | Broad | 2 | 1 | 0 | IP right and infringement; even a commercial-disputes filter misses noncommercial matters. |
| Lawyers Professional Liability — Which claim alleges deficient legal services by a lawyer? | Direct | 2 | 0 | 0 | Direct concept |
| Life Sciences — Which matter concerns a life-sciences company's product-related liability? | Broad | 3 | 1 | 0 | No life-sciences industry concept or biologic-product subtype. |
| Mass Tort Litigation — Which matter involves coordinated claims by many plaintiffs alleging toxic exposure? | Broad | 3 | 1 | 0 | No mass-tort aggregation or toxic-exposure concept; tags identify only the underlying tort issue. |
| Media — Which dispute concerns alleged defamation in a published news story? | Broad | 3 | 1 | 0 | Defamation, publication and news media. |
| Medical Malpractice — Which claim alleges a healthcare professional breached the clinical standard of care? | Direct | 2 | 0 | 0 | Direct concept |
| Products Liability — Which claim alleges injury from a defect in a consumer product? | Broad | 3 | 1 | 0 | No distinct product-defect subtype beyond the broad products-liability practice tag. |
| Property Insurance Coverage — Which file asks whether a property policy covers business interruption after physical damage? | Broad | 3 | 1 | 0 | Physical damage trigger and its relationship to the interruption. |
| Real Estate Professional Liability — Which claim alleges a real-estate agent negligently failed to disclose a property defect? | Broad | 2 | 0 | 0 | No real-estate broker or agent professional-liability concept. |
| Retail, Hospitality & Beverage — Which claim alleges a customer was injured by a hazardous condition at a hotel? | Broad | 3 | 1 | 0 | Hotel setting and customer role. |
| Sexual Misconduct & Human Trafficking — Which matter concerns alleged institutional failure to prevent sexual misconduct or trafficking? | Broad | 2 | 1 | 0 | No sexual-misconduct, trafficking, or institutional-protection issue concept. |
| Tech E&O Litigation — Which dispute alleges a technology vendor's professional service caused client loss? | Broad | 2 | 0 | 0 | No technology errors-and-omissions or professional-services subtype. |
| Transactional Risks / Representations & Warranties — Which engagement concerns policy coverage for a representation-and-warranty insurance claim after an acquisition? | Broad | 2 | 0 | 0 | Representations-and-warranties policy, acquisition context, and source of the insured claim. |
| Transportation — Which trucking claim alleges negligent selection of a motor carrier? | Direct | 2 | 0 | 0 | Direct concept |
| Wage & Hour — Which employment matter alleges unpaid overtime or other wage-and-hour violations? | Direct | 2 | 0 | 0 | Direct concept |
| Workplace Health & Safety — Which matter concerns an employer's workplace-safety compliance obligations? | Broad | 3 | 1 | 0 | Employer safety program, inspection and applicable regulatory issue. |
