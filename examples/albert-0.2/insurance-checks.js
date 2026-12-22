// Screen recorded facts for human review. No output permits a financial or legal action.
function demandReview(q,book,allow,demand) {
  const missing={status:"review",reason:"incomplete-or-inaccessible"};
  if (!demand || q?.predicate!=="maySettle" || !Number.isSafeInteger(demand.cents) ||
      demand.cents<0 || !day(demand.expires) || !tripId(demand.source) ||
      !insuranceScope.every(k=>q[k]===demand[k]) || demand.party!==q.to ||
      demand.actor!==q.from || demand.release!=="single-party") return missing;
  const authority=tripEvidence(q,book,allow);
  if (authority.status!=="supported") return missing;
  const cap=authority.evidence[0];
  if (cap.limit==null || cap.currency!==demand.currency) return missing;
  if (demand.expires<q.asOf) return {status:"review",reason:"past-dated-demand"};
  if (demand.cents>cap.limit) return {status:"review",reason:"exceeds-recorded-limit"};
  const consent={...q,from:q.to,to:q.from,predicate:"mustConsent"};
  const required=tripEvidence(consent,book,allow);
  if (required.status==="supported") {
    const given=tripEvidence({...consent,predicate:"consentGiven"},book,allow);
    if (given.status!=="supported") return {status:"review",reason:"consent-unconfirmed"};
  } else if (required.status!=="negated") return missing;
  return {status:"review",reason:"within-recorded-amount-check-terms-and-authority"};
}
function relationshipReview(q,book,allow) {
  // Explicit, scoped client and adversity assertions are review signals, never clearance.
  if (q?.predicate!=="represents" || !tripShape(q,book?.parties)) return ["review-scope"];
  const flags=new Set(["human-conflict-review"]);
  for (const row of book.rows) {
    if (row.tenant!==q.tenant || row.firm!==q.firm || row.purpose!==q.purpose ||
        ![row.from,row.to].includes(q.to)) continue;
    const ask={...q,...Object.fromEntries(insuranceKey.map(key=>[key,row[key]]))};
    const result=tripEvidence(ask,book,allow);
    if (result.status==="conflict") flags.add("conflicting-records");
    if (result.status!=="supported") continue;
    if (row.predicate==="represents") flags.add(row.engagement===q.engagement &&
      row.proceeding===q.proceeding ? "client-in-scope":"other-representation");
    if (["formerClient","adverseTo","positionAdverse","reservedRights","conflictsWith",
      "controlsReservedIssue","jointDefenseMember","exposureAboveLimits"].includes(row.predicate)) {
      flags.add(row.predicate);
    }
  }
  return [...flags].sort();
}
function tripChecks() {
  const ex=insuranceExample();
  const {book,add}=ex;
  const ask=(id,changes)=>tripRequest(ex,id,changes);
  const yes=()=>true;
  const checks=[];
  function verify(name,ok) {
    if (!ok) throw Error("Insurance control failed: "+name);
    checks.push(name);
  }
  function status(id,changes={},allow=yes) {
    return tripEvidence(ask(id,changes),book,allow).status;
  }
  verify("explicit insured counsel",status("rep")==="supported");
  verify("carrier appointed and paid",status("appointment")==="supported" && status("pay")==="supported");
  verify("express nonclient",status("nonclient")==="negated");
  verify("coverage engagement distinct",status("coverage-counsel")==="supported" &&
    status("coverage-counsel",{proceeding:"Tort"})==="unknown");
  verify("employee coverage does not prove representation",status("coverage-status")==="supported" &&
    status("rep",{to:"Driver"})==="unknown");
  verify("parent policyholder is not presumed named insured",status("named",{from:"Parent"})==="unknown");
  verify("tender with disputed endorsement",status("tender")==="supported" && status("endorsement")==="conflict");
  verify("TPA authority does not flow to adjuster",status("adjuster")==="supported" &&
    status("negotiation",{predicate:"maySettle"})==="unknown");
  verify("reservation separate from denial",status("reserved",{predicate:"deniedCoverage"})==="unknown");
  verify("funding does not imply indemnity",status("defense",{predicate:"dutyToIndemnify"})==="unknown");
  verify("excess attachment unproved",status("tower",{predicate:"layerExhausted",from:"Excess",to:"Umbrella"})==="unknown");
  verify("status report and coverage memo differ",status("report-review")==="supported" && status("advice")==="negated");
  verify("auditor is separate",status("report-review",{from:"Audit"})==="unknown");
  verify("research does not establish client origination",status("research",{predicate:"clientOriginator"})==="unknown");
  for (const field of insuranceScope) verify("different "+field,status("rep",{[field]:"Other"})==="unknown");
  const authority=ask("authority");
  const demand={...authority,source:"DemandLetter",release:"single-party",actor:"Carrier",party:"MotorCo",
    cents:25000000,currency:"USD",expires:"2026-05-31"};
  const screen=changes=>demandReview(authority,book,yes,{...demand,...changes}).reason;
  verify("consent required but missing",screen({})==="consent-unconfirmed");
  add("authorized","MotorCo","consentGiven","Carrier",{item:"Demand-1"});
  verify("exact limit stays in review",screen({}).startsWith("within-recorded"));
  verify("one cent over",screen({cents:25000001})==="exceeds-recorded-limit");
  verify("expired offer",screen({expires:"2026-05-29"})==="past-dated-demand");
  for (const [k,v] of Object.entries({currency:"EUR",release:"all-parties",item:"Demand-2",party:"Driver",actor:"TPA"})) {
    verify("unmatched demand "+k,screen({[k]:v})==="incomplete-or-inaccessible");
  }
  add("dual","Defense","represents","Carrier",{engagement:"Joint"});
  add("dual-insured","Defense","represents","MotorCo",{engagement:"Joint"});
  add("adverse","Carrier","adverseTo","MotorCo",{engagement:"Joint"});
  add("old","Defense","formerClient","MotorCo",{engagement:"Prior"});
  const flags=relationshipReview(ask("rep"),book,yes);
  verify("joint clients represented independently",status("dual")==="supported" && status("dual-insured")==="supported");
  verify("other work and adverse party flagged",["other-representation","adverseTo","formerClient","reservedRights"].every(x=>flags.includes(x)));
  verify("no restricted signals",relationshipReview(ask("rep"),book,()=>false).length===1);
  const graph=tripGraph([ask("rep"),ask("nonclient"),ask("issuer"),ask("named"),ask("funding"),ask("appointment")],book,yes);
  verify("negative edge retains polarity",graph["@graph"].some(node=>node["urn:albert:insurance:field:status"][0]["@value"]==="negated"));
  verify("mixed principal query rejected",tripGraph([ask("rep"),ask("pay",{user:"Other"})],book,yes)["@graph"].length===0);
  verify("revocation removes graph and counts",tripGraph([ask("rep")],book,()=>false)["@graph"].length===0);
  const work=fixture(2);
  const joint=insuranceExample();
  joint.book.parties.push({tenant:"Demo",id:work.query.firm,kind:"firm"},{tenant:"Demo",id:work.query.client,kind:"organization"});
  joint.add("linked",work.query.firm,"represents",work.query.client,
    {firm:work.query.firm,engagement:work.query.engagement,proceeding:work.query.proceeding,issue:work.query.issue});
  const link=tripRequest(joint,"linked",{asOf:work.query.asOf,knownBy:work.query.knownBy,user:work.query.user});
  for (const k of insuranceScope) {
    work.query[k]=link[k];
    for (const row of [...work.ledger.facts,...work.ledger.sources]) row[k]=link[k];
  }
  const join=()=>defenseExampleProof(work.query,work.ledger,link,joint.book,yes);
  verify("reviewed engagement and order",join().status==="supported");
  work.ledger.sources[1].claim="Other";
  verify("prevent cross-claim order",join().status==="unverified");
  return {checks,graph,flags};
}
