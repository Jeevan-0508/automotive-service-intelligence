# Phase 2 Adversarial Audit

## Scope

Phase 2 attempted to falsify the first conditional recommendation by adding 44 non-charging owner observations, expanding multilingual coverage, challenging CHARGE//RESOLVE against enterprise platforms and network/OEM support, and expanding patent/prior-art review. The evidence remains observational and non-representative.

## Concept comparison

| Concept | Existing coverage found | Remaining wedge | Phase 2 decision |
|---|---|---|---|
| Broad CHARGE//RESOLVE | Driivz, AMPECO, Monta, GreenFlux, Virta, Last Mile Solutions, EV Connect, ChargePoint, Hubject, ChargeX and OEM/CPO support cover major pieces | Cross-owner evidence portability only | **NO GO as framed** |
| Narrow cross-network incident handoff | No verified neutral, customer-owned bundle across vehicle/CPO/MSP/payment | provenance, timestamps, confidence, owner routing, safe fallback | **CONDITIONAL GO 70/100** |
| Service/repair/OTA evidence passport | OEM service portals, dealer records and vehicle-history products cover pieces | portable user-authorized evidence for a named buyer | **CONDITIONAL GO / INVESTIGATE 59/100** |
| Explainable charging cause/next action | ChargeX taxonomy and operator diagnostics | cross-network explanation with uncertainty | **PIVOT 56/100** |
| Cross-roaming receipt/tariff reconciliation | provider invoices, CDRs and price tools | portable dispute packet and source precedence | **PIVOT 57/100** |
| Departure-readiness confidence | OEM scheduling and preconditioning | exception/freshness confidence | **PIVOT 54/100** |
| Physical fit/accessibility confidence | guidance, maps and prior art | fresh structured geometry and individual needs | **NO GO / DEFER 44/100** |

## Feasibility matrix

| Data / capability | No integration | Public data | User-authorized vehicle | CPO partnership | Full OEM |
|---|---|---|---|---|---|
| Station identity and static connector metadata | partial, user entry | feasible for Germany/EU baseline | not needed | improves freshness | not needed |
| Live station status | stale/manual only | limited and inconsistent | not sufficient | feasible for partner network | optional |
| Charging session state and error | screenshot/manual evidence | generally unavailable | sometimes available by vehicle API | feasible inside partner network | strongest but siloed |
| Receipt/CDR/tariff reconciliation | manual upload | partial public tariffs | not sufficient | feasible with MSP/CPO export | optional |
| Digital-key state | checklist only | not available | usually OEM-controlled | not relevant | required for authoritative state |
| OTA version and symptom correlation | user-entered | release notes only | feasible where API exposes version | not relevant | strongest |
| Service/repair/ownership history | document upload | incomplete third-party records | user-authorized export required | dealer/warranty partner | strongest |
| Remote vehicle or charger action | prohibited | impossible | safety and consent gate | partner scope only | OEM/CPO scope only |
| Accessibility geometry | user reports | static site data | not sufficient | site survey/CPO data | optional |
| Fleet availability reason | manual logs | unavailable | fleet telematics consent | fleet/CPO integration | OEM optional |

## Commercial red-team

The broad concept has no defensible initial buyer: operators already have internal tooling, while consumers cannot grant universal access. The narrow handoff has a plausible buyer only where support cost or dispute cost is measurable. The passport has a clearer buyer hypothesis but must prove that a dealer, warranty administrator, marketplace or fleet operator will pay for an evidence export and not simply request an OEM record.

## Required gates

1. Conduct 15–20 neutral interviews and 3–5 controlled incident walkthroughs.
2. Obtain one CPO/MSP/OEM answer confirming the minimum read-only evidence contract.
3. Measure routing accuracy, repeat-contact reduction, evidence completeness and time to owner.
4. For the passport, secure one named buyer and a permitted sample export.
5. If single-network support resolves the test cases with low effort, choose NO GO or a provider-internal pivot.

## Verdict

**CONDITIONAL GO** for validation of the narrow cross-network handoff. **NO GO** for universal CHARGE//RESOLVE. **CONDITIONAL GO / INVESTIGATE** for the non-charging passport only as a buyer-led pivot.
