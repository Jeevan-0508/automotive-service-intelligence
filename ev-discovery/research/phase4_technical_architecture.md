# Phase 4 Technical Architecture

## Architectural decision

State Receipt Lite should be an evidence plane around an OEM-controlled command plane. It must not issue vehicle commands, diagnose safety-critical faults or infer physical execution from backend acceptance.

```text
User intent
  -> command submission attempt
  -> backend acknowledgement
  -> vehicle acknowledgement
  -> observed vehicle state
  -> freshness/conflict evaluation
  -> safe next action
```

Each lane is independent. A missing lane must remain missing.

## State model

| Dimension | Values |
|---|---|
| Intent | recorded |
| Submission | not_submitted, submitted, uncertain, rejected |
| Backend | unknown, accepted, queued, rejected, expired |
| Vehicle | unknown, received, accepted, executing, rejected, completed |
| Observation | fresh, aging, stale, unavailable, conflicting |
| Next action | typed conservative action plus explanation |

User-facing projections should distinguish Requested, Backend accepted, Vehicle acknowledgement pending, Vehicle acknowledged, Effect observed, Stale, Unknown, Conflicting and Explicitly failed.

## Timestamp model

Use separate UTC RFC 3339 fields: `intent_at`, `submitted_at`, `backend_ack_at`, `vehicle_ack_at`, `observed_at`, `received_at`, `evaluated_at`, and `expires_at`/`max_age`. `observed_at` and `received_at` must never be collapsed.

Freshness is field-specific:

`age = evaluation_time - observed_at`

The system may call a signal fresh, aging, stale or unknown only under a documented OEM/provider policy. There is no universal safe age for all vehicle signals.

## Failure cases

| Failure | Correct behavior | Safe action |
|---|---|---|
| Vehicle offline | Backend may be accepted; vehicle acknowledgement unknown; observation stale/unavailable | Do not blindly retry; use local controls only when safe |
| Delayed acknowledgement | Keep pending with timestamps | Query original receipt; avoid duplicate command |
| Duplicate command | Idempotency key returns existing receipt | Show already requested; require explicit retry |
| Network failure before send | Intent recorded; submission not submitted | Tell user it was not sent |
| Timeout after send | Submission uncertain | Reconcile by request ID/idempotency key |
| Conflicting telemetry | Preserve sources and display conflicting | Manual verification or support; no silent newest-wins |
| Stale state | Show value, age and reason | Treat as unknown for safety-sensitive decisions |
| Explicit negative acknowledgement | Mark rejected/failed | Route to documented support/fallback |

## Minimum data contract

Opaque receipt and intent IDs; pseudonymous target; command type; redacted parameter summary; intent and submission outcome; provider request ID; idempotency key; backend and vehicle acknowledgement; observed value/source/time; received time; freshness policy; conflict flag; safe-next-action code; consent reference; schema version and retention class.

Not required by default: VIN, precise location, raw tokens, digital keys, continuous telemetry, full diagnostics or payment credentials.

## Security and regulatory boundary

Use least-privilege authorization, authenticated/signed events, replay protection, encryption, RBAC, tenant isolation, audit logs, redaction, consent provenance and explicit retention/deletion. Fail closed when authenticity or freshness is unknown.

Relevant constraints include GDPR/ePrivacy, EU Data Act, UN R155/R156, ISO/SAE 21434, ISO 26262 where safety claims arise, EN 301 549 for app accessibility and RFC 3339 for timestamps. This is not a compliance determination.

Standards and prior art include [COVESA VSS](https://covesa.global/project/vehicle-signal-specification/), [VISS](https://covesa.global/project/vehicle-information-service-specification/), [Smartcar signals](https://smartcar.com/product/signals), [Mercedes Vehicle Status API](https://developer.mercedes-benz.com/apis/vehicle_status/docs), [OCPP](https://openchargealliance.org/protocols/ocpp-protocols/) and [OCPI](https://ocpi-protocol.com/downloads/). These show integration patterns, not access authorization or patent clearance.

## Critical technical blockers

1. No confirmed OEM event ledger or command-correlation contract.
2. No universal freshness policy.
3. No universal idempotency guarantee.
4. No agreed authoritative source for conflicts.
5. Unresolved privacy/legal role model.
6. Safety risk if users interpret a receipt as “safe to drive” or “vehicle secure.”

**Technical conclusion:** synthetic/manual demonstration is feasible; production integration is not yet justified.
