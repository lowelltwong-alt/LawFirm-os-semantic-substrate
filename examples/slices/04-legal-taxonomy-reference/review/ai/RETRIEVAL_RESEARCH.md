# Research proposal for finding appropriate prior matters

The [later QA digest](../evidence/LATER-QA.md) records completed synthetic and public-source checks. This paper describes possible follow-up methods for a firm pilot.

## Decision

Ask the KM director to choose one prior-matter search and decide what makes a match useful. For example, use prior motor-carrier injury defense and look for party represented, claim, service, and any required procedural stage. Keep public precedent research as a separate proposal with jurisdiction, precedential weight, and legal issue requirements.

## Compare three options

| Option | What to test | What a failure would tell us |
| --- | --- | --- |
| Keyword search and available codes | Run the workflow with existing-style inputs on the synthetic corpus | Establish where phrase variation or overloaded codes obscure relevant matters |
| Add taxonomy filters | Add practice, service, claim or issue, party type, and stage where independently evidenced | Identify the value and data cost of each facet |
| Add explicit relationships | Link which firm represents whom, in which proceeding or engagement, as of a given date | Find out whether relationship-aware queries remove false matches and separate related proceedings |

Use the same corpus and blinded relevance judgments for each option. Measure the share of appropriate results in the first page, missed appropriate matters against the judged set, material false inclusions, time to a usable result, and the work to supply each field. Track unknown and conflicting tags separately. Follow the holdout and review protocol in [QA](QA.md). [Information retrieval evaluation](https://nlp.stanford.edu/IR-book/html/htmledition/evaluation-of-ranked-retrieval-results-1.html)

## Where entropy helps

Once reviewers have labeled enough examples, ask how much a field reduces uncertainty about whether a result belongs in the search. For insurer-client experience, a carrier’s presence may tell us little. A reliably sourced representation relationship may tell us much more. Compare the same query with and without that field and check what happens when evidence is missing. If the sample supports it, estimate conditional entropy or mutual information on held-out data. Legal importance, error costs, and maintainability still need separate judgment. [Shannon’s mathematical theory of communication](https://doi.org/10.1002/j.1538-7305.1948.tb01338.x)

## Governance and ontology

For this research, designate a KM owner of the search criteria and a practice reviewer of legal fit. Version the vocabulary and crosswalk, retain source assignments, record mapping rationale and disagreements, and keep access to any eventual firm data within authorized firm systems. Start with synthetic records.

The current candidate already has a small relationship model for matters, engagements, proceedings, parties, and evidence. Improve the taxonomy when reviewers consistently need a missing or ambiguous search term. Improve the ontology when the same labels produce recurring false matches because the system cannot express who acted in which capacity, the relationship to another proceeding, or when a fact applied. Expand those relationships only where the benchmark shows the need.
