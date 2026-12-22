"use strict";
// These are operational checkpoints. A nearby event never substitutes for the requested event.
const firmWork = [
  ["businessDevelopment","relationship partner","panel admission","new engagement"],
  ["intake","intake coordinator","assignment received","client identity confirmed"],
  ["risk","conflicts partner","names searched","conflict cleared"],
  ["staffing","practice lead","associate assigned","authority to sign"],
  ["budget","pricing analyst","carrier budget accepted","professional judgment approved"],
  ["docket","docket clerk","complaint filed","service confirmed"],
  ["research","associate","research billed","memo approved"],
  ["records","records lead","claim closed","hold released"],
  ["vendor","litigation support","vendor retained","export approved"],
  ["discovery","paralegal","responses drafted","responses served"],
  ["witness","deposition coordinator","employee appeared","corporate designation"],
  ["experts","expert coordinator","consultant retained","testimony authorized"],
  ["reporting","defense counsel","report due","recipient approved"],
  ["coverage","coverage lawyer","rights reserved","independent counsel required"],
  ["settlement","claims examiner","authority requested","settlement accepted"],
  ["excess","coverage team","notice sent","layer attached"],
  ["trust","trust accountant","funds received","distribution approved"],
  ["collections","cash application","invoice accepted","cash matched"],
  ["appeal","appellate counsel","judgment entered","appeal engagement opened"],
  ["KM","knowledge manager","matter searchable","precedent approved for reuse"],
  ["IT","access administrator","search deindexed","cached preview cleared"],
  ["offboarding","HR","team membership ended","downstream access revoked"],
  ["training","professional development","CLE attended","trial experience established"],
  ["payroll","compensation committee","credit recorded","compensation earned"],
  ["closure","responsible partner","final invoice issued","file return completed"]
].map(([area,owner,precursor,decision])=>({area,owner,precursor,decision}));
function operationChecks() {
  const checks=[];
  function check(name,condition) {
    if (!condition) throw Error(name);
    checks.push(name);
  }
  // Source register is assumed reviewed. Match the exact workstream, actor and event.
  function lookup(events,request) {
    return events.filter(e=>e.access==="allowed" && e.review==="reviewed" && tripId(e.source) &&
      ["tenant","matter","party","proceeding","area","owner","action","item"].every(k=>
        nonempty(request[k]) && e[k]===request[k])).map(e=>e.source);
  }
  for (const [i,work] of firmWork.entries()) {
    const request={tenant:"Demo",matter:"Collision",party:"MotorCo",proceeding:"Tort",area:work.area,
      owner:work.owner,action:work.decision,item:"Item-"+i};
    const receipt={...request,source:"Event-"+i,access:"allowed",review:"reviewed"};
    const near=[{...receipt,action:work.precursor},{...receipt,item:"Other"},{...receipt,party:"Carrier"},
      {...receipt,proceeding:"Declaration"},{...receipt,access:"restricted"},{...receipt,review:"proposed"}];
    check(work.area+" with only near misses",lookup(near,request).length===0);
    const matches=lookup([...near,receipt],request);
    check(work.area+" exact receipt",matches.length===1 && matches[0]===receipt.source);
  }
  return {catalog:firmWork,checks};
}
function insuranceCrossChecks() {
  const ex=insuranceExample();
  const checks=[];
  function check(label,condition) {
    if (!condition) throw Error(label);
    checks.push(label);
  }
  const allow=()=>true;
  const ask=(id,overrides)=>tripRequest(ex,id,overrides);
  const finance=feeExample();
  const works=finance.people.flatMap(p=>p.functions.map(role=>[p.id,role]));
  const financeEdges=["origin-client","origin-matter","billing","supervisor","responsible","work","research"].map(id=>ask(id));
  const financeGraph=tripGraph(financeEdges,ex.book,allow);
  check("finance view has seven distinct relations",financeGraph["@graph"].length===7);
  for (const {person,role} of finance.plan.shares) {
    const record=financeEdges.find(q=>q.from===person && q.predicate===role);
    check(role+" linked to roster and evidence",!!record && record.to===finance.scope.client &&
      record.item===finance.scope.line && works.some(([p,r])=>p===person && r===role) &&
      tripEvidence(record,ex.book,allow).status==="supported");
  }
  check("timekeeper is not the billing lawyer",financeEdges.find(q=>q.predicate==="timekeeperFor").from===finance.time.timekeeper &&
    financeEdges.find(q=>q.predicate==="billingLawyer").from!==finance.time.timekeeper);
  check("billing view inaccessible to ordinary reader",tripGraph(financeEdges,ex.book,(_,q)=>q.purpose==="KM")["@graph"].length===0);
  const ex2=insuranceExample();
  ex2.add("reservation-control","Defense","controlsReservedIssue","MotorCo",{jurisdiction:"CA",issue:"Intent"});
  ex2.add("reserved-ca","Carrier","reservedRights","MotorCo",{jurisdiction:"CA",issue:"Intent"});
  const ca=tripRequest(ex2,"reservation-control");
  check("reserved issue control requires review",tripEvidence(ca,ex2.book,allow).status==="supported" &&
    tripEvidence({...ca,predicate:"independentCounsel"},ex2.book,allow).status==="unknown");
  check("reservation does not imply waiver",tripEvidence({...ca,from:"MotorCo",to:"Defense",predicate:"waiver"},ex2.book,allow).status==="unknown");
  ex.add("pending-client","Defense","represents","Driver",{review:"candidate"});
  check("provisional client has no graph entry",tripGraph([ask("pending-client")],ex.book,allow)["@graph"].length===0);
  ex.add("auditor","Audit","mayReceive","Defense",{purpose:"Billing",item:"Bill-1",state:"no"});
  check("invoice access is recipient specific",tripEvidence(ask("auditor"),ex.book,allow).status==="negated");
  const allowed=ask("report-review");
  check("reporting approval cannot override source restrictions",tripEvidence(allowed,ex.book,()=>false).status==="unknown");
  const shared=ask("rep");
  const before=tripGraph([shared],ex.book,allow);
  let reads=0;
  const after=tripGraph([shared],ex.book,()=>++reads<3);
  check("mid-render revocation",before["@graph"].length===1 && after["@graph"].length===0);
  const bad=ex.add("currency","Adjuster","maySettle","Carrier",{limit:900,currency:["USD"]});
  check("malformed settlement currency",tripEvidence(ask(bad.id),ex.book,allow).status==="unknown");
  return {checks,financeGraph};
}
