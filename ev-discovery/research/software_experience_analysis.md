# Software Experience Analysis

Across owner observations, the repeated software defects are: stale status, login/registration loops, filter and station identity errors, app-only payment, session stop failure, ghost sessions, missing notifications, and provider migration regressions. These are narrow defects but can become high-severity when battery is low or a connector is locked.

OEMs increasingly provide charging controls and history, but capability is fragmented by model, software, subscription, country, and partner network. The most valuable software behavior is a clear state model: `reported → authorized → plugged → handshake → energy flowing → interrupted → ended → billed`, with per-state timestamps, source, confidence, and safe next action.

## Phase 2 non-charging expansion

The new owner-observation wave shows the same state-and-ownership problem outside charging:

- **Digital keys:** activation, pairing, Bluetooth/NFC handover, profile selection and phone compatibility fail in ways that leave the owner unsure whether the problem is the phone, app, vehicle, account or key hardware.
- **OTA and app sync:** update failures, missing notifications, stale vehicle state, app login loops and remote-command regressions create a mismatch between what the app says and what the vehicle can do.
- **Climate and departure readiness:** remote preconditioning can be unavailable, delayed or contradictory after updates; a binary success message is unsafe when the car has not acknowledged the command.
- **Ownership transfer and service:** buyers and sellers need a clear record of data wipe, key revocation, service history, warranty status, OTA changes and unresolved campaigns. Existing flows are fragmented by OEM and market.
- **Parking and accessibility:** sensor false positives, phantom braking, charger geometry and cable reach create physical-world uncertainty that software often reduces to an overconfident yes/no.
- **Fleet convenience:** key-tag workflows, location/state dashboards and vehicle availability are valuable, but fleet operators still need reliable exception routing and evidence when a vehicle or access credential fails.

The cross-cutting opportunity is not another dashboard. It is a provenance-preserving event record that shows what was requested, what the vehicle or service actually acknowledged, when the evidence became stale, and which party owns the next action.
