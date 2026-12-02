# Phase 3 Micro-Innovation Audit

## Evidence boundary

The owner ledger now contains 150 observations: 75 from Phase 1/2 and 75 new Phase 3 observations focused on non-charging workflows. They are public, anecdotal and non-representative. No proprietary vehicle API, credential, command, field test or partner confirmation was used.

## Incumbent and prior-art challenge

| Finalist | Existing OEM implementation | Third-party/supplier/open-source/academic challenge | Recent counterevidence | Remaining wedge |
|---|---|---|---|---|
| State receipt | Mercedes documents consent-based vehicle status patterns; VW and other OEMs expose remote status and commands | Smartcar and fleet platforms expose consented signals; COVESA VSS provides normalization; remote-status and diagnostic patents exist | OEM updates improve status but still do not guarantee visible freshness/acknowledgement semantics | A small, app-native receipt that distinguishes requested, acknowledged, stale and unknown |
| Digital-key recovery state machine | BMW Digital Key, Mercedes and VW provide digital-key flows | CCC Digital Key, Apple/Google Wallet, NFC/UWB suppliers and digital-key patents | Audi service bulletins and owner reports show deletion/activation failures still occur | OEM-specific recovery evidence and safe escalation, not a universal key manager |
| Workshop symptom diary | Dealer scheduling, service portals and digital service records exist | Bosch Connected Repair, ZF repair workflows, MASHINA/MyGarage, maintenance-record research and diagnostic-questionnaire prior art | Intermittent fault reports still arrive without conditions, timestamps or media | Structured pre-visit evidence that improves first-visit resolution |
| Handover privacy receipt | VW, BMW and Mercedes manage users, keys and connected services; Mercedes DSB and Porsche history centralize records | Privacy4Cars-like products, CCC key transfer, vehicle privacy research and transfer patents | Owner evidence shows former accounts, keys and locations persist or transfer slowly | Proof of revocation, deletion and receiver acknowledgement for a named handover |
| Service/repair/OTA passport | Mercedes Digital Service Booklet and Porsche digital maintenance history | Vehicle-history services, Bosch/ZF, BCVehis research, maintenance-book apps and patents | Porsche notes historical records before April 2025 cannot be added retroactively | Buyer-specific export with completeness and provenance labels, not generic history |
| Capability explanation card | OEM apps and stores already encode market, model, equipment and subscription rules | Smartcar/Enode coverage matrices, Bosch app platforms, Home Assistant integrations, adaptive configuration patents | Mercedes Digital Extras are vehicle/market/subscription dependent | Explain why a feature is unavailable and route support without attempting activation |
| Fleet unavailability packet | Geotab, Samsara, OEM fleet tools and maintenance portals | ZF/Bosch fleet/service workflows, academic maintenance monitoring, BMW fleet-reporting prior art | Fleet case studies still show manual fallback and downtime investigation | Portable reason/evidence packet, not another fleet dashboard |
| Charging incident handoff | IONITY, EnBW, Tesla, MB.CHARGE, ChargePoint; Driivz, AMPECO, Monta, Virta, GreenFlux and Hubject | ChargeX, OCPP/OCPI, OCPP DebugKit and extensive charging patents | Controlled-network support is strong; cross-owner handoff remains uncertain | Partner-owned, read-only evidence packet only |

Public documentation supports the existence of these implementations and standards, not universal availability or the quality of every workflow. Examples: [Mercedes Vehicle Status API](https://developer.mercedes-benz.com/apis/vehicle_status/docs), [BMW Digital Key](https://www.bmw.de/de/digital-services/bmw-digital-key.html), [Audi OTA](https://www.audiusa.com/en/over-the-air/software-updates/), [CCC Digital Key](https://carconnectivity.org/digital-key/), [UNECE R156](https://unece.org/transport/documents/2021/03/standards/un-regulation-no-156-software-update-and-software-update), [COVESA VSS](https://covesa.global/project/vehicle-signal-specification/), [Smartcar](https://smartcar.com/product/signals).

## OEM integration feasibility matrix

| Feature | No integration | Public data | User-authorized vehicle data | OEM app/backend | Dealer/service partner | Full vehicle integration | Minimum data |
|---|---|---|---|---|---|---|---|
| State receipt | Synthetic/manual event | Public outage/release timestamps | Optional read-only status | Required for authoritative acknowledgement | Optional case acknowledgement | Not required | value, source, observed time, request ID, acknowledgement, freshness |
| Digital-key recovery | Decision tree only | support docs | usually insufficient | key/profile lifecycle events | identity verification/reset outcome | prohibited in prototype | device/OS, vehicle software, lifecycle stage, last success, fallback |
| Workshop symptom diary | fully useful | known bulletins | optional DTC/version | optional enrichment | appointment/work-order ID | not required | symptom, time, conditions, media, version, appointment |
| Handover privacy receipt | synthetic checklist | public guidance | user-authorized export | authoritative revocation/deletion status | handover receipt and service history | prohibited in prototype | profiles, keys, services, wipe/export/revocation status, timestamp |
| Service passport | uploads only | incomplete history | signed user export | OEM service/OTA events | dealer/warranty records | not required | signed event, source, time, odometer/version, consent, recipient |
| Capability card | synthetic matrix | public catalogue | optional VIN/model | entitlement/configuration catalogue | dealer eligibility escalation | not required | model, market, software, hardware, entitlement, reason code |
| Fleet reason packet | CSV/manual | station context | consented telematics | fleet event feed | work-order linkage | not required | pseudonymous asset, heartbeat, reason, time, role |
| Charging handoff | screenshots/receipt | station registry | optional vehicle state | support acknowledgement | CPO/MSP session/CDR | prohibited in prototype | station/session, time, state, receipt, provider, freshness |

## Safety, privacy and governance constraints

- All prototypes are read-only and use synthetic or user-provided data.
- No raw keys, passwords, recovery codes, VIN exposure, payment tokens or unnecessary precise location should be collected.
- `unknown`, `not available`, stale and false must remain distinct.
- No prototype may claim “safe to drive,” diagnose a safety-critical fault, delete an account, revoke a key, issue a remote command or guarantee charging success.
- Handover, location, accessibility, driving and service data require explicit purpose, consent/legal basis, role-based access, retention and deletion rules.
- OTA work must remain evidence-oriented; update execution is governed by software-update and cybersecurity obligations such as UNECE R156.

## Recommendation

The best Phase 3 flagship is **State Receipt Lite**: a small OEM-app feature that answers “what did I ask, what did the vehicle acknowledge, when was that state observed, and can I still trust it?” It is not a generic dashboard and can be demonstrated without proprietary integration. Production value requires an OEM event ledger, so the decision is **CONDITIONAL GO — OEM pilot validation only**.

The charging incident handoff remains **CONDITIONAL GO** as a partner-validation track. The service passport remains **PIVOT / investigate only with a named buyer**. The strongest supporting prototype is the workshop symptom diary because it can improve service intake without vehicle control.
