"use strict";

// Albert 0.2.1 synthetic graph QA candidate. These fixtures confer no authority.
const token = value => typeof value === "string" && /^[A-Za-z0-9][A-Za-z0-9_.:-]*$/.test(value);
const day = value => typeof value === "string" && /^\d{4}-\d{2}-\d{2}$/.test(value)
  && Number.isFinite(Date.parse(value)) && new Date(value).toISOString().slice(0, 10) === value;
const byId = (a, b) => a.id < b.id ? -1 : a.id > b.id ? 1 : 0;
const unique = values => new Set(values).size === values.length;

function indexUnique(items) {
  const result = new Map();
  for (const item of items) {
    if (!token(item?.id) || result.has(item.id)) throw new Error("ambiguous or invalid identifier");
    result.set(item.id, item);
  }
  return result;
}

const compiled=new WeakSet();
function declareConstraints(declarations) {
  const constraints = indexUnique(declarations);
  for (const { from, to, pairs } of constraints.values()) {
    if (!token(from) || !token(to) || !Array.isArray(pairs) || pairs.length === 0
      || ![...pairs].every(pair => Array.isArray(pair) && pair.length === 2 && [...pair].every(token))
      || !unique(pairs.map(pair => pair[0])) || !unique(pairs.map(pair => pair[1]))) {
      throw new Error("invalid declared tuple");
    }
  }
  const entries = new Map([...constraints].map(([id, { from, to, pairs }]) => [
    id, Object.freeze({ id, from, to, pairs: Object.freeze(pairs.map(pair => Object.freeze([...pair]))) }),
  ]));
  const registry=Object.freeze({get:id=>entries.get(id)});
  compiled.add(registry);
  return registry;
}

function tupleMatches(constraints, id, from, to, direction) {
  if(!compiled.has(constraints)) return false;
  const constraint = constraints.get(id);
  if (!constraint || !from || !to || !["forward", "reverse"].includes(direction)) return false;
  const [left, right] = direction === "forward" ? [from, to] : [to, from];
  if (left.table !== constraint.from || right.table !== constraint.to || !left.values || !right.values) return false;
  return constraint.pairs.every(([leftKey, rightKey]) => {
    if (!Object.hasOwn(left.values, leftKey) || !Object.hasOwn(right.values, rightKey)) return false;
    const value = left.values[leftKey];
    return (token(value) || Number.isSafeInteger(value)) && value === right.values[rightKey];
  });
}

const supportOrder = new Map([["inferred", 0], ["corroborated", 1], ["declared", 2]]);
const interval = (entry, date) => day(entry?.start) && entry.start <= date
  && (entry.end === undefined || (day(entry.end) && date < entry.end));

function scopedRoute({ nodes, edges, grants, constraints, start, end, scope, date, access }) {
  if (access !== "allow" || !token(scope) || !day(date)) return null;
  const nodeIndex = indexUnique(nodes);
  const edgeIndex = indexUnique(edges);
  const inScope = id => nodeIndex.get(id)?.scope === scope;
  if (!inScope(start) || !inScope(end)) return null;
  // The caller supplies independently governed decisions. Every traversed edge needs one current allow.
  const eligible = [...edgeIndex.values()].filter(edge => {
    const history = grants.filter(grant => grant.edge === edge.id && grant.scope === scope);
    if(history.some(g=>!day(g.start)||(g.end!==undefined&&(!day(g.end)||g.end<=g.start)))) return false;
    const decisions = history.filter(g=>interval(g,date));
    if (decisions.length !== 1 || decisions[0].decision !== "allow" || !interval(decisions[0], date)
      || edge.scope !== scope || !interval(edge, date) || !supportOrder.has(edge.support)
      || !inScope(edge.from) || !inScope(edge.to)) return false;
    return edge.support === "declared"
      ? tupleMatches(constraints, edge.constraint, nodeIndex.get(edge.from), nodeIndex.get(edge.to), "forward")
      : edge.constraint === undefined;
  }).sort(byId);
  const adjacent = new Map(nodes.map(node => [node.id, []]));
  for (const edge of eligible) {
    const allowed=grants.find(g=>g.edge===edge.id&&g.scope===scope&&interval(g,date)).direction;
    if (["both","forward"].includes(allowed)) adjacent.get(edge.from).push([edge.to,edge,"forward"]);
    if (["both","reverse"].includes(allowed)) adjacent.get(edge.to).push([edge.from,edge,"reverse"]);
  }
  const visited = new Set([start]);
  let level = new Map([[start, { hops: [], support: [0, 0] }]]);
  while (level.size > 0 && !level.has(end)) {
    const next = new Map();
    for (const [node, route] of level) {
      for (const [target, edge, direction] of adjacent.get(node)) {
        if (visited.has(target)) continue;
        // At equal distance, minimize inferred hops, then minimize corroborated hops.
        const support = [
          route.support[0] + Number(edge.support === "inferred"),
          route.support[1] + Number(edge.support === "corroborated"),
        ];
        const prior = next.get(target);
        if (!prior || support[0] < prior.support[0]
          || (support[0] === prior.support[0] && support[1] < prior.support[1])) {
          const hop = { id: edge.id, direction, support: edge.support };
          if (edge.constraint) hop.constraint = edge.constraint;
          next.set(target, { hops: [...route.hops, hop], support });
        }
      }
    }
    for (const id of next.keys()) visited.add(id);
    level = next;
  }
  return level.has(end) ? { hops: level.get(end).hops, legalProof: false } : null;
}

function validAnchor(anchor) {
  return token(anchor?.source) && token(anchor.revision) && token(anchor.speaker)
    && day(anchor.effective) && day(anchor.recorded)
    && Number.isSafeInteger(anchor.start) && Number.isSafeInteger(anchor.end)
    && anchor.start >= 0 && anchor.end > anchor.start;
}

const anchorFields = ["source", "revision", "speaker", "effective", "recorded", "start", "end"];
const projectedAnchor = anchor => Object.fromEntries(anchorFields.map(field => [field, anchor[field]]));
const sameAnchor = (left, right) => anchorFields.every(field => left[field] === right[field]);
const visible = (entry, asOf, knownOn) => day(entry?.effective) && day(entry.recorded)
  && entry.effective <= asOf && entry.recorded <= knownOn;

function bindingSnapshot({ bindings, fragments, corrections, scope, asOf, knownOn, access }) {
  if (access !== "allow" || !token(scope) || !day(asOf) || !day(knownOn)) return [];
  const reviewed = indexUnique(bindings);
  const sources = indexUnique(fragments);
  indexUnique(corrections);
  const result = [];
  for (const binding of [...reviewed.values()].sort(byId)) {
    const { id, fragmentId, anchor } = binding;
    if (binding.scope !== scope || binding.review !== "approved" || !token(fragmentId)
      || !validAnchor(anchor) || !visible(anchor, asOf, knownOn) || !visible(binding, asOf, knownOn)) continue;
    const fragment = sources.get(fragmentId);
    const applicable = corrections.filter(change => change.bindingId === id && change.scope === scope
      && (visible(change, asOf, knownOn) || !day(change.effective) || !day(change.recorded)));
    const base = { id, fragmentId };
    if (applicable.length > 0) {
      const [change] = applicable;
      const source = sources.get(change.fragmentId);
      // Corrections withdraw a specific reviewed binding. A replacement needs its own review.
      const valid = applicable.length === 1 && change.review === "approved" && change.action === "withdraw"
        && visible(change, asOf, knownOn) && change.effective >= binding.effective
        && change.recorded >= binding.recorded && change.fragmentId !== fragmentId
        && validAnchor(change.anchor) && source?.scope === scope && validAnchor(source.anchor)
        && sameAnchor(change.anchor, source.anchor) && source.anchor.effective <= change.effective
        && source.anchor.recorded <= change.recorded;
      result.push(valid
        ? { ...base, state: "withdrawn", correctionId: change.id, correctionAnchor: projectedAnchor(change.anchor) }
        : { ...base, state: "correction_unverified" });
    } else if (anchor.recorded>binding.recorded || anchor.effective>binding.effective || fragment?.scope !== scope || !validAnchor(fragment.anchor) || !sameAnchor(anchor, fragment.anchor)) {
      result.push({ ...base, state: "stale" });
    } else {
      result.push({ ...base, state: "current", anchor: projectedAnchor(anchor) });
    }
  }
  return result;
}

function project(snapshot,views,allow) {
  const records=indexUnique(snapshot);
  return views.filter(v=>Array.isArray(v.requires)&&v.requires.length>0&&[...v.requires].every(id=>
    records.get(id)?.state==="current" && allow(id)===true)).map(v=>v.id);
}

function graphTests() {
  let count = 0;
  const examples = [];
  function check(label, actual, expected) {
    if (JSON.stringify(actual) !== JSON.stringify(expected)) {
      throw new Error(label + ": expected " + JSON.stringify(expected) + ", received " + JSON.stringify(actual));
    }
    count += 1;
  }
  function rejects(label, operation) {
    let rejected = false;
    try {
      operation();
    } catch (error) {
      rejected = error instanceof Error;
    }
    check(label, rejected, true);
  }

  const fixtureKinds = ["carrier-program", "matter-party", "layer-policy", "payer-coverage",
    "policy-version", "invoice-line", "client-engagement", "vendor-agreement", "program-jurisdiction"];
  for (const kind of fixtureKinds) {
    const scope = kind;
    const old = "2026-01-01";
    const boundary = "2026-02-01";
    const date = "2026-02-05";
    const known = "2026-02-07";
    const declarations = [
      { id: "triple", from: "left", to: "right", pairs: [["group", "family"], ["code", "member"], ["rev", "version"]] },
      { id: "shared", from: "left", to: "right", pairs: [["group", "family"], ["alt", "alternate"]] },
      { id: "single", from: "left", to: "right", pairs: [["group", "family"]] },
    ];
    const constraints = declareConstraints(declarations);
    const a = { id: "a", scope, table: "left", values: { group: kind, code: "c", rev: 0, alt: "x" } };
    const b = { id: "b", scope, table: "right", values: { family: kind, member: "c", version: 0, alternate: "y" } };
    const c = { ...a, id: "c" };
    const d = { ...b, id: "d" };
    const mismatch = { ...b, values: { ...b.values, version: 1 } };
    const omitted = { ...b, values: { family: kind, member: "c" } };
    const nullKey = { ...b, values: { ...b.values, version: null } };
    const inherited = { ...b, values: Object.create(b.values) };
    const edge = (id, from, to, support, constraint) => ({ id, from, to, scope, start: old, support, constraint });
    const edges = [
      edge("aa", "a", "c", "inferred"),
      edge("ab", "c", "d", "inferred"),
      edge("zx", "a", "b", "declared", "triple"),
      edge("zy", "b", "d", "corroborated"),
    ];
    const grant = item => ({ edge: item.id, scope, start: old, decision: "allow", direction:"both" });
    const run = { nodes: [a, b, c, d], edges, grants: edges.map(grant), start: "a", end: "d",
      scope, date, access: "allow", constraints };
    const via = (patch = {}) => scopedRoute({ ...run, ...patch });
    const hops = route => route?.hops.map(hop => hop.id) ?? null;

    rejects("missing pair",()=>declareConstraints([{...declarations[0],pairs:[["code","member"],,]}]));
    rejects("immutable registry",()=>constraints.set("triple",{pairs:[]}));
    check("foreign registry",tupleMatches(new Map([["triple",{pairs:[]}]]),"triple",a,b,"forward"),false);
    check("declared ordered pairs", constraints.get("triple").pairs, declarations[0].pairs);
    check("shared constraint preserves separate pairs", constraints.get("shared").pairs, declarations[1].pairs);
    check("singleton works independently", tupleMatches(constraints, "single", a, mismatch, "forward"), true);
    check("full match forward", tupleMatches(constraints, "triple", a, b, "forward"), true);
    check("full match reverse", tupleMatches(constraints, "triple", b, a, "reverse"), true);
    check("shared pair with correct alternate", tupleMatches(constraints, "shared", a,
      { ...b, values: { ...b.values, alternate: "x" } }, "forward"), true);
    check("reject shared pair with wrong alternate", tupleMatches(constraints, "shared", a, b, "forward"), false);
    check("reject mismatched third pair", tupleMatches(constraints, "triple", a, mismatch, "forward"), false);
    check("reject mismatched third pair reverse", tupleMatches(constraints, "triple", mismatch, a, "reverse"), false);
    check("reject missing third pair", tupleMatches(constraints, "triple", a, omitted, "forward"), false);
    check("reject null pair", tupleMatches(constraints, "triple", a, nullKey, "forward"), false);
    check("reject inherited pairs", tupleMatches(constraints, "triple", a, inherited, "forward"), false);
    check("reject unknown identity", tupleMatches(constraints, "other", a, b, "forward"), false);
    rejects("reject duplicate constraint identity", () => declareConstraints([declarations[0], declarations[0]]));
    rejects("reject duplicate tuple column", () => declareConstraints([{ ...declarations[0], pairs: [["group", "family"], ["group", "member"]] }]));
    check("equal length prefers supported route", hops(via()), ["zx", "zy"]);
    check("reverse keeps full tuple and direction", via({ start: "d", end: "a" }).hops,
      [{ id: "zy", direction: "reverse", support: "corroborated" },
        { id: "zx", direction: "reverse", support: "declared", constraint: "triple" }]);
    check("input order leaves selection unchanged", hops(via({ edges: [...edges].reverse() })), ["zx", "zy"]);
    check("wrong tuple removes even a declared hop", hops(via({ nodes: [a, mismatch, c, d] })), ["aa", "ab"]);
    check("unknown caller access", via({ access: "unknown" }), null);
    check("cross-scope intermediate excluded", hops(via({ nodes: [a, { ...b, scope: "other" }, c, d] })), ["aa", "ab"]);
    check("edge with missing decision excluded", hops(via({ grants: run.grants.filter(item => item.edge !== "zx") })), ["aa", "ab"]);
    check("edge with wrong-scope decision excluded",
      hops(via({ grants: run.grants.map(item => item.edge === "zx" ? { ...item, scope: "other" } : item) })), ["aa", "ab"]);
    check("edge with competing decision excluded",
      hops(via({ grants: [...run.grants, { ...grant(edges[2]), decision: "deny" }] })), ["aa", "ab"]);
    check("edge with expired decision excluded",
      hops(via({ grants: run.grants.map(item => item.edge === "zx" ? { ...item, end: date } : item) })), ["aa", "ab"]);
    check("future denial",hops(via({grants:[...run.grants,{...grant(edges[2]),start:known,decision:"deny"}]})),["zx","zy"]);
    check("only forward",via({start:"d",end:"a",grants:run.grants.map(g=>({...g,direction:"forward"}))}),null);
    check("invalid grant interval",hops(via({grants:[...run.grants,{...grant(edges[2]),start:"invalid"}]})),["aa","ab"]);
    const direct = edge("direct", "a", "d", "inferred");
    const shortest = via({ edges: [...edges, direct], grants: [...run.grants, grant(direct)] });
    check("distance takes precedence", hops(shortest), ["direct"]);
    check("inferred route never proves legal claim", shortest.legalProof, false);
    check("supported route carries structural evidence only", via().legalProof, false);

    const anchor = (speaker, start, end, effective = old, recorded = old) => ({
      source: "source-doc", revision: "edition-1", speaker, start, end, effective, recorded,
    });
    const counsel = anchor("counsel", 0, 19);
    const court = anchor("court", 20, 37);
    const correctionAnchor = { ...anchor("reviewer", 39, 59, boundary, date), source: "correction-doc" };
    const fragments = [
      { id: "statement", scope, anchor: counsel },
      { id: "holding", scope, anchor: court },
      { id: "correction", scope, anchor: correctionAnchor },
    ];
    const binding = (id, fragmentId, evidence) => ({
      id, fragmentId, scope, anchor: evidence, review: "approved", effective: old, recorded: old,
    });
    const first = binding("one", "statement", counsel);
    const second = binding("two", "holding", court);
    const correction = {
      id: "correct-one", bindingId: first.id, scope, fragmentId: "correction", anchor: correctionAnchor,
      action: "withdraw", review: "approved", effective: boundary, recorded: date,
    };
    const read = (patch = {}) => bindingSnapshot({
      bindings: [first, second], fragments, corrections: [], scope, asOf: date, knownOn: known, access: "allow", ...patch,
    });
    const states = rows => rows.map(row => row.state);
    check("each fragment keeps its speaker", read().map(row => row.anchor.speaker), ["counsel", "court"]);
    check("each fragment keeps its selector", read().map(row => [row.anchor.start, row.anchor.end]), [[0, 19], [20, 37]]);
    check("speaker substitution stales exact binding", states(read({ bindings: [{ ...first, anchor: court }, second] })), ["stale", "current"]);
    check("revision change stales exact binding", states(read({ fragments: [
      { ...fragments[0], anchor: { ...counsel, revision: "edition-2" } }, ...fragments.slice(1),
    ] })), ["stale", "current"]);
    check("equal-span correction cannot substitute speaker",
      states(read({ corrections: [{ ...correction, anchor: { ...correctionAnchor, speaker: "court" } }] })),
      ["correction_unverified", "current"]);
    check("reviewed withdrawal leaves sibling current", states(read({ corrections: [correction] })), ["withdrawn", "current"]);
    check("withdrawal cites its own dated fragment", read({ corrections: [correction] })[0].correctionAnchor, projectedAnchor(correctionAnchor));
    check("future effective correction leaves history", states(read({ asOf: old, corrections: [correction] })), ["current", "current"]);
    check("correction unknown by cutoff leaves history", states(read({ knownOn: boundary, corrections: [correction] })), ["current", "current"]);
    check("unreviewed withdrawal holds only the affected binding",
      states(read({ corrections: [{ ...correction, review: "pending" }] })), ["correction_unverified", "current"]);
    check("ambiguous withdrawal holds only the affected binding",
      states(read({ corrections: [correction, { ...correction, id: "competing" }] })), ["correction_unverified", "current"]);
    check("unknown access suppresses fragment results", read({ access: "unknown" }), []);
    const future={...counsel,recorded:boundary};
    check("no pre-evidence review",states(read({bindings:[{...first,anchor:future},second],
      fragments:[{...fragments[0],anchor:future},...fragments.slice(1)]})),["stale","current"]);
    const views=[{id:"description",requires:["one"]},{id:"independent",requires:["two"]},
      {id:"joined",requires:["one","two"]}];
    check("withdrawal reaches related views",project(read({corrections:[correction]}),views,()=>true),["independent"]);
    check("revocation reaches related views",project(read(),views,id=>id!=="one"),["independent"]);
    check("historical with current access",project(read({knownOn:boundary,corrections:[correction]}),views,()=>true),
      ["description","independent","joined"]);
    if (examples.length === 0) {
      examples.push({ supportedRoute: via(), historical: read({ asOf: old, corrections: [correction] }),
        current: read({ corrections: [correction] }) });
    }
  }
  return { count, examples };
}

module.exports = { project, graphTests, declareConstraints, tupleMatches, scopedRoute, bindingSnapshot };
