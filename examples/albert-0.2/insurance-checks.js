// Screen recorded facts for human review. No output permits a financial or legal action.
function demandLine(d) {
  return JSON.stringify([...insuranceScope.map(k=>d[k]),d.actor,d.party,d.cents,d.currency,d.expires,d.release]);
}
function demandReview(q,book,allow,demand) {
  const missing={status:"review",reason:"incomplete-or-inaccessible"};
  if (!demand || q?.predicate!=="maySettle" || !Number.isSafeInteger(demand.cents) ||
      demand.cents<0 || !day(demand.expires) || !tripId(demand.source) ||
      !insuranceScope.every(k=>q[k]===demand[k]) || demand.party!==q.to ||
      demand.actor!==q.from || demand.release!=="single-party") return missing;
  const records=book?.demands?.filter(d=>d.tenant===q.tenant && d.id===demand.source) || [];
  if (records.length!==1 || records[0].access!=="allowed" || records[0].review!=="reviewed" ||
      !current(records[0],q) || records[0].text!==demandLine(demand) ||
      typeof allow!=="function" || allow(records[0],q)!==true) return missing;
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
  const relied=[];
  for (const row of book.rows) {
    if (row.tenant!==q.tenant || row.firm!==q.firm || row.purpose!==q.purpose ||
        ![row.from,row.to].includes(q.to)) continue;
    const ask={...q,...Object.fromEntries(insuranceKey.map(key=>[key,row[key]]))};
    const result=tripEvidence(ask,book,allow);
    if (["supported","conflict"].includes(result.status)) relied.push([ask,result.status]);
    if (result.status==="conflict") flags.add("conflicting-records");
    if (result.status!=="supported") continue;
    if (row.predicate==="represents") flags.add(tripMatch(row,q) ? "client-in-scope":"other-representation");
    if (["formerClient","adverseTo","positionAdverse","reservedRights","conflictsWith",
      "controlsReservedIssue","jointDefenseMember","exposureAboveLimits"].includes(row.predicate)) {
      flags.add(row.predicate);
    }
  }
  if (relied.some(([request,status])=>tripEvidence(request,book,allow).status!==status)) return ["human-conflict-review"];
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
  const original={id:demand.source,tenant:demand.tenant,access:"allowed",review:"reviewed",
    effective:"2026-05-01",recorded:"2026-05-02",text:demandLine(demand)};
  book.demands=[original];
  verify("fabricated demand rejected",demandReview(authority,book,yes,{...demand,source:"Invented"}).reason==="incomplete-or-inaccessible");
  verify("changed terms rejected",demandReview(authority,book,yes,{...demand,cents:1}).reason==="incomplete-or-inaccessible");
  const screen=changes=>{
    const version={...demand,...changes};
    book.demands=[{...original,text:demandLine(version)}];
    return demandReview(authority,book,yes,version).reason;
  };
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
  for (const field of ["claim","policy","item","issue"]) {
    const other=ask("rep",{[field]:field==="policy"?"Umbrella":"Other"});
    verify("scope review "+field,!relationshipReview(other,book,yes).includes("client-in-scope"));
  }
  let revoked=false;
  const reviewed=relationshipReview(ask("rep"),book,source=>{
    if (source.id==="S-reserved") revoked=true;
    return source.id!=="S-rep" || !revoked;
  });
  verify("remove revoked review signal",!reviewed.includes("client-in-scope"));
  const graph=tripGraph([ask("rep"),ask("nonclient"),ask("issuer"),ask("named"),ask("funding"),ask("appointment")],book,yes);
  verify("negative edge retains polarity",graph["@graph"].some(node=>node["urn:albert:insurance:field:status"][0]["@value"]==="negated"));
  verify("mixed principal query rejected",tripGraph([ask("rep"),ask("pay",{user:"Other"})],book,yes)["@graph"].length===0);
  verify("revocation removes graph and counts",tripGraph([ask("rep")],book,()=>false)["@graph"].length===0);
  verify("snapshot dates stay distinct",tripGraph([ask("rep"),ask("rep",{knownBy:"2026-07-01"})],book,yes)["@graph"].length===0);
  const references=tripGraph([ask("rep"),ask("dual-insured")],book,yes)["@graph"];
  const roleKey="urn:albert:insurance:field:item";
  verify("same item name distinct engagements",references.length===2 &&
    references[0][roleKey][0]["@id"]!==references[1][roleKey][0]["@id"]);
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
