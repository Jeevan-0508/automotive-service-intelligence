# Functional capability register

This register separates what the local showcase actually does from what it represents as a synthetic or future workflow.

| Capability | Status | Evidence / boundary |
|---|---|---|
| Scenario switching | Implemented | Local JavaScript changes the synthetic scenario content. |
| Symptom capture form | Implemented for synthetic data | The browser form records a synthetic case and multiple occurrence records. |
| Technician handoff | Implemented for synthetic data | A structured JSON handoff is generated locally; no real workshop recipient exists. |
| Repeat-repair view | Simulated | No repair-order linkage, matching logic or historical database exists. |
| Warranty evidence view | Simulated | No adjudication, warranty-system integration or claim decision is performed. |
| Impact calculation | Simulated | Browser-side arithmetic uses synthetic inputs and clearly labelled assumptions. |
| Risk disclosure | Implemented | Expandable static explanations are visible in the evidence section. |
| Employer briefs | Implemented as static pages | Eight HTML briefs use public-source links and explicit uncertainty language. |
| Report navigation | Implemented | Relative links resolve within the self-contained `dist` folder. |
| Accessibility semantics | Implemented for the demo controls | Tabs expose roles, selected state and keyboard navigation; this is not a full accessibility conformance audit. |
| Persistence and retrieval | Implemented locally for the demo | `localStorage` saves and retrieves one synthetic case; this is not authenticated or enterprise-grade. |
| Authentication and authorization | Not implemented | No users, roles, sessions or tenant boundary. |
| Attachments and evidence integrity | Implemented as synthetic records | Evidence records receive a local case hash; no binary upload, malware scanning, secure provenance or retention enforcement exists. |
| Evidence report export | Implemented locally | A Markdown evidence report is downloaded from the current synthetic case. |
| Deletion | Implemented locally | The saved browser record is removed; this is not a claim of secure erasure. |
| Vehicle, DMS, telemetry or OEM API integration | Not implemented | No proprietary or live vehicle connection is present or claimed. |

The result is suitable for a capability discussion and controlled concept validation. It is not a production service workflow.
