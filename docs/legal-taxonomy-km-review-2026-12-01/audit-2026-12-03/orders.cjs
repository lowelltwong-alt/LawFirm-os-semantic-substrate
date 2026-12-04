"use strict";

// Offline example. The caller supplies the bundled, manually coded public orders.
// Each fact describes one ruling. Its fields and cited passage travel together.
const FIELDS = ["issue", "action", "outcome"];

function hasText(value) {
  return typeof value === "string" && value.trim().length > 0;
}

function isoDay(day) {
  if (typeof day !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(day)) return false;
  const instant = new Date(day + "T00:00:00Z");
  return Number.isFinite(instant.getTime()) && instant.toISOString().slice(0, 10) === day;
}

function checkQuery(query) {
  if (!query || !FIELDS.every(field => hasText(query[field]))) return false;
  if (query.caseId !== undefined && !hasText(query.caseId)) return false;
  if (query.asOf !== undefined && !isoDay(query.asOf)) return false;
  return Object.keys(query).every(key => [...FIELDS, "caseId", "asOf"].includes(key));
}

function eligible(documents, query) {
  return documents.filter(doc => (!query.caseId || doc.caseId === query.caseId) &&
    isoDay(doc.date) && (!query.asOf || doc.date <= query.asOf));
}

function cited(doc, fact) {
  return /^https:\/\/[^\s#]+$/.test(doc.url) && Number.isInteger(fact.page) &&
    fact.page > 0 && hasText(fact.excerpt);
}

function searchOrders(documents, query) {
  if (!checkQuery(query)) return {status: "incomplete_query", matches: []};
  const matches = [];
  let missingEvidence = false;
  for (const doc of eligible(documents, query)) {
    for (const fact of doc.facts) {
      if (!FIELDS.every(field => fact[field] === query[field])) continue;
      if (!cited(doc, fact)) {
        missingEvidence = true;
        continue;
      }
      matches.push({id: doc.id, caseId: doc.caseId, date: doc.date,
        issue: fact.issue, action: fact.action, outcome: fact.outcome,
        page: fact.page, excerpt: fact.excerpt, url: doc.url + "#page=" + fact.page});
    }
  }
  let status = missingEvidence ? "insufficient_evidence" : "no_supported_match_in_collection";
  if (matches.length) status = "supported";
  return {status, matches};
}

// Facet baseline: all values occur in the document, possibly in different rulings.
function documentFilter(documents, query) {
  if (!checkQuery(query)) return [];
  return eligible(documents, query).filter(doc =>
    FIELDS.every(field => doc.facts.some(fact => fact[field] === query[field]))
  ).map(doc => doc.id);
}

// Grade the submitted proposition, including locator, independently of retrieval rank.
function supportsClaim(documents, claim) {
  if (!claim || !hasText(claim.id) || !hasText(claim.caseId)) return false;
  const {issue, action, outcome, caseId} = claim;
  const result = searchOrders(documents, {issue, action, outcome, caseId});
  return result.matches.some(match => ["id", "date", "page", "url", "excerpt"]
    .every(key => claim[key] === match[key]));
}

// In a named case, a different ruling on the same issue and action can explain an
// empty positive set. A collection-wide miss alone cannot establish a negative.
function explainCaseMiss(documents, query) {
  const result = searchOrders(documents, query);
  if (result.status !== "no_supported_match_in_collection" || !query.caseId) return [];
  const alternatives = [];
  for (const doc of eligible(documents, query)) {
    for (const fact of doc.facts) {
      if (fact.issue === query.issue && fact.action === query.action && cited(doc, fact)) {
        alternatives.push({id: doc.id, date: doc.date, outcome: fact.outcome,
          url: doc.url + "#page=" + fact.page, excerpt: fact.excerpt});
      }
    }
  }
  return alternatives;
}

module.exports = {searchOrders, documentFilter, supportsClaim, explainCaseMiss};
