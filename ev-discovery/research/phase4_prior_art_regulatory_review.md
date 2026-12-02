# Phase 4 Prior-Art and Regulatory Review

## Prior art

State Receipt Lite is not standards-novel. Relevant implementations include GM Command History, Nissan explicit command status, Hyundai success/result notifications, Audi timestamped executed actions, Mercedes vehicle feedback, Renault action-status notifications, Porsche vehicle status messages and Toyota Active/Pending/Failed service setup states.

Relevant technical ecosystems include [Smartcar](https://smartcar.com/product/signals), [Mercedes Vehicle Status API](https://developer.mercedes-benz.com/apis/vehicle_status/docs), [COVESA VSS](https://covesa.global/project/vehicle-signal-specification/), [VISS](https://covesa.global/project/vehicle-information-service-specification/), [CCC Digital Key](https://carconnectivity.org/digital-key/), [OCPP](https://openchargealliance.org/protocols/ocpp-protocols/) and [OCPI](https://ocpi-protocol.com/downloads/).

The differentiator is therefore not “command history” or “last updated.” The only remaining hypothesis is a cross-function evidence contract that separates intent, backend acceptance, vehicle acknowledgement, observed effect, freshness, conflict and safe next action.

Patent risk remains material. Existing repository prior art includes charging fault classification, charging-session assistance, remote diagnostics, digital-key transfer, OTA and service-history signals. No patentability, validity, infringement or freedom-to-operate conclusion is made.

## Regulatory and security considerations

- GDPR/ePrivacy likely apply to vehicle identifiers, location, account, telemetry and usage data.
- The EU Data Act may support access to connected-product data but does not guarantee every event or create a GDPR legal basis.
- UN R155/R156, ISO/SAE 21434 and ISO 26262 become more material as the system approaches vehicle control, cybersecurity boundaries, software updates or safety decisions.
- EN 301 549 should guide accessibility of timestamps, uncertainty and color-independent state presentation.
- Retention, deletion, consent withdrawal, ownership transfer, role-based access and audit logging must be specified.

## Regulatory conclusion

A read-only synthetic demonstration is low-risk. Production integration requires specialist privacy, cybersecurity, safety and legal review. These constraints do not prove compliance.
