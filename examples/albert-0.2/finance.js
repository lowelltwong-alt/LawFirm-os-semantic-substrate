"use strict";
// One synthetic fee line. Internal recognition is a reporting view, never a payment instruction.
function feeExample() {
  const scope={tenant:"Demo",firm:"Defense",matter:"Collision",engagement:"Truck-defense",
    proceeding:"Tort",client:"MotorCo",invoice:"Bill-1",line:"Line-1",currency:"USD"};
  const people=[
    {id:"Pat",title:"partner",functions:["clientOriginator","relationshipPartner"]},
    {id:"Lee",title:"partner",functions:["matterOriginator","billingLawyer"]},
    {id:"Sam",title:"partner",functions:["responsibleLawyer","supervisor"]},
    {id:"Jo",title:"associate",functions:["researcher","workingTimekeeper"]},
    {id:"Robin",title:"paralegal",functions:["discoveryCoordinator"]},
    {id:"Kai",title:"billingSpecialist",functions:["submitter"]}
  ];
  const time={...scope,effective:"2026-01-28",recorded:"2026-01-29",source:"T1",timekeeper:"Jo",minutes:90,rateCentsPerHour:30000,
    task:"L330",activity:"A102",taskSchedule:"ABA-litigation-1997",activitySchedule:"LOC-2013",
    clientGuidelines:"Demo-v1",format:"LEDES-1998B",work:"Research admissibility of prior deposition testimony"};
  const rows=[
    ["Prebill","writeDown",5000],["Invoice","submitted",40000],["Review","reduced",5000],
    ["Appeal","restored",2000],["Receipt1","collected",20000,"Carrier"],
    ["Receipt2","collected",5000,"MotorCo"],["Receipt3","reversed",1000,"Carrier","Receipt1"]
  ].map(([id,type,cents,payer,reverses],i)=>({...scope,id,type,cents,payer:payer??null,reverses:reverses??null,
    sequence:i+1,category:"legalFee",adjusts:type==="restored"?"Review":null,
    effective:"2026-02-0"+(i+1),recorded:"2026-02-0"+(i+1),source:"Proof-"+id}));
  const plan={...scope,id:"DemoPlan",version:"v1",effective:"2026-01-01",recorded:"2026-01-03",
    basis:"netCollectedFees",source:"Approved-demo-split",review:"reviewed",
    shares:[{person:"Pat",role:"clientOriginator",bps:6000},{person:"Lee",role:"matterOriginator",bps:4000}]};
  const records={scope,time,rows,plan,people};
  return {...records,register:feeRegister(records)};
}
// Construct only in the fixture-authoring step. In a deployment the register needs an independent owner.
function feeRegister({scope,time,people,rows,plan}) {
  const index={};
  const add=(id,entry)=>{index[id]={version:"v1",access:"allowed",snapshot:JSON.stringify(entry)};};
  add("Roster",{scope,people});
  add(time.source,time);
  add(plan.source,plan);
  for (const row of rows) add(row.source,row);
  return index;
}
function feeReport(input,request,allow) {
  const review={status:"review"};
  if (!input?.scope || !request || !input.register) return review;
  const {scope,time,rows,plan,people,register}=input;
  const keys=["tenant","firm","matter","engagement","proceeding","client","invoice","line","currency"];
  const inScope=row=>row && keys.every(k=>tripId(scope[k]) && scope[k]===row[k]);
  if (!inScope(request) || !inScope(time) || !inScope(plan) || !day(request.asOf) || !day(request.knownBy) ||
      !tripId(request.user) || request.purpose!=="Finance" || typeof allow!=="function" ||
      allow(request)!==true || !Array.isArray(rows) || !Array.isArray(people) ||
      !current(plan,request) || plan.review!=="reviewed" || plan.basis!=="netCollectedFees" ||
      ![plan.source,plan.id,plan.version,time.source,time.timekeeper].every(tripId)) return review;
  if (!nonempty(time.work) || !current(time,request) || !people.every(p=>tripId(p?.id) && Array.isArray(p.functions)) ||
      new Set(people.map(p=>p.id)).size!==people.length || time.activity!=="A102" ||
      time.task!=="L330" || time.activitySchedule!=="LOC-2013" || time.taskSchedule!=="ABA-litigation-1997" ||
      time.format!=="LEDES-1998B" || time.clientGuidelines!=="Demo-v1") return review;
  const authentic=(key,value)=>Object.hasOwn(register,key) && register[key]?.version==="v1" &&
    register[key].access==="allowed" && register[key].snapshot===JSON.stringify(value);
  if (!authentic("Roster",{scope,people}) || !authentic(time.source,time) || !authentic(plan.source,plan)) return review;
  const integer=value=>Number.isSafeInteger(value) && value>=0;
  const working=people.filter(p=>p.id===time.timekeeper);
  if (working.length!==1 || !working[0].functions.includes("workingTimekeeper") ||
      !integer(time.minutes) || !integer(time.rateCentsPerHour) ||
      !Number.isSafeInteger(time.minutes*time.rateCentsPerHour)) return review;
  const worked=time.minutes*time.rateCentsPerHour/60;
  if (!integer(worked)) return review;
  const totals={writeDown:0,submitted:0,reduced:0,restored:0,collected:0,reversed:0,writeOff:0};
  const ids=new Set(), paid=new Map();
  let submissions=0;
  if (rows.some(r=>!inScope(r) || !day(r.effective) || !day(r.recorded))) return review;
  const live=rows.filter(r=>current(r,request)).sort((a,b)=>a.effective.localeCompare(b.effective) ||
    a.sequence-b.sequence);
  const adjustments=new Map();
  const sources=new Set(["Roster",time.source,plan.source]);
  let previous=0;
  for (const row of live) {
    if (Object.hasOwn(row,"fundsKind") || !Number.isSafeInteger(row.sequence) || row.sequence<=previous || row.category!=="legalFee" ||
        sources.has(row.source) || !authentic(row.source,row) || row.effective<time.effective) return review;
    sources.add(row.source);
    previous=row.sequence;
    if (row.type==="reduced") adjustments.set(row.id,row.cents);
    if (row.type==="restored") {
      const remaining=adjustments.get(row.adjusts);
      if (remaining==null || remaining<row.cents) return review;
      adjustments.set(row.adjusts,remaining-row.cents);
    }
    if (!tripId(row.id) || !tripId(row.source) || ids.has(row.id) ||
        !Object.hasOwn(totals,row.type) || !integer(row.cents) || row.cents===0) return review;
    ids.add(row.id);
    if (row.type==="submitted" && (++submissions!==1 || row.cents!==worked-totals.writeDown)) return review;
    if (row.type==="writeDown" ? submissions : !submissions) return review;
    if (row.type==="collected") {
      if (!["Carrier","MotorCo"].includes(row.payer)) return review;
      paid.set(row.id,{payer:row.payer,balance:row.cents});
    }
    if (row.type==="reversed") {
      const original=paid.get(row.reverses);
      if (!original || original.payer!==row.payer || original.balance<row.cents) return review;
      original.balance-=row.cents;
    }
    totals[row.type]+=row.cents;
    if (totals.collected-totals.reversed>totals.submitted-totals.reduced+totals.restored-totals.writeOff) return review;
    if (!integer(totals[row.type]) || totals.restored>totals.reduced ||
        totals.reduced-totals.restored+totals.writeOff>totals.submitted) return review;
  }
  if (!submissions) return review;
  const netCollected=totals.collected-totals.reversed;
  const open=totals.submitted-totals.reduced+totals.restored-totals.writeOff-netCollected;
  if (!integer(open) || !Array.isArray(plan.shares) || !plan.shares.length) return review;
  const credit=[];
  let assigned=0;
  for (const share of plan.shares) {
    if (!share || !integer(share.bps) || share.bps===0 || share.bps>10000 ||
        !["clientOriginator","matterOriginator"].includes(share.role) ||
        people.filter(p=>p.id===share.person && p.functions.includes(share.role)).length!==1 ||
        credit.some(c=>c.person===share.person && c.role===share.role) ||
        !Number.isSafeInteger(netCollected*share.bps)) return review;
    assigned+=share.bps;
    credit.push({person:share.person,role:share.role,cents:Math.floor(netCollected*share.bps/10000)});
  }
  if (assigned!==10000 || allow(request)!==true) return review;
  return {status:"illustrative",netReceipts:[...paid.values()],unrestoredReduction:totals.reduced-totals.restored,worked,...totals,netCollected,open,credit,
    unallocatedRounding:netCollected-credit.reduce((sum,c)=>sum+c.cents,0),
    plan:plan.id,version:plan.version,sources:[time.source,plan.source,...live.map(r=>r.source)]};
}
function financeChecks() {
  const example=feeExample();
  const request={...example.scope,asOf:"2026-03-01",knownBy:"2026-03-01",user:"Controller",purpose:"Finance"};
  const report=feeReport(example,request,()=>true);
  const checks=[];
  function check(name,ok) {
    if (!ok) throw Error(name);
    checks.push(name);
  }
  check("90 minutes at USD 300/hour",report.worked===45000);
  check("write-down before invoice",report.submitted===40000);
  check("reduction and partial appeal",report.reduced-report.restored===3000);
  check("two payers and reversal",report.netCollected===24000 && report.open===13000);
  check("carrier and insured net receipts",report.netReceipts[0].payer==="Carrier" && report.netReceipts[0].balance===19000 &&
    report.netReceipts[1].payer==="MotorCo" && report.netReceipts[1].balance===5000);
  check("unrestored reduction remains visible",report.unrestoredReduction===3000 && report.writeOff===0);
  check("credit reconciles",report.credit[0].cents===14400 && report.credit[1].cents===9600);
  check("associate work separate from origination",!report.credit.some(c=>c.person==="Jo"));
  check("historical cutoff",feeReport(example,{...request,knownBy:"2026-02-05"},()=>true).netCollected===20000);
  for (const [name,mutate] of Object.entries({
    duplicate:x=>x.rows.push({...x.rows[4]}),wrongMatter:x=>x.rows[1].matter="Elsewhere",
    wrongCurrency:x=>x.rows[4].currency="CAD",unearned:x=>x.rows[3].cents=6000,
    wrongPayer:x=>x.rows[6].payer="MotorCo",overReversal:x=>x.rows[6].cents=30000,
    unallocated:x=>x.plan.shares[0].bps=5000,overallocated:x=>x.plan.shares[0].bps=7000,
    unsupportedBasis:x=>x.plan.basis="salary",candidate:x=>x.plan.review="pending",
    wrongRole:x=>x.plan.shares[0].person="Jo",unmatchedReceipt:x=>x.rows[6].reverses="Other",
    overpayment:x=>x.rows[4].cents=50000,wrongLine:x=>x.rows[4].line="Line-2",
    missingProof:x=>delete x.rows[4].source,trustMoney:x=>x.rows[4].type="settlementFunds",
    expense:x=>x.rows[4].type="expenseReimbursement",invalidTime:x=>x.time.minutes=-30
  })) {
    const changed=feeExample();
    mutate(changed);
    changed.register=feeRegister(changed);
    check(name,feeReport(changed,request,()=>true).status==="review");
  }
  for (const [name,change] of Object.entries({
    forgedTime:x=>x.time.minutes=120,forgedPlan:x=>x.plan.source="Unregistered",
    forgedReceipt:x=>x.rows[4].source="Unsupported",roster:x=>x.people[0].title="associate",
    restricted:x=>x.register["Proof-Receipt1"].access="restricted"
  })) {
    const x=feeExample();
    change(x);
    check(name,feeReport(x,request,()=>true).status==="review");
  }
  for (const [name,change] of Object.entries({
    noNarrative:x=>delete x.time.work,conflictingFunds:x=>x.rows[4].fundsKind="trust",
    unknownPayer:x=>x.rows[4].payer="TPA",nullRole:x=>x.people[1].functions=null,
    invalidPlan:x=>x.plan.shares[0].bps=5999,duplicatePerson:x=>x.people.push({...x.people[0]}),
    wrongAdjustment:x=>x.rows[3].adjusts="Unrelated",trust:x=>x.rows[4].category="settlement",
    badActivity:x=>x.time.activity="L330",lateTime:x=>x.time.recorded="2026-04-01",
    interimOverpayment:x=>{x.rows[5].cents=18000; x.rows[6].cents=3000;},
    sameSequence:x=>x.rows[6].sequence=x.rows[5].sequence
  })) {
    const x=feeExample();
    change(x);
    x.register=feeRegister(x);
    check(name,feeReport(x,request,()=>true).status==="review");
  }
  const sameDay=feeExample();
  sameDay.rows[6].effective=sameDay.rows[5].effective;
  sameDay.rows[6].id="AAA";
  sameDay.register=feeRegister(sameDay);
  check("same day sequence independent of labels",feeReport(sameDay,request,()=>true).netCollected===24000);
  check("null input",feeReport(null,request,()=>true).status==="review");
  let calls=0;
  check("access revoked",feeReport(example,request,()=>++calls===1).status==="review");
  check("ordinary KM reader",feeReport(example,{...request,purpose:"KM"},()=>true).status==="review");
  return {example,report,checks};
}
