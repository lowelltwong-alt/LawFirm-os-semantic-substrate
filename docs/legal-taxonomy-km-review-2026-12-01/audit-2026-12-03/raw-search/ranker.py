"""Rank full untagged decisions. This module receives query text, document text and a fixed SALI lexicon."""
from collections import defaultdict

from evidence_search import EvidenceSearch, words


def concept_ids(text, aliases):
    tokens = " " + " ".join(words(text)) + " "
    return {ident for phrase, ident in aliases.items() if " " + phrase + " " in tokens}


def phrase_index(lexicon):
    meanings = defaultdict(set)
    for entry in lexicon["entries"]:
        for name in [entry["label"], *entry["aliases"]]:
            phrase = " ".join(words(name))
            if phrase:
                meanings[phrase].add(entry["iri"])
    return {phrase: next(iter(ids)) for phrase, ids in meanings.items() if len(ids) == 1}


def parent_ranking(passages, parents):
    order = {}
    for passage in passages:
        order.setdefault(parents[passage["id"]], None)
    return list(order)


def fuse(lists):
    scores = defaultdict(float)
    for ranked in lists:
        for position, ident in enumerate(ranked, start=1):
            scores[ident] += 1 / (60 + position)
    return sorted(scores, key=lambda ident: (-scores[ident], ident))


class RawSearch:
    def __init__(self, documents, lexicon):
        self.rows = [{"id": row["id"], "text": row["text"]} for row in documents]
        self.aliases = phrase_index(lexicon)
        self.concepts = {}
        self.passages = []
        self.parents = {}
        for doc in self.rows:
            ident = doc["id"]
            self.concepts[ident] = concept_ids(doc["text"], self.aliases)
            tokens = words(doc["text"])
            for offset in range(0, len(tokens), 160):
                chunk = tokens[offset:offset + 200]
                pid = f"{ident}/{offset:07d}"
                self.parents[pid] = ident
                self.passages.append({"id": pid, "text": " ".join(chunk)})
                if offset + 200 >= len(tokens):
                    break

    def rank(self, question):
        full = [row["id"] for row in EvidenceSearch._lexical(question, self.rows)]
        windows = parent_ranking(EvidenceSearch._lexical(question, self.passages), self.parents)
        baseline = fuse([full, windows])
        query_ids = concept_ids(question, self.aliases)
        counts = {ident: len(query_ids & ids) for ident, ids in self.concepts.items()}
        # Tie by the strong lexical comparator. Do not promote zero-overlap records.
        matched = [ident for ident in baseline if counts[ident]]
        matched.sort(key=lambda ident: -counts[ident])
        assisted = fuse([full, windows, matched])
        return {"bm25": full, "bm25_document_passage": baseline,
                "sali_plus_document_passage": assisted}, sorted(query_ids)
