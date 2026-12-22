"use strict";
// Exact synthetic exhibit text. SHA-256 covers UTF-8. Span offsets use JS UTF-16 units [start,end).
function assignmentString(x) {
  return JSON.stringify(x,(_key,v)=>v && typeof v==="object" && !Array.isArray(v)?
    Object.fromEntries(Object.keys(v).sort().map(k=>[k,v[k]])):v);
}
function assignmentOrdered(x) {
  const sorted=items=>[...items].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  return {...x,facts:sorted(x.facts),book:Object.fromEntries(["parties","rows","sources"].map(
    k=>[k,sorted(x.book[k])]))};
}
function assignmentExhibits(variant,hash) {
  const x=assignmentFixture(variant);
  x.exhibits=[];
  const page=x.facts.filter(f=>["order","otherOrder"].includes(f.id)).map(f=>assignmentString(f));
  for (const f of x.facts) {
    const source="Exhibit-"+f.id;
    const quote=assignmentString(f);
    const header=source+" / "+f.revision+"\n";
    const text=header+quote+"\n"+(f.id==="order"?page[1]+"\n":"");
    const sha256=hash(text);
    x.exhibits.push({id:source,revision:f.revision,text,sha256});
    f.span={source,sha256,start:header.length,end:header.length+quote.length};
  }
  return x;
}
function assignmentSeal(x,hash) {
  const ordered=assignmentOrdered(x);
  ordered.exhibits=[...x.exhibits].sort((a,b)=>a.id<b.id?-1:a.id>b.id?1:0);
  return hash(assignmentString(ordered));
}
// A synthetic consumer compares a specific reference. No money is calculated here.
function sameInstruction(answer,reference) {
  return answer?.state==="comparison" && !!answer.selected && !!reference &&
    assignmentString(answer.selected)===assignmentString(reference);
}
function assignmentOnce(input,authority,context,hash,allow) {
  const stop=(reason,details={})=>({revision:assignmentRevision,state:"hold",reason,selected:null,
    authorization:"none",...details});
  const closed=()=>stop("unavailable");
  try {
    const q=context;
    if (!q || !day(q.knownBy) || !day(q.asOf) || q.asOf<"2026-07-02" || q.knownBy<"2026-07-02" ||
        q.asOf>"2026-12-31" || q.knownBy>"2026-12-31" || !tripId(q.user) || q.user!=="Examiner" ||
        q.purpose!=="AssignmentReview" || typeof allow!=="function") return closed();
    const trusted=assignmentExhibits(authority.variant,hash);
    if (authority.seal!==assignmentSeal(trusted,hash) || authority.revision!==assignmentRevision ||
        !assignmentKeys.every(k=>q[k]===trusted.request[k])) return stop("scope-or-pin");
    const access=f=>allow(f.span.source,q)===true;
    // Complete, attested inputs are needed for a conclusion. Hidden contrary evidence cannot be discarded.
    const required=trusted.facts.filter(f=>f.id!=="lead" && f.recorded<=q.knownBy);
    if (!required.every(access)) return closed();
    const x=JSON.parse(JSON.stringify(input));
    if (x.variant!==authority.variant || !Array.isArray(x.exhibits) || !Array.isArray(x.facts)) return closed();
    const showLead=x.facts.some(f=>f.id==="lead") && x.exhibits.some(e=>e.id==="Exhibit-lead") &&
      access(trusted.facts.find(f=>f.id==="lead"));
    const visible=f=>f.recorded<=q.knownBy && (f.id!=="lead" || showLead);
    const filter=y=>{
      const facts=y.facts.filter(visible);
      const ids=new Set(facts.map(f=>f.span.source));
      const rows=y.book.rows.filter(r=>r.recorded<=q.knownBy);
      const sources=y.book.sources.filter(s=>rows.some(r=>r.source===s.id));
      return {...y,facts,exhibits:y.exhibits.filter(e=>ids.has(e.id)),book:{...y.book,rows,sources}};
    };
    const view=filter(x),reference=filter(trusted);
    const ids=new Set(view.facts.map(f=>f.id));
    if (required.some(f=>!ids.has(f.id) || !view.exhibits.some(e=>e.id===f.span.source))) return closed();
    if (reference.book.sources.some(s=>!view.book.sources.some(r=>r.id===s.id))) return closed();
    if (ids.size!==view.facts.length) return stop("duplicate-occurrence");
    for (const f of view.facts) {
      const {span,...claim}=f;
      const e=view.exhibits.find(s=>s.id===span.source);
      if (!e || e.revision!==f.revision || hash(e.text)!==e.sha256 || span.sha256!==e.sha256) return stop("source-integrity");
      if (!Number.isSafeInteger(span.start) || !Number.isSafeInteger(span.end) ||
          e.text.slice(span.start,span.end)!==assignmentString(claim)) return stop("span-binding");
    }
    if (assignmentSeal(view,hash)!==assignmentSeal(reference,hash)) return stop("untrusted-change");
    const records=assignmentOrdered(view).facts;
    const get=id=>records.find(f=>f.id===id);
    const cite=f=>({id:f.id,revision:f.revision,...f.span});
    const a=get("assignment").object;
    const same=(f,g)=>assignmentKeys.every(k=>f.scope[k]===g.scope[k]);
    const currentFacts=records.filter(f=>f.effective<=q.asOf && f.kind!=="guideline");
    const corrections=currentFacts.filter(f=>f.kind==="correction");
    for (const c of corrections) {
      const old=get(c.object);
      if (c.actor!=="EvidenceOwner" || c.reviewer!=="EvidenceOwner" || c.review!=="reviewed" ||
          !old || c.occurrence!==old.occurrence || !same(c,old) || old.recorded>=c.recorded ||
          c.stance!=="withdrawn" || old.kind!=="qualification") return stop("unauthorized-correction");
    }
    const withdrawn=new Set(corrections.map(c=>c.object));
    const active=currentFacts.filter(f=>q.asOf<f.until && !withdrawn.has(f.id));
    const live=new Set(active.map(f=>f.id));
    const invalid=new Set();
    for (const f of active) {
      if (!independentReview(f) || f.review!=="reviewed") return stop("unreviewed");
      for (const id of [...f.support,f.qualifies,f.objectsTo].filter(Boolean)) {
        const parent=get(id);
        if (!parent || !same(f,parent) ||
            f.occurrence!==parent.occurrence) return stop("mixed-occurrence");
        if (!live.has(id)) invalid.add(f.id);
      }
      if (f.kind==="quotation" && (get(f.origin)?.speaker!==f.speaker || get(f.origin)?.object!==f.object))
        return stop("misattribution");
    }
    // Withdrawing a qualifier also invalidates reliance on a bare rendition of its account.
    if (!live.has("view")) invalid.add("amber");
    let changed=true;
    while (changed) {
      changed=false;
      for (const f of active) if (!invalid.has(f.id) && f.support.some(id=>invalid.has(id))) {
        invalid.add(f.id); changed=true;
      }
    }
    const observations={signal:"disputed",accounts:["red","amber"].filter(id=>!invalid.has(id)),
      redOrigins:[...new Set(active.filter(f=>f.origin==="red").map(f=>f.origin))],
      objectionTarget:get("objection").objectsTo,video:"unknown",service:"unknown",
      urgent:"human deadline review now",deadline:null,invalidated:[...invalid].sort(),withdrawn:[...withdrawn]};
    if (!live.has("delegation")) return stop("delegation-review",{observations});
    if (invalid.size) return stop(withdrawn.size?"withdrawn-dependency":"stale-dependency",{observations});
    const orders=active.filter(f=>f.kind==="order" && f.occurrence==="Motion1");
    if (new Set(orders.map(f=>f.object)).size!==1) return stop("contradictory-orders",{observations});
    const roleResults={};
    for (const row of [...view.book.rows].sort((a,b)=>a.id.localeCompare(b.id))) {
      if (!current(row,q)) continue;
      const lookup={...q,...Object.fromEntries(insuranceKey.map(k=>[k,row[k]]))};
      const result=tripEvidence(lookup,view.book,s=>allow(s.id,q)===true);
      const record=get(row.id);
      if (!record || record.object!==tripLine(row) || record.stance!==row.state) return stop("edge-evidence");
      roleResults[row.id]={status:result.status,proof:cite(record)};
    }
    const ask=(from,predicate,to,item="Initial")=>tripEvidence({...q,from,predicate,to,item},view.book,
      s=>allow(s.id,q)===true).status;
    const unresolved={driverClient:ask(q.firm,"represents","Driver"),settlement:ask("Admin","maySettle","Alder"),
      privilege:ask(q.firm,"privilegeReview","Meridian"),retention:ask("Meridian","retains",q.firm)};
    const escalate=reason=>stop(reason,{observations,approvalNeeded:["practice counsel","conflicts and access","finance"]});
    if (roleResults.tender) return stop("expanded-scope",{observations,reopen:["client identity","conflicts","opening",
      "coverage and instructions","evidence and access","chronology assumptions","budget and approval"]});
    if (roleResults.counter) return escalate("competing-instructions");
    if (roleResults.limit) return escalate("exhaustion-review");
    if (roleResults.layer) return escalate("unknown-layer");
    if (roleResults.retention) return escalate("retention-review");
    if (roleResults.client?.status!=="supported") return escalate("counsel-review");
    if (roleResults.delegation?.status!=="supported") return stop("delegation-review");
    for (const id of ["client","other","coverage","appointment","funding","paid","issuer","insured","driver",
        "delegation","instruction","report","recipient","memo"]) {
      const wanted=["other","memo"].includes(id)?"negated":"supported";
      if (roleResults[id]?.status!==wanted) return stop("role-review");
    }
    for (const [id,owner] of [["clearance","ConflictsOwner"],["opening","OpeningOwner"]]) {
      const r=get(id);
      if (!live.has(id) || r.reviewer!==owner || r.actor!==owner || r.stance!=="approved" ||
          r.object!==a.client || !same(r,get("assignment"))) return escalate("approval-required");
    }
    const terms=records.filter(f=>f.kind==="guideline");
    const reason=f=>{
      const t=f.object;
      if (!a.program) return "missing-program";
      if (a.program!==t.program) return "program";
      if (a.jurisdiction!==t.forum) return "forum";
      if (a.carrier!==f.actor || a.task!==t.task || a.grade!==t.grade || !same(f,get("assignment"))) return "scope";
      if (!day(a.verifiedDate) || a.dateBasis!==t.dateBasis || a.dateBasis!=="assignmentEffective") return "unverified-date";
      if (a.verifiedDate<f.effective || a.verifiedDate>=f.until) return "date";
      if (f.review!=="reviewed" || f.reviewer!=="GuidelineOwner" || f.stance!=="approved") return "unapproved";
      if (!["v1","v2","v3"].includes(f.revision)) return "unknown-revision";
      return "eligible";
    };
    const options=terms.map(f=>({...cite(f),...f.object,from:f.effective,until:f.until,
      known:f.recorded,reason:reason(f)}));
    const applicable=options.filter(o=>o.reason==="eligible");
    for (const t of applicable) {
      const oldId=get(t.id).replaces;
      if (oldId) {
        const old=applicable.find(o=>o.id===oldId);
        if (!old || old.program!==t.program || old.known>=t.known) return stop("replacement-review");
        old.reason="superseded";
      }
    }
    const details={asOf:q.asOf,knownBy:q.knownBy,options:options.map(({minutes,...rest})=>rest),assignment:cite(get("assignment")),
      scope:a,observations,approvalNeeded:["practice counsel","conflicts and access","finance","KM"]};
    const blocker=options.find(o=>["unapproved","unknown-revision","unverified-date","missing-program"].includes(o.reason));
    if (blocker) return stop(blocker.reason,details);
    const eligible=options.filter(o=>o.reason==="eligible");
    if (eligible.length!==1) return stop(eligible.length?"overlap":"no-match",details);
    const term=eligible[0];
    const selected={...cite(get(term.id)),forum:a.jurisdiction,task:a.task,grade:a.grade,carrier:a.carrier,clause:term.clause,program:term.program,minutes:term.minutes,
      dateBasis:a.dateBasis,effective:a.verifiedDate,claim:a.claim,policy:a.policy,assignmentHash:get("assignment").span.sha256};
    const work={objective:get("objective").object,matter:a.matter,phase:"initial assessment",
      deliverables:["draft chronology","budget proposal"],task:a.task,requestedBy:"Admin",
      responsible:"associate",accountable:"supervising counsel",expertise:"defense chronology and evidence review",
      decision:"submit for human consideration only",authorization:"none",review:"counsel and finance pending",
      evidence:["objective","assignment","instructionRequest","opening","clearance",term.id],
      costBasis:"synthetic USD 200/hour comparison only",outcome:"unknown"};
    const findings=active.filter(f=>f.id!=="lead").map(f=>({...cite(f),actor:f.actor,speaker:f.speaker,
      kind:f.kind,stance:f.stance,object:f.object,occurrence:f.occurrence,origin:f.origin,support:f.support,
      qualifies:f.qualifies,objectsTo:f.objectsTo,scope:f.scope,reviewer:f.reviewer,recorded:f.recorded,
      effective:f.effective,until:f.until}));
    const leads=live.has("lead")?[{...cite(get("lead")),label:get("lead").object,use:"investigation only"}]:[];
    return {revision:assignmentRevision,state:"comparison",authorization:"none",selected,...details,
      asOf:q.asOf,knownBy:q.knownBy,roleResults,unresolved,work,findings,leads,
      applicabilityEndExclusive:term.until,expires:"end of this synthetic read",invalidateOn:"changed source, approval, access, assignment, tender, terms or snapshot"};
  } catch { return closed(); }
}

// All views, including cached re-entry, are rendered anew. Never trust a saved answer or an old policy.
function assignmentGate(input,authority,q,hash,allow) {
  const closed={revision:assignmentRevision,state:"hold",reason:"unavailable",selected:null,authorization:"none"};
  if (typeof allow!=="function") return closed;
  const used=new Set();
  const permitted=(source,context)=>{
    const ok=allow(source,context)===true;
    if (ok) used.add(source);
    return ok;
  };
  const result=assignmentOnce(input,authority,q,hash,permitted);
  try {
    if ([...used].some(id=>allow(id,q)!==true)) return closed;
  } catch {return closed;}
  return result;
}
function assignmentView(mode,input,pin,q,hash,allow) {
  const a=assignmentGate(input,pin,q,hash,allow);
  if (a.state!=="comparison") return a;
  switch (mode) {
    case "lookup": case "review": case "resume": case "cache": case "export": return a;
    case "summary": return {client:a.scope.client,instruction:a.selected,urgent:a.observations.urgent};
    case "neighbors": return a.roleResults;
    case "leads": return a.leads;
    case "suggestions": return a.leads.map(l=>l.label);
    case "counts": return {facts:a.findings.length,leads:a.leads.length};
    case "graph": return assignmentGraph(a);
    default: return null;
  }
}
function assignmentGraph(a) {
  if (a?.state!=="comparison") return null;
  const {findings,...header}=a;
  return {header,nodes:findings.map(f=>({id:f.id,record:f})),
    edges:findings.flatMap(f=>[...f.support.map(id=>[f.id,"supportsFrom",id]),
      ...["objectsTo","qualifies"].filter(k=>f[k]).map(k=>[f.id,k,f[k]])])};
}
function restoreAssignment(graph,input,pin,q,hash,allow) {
  const fresh=assignmentView("graph",input,pin,q,hash,allow);
  if (!fresh?.nodes || assignmentString(fresh)!==assignmentString(graph)) return null;
  return {...fresh.header,findings:fresh.nodes.map(n=>n.record)};
}
