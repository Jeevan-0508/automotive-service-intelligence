# Architecture and integration boundary

## Current demonstration

Static HTML, CSS and JavaScript with synthetic in-memory data. No backend, persistence, authentication, vehicle access, DMS, telematics, diagnostic interface, OEM API or external service is used.

## Conceptual future boundary

`Customer-provided record → consent gate → workshop review → technician observation → outcome label → management aggregate`

Any production implementation would require buyer-owned identity, storage, access control, retention, DMS/workshop integration, incident handling, and legal review. No proprietary API is assumed.

## Explicit non-goals

Automated diagnosis, repair advice, safety conclusions, warranty adjudication, remote commands, service-history replacement, and claims of integration readiness.
