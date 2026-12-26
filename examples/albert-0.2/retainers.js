"use strict";
// Reconcile one synthetic funding lot at a time. A review flag never authorizes movement of funds.
function exampleAdvance(method="card",kind="advanceFees") {
  const terms={tenant:"Demo",firm:"Defense",matter:"Collision",engagement:"Truck-defense",
    client:"MotorCo",payer:"Parent",owner:"MotorCo",refundRecipient:"MotorCo",currency:"USD",
    proceeding:"Tort",policy:"Primary",claim:"Injury",issue:"Liability",instrument:"Instrument1",
    lot:"Lot1",method,kind,agreement:"Agreement-v1",jurisdiction:"DemoRules",review:"reviewed",
    route:kind==="availability"?"operating":"trust",thirdPartyReview:"approved",
    availabilityDisclosure:kind==="availability",processorDebits:"operating"};
  const events=[];
  // Synthetic independent corroboration, authored separately from the event stream.
  const authorities=[];
  function witness(action,reference,cents) {
    authorities.push({...terms,action,reference,cents,review:"reviewed",revoked:false});
  }
  witness("earned","Inv1",125000);
  witness("transfer","Release1",125000);
  witness("dispute","Dispute1",50000);
  witness("refund","Release2",325000);
  witness("expense","Receipt",300);
  witness("refund","Release3",1);
  witness("earned","SmallInvoice",100);
  witness("transfer","Ok",100);
  witness("expense","CostVoucher",100);
  witness("earned","Inv",400);
  witness("expense","V",400);
  witness("dispute","Case",400);
  witness("refund","Ok",400);
  if (method==="check" && kind==="replenishingAdvance") witness("returned","R",1000);
  // Fixture writer only. Production would require separate, authenticated records and adjudication.
  const register=new Map([[terms.agreement,JSON.stringify(terms)]]);
  function record(id,action,cents,options={}) {
    const row={...terms,id,action,cents,source:"E-"+id,sequence:events.length+1,...options};
    events.push(row);
    register.set(row.source,JSON.stringify(row));
    return row;
  }
  return {terms,events,record,register,authorities};
}
function reconcileLot(lot,allow) {
  const review=reason=>({status:"review",reason});
  const t=lot?.terms;
  const keys=["tenant","firm","matter","engagement","client","payer","owner","refundRecipient",
    "proceeding","policy","claim","issue","instrument","currency","lot","method","kind","agreement","jurisdiction","route"];
  if (!t || !keys.every(k=>tripId(t[k])) || t.jurisdiction!=="DemoRules" || t.currency!=="USD" ||
      !Array.isArray(lot.events) || typeof allow!=="function" || allow(t)!==true ||
      lot.events.some(e=>!e || allow(e)!==true)) return review("unavailable");
  if (!(lot.register instanceof Map) || lot.register.get(t.agreement)!==JSON.stringify(t) ||
      lot.events.some(e=>lot.register.get(e.source)!==JSON.stringify(e))) return review("unverified-source");
  if (!["card","check","ACH","wire"].includes(t.method) || t.review!=="reviewed" ||
      ([t.payer,t.owner,t.refundRecipient].some(p=>p!==t.client) && t.thirdPartyReview!=="approved")) return review("terms");
  const card=t.method==="card";
  const availability=t.kind==="availability";
  if (availability ? t.route!=="operating" || t.availabilityDisclosure!==true :
      !["advanceFees","advanceCosts","replenishingAdvance"].includes(t.kind) || t.route!=="trust") {
    return review("classification");
  }
  if (card && t.processorDebits!=="operating") return review("processor-risk");
  let authorized=0,captured=0,received=0,cleared=0,earned=0,transferred=0,expenses=0;
  let refunded=0,disputed=0,fees=0,returned=0,sequence=0;
  if (!Array.isArray(lot.authorities)) return review("missing-register");
  const relied=[];
  let receipt=null;
  const ids=new Set(),sources=new Set(),references=new Set();
  const fields={authorized:[],captured:[],received:[],cleared:[],processorFee:["debitAccount"],
    earned:["invoice"],transfer:["approval"],expense:["voucher"],dispute:["objection"],
    refund:["recipient","approval","destinationMethod","destinationAccount","reverses","debitAccount"],
    returned:["debitAccount","reverses"],chargeback:["debitAccount","reverses"]};
  const normal=["id","action","cents","source","sequence",...Object.keys(t)];
  for (const e of lot.events) {
    if (!Object.keys(t).every(k=>t[k]===e[k]) || e.review!=="reviewed" || !tripId(e.id) ||
        !tripId(e.source) || ids.has(e.id) || sources.has(e.source) ||
        !Number.isSafeInteger(e.cents) || e.cents<=0 || e.sequence!==++sequence) return review("event");
    if (typeof e.action!=="string" || !Object.hasOwn(fields,e.action) ||
        Object.keys(e).some(k=>!normal.includes(k) && !fields[e.action].includes(k)) ||
        fields[e.action].some(k=>!tripId(e[k]))) return review("event-shape");
    for (const name of ["invoice","approval","voucher","objection"]) {
      if (e[name]===undefined) continue;
      const token=name+"-"+e[name];
      if (references.has(token)) return review("duplicate-reference");
      references.add(token);
    }
    if (["refund","transfer","dispute","expense","earned","returned"].includes(e.action)) {
      const reference=e.approval??e.objection??e.voucher??e.invoice??e.reverses;
      const proofs=lot.authorities.filter(a=>a && a.action===e.action && a.reference===reference &&
        keys.every(k=>a[k]===t[k]));
      if (proofs.length!==1 || proofs[0].revoked!==false || proofs[0].review!=="reviewed" ||
          proofs[0].cents!==e.cents || allow(proofs[0])!==true) return review("missing-authority");
      relied.push(proofs[0]);
    }
    ids.add(e.id);
    sources.add(e.source);
    const amount=e.cents;
    if (returned) return review("closed-lot");
    switch(e.action) {
      case "authorized":
        if (!card || authorized) return review("authorization");
        authorized=amount; break;
      case "captured":
        if (!card || captured || amount>authorized) return review("capture");
        receipt=e.id; captured=amount; break;
      case "received":
        if (card || received) return review("receipt");
        receipt=e.id; received=amount; break;
      case "cleared":
        if (cleared || amount!==(card?captured:received)) return review("clearance");
        cleared=amount; break;
      case "processorFee":
        if (!card || !captured || amount>captured || e.debitAccount!=="operating" || fees) return review("fee-routing");
        fees=amount; break;
      case "earned":
        if (availability || t.kind==="advanceCosts" || !tripId(e.invoice) ||
            amount>cleared-earned-disputed-refunded) return review("earning");
        earned+=amount; break;
      case "transfer":
        if (!tripId(e.approval) || amount>earned-transferred) return review("transfer");
        transferred+=amount; break;
      case "expense":
        if (t.kind!=="advanceCosts" || !tripId(e.voucher) ||
            amount>cleared-expenses-refunded-disputed) return review("expense");
        expenses+=amount; break;
      case "dispute":
        if (availability || amount>cleared-earned-expenses-refunded-disputed) return review("dispute-escalation");
        disputed+=amount; break;
      case "refund":
        if (availability || e.reverses!==receipt || e.debitAccount!==t.route || e.destinationMethod!==t.method ||
            e.destinationAccount!==t.instrument || e.recipient!==t.refundRecipient || !tripId(e.approval) ||
            amount>cleared-earned-expenses-refunded-disputed) return review("refund");
        refunded+=amount; break;
      case "chargeback":
      case "returned":
        if (e.reverses!==receipt || (!card && e.debitAccount!==t.route) || (e.action==="chargeback")!==card || amount!==cleared || !cleared ||
            (card && e.debitAccount!=="operating") || earned || expenses || refunded || disputed) {
          return review("reconcile-reversal");
        }
        returned=amount; break;
      default: return review("unknown-event");
    }
  }
  if (relied.some(a=>allow(a)!==true) || allow(t)!==true || lot.events.some(e=>allow(e)!==true)) return review("unavailable");
  if (returned && card) return review("chargeback-reconcile-both-accounts");
  return {status:"illustrative",authorized,captured,received,cleared,earned,transferred,expenses,disputed,
    refunded,fees,returned,held:availability?0:cleared-transferred-expenses-refunded-returned,
    operatingReceipt:availability?cleared-returned:transferred};
}
function fundsChecks() {
  const checks=[];
  const test=(name,ok)=>{if (!ok) throw Error(name);checks.push(name);};
  const run=lot=>reconcileLot(lot,()=>true);
  const examples={};
  for (const method of ["card","check","ACH","wire"]) {
    const x=exampleAdvance(method);
    if (method==="card") {
      x.record("A","authorized",500000);
      test("authorization is not receipt",run(x).held===0);
      x.record("C","captured",500000);
      x.record("F","processorFee",15000,{debitAccount:"operating"});
    } else x.record("R","received",500000);
    test(method+" pending",run(x).held===0);
    x.record("B","cleared",500000);
    test(method+" cleared in full",run(x).held===500000 && run(x).operatingReceipt===0);
    x.record("I","earned",125000,{invoice:"Inv1"});
    test(method+" earning separate from transfer",run(x).held===500000);
    x.record("T","transfer",125000,{approval:"Release1"});
    x.record("D","dispute",50000,{objection:"Dispute1"});
    const destination={destinationMethod:method,destinationAccount:"Instrument1",debitAccount:"trust",reverses:method==="card"?"C":"R"};
    x.record("U","refund",325000,{...destination,recipient:"MotorCo",approval:"Release2"});
    const result=run(x);
    test(method+" disputed balance retained",result.held===50000 && result.transferred===125000);
    examples[method]={terms:x.terms,result};
    x.record("U2","refund",1,{...destination,recipient:"MotorCo",approval:"Release3"});
    test(method+" no use of disputed cents",run(x).reason==="refund");
  }
  for (const [label,action] of Object.entries({
    "chargeback after transfer":x=>{x.record("I","earned",100,{invoice:"SmallInvoice"});x.record("T","transfer",100,{approval:"Ok"});x.record("Z","chargeback",1000,{debitAccount:"operating",reverses:"C"});},
    "processor targets trust":x=>x.terms.processorDebits="trust",
    "gross amount reduced by processor":x=>x.events[2].cents=970,
    "wrong refund payee":x=>x.record("R","refund",1000,{recipient:"Parent",approval:"Ok"}),
    "payer approval absent":x=>delete x.terms.thirdPartyReview,
    "chargeback debit in operating needs reconciliation":x=>x.record("Z","chargeback",1000,{debitAccount:"operating",reverses:"C"}),
    "unknown source lot":x=>x.events[2].lot="Lot2",
    "duplicate receipt":x=>x.record("B","cleared",1000),
    "unearned draw":x=>x.record("T","transfer",100,{approval:"Ok"}),
    "cost payment from fee advance":x=>x.record("E","expense",100,{voucher:"CostVoucher"}),
    "carrier pays claimant directly":x=>x.record("S","settlement",1000)
  })) {
    const x=exampleAdvance();
    x.record("A","authorized",1000);x.record("C","captured",1000);x.record("B","cleared",1000);
    action(x);
    test(label,run(x).status==="review" && run(x).reason!=="missing-authority");
  }
  for (const kind of ["availability","advanceCosts","replenishingAdvance","flatFee","retainer"]) {
    const x=exampleAdvance("check",kind);
    x.record("R","received",1000);x.record("B","cleared",1000);
    if (kind==="availability") {
      test("reviewed availability",run(x).operatingReceipt===1000);
      x.terms.availabilityDisclosure=false;
      test("missing availability disclosure",run(x).status==="review");
    } else if (kind==="advanceCosts") {
      x.record("E","expense",300,{voucher:"Receipt"});
      test("cost voucher",run(x).held===700 && run(x).earned===0);
    } else if (kind==="replenishingAdvance") {
      x.record("X","returned",1000,{debitAccount:"trust",reverses:"R"});
      test("returned check",run(x).held===0);
    } else test(kind+" requires terms review",run(x).status==="review");
  }
  const refund={approval:"Ok",recipient:"MotorCo",destinationMethod:"card",destinationAccount:"Instrument1",
    debitAccount:"trust",reverses:"C"};
  for (const [label,change] of Object.entries({
    "wrong refund instrument":{destinationAccount:"Other"},
    "wrong refund method":{destinationMethod:"wire"},
    "wrong refund capture":{reverses:"Other"},
    "wrong recipient with valid reference":{recipient:"Parent"},
    "wrong debit account":{debitAccount:"operating"}
  })) {
    const x=exampleAdvance();
    x.record("A","authorized",1000);x.record("C","captured",1000);x.record("B","cleared",1000);
    x.record("R","refund",400,{...refund,...change});
    test(label,run(x).reason==="refund");
  }
  for (const [action,details] of [["earned",{invoice:"Inv"}],["expense",{voucher:"V"}],
        ["dispute",{objection:"Case"}],["refund",refund]]) {
    const x=exampleAdvance("card",action==="expense"?"advanceCosts":"advanceFees");
    x.record("A","authorized",1000);x.record("C","captured",1000);x.record("B","cleared",1000);
    x.record("X",action,400,details);
    test("valid single "+action,run(x).status==="illustrative");
    x.record("Y",action,400,details);
    test("duplicate "+action,run(x).reason==="duplicate-reference");
  }
  for (const details of [{},{debitAccount:"operating",reverses:"R"},{debitAccount:"trust",reverses:"Other"}]) {
    const x=exampleAdvance("ACH");
    x.record("R","received",1000);x.record("B","cleared",1000);x.record("Y","returned",1000,details);
    test("unmatched return "+JSON.stringify(details),run(x).status==="review");
  }
  const bad=exampleAdvance("ACH");
  Object.assign(bad.terms,{owner:"Other",refundRecipient:"Other",payer:"MotorCo",thirdPartyReview:"denied"});
  bad.register.set(bad.terms.agreement,JSON.stringify(bad.terms));
  test("third party owner without approval",run(bad).reason==="terms");
  const card=exampleAdvance();
  card.record("A","authorized",1000);card.record("C","captured",1000);
  card.record("F","processorFee",50000,{debitAccount:"operating"});
  test("fee exceeds capture",run(card).reason==="fee-routing");
  for (const [key,action,options] of [["unrecorded refund","refund",{...refund,approval:"Nonexistent"}],
      ["unknown dispute","dispute",{objection:"OtherLot"}],["unreviewed invoice","earned",{invoice:"Ghost"}]]) {
    const x=exampleAdvance();
    x.record("A","authorized",1000);x.record("C","captured",1000);x.record("B","cleared",1000);
    x.record("X",action,400,options);
    test(key,run(x).reason==="missing-authority");
  }
  const returned=exampleAdvance("ACH");
  returned.record("R","received",1000);returned.record("B","cleared",1000);
  returned.record("X","returned",1000,{debitAccount:"trust",reverses:"R"});
  test("bank return without independent entry",run(returned).reason==="missing-authority");
  const lot=exampleAdvance("wire");
  lot.record("wire-in","received",5000);
  lot.record("clearing","cleared",5000);
  test("receipt access revoked",reconcileLot(lot,x=>x.id!=="wire-in").status==="review");
  const ex=insuranceExample();
  const asks=["third-party-advance","ownership","refund-direction","custody"].map(id=>tripRequest(ex,id));
  const graph=tripGraph(asks,ex.book,()=>true);
  test("separate lot graph facts",graph["@graph"].length===4);
  test("lot payer is not automatically owner",tripEvidence({...asks[1],from:"Parent"},ex.book,()=>true).status==="unknown");
  test("no inference across lots",tripEvidence({...asks[0],to:"Lot2"},ex.book,()=>true).status==="unknown");
  test("lot roles confirmed separately",reviewLot(lot,ex,()=>true).status==="illustrative");
  const changed=exampleAdvance();
  changed.terms.instrument="OtherInstrument";
  changed.register.set(changed.terms.agreement,JSON.stringify(changed.terms));
  test("instrument outside approved fixture",reviewLot(changed,ex,()=>true).status==="review");
  const row=ex.book.rows.find(r=>r.id==="refund-direction");
  row.state="disputed";
  ex.book.sources.find(s=>s.id===row.source).text=tripLine(row);
  test("refund recipient disputed",reviewLot(lot,ex,()=>true).status==="review");
  lot.terms.refundRecipient="Parent";
  test("rewritten terms",run(lot).status==="review");
  return {examples,checks,graph};
}
// Require independent relationship evidence as well as the signed-off demonstration ledger.
function reviewLot(lot,example,allow) {
  const t=lot?.terms;
  const stop={status:"review"};
  if (!t || typeof allow!=="function" || !example?.query || !example.book) return stop;
  const q={...example.query,tenant:t.tenant,firm:t.firm,matter:t.matter,engagement:t.engagement,
    proceeding:t.proceeding,issue:t.issue,claim:t.claim,policy:t.policy,
    purpose:"Finance",jurisdiction:t.jurisdiction,item:t.lot};
  if (t.agreement!=="Agreement-v1" || t.instrument!=="Instrument1") return stop;
  const queries=[[t.payer,"fundedLot",t.lot],[t.owner,"ownsBalance",t.lot],
    [t.refundRecipient,"refundRecipient",t.lot],[t.lot,"heldFor",t.client]];
  const verified=()=>queries.every(([from,predicate,to])=>
    tripEvidence({...q,from,predicate,to},example.book,allow).status==="supported");
  if (!verified()) return stop;
  const report=reconcileLot(lot,allow);
  return verified()?report:stop;
}
