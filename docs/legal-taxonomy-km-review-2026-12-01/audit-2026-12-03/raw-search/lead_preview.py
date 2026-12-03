"""Optional lead ordering for untagged texts. No source passage means no supported answer."""


def suggested_labels_preview(frozen_ranker, question, limit=5):
    if not isinstance(limit, int) or limit < 1:
        raise ValueError("limit must be a positive integer")
    rankings, recognized = frozen_ranker.rank(question)
    return {"leads": rankings["bm25_document_passage"][:limit],
            "suggested_sali_ids": recognized,
            "status": "unverified_leads" if rankings["bm25_document_passage"] else "no_lexical_leads",
            "supported_answer": None}
