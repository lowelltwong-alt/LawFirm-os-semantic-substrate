function fixture(i) {
  const scope = {firm:"F"+i,client:"C"+i,engagement:"E"+i,proceeding:"P"+i,
    target:(i%2 ? "Objection-" : "Motion-")+i,issue:"Count-"+i,
    role:["defendant","respondent","plaintiff","petitioner"][i%4]};
  const outcome = ["granted","sustained","denied","overruled"][i%4];
  const query = {...scope,outcome,user:"reader",asOf:"2026-06-10",knownBy:"2026-06-12"};
  const ledger = {facts:[],sources:[],changes:[]};
  for (const type of ["representation","ruling"]) {
    const id = type+i;
    const fact = {...scope,type,id,source:"source-"+id,version:"1",state:"reviewed",
      reviewer:"KM",author:"intake",effective:"2026-06-01",recorded:"2026-06-05",outcome,start:0};
    fact.quote = sourceLine(fact);
    ledger.facts.push(fact);
    ledger.sources.push({...scope,id:fact.source,version:fact.version,synthetic:true,access:"allowed",
      kind:type==="ruling"?"order":"engagement",speaker:type==="ruling"?"court":scope.firm,
      authority:"operative",effective:fact.effective,recorded:fact.recorded,text:fact.quote});
  }
  return {query,ledger};
}

function matrixChecks() {
  const counts = {};
  for (let i=1;i<=25;i++) {
    function check(group,label,mutate,expected="unverified") {
      const {query,ledger} = fixture(i);
      const [role,ruling] = ledger.facts;
      const [engagement,order] = ledger.sources;
      const policy = mutate({query,ledger,role,ruling,engagement,order});
      const result = prove(query,ledger,typeof policy==="function" ? policy : (s,q)=>q.user==="reader");
      if (result.status !== expected || result.evidence.length !== (expected==="supported"?2:0)) {
        throw Error(group+" / "+i+" / "+label+" got "+result.status);
      }
      counts[group] = (counts[group]||0)+1;
    }
    check("role","positive",()=>{}, "supported");
    for (const key of identityFields) check("role",key,({role})=>role[key]="other");
    check("role","payer",({engagement})=>engagement.text=engagement.text.replace("represents","pays for"));
    check("role","co-client",({order})=>order.text=order.text.replace("for C","for CoClient"));
    check("evidence","positive exact span",({order,ruling})=>{
      order.text="Preamble\n"+order.text; ruling.start=9;
    },"supported");
    for (const field of ["version","source","quote","start","state"]) {
      check("evidence",field,({ruling})=>ruling[field]="wrong");
    }
    check("evidence","duplicate version",({ledger,order})=>ledger.sources.push({...order}));
    check("evidence","wrong text",({order})=>order.text="Different order");
    check("evidence","self review",({ruling})=>ruling.reviewer=ruling.author);
    check("evidence","wrong outcome",({query})=>query.outcome=outcomePairs[query.outcome]);
    for (const authority of ["dissent","dictum","allegation","attributed","proposal"]) {
      check("authority",authority,({order})=>order.authority=authority);
    }
    check("authority","wrong speaker",({order})=>order.speaker="counsel");
    check("authority","adopted operative clause",({order})=>order.authority="operative","supported");
    check("authority","quotation only",({order})=>order.text="Counsel wrote: "+order.text);
    check("time","effective boundary",({query})=>query.asOf="2026-06-01","supported");
    check("time","known boundary",({query})=>query.knownBy="2026-06-05","supported");
    check("time","before effective",({query})=>query.asOf="2026-05-31");
    check("time","before recording",({query})=>query.knownBy="2026-06-04");
    check("time","bad calendar",({query})=>query.knownBy="2026-02-30");
    check("time","later filing",({order})=>order.recorded="2026-07-01");
    check("time","later role",({role})=>role.effective="2026-07-01");
    check("time","undated",({ruling})=>delete ruling.recorded);
    check("discovery","exact target",()=>{},"supported");
    check("discovery","adjacent item",({query})=>query.target+="-B");
    check("discovery","different count",({ruling})=>ruling.issue+="-B");
    for (const kind of ["request","motion","draft","transcript","invoice"]) {
      check("discovery",kind,({order})=>order.kind=kind);
    }
    check("access","authorized",()=>()=>true,"supported");
    check("access","other reader",({query})=>query.user="other");
    check("access","missing identity",({query})=>delete query.user);
    check("access","deny all",()=>()=>false);
    check("access","deny role",({engagement})=>engagement.access="restricted");
    check("access","revoked order",({order})=>order.access="revoked");
    check("access","non-synthetic",({order})=>order.synthetic=false);
    check("access","revoke on render",()=>{let calls=0;return ()=>++calls<=2;});
  }
  return counts;
}
