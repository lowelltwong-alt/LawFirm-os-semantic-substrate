function insuranceExample() {
  const scope={tenant:"Demo", firm:"Defense", matter:"Collision", engagement:"Truck-defense",
    proceeding:"Tort", jurisdiction:"FL", policy:"Primary", claim:"Injury", issue:"Liability",
    purpose:"KM",item:"Assignment"};
  const query={...scope,user:"Reviewer",asOf:"2026-05-30",knownBy:"2026-06-30"};
  const book={parties:[],rows:[],sources:[]};
  const register={
    firm:["Defense","Coverage","Independent","Personal"],
    organization:["MotorCo","Carrier","Excess","Broker","TPA","Audit","Parent","Shipper"],
    person:["Driver","Plaintiff","Adjuster","Counsel","Officer","Pat","Lee","Sam","Jo","Robin","Kai"],
    lot:["Lot1","Lot2"],policy:["Primary","Umbrella"]
  };
  for (const [kind,names] of Object.entries(register)) {
    for (const id of names) book.parties.push({id,tenant:scope.tenant,kind});
  }
  function add(id,from,predicate,to,options={}) {
    const row={...scope,id,from,predicate,to,source:"S-"+id,version:"v1",author:"Intake",reviewer:"Partner",
      review:"reviewed",effective:"2026-01-01",recorded:"2026-01-02",state:"yes",...options};
    if (!tripShape(row,book.parties)) throw Error("Invalid example "+id);
    book.rows.push(row);
    book.sources.push({id:row.source,tenant:row.tenant,version:row.version,synthetic:true,access:"allowed",
      author:row.author,reviewer:row.reviewer,kind:insuranceTerms[predicate][2],text:tripLine(row)});
    return row;
  }
  add("issuer","Primary","issuedBy","Carrier");
  add("holder","Parent","policyholder","Primary");
  add("named","MotorCo","namedInsured","Primary");
  add("employee","Driver","employedBy","MotorCo");
  add("coverage-status","Driver","insuredForClaim","Primary");
  add("tender","Shipper","seeksAdditionalStatus","Primary");
  add("endorsement","Shipper","additionalInsured","Primary",{state:"disputed"});
  add("appointment","Carrier","appoints","Defense");
  add("funding","Carrier","fundsDefense","MotorCo");
  add("pay","Carrier","paidInvoice","Defense",{item:"Bill-1"});
  add("rep","Defense","represents","MotorCo");
  add("nonclient","Defense","represents","Carrier",{state:"no"});
  add("staff","Counsel","assignedCounsel","Defense");
  add("delegation","TPA","administersFor","Carrier");
  add("adjuster","Adjuster","adjustsFor","TPA");
  add("tower","Umbrella","excessOf","Primary",{policy:"Umbrella"});
  add("claimant","Plaintiff","claimantAgainst","Driver");
  add("reserved","Carrier","reservedRights","MotorCo",{issue:"Intent"});
  add("defense","Carrier","acceptedDefense","MotorCo");
  add("negotiation","Adjuster","mayNegotiate","Carrier",{item:"Demand-1"});
  add("authority","Carrier","maySettle","MotorCo",{item:"Demand-1",limit:25000000,currency:"USD"});
  add("consent","MotorCo","mustConsent","Carrier",{item:"Demand-1"});
  add("report","Defense","mustReportTo","Carrier",{item:"Status"});
  add("report-review","Carrier","mayReceive","Defense",{item:"Status",purpose:"Reporting"});
  add("advice","Carrier","mayReceive","Defense",{item:"PrivateMemo",purpose:"Reporting",state:"no"});
  add("coverage-counsel","Coverage","represents","Carrier",{firm:"Coverage",engagement:"Coverage-advice",
    proceeding:"Declaration",issue:"Intent"});
  const finance = {purpose:"Finance",item:"Line-1"};
  add("origin-client","Pat","clientOriginator","MotorCo",finance);
  add("origin-matter","Lee","matterOriginator","MotorCo",finance);
  add("billing","Lee","billingLawyer","MotorCo",finance);
  add("supervisor","Sam","supervises","Jo",finance);
  add("responsible","Sam","responsibleLawyer","MotorCo",finance);
  add("work","Jo","timekeeperFor","MotorCo",finance);
  add("research","Jo","researchFor","MotorCo",finance);
  const lot={purpose:"Finance",item:"Lot1",jurisdiction:"DemoRules"};
  add("third-party-advance","Parent","fundedLot","Lot1",lot);
  add("ownership","MotorCo","ownsBalance","Lot1",lot);
  add("refund-direction","MotorCo","refundRecipient","Lot1",lot);
  add("custody","Lot1","heldFor","MotorCo",lot);
  return {query,book,add};
}
function tripRequest(example,id,overrides={}) {
  const row=example.book.rows.find(r=>r.id===id);
  const key=Object.fromEntries(insuranceKey.map(k=>[k,row[k]]));
  return {...example.query,...key,...overrides};
}
// Join previously reviewed insurance roles to a specific ruling. No conflict or disclosure decisions.
function defenseExampleProof(request,ledger,requestForClient,book,allow) {
  const unavailable={status:"unverified",evidence:[]};
  const q=requestForClient;
  if (!request || !q || q.predicate!=="represents" || q.from!==request.firm || q.to!==request.client ||
      ![...insuranceScope,"asOf","knownBy","user"].every(key=>q[key]===request[key])) return unavailable;
  // Legacy proof rows alone do not identify the policy, claim, tenant or purpose.
  if (![ledger?.facts,ledger?.sources,ledger?.changes].every(group=>Array.isArray(group) &&
      group.every(row=>row && insuranceScope.every(k=>row[k]===q[k])))) return unavailable;
  if (tripEvidence(q,book,allow).status!=="supported") return unavailable;
  const answer=prove(request,ledger,allow);
  if (answer.status!=="supported") return answer;
  const checked=tripEvidence(q,book,allow);
  return checked.status==="supported" ? {...answer,engagementEvidence:checked.evidence} : unavailable;
}
