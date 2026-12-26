"use strict";
// Dependency-free replay from this directory or any working directory.
const fs = require("node:fs");
const path = require("node:path");
const assert = require("node:assert/strict");
function read(name) {
  return fs.readFileSync(path.join(__dirname,name),"utf8");
}
const source = ["proof.js","graph.js","panel.js","ranking.js","independent.js","matrix.js","projection.js","evaluate.js","relationships.js","defense-example.js","insurance-checks.js","independent-insurance.js","litigation.js","finance.js","insurance-review.js","operations.js","retainers.js","remittance.js","assignment-fixtures.js","assignment.js","assignment-checks.js"].map(read).join("\n");
const run = Function("digest","authority",source + "\nconst result=evaluateAlbert(); return {assignment:assignmentChecks(digest,authority,result.rows),...insuranceReview(),results:{rows:result.rows},summary:summarize(result),checks:verifyAlbert(),graph:answerGraph(fixture(1).query,fixture(1).ledger,()=>true)};");
function addressFor(name) {
  const address_struct = {environment:"example",authority_zone:"public",layer:"retrieval",
    domain:"legal_taxonomy",module:"albert_02",object_type:"artifact",object_id:"ART-albert-02-"+name,version:"v1"};
  return {address:"/"+Object.values(address_struct).join("/"),address_struct};
}
const digest = text=>require("node:crypto").createHash("sha256").update(text,"utf8").digest("hex");
const authority=JSON.parse(read("assignment-book.json"));
const output = run(digest,authority);
for (const [name,value] of Object.entries(output)) {
  const expected = JSON.parse(read(name+".json"));
  // Floating point logarithms can differ slightly between JS engines.
  const rounded = obj=>JSON.parse(JSON.stringify(obj,(_,v)=>typeof v==="number"?Number(v.toFixed(10)):v));
  assert.deepStrictEqual(rounded({...addressFor(name),...value}),rounded(expected),name+" receipt drift");
  console.log(name+" OK");
}
console.table(output.summary.metrics);
