# Phase 5 technical feasibility and data boundary

## Recommended prototype boundary

Prototype only the workshop symptom diary / intermittent-fault evidence recorder using synthetic data and user-provided files. Do not connect to a vehicle, OEM API, DMS, telematics account or diagnostic interface.

### Minimum data model

`case_id`, customer-supplied vehicle identifier (optional), symptom text, occurrence timestamp and timezone, location (optional), operating conditions, frequency, dashboard wording, media attachment references, consent/retention choice, submitted_at, last-edited-at, recipient/workshop, and an uncertainty label.

The system should preserve the difference between:

- what the driver says happened;
- what was submitted to the workshop;
- what the technician observed;
- what repair work was recorded; and
- what remains unverified.

## Safe architecture

`User capture → local draft → explicit consent → shareable evidence packet → workshop review → optional manual outcome entry → export/audit record`

No automated diagnosis, safety advice, warranty adjudication, remote command or claim that a symptom is reproducible. Photos, videos and audio should be optional, size-limited, malware-scanned and access-controlled. Delete/export controls must be visible.

## Production integration path (hypothesis)

1. Manual export/import and email or portal handoff.
2. Buyer-approved DMS attachment or case-link integration.
3. Optional authorized vehicle data import only where a named OEM/workshop buyer has a lawful, documented contract.

No proprietary API access was used or claimed. High Mobility, Smartcar and Enode are possible partner categories, but their public pages do not establish coverage, permission, freshness or commercial availability for this use case.

## Reliability and failure handling

- Offline capture: save locally and mark not yet shared.
- Duplicate submission: immutable case ID and version history.
- Conflicting customer/technician accounts: retain both statements with role and timestamp; do not silently merge.
- Missing media: show incomplete packet and allow text-only submission.
- Clock mismatch: preserve source timezone and distinguish device time from server receipt time.
- Unknown outcome: label `unverified`; never infer repair success.

## Security, privacy and regulatory constraints

GDPR lawful basis, data minimisation, purpose limitation, access/deletion/export rights, processor contracts, retention limits, and child/passenger privacy must be designed with the buyer’s counsel. Vehicle identifiers, location and media can be personal data. Threat model account takeover, malicious media, link forwarding, impersonated workshop recipients and unauthorized case access. Automotive cybersecurity and software-update rules may become relevant if the feature later imports vehicle data or influences service decisions. This document is not a compliance determination.

## Feasibility verdict

Manual-first evidence capture is technically feasible without privileged infrastructure. OEM-grade repair verification, OTA incident correlation, warranty adjudication and remote command receipts are not feasible as an independent prototype without buyer-owned systems and contracts.
