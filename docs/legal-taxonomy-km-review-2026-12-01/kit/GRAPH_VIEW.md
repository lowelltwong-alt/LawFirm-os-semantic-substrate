# SALI vocabulary and grounded knowledge graph

The [December 1 proof graph](reference/proof_graph.py.txt) represents requirements, decisions and their evidence in Turtle or JSON-LD. The [source-parity review](qa/discovery-proof-review.md) checks wrong motions, opposing outcomes and source substitutions. The [build guide](DISCOVERY_BUILD.md) has a runnable example. The original search-term graph below remains available.

Use SALI identifiers for standard legal concepts. Use the evidence graph to connect those concepts to case records, engagements, proceedings, represented parties, and the source of each assertion. The graph can also carry a hash and evidence span for a case-specific subject whose wording belongs to the source record.

## Inspect a worked result

The [hotel search JSON](qa/hotel-search-example.json) shows the official transcript ID, exact scope, and source-backed synthetic representation evidence. The [Turtle graph](qa/anchored-hotel-example.ttl) shows just the derived result and links to two source spans: the term assignment and the firm/client relationship. Both spans point to a source revision fingerprint. The graph output does not serialize the source body or raw source-fact labels.

```mermaid
flowchart LR
    Q["Evidence-scoped search"] --> Result["Hotel defense in Tort Trial"]
    Result --> T["Official SALI deposition transcript ID"]
    Result --> R["Atlas Counsel represented Shore Hotel"]
    T --> S1["Document-tag evidence span"]
    R --> S2["Representation evidence span"]
    S1 --> Source["Versioned source record SHA-256"]
    S2 --> Source
```

The coverage proceeding contains a deposition event and has different counsel. It stays out of the transcript search. A source span first observed after the knowledge cutoff stays out of the earlier result. Evidence anchors identify Unicode code-point offsets and the exact UTF-8 source hash. The caller owns source authenticity and approval. The reference sample uses synthetic text.

## Portability and Logos reuse

RDF 1.1 and PROV-O provide a portable evidence model. Turtle is the readable exchange format and JSON-LD is available for web consumers. SHACL validates the graph contract. Keep source authority, vocabulary stewardship, and access enforcement in the calling application. [RDF 1.1](https://www.w3.org/TR/rdf11-concepts/) · [PROV-O](https://www.w3.org/TR/prov-o/) · [SHACL](https://www.w3.org/TR/shacl/)

The evidence anchoring module adapts the Logos pattern of versioned sources linked to exact spans. This candidate keeps source identity, revision, quote fingerprint, and offsets together. Logos's chunking and source-anchoring work remains a candidate for an ingestion adapter when real source documents are approved. [Evidence anchor implementation](reference/evidence_anchors.py.txt) · [Graph QA](qa/anchored-graph-final.log)

The [search benchmark](qa/STATUS.md) compares retrieval methods. Passing graph structure tests does not by itself demonstrate search gains.
