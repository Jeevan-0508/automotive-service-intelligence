# Top 20 Overlooked EV Problems — Phase 2

These are problem statements, not product claims. Scores are directional prioritization from the evidence ledger, not market-size estimates.

| Rank | Problem | Evidence cluster | Why it remains overlooked |
|---:|---|---|---|
| 1 | Cross-owner charging incident handoff | CL-SUPPORT-01, CL-CHARGE-01 | Every system records part of the incident; no neutral handoff record |
| 2 | Digital-key activation and handover failure | CL-DIGITAL-KEY-01 | Responsibility is ambiguous across phone, account, vehicle and key hardware |
| 3 | App says command succeeded while vehicle did not acknowledge | CL-CLIMATE-01, CL-SYNC-01 | Remote-control UX often hides acknowledgement and freshness |
| 4 | OTA update changed a working workflow without a clear rollback path | CL-OTA-01 | Release notes rarely map to the owner's actual workflow |
| 5 | Ownership transfer leaves keys, profiles, data or service state unclear | CL-OWNERSHIP-01 | Seller, buyer, OEM, dealer and finance records are split |
| 6 | Vehicle service evidence is not portable across buyers and dealers | CL-SERVICE-01 | History services are incomplete or not authoritative |
| 7 | Charging receipt, roaming record and bank transaction disagree | CL-RECEIPT-01 | The payer does not know which record is authoritative |
| 8 | App/account migration silently removes charging or vehicle history | CL-SYNC-01 | Migration regressions look like missing data rather than a support event |
| 9 | Remote climate request is delayed or blocked by an undocumented precondition | CL-CLIMATE-01 | A generic error gives no safe next action |
| 10 | Parking sensors or camera warnings are not explainable in context | CL-PARKING-01 | Drivers cannot distinguish sensor obstruction, software state and real obstacle |
| 11 | Driver-assistance alert is too opaque to support safe correction | CL-DASHBOARD-01, CL-HMI-01 | Repeated warnings do not teach the owner what changed |
| 12 | Accessibility needs are not represented as structured, fresh charger data | CL-ACCESS-01 | A binary accessible label hides reach, slope, lighting and cable geometry |
| 13 | Charger cable reach and inlet orientation are unknown before arrival | CL-ACCESS-01, CL-FIT-01 | Static connector metadata does not describe the physical site |
| 14 | Fleet operator cannot prove why an EV was unavailable | CL-FLEET-01 | Telematics, access control, charging and maintenance logs are separate |
| 15 | Key-tag or credential failure blocks a delivery workflow | CL-FLEET-01, CL-DIGITAL-KEY-01 | Convenience failures become operational downtime |
| 16 | Vehicle state is stale when a driver is deciding whether to depart | CL-SYNC-01, CL-CLIMATE-01 | The app does not expose last-known time and confidence clearly |
| 17 | Support asks for the same screenshot, VIN and timestamp repeatedly | CL-SUPPORT-01 | Evidence is not packaged with provenance at first contact |
| 18 | A station appears available but the relevant connector is unusable | CL-CHARGE-01, CL-SYNC-01 | Availability is reported at station level, not connector/session level |
| 19 | A failed update or service campaign is not connected to the owner's symptoms | CL-OTA-01, CL-SERVICE-01 | OEM notices and owner reports live in separate systems |
| 20 | The owner cannot tell whether a problem is temporary, local or systemic | CL-OTA-01, CL-SUPPORT-01, CL-SYNC-01 | No shared incident timeline joins vehicle, app and provider evidence |

The strongest commercial candidates are #1 and #6, but they have opposite buyer profiles: #1 needs a CPO/MSP/OEM handoff partner; #6 needs a dealer, warranty, marketplace or fleet buyer.
