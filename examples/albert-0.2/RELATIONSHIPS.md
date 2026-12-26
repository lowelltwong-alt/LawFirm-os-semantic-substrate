# 84 candidate insurance and firm relationships

[Read the example](INSURANCE.md) · [See the implementation](relationships.js) · [SALI and legal references](LAW_AND_SOURCES.md)

Read each row left to right. For example, a firm represents a party based on an engagement. A party may be a person, organization or firm. A policy and funding lot each have their own identity. A lot is one traceable receipt. The source column describes the required kind of synthetic assertion. Every row also needs the matching scope and date checks. A term can be recorded without the system having a rule to decide it. These names are local extensions.

| From | Relationship | To | Evidence kind |
|---|---|---|---|
| organization | `acceptedDefense` | party | response |
| party | `actsFor` | party | delegation |
| party | `additionalInsured` | policy | endorsement |
| person | `adjustsFor` | organization | delegation |
| organization | `administersFor` | organization | delegation |
| party | `adverseTo` | party | pleading |
| organization | `affiliatedWith` | organization | corporateRecord |
| party | `appoints` | firm | appointment |
| person | `approvedTransfer` | lot | approval |
| person | `assignedCounsel` | firm | assignment |
| person | `billingLawyer` | party | staffing |
| firm | `carrierPanelMember` | organization | panel |
| party | `claimantAgainst` | party | pleading |
| person | `clientOriginator` | party | creditPlan |
| firm | `conflictClearedFor` | party | conflictReview |
| party | `conflictsWith` | party | conflictReview |
| party | `consentGiven` | party | consent |
| firm | `controlsReservedIssue` | party | assessment |
| person | `counselFor` | party | engagement |
| firm | `coverageCounsel` | party | engagement |
| organization | `defendsUnderReservation` | party | response |
| party | `defenseErodesLimit` | policy | policy |
| organization | `deniedCoverage` | party | coverageDecision |
| party | `directsDefense` | firm | authority |
| party | `disputedBalance` | lot | objection |
| organization | `disputedCoverageIssue` | party | reservation |
| party | `dutyToCooperate` | organization | determination |
| organization | `dutyToDefend` | party | determination |
| organization | `dutyToIndemnify` | party | determination |
| person | `employedBy` | organization | employment |
| firm | `ethicalWallFor` | party | accessReview |
| policy | `excessOf` | policy | priority |
| party | `exposureAboveLimits` | policy | assessment |
| firm | `formerClient` | party | history |
| party | `fundedLot` | lot | receipt |
| party | `fundsDefense` | party | funding |
| lot | `heldFor` | party | ledger |
| party | `indemnifiesByContract` | party | contract |
| firm | `independentCounsel` | party | engagement |
| party | `independentReviewRequired` | party | conflictReview |
| party | `informedConsent` | firm | consent |
| party | `insuredForClaim` | policy | coverageDecision |
| party | `insuredPreference` | firm | instructions |
| policy | `issuedBy` | organization | policy |
| party | `jointDefenseMember` | party | agreement |
| firm | `jointDefenseReview` | party | conflictReview |
| party | `layerExhausted` | policy | determination |
| person | `matterOriginator` | party | creditPlan |
| party | `mayInstruct` | firm | authority |
| party | `mayNegotiate` | party | authority |
| party | `mayReceive` | firm | releaseReview |
| party | `maySettle` | party | authority |
| party | `mustConsent` | party | authority |
| firm | `mustReportTo` | party | reporting |
| party | `namedInsured` | policy | policy |
| person | `officerOf` | organization | corporateRecord |
| party | `owesDeductible` | organization | policy |
| party | `ownsBalance` | lot | agreement |
| party | `paidInvoice` | firm | invoice |
| firm | `personalCounsel` | party | engagement |
| organization | `policyBrokerFor` | party | brokerRecord |
| party | `policyholder` | policy | policy |
| party | `positionAdverse` | party | assessment |
| policy | `primaryTo` | policy | priority |
| firm | `privilegeReview` | party | privilegeReview |
| organization | `processesFor` | firm | processorAgreement |
| party | `refundRecipient` | lot | refundReview |
| party | `reimburses` | party | funding |
| person | `relationshipPartner` | party | staffing |
| firm | `represents` | party | engagement |
| person | `representsOrganization` | organization | engagement |
| party | `requestedDefense` | organization | tender |
| person | `researchFor` | party | workRecord |
| organization | `reservedRights` | party | reservation |
| person | `responsibleLawyer` | party | staffing |
| party | `retains` | firm | engagement |
| party | `retentionSatisfied` | policy | funding |
| party | `seeksAdditionalStatus` | policy | tender |
| party | `settlementDemand` | party | demand |
| party | `settlementOffered` | party | offer |
| party | `subrogationAgainst` | party | recovery |
| person | `supervises` | person | staffing |
| person | `timekeeperFor` | party | timeRecord |
| party | `waiver` | firm | waiver |

## How to extend

Check the pinned standard first. Preserve an existing identifier and the precise original meaning. Add a local relationship only when its direction, actor types or proof obligations would otherwise be lost. Specify the scope, permitting evidence, review owner, conflict behavior and a plausible counterexample. Add at least one positive case and one near miss. Check old exports and both directions of any crosswalk. Keep changes provisional until human review.
