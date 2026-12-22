// Synthetic federal civil defense cases for the Albert taxonomy review.
function litigationChecks() {
  const civil = "https://www.uscourts.gov/sites/default/files/document/federal-rules-of-civil-procedure.pdf";
  const evidenceRules = "https://www.uscourts.gov/sites/default/files/document/federal-rules-of-evidence.pdf";
  const appellate = "https://www.uscourts.gov/sites/default/files/document/federal-rules-of-appellate-procedure.pdf";
  const catalog = [
    ["Pre-suit tender", "Insured risk manager; carrier claims examiner; counsel", "Dated tender and separately logged carrier response", "Tender establishes acceptance or filing", null],
    ["Assignment and coverage", "Carrier claims examiner; insured risk manager; defense and coverage counsel", "Engagement identifying the client, policy terms, and any reservation letter", "Carrier paying counsel resolves client identity, privilege, or coverage", null],
    ["Legal hold", "Defense counsel; insured records manager and IT; carrier records owner", "Trigger assessment, custodian/source-specific hold, acknowledgment and preservation record", "Issuing a hold proves data was preserved or releases other custodians", "FRCP 37(e)"],
    ["Pleadings and forum", "Defense counsel; docketing coordinator; insured service contact", "Service receipt, filed answer or motion, and any notice of removal", "Service, filing, and removal are one event", "FRCP 4, 8, 12; 28 USC 1446"],
    ["Case scheduling", "Counsel; litigation paralegal; court", "Entered scheduling order, operative amendments and stated deadlines", "Proposed dates have been ordered", "FRCP 16, 26(f)"],
    ["Written discovery", "Counsel; paralegal; insured fact owner; nonparty records custodian", "Served itemized requests and responses, verification where required, production or subpoena return", "An objection to one item covers other items or the entire matter", "FRCP 33–37, 45"],
    ["Electronic discovery", "Insured IT; e-discovery vendor; counsel; carrier records owner", "Collection log, agreed or ordered protocol, and production manifest", "A collection log proves production or completeness", "FRCP 26, 34, 37(e)"],
    ["Privilege and protection", "Counsel; review-team lead", "Item-level privilege claim and separately entered protective or Rule 502(d) order", "A privilege log establishes a ruling, or a protective order establishes a clawback order", "FRCP 26; FRE 501–502"],
    ["Deposition", "Counsel; organization designee; court reporter; deposition coordinator", "Notice or subpoena, capacity, topics for an entity deposition, and transcript or equivalent record", "A notice establishes testimony, or personal testimony establishes entity testimony", "FRCP 30, 32, 45"],
    ["Expert work", "Defense counsel; consulting or testifying expert; carrier expense reviewer", "Expert role, served report or summary if required, and any admissibility ruling", "Retention establishes disclosure or admissibility", "FRCP 26(a)(2), 26(b)(4); FRE 702"],
    ["Motion practice", "Counsel; docketing coordinator; court", "Filed motion, party or claim scope, and linked order with item-specific rulings", "Filing, withdrawal of a request, and a court ruling have the same effect", "FRCP 12, 26, 37, 56"],
    ["ADR and settlement", "Mediator; counsel; insured decision-maker; carrier adjuster or authority holder", "Mediation event, documented authority or consent, executed terms and separately filed disposition", "Attendance, an offer, or agreement establishes dismissal or payment", "FRCP 16, 41"],
    ["Trial", "Trial counsel; insured witnesses; trial support specialist; court", "Trial record, exhibits, objections, verdict or findings", "A verdict establishes entry of judgment", "FRCP 49–52, 58; FRE 103"],
    ["Disposition", "Court or filing party; docketing coordinator; counsel", "Judgment, dismissal, or disposition instrument with party and claim scope", "Resolution of one claim or party closes the entire action", "FRCP 41, 54, 58"],
    ["Post-trial and enforcement", "Counsel; docketing coordinator; carrier claims examiner; bond provider", "Filed post-trial motion, entry of order, and any applicable stay or security instrument", "Entry of judgment or a post-trial filing establishes a separately entered stay order", "FRCP 50, 59, 60, 62"],
    ["Appeal", "Appellate counsel; docketing coordinator; insured; carrier", "Filed notice, designated appealed order, record and disposition, with separately documented stay", "An intent to appeal proves filing, or notice proves a stay", "FRAP 4, 8, 10"],
    ["Closeout or remand", "Counsel; insured records manager; carrier claims examiner", "Mandate or remand order, or scope-specific closeout authorization and independent hold/payment records", "Disposition establishes payment, files closed, or permission to release holds", null],
  ].map(([stage, actor, evidence, falseInference, authority]) => ({
    stage, actor, evidence, falseInference, authority,
  }));

  // Every event asserts one fact about one exact target. Subparts remain separate.
  const scope = { matter: "synthetic-01", forum: "federal-district", proceeding: "underlying-defense", party: "insured-A" };
  const target = (type, id, part = null, overrides = {}) => ({ ...scope, type, id, part, ...overrides });
  const event = (fact, subject, kind, recordId) =>
    ({ fact, subject, proof: { kind, recordId } });
  const proofKinds = {
    "tender sent": ["tender receipt"], "defense accepted": ["carrier acceptance"],
    "reservation issued": ["reservation letter"], "service completed": ["service proof"],
    "answer filed": ["docket entry"], "deadline ordered": ["entered scheduling order"],
    "hold issued": ["hold notice"], "hold acknowledged": ["custodian acknowledgment"],
    "data preserved": ["preservation log"], "hold released": ["hold release"],
    "objection pending": ["served objection", "express withdrawal"],
    "data collected": ["collection log"], "data produced": ["production manifest"],
    "privilege asserted": ["privilege log"], "clawback ordered": ["entered 502(d) order"],
    "deposition noticed": ["deposition notice"], "deposition taken": ["certified transcript"],
    "expert retained": ["engagement record"], "expert disclosed": ["served expert disclosure"],
    "motion filed": ["docket entry"], "motion granted": ["entered order"],
    "mediation held": ["mediation record"], "settlement authorized": ["authority record"],
    "settlement executed": ["signed settlement"], "disposition entered": ["entered judgment", "filed stipulation"],
    "verdict returned": ["verdict form"], "post-trial motion filed": ["docket entry"],
    "stay order entered": ["entered stay order"], "appeal filed": ["docketed notice of appeal"],
    "matter remanded": ["mandate"], "payment confirmed": ["payment receipt"], "matter closed": ["closeout authorization"],
  };
  const sameTarget = (a, b) =>
    ["matter", "forum", "proceeding", "party", "type", "id", "part"].every(key => a[key] === b[key]);

  function status(events, fact, subject) {
    // Input order is verified chronology in these fixtures. A withdrawal only
    // supersedes the exact objection named in that withdrawal.
    const matches = events.filter(entry =>
      entry.fact === fact &&
      sameTarget(entry.subject, subject) &&
      entry.proof.recordId &&
      proofKinds[fact]?.includes(entry.proof.kind));
    const latest = matches.at(-1);
    if (!latest) return "unknown";
    return latest.fact === "objection pending" && latest.proof.kind === "express withdrawal"
      ? "withdrawn"
      : "supported";
  }

  const tender = target("tender", "T1");
  const hold = target("hold", "H1", "insured-IT/email");
  const otherCustodian = target("hold", "H1", "insured-fleet/video");
  const caseTarget = target("case", "C1");
  const amendedCase = target("case", "C1", "amended-answer");
  const item = target("request", "RFP-4", "b");
  const anotherPart = target("request", "RFP-4", "a");
  const completeRequest = target("request", "RFP-4");
  const anotherItem = target("request", "RFP-5", "b");
  const anotherParty = target("request", "RFP-4", "b", { party: "insured-B" });
  const anotherMatter = target("request", "RFP-4", "b", { matter: "synthetic-02" });
  const coverageItem = target("request", "RFP-4", "b", { proceeding: "coverage" });
  const stateItem = target("request", "RFP-4", "b", { forum: "state-trial" });
  const production = target("dataset", "P1");
  const privileged = target("document", "D1");
  const personalDepo = target("deposition", "DEPO-1", "individual");
  const organizationDepo = target("deposition", "DEPO-1", "organization");
  const expert = target("expert", "EX1", "consulting");
  const testifying = target("expert", "EX1", "testifying");
  const motion = target("motion", "M1", "claim-2");
  const sameMotionOtherClaim = target("motion", "M1", "claim-1");
  const otherMotion = target("motion", "M2", "claim-2");
  const adr = target("ADR", "mediation-1");
  const settlement = target("agreement", "S1");
  const resolvedClaim = target("claim", "claim-2");
  const unresolvedParty = target("claim", "claim-2", null, { party: "insured-B" });
  const appeal = target("appeal", "A1", "judgment-1");
  const differentOrder = target("appeal", "A1", "order-2");

  let nextRecord = 0;
  const add = (fact, subject, kind) => event(fact, subject, kind, "synthetic-record-" + ++nextRecord);
  const history = [
    add("tender sent", tender, "tender receipt"),
    add("service completed", caseTarget, "service proof"),
    add("answer filed", caseTarget, "docket entry"),
    add("deadline ordered", caseTarget, "proposed scheduling order"),
    add("hold issued", hold, "hold notice"),
    add("hold acknowledged", hold, "custodian acknowledgment"),
    add("objection pending", item, "served objection"),
    add("objection pending", anotherPart, "served objection"),
    add("objection pending", item, "express withdrawal"),
    add("data collected", production, "collection log"),
    add("privilege asserted", privileged, "privilege log"),
    add("clawback ordered", privileged, "protective order"),
    add("deposition noticed", organizationDepo, "deposition notice"),
    add("deposition taken", personalDepo, "certified transcript"),
    add("expert retained", expert, "engagement record"),
    add("motion filed", motion, "docket entry"),
    add("motion granted", motion, "entered order"),
    add("mediation held", adr, "mediation record"),
    add("settlement executed", settlement, "signed settlement"),
    add("verdict returned", caseTarget, "verdict form"),
    add("disposition entered", resolvedClaim, "entered judgment"),
    add("post-trial motion filed", caseTarget, "docket entry"),
    add("appeal filed", appeal, "intent to appeal"),
    add("appeal filed", appeal, "docketed notice of appeal"),
  ];
  const checks = [];
  function check(name, expected, fact, subject, events = history) {
    const actual = status(events, fact, subject);
    checks.push({ name, expected, actual, pass: actual === expected });
  }

  check("Tender receipt supports sending", "supported", "tender sent", tender);
  check("Tender receipt leaves defense acceptance unknown", "unknown", "defense accepted", tender);
  check("Service proof is event-specific", "supported", "service completed", caseTarget);
  check("Docket entry supports filing the answer", "supported", "answer filed", caseTarget);
  check("Initial answer does not prove amended answer", "unknown", "answer filed", amendedCase);
  check("Proposed scheduling order does not establish deadline", "unknown", "deadline ordered", caseTarget);
  check("Entered scheduling order establishes its deadline", "supported", "deadline ordered", caseTarget,
    [...history, add("deadline ordered", caseTarget, "entered scheduling order")]);
  check("Hold and acknowledgment are distinct events", "supported", "hold acknowledged", hold);
  check("Acknowledgment does not prove preservation", "unknown", "data preserved", hold);
  check("Hold acknowledgment does not travel across custodians", "unknown", "hold acknowledged", otherCustodian);
  check("Another custodian can have its own preservation record", "supported", "data preserved", otherCustodian,
    [...history, add("data preserved", otherCustodian, "preservation log")]);
  check("Withdrawal applies to its named objection", "withdrawn", "objection pending", item);
  check("The same objection was pending before withdrawal", "supported", "objection pending", item,
    history.filter(entry => entry.proof.kind !== "express withdrawal"));
  check("Partial withdrawal leaves the other objection pending", "supported", "objection pending", anotherPart);
  check("Partial withdrawal does not establish whole request status", "unknown", "objection pending", completeRequest);
  check("Withdrawal does not apply to another request", "unknown", "objection pending", anotherItem);
  check("Withdrawal does not apply to another party", "unknown", "objection pending", anotherParty);
  check("Withdrawal does not apply to another matter", "unknown", "objection pending", anotherMatter);
  check("Withdrawal does not apply to a coverage proceeding", "unknown", "objection pending", coverageItem);
  check("Withdrawal does not apply to another forum", "unknown", "objection pending", stateItem);
  check("Collection log supports collection", "supported", "data collected", production);
  check("Collection log leaves production unknown", "unknown", "data produced", production);
  check("Manifest supports production", "supported", "data produced", production,
    [...history, add("data produced", production, "production manifest")]);
  check("Privilege log supports assertion", "supported", "privilege asserted", privileged);
  check("Protective order does not establish a Rule 502(d) order", "unknown", "clawback ordered", privileged);
  check("Certified personal transcript proves personal testimony", "supported", "deposition taken", personalDepo);
  check("Notice and personal testimony leave entity testimony unknown", "unknown", "deposition taken", organizationDepo);
  check("Consulting retention leaves testifying disclosure unknown", "unknown", "expert disclosed", testifying);
  check("Entered order supports a grant for the named claim", "supported", "motion granted", motion);
  check("Motion filing alone leaves ruling unknown", "unknown", "motion granted", motion,
    history.filter(entry => entry.fact !== "motion granted"));
  check("Ruling does not apply to another claim", "unknown", "motion granted", sameMotionOtherClaim);
  check("Ruling does not apply to another motion", "unknown", "motion granted", otherMotion);
  check("ADR record supports mediation occurrence", "supported", "mediation held", adr);
  check("Mediation leaves settlement authority unknown", "unknown", "settlement authorized", adr);
  check("Executed settlement can be verified separately", "supported", "settlement executed", settlement);
  check("Settlement execution leaves payment unknown", "unknown", "payment confirmed", settlement);
  check("Settlement and verdict leave whole-action disposition unknown", "unknown", "disposition entered", caseTarget);
  check("Entered judgment supports claim disposition", "supported", "disposition entered", resolvedClaim);
  check("Claim disposition does not transfer to another party", "unknown", "disposition entered", unresolvedParty);
  check("Post-trial motion has its own docket event", "supported", "post-trial motion filed", caseTarget);
  check("Appeal intent alone does not establish filing", "unknown", "appeal filed", appeal,
    history.filter(entry => entry.proof.kind !== "docketed notice of appeal"));
  check("Notice establishes filing for the identified judgment", "supported", "appeal filed", appeal);
  check("Notice leaves another order's appeal unknown", "unknown", "appeal filed", differentOrder);
  check("Appeal filing does not establish a stay order", "unknown", "stay order entered", appeal);
  check("Stay order is recorded independently", "supported", "stay order entered", appeal,
    [...history, add("stay order entered", appeal, "entered stay order")]);
  check("Judgment and appeal leave closeout unknown", "unknown", "matter closed", caseTarget);
  check("Closeout authorization does not release the custodian hold", "unknown", "hold released", hold,
    [...history, add("matter closed", caseTarget, "closeout authorization")]);
  check("Separate closeout authorization supports closure", "supported", "matter closed", caseTarget,
    [...history, add("matter closed", caseTarget, "closeout authorization")]);
  check("Mandate supports remand", "supported", "matter remanded", appeal,
    [...history, add("matter remanded", appeal, "mandate")]);
  check("A missing record identifier leaves the assertion unknown", "unknown", "hold released", hold,
    [...history, event("hold released", hold, "hold release", "")]);

  return {
    catalog,
    sources: { civil, evidenceRules, appellate, removal: "https://www.govinfo.gov/content/pkg/USCODE-2024-title28/html/USCODE-2024-title28-partIV-chap89-sec1446.htm" },
    checks,
    summary: { total: checks.length, passed: checks.filter(result => result.pass).length },
  };
}
