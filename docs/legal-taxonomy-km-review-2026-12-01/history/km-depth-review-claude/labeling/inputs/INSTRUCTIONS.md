# Blind tagging task

You are tagging short synthetic summaries of law-firm matters for a matter index.
Read only `summaries.json` and the one vocabulary file named in your assignment.

For each summary, list the concept ids from that vocabulary that the summary's facts support.
- Use each concept's definition, inclusion and exclusion notes.
- A summary may need several facets (practice, issue, work-event, document) or none.
- Do not tag on a guess. If no concept is supported, return an empty list.
- You need not add a broader term when a narrower one applies; the index adds ancestors.
- Use only ids that appear in your vocabulary file.

Write one JSON file: {"labels": {"L01": ["id", ...], ...}, "notes": {"L07": "short reason when unsure"}}.
Include every summary id in "labels".
