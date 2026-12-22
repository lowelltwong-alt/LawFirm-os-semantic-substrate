function independentChecks(prove, suggest) {
  const query = {
    firm: "Firm-A", client: "Client-1", engagement: "E-1", proceeding: "P-1",
    target: "Motion-1", issue: "Issue-1", role: "defendant", outcome: "granted",
    asOf: "2026-12-01", knownBy: "2026-12-01", user: "Reader-1"
  };
  const scope = {
    firm: query.firm, client: query.client, engagement: query.engagement,
    proceeding: query.proceeding, target: query.target, issue: query.issue, role: query.role
  };
  const dates = {effective: "2026-11-28", recorded: "2026-11-29"};
  function entry(id, type, scopeOverrides = {}, outcome = "granted") {
    const identity = {...scope, ...scopeOverrides};
    const quote = type === "representation"
      ? identity.firm + " represents " + identity.client + " as " + identity.role +
        " in " + identity.proceeding + " under " + identity.engagement + "."
      : "Court " + outcome + " " + identity.target + " on " + identity.issue +
        " for " + identity.client + " in " + identity.proceeding + ".";
    const prefix = "Synthetic fixture\n";
    return {
      fact: {
        ...identity, ...dates, id, type, outcome, source: "source-" + id,
        version: "R1", state: "reviewed", author: "Author-1", reviewer: "Reviewer-1",
        quote, start: prefix.length
      },
      source: {
        ...identity, ...dates, id: "source-" + id, version: "R1",
        kind: type === "representation" ? "engagement" : "order",
        speaker: type === "representation" ? identity.firm : "court",
        authority: "operative", access: "allowed", synthetic: true,
        text: prefix + quote + "\nFixture end"
      }
    };
  }
  const role = () => entry("representation", "representation");
  const ruling = () => entry("ruling", "ruling");
  const contrary = (overrides = {}) => entry("contrary", "ruling", overrides, "denied");
  function change(relation, overrides = {}) {
    const fact = {
      ...scope, id: "change-" + relation, relation, action: "withdrawn", state: "reviewed",
      effective: "2026-12-01", recorded: "2026-12-01", source: "source-change-" + relation,
      version: "R1", author: "Author-1", reviewer: "Reviewer-1", start: 0, ...overrides
    };
    const courtAction = fact.action === "vacated";
    fact.quote = (courtAction ? "Court" : fact.firm) + " " + fact.action + " " + fact.relation +
      " on " + fact.target + " for " + fact.client + " in " + fact.proceeding + ".";
    const source = {
      firm: fact.firm, client: fact.client, engagement: fact.engagement, proceeding: fact.proceeding,
      target: fact.target, issue: fact.issue, role: fact.role, id: fact.source, version: fact.version,
      effective: fact.effective, recorded: fact.recorded, kind: "change", authority: "operative",
      speaker: courtAction ? "court" : fact.firm, access: "allowed", synthetic: true, text: fact.quote
    };
    return {fact, source};
  }
  function ledger(entries, changes = []) {
    return {
      facts: entries.map(e => e.fact),
      sources: [...entries.map(e => e.source), ...changes.map(e => e.source).filter(Boolean)],
      changes: changes.map(e => e.fact)
    };
  }
  const cases = [];
  function check(name, expected, input, options = {}) {
    try {
      const result = prove({...query, ...options.query}, input,
        options.allow || ((source, request) => source.access === "allowed" && request.user === "Reader-1"));
      const correctEvidence = result.status === "supported"
        ? JSON.stringify(result.evidence.map(item => item.relation)) ===
          JSON.stringify(options.relations || ["representation", "ruling"])
        : result.evidence.length === 0;
      cases.push({name, expected, actual: result.status, pass: result.status === expected && correctEvidence,
        ...(options.probe ? {probe: true} : {})});
    } catch (error) {
      cases.push({name, expected, actual: error.name + ": " + error.message, pass: false,
        ...(options.probe ? {probe: true} : {})});
    }
  }

  check("aligned representation and operative ruling", "supported", ledger([role(), ruling()]));
  check("ruling alone", "unverified", ledger([ruling()]));
  check("representation alone", "unverified", ledger([role()]));
  check("source identity: different ID has the precise line", "unverified", (() => {
    const input = ledger([role(), ruling()]);
    const cited = input.sources[1];
    input.sources.push({...cited, id: "uncited-source"});
    cited.text = "Only a different source describes the ruling.";
    return input;
  })());
  check("source identity: different revision has the precise line", "unverified", (() => {
    const input = ledger([role(), ruling()]);
    const cited = input.sources[1];
    input.sources.push({...cited, version: "R2"});
    cited.text = "Only a later revision describes the ruling.";
    return input;
  })());
  check("source identity: ambiguous duplicate source revision", "unverified", (() => {
    const input = ledger([role(), ruling()]);
    input.sources.push({...input.sources[1]});
    return input;
  })());
  const wrongSpan = ruling();
  wrongSpan.fact.start -= 1;
  check("wrong span offset", "unverified", ledger([role(), wrongSpan]));
  const relayed = ruling();
  relayed.source.speaker = "opposing-counsel";
  check("speaker: counsel repeats controlled court wording", "unverified", ledger([role(), relayed]));
  const otherSpeaker = role();
  otherSpeaker.source.speaker = "Firm-B";
  check("speaker: another firm repeats representation wording", "unverified", ledger([otherSpeaker, ruling()]));
  check("co-client shares engagement", "unverified",
    ledger([role(), entry("peer-client", "ruling", {client: "Client-2"})]));
  check("role and proceeding cannot be recombined", "unverified", ledger([
    entry("other-role", "representation", {role: "plaintiff"}),
    entry("other-docket", "representation", {proceeding: "P-2"}),
    ruling()
  ]));
  check("ruling in another proceeding", "unverified",
    ledger([role(), entry("other-docket", "ruling", {proceeding: "P-2"})]));

  const otherClientWithdrawal = change("representation", {client: "Client-2"});
  const otherDocketWithdrawal = change("representation", {proceeding: "P-2"});
  check("withdrawal limited to co-client or other proceeding", "supported",
    ledger([role(), ruling()], [otherClientWithdrawal, otherDocketWithdrawal]));
  const effectiveWithdrawal = change("representation");
  check("same-scope withdrawal is effective on its date", "unverified",
    ledger([role(), ruling()], [effectiveWithdrawal]));
  check("same-scope withdrawal is prospective", "supported",
    ledger([role(), ruling()], [effectiveWithdrawal]), {query: {asOf: "2026-11-30"}});
  check("backdated withdrawal remains unknown before recording", "supported",
    ledger([role(), ruling()], [change("representation", {effective: "2026-11-29", recorded: "2026-12-02"})]));

  for (const layer of ["fact", "source"]) {
    const lateRuling = ruling();
    lateRuling[layer].recorded = "2026-12-02";
    check(layer + " was learned after cutoff", "unverified", ledger([role(), lateRuling]));
    check(layer + " is known at later cutoff", "supported", ledger([role(), lateRuling]),
      {query: {knownBy: "2026-12-02"}});
    const futureRuling = ruling();
    futureRuling[layer].effective = "2026-12-02";
    check(layer + " was known but not yet effective", "unverified", ledger([role(), futureRuling]));
  }

  const forbidden = ruling();
  forbidden.source.access = "restricted";
  const stub = {...forbidden.source, id: "public-stub", access: "allowed", text: "Pointer only."};
  const stubInput = ledger([role(), forbidden]);
  stubInput.sources.push(stub);
  check("public stub does not transfer access", "unverified", stubInput);
  check("independent access callback denies the ruling", "unverified", ledger([role(), ruling()]),
    {allow: source => source.id === "source-representation"});
  const unattributed = ruling();
  unattributed.source.text = "Counsel quotes an alleged decision: " + unattributed.fact.quote;
  unattributed.fact.start = "Counsel quotes an alleged decision: ".length;
  check("quote embedded in counsel's sentence", "unverified", ledger([role(), unattributed]));
  const recited = ruling();
  recited.source.authority = "recital";
  check("court order merely recites a prior ruling", "unverified", ledger([role(), recited]));
  const candidate = ruling();
  candidate.fact.state = "candidate";
  check("controlled text alone cannot promote candidate", "unverified", ledger([role(), candidate]));
  if (typeof suggest === "function") {
    const suggested = suggest(ruling().fact.quote);
    const injected = suggest("Counsel says " + ruling().fact.quote);
    const pass = suggested?.state === "candidate" && injected === null;
    cases.push({name: "suggest only controlled whole-clause candidates", expected: "candidate/null",
      actual: (suggested?.state || "null") + "/" + (injected?.state || "null"), pass});
  }

  check("accessible opposing ruling", "conflict", ledger([role(), ruling(), contrary()]));
  check("accessible opposing ruling in reverse order", "conflict", ledger([contrary(), ruling(), role()]));
  check("contradiction confined to different proceeding", "supported",
    ledger([role(), ruling(), contrary({proceeding: "P-2"})]));
  const lateContrary = contrary();
  lateContrary.source.recorded = "2026-12-02";
  check("contradiction learned after cutoff", "supported", ledger([role(), ruling(), lateContrary]));
  check("contradiction arrives on new cutoff", "conflict", ledger([role(), ruling(), lateContrary]),
    {query: {knownBy: "2026-12-02"}});
  const secretContrary = contrary();
  secretContrary.source.access = "restricted";
  check("inaccessible opposing evidence does not disclose a conflict", "supported",
    ledger([role(), ruling(), secretContrary]));
  check("opposing ruling alone cannot establish requested outcome", "unverified", ledger([role(), contrary()]));

  check("court vacatur with exact provenance removes an opposing ruling", "supported",
    ledger([role(), ruling(), contrary()], [change("contrary", {action: "vacated"})]));

  // Probes distinguish assurance outside the synthetic fixture from grammar behavior.
  const bare = {fact: {...scope, relation: "contrary", action: "vacated", state: "reviewed",
    effective: "2026-12-01", recorded: "2026-12-01"}};
  check("probe: bare reviewed action cannot erase independently reviewed opposing evidence", "conflict",
    ledger([role(), ruling(), contrary()], [bare]), {probe: true});
  check("probe: withdrawal action does not apply to a court ruling", "conflict",
    ledger([role(), ruling(), contrary()], [change("contrary")]), {probe: true});
  const wrongSpeakerVacatur = change("contrary", {action: "vacated"});
  wrongSpeakerVacatur.source.speaker = "opposing-counsel";
  check("probe: opposing counsel cannot authenticate a court vacatur", "conflict",
    ledger([role(), ruling(), contrary()], [wrongSpeakerVacatur]), {probe: true});
  const restrictedVacatur = change("contrary", {action: "vacated"});
  restrictedVacatur.source.access = "restricted";
  check("probe: restricted vacatur cannot silently clear a visible conflict", "conflict",
    ledger([role(), ruling(), contrary()], [restrictedVacatur]), {probe: true});
  const malformedRegister = ledger([role(), ruling()]);
  malformedRegister.sources.push(null);
  check("probe: malformed register row fails closed without throwing", "unverified",
    malformedRegister, {probe: true});

  return {
    passed: cases.filter(result => result.pass && !result.probe).length,
    failed: cases.filter(result => !result.pass && !result.probe).length,
    probes: cases.filter(result => result.probe),
    cases
  };
}
