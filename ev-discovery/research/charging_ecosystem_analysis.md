# Charging Ecosystem Analysis

Charging is a chain, not a single system:

`vehicle/BMS → connector/adapter → EVSE → CSMS/CPO → roaming/MSP → payment/invoice → OEM/app/support`

OCPP is primarily charger-to-central-system communication; OCPI supports locations, tariffs, sessions, CDRs, status, remote actions and smart charging; ISO 15118 governs local EV–EVSE communication and certificate/Plug & Charge use cases (SRC-037–038 and data memo). None is a universal consumer-facing truth layer.

The charge ecosystem now has many partial solutions: OEM route planning and preconditioning, network-specific auto-authentication, app receipts, community reviews, price comparators, and operator support. The unresolved handoff appears when a session fails or states disagree. A minimal useful bundle would include timestamp, station/EVSE/connector ID, authorization method, vehicle/app state, CPO status/error if available, energy/meter/receipt data if available, user-visible symptom, and next-owner routing. Every field must retain provenance and freshness.
