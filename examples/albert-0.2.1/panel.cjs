"use strict";

// Fictional insurance-defense records for a held-out retrieval exercise.
// Metadata gaps are intentional. Model-authored expected IDs use the stated
// facts, explicit query constraints, and the per-document access verdict.
const panel = [];

function addFamily(family, documents, searches) {
  const docs = documents.map(([id, text, fields, allowed = true]) => ({
    id: family + "-" + id,
    text,
    fields,
    allowed,
  }));

  for (const [index, [text, filters, expected]] of searches.entries()) {
    panel.push({
      id: family + "-" + (index + 1),
      family,
      query: { text, filters },
      docs,
      expected: expected.map((id) => family + "-" + id),
    });
  }
}

addFamily("fire-origin", [
  ["order-a", "Renewed motion to exclude fire origin testimony. The judge granted it after the expert conceded no arc mapping or inspection of alternate ignition sources.", {issue:"fire origin",outcome:"granted",stage:"renewal",forum:"trial court"}],
  ["order-b", "Motion to exclude fire origin testimony denied without prejudice. Renewal permitted after the alternate ignition sources deposition.", {issue:"fire origin",outcome:"denied",stage:"initial motion",forum:"trial court"}],
  ["brief", "Defense asks judge to grant renewed motion excluding fire origin testimony, describing arc mapping and alternate ignition sources. The court has yet to rule.", {issue:"fire origin",stage:"renewal brief",forum:"trial court"}],
  ["appeal", "Appeal judgment affirmed the trial judge's grant of the renewed fire origin exclusion motion.", {issue:"fire origin",outcome:"affirmed",stage:"appeal",forum:"court of appeal"}],
  ["minute", "RENEWED MOTION: exclusion of testimony on fire origin GRANTED. Clerk's trial-court minute entry.", {stage:"renewal"}],
], [
  ["Find trial rulings granting exclusion of testimony on fire origin on renewal", {outcome:"granted",stage:"renewal",forum:"trial court"}, ["order-a","minute"]],
  ["Find the first denial of the fire origin exclusion motion", {outcome:"denied",stage:"initial motion"}, ["order-b"]],
  ["Find the appeal that upheld exclusion of the fire expert", {outcome:"affirmed",stage:"appeal"}, ["appeal"]],
  ["Find defense briefing requesting renewed fire origin exclusion", {stage:"renewal brief"}, ["brief"]],
  ["Find a trial court order denying exclusion on renewal for this fire expert", {outcome:"denied",stage:"renewal"}, []],
]);

addFamily("road-guidelines", [
  ["road-new", "Fable Harbor, Borrowed Fleet program, FH-R17: charges for reconstructing the delivery route require approval under the 2026-05-01 instructions.", {carrier:"Fable Harbor",program:"Borrowed Fleet",policy:"FH-R17",version:"2026-05-01"}],
  ["yard", "Fable Harbor, Depot Fleet program, FH-R17: charges for reconstructing the yard delivery route require approval under the 2026-05-01 instructions.", {carrier:"Fable Harbor",program:"Depot Fleet",policy:"FH-R17",version:"2026-05-01"}],
  ["road-old", "Fable Harbor, Borrowed Fleet program, FH-R17: delivery route reconstruction allowed without prior approval under the superseded 2025-05-01 instructions.", {carrier:"Fable Harbor",program:"Borrowed Fleet",policy:"FH-R17",version:"2025-05-01"}],
  ["other", "Cinder Basin, Borrowed Fleet program, FH-R17: reconstruction charges require approval under the 2026-05-01 instructions.", {carrier:"Cinder Basin",program:"Borrowed Fleet",policy:"FH-R17",version:"2026-05-01"}],
  ["scan", "Fable Harbor / Bor-rowed Fleet / FH-R17 / rev 2026-05-01. Route reconstruction: written approval required for overnight reconstruction consultant.", {carrier:"Fable Harbor",policy:"FH-R17"}],
], [
  ["Find approval guidance on delivery-route reconstruction", {carrier:"Fable Harbor",program:"Borrowed Fleet",policy:"FH-R17",version:"2026-05-01"}, ["road-new","scan"]],
  ["Find the superseded instructions on delivery-route reconstruction", {carrier:"Fable Harbor",program:"Borrowed Fleet",policy:"FH-R17",version:"2025-05-01"}, ["road-old"]],
  ["Find the yard delivery-route approval form", {carrier:"Fable Harbor",program:"Depot Fleet",policy:"FH-R17",version:"2026-05-01"}, ["yard"]],
  ["Find Cinder Basin's reconstruction approval instructions", {carrier:"Cinder Basin",program:"Borrowed Fleet",policy:"FH-R17",version:"2026-05-01"}, ["other"]],
  ["Find the Borrowed Fleet instruction with a different policy number", {carrier:"Fable Harbor",program:"Borrowed Fleet",policy:"FH-R71",version:"2026-05-01"}, []],
]);

addFamily("tripartite", [
  ["engage", "Tern Engine Works retains defense counsel in its own name for a loading ramp injury. Grey Lantern pays invoices and receives status reports. Engagement identifies Tern Engine Works as represented insured.", {client:"Tern Engine Works",carrier:"Grey Lantern",role:"represented insured",stage:"engagement"}],
  ["invoice", "Grey Lantern pays invoices for the Tern Engine Works loading ramp defense. Invoice routing sheet identifies Grey Lantern only as the paying carrier.", {client:"Tern Engine Works",carrier:"Grey Lantern",role:"paying carrier",stage:"billing"}],
  ["claim", "Grey Lantern letter nominates a claims examiner to receive defense status reports for Tern Engine Works and reserves coverage. It does not accept client status.", {client:"Tern Engine Works",carrier:"Grey Lantern",role:"claims examiner",stage:"coverage"}],
  ["coverage-engage", "In a separate coverage dispute over ramp injuries, outside coverage counsel represents Grey Lantern and will not represent Tern Engine Works.", {client:"Grey Lantern",role:"represented carrier",stage:"engagement"}],
  ["ocr", "Ramp loss retainer — client line: Tern Engine Works. Defense client is the insured. Grey Lantern shown only on remittance line.", {client:"Tern Engine Works",stage:"engagement"}],
], [
  ["Who did defense counsel agree to represent for the ramp injury?", {client:"Tern Engine Works",role:"represented insured",stage:"engagement"}, ["engage","ocr"]],
  ["Locate remittance instructions identifying the carrier that pays defense invoices", {client:"Tern Engine Works",role:"paying carrier",stage:"billing"}, ["invoice"]],
  ["Find the reservation letter identifying the claims examiner", {carrier:"Grey Lantern",role:"claims examiner",stage:"coverage"}, ["claim"]],
  ["Find the separate retainer for counsel to the carrier in the coverage dispute", {client:"Grey Lantern",role:"represented carrier",stage:"engagement"}, ["coverage-engage"]],
  ["Find the ramp injury engagement identifying Tern as a represented carrier", {client:"Tern Engine Works",role:"represented carrier",stage:"engagement"}, []],
]);

addFamily("excess-layers", [
  ["primary", "Solstice Cartage warehouse strike: primary insurer Juniper Basin received the tender under JB-8. Harbor Kite copied for notice only.", {client:"Solstice Cartage",carrier:"Juniper Basin",policy:"JB-8",role:"primary insurer",stage:"tender"}],
  ["excess", "Solstice Cartage warehouse strike: Harbor Kite received the excess tender, HK-80, after the primary paid its limit.", {client:"Solstice Cartage",carrier:"Harbor Kite",policy:"HK-80",role:"excess insurer",stage:"tender"}],
  ["reserve", "Harbor Kite acknowledges notice for HK-80 and reserves rights; excess tender has yet to be sent for Solstice Cartage.", {client:"Solstice Cartage",carrier:"Harbor Kite",policy:"HK-80",role:"excess insurer",stage:"coverage"}],
  ["similar", "Solstice Hauling warehouse strike: tender under HK-80 delivered to Harbor Kite as excess insurer.", {client:"Solstice Hauling",carrier:"Harbor Kite",policy:"HK-80",role:"excess insurer",stage:"tender"}],
  ["fax", "FAX proof of tender. Solstice Cartage / Harbor Kite / HK-80 / excess layer. Delivery confirmed following exhaustion of underlying limits.", {client:"Solstice Cartage",stage:"tender"}],
], [
  ["Find tender delivery to the excess layer after primary exhaustion", {client:"Solstice Cartage",carrier:"Harbor Kite",policy:"HK-80",role:"excess insurer",stage:"tender"}, ["excess","fax"]],
  ["Locate the primary carrier's initial tender for the warehouse loss", {client:"Solstice Cartage",carrier:"Juniper Basin",role:"primary insurer",stage:"tender"}, ["primary"]],
  ["Locate Harbor Kite's acknowledgment reserving rights for Solstice Cartage", {client:"Solstice Cartage",carrier:"Harbor Kite",stage:"coverage"}, ["reserve"]],
  ["Find the excess tender for Solstice Hauling's warehouse strike", {client:"Solstice Hauling",policy:"HK-80",role:"excess insurer",stage:"tender"}, ["similar"]],
  ["Find tender to Harbor Kite as primary insurer of Solstice Cartage", {client:"Solstice Cartage",carrier:"Harbor Kite",role:"primary insurer",stage:"tender"}, []],
]);

addFamily("slip-notice", [
  ["deny", "County Court denied the store's slip-and-fall summary judgment motion. The aisle spill video's 19-minute gap left constructive notice disputed.", {issue:"constructive notice",outcome:"denied",stage:"summary judgment",forum:"county court"}],
  ["grant", "County Court granted slip-and-fall summary judgment. Continuous aisle footage showed a customer created the spill seconds before the fall.", {issue:"constructive notice",outcome:"granted",stage:"summary judgment",forum:"county court"}],
  ["federal", "District Court denied summary judgment over constructive notice after an aisle camera gap in an unrelated hotel spill.", {issue:"constructive notice",outcome:"denied",stage:"summary judgment",forum:"district court"}],
  ["settled", "Constructive notice aisle-spill case settled at mediation before any summary judgment motion. Insurer approved a modest contribution.", {issue:"constructive notice",outcome:"settled",stage:"mediation"}],
  ["draft", "Draft order proposing that County Court grant slip-and-fall summary judgment over constructive notice; submitted by defense and unsigned.", {issue:"constructive notice",stage:"proposed order",forum:"county court"}],
], [
  ["County-level orders refusing judgment because a spill video gap left notice disputed", {issue:"constructive notice",outcome:"denied",stage:"summary judgment",forum:"county court"}, ["deny"]],
  ["Find the court's grant where the spill was seconds old", {issue:"constructive notice",outcome:"granted",stage:"summary judgment",forum:"county court"}, ["grant"]],
  ["Find the federal ruling denying judgment over a hotel spill video gap", {outcome:"denied",stage:"summary judgment",forum:"district court"}, ["federal"]],
  ["Locate the mediated settlement over aisle spill notice", {issue:"constructive notice",outcome:"settled",stage:"mediation"}, ["settled"]],
  ["Find the court's judgment adopting and signing the proposed order", {outcome:"signed",stage:"proposed order"}, []],
]);

addFamily("access-wall", [
  ["shared", "Open Sentinel Pear mediation chronology on warehouse sprinkler loss: public procedural dates and scheduling only.", {client:"Sentinel Pear",issue:"sprinkler loss",stage:"mediation"}],
  ["sealed", "Sentinel Pear mediation chronology on warehouse sprinkler loss: precise reserve details and settlement authority.", {client:"Sentinel Pear",issue:"sprinkler loss",stage:"mediation"}, false],
  ["second", "A confirmed public scheduling notice sets a new mediation date for Sentinel Pear's warehouse sprinkler loss.", {client:"Sentinel Pear",issue:"sprinkler loss",stage:"mediation"}],
  ["revoked", "Claims examiner note approving Sentinel Pear's final settlement authority. Access was revoked after an examiner transfer.", {client:"Sentinel Pear",issue:"settlement authority",stage:"mediation"}, false],
  ["neighbor", "Public procedural dates for Sentinel Plum's warehouse sprinkler loss mediation.", {client:"Sentinel Plum",issue:"sprinkler loss",stage:"mediation"}],
], [
  ["Find the publicly shareable chronology of Sentinel Pear's sprinkler mediation", {client:"Sentinel Pear",issue:"sprinkler loss",stage:"mediation"}, ["shared"]],
  ["Find the notice setting a new mediation date for Sentinel Pear", {client:"Sentinel Pear",stage:"mediation"}, ["second"]],
  ["Show the final settlement authority approval for Sentinel Pear", {client:"Sentinel Pear",issue:"settlement authority",stage:"mediation"}, []],
  ["Find public mediation dates for Sentinel Plum's warehouse loss", {client:"Sentinel Plum",issue:"sprinkler loss",stage:"mediation"}, ["neighbor"]],
  ["Find the chronology and the scheduling notice for Sentinel Pear's sprinkler mediation", {client:"Sentinel Pear",issue:"sprinkler loss",stage:"mediation"}, ["shared","second"]],
]);

addFamily("retention", [
  ["accept", "Cobalt Ramp program: Beryl Fable acknowledged the self-insured retention was satisfied by documented payments under BF-R5.", {carrier:"Beryl Fable",program:"Cobalt Ramp",policy:"BF-R5",outcome:"retention satisfied"}],
  ["decline", "Cobalt Ramp program: Beryl Fable declined to credit defense expenses toward the retention under BF-R6.", {carrier:"Beryl Fable",program:"Cobalt Ramp",policy:"BF-R6",outcome:"credit declined"}],
  ["proposal", "Beryl Fable adjuster proposes crediting the retention under BF-R5. Finance approval remains outstanding.", {carrier:"Beryl Fable",program:"Cobalt Ramp",policy:"BF-R5",stage:"proposal"}],
  ["endorse", "Beryl Fable Cobalt Ramp BF-R5 endorsement: only indemnity payments qualify toward the self-insured retention.", {carrier:"Beryl Fable",program:"Cobalt Ramp",policy:"BF-R5",stage:"endorsement"}],
  ["memo", "BF-R5 · Beryl Fable · Ramp file. Finance receipt: self-insured retention satisfied. Program title on annex: Cobalt Ramp.", {policy:"BF-R5"}],
], [
  ["Find confirmation that Beryl Fable's retention was met", {carrier:"Beryl Fable",program:"Cobalt Ramp",policy:"BF-R5",outcome:"retention satisfied"}, ["accept","memo"]],
  ["Find the insurer's BF-R6 ruling declining credit for defense costs", {carrier:"Beryl Fable",policy:"BF-R6",outcome:"credit declined"}, ["decline"]],
  ["Find a still-pending proposal to credit retention", {policy:"BF-R5",stage:"proposal"}, ["proposal"]],
  ["Find endorsement language specifying which payments count towards the retention", {policy:"BF-R5",stage:"endorsement"}, ["endorse"]],
  ["Find confirmation of satisfied retention for the BF-R6 policy", {policy:"BF-R6",outcome:"retention satisfied"}, []],
]);

addFamily("supply-chain", [
  ["vendor", "In the failed lift gate suit, Nacre Fix installed the latch and was named a third-party defendant. The insured delivery company seeks contractual indemnity.", {client:"Fennel Parcel",role:"third-party defendant",issue:"contractual indemnity",stage:"third-party pleading"}],
  ["insured", "Fennel Parcel defended the original lift gate complaint as insured defendant. The pleading covers its driver's inspection of the latch.", {client:"Fennel Parcel",role:"insured defendant",issue:"negligent inspection",stage:"original pleading"}],
  ["other", "Fennel Packaging seeks contractual indemnity from Nacre Fix, named third-party defendant in a similar lift gate suit.", {client:"Fennel Packaging",role:"third-party defendant",issue:"contractual indemnity",stage:"third-party pleading"}],
  ["tender", "Fennel Parcel requested a defense from lift gate contractor Nacre Fix before a third-party complaint was filed. Tender email references the indemnity provision.", {client:"Fennel Parcel",role:"tender recipient",issue:"contractual indemnity",stage:"tender"}],
  ["expert", "Fennel Parcel lift gate case: engineering report concludes latch should have been inspected after previous repairs.", {client:"Fennel Parcel",issue:"negligent inspection",stage:"expert discovery"}],
], [
  ["Find the third-party contractual indemnity pleading in the Fennel Parcel lift gate suit", {client:"Fennel Parcel",role:"third-party defendant",stage:"third-party pleading"}, ["vendor"]],
  ["Find the original pleading involving the insured defendant's latch inspection", {client:"Fennel Parcel",role:"insured defendant",stage:"original pleading"}, ["insured"]],
  ["Find the lift gate indemnity pleading for Fennel Packaging", {client:"Fennel Packaging",issue:"contractual indemnity",stage:"third-party pleading"}, ["other"]],
  ["Find the defense tender sent to the contractor before the pleading", {client:"Fennel Parcel",role:"tender recipient",stage:"tender"}, ["tender"]],
  ["Find engineering discovery about negligent latch inspection", {client:"Fennel Parcel",issue:"negligent inspection",stage:"expert discovery"}, ["expert"]],
]);

addFamily("discovery-limit", [
  ["limit", "Red Junco's medical expense discovery order allowed only treatment records tied to the knee injury. The records subpoena was narrowed.", {client:"Red Junco",issue:"medical records",outcome:"limited",stage:"discovery",forum:"district court"}],
  ["quash", "District Court quashed Red Junco's medical expense subpoena because no patient authorizations were served.", {client:"Red Junco",issue:"medical records",outcome:"quashed",stage:"discovery",forum:"district court"}],
  ["appeal", "Appeal court affirmed the narrowed knee-treatment subpoena in Red Junco's medical expenses dispute.", {client:"Red Junco",issue:"medical records",outcome:"affirmed",stage:"appeal"}],
  ["amended", "Red Junco's amended subpoena asks only for treatment records tied to the knee injury. No ruling accompanied service.", {client:"Red Junco",issue:"medical records",stage:"subpoena service"}],
  ["minute", "DIST. COURT / Red Junco: medical records subpoena, knee treatment only. Expansive medical requests denied; scope limited by order.", {client:"Red Junco",issue:"medical records"}],
], [
  ["Find discovery orders narrowing the records request to knee care", {client:"Red Junco",stage:"discovery",outcome:"limited",forum:"district court"}, ["limit","minute"]],
  ["Find the subpoena ruling tied to missing releases", {client:"Red Junco",stage:"discovery",outcome:"quashed"}, ["quash"]],
  ["Find the appellate decision upholding narrowed treatment discovery", {stage:"appeal",outcome:"affirmed",issue:"medical records"}, ["appeal"]],
  ["Find the amended subpoena that was served for knee treatment records", {stage:"subpoena service",issue:"medical records"}, ["amended"]],
  ["Find a medical records discovery order compelling the entire history", {stage:"discovery",issue:"medical records",outcome:"granted in full"}, []],
]);

addFamily("endorsement", [
  ["current", "Pewter Spruce policy PS-18 edition 2026-03-01 gives Oak Switch conditional additional-insured status for ongoing operations only.", {client:"Oak Switch",carrier:"Pewter Spruce",policy:"PS-18",version:"2026-03-01",role:"additional insured"}],
  ["old", "Pewter Spruce policy PS-18 edition 2024-03-01 gives Oak Switch additional-insured status for completed operations.", {client:"Oak Switch",carrier:"Pewter Spruce",policy:"PS-18",version:"2024-03-01",role:"additional insured"}],
  ["certificate", "Insurance certificate references Pewter Spruce PS-18 from 2026-03-01 and lists Oak Switch as certificate holder; certificate confers no policy rights.", {client:"Oak Switch",carrier:"Pewter Spruce",policy:"PS-18",version:"2026-03-01",role:"certificate holder"}],
  ["other", "Pewter Spruce policy PS-18 edition 2026-03-01 lists Oak Signal as an additional insured for ongoing operations.", {client:"Oak Signal",carrier:"Pewter Spruce",policy:"PS-18",version:"2026-03-01",role:"additional insured"}],
  ["named", "Pewter Spruce declarations PS-18 edition 2026-03-01: named insured is Wire Fin Construction. Oak Switch interests are in a separate endorsement.", {client:"Wire Fin Construction",carrier:"Pewter Spruce",policy:"PS-18",version:"2026-03-01",role:"named insured"}],
], [
  ["Find the current endorsement for Oak Switch's ongoing-operations coverage", {client:"Oak Switch",policy:"PS-18",version:"2026-03-01",role:"additional insured"}, ["current"]],
  ["Locate the earlier completed-operations endorsement for Oak Switch", {client:"Oak Switch",policy:"PS-18",version:"2024-03-01",role:"additional insured"}, ["old"]],
  ["Find the certificate listing Oak Switch as holder", {client:"Oak Switch",policy:"PS-18",version:"2026-03-01",role:"certificate holder"}, ["certificate"]],
  ["Find the declarations giving Wire Fin named-insured status", {client:"Wire Fin Construction",policy:"PS-18",version:"2026-03-01",role:"named insured"}, ["named"]],
  ["Find a 2026 endorsement listing Oak Switch as the named insured", {client:"Oak Switch",policy:"PS-18",version:"2026-03-01",role:"named insured"}, []],
]);

addFamily("settlement-scope", [
  ["full", "A settlement agreement in Pine Quill's freezer case was executed by both parties, releasing spoiled stock and salvage claims for the March outage.", {client:"Pine Quill",issue:"spoilage",stage:"settlement",outcome:"executed"}],
  ["draft", "Pine Quill freezer settlement agreement draft proposes a release of spoiled stock and salvage without signatures.", {client:"Pine Quill",issue:"spoilage",stage:"settlement",outcome:"draft"}],
  ["narrow", "Parties signed an interim salvage access stipulation for Pine Quill. Spoilage claims were expressly reserved.", {client:"Pine Quill",issue:"salvage access",stage:"stipulation",outcome:"executed"}],
  ["confidential", "The original executed Pine Quill spoilage settlement includes restricted banking exhibit and the exact transfer instructions.", {client:"Pine Quill",issue:"spoilage",stage:"settlement",outcome:"executed"}, false],
  ["receipt", "Bank remittance receipt for the Pine Quill freezer spoilage settlement confirms payment. It contains no release clause.", {client:"Pine Quill",issue:"spoilage",stage:"payment",outcome:"paid"}],
], [
  ["Find the signed release of spoiled stock and salvage claims", {client:"Pine Quill",issue:"spoilage",stage:"settlement",outcome:"executed"}, ["full"]],
  ["Locate the unsigned draft freezer settlement", {client:"Pine Quill",issue:"spoilage",stage:"settlement",outcome:"draft"}, ["draft"]],
  ["Find the stipulation giving temporary salvage access while reserving other claims", {client:"Pine Quill",issue:"salvage access",stage:"stipulation"}, ["narrow"]],
  ["Find payment confirmation for the freezer spoilage settlement", {client:"Pine Quill",issue:"spoilage",stage:"payment",outcome:"paid"}, ["receipt"]],
  ["Find private bank wiring instructions in the executed Pine Quill settlement", {client:"Pine Quill",issue:"spoilage",stage:"settlement",outcome:"executed"}, []],
]);

addFamily("defense-costs", [
  ["hold", "Arbor Prism, Lighthouse Risk, marine dock program MR-40: the vendor travel budget is on hold because the guideline edition could not be established. No amount authorized.", {client:"Arbor Prism",carrier:"Lighthouse Risk",program:"Marine Dock",policy:"MR-40",issue:"vendor travel",outcome:"hold"}],
  ["zero", "Arbor Prism, Lighthouse Risk, marine dock program MR-40: travel budget calculated as zero after the approved local vendor waived travel. Signed controller approval.", {client:"Arbor Prism",carrier:"Lighthouse Risk",program:"Marine Dock",policy:"MR-40",issue:"vendor travel",outcome:"approved zero"}],
  ["bound", "Arbor Prism, Lighthouse Risk, river dock program MR-40: approved vendor travel cap 160 under the 2026-02-01 rule.", {client:"Arbor Prism",carrier:"Lighthouse Risk",program:"River Dock",policy:"MR-40",issue:"vendor travel",outcome:"approved cap",version:"2026-02-01"}],
  ["old", "Arbor Prism, Lighthouse Risk, marine dock program MR-40: under the 2025-02-01 rule, vendor travel was capped at 130.", {client:"Arbor Prism",carrier:"Lighthouse Risk",program:"Marine Dock",policy:"MR-40",issue:"vendor travel",outcome:"approved cap",version:"2025-02-01"}],
  ["missing", "ARBr PRISM invoice-review note. Lighthouse Risk, Marine Dock MR-40 . Travel cap review paused; applicable edition unresolved, allocation pending.", {carrier:"Lighthouse Risk",policy:"MR-40",issue:"vendor travel"}],
], [
  ["Find the hold while the applicable vendor travel guideline is unresolved", {client:"Arbor Prism",program:"Marine Dock",issue:"vendor travel",outcome:"hold"}, ["hold","missing"]],
  ["Find an approved vendor travel budget of exactly zero", {client:"Arbor Prism",program:"Marine Dock",issue:"vendor travel",outcome:"approved zero"}, ["zero"]],
  ["Find the approved cap for this year's River Dock program", {client:"Arbor Prism",program:"River Dock",policy:"MR-40",outcome:"approved cap",version:"2026-02-01"}, ["bound"]],
  ["Find the approved travel cap under the earlier Marine Dock edition", {client:"Arbor Prism",program:"Marine Dock",policy:"MR-40",outcome:"approved cap",version:"2025-02-01"}, ["old"]],
  ["Find an approved Marine Dock travel cap under the 2026 edition", {client:"Arbor Prism",program:"Marine Dock",policy:"MR-40",outcome:"approved cap",version:"2026-02-01"}, []],
]);

module.exports = {panel};
