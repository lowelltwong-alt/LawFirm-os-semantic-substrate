"use strict";
// Independent expectations supplied in LFOS-B02. This is a regression harness, not economic logic.
function assignmentChecks(hash,book,rows) {
  const checks=[],outcomes={};
  const clone=x=>JSON.parse(JSON.stringify(x));
  const eq=(a,b)=>assignmentString(a)===assignmentString(b);
  function check(name,ok) { if (!ok) throw Error("Assignment regression: "+name); checks.push(name); }
  const yes=()=>true;
  function pin(v) { return {variant:v,revision:book.revision,seal:book.seals[v]}; }
  function ordered(v,reverse) {
    const x=assignmentExhibits(v,hash);
    if (reverse) for (const list of [x.facts,x.exhibits,...Object.values(x.book)]) list.reverse();
    return x;
  }
  function summary(a) {
    const {state,reason,selected,scope,options,observations,authorization,reopen}=a;
    return {state,reason,selected,scope,options,observations,authorization,reopen};
  }
  const expected={A:"Road2",B:"Yard3",C:"unverified-date",June:"Road1",forum:"no-match",
    missingProgram:"missing-program",missingDateBasis:"unverified-date",overlap:"overlap",
    unapproved:"unapproved",unknownRevision:"unknown-revision",late:"Road2",renumber:"RoadChange",
    expired:"delegation-review",changedCounsel:"counsel-review",expanded:"Road2",exhausted:"exhaustion-review",
    unknownLimit:"unknown-layer",conflict:"competing-instructions",sir:"retention-review",withdrawal:"Road2",
    rulings:"contradictory-orders",readerChange:"unauthorized-correction",joined:"mixed-occurrence",
    ack:"approval-required",mixed:"mixed-occurrence",stale:"stale-dependency",missingSpeaker:"misattribution",mixedInstruction:"mixed-occurrence"};
  check("all scenario pins",eq(Object.keys(expected).sort(),Object.keys(book.seals).sort()));
  const first={};
  const dollars=[
    {case:"A",tenths:12,grossUSD:240,comparisonUSD:200,term:"Road2"},
    {case:"B",tenths:12,grossUSD:240,comparisonUSD:160,term:"Yard3"},
    {case:"A",tenths:6,grossUSD:120,comparisonUSD:120,term:"Road2"},
    {case:"B",tenths:6,grossUSD:120,comparisonUSD:120,term:"Yard3"}];
  for (const reverse of [false,true]) {
    const prefix=reverse?"reverse / ":"forward / ";
    const test=(name,ok)=>check(prefix+name,ok);
    const answers={};
    for (const [variant,want] of Object.entries(expected)) {
      const x=ordered(variant,reverse);
      const a=assignmentGate(x,pin(variant),x.request,hash,yes);
      test(variant+" -> "+want,(a.reason??a.selected?.id)===want &&
        a.authorization==="none" && (a.state==="comparison" || a.selected===null));
      if (reverse) test(variant+" identical output",eq(a,first[variant]));
      else first[variant]=a;
      answers[variant]=a;
      outcomes[variant]=summary(a);
    }
    const {A,B,C}=answers;
    test("A fixed clause",A.selected.program==="Road" && A.selected.revision==="v2" &&
      A.selected.clause==="§4" && A.selected.minutes===60 && A.selected.policy==="Blue" && A.selected.claim==="41");
    test("B fixed clause",B.selected.program==="Yard" && B.selected.revision==="v3" &&
      B.selected.clause==="§9" && B.selected.minutes===48 && B.selected.policy==="Green" && B.selected.claim==="42");
    test("boundary and renumber",answers.June.selected.minutes===30 && answers.renumber.selected.clause==="§7");
    test("no held allowance",C.selected===null && C.options.every(o=>!Object.hasOwn(o,"minutes")) &&
      !sameInstruction(C,A.selected));
    test("exclude by reason",A.options.some(o=>o.id==="Road1" && o.reason==="date") &&
      A.options.some(o=>o.id==="Yard3" && o.reason==="program") &&
      B.options.some(o=>o.id==="Road2" && o.reason==="program"));
    for (const row of dollars) {
      const actual=answers[row.case],other=row.case==="A"?B:A;
      test("clause before dollars "+row.case+" "+row.tenths,actual.selected.id===row.term &&
        sameInstruction(actual,actual.selected) && !sameInstruction(actual,other.selected) &&
        !sameInstruction(actual,{...actual.selected,clause:other.selected.clause}));
    }
    test("driver, settlement, privilege and retention unresolved",Object.values(A.unresolved).every(s=>s==="unknown"));
    test("independent client and payor",A.roleResults.client.status==="supported" &&
      A.roleResults.other.status==="negated" && A.roleResults.funding.status==="supported" &&
      A.roleResults.coverage.status==="supported" && A.roleResults.memo.status==="negated");
    test("no inferred signal or date",A.observations.signal==="disputed" && A.observations.deadline===null &&
      A.observations.video==="unknown" && A.observations.service==="unknown" && A.observations.urgent.includes("human"));
    test("two transmissions one source",eq(A.observations.redOrigins,["red"]) &&
      A.findings.filter(f=>f.kind==="quotation" && f.speaker==="Claimant").length===2);
    test("objection addresses inference",A.observations.objectionTarget==="inference" &&
      A.findings.find(f=>f.id==="red").stance==="alleges");
    test("two orders separate",A.findings.filter(f=>f.kind==="order").length===2 &&
      A.findings.find(f=>f.id==="order").object==="denied");
    test("no authority from lead",A.leads.length===1 && A.work.authorization==="none" &&
      !A.work.evidence.includes("lead"));
    for (const [v,date,want] of [["late","2026-07-05","Road2"],["late","2026-07-06","RoadChange"],
        ["expanded","2026-07-04","expanded-scope"],["withdrawal","2026-07-04","withdrawn-dependency"]]) {
      const x=ordered(v,reverse);
      const q={...x.request,knownBy:date,asOf:v==="expanded"?date:x.request.asOf};
      const a=assignmentGate(x,pin(v),q,hash,yes);
      test(v+" known "+date,(a.reason??a.selected?.id)===want);
      if (want==="RoadChange") test("supersession",a.selected.minutes===45 &&
        a.options.some(o=>o.id==="Road2" && o.reason==="superseded"));
      if (v==="withdrawal") test("partial withdrawal",a.observations.invalidated.includes("amber") &&
        a.observations.invalidated.includes("objection") && a.observations.accounts.includes("red"));
      if (v==="expanded") test("reopen",a.reopen.includes("conflicts") && a.selected===null);
      test(v+" earlier knowledge preserved",eq(assignmentGate(x,pin(v),x.request,hash,yes),answers[v]));
      outcomes[v+"-"+date]=summary(a);
    }
    const x=ordered("A",reverse),q=x.request,p=pin("A");
    const run=(input=x,context=q,allow=yes)=>assignmentGate(input,p,context,hash,allow);
    const fact=(y,id)=>y.facts.find(r=>r.id===id);
    for (const [name,reason,change] of [
      ["changed hash","source-integrity",y=>y.exhibits.find(e=>e.id==="Exhibit-Road2").text+="x"],
      ["wrong span","span-binding",y=>fact(y,"Road2").span.start++],
      ["unsupported claim","span-binding",y=>fact(y,"red").kind="holding"],
      ["lost negation","span-binding",y=>fact(y,"other").stance="yes"],
      ["duplicate occurrence","duplicate-occurrence",y=>y.facts.push(fact(y,"red"))],
      ["wrong claim","span-binding",y=>fact(y,"client").scope.claim="42"],
      ["stale qualifier","unavailable",y=>y.facts=y.facts.filter(f=>f.id!=="view")],
      ["absent approval","unavailable",y=>y.facts=y.facts.filter(f=>f.id!=="clearance")],
      ["unsupported role","untrusted-change",y=>y.book.rows.find(r=>r.id==="client").to="Driver"],
      ["altered date","span-binding",y=>fact(y,"assignment").object.verifiedDate="2026-06-30"]
    ]) {
      const y=clone(x); change(y);
      test(name,run(y).reason===reason);
    }
    for (const predicate of ["represents","appoints","fundsDefense","issuedBy","insuredForClaim","actsFor",
        "mayInstruct","mustReportTo"]) {
      const y=clone(x),r=y.book.rows.find(r=>r.predicate===predicate);
      [r.from,r.to]=[r.to,r.from];
      test("wrong endpoint "+predicate,run(y).reason==="untrusted-change");
      const ask={...q,...Object.fromEntries(insuranceKey.map(k=>[k,r[k]]))};
      test("reversal has no independent proof "+predicate,tripEvidence(ask,x.book,yes).status==="unknown");
    }
    for (const key of assignmentKeys) test("context "+key,run(x,{...q,[key]:"Other"}).state==="hold");
    test("knowledge before assignment",run(x,{...q,knownBy:"2026-07-01"}).reason==="unavailable");
    test("expired comparison",run(x,{...q,asOf:"2027-01-01"}).state==="hold");
    test("invalid revision",assignmentGate(x,{...p,revision:"other"},q,hash,yes).reason==="scope-or-pin");
    test("term expiry separate from read",answers.June.applicabilityEndExclusive==="2026-07-01" &&
      answers.June.expires==="end of this synthetic read");
    const page=clone(x);
    const e=page.exhibits.find(r=>r.id==="Exhibit-order");
    const span=fact(page,"order").span;
    span.start=span.end+1;
    span.end=e.text.length-1;
    test("wrong motion on same page",run(page).reason==="span-binding");
    const missing=clone(x);
    missing.book.sources=missing.book.sources.filter(r=>r.id!=="Exhibit-client");
    test("missing role source",eq(run(missing),run(x,q,id=>id!=="Exhibit-client")));
    const graph=assignmentGraph(A);
    test("graph exact replay",eq(restoreAssignment(graph,x,p,q,hash,yes),A));
    const wrong=clone(graph); wrong.nodes.find(n=>n.id==="other").record.stance="yes";
    test("negative lost on import",restoreAssignment(wrong,x,p,q,hash,yes)===null);
    const block=id=>id!=="Exhibit-client";
    test("no resurrection by rollback",restoreAssignment(graph,x,p,q,hash,block)===null);
    let granted=true;
    test("mid-read revocation",run(x,q,id=>{if(id==="Exhibit-view")granted=false;
      return id!=="Exhibit-client" || granted;}).reason==="unavailable");
    for (const id of ["client","lead","amber","Road2"]) {
      const absent=clone(x);
      absent.facts=absent.facts.filter(f=>f.id!==id);
      absent.exhibits=absent.exhibits.filter(e=>e.id!=="Exhibit-"+id);
      const deny=s=>s!=="Exhibit-"+id;
      for (const mode of ["lookup","review","resume","cache","export","summary","neighbors","leads","suggestions","counts","graph"]) {
        const hidden=assignmentView(mode,x,p,q,hash,deny);
        const none=assignmentView(mode,absent,p,q,hash,yes);
        test(mode+" absent equals revoked "+id,eq(hidden,none) && !JSON.stringify(hidden).includes("Exhibit-"+id));
      }
    }
    test("reader removed",run(x,q,()=>false).reason==="unavailable");
  }
  return {checks,outcomes,example:first.A,consumerExpectations:dollars,benchmark:assignmentRecount(rows)};
}
function assignmentRecount(rows) {
  const answerable=rows.filter(r=>r.expected.length),empty=rows.filter(r=>!r.grounded.length);
  const hits=answerable.map(r=>Number(r.expected.includes(r.bm25[0]))+2*Number(r.expected.includes(r.grounded[0])));
  const counts=[0,1,2,3].map(k=>hits.filter(x=>x===k).length);
  const missed=rows.reduce((n,r)=>n+r.expected.filter(id=>!r.grounded.includes(id)).length,0);
  const offKey=empty.reduce((n,r)=>n+r.bm25.filter(id=>!r.expected.includes(id)).length,0);
  const report={total:rows.length,answerable:answerable.length,neither:counts[0],bm25Only:counts[1],
    constrainedOnly:counts[2],both:counts[3],missed,offKey,empty:empty.length,
    falseEmpty:empty.filter(r=>r.expected.length).length,leads:empty.reduce((n,r)=>n+r.bm25.length,0)};
  if (JSON.stringify(Object.values(report))!==JSON.stringify([400,320,12,49,67,192,85,640,141,61,705]))
    throw Error("Frozen benchmark drift");
  return report;
}
