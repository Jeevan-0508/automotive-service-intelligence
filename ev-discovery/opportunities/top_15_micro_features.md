# Top 15 Automotive Micro-Innovation Features — Phase 3

Each feature is designed as one additional capability in an existing OEM app or service workflow. Scores are directional and do not claim market size, patent novelty or freedom to operate.

| Rank | Feature | Problem metric | Minimum data | OEM owner | Prototype path | Decision |
|---:|---|---|---|---|---|---|
| 1 | Vehicle-state freshness and command-result receipt | stale-view rate, duplicate commands, support contacts | value, source, observed time, request ID, acknowledgement, connectivity | Connected services/customer care | Synthetic delayed/out-of-order event replay | GO — OEM pilot only |
| 2 | Digital-key recovery state machine | first-attempt recovery, dealer escalations, fallback-key use | device/OS, vehicle software, lifecycle stage, last successful event | Digital key/security/support | Synthetic pairing, wallet, vehicle and account states | GO — narrow and security-reviewed |
| 3 | Ownership and driver-handover privacy receipt | orphaned-access incidents, handover time | profile/key/service list, revocation/wipe/export status, timestamp | Retail, identity, dealer | Synthetic multi-user handover | GO — privacy/security gate |
| 4 | Workshop-ready intermittent-symptom diary | intake completeness, repeat explanations, first-visit resolution | symptom, timestamp, conditions, media, version, DTC if available | Dealer service/warranty | User-entered diary plus mocked DTC/version | GO — manual-first |
| 5 | VIN/software/market capability explanation card | failed setup attempts, entitlement contacts | model/market/software/entitlement/reason code | Digital product/support | Synthetic compatibility matrix | GO — explanation only |
| 6 | OTA symptom timeline and release-note match | diagnostic time, repeat visits, version completeness | symptom, version, update date, known issue, service event | Software quality/aftersales | Synthetic version/event dataset | PIVOT — evidence timeline only |
| 7 | Buyer-specific service/repair/OTA evidence export | warranty decision time, disputed records | signed events, source, time, odometer, consent, recipient | Dealer/warranty/remarketing | User uploads plus synthetic signed events | PIVOT — named buyer required |
| 8 | Campaign/recall/OTA eligibility explanation | missed campaigns, false dealer visits | VIN/model, campaign, version, completion status, source time | Aftersales/warranty | Mocked catalogue and VIN eligibility | PIVOT — never “safe to drive” |
| 9 | Consent/data-sharing receipt | revocation time, stale-consent rate | scope, recipient, purpose, expiry, activation/revocation | Privacy/identity | Synthetic consent events | PIVOT — OEM ledger required |
| 10 | Fleet unavailability reason packet | downtime, assignment time, reason completeness | asset ID, heartbeat, reason, work order, timestamp, role | Fleet/aftersales | Synthetic event stream | PIVOT — fleet buyer only |
| 11 | Cross-network charging incident evidence packet | routing accuracy, repeat contacts, time-to-ack | station, time, receipt, screenshot, state, provider, freshness | CPO/MSP/OEM support | Manual-first incident replay | PIVOT — partner contract required |
| 12 | Rental handover access receipt | account cleanup failures, handover time | temporary user, key/profile scope, start/end, deletion acknowledgement | Fleet/rental/identity | Synthetic rental lifecycle | INVESTIGATE — partner-specific |
| 13 | Cross-roaming dispute packet | reconciliation time, disputed sessions | CDR, invoice, tariff, currency, source precedence | Fleet finance/MSP | Synthetic invoices and CDRs | PIVOT — not consumer price app |
| 14 | Accessibility/elderly mode setup and teach-back | setup abandonment, support calls, task errors | user-selected needs, screen/voice preferences, task completion | HMI/accessibility/customer experience | Simulated guided flows | INVESTIGATE — avoid medical profiling |
| 15 | Exception-only departure readiness confidence | missed departures, false confidence | departure time, target state, last-known time, schedule conflicts | OEM app/fleet/wallbox | Synthetic delayed telemetry | REJECT broad readiness; keep as subflow |

Competitor and prior-art checks are recorded in `research/phase_3_micro_innovation_audit.md`. The repeated rejection rule is important: an explanatory receipt, evidence packet or ownership handoff is materially different from another dashboard only when it reduces a measurable support or service workload.
