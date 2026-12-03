"use strict";

function sorted(ids) {
  return [...new Set(ids)].sort();
}

function evaluate(engine, documents, tasks) {
  const rows = [];
  for (const task of tasks) {
    const result = engine.searchOrders(documents, task.query);
    const qualifications = sorted(result.matches.map(row => row.id));
    const documentBaseline = sorted(engine.documentFilter(documents, task.query));
    const expected = sorted(task.expected);
    rows.push({task: task.id, expected, documentBaseline, qualifications, status: result.status,
      citations: result.matches.map(({id, url, excerpt}) => ({id, url, excerpt})),
      baselineExact: JSON.stringify(documentBaseline) === JSON.stringify(expected),
      sameRulingExact: JSON.stringify(qualifications) === JSON.stringify(expected)});
  }
  return {documents: documents.length, tasks: rows.length, judgedPairs: documents.length * rows.length,
    baselineExact: rows.filter(r => r.baselineExact).length,
    sameRulingExact: rows.filter(r => r.sameRulingExact).length, rows};
}

module.exports = {evaluate};
