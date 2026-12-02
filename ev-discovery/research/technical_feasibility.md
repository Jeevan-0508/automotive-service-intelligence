# Technical Feasibility

## Minimal evidence-bundle architecture

1. Capture user-visible state locally with timestamp and consent.
2. Resolve station/EVSE/connector identity from the chosen provider and public registry.
3. Pull authorized vehicle state only when available; keep per-field freshness.
4. Pull CPO/MSP session or CDR evidence only through approved provider/roaming access.
5. Classify the incident using a conservative taxonomy such as ChargeX MRECs, without pretending to have the underlying diagnostic truth.
6. Route the bundle to the party that owns the next action and provide a safe alternative charger or human support path.

## Feasibility boundary

Independent features can normalize public station metadata, store local evidence, show freshness, and generate a support bundle. User-authorized integrations can add vehicle state. CPO/MSP cooperation is required for live EVSE/session details, remote resets, CDRs, and reliable billing evidence. OEM cooperation is required for broad vehicle signals, diagnostics, and commands. Hardware changes are not required for an advisory evidence feature, but field validation may need instrumented test sessions.

The feature must degrade safely when any source is missing: show `unknown`, source, age, and confidence; never infer that a charger is available or a vehicle is ready from stale partial data.
