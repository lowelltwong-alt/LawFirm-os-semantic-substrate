"use strict";
// Synthetic reference grammar. Authority comes from a separately reviewed source register.
const identityFields = ["firm", "client", "engagement", "proceeding", "target", "issue", "role"];
const outcomePairs = {granted:"denied", denied:"granted", sustained:"overruled", overruled:"sustained"};
const nonempty = value => typeof value === "string" && value.trim().length > 0;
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
      fact.state !== "reviewed" || fact.reviewer === fact.author ||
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
function prove(query, ledger, allow = () => false) {
  const unknown = {status:"unverified", evidence:[]};
  if (!query || !day(query.asOf) || !day(query.knownBy) || !nonempty(query.user) ||
      !Object.hasOwn(outcomePairs,query.outcome) || !["defendant","plaintiff","respondent","petitioner"].includes(query.role) ||
      !Array.isArray(ledger?.facts) || !Array.isArray(ledger?.sources) || !Array.isArray(ledger?.changes)) return unknown;
  const valid = ledger.facts.filter(f => admissible(query,f,ledger.sources,allow));
  if (new Set(valid.map(f=>f.id)).size !== valid.length) return unknown;
  const active = valid.filter(f => !ledger.changes.some(change =>
    change.relation === f.id && sameScope(change,f) && current(change,query) &&
    change.state === "reviewed" && ["withdrawn","superseded","vacated"].includes(change.action)));
  const roles = active.filter(f=>f.type === "representation");
  const rulings = active.filter(f=>f.type === "ruling");
  if (!roles.length || !rulings.some(f=>f.outcome === query.outcome)) return unknown;
  const relied = [...roles,...rulings].sort((a,b)=>a.id.localeCompare(b.id));
  for (const fact of relied) {
    const source = ledger.sources.find(s=>s.id === fact.source && s.version === fact.version);
    if (allow(source,query) !== true) return unknown;
  }
  if (rulings.some(f=>f.outcome !== query.outcome)) return {status:"conflict", evidence:[]};
  return {status:"supported", evidence:relied.map(f=>({
    relation:f.id, source:f.source, version:f.version, start:f.start, quote:f.quote
  }))};
}
