"""Use free-text retrieval to suggest leads and optional taxonomy filters.

No court source is fetched by this program and none of these ranks verifies a holding.
Call with rows containing only id/text from your authorized local corpus.
"""


def as_leads(rankings, concepts, limit=5):
    if type(limit) is not int or limit < 1:
        raise ValueError("limit must be a positive integer")
    ordered = rankings["bm25_document_passage"]
    return {"leads": ordered[:limit], "suggested_sali_ids": list(concepts),
            "status": "unverified_leads" if ordered else "no_lexical_leads",
            "supported_answer": None}


def suggested_labels_preview(frozen_ranker, question, limit=5):
    rankings, recognized = frozen_ranker.rank(question)
    return as_leads(rankings, recognized, limit)
