"""Recount the blind judgments and exercise the proposed lead display offline."""
import argparse
from collections import Counter
from hashlib import sha256
import json
from pathlib import Path
import sys

from lead_preview import as_leads, suggested_labels_preview

HERE = Path(__file__).resolve().parent


def read(name):
    return json.loads((HERE / name).read_bytes())


def evaluate(receipt, keys, ids):
    corpus = set(receipt["rankedCorpusIds"])
    if not corpus <= ids:
        raise ValueError("receipt includes an unjudged document")
    totals = {}
    for row in receipt["rankings"]:
        expected = set(keys[row["id"]]["positive"])
        if not expected <= corpus:
            raise ValueError("known positive absent; cannot grade as an empty query")
        for method, ranking in row["allDocuments"].items():
            if len(ranking) != len(set(ranking)) or set(ranking) - corpus:
                raise ValueError("invalid ranking")
            counts = totals.setdefault(method, Counter())
            counts["answerable"] += bool(expected)
            counts["firstUsable"] += bool(expected.intersection(ranking[:1]))
            counts["usableInThree"] += bool(expected.intersection(ranking[:3]))
            counts["emptyTasks"] += not expected
            counts["leadOnEmpty"] += not expected and bool(ranking)
        preview = as_leads(row["allDocuments"], row["recognizedConcepts"], 3)
        if preview["leads"] != row["allDocuments"]["bm25_document_passage"][:3] or preview["supported_answer"] is not None:
            raise AssertionError("labels changed default ordering or asserted a holding")
    return {name: dict(counts) for name, counts in totals.items()}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--reference", type=Path, help="optional restored Python reference for a raw-query integration test")
    args = parser.parse_args()
    blind = read("blinded-judgments.json")
    ids = set(blind["judgedDocumentIds"])
    keys = {q["id"]: q for group in blind["groups"] for q in group["questions"]}
    if len(ids) != 24 or len(keys) != 36 or sum(g["judgedPairs"] for g in blind["groups"]) != 864:
        raise AssertionError("blind coverage differs")
    report = read("comparison.json")
    for run in report["runs"]:
        receipt = read(run["file"])
        if receipt["rankerSha256"] != sha256((HERE / "ranker.py").read_bytes()).hexdigest():
            raise AssertionError("wrong frozen method")
        if receipt["panelSha256"] != sha256((HERE / "panel.json").read_bytes()).hexdigest():
            raise AssertionError("wrong frozen panel")
        if evaluate(receipt, keys, ids) != run["allPooled"]:
            raise AssertionError("saved cross-panel metrics differ from independent recount")
    if args.reference:
        sys.path.insert(0, str(args.reference.resolve()))
        from ranker import RawSearch
        lexicon = json.loads((args.reference / "sali-search-lexicon.json").read_bytes())
        corpus = [{"id":"one","text":"The supermarket's wet floor injured a customer who entered the aisle."},
                  {"id":"two","text":"The appeal involves only customs tariffs."}]
        engine = RawSearch(corpus, lexicon)
        question = "Find an appeal about a wet supermarket floor and an injured customer."
        baseline = engine.rank(question)[0]["bm25_document_passage"]
        actual = suggested_labels_preview(engine, question)
        if baseline[:1] != ["one"] or actual["leads"] != baseline or not actual["suggested_sali_ids"]:
            raise AssertionError("recognized procedure distorted the default lead list")
        if actual["supported_answer"] is not None:
            raise AssertionError("unqualified hit became a certified answer")
        if suggested_labels_preview(engine, "xyzzqq")["status"] != "no_lexical_leads":
            raise AssertionError("unmatched vocabulary should produce no lexical leads")
    print(f"Recounted {len(report['runs'])} measured run(s), 36 keys and 864 blind pair judgments.")


if __name__ == "__main__":
    main()
