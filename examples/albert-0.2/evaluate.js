function evaluateAlbert() {
  const data = panel();
  const result = compare(data);
  const metrics = Object.fromEntries(Object.entries(result.methods).map(([name,m])=>[name,{
    ...m.metrics, missedAt1:m.errors.missedAt1.length, abstainedOnAnswerable:m.errors.falseAbstention.length
  }]));
  const rows = data.queries.map((q,i)=>({
    id:q.id,practice:q.tags[0],expected:data.keys.find(k=>k.id===q.id).expected,
    ...Object.fromEntries(Object.entries(result.methods).map(([name,m])=>[name,m.perQuery[i].ranked.slice(0,5)]))
  }));
  return {summary:metrics,rows,ablation:result.tagSensitivity};
}
// Post-holdout diagnostic. Neither list establishes legal truth.
function findLeads(row) {
  return {structuredCandidates:row.grounded,
    reviewOnly:row.bm25.filter(id=>!row.grounded.includes(id))};
}
function summarize(result) {
  const groups = {};
  let missing = 0, recovered = 0, unsupported = 0;
  for (const row of result.rows) {
    const stats = groups[row.practice] ??= {answerable:0,keywordFirst:0,structuredFirst:0,
      noAnswer:0,correctEmpty:0,partialMiss:0,falseEmpty:0};
    const {structuredCandidates,reviewOnly} = findLeads(row);
    if (row.expected.length) {
      stats.answerable++;
      if (row.expected.includes(row.bm25[0])) stats.keywordFirst++;
      if (row.expected.includes(row.grounded[0])) stats.structuredFirst++;
      if (!row.grounded.length) stats.falseEmpty++;
      else if (row.expected.some(id=>!row.grounded.includes(id))) stats.partialMiss++;
    } else {
      stats.noAnswer++;
      if (!row.grounded.length) stats.correctEmpty++;
    }
    unsupported += structuredCandidates.filter(id=>!row.expected.includes(id)).length;
    for (const id of row.expected.filter(id=>!structuredCandidates.includes(id))) {
      missing++;
      if (reviewOnly.includes(id)) recovered++;
    }
  }
  return {metrics:result.summary,groups,missing,recovered,unsupported,ablation:result.ablation};
}
function verifyAlbert() {
  const independent = independentChecks(prove,suggest);
  if (independent.cases.some(row=>!row.pass)) throw Error("Independent control failed");
  return {matrix:matrixChecks(),independent:independent.cases,graph:graphChecks(),projection:projectionChecks()};
}
