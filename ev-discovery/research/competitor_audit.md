# Competitor Audit

## Already adequately covered — reject broad versions

- Generic EV map/dashboard: ABRP, PlugShare, OEM route planners and charging maps cover discovery and route planning (SRC-033–034).
- Basic charge scheduling and preconditioning: Hyundai, VW, Audi, Tesla, Kia, Wallbox and others document these features (SRC-010–015 and red-team memo).
- Basic network-specific receipts/history: IONITY, Fastned, Aral pulse, MB.CHARGE, Porsche and Škoda provide variants (SRC-017–021).

## Solved but poorly or narrowly implemented — investigate

- Charge failure diagnostics: ChargeX provides a proposed taxonomy and providers have network-specific tools, but consumer-facing cross-network explanations remain unverified (SRC-003, SRC-023).
- Support handoff: ChargePoint, EVgo, Tesla, IONITY and EnBW accept reports or provide support, but each is bounded by network ownership. Roaming disputes still ask the driver to assemble evidence.
- Price/receipt reconciliation: Chargeprice and provider histories help, but multi-provider invoice ownership, stale tariffs and non-exportable histories remain.

## Red-team conclusion

The concept must be narrowed to the ownership transition and evidence bundle. It should not claim to diagnose every failure or guarantee a successful charge.

## Phase 2 enterprise and network challenge

| Competitor / layer | Customer-facing or enterprise | What is already covered | Residual gap relevant to the research concept |
|---|---|---|---|
| Driivz | Enterprise | Operations management, incident handling, network optimization and remote actions within managed fleets | Cross-network evidence transfer for a driver outside the operator's control |
| AMPECO | Enterprise | Remote management, monitoring, maintenance and ticket workflows | Neutral handoff across CPO/MSP/OEM/payment ownership |
| Monta | Enterprise plus driver platform | Control, AI-assisted optimization, status and incident surfaces | Independent provenance when the incident spans roaming or OEM state |
| GreenFlux / Last Mile Solutions | Enterprise | CPO/MSP platform, roaming and support capabilities | Portable, user-authorized evidence package across providers |
| Virta / EV Connect / ChargePoint | Network or MSP | Station status, error states, support, receipts and recovery within network scope | A common customer-owned incident record that survives network boundaries |
| Hubject | Roaming infrastructure | eRoaming access and process monitoring | Does not itself become a neutral consumer evidence custodian |
| ChargeX | Government/industry technical program | Minimum error/responsibility taxonomy and test infrastructure | Taxonomy is not proof of universal customer-facing diagnosis or routing |
| IONITY, EnBW, Tesla, BMW Charging, Mercedes me Charge, Elli/VW | OEM/CPO/network | Support, app troubleshooting, charging history, fallback and escalation | Cross-brand ownership determination and evidence continuity |

**Phase 2 verdict:** broad CHARGE//RESOLVE is a duplicate-risk concept. A narrow read-only incident handoff can still be investigated only if it reduces customer effort across owners and does not compete with controlled-network diagnostics.
