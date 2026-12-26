"use strict";
const assert=require("node:assert/strict"),fs=require("node:fs"),path=require("node:path");
const hash=s=>require("node:crypto").createHash("sha256").update(s,"utf8").digest("hex");
const files=["proof.js","relationships.js","assignment-fixtures.js","assignment.js"];
const source=files.map(n=>fs.readFileSync(path.join(__dirname,"../albert-0.2",n),"utf8")).join("\n");
const pins=require("../albert-0.2/assignment-book.json");
const run=Function("variant","allow","hash","pins",source+"\nconst x=assignmentExhibits(variant,hash);return assignmentGate(x,{variant,seal:pins.seals[variant],revision:pins.revision},x.request,hash,allow);");
const bridge=require("./bridge.cjs").bridgeTests((v,allow)=>run(v,allow,hash,pins));
const controls=require("./tests.cjs").controlsTests();
const graph=require("./graph.cjs").graphTests();
const evaluation=require("./evaluate.cjs").evaluate();
const receipt=require("./results.json");
assert.deepStrictEqual({controls,graph,evaluation},receipt.results);
assert.equal(bridge.length,81);
console.log("ALBERT 0.2.1 OK",JSON.stringify({controls:controls.count,graph:graph.count,bridge:bridge.length,
 total:controls.count+graph.count+bridge.length,queries:evaluation.decisions.length,masked:evaluation.stress.length}));
console.table(evaluation.original);
console.table(evaluation.masked);
