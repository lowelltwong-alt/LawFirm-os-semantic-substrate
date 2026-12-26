"use strict";
// Synthetic remittance register. Import idempotency and proof of allocation are separate controls.
function remittanceExample() {
  const scope={tenant:"Demo",firm:"Defense",matter:"Collision",claim:"Injury",currency:"USD"};
  const bills=[{...scope,invoice:"Company",client:"MotorCo",policy:"Primary",engagement:"Company-defense",
    principal:"Carrier",cents:8000,source:"Split-A"},
    {...scope,invoice:"Individual",client:"Driver",policy:"Other",engagement:"Driver-defense",
      principal:"SecondInsurer",cents:4000,source:"Split-B"}];
  const receipts=[{...scope,transaction:"Bank1",remitter:"TPA",principal:"Carrier",destination:"Defense",
    kind:"earnedInvoice",cents:10000,source:"Advice1"},
    {...scope,transaction:"Bank2",remitter:"Carrier",principal:"Carrier",destination:"MotorCo",
      kind:"insuredReimbursement",cents:4000,source:"Advice2"},
    {...scope,transaction:"Bank3",remitter:"Carrier",principal:"Carrier",destination:"Defense",
      kind:"clientAdvance",cents:100000,source:"Advice3"}];
  const mandates=[{...scope,agent:"TPA",principal:"Carrier",transaction:"Bank1",source:"Instruction"}];
  const applications=[{...bills[0],allocationId:"A1",cents:6000,transaction:"Bank1",source:"Direction1"}];
  receipts.forEach((r,i)=>r.bankTrace="Trace-"+i);
  for (const r of [...receipts,...bills,...mandates,...applications]) {
    r.review="reviewed";
    r.revoked=false;
  }
  const batch={scope,total:12000,bills,receipts,mandates,applications};
  return {...batch,register:remittanceRegister(batch)};
}
// Fixture authoring only. The caller must independently control the register.
function remittanceRegister(batch) {
  const records={};
  for (const kind of ["bills","receipts","mandates","applications"]) {
    for (const r of batch[kind]) records[r.source]={kind,snapshot:JSON.stringify(r)};
  }
  return records;
}
function applyRemittance(batch,allow) {
  const stop={status:"review"};
  const {scope,total,bills,receipts,mandates,applications}=batch||{};
  const fields=["tenant","firm","matter","claim","currency"];
  const valid=c=>Number.isSafeInteger(c)&&c>0;
  if (!scope || scope.currency!=="USD" || !valid(total) || typeof allow!=="function" ||
      ![bills,receipts,mandates,applications].every(Array.isArray)) return stop;
  const all=[...bills,...receipts,...mandates,...applications];
  for (const kind of ["bills","receipts","mandates","applications"]) {
    for (const row of batch[kind]) {
      const ref=batch.register?.[row?.source];
      if (!row || row.review!=="reviewed" || row.revoked!==false ||
          ref?.kind!==kind || ref.snapshot!==JSON.stringify(row)) return stop;
    }
  }
  const traces=new Set(),allocations=new Set();
  const visible=()=>all.every(r=>r && fields.every(k=>tripId(scope[k])&&r[k]===scope[k]) &&
    tripId(r.source) && allow(r)===true);
  if (!visible()) return stop;
  const keys=["invoice","client","policy","engagement","principal"];
  const open=new Map(),cash=new Map(),seen=new Map(),sources=new Set();
  let due=0,advance=0,reimbursement=0,applied=0;
  for (const row of [...bills,...mandates,...applications]) {
    if (sources.has(row.source)) return stop;
    sources.add(row.source);
  }
  for (const b of bills) {
    if (!keys.every(k=>tripId(b[k])) || open.has(b.invoice) || !valid(b.cents)) return stop;
    open.set(b.invoice,b.cents);
    due+=b.cents;
  }
  if (due!==total) return stop;
  for (const r of receipts) {
    if (![r.transaction,r.remitter,r.principal,r.destination].every(tripId) || !valid(r.cents)) return stop;
    if (seen.has(r.transaction)) {
      if (JSON.stringify(seen.get(r.transaction))!==JSON.stringify(r)) return stop;
      continue;
    }
    if (!tripId(r.bankTrace) || traces.has(r.bankTrace) || sources.has(r.source)) return stop;
    traces.add(r.bankTrace);
    sources.add(r.source);
    seen.set(r.transaction,r);
    if (r.remitter!==r.principal && mandates.filter(m=>m.agent===r.remitter &&
        m.principal===r.principal && m.transaction===r.transaction).length!==1) return stop;
    if (r.kind==="insuredReimbursement") {
      if (!bills.some(b=>b.client===r.destination && b.principal===r.principal)) return stop;
      reimbursement+=r.cents;
    } else if (r.destination!==scope.firm) return stop;
    else if (r.kind==="clientAdvance") advance+=r.cents;
    else if (r.kind==="earnedInvoice") cash.set(r.transaction,r.cents);
    else return stop;
  }
  for (const a of applications) {
    if (!tripId(a.allocationId) || allocations.has(a.allocationId)) return stop;
    allocations.add(a.allocationId);
    const r=seen.get(a.transaction);
    if (!valid(a.cents) || !cash.has(a.transaction) || r.principal!==a.principal ||
        !bills.some(b=>keys.every(k=>b[k]===a[k])) ||
        cash.get(a.transaction)<a.cents || open.get(a.invoice)<a.cents) return stop;
    cash.set(a.transaction,cash.get(a.transaction)-a.cents);
    open.set(a.invoice,open.get(a.invoice)-a.cents);
    applied+=a.cents;
  }
  const unapplied=[...cash.values()].reduce((a,b)=>a+b,0);
  if (![advance,reimbursement,applied,unapplied].every(Number.isSafeInteger) || !visible()) return stop;
  return {status:"illustrative",open:Object.fromEntries(open),applied,unapplied,
    advanceForReview:advance,reimbursedOutsideFirm:reimbursement,transactions:seen.size};
}
function cashChecks() {
  const checks=[];
  function check(name,ok) {if (!ok) throw Error(name); checks.push(name);}
  const example=remittanceExample(),run=b=>applyRemittance(b,()=>true),report=run(example);
  check("authorized agent",report.applied===6000 && report.unapplied===4000);
  check("other insured remains open",report.open.Individual===4000 && report.open.Company===2000);
  check("do not double count reimbursement",report.reimbursedOutsideFirm===4000 && report.applied===6000);
  check("separate advance",report.advanceForReview===100000);
  const replay=remittanceExample();
  replay.receipts.push({...replay.receipts[0]});
  check("idempotent import",JSON.stringify(run(replay))===JSON.stringify(report));
  for (const [name,change] of Object.entries({
    "disputed direction":x=>x.applications[0].review="disputed",
    "revoked mandate":x=>x.mandates[0].revoked=true,
    "relabeled bank trace":x=>{
      x.receipts.push({...x.receipts[0],transaction:"Copy",source:"NewAdvice"});
      x.mandates.push({...x.mandates[0],transaction:"Copy",source:"NewMandate"});
    },
    "relabeled direction":x=>{
      x.applications[0].cents=3000;
      x.applications.push({...x.applications[0],source:"NewDirection"});
    },
    "conflicting import":x=>x.receipts.push({...x.receipts[0],cents:9000}),
    "wrong policy":x=>x.applications[0].policy="Other",
    "wrong insured":x=>x.applications[0].client="Driver",
    "wrong payer":x=>x.applications[0].principal="SecondInsurer",
    "wrong engagement":x=>x.applications[0].engagement="Other",
    "applied twice":x=>x.applications.push({...x.applications[0]}),
    "over allocation":x=>x.bills[1].cents=12000,
    "reimbursement as receipt":x=>x.applications[0].transaction="Bank2",
    "advance as receipt":x=>x.applications[0].transaction="Bank3",
    "no delegation":x=>x.mandates=[],
    "delegation for different payment":x=>x.mandates[0].transaction="Bank3",
    "unknown kind":x=>x.receipts[0].kind="retainer",
    "settlement proceeds":x=>x.receipts[0].kind="settlement",
    "wrong destination":x=>x.receipts[0].destination="Carrier",
    "overdraw":x=>x.applications[0].cents=8001
  })) {
    const x=remittanceExample(); change(x); x.register=remittanceRegister(x);
    check(name,run(x).status==="review");
  }
  for (const kind of ["applications","receipts","mandates","bills"]) {
    const x=remittanceExample();
    x[kind][0].source="Invented";
    check("unauthenticated "+kind,run(x).status==="review");
  }
  check("restricted direction",applyRemittance(example,r=>r.source!=="Direction1").status==="review");
  // Two dated schedules for the same synthetic assignment. No fallback when evidence is late.
  const rates=[{from:"2026-01-01",until:"2026-07-01",recorded:"2026-01-01",cents:17500,source:"Rate1"},
    {from:"2026-07-01",until:"2027-01-01",recorded:"2026-08-01",cents:20000,source:"Rate2"}];
  function rate(service,known) {
    const rows=rates.filter(x=>x.from<=service&&service<x.until&&x.recorded<=known);
    return rows.length===1?rows[0]:null;
  }
  check("June service",rate("2026-06-30","2026-08-02").cents===17500);
  check("July service late entry",rate("2026-07-01","2026-07-20")===null);
  check("July service later evidence",rate("2026-07-01","2026-08-01").cents===20000);
  rates.push({...rates[1],source:"Rate3",cents:18000});
  check("overlapping authority",rate("2026-07-01","2026-08-02")===null);
  const policyCases=policyCostExamples();
  for (const c of policyCases) check(c.name,JSON.stringify(c.actual)===JSON.stringify(c.expected));
  return {example,report,checks,policyCases};
}
// Explicit synthetic terms only. Reimbursements and contributions are outside the firm ledger.
function policyCostExamples() {
  function position(x) {
    if (x.review!=="reviewed" || !tripId(x.source) || !Number.isSafeInteger(x.paidToFirm) ||
        x.paidToFirm<0 || !Number.isSafeInteger(x.repaid) || x.repaid<0 ||
        !Number.isSafeInteger(x.cap) || x.cap<0 || typeof x.includesDefense!=="boolean" ||
        !["deductible","contribution"].includes(x.kind) || x.direction!=="toCarrier") return null;
    const portion=x.includesDefense?Math.min(x.cap,x.paidToFirm):0;
    if (x.repaid>portion) return null;
    return {firmCash:x.paidToFirm,outsideDue:portion-x.repaid};
  }
  const base={kind:"deductible",source:"SyntheticEndorsement",review:"reviewed",direction:"toCarrier",
    paidToFirm:1000000,cap:600000,includesDefense:true,repaid:0};
  const cases=[];
  function test(name,changes,expected) {
    const terms={...base,...changes};
    cases.push({name,terms,expected,actual:position(terms)});
  }
  test("reimbursable deductible",{}, {firmCash:1000000,outsideDue:600000});
  test("defense costs excluded",{includesDefense:false},{firmCash:1000000,outsideDue:0});
  test("repayment leaves firm cash unchanged",{repaid:600000},{firmCash:1000000,outsideDue:0});
  test("reimbursement may not exceed documented share",{repaid:600001},null);
  test("SIR requires separate wording",{kind:"selfInsuredRetention"},null);
  test("no allocation from silence",{includesDefense:null},null);
  test("unresolved allocation",{review:"disputed"},null);
  test("documented carrier contribution",{kind:"contribution",source:"DemoAllocation",paidToFirm:1200000,
    repaid:600000},{firmCash:1200000,outsideDue:0});
  return cases;
}
