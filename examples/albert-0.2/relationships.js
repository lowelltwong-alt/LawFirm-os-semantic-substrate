"use strict";
// Public synthetic reference. A relationship is a claim tied to one engagement and issue.
// Every field in an edge is part of its identity. Names are display values only.
const insuranceScope = ["tenant","firm","matter","engagement","proceeding","jurisdiction",
  "policy","claim","issue","purpose","item"];
const insuranceKey = [...insuranceScope,"from","predicate","to"];
const insuranceTerms = {
  fundedLot: ["party","lot","receipt"],
  ownsBalance: ["party","lot","agreement"],
  refundRecipient: ["party","lot","refundReview"],
  heldFor: ["lot","party","ledger"],
  approvedTransfer: ["person","lot","approval"],
  disputedBalance: ["party","lot","objection"],
  processesFor: ["organization","firm","processorAgreement"],
  clientOriginator: ["person","party","creditPlan"],
  matterOriginator: ["person","party","creditPlan"],
  relationshipPartner: ["person","party","staffing"],
  supervises: ["person","person","staffing"],
  billingLawyer: ["person","party","staffing"],
  responsibleLawyer: ["person","party","staffing"],
  timekeeperFor: ["person","party","timeRecord"],
  researchFor: ["person","party","workRecord"],
  carrierPanelMember: ["firm","organization","panel"],
  policyBrokerFor: ["organization","party","brokerRecord"],
  owesDeductible: ["party","organization","policy"],
  retentionSatisfied: ["party","policy","funding"],
  layerExhausted: ["party","policy","determination"],
  defenseErodesLimit: ["party","policy","policy"],
  subrogationAgainst: ["party","party","recovery"],
  conflictClearedFor: ["firm","party","conflictReview"],
  ethicalWallFor: ["firm","party","accessReview"],
  jointDefenseMember: ["party","party","agreement"],
  assignedCounsel: ["person","firm","assignment"],
  representsOrganization: ["person","organization","engagement"],
  officerOf: ["person","organization","corporateRecord"],
  affiliatedWith: ["organization","organization","corporateRecord"],
  claimantAgainst: ["party","party","pleading"],
  seeksAdditionalStatus: ["party","policy","tender"],
  defendsUnderReservation: ["organization","party","response"],
  dutyToCooperate: ["party","organization","determination"],
  settlementDemand: ["party","party","demand"],
  exposureAboveLimits: ["party","policy","assessment"],
  positionAdverse: ["party","party","assessment"],
  jointDefenseReview: ["firm","party","conflictReview"],
  mayInstruct: ["party","firm","authority"],
  disputedCoverageIssue: ["organization","party","reservation"],
  controlsReservedIssue: ["firm","party","assessment"],
  insuredPreference: ["party","firm","instructions"],
  settlementOffered: ["party","party","offer"],
  issuedBy: ["policy","organization","policy"],
  policyholder: ["party","policy","policy"],
  namedInsured: ["party","policy","policy"],
  additionalInsured: ["party","policy","endorsement"],
  insuredForClaim: ["party","policy","coverageDecision"],
  requestedDefense: ["party","organization","tender"],
  acceptedDefense: ["organization","party","response"],
  reservedRights: ["organization","party","reservation"],
  deniedCoverage: ["organization","party","coverageDecision"],
  dutyToDefend: ["organization","party","determination"],
  dutyToIndemnify: ["organization","party","determination"],
  primaryTo: ["policy","policy","priority"],
  excessOf: ["policy","policy","priority"],
  reimburses: ["party","party","funding"],
  fundsDefense: ["party","party","funding"],
  paidInvoice: ["party","firm","invoice"],
  appoints: ["party","firm","appointment"],
  retains: ["party","firm","engagement"],
  represents: ["firm","party","engagement"],
  formerClient: ["firm","party","history"],
  counselFor: ["person","party","engagement"],
  independentCounsel: ["firm","party","engagement"],
  coverageCounsel: ["firm","party","engagement"],
  personalCounsel: ["firm","party","engagement"],
  employedBy: ["person","organization","employment"],
  actsFor: ["party","party","delegation"],
  adjustsFor: ["person","organization","delegation"],
  administersFor: ["organization","organization","delegation"],
  indemnifiesByContract: ["party","party","contract"],
  adverseTo: ["party","party","pleading"],
  directsDefense: ["party","firm","authority"],
  mayNegotiate: ["party","party","authority"],
  maySettle: ["party","party","authority"],
  mustConsent: ["party","party","authority"],
  consentGiven: ["party","party","consent"],
  mustReportTo: ["firm","party","reporting"],
  mayReceive: ["party","firm","releaseReview"],
  privilegeReview: ["firm","party","privilegeReview"],
  conflictsWith: ["party","party","conflictReview"],
  independentReviewRequired: ["party","party","conflictReview"],
  informedConsent: ["party","firm","consent"],
  waiver: ["party","firm","waiver"]
};
function tripId(value) {
  return typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9_-]*$/.test(value);
}
function tripMatch(a,b) {
  return insuranceKey.every(k=>a[k]===b[k]);
}
function tripShape(q, parties) {
  if (!q || !insuranceKey.every(k=>tripId(q[k])) || !Object.hasOwn(insuranceTerms,q.predicate) ||
      q.from === q.to || !Array.isArray(parties)) return false;
  const matches = (id,kind)=>{
    const found = parties.filter(p=>p && p.tenant===q.tenant && p.id===id);
    return found.length===1 && (kind==="party" ? ["person","organization","firm"].includes(found[0].kind)
      : found[0].kind===kind);
  };
  const [left,right] = insuranceTerms[q.predicate];
  return (left!=="lot" || q.item===q.from) && (right!=="lot" || q.item===q.to) &&
    matches(q.firm,"firm") && matches(q.policy,"policy") && matches(q.from,left) && matches(q.to,right) &&
    (left!=="firm" || q.from===q.firm) && (right!=="firm" || q.to===q.firm) &&
    (left!=="policy" || q.from===q.policy) && (right!=="policy" || left==="policy" || q.to===q.policy);
}
// A signed-off fixture assertion uses a controlled source line, never arbitrary prose.
function tripLine(row) {
  return [row.id, ...insuranceKey.map(k=>row[k]),row.state,row.effective,row.recorded,
    row.until ?? "-",row.replaces ?? "-",row.limit ?? "-",row.currency ?? "-",row.version].join(" | ");
}
function tripEvidence(query,book,allow) {
  const unknown = {status:"unknown",evidence:[]};
  if (!tripId(query?.user) || !day(query.asOf) || !day(query.knownBy) ||
      !tripShape(query,book?.parties) || !Array.isArray(book.rows) || !Array.isArray(book.sources) ||
      typeof allow!=="function") return unknown;
  const candidates = book.rows.filter(r=>r && tripMatch(query,r) && r.review==="reviewed");
  const seen = new Map();
  for (const row of candidates) {
    if (!day(row.recorded) || !day(row.effective)) return unknown;
    if (!current(row,query)) continue;
    if (![row.id,row.source,row.version,row.author,row.reviewer].every(tripId) ||
        !independentReview(row) || !["yes","no","disputed","ended"].includes(row.state) ||
        (row.until!=null && (!day(row.until) || row.until<=row.effective)) ||
        (row.state==="ended" && !tripId(row.replaces)) ||
        (row.replaces!=null && !tripId(row.replaces))) return unknown;
    const money = row.limit!=null || row.currency!=null;
    if (money && (row.predicate!=="maySettle" || !Number.isSafeInteger(row.limit) || typeof row.currency!=="string" ||
        row.limit<0 || !/^[A-Z]{3}$/.test(row.currency))) return unknown;
    const found = book.sources.filter(s=>s && s.tenant===row.tenant && s.id===row.source && s.version===row.version);
    if (found.length!==1 || seen.has(row.id) ||
        book.rows.some(other=>other && other!==row && other.tenant===row.tenant && other.id===row.id &&
          other.review==="reviewed" && current(other,query))) return unknown;
    const source = found[0];
    if (source.synthetic!==true || source.kind!==insuranceTerms[row.predicate][2] ||
        source.access!=="allowed" || source.text!==tripLine(row) ||
        source.author!==row.author || source.reviewer!==row.reviewer ||
        allow(source,query)!==true) return unknown;
    seen.set(row.id,{row,source});
  }
  const removed = new Set();
  for (const {row} of seen.values()) {
    if (row.replaces==null) continue;
    const old = seen.get(row.replaces)?.row;
    if (!old || old.effective>row.effective || old.recorded>=row.recorded ||
        removed.has(old.id)) return unknown;
    removed.add(old.id);
  }
  const live = [...seen.values()].filter(({row})=>!removed.has(row.id) &&
    (row.until==null || query.asOf<row.until) && row.state!=="ended");
  if (!live.length) return unknown;
  for (const {source} of seen.values()) if (allow(source,query)!==true) return unknown;
  const values = new Set(live.map(({row})=>JSON.stringify([row.state,row.limit,row.currency])));
  if (values.size!==1 || live[0].row.state==="disputed") return {status:"conflict",evidence:[]};
  const status = live[0].row.state==="yes" ? "supported" : "negated";
  const evidence = live.map(({row,source})=>({
    id:row.id,source:source.id,version:source.version,quote:source.text,effective:row.effective,
    recorded:row.recorded,until:row.until??null,reviewer:row.reviewer,replaces:row.replaces??null,
    limit:row.limit??null,currency:row.currency??null
  })).sort((a,b)=>a.id.localeCompare(b.id));
  return {status,evidence};
}
// Every returned relation has an independent evidentiary basis. This never authorizes a transaction.
function tripGraph(requests,book,allow) {
  if (!Array.isArray(requests) || !requests.length || !requests[0]) return {"@graph":[]};
  const boundary = ["tenant","user","purpose","asOf","knownBy"];
  if (!requests.every(q=>q && boundary.every(k=>q[k]===requests[0][k]))) return {"@graph":[]};
  const nodes = new Map();
  const rendered = [];
  const iri = (...parts)=>"urn:albert:insurance:"+parts.map(encodeURIComponent).join(":");
  const ns="urn:albert:insurance:field:";
  for (const q of requests) {
    const answer=tripEvidence(q,book,allow);
    if (!["supported","negated"].includes(answer.status)) continue;
    rendered.push({q,answer});
    for (const proof of answer.evidence) {
      const id=iri(q.tenant,"relation",proof.id,q.asOf,q.knownBy);
      const node={"@id":id,"@type":[iri("RelationshipAssertion")]};
      for (const field of insuranceKey) {
        const global=["from","to","firm","policy"].includes(field);
        const scope=global ? [q.tenant,"entity"] : field==="predicate" ? ["property"] :
          [q.tenant,q.matter,q.engagement,q.proceeding,q.claim,field];
        node[ns+field]=[{"@id":iri(...scope,q[field])}];
      }
      node["http://www.w3.org/ns/prov#wasDerivedFrom"]=[{"@id":iri(q.tenant,"source",proof.source,proof.version)}];
      for (const [key,value] of Object.entries({...proof,status:answer.status,asOf:q.asOf,knownBy:q.knownBy})) {
        if (value!=null) node[ns+key]=[{"@value":value}];
      }
      if (nodes.has(id) && JSON.stringify(nodes.get(id))!==JSON.stringify(node)) return {"@graph":[]};
      nodes.set(id,node);
    }
  }
  if (rendered.some(({q,answer})=>JSON.stringify(tripEvidence(q,book,allow))!==JSON.stringify(answer))) {
    return {"@graph":[]};
  }
  return {"@graph":[...nodes.values()]};
}
