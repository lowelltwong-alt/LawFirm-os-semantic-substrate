// A narrow, synthetic projection. Recompute eligibility before exposing any linked data.
function answerGraph(query, ledger, allow) {
  const answer = prove(query,ledger,allow);
  if (answer.status !== "supported") return {"@graph":[]};
  const iri = value => "urn:albert:example:" + encodeURIComponent(value);
  const terms = "urn:albert:field:";
  const nodes = [...answer.evidence,...answer.history].map(cite=>{
    const isChange = answer.history.includes(cite);
    // Project only the immutable scalar values returned by the evidence check.
    const fact = {...query,...cite,id: cite.relation};
    const node = {"@id":iri(fact.id), "@type":[iri(isChange ? "change" : fact.type)]};
    for (const name of [...identityFields,"effective","recorded","reviewer","version","quote","start"]) {
      node[terms+name] = [{"@value":fact[name]}];
    }
    node["http://www.w3.org/ns/prov#wasDerivedFrom"] =
      [{"@id":iri(JSON.stringify([cite.source,cite.version]))}];
    if (!isChange && fact.type === "ruling") node[terms+"outcome"] = [{"@value":fact.outcome}];
    if (isChange) {
      node[terms+"changes"] = [{"@id":iri(fact.changedRelation)}];
      node[terms+"action"] = [{"@value":fact.action}];
    }
    return node;
  });
  return {"@graph":nodes};
}
function projectionChecks() {
  const {query,ledger} = fixture(1);
  const ok = () => true;
  const checks = [];
  function check(label, condition) {
    if (!condition) throw Error(label);
    checks.push(label);
  }
  const graph = answerGraph(query,ledger,ok);
  check("one role and one ruling",graph["@graph"].length===2);
  check("revocation removes both nodes",answerGraph(query,ledger,s=>s.kind !== "order")["@graph"].length===0);
  check("deny without a policy",answerGraph(query,ledger)["@graph"].length===0);
  const row = ledger.facts[1];
  const original = ledger.sources[1];
  ledger.facts.unshift({...row,state:"candidate",outcome:"denied",quote:"Unreviewed candidate data"});
  check("duplicate candidate cannot replace reviewed graph", JSON.stringify(answerGraph(query,ledger,ok))===JSON.stringify(graph));
  ledger.facts.shift();
  check("suggested fact is provisional",suggest(row.quote).state==="candidate");
  check("reject quoted or attributed ruling",suggest("Counsel argues: "+row.quote)===null);
  row.state="candidate";
  check("no candidate promotion",prove(query,ledger,ok).status==="unverified");
  row.state="reviewed";
  const opposite = {...row,id:"opposing",source:"later",outcome:outcomePairs[row.outcome]};
  opposite.quote=sourceLine(opposite);
  ledger.facts.push(opposite);
  ledger.sources.push({...original,id:opposite.source,text:opposite.quote});
  const change = {...row,id:"review1",relation:opposite.id,action:"vacated",source:"amendment",
    effective:"2026-05-20",recorded:"2026-06-09"};
  change.quote="Court vacated opposing on "+query.target+" for "+query.client+" in "+query.proceeding+".";
  const notice={...original,id:change.source,kind:"change",effective:change.effective,
    recorded:change.recorded,text:change.quote};
  ledger.changes.push(change);
  ledger.sources.push(notice);
  check("earlier vacatur cannot erase conflict", prove(query,ledger,ok).status==="conflict");
  notice.effective=change.effective="2026-06-08";
  check("sourced change retained",prove(query,ledger,ok).history[0].relation==="review1");
  check("change in graph",answerGraph(query,ledger,ok)["@graph"].length===3);
  const historyNode = answerGraph(query,ledger,ok)["@graph"].find(n=>n["@id"].endsWith(":review1"));
  check("typed change without inherited outcome",historyNode["@type"][0]==="urn:albert:example:change" &&
    !Object.hasOwn(historyNode,"urn:albert:field:outcome"));
  ledger.sources[2].effective="2026-06-09";
  check("vacatur predates operative source",prove(query,ledger,ok).status==="conflict");
  ledger.sources[2].effective=opposite.effective;
  change.reviewer=change.author+" ";
  check("reviewer whitespace",prove(query,ledger,ok).status==="conflict");
  change.reviewer="KM";
  ledger.changes.push({...change});
  check("duplicate change ID",prove(query,ledger,ok).status==="unverified");
  return checks;
}
