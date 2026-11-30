# Proposed legal matter taxonomy

**For the KM director · Review candidate 0.2.2**

When a lawyer asks for prior matters, a similar incident can turn up work for the wrong client or the wrong proceeding. This proposal adds searchable distinctions for what the firm did, whom it represented, the issue at stake, and the evidence behind the search result. FMG could adopt selected ideas, extend its vocabulary, or keep its existing codes and add a crosswalk.

**What would we like your feedback on?** Pick one recurring matter search and tell us which false matches would make the results unusable. The examples use fictional codes and matters. A design review can begin with a search question alone.

## Two worked examples

| Fictional matter | What a more precise search can show |
| --- | --- |
| Hotel negligent-security suit and a related coverage proceeding | Our Firm represented the hotel in the liability defense. The carrier paid, and outside counsel represented it in the related coverage proceeding. Searching for Our Firm’s insurer clients should withhold both hotel-related engagements. |
| Warehouse first-party property coverage | Our Firm advised the carrier about a flood coverage issue. It belongs in the insurer-client search. Advice, a coverage position, a filing, and a legal outcome each have separate fields and evidence. |

[Worked records and evidence](../worked-matters.json)

## What FMG could borrow

- **Separate facets.** Practice, issue, matter and engagement, proceeding, party role, document, work activity, and evidence timestamps serve different search questions. Insurance coverage and underlying defense can share an incident and remain distinct engagements.
- **An optional crosswalk.** Keep the original code and version. Add supported search terms and show what needs review. A reverse search for a deposition transcript can return two plausible codes and ask for review. A deposition event has its own term.
- **An auditable result.** A result can show when a mapping became known. The cutoff check keeps a mapping first observed June 5 out of a June 4 view.

[Complete candidate vocabulary](../practice-vocabulary.json) · [Example crosswalk](../fictional-firm-crosswalk.json) · [Proposed SALI links](../sali-alignment.proposed.json)

[QA and exceptions](ai/QA.md) explain the synthetic tests, public-source checks, and open issues. The pilot would use FMG-approved judgments for any claim about real search quality. [Give this package to your AI reviewer](ai/START_HERE.md).
