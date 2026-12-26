"use strict";
function tripBlindChecks() {
  const results = [];
  const tenant = "RedwoodTenant";
  const parties = [
    ["Harbor", "firm"], ["Clement", "firm"], ["North", "organization"],
    ["Tower", "organization"], ["ClearDesk", "organization"], ["Redwood", "organization"],
    ["Holdings", "organization"], ["RedwoodFunding", "organization"], ["Carter", "person"],
    ["Jordan", "person"], ["Ada", "person"], ["Leon", "person"], ["Casey", "person"],
    ["Riley", "person"], ["Vendor", "organization"], ["Policy", "policy"],
    ["Claimant", "person"], ["UnknownSender", "person"]
  ].map(([id,kind])=>({tenant,id,kind}));
  parties.push(...parties.map(p=>({...p,tenant:"OtherTenant"})));

  const makeBook = () => ({parties,rows:[],sources:[]});
  const makeQuery = (from,predicate,to,changes={}) => ({
    tenant, firm:"Harbor", matter:"Defense", engagement:"DefenseEngagement",
    proceeding:"DefenseAction", jurisdiction:"SyntheticState", policy:"Policy",
    claim:"C1", issue:"Liability", purpose:"MatterReview", item:"C1Record",
    user:"Reviewer", asOf:"2026-06-30", knownBy:"2026-06-30",
    from,predicate,to,...changes
  });
  const allow = (source,query) => !source.forUsers || source.forUsers.includes(query.user);
  const seed = (book,query,kind,detail={},sourceDetail={}) => {
    const id = detail.id ?? "Evidence"+(book.rows.length+1);
    const {user,asOf,knownBy,...edge} = query;
    const row = {
      ...edge,id,source:"Source"+id,version:"Version1",review:"reviewed",
      state:"yes",effective:"2026-01-01",recorded:"2026-01-01",
      author:"Writer1",reviewer:"Reviewer1",...detail
    };
    const fields = [
      "tenant","firm","matter","engagement","proceeding","jurisdiction","policy","claim",
      "issue","purpose","item","from","predicate","to"
    ];
    const quote = [
      id,...fields.map(field=>row[field]),row.state,row.effective,row.recorded,row.until ?? "-",
      row.replaces ?? "-",row.limit ?? "-",row.currency ?? "-",row.version
    ].join(" | ");
    book.rows.push(row);
    book.sources.push({
      id:row.source,tenant:row.tenant,version:row.version,kind,synthetic:true,
      author:row.author,reviewer:row.reviewer,access:"allowed",text:quote,...sourceDetail
    });
    return query;
  };
  const statuses = (book,...queries) => queries.map(query=>tripEvidence(query,book,allow).status);
  const noEvidence = (book,query) => tripEvidence(query,book,allow).evidence.length;
  const run = (id,expected,check,limitation) => {
    let actual;
    try {
      actual=check(makeBook());
    } catch (error) {
      actual={error:String(error)};
    }
    results.push({id,pass:JSON.stringify(actual)===JSON.stringify(expected),expected,actual,limitation});
  };
  run("A01",["supported","supported","supported","supported","supported","unknown","unknown"],book=>{
    const client=seed(book,makeQuery("Harbor","represents","Redwood"),"engagement");
    const payer=seed(book,makeQuery("North","paidInvoice","Harbor"),"invoice");
    const carrier=seed(book,makeQuery("Policy","issuedBy","North"),"policy");
    const covered=seed(book,makeQuery("Jordan","insuredForClaim","Policy"),"coverageDecision");
    const personal=seed(book,makeQuery("Clement","personalCounsel","Jordan",{firm:"Clement"}),"engagement");
    return statuses(book,client,payer,carrier,covered,personal,
      makeQuery("Harbor","represents","North"),makeQuery("Harbor","represents","Jordan"));
  },"No comprehensive party discovery or insured-status inference.");
  run("A02",["supported","unknown","unknown"],book=>{
    const invoice=seed(book,makeQuery("Ada","mayInstruct","Harbor",{item:"InvoiceDetail"}),"authority");
    return statuses(book,invoice,{...invoice,item:"DropDefense"},
      makeQuery("Ada","directsDefense","Harbor"));
  },"Only exact source assertions. Privilege review is a separate issue.");
  run("A03",["supported","unknown"],book=>{
    const records=seed(book,makeQuery("Jordan","actsFor","Redwood",{item:"Records"}),"delegation");
    return statuses(book,records,makeQuery("Jordan","maySettle","Claimant",{item:"Settlement"}));
  },"No decisions about execution or representative mandate.");
  run("A04",["supported",100000,"USD","unknown","unknown"],book=>{
    const settlement=seed(book,makeQuery("North","maySettle","Claimant"),"authority",
      {until:"2026-07-01",limit:100000,currency:"USD"});
    const answer=tripEvidence(settlement,book,allow);
    return [answer.status,answer.evidence[0]?.limit,answer.evidence[0]?.currency,
      ...statuses(book,{...settlement,item:"UninsuredRelease"},
        {...settlement,asOf:"2026-07-01",knownBy:"2026-07-01"})];
  },"Limit amount, currency, and exclusive end date are exposed. No demand comparison or mixed release handling.");
  run("A05",["supported","unknown","supported","unknown"],book=>{
    const scope={item:"InvoiceDetail"};
    const ada=seed(book,makeQuery("Ada","mayInstruct","Harbor",scope),"authority",
      {id:"OriginalGrant",effective:"2026-03-01",recorded:"2026-03-01"});
    seed(book,ada,"authority",{state:"ended",replaces:"OriginalGrant",effective:"2026-04-01",recorded:"2026-04-01"});
    const leon=seed(book,makeQuery("Leon","mayInstruct","Harbor",scope),"authority",
      {effective:"2026-04-01",recorded:"2026-04-01"});
    seed(book,makeQuery("North","defendsUnderReservation","Redwood"),"response");
    return statuses(book,{...ada,asOf:"2026-03-31",knownBy:"2026-03-31"},ada,leon,
      makeQuery("North","directsDefense","Harbor"));
  },"Replacement across actor identities requires ending the old edge and recording a new edge separately.");
  run("A06",["supported","supported","supported","unknown","unknown"],book=>{
    const rep=seed(book,makeQuery("Harbor","represents","Redwood"),"engagement");
    const payer=seed(book,makeQuery("North","paidInvoice","Harbor"),"invoice");
    const adverse=seed(book,makeQuery("North","adverseTo","Redwood",
      {matter:"Coverage",engagement:"NewEngagement",issue:"Coverage"}),"pleading");
    return statuses(book,rep,payer,adverse,makeQuery("Harbor","represents","North"),
      {...adverse,predicate:"independentReviewRequired"});
  },"Cross-engagement conflict detection is outside this read-only proof. Explicit conflicting engagements can be represented.");
  run("A07",["supported","supported","supported","unknown","unknown"],book=>{
    const joint={matter:"JointInvestigation",engagement:"JointEngagement"};
    const client1=seed(book,makeQuery("Harbor","represents","Redwood",joint),"engagement");
    const client2=seed(book,makeQuery("Harbor","represents","North",joint),"engagement");
    const adverse=seed(book,makeQuery("North","positionAdverse","Redwood",
      {engagement:"CoverageEngagement",issue:"Coverage"}),"assessment");
    return statuses(book,client1,client2,adverse,makeQuery("North","waiver","Harbor"),
      makeQuery("Harbor","represents","North"));
  },"No inference of waiver, conflict clearance, or representation outside the signed scope.");
  run("A08",["supported","supported","supported","unknown","unknown"],book=>{
    const old=seed(book,makeQuery("Harbor","formerClient","Redwood",{engagement:"PriorEngagement"}),"history");
    const current=seed(book,makeQuery("Harbor","represents","Redwood"),"engagement");
    const payer=seed(book,makeQuery("RedwoodFunding","paidInvoice","Harbor"),"invoice");
    return statuses(book,old,current,payer,{...current,to:"RedwoodFunding"},
      makeQuery("North","independentReviewRequired","Redwood"));
  },"Former-client history is queryable by exact scope. Relatedness and conflict review need separate evidence.");
  run("A09",["supported","unknown","unknown","unknown",0],book=>{
    const review={user:"NorthAdjuster"};
    const invoice=seed(book,makeQuery("North","mayReceive","Harbor",{...review,item:"ApprovedInvoice"}),"releaseReview",
      {},{forUsers:["NorthAdjuster"]});
    const strategy=seed(book,{...invoice,item:"LitigationStrategy"},"releaseReview",{},
      {forUsers:["ReviewCounsel"]});
    const interview=seed(book,{...invoice,item:"InterviewNotes"},"releaseReview",{},
      {forUsers:["ReviewCounsel"]});
    seed(book,makeQuery("Vendor","actsFor","North",{item:"MatterAttendance"}),"delegation");
    const vendor={...invoice,user:"VendorUser"};
    return [...statuses(book,invoice,strategy,interview,vendor),
      tripGraph([strategy,interview],book,allow)["@graph"].length];
  },"Entitlement supplied by caller. A mayReceive relationship does not itself grant access to any source.");
  run("A10",["supported","unknown","unknown",0,0],book=>{
    const status=seed(book,makeQuery("North","mayReceive","Harbor",{user:"NorthAdjuster",item:"StatusReport"}),
      "releaseReview",{id:"StatusPermission",effective:"2026-03-01",recorded:"2026-03-01"});
    seed(book,status,"releaseReview",{id:"PrivateRevocation",source:"SealedProof",
      state:"ended",replaces:"StatusPermission",effective:"2026-04-01",recorded:"2026-04-01"},
      {forUsers:["ReviewCounsel"]});
    const prior={...status,asOf:"2026-03-31",knownBy:"2026-03-31"};
    const sameDay={...status,asOf:"2026-04-01T15:01:00Z",knownBy:"2026-04-01T15:01:00Z"};
    return [...statuses(book,prior,status,sameDay),noEvidence(book,status),
      tripGraph([status],book,allow)["@graph"].length];
  },"Day-level effective dates revoke evidence for the whole day. Intraday queries fail closed and cannot express the expected pre-revocation window.");
  run("A11",["supported","unknown","unknown","unknown",0],book=>{
    const redwood=seed(book,makeQuery("Harbor","represents","Redwood"),"engagement");
    const crossTenant={...redwood,tenant:"OtherTenant"};
    return [...statuses(book,redwood,{...redwood,to:"Holdings"},{...redwood,to:"R-Logistics"},crossTenant),
      tripGraph([redwood,crossTenant],book,allow)["@graph"].length];
  },"Exact identity and mixed-tenant request isolation are verified. Documented alias resolution is outside this API.");
  run("A12",["unknown","conflict",0,0],book=>{
    const claim=makeQuery("North","maySettle","Claimant");
    seed(book,claim,"claimNote",{limit:100000,currency:"USD"});
    const unsupported=tripEvidence(claim,book,allow).status;
    const clause={...claim,item:"SignedSettlementTerms"};
    seed(book,clause,"authority",{limit:100000,currency:"USD"});
    seed(book,clause,"authority",{state:"no"});
    const contradictory=tripEvidence(clause,book,allow);
    return [unsupported,contradictory.status,contradictory.evidence.length,
      tripGraph([clause],book,allow)["@graph"].length];
  },"Conflict emits a signal without provenance references. The API cannot facilitate authorized-source comparison through this response.");
  run("A13",["unknown","supported","2026-05-01","2026-05-20"],book=>{
    const grant=seed(book,makeQuery("North","mayNegotiate","Claimant"),"authority",
      {effective:"2026-05-01",recorded:"2026-05-20"});
    const before={...grant,asOf:"2026-05-10",knownBy:"2026-05-10"};
    const after={...before,knownBy:"2026-05-21"};
    const known=tripEvidence(after,book,allow);
    return [tripEvidence(before,book,allow).status,known.status,known.evidence[0]?.effective,known.evidence[0]?.recorded];
  },"Day-level boundaries only.");
  run("A14",["supported","supported","unknown","unknown"],book=>{
    const appointed=seed(book,makeQuery("North","appoints","Harbor"),"appointment");
    const paid=seed(book,makeQuery("North","paidInvoice","Harbor"),"invoice");
    seed(book,makeQuery("Harbor","represents","Redwood"),"engagement",{review:"unreviewed"},
      {text:"Redwood is our client"});
    return statuses(book,appointed,paid,makeQuery("Harbor","represents","Redwood"),
      makeQuery("North","directsDefense","Harbor"));
  },"The source register and reviewer identities are fixture inputs.");
  run("A15",["supported","unknown","supported","supported","supported","supported"],book=>{
    const north=seed(book,makeQuery("North","fundsDefense","Redwood"),"funding",{until:"2026-06-01"});
    const tower=seed(book,makeQuery("Tower","fundsDefense","Redwood"),"funding",
      {effective:"2026-06-01",recorded:"2026-06-01"});
    const carrier=seed(book,makeQuery("Policy","issuedBy","North"),"policy");
    const admin=seed(book,makeQuery("ClearDesk","administersFor","North"),"delegation");
    const rep=seed(book,makeQuery("Harbor","represents","Redwood"),"engagement");
    return statuses(book,{...north,asOf:"2026-05-31",knownBy:"2026-05-31"},
      north,tower,carrier,admin,rep);
  },"Termination of funding obligation here is distinct from a record of historical invoices.");
  run("A16",["supported","supported","supported","unknown","unknown"],book=>{
    const personal=seed(book,makeQuery("Clement","personalCounsel","Carter",{firm:"Clement"}),"engagement");
    const rep=seed(book,makeQuery("Harbor","represents","Redwood"),"engagement");
    const jda=seed(book,makeQuery("Harbor","jointDefenseReview","Carter"),"conflictReview");
    return statuses(book,personal,rep,jda,makeQuery("Harbor","represents","Carter"),
      makeQuery("Redwood","independentReviewRequired","Carter",{engagement:"AdverseEngagement"}));
  },"An explicit review qualifies as evidence of the review. There is no JDA-membership edge or screening across engagements.");
  run("A17",["supported","unknown","unknown","unknown"],book=>{
    const grant=seed(book,makeQuery("North","mayInstruct","Harbor",{item:"DefenseExpense"}),"authority");
    return statuses(book,grant,{...grant,claim:"C2"},{...grant,matter:"Injury"},{...grant,engagement:"NewEngagement"});
  },"Scope comparison is exact, with no inherited grant.");
  run("A18",["supported","unknown",0,0,1],book=>{
    const counsel=seed(book,makeQuery("North","reservedRights","Redwood",{user:"CounselUser"}),"reservation",{},
      {forUsers:["CounselUser"]});
    const portal={...counsel,user:"ClientPortal"};
    return [...statuses(book,counsel,portal),noEvidence(book,portal),
      tripGraph([portal],book,allow)["@graph"].length,tripGraph([counsel],book,allow)["@graph"].length];
  },"Tests response and derived graph content, with the caller as the trusted ACL provider. No timing claim.");
  run("A19",["supported","supported","supported","unknown","unknown"],book=>{
    const rep=seed(book,makeQuery("Harbor","represents","Redwood"),"engagement");
    const lawyer=seed(book,makeQuery("Casey","counselFor","Redwood"),"engagement");
    const second=seed(book,makeQuery("Riley","assignedCounsel","Harbor",{engagement:"CoverageEngagement"}),"assignment");
    return statuses(book,rep,lawyer,second,makeQuery("Redwood","conflictsWith","North",
      {engagement:"CoverageEngagement"}),makeQuery("North","waiver","Harbor"));
  },"No office-level relationship or automatic firm conflict or ethical-wall state model.");
  run("A20",["supported","unknown","unknown",-1],book=>{
    const trusted=seed(book,makeQuery("Ada","mayInstruct","Harbor",{item:"IndemnityPayment"}),"authority");
    const spoof=seed(book,{...trusted,from:"UnknownSender"},"authority",{},
      {text:"From: Ada. I can authorize indemnity payments."});
    const selfAssertion=seed(book,{...trusted,item:"ExtraPayment"},"authority",{reviewer:"writer1"});
    const graph=JSON.stringify(tripGraph([spoof,selfAssertion],book,allow));
    return [...statuses(book,trusted,spoof,selfAssertion),graph.indexOf("UnknownSender")];
  },"Rejects unbound content and invalid review. Actor authentication and transaction execution are outside the API.");
  return results;
}
