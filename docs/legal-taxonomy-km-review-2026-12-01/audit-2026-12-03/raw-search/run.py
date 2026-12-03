"""Offline comparison on individually supplied public court or agency decisions.

The data directory contains files named by document ID with .pdf or .html as specified
in panel.json. No file is downloaded by this program. Raw documents stay in that directory.
"""
import argparse
from collections import Counter
from hashlib import sha256
from html.parser import HTMLParser
import json
from pathlib import Path
import re
import sys


class OpinionText(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.parts = []
        self.hidden = 0

    def handle_starttag(self, tag, attrs):
        if tag in {"script", "style", "noscript", "nav"}:
            self.hidden += 1

    def handle_endtag(self, tag):
        if tag in {"script", "style", "noscript", "nav"} and self.hidden:
            self.hidden -= 1

    def handle_data(self, data):
        if not self.hidden:
            self.parts.append(data)


def read_text(path):
    if path.suffix == ".pdf":
        from pypdf import PdfReader
        pages = PdfReader(path).pages
        text = "\n".join(page.extract_text() or "" for page in pages)
        return text, len(pages)
    parser = OpinionText()
    raw = path.read_bytes()
    try:
        html = raw.decode("utf-8-sig")
    except UnicodeDecodeError:
        html = raw.decode("windows-1252")
    parser.feed(html)
    return " ".join(parser.parts), None


def digest(data):
    return sha256(data).hexdigest()


def compare(panel, documents, lexicon, raw_search):
    outputs = []
    for group in panel["groups"]:
        ids = {row["id"] for row in group["documents"]}
        task_ids = [t["id"] for t in group["questions"]]
        if len(ids) != 4 or len(set(task_ids)) != 6:
            raise ValueError("each panel must contain four documents and six distinct questions")
        for task in group["questions"]:
            if set(task["positive"]) - ids or set(task["nearMiss"]) - ids:
                raise ValueError("judgment outside panel")
            if set(task["positive"]) & set(task["nearMiss"]):
                raise ValueError("conflicting grades")
    # Compare within each sealed four-document topic set. Every pair is judged here.
    # Also retain all-corpus rankings for later blind judgments. Do not assume that
    # a document outside the author's panel is irrelevant to that author's question.
    overall = raw_search(documents, lexicon)
    for group in panel["groups"]:
        ids = {row["id"] for row in group["documents"]}
        local = raw_search([row for row in documents if row["id"] in ids], lexicon)
        for task in group["questions"]:
            local_ranks, concepts = local.rank(task["text"])
            pooled_ranks, _ = overall.rank(task["text"])
            outputs.append({"id": task["id"], "withinPanel": local_ranks,
                            "allDocuments": pooled_ranks, "recognizedConcepts": concepts})
    return outputs


def summarize(panel, ranks):
    keys = {t["id"]: t for group in panel["groups"] for t in group["questions"]}
    metrics = {}
    for method in ranks[0]["withinPanel"]:
        totals = Counter()
        for r in ranks:
            task = keys[r["id"]]
            expected = set(task["positive"])
            leaders = r["withinPanel"][method][:3]
            totals["answerable"] += bool(expected)
            totals["knownPositivePairs"] += len(expected)
            totals["firstUsable"] += bool(expected.intersection(leaders[:1]))
            totals["usableInThree"] += bool(expected.intersection(leaders))
            totals["knownPositivesInThree"] += len(expected.intersection(leaders))
            totals["emptyTasks"] += not expected
            totals["leadOnEmpty"] += not expected and bool(leaders)
            totals["namedNearMissesInThree"] += len(set(leaders).intersection(task["nearMiss"]))
        metrics[method] = dict(totals)
    return metrics


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--documents", required=True, type=Path)
    parser.add_argument("--reference", required=True, type=Path, help="reference directory from the restored review kit")
    parser.add_argument("--source-edition", type=Path, help="optional identity-verified edition manifest keyed by document ID")
    parser.add_argument("--out", required=True, type=Path, help="a new JSON file")
    args = parser.parse_args()
    if args.out.exists():
        parser.error("choose a new output file")
    sys.path.insert(0, str(args.reference.resolve()))
    from ranker import RawSearch
    here = Path(__file__).resolve().parent
    panel = json.loads((here / "panel.json").read_text(encoding="utf-8"))
    lexicon = json.loads((args.reference / "sali-search-lexicon.json").read_text(encoding="utf-8-sig"))
    editions = json.loads(args.source_edition.read_text(encoding="utf-8")) if args.source_edition else {}
    records, manifest, failures = [], {}, {}
    for group in panel["groups"]:
        for doc in group["documents"]:
            ident = doc["id"]
            if not re.fullmatch(r"[A-F][1-4]", ident) or ident in manifest or ident in failures:
                raise ValueError("invalid or duplicate document ID")
            edition = editions.get(ident, doc)
            if edition["format"] not in {"pdf", "html"}:
                raise ValueError("unknown media type")
            path = args.documents / (ident + "." + edition["format"])
            try:
                text, pages = read_text(path)
                if len(text.split()) < 80:
                    raise ValueError("insufficient machine-readable decision text")
                manifest[ident] = {"url": edition["url"], "officialUrl": doc["url"], "bytesSha256": digest(path.read_bytes()),
                                   "textSha256": digest(text.encode()), "words": len(text.split()),
                                   "pdfPages": pages}
                records.append({"id": ident, "text": text})
            except Exception as exc:
                failures[ident] = {"error": type(exc).__name__, "detail": str(exc)}
    result = {"panelSha256": digest((here / "panel.json").read_bytes()),
              "rankerSha256": digest((here / "ranker.py").read_bytes()),
              "lexiconSha256": digest((args.reference / "sali-search-lexicon.json").read_bytes()),
              "documents": manifest, "sourceFailures": failures}
    if editions:
        result["alternateEditions"] = editions
    complete = [g for g in panel["groups"] if all(d["id"] in manifest for d in g["documents"])]
    result["completeGroups"] = [g["name"] for g in complete]
    # Incomplete strata produce source receipts only. Complete strata remain separately usable.
    # Whole-collection metrics require every source. No substitution after opening the keys.
    if complete:
        included = {d["id"] for g in complete for d in g["documents"]}
        subpanel = {"groups": complete}
        ranks = compare(subpanel, [r for r in records if r["id"] in included], lexicon, RawSearch)
        result["rankedCorpusIds"] = sorted(included)
        result["withinPanel"] = summarize(subpanel, ranks)
        result["rankings"] = ranks
    with args.out.open("x", encoding="utf-8") as f:
        json.dump(result, f, indent=2, ensure_ascii=False)
        f.write("\n")
    print(json.dumps({"completeGroups": result["completeGroups"], "sources": len(manifest),
                      "failures": sorted(failures), "withinPanel": result.get("withinPanel", {})}))
    if failures:
        raise SystemExit(2)


if __name__ == "__main__":
    main()
