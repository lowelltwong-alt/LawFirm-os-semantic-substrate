# What the three portable tests establish

The December 1, 2026 replay reproduced **five saved outputs for three KM questions**. The strongest evidence concerns preserving source codes and identifying when evidence is missing. The search trial also reproduced a failure that matters to a lawyer looking for precedent. [Replay receipt, commands and input fingerprints](three-test-replay.json)

## 1. Can two reviewers apply the fields consistently?

Two independent model readers agreed on **36 of 36 field decisions** across six short paraphrases of public decisions. Twelve agreements were shared unknowns about who retained defense counsel or whether indemnity was decided. Three fictional passages then varied those two facts deliberately. Each reader matched the prewritten key on **6 of 6 decisions**. For example, a retailer hired its lawyer and the insurer reimbursed invoices. Both readers correctly recorded that the insurer did not retain counsel and that the passage left indemnity unknown. This replay rescored saved judgments. It provides no new attorney judgments or measure of agreement on complete matter files. [Coding guide](../synthetic-readiness/coding-guide.json) · [Fictional contrasts](../synthetic-readiness/coding-contrast.json) · [Field results](../synthetic-readiness/coding-results.json)

## 2. Does search return a source that answers the question?

We ran the existing keyword ranker on two federal decisions in full text. It put the useful decision first for **2 of 2 answerable questions**. It also returned an unusable lead for **2 of 2 deliberately unanswerable questions**. A retailer won summary judgment; the same opinion ranked first when the question required a defense jury verdict. A separate panel of two coverage paraphrases produced the same counts. These are small development panels with prewritten questions. [Questions and ranks](../synthetic-readiness/public-search-results.json) · [Retailer's federal order](https://www.govinfo.gov/content/pkg/USCOURTS-txsd-4_22-cv-02458/pdf/USCOURTS-txsd-4_22-cv-02458-0.pdf)

With reviewed facts supplied, a separate proof check passed **13 requests in each of two fictional versions** of a split ruling. Changing only the comparative-fault ruling changed only the two corresponding grant and denial answers. The limited appeal supplied no evidence of a case-wide defense verdict. This demonstrates what explicit issue and proceeding fields can protect. Automatic extraction and improvement in everyday search remain unmeasured by this check. [Split-ruling inputs and recorded outcomes](../synthetic-readiness/split-ruling-results.json)

## 3. Can a firm retain its codes and historical reports?

The rehearsal exercised **26 assignments**, **21 distinct fictional code strings** and two dictionary versions containing 20 codes each. Independent review found two mappings that assumed more than the definitions supported. A delayed diagnosis did not establish an allegation of malpractice. A repurposed examination code did not establish the recorded sworn testimony required by the local deposition-event definition. Both mappings were held for review. The earlier meaning of the latter code still yielded a written transcript. The revised counts were **12 mapped, 7 partial and 7 requiring review**. Withdrawing one mapping changed exactly two derived assignments. Restoring it reproduced the original projection and preserved every source assignment and code total. [Before review](../synthetic-readiness/migration-before-review-20261201.json) · [Corrected rehearsal](../synthetic-readiness/migration-results.json)

Of nine selected assignments tested against pinned SALI concepts, **three yielded codebook comparison proposals** for two official concepts, Deposition Transcript and Deposition. Six were withheld. A bill for a deposition can suggest the event as a mapping candidate; the individual matter still needs evidence that the event occurred. FMG's own definitions, historical reports and mapping decisions remain unverified. [SALI comparison results](../synthetic-readiness/migration-sali-results.json)

## Reproduce the results

From the candidate folder, run the command below with the official pinned OWL file. The tested environment used Python 3.12.10, jsonschema 4.26.0 and pypdf 6.12.1. The driver stages a temporary copy, fetches the two federal PDFs from GovInfo, verifies their fingerprints, compares each output with its saved receipt, and prints the results. A network-restricted run reproduced the four offline checks and recorded a DNS failure on the public search check. [Replay driver](replay_three.py.txt) · [Restricted run](three-test-replay-network-restricted.json)

```text
python -B qa/km-review/replay_three.py --sali-owl /path/to/LMSS.owl
```

The package includes project-authored fictional material, short reviewer paraphrases and source metadata. The court PDFs are fetched into memory; the package includes their citations and hashes. Check the source terms before redistributing third-party material. The pinned SALI release carries the MIT license, which requires retention of its copyright and permission notice in copies or substantial portions. [Public input provenance](../synthetic-readiness/inputs/provenance.json) · [Pinned OWL](https://github.com/sali-legal/LMSS/blob/3f14749f5f24b207d6e8314443f02f6409ae8547/LMSS.owl) · [Release license](https://github.com/sali-legal/LMSS/blob/3f14749f5f24b207d6e8314443f02f6409ae8547/LICENSE)
