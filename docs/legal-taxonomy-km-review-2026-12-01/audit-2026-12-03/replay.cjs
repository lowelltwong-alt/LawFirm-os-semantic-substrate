"use strict";

const assert = require("node:assert/strict");
const engine = require("./orders.cjs");
const {evaluate} = require("./evaluate.cjs");
const development = require("./development.json");
const heldout = require("./heldout.json");
const receipt = require("./receipt.json");

function verify(panel, saved) {
  const measured = evaluate(engine, panel.documents, panel.tasks);
  assert.deepEqual(measured, saved);
  assert.equal(measured.sameRulingExact, panel.tasks.length);
  for (const task of panel.tasks) {
    const result = engine.searchOrders(panel.documents, task.query);
    assert.equal(result.status, task.expected.length ? "supported" : "no_supported_match_in_collection");
    for (const hit of result.matches) assert.ok(engine.supportsClaim(panel.documents, hit));
  }
  return measured;
}

const dev = verify(development, receipt.development);
const fresh = verify(heldout, receipt.heldout);
const query = development.tasks.find(t => t.id === "D2").query;
const hit = engine.searchOrders(development.documents, query).matches[0];
for (const change of [{outcome: "granted"}, {id: "R114"}, {caseId: "Rymer"},
                      {page: 15}, {date: "2026-01-01"}, {excerpt: "Opposite outcome"},
                      {url: hit.url.replace("page=16", "page=15")}]) {
  assert.equal(engine.supportsClaim(development.documents, {...hit, ...change}), false);
}
const withoutExcerpt = [{...development.documents[0], facts: [{...development.documents[0].facts[0], excerpt: ""}]}];
assert.equal(engine.searchOrders(withoutExcerpt, query).status, "insufficient_evidence");
for (const invalid of [{}, {...query, asOf: "2026-02-31"}, {...query, client: "unknown"}]) {
  assert.equal(engine.searchOrders(development.documents, invalid).status, "incomplete_query");
}
for (const [id, actual] of [["T89", "left-on-remand"], ["T66", "reversed-and-remanded"]]) {
  const task = heldout.tasks.find(t => t.id === id);
  assert.deepEqual(engine.explainCaseMiss(heldout.documents, task.query).map(x => x.outcome), [actual]);
}
const missing = heldout.tasks.find(t => t.id === "T47");
assert.deepEqual(engine.explainCaseMiss(heldout.documents, missing.query), []);
// Fictional twins differ only in the recorded outcome. Opaque IDs and reversed
// input order make a case-name shortcut distinguishable from following the fact.
const twin = (id, outcome) => ({
  id, caseId: id, date: "2026-01-15", url: "https://example.invalid/" + id + ".pdf",
  facts: [{issue: "appraisal", action: "vacate", outcome, page: 1,
    excerpt: "The motion to vacate is " + outcome + "."}]
});
const twinQuery = {issue: "appraisal", action: "vacate", outcome: "granted"};
for (const [first, second, expected] of [["granted", "denied", "X04"], ["denied", "granted", "X91"]]) {
  const documents = [twin("X91", second), twin("X04", first)];
  assert.deepEqual(engine.searchOrders(documents, twinQuery).matches.map(x => x.id), [expected]);
}
console.log("Exact document sets: development " + dev.sameRulingExact + "/" + dev.tasks +
  ", held-out " + fresh.sameRulingExact + "/" + fresh.tasks + ". Citation and no-match regressions passed.");
