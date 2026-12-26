"use strict";
// Synthetic reference grammar. Authority comes from a separately reviewed source register.
const identityFields = ["firm", "client", "engagement", "proceeding", "target", "issue", "role"];
const outcomePairs = {granted:"denied", denied:"granted", sustained:"overruled", overruled:"sustained"};
const nonempty = value => typeof value === "string" && value.trim().length > 0;
function independentReview(row) {
  const valid = id => typeof id === "string" && /^[A-Za-z0-9_-]+$/.test(id);
  return valid(row.author) && valid(row.reviewer) && row.author.toLowerCase() !== row.reviewer.toLowerCase();
}
function day(value) {
  return typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value) &&
    Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0,10) === value;
}
function sameScope(left, right) {
  return identityFields.every(field => nonempty(left[field]) && left[field] === right[field]);
}
function exactClause(source, span) {
  return Number.isSafeInteger(span.start) && span.start >= 0 && nonempty(span.quote) &&
    source.text.slice(span.start, span.start + span.quote.length) === span.quote &&
    (span.start === 0 || source.text[span.start-1] === "\n") &&
    ["\n", undefined].includes(source.text[span.start + span.quote.length]);
}
// Only full, controlled clauses may become suggestions. A real document needs review.
function suggest(line) {
  const match = /^Court (granted|denied|sustained|overruled) ([\w-]+) on ([\w-]+) for ([\w-]+) in ([\w-]+)\.$/.exec(line);
  if (!match || match[0] !== line) return null;
  const [, outcome, target, issue, client, proceeding] = match;
  return {outcome, target, issue, client, proceeding, state:"candidate"};
}
function sourceLine(fact) {
  if (fact.type === "representation") {
    return fact.firm + " represents " + fact.client + " as " + fact.role + " in " +
      fact.proceeding + " under " + fact.engagement + ".";
  }
  return "Court " + fact.outcome + " " + fact.target + " on " + fact.issue +
    " for " + fact.client + " in " + fact.proceeding + ".";
}
function current(record, query) {
  return day(record.effective) && day(record.recorded) &&
    record.effective <= query.asOf && record.recorded <= query.knownBy;
}
function admissible(query, fact, sources, allow) {
  if (!fact || !sameScope(query, fact) || !current(fact, query) ||
      ![fact.id, fact.source, fact.version].every(nonempty) ||
      fact.state !== "reviewed" || !independentReview(fact) ||
      !nonempty(fact.reviewer) || !nonempty(fact.author)) return false;
  const matches = sources.filter(s => s.id === fact.source && s.version === fact.version);
  if (matches.length !== 1) return false;
  const s = matches[0];
  if (s.synthetic !== true || s.access !== "allowed" || !current(s,query) ||
      !sameScope(s,query) || !nonempty(s.text) || allow(s,query) !== true ||
      !exactClause(s,fact) || fact.quote !== sourceLine(fact)) return false;
  if (fact.type === "representation") return s.kind === "engagement" && s.speaker === fact.firm;
  if (fact.type !== "ruling" || s.kind !== "order" || s.speaker !== "court" ||
      s.authority !== "operative" || !Object.hasOwn(outcomePairs, fact.outcome)) return false;
  return suggest(fact.quote)?.outcome === fact.outcome;
}
function effectiveChange(change, fact, query, sources, allow) {
  const original = sources.find(s=>s.id === fact.source && s.version === fact.version);
  if (!original || change.effective < original.effective) return false;
  const role = fact.type === "representation";
  if (change.relation !== fact.id || !sameScope(change, fact) || !current(change,query) ||
      change.effective < fact.effective || change.state !== "reviewed" ||
      ![change.id,change.source,change.version,change.author,change.reviewer].every(nonempty) ||
      !independentReview(change) ||
      !(role ? ["withdrawn","superseded"] : ["vacated","superseded"]).includes(change.action)) return false;
  const matches = sources.filter(s=>s.id === change.source && s.version === change.version);
  const source = matches[0];
  const actor = role ? fact.firm : "Court";
  const sentence = actor + " " + change.action + " " + fact.id + " on " + fact.target +
    " for " + fact.client + " in " + fact.proceeding + ".";
  return matches.length === 1 && source.synthetic === true && source.kind === "change" &&
    source.authority === "operative" && source.speaker === (role ? fact.firm : "court") &&
    source.access === "allowed" && current(source,query) && sameScope(source,fact) &&
    source.effective === change.effective && nonempty(source.text) &&
    allow(source,query) === true && change.quote === sentence && exactClause(source,change);
}
function prove(query, ledger, allow = () => false) {
  const unknown = {status:"unverified", evidence:[]};
  if (!query || !day(query.asOf) || !day(query.knownBy) || !nonempty(query.user) ||
      !Object.hasOwn(outcomePairs,query.outcome) || !["defendant","plaintiff","respondent","petitioner"].includes(query.role) ||
      !Array.isArray(ledger?.facts) || !Array.isArray(ledger?.sources) || !Array.isArray(ledger?.changes)) return unknown;
  if ([...ledger.sources,...ledger.facts,...ledger.changes].some(row=>!row || typeof row !== "object")) return unknown;
  const valid = ledger.facts.filter(f => admissible(query,f,ledger.sources,allow));
  if (new Set(valid.map(f=>f.id)).size !== valid.length) return unknown;
  const applied = [];
  const active = valid.filter(f => {
    const changes = ledger.changes.filter(c=>effectiveChange(c,f,query,ledger.sources,allow));
    applied.push(...changes);
    return changes.length === 0;
  });
  if (new Set([...valid,...applied].map(row=>row.id)).size !== valid.length+applied.length) return unknown;
  const roles = active.filter(f=>f.type === "representation");
  const rulings = active.filter(f=>f.type === "ruling");
  if (!roles.length || !rulings.some(f=>f.outcome === query.outcome)) return unknown;
  const relied = [...roles,...rulings,...applied].sort((a,b)=>a.id.localeCompare(b.id));
  for (const fact of relied) {
    const source = ledger.sources.find(s=>s.id === fact.source && s.version === fact.version);
    if (allow(source,query) !== true) return unknown;
  }
  if (rulings.some(f=>f.outcome !== query.outcome)) return {status:"conflict", evidence:[]};
  const citation = f=>({
    relation:f.id, source:f.source, version:f.version, start:f.start, quote:f.quote,
    effective:f.effective, recorded:f.recorded, reviewer:f.reviewer,
    ...(applied.includes(f) ? {action:f.action,changedRelation:f.relation} : {type:f.type,outcome:f.outcome})
  });
  return {status:"supported", evidence:relied.filter(f=>!applied.includes(f)).map(citation),
    history:applied.map(citation)};
}
