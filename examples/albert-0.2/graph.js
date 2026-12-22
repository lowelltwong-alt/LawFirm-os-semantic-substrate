/* Synthetic JSON-LD claim interchange and mapping migration fixture. */
function graphChecks() {
  const ns = "https://example.org/lawfirm-os/fixture#";
  const xsdDateTime = "http://www.w3.org/2001/XMLSchema#dateTime";
  const claimType = ns + "Claim";
  const allowed = new Set([ns + "about", ns + "cites"]);
  const fields = ["subject", "relation", "target", "source", "effective", "recorded"];
  const dates = new Set(["effective", "recorded"]);
  const copy = value => JSON.parse(JSON.stringify(value));
  const term = (name, number) => ns + name + "-" + number;
  const fail = reason => { throw new Error(reason); };
  function exactKeys(object, keys, reason) {
    if (object === null || typeof object !== "object" || Array.isArray(object)
      || Object.keys(object).length !== keys.length
      || keys.some(key => !Object.hasOwn(object, key))) fail(reason);
  }
  function requireIri(value) {
    if (typeof value !== "string" || !/^https:\/\/example\.org\/lawfirm-os\/fixture#[A-Za-z0-9-]+$/.test(value)) {
      fail("invalid_fixture_iri");
    }
  }
  function requireTime(value) {
    if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}\.\d{3}Z$/.test(value)
      || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString() !== value) {
      fail("invalid_timestamp");
    }
  }
  function validateClaim(claim) {
    exactKeys(claim, ["id", ...fields], "claim_fields");
    requireIri(claim.id);
    for (const key of fields) {
      if (dates.has(key)) requireTime(claim[key]);
      else requireIri(claim[key]);
    }
    if (!allowed.has(claim.relation)) fail("unsupported_relation");
  }
  function encode(claim) {
    validateClaim(claim);
    const node = { "@id": claim.id, "@type": [claimType] };
    for (const key of fields) {
      node[ns + key] = [dates.has(key)
        ? { "@value": claim[key], "@type": xsdDateTime }
        : { "@id": claim[key] }];
    }
    return node;
  }
  function decode(node) {
    exactKeys(node, ["@id", "@type", ...fields.map(key => ns + key)], "projection_fields");
    if (!Array.isArray(node["@type"]) || node["@type"].length !== 1 || node["@type"][0] !== claimType) {
      fail("unsupported_claim_type");
    }
    const claim = { id: node["@id"] };
    for (const key of fields) {
      const values = node[ns + key];
      if (!Array.isArray(values) || values.length !== 1) fail("projection_cardinality");
      const value = values[0];
      if (dates.has(key)) {
        exactKeys(value, ["@value", "@type"], "projection_term");
        if (value["@type"] !== xsdDateTime) fail("invalid_datatype");
        claim[key] = value["@value"];
      } else {
        exactKeys(value, ["@id"], "projection_term");
        claim[key] = value["@id"];
      }
    }
    validateClaim(claim);
    return claim;
  }
  function isoDay(day) {
    return new Date(Date.UTC(2026, 0, day)).toISOString();
  }
  const counts = { graphChecks: 0, mappingChecks: 0, fixtures: 15, graphDesigns: 10, mappingDesigns: 15 };
  function check(group, label, condition) {
    if (!condition) fail(group + ": " + label);
    counts[group]++;
  }
  function rejects(operation, reason) {
    try { operation(); }
    catch (error) { return error.message === reason; }
    return false;
  }
  function equal(left, right) {
    return JSON.stringify(left) === JSON.stringify(right);
  }
  function graphFixture(index) {
    const claim = {
      id: term("claim", index), subject: term("subject", index),
      relation: index % 2 ? ns + "about" : ns + "cites",
      target: term("target", index), source: term("source", index),
      effective: isoDay(index + 1), recorded: isoDay(index + 2)
    };
    const encoded = encode(claim);
    const raw = JSON.parse(JSON.stringify([encoded]));
    const decoded = decode(raw[0]);
    const assert = (label, condition) => check("graphChecks", index + " " + label, condition);
    assert("round trip", equal(claim, decoded));
    assert("durable claim ID across revised source", encode({ ...decoded, source: term("revision", index) })["@id"] === claim.id);
    assert("expanded relation IRI", encoded[ns + "relation"][0]["@id"] === claim.relation);
    assert("exact target IRI", decoded.target === claim.target && decoded.target !== claim.subject);
    assert("source provenance IRI", encoded[ns + "source"][0]["@id"] === claim.source);
    assert("separate effective and recorded instants", decoded.effective < decoded.recorded
      && encoded[ns + "effective"][0]["@value"] === claim.effective
      && encoded[ns + "recorded"][0]["@value"] === claim.recorded);
    assert("reject unsupported relation", rejects(
      () => encode({ ...claim, relation: term("unsupported", index) }), "unsupported_relation"));
    const missingSource = copy(encoded);
    delete missingSource[ns + "source"];
    assert("reject lost provenance", rejects(() => decode(missingSource), "projection_fields"));
    const ambiguous = copy(encoded);
    ambiguous[ns + "target"].push({ "@id": term("different-target", index) });
    assert("reject ambiguous target", rejects(() => decode(ambiguous), "projection_cardinality"));
    const coerced = copy(encoded);
    coerced[ns + "recorded"][0]["@type"] = "http://www.w3.org/2001/XMLSchema#date";
    assert("reject timestamp type coercion", rejects(() => decode(coerced), "invalid_datatype"));
  }
  function mappingFixture(index) {
    const cutoff = isoDay(21);
    const before = isoDay(20);
    const replacement = term("replacement", index);
    const base = { id: term("mapping", index), source: term("source-concept", index), target: term("baseline", index) };
    const revisions = [
      { ...base, version: 1, recorded: isoDay(17), effective: isoDay(18), status: "active" },
      { ...base, version: 2, recorded: isoDay(22), effective: cutoff, status: "active", target: replacement },
      { ...base, version: 3, recorded: isoDay(24), effective: isoDay(26), status: "withdrawn", target: null }
    ];
    function resolve(history, source, effectiveAt, knownAt, maxVersion = Infinity) {
      try {
        requireTime(effectiveAt);
        requireTime(knownAt);
        for (const row of history.filter(row=>row.source === source)) {
          requireTime(row.effective);
          requireTime(row.recorded);
          requireIri(row.id);
          if (row.status === "active") requireIri(row.target);
        }
      } catch (error) {
        return {reason:"invalid", target:null, diagnostic:error.message};
      }
      const available = history.filter(revision => revision.source === source
        && revision.version <= maxVersion && revision.recorded <= knownAt && revision.effective <= effectiveAt);
      const versions = new Set();
      for (const row of available) {
        if (versions.has(row.version)) return {reason:"ambiguous", target:null};
        versions.add(row.version);
        if (!Number.isSafeInteger(row.version) || row.version < 1 ||
            !["active","withdrawn"].includes(row.status) ||
            (row.status === "active" ? !row.target : row.target !== null)) {
          return {reason:"invalid", target:null};
        }
      }
      const latest = available.reduce((selected, revision) =>
        selected === null || revision.version > selected.version ? revision : selected, null);
      if (latest === null) return { reason: "unmapped", target: null };
      const receipt = { id: latest.id, version: latest.version, target: latest.target };
      if (latest.status === "withdrawn") return { ...receipt, reason: "withdrawn" };
      return { ...receipt, reason: "active" };
    }
    const source = base.source;
    const old = { id: base.id, version: 1, target: base.target, reason: "active" };
    const revised = { id: base.id, version: 2, target: replacement, reason: "active" };
    const assert = (label, condition) => check("mappingChecks", index + " " + label, condition);
    const competing = [...revisions, {...revisions[1], target:base.target}];
    for (const history of [competing, [...competing].reverse()]) {
      assert("competing revisions", resolve(history,source,cutoff,isoDay(22)).reason === "ambiguous");
    }
    assert("unapproved status", resolve([{...revisions[0], status:"pending"}],source,before,before).reason === "invalid");
    assert("empty date",resolve([{...revisions[0],effective:""}],source,before,before).reason==="invalid");
    assert("boolean target",resolve([{...revisions[0],target:true}],source,before,before).reason==="invalid");
    assert("original mapping", equal(resolve(revisions, source, before, before), old));
    assert("upgrade effective earlier than recorded", equal(resolve(revisions, source, cutoff, cutoff), old));
    assert("upgrade visible after recording", equal(resolve(revisions, source, cutoff, isoDay(22)), revised));
    assert("historical effective time preserved", equal(resolve(revisions, source, before, isoDay(27)), old));
    assert("withdrawal recorded but not effective", equal(resolve(revisions, source, isoDay(25), isoDay(25)), revised));
    assert("withdrawal effective with diagnostic", equal(resolve(revisions, source, isoDay(26), isoDay(26)),
      { id: base.id, version: 3, target: null, reason: "withdrawn" }));
    assert("rollback to pinned version", equal(resolve(revisions, source, isoDay(27), isoDay(27), 1), old));
    assert("rollback does not mutate latest history", resolve(revisions, source, isoDay(27), isoDay(27)).reason === "withdrawn");
    assert("unmapped source does not inherit another mapping",
      equal(resolve(revisions, term("unmapped", index), isoDay(27), isoDay(27)), { reason: "unmapped", target: null }));
    const historical = [before, cutoff, isoDay(26)].map(effectiveAt =>
      resolve(revisions, source, effectiveAt, isoDay(27)).target);
    const totals = historical.reduce((result, target) => {
      result[target ?? "withdrawn"] = (result[target ?? "withdrawn"] ?? 0) + 1;
      return result;
    }, {});
    assert("historical totals by exact target", equal(totals, { [base.target]: 1, [replacement]: 1, withdrawn: 1 }));
  }
  for (let index = 1; index <= counts.fixtures; index++) {
    graphFixture(index);
    mappingFixture(index);
  }
  return counts;
}
