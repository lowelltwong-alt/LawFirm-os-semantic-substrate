"use strict";
// Fictional exhibits for a closed comparison. Keep the approval roster separate from inputs.
const assignmentRevision="LFOS-B02-ALBERT-20261222-r1";
const assignmentKeys=["tenant","firm","matter","engagement","proceeding","jurisdiction","policy","claim","issue","purpose","item"];
function assignmentFixture(variant="A") {
  const [claim,policy,program]=variant==="B"?["42","Green","Yard"]:
    variant==="C"?["43","Grey","Road"]:["41","Blue","Road"];
  const scope={tenant:"Pilot",firm:"NorthQuay",matter:"M"+claim,engagement:"Defense"+claim,
    proceeding:"Tort"+claim,jurisdiction:variant==="forum"?"West":"East",claim,policy,
    issue:"Liability",purpose:"AssignmentReview",item:"Initial"};
  const assignmentDate=variant==="C"?null:variant==="June"?"2026-06-30":"2026-07-01";
  const request={...scope,user:"Examiner",knownBy:"2026-07-03",asOf:"2026-07-03"};
  const assignment={...scope,verifiedDate:assignmentDate,dateBasis:"assignmentEffective",
    received:"2026-07-02",loss:"2026-05-07",email:"2026-06-30",service:null,invoice:"2026-08-21",
    program:variant==="missingProgram"?null:program,carrier:"Meridian",client:"Alder",
    task:"initialChronology",grade:"associate"};
  const parties=[];
  for (const [kind,ids] of Object.entries({firm:["NorthQuay","HarborCoverage","NewDefense"],
    organization:["Alder","Meridian","Admin","Summit","Tenderer"],person:["Driver"],policy:[policy,"Excess"]})) {
    for (const id of ids) parties.push({tenant:"Pilot",kind,id,label:["Driver","Tenderer"].includes(id)?"Taylor":id});
  }
  const rows=[],sources=[],facts=[];
  function add(id,actor,kind,object,stance="affirm",extra={}) {
    const r={scope:{...scope},id,actor,speaker:actor,kind,object,stance,occurrence:id,
      revision:"1",effective:"2026-06-01",until:"2027-01-01",recorded:"2026-07-02",origin:id,
      support:[],qualifies:null,objectsTo:null,author:"Recorder",reviewer:"EvidenceOwner",review:"reviewed",...extra};
    facts.push(r);
    return r;
  }
  add("assignment","Intake","observation",assignment,"affirm",{reviewer:"AssignmentOwner"});
  function role(id,from,predicate,to,options={}) {
    const row={...scope,id,from,predicate,to,source:"Exhibit-"+id,version:"v1",author:"Recorder",
      reviewer:"PracticeOwner",review:"reviewed",effective:"2026-06-01",recorded:"2026-07-02",state:"yes",...options};
    rows.push(row);
    sources.push({id:row.source,tenant:scope.tenant,version:row.version,synthetic:true,access:"allowed",
      author:row.author,reviewer:row.reviewer,kind:insuranceTerms[predicate][2],text:tripLine(row)});
    add(id,from,"relationship",tripLine(row),row.state,{reviewer:row.reviewer,scope:Object.fromEntries(
      assignmentKeys.map(k=>[k,row[k]])),effective:row.effective,recorded:row.recorded,until:row.until??"2027-01-01"});
  }
  role("client","NorthQuay","represents","Alder",variant==="changedCounsel"?{until:"2026-07-03"}:{});
  role("other","NorthQuay","represents","Meridian",{state:"no"});
  role("coverage","HarborCoverage","represents","Meridian",{firm:"HarborCoverage",engagement:"Coverage",
    proceeding:"Declaration",issue:"Coverage"});
  role("appointment","Meridian","appoints","NorthQuay");
  role("funding","Meridian","fundsDefense","Alder");
  role("paid","Meridian","paidInvoice","NorthQuay",{item:"Invoice"});
  role("issuer",policy,"issuedBy","Meridian");
  role("insured","Alder","insuredForClaim",policy);
  role("driver","Driver","insuredForClaim",policy);
  role("delegation","Admin","actsFor","Meridian",variant==="expired"?{until:"2026-07-03"}:{});
  role("instruction","Admin","mayInstruct","NorthQuay");
  role("report","NorthQuay","mustReportTo","Meridian",{item:"Status"});
  role("recipient","Meridian","mayReceive","NorthQuay",{item:"Status"});
  role("memo","Meridian","mayReceive","NorthQuay",{item:"Strategy",state:"no"});
  if (variant==="changedCounsel") role("substitute","NewDefense","represents","Alder",
    {firm:"NewDefense",effective:"2026-07-03",recorded:"2026-07-03"});
  if (["exhausted","unknownLimit","conflict"].includes(variant)) {
    role("excess","Excess","issuedBy","Summit",{policy:"Excess"});
    role("layer","Excess","excessOf",policy,{policy:"Excess"});
    if (variant==="exhausted") role("limit","Meridian","layerExhausted",policy);
    if (variant==="conflict") {
      role("counter","Summit","mayInstruct","NorthQuay",{policy:"Excess"});
      add("contrary","Summit","instruction","defer chronology","disputed");
    }
  }
  if (variant==="sir") role("retention","Alder","retentionSatisfied",policy,{state:"disputed"});
  if (variant==="expanded") {
    role("tender","Tenderer","seeksAdditionalStatus",policy,{recorded:"2026-07-04",effective:"2026-07-04"});
    role("additional","Tenderer","additionalInsured",policy,{state:"disputed",recorded:"2026-07-04",effective:"2026-07-04"});
  }
  for (const [id,actor] of [["clearance","ConflictsOwner"],["opening","OpeningOwner"]]) {
    add(id,actor,"decision","Alder","approved",{reviewer:actor});
  }
  add("objective","Alder","objective","Prepare a reliable event chronology and preliminary budget");
  add("instructionRequest","Admin","instruction","Propose chronology and budget","affirm",
    {support:["delegation","instruction","objective"]});
  add("red","Claimant","allegation","red signal","alleges",{occurrence:"Signal"});
  add("amber","Witness","witness","amber signal","reports",{occurrence:"Signal"});
  add("view","Witness","qualification","obstructed view","limits",{occurrence:"Signal",qualifies:"amber"});
  add("video","Investigator","observation","video","unknown");
  add("service","Docket","observation","service","unknown");
  add("memo1","Analyst","quotation","red signal","quotes",{speaker:"Claimant",occurrence:"Signal",origin:"red",support:["red"]});
  add("memo2","Partner","quotation","red signal","quotes",{speaker:"Claimant",occurrence:"Signal",origin:"red",support:["memo1"]});
  add("assumption","Estimator","assumption","one insured within scope","assumes");
  add("inference","Analyst","inference","driver entered against red","proposed",{occurrence:"Signal",support:["red"]});
  add("objection","Reviewer","objection","timing disputed","challenges",{occurrence:"Signal",objectsTo:"inference",support:["amber","view"]});
  add("argument","Advocate","argument","exclude witness","urges",{occurrence:"Motion1"});
  add("holding","Court","holding","foundation insufficient","states",{occurrence:"Motion1"});
  add("order","Court","order","denied","orders",{occurrence:"Motion1",support:["holding"]});
  add("otherOrder","Court","order","granted","orders",{occurrence:"Motion2"});
  add("result","Clerk","observedOutcome","entry logged","observed",{occurrence:"Motion1",support:["order"]});
  add("unrelated","Analyst","observation","local service waiver","inapplicable");
  add("lead","Scout","lead","possible video index","unverified");
  if (variant==="withdrawal") add("withdraw","EvidenceOwner","correction","view","withdrawn",
    {occurrence:"Signal",effective:"2026-07-03",recorded:"2026-07-04"});
  if (variant==="rulings") add("contradiction","Court","order","granted","orders",{occurrence:"Motion1"});
  if (variant==="readerChange") add("ignore","Examiner","correction","amber","withdrawn",{reviewer:"Examiner"});
  if (variant==="joined") facts.find(f=>f.id==="order").support=["otherOrder"];
  if (variant==="ack") Object.assign(facts.find(f=>f.id==="opening"),{stance:"acknowledged",reviewer:"Examiner"});
  if (variant==="mixed") facts.find(f=>f.id==="view").occurrence="Signal2";
  if (variant==="stale") facts.find(f=>f.id==="view").until="2026-07-03";
  if (variant==="missingSpeaker") facts.find(f=>f.id==="memo1").speaker="Analyst";
  if (variant==="missingDateBasis") assignment.dateBasis="loss";
  function term(id,program,revision,clause,effective,until,minutes,extra={}) {
    add(id,"Meridian","guideline",{program,forum:"East",task:"initialChronology",grade:"associate",
      dateBasis:"assignmentEffective",clause,minutes},"approved",{reviewer:"GuidelineOwner",
      occurrence:"Guideline-"+program,effective,until,revision,recorded:"2026-06-01",...extra});
  }
  term("Road1","Road","v1","§4","2026-01-01","2026-07-01",30);
  term("Road2","Road","v2","§4","2026-07-01","2027-01-01",60);
  term("Yard3","Yard","v3","§9","2026-07-01","2027-01-01",48);
  if (["overlap","unapproved","late","renumber","unknownRevision"].includes(variant)) {
    term("RoadChange","Road",variant==="unknownRevision"?"v99":"v3",variant==="renumber"?"§7":"§4",
      "2026-07-01","2027-01-01",45,{recorded:variant==="late"?"2026-07-06":"2026-07-01",
      review:variant==="unapproved"?"proposed":"reviewed",replaces:variant==="overlap"?null:"Road2"});
  }
  for (const f of facts) {
    if (["delegation","instruction","instructionRequest","objective"].includes(f.id)) f.occurrence="InitialRequest";
  }
  if (variant==="mixedInstruction") facts.find(f=>f.id==="delegation").occurrence="DifferentRequest";
  return {variant,request,book:{parties,rows,sources},facts};
}
