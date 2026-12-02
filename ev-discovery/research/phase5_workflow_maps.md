# Phase 5 workflow maps and buyer boundaries

## A. Workshop symptom diary / intermittent-fault evidence recorder

`Driver notices symptom → structured pre-visit capture → advisor triage → technician review → inspection/repair → test result → customer handoff → warranty/lease record`

Minimum useful record: vehicle identifier supplied by the customer, symptom wording, occurrence time, location, operating conditions, photos/video/audio where appropriate, frequency, dashboard text, whether the symptom disappeared, and consented contact details. The feature must not diagnose, recommend unsafe action, or adjudicate warranty.

Likely owners: dealer service product, independent workshop software, service operations, warranty administration. Success measures: intake completeness, advisor minutes, first-visit resolution, repeat explanations, repeat visits, time-to-triage and rework.

## B. Repair outcome verification

`Repair order opened → customer symptom linked → work performed → post-repair confirmation → evidence of remaining symptom → closure or return visit`

The repository has only proxy evidence for this workflow. A real pilot requires repair-order linkage and outcome data. Without a named buyer and access to those records, this remains a hypothesis.

## C. Software-update incident tracking

`Update offered → version/setting change recorded → incident capture → recovery or dealer escalation → post-update verification → fleet/OEM quality feedback`

Strong owner-ledger signal exists, but an authoritative version and rollout history is usually proprietary. A safe prototype can use user-provided screenshots and timestamps; a production feature needs OEM software-quality sponsorship.

## D. Warranty evidence preparation

`Claim intake → customer evidence packet → technician/warranty review → missing-evidence request → adjudication → decision and audit trail`

Potential value is in completeness and traceability, not in making the warranty decision. Privacy, retention, provenance and regional warranty rules require buyer approval.

## E. Vehicle software/configuration recovery

`Unexpected setting or profile change → before/after record → authorized recovery steps → confirmation → escalation if not restored`

This is a possible extension of A only when evidence-only and non-safety-critical. It is not a standalone recommendation because OEM apps and service tooling already cover parts of it.

## Buyer/workflow fit

| Buyer | Current pain hypothesis | Valuable output | Main blocker |
|---|---|---|---|
| Independent workshop | Incomplete, repeated symptom explanations | Structured intake packet | Must be faster than phone/email and fit existing process |
| Authorized dealer | Better triage before appointment | Reviewable symptom/evidence timeline | DMS/OEM workflow and privacy integration |
| Warranty administrator | More complete, traceable evidence | Claim-ready packet with provenance | Rules, retention and liability |
| Fleet/leasing operator | Downtime and handover attribution | Case timeline and status export | Telematics, consent and multi-party ownership |
| OEM software quality | Field incident reproduction | User-provided incident packet | Proprietary version/telemetry access |
| Customer support | Fewer repeated explanations | Shareable case summary | Must avoid false certainty and duplicate systems |
