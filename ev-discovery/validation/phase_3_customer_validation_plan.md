# Phase 3 Customer Validation Plan

## Objective

Test whether State Receipt Lite, Workshop Symptom Diary and Ownership Handover Privacy Receipt reduce a measurable customer or service burden compared with current OEM/dealer flows.

## Sample

- 15–20 neutral interviews: at least 8 German OEM owners, 4 ICE/hybrid owners, 4 EV owners, and 3 dealers/service or fleet participants.
- Include satisfied users and positive counterexamples; do not recruit only complaint posters.
- Run 3–5 controlled walkthroughs using synthetic event traces and anonymized documents.

## Walkthrough tasks

1. Send a remote climate/lock/status request, inject delayed and contradictory acknowledgements, and ask the participant what they believe happened.
2. Complete a digital-key recovery path with a failed pairing step and a physical-key fallback.
3. Capture an intermittent workshop symptom with time, conditions, media and version, then assess whether a service advisor can act without repeated questioning.
4. Complete a used-vehicle handover and identify what data, profiles and keys should be revoked or retained.
5. Compare a charging incident packet against the existing single-network support flow.

## Pass thresholds

- State Receipt: 80% of participants correctly distinguish requested, acknowledged, stale and unknown states.
- Workshop diary: 30% reduction in time to produce a service-ready case and 80% required-field completeness.
- Handover receipt: 90% of expected lifecycle items identified without exposing raw keys or credentials.
- Charging handoff: 90% correct next-owner routing and 30% reduction in evidence-assembly time in controlled cases.
- Commercial gate: one named OEM, dealer, warranty, fleet or CPO buyer agrees to a permitted pilot data contract.

## Automatic no-go or pivot

Pivot to a provider-internal workflow if existing support resolves cases faster. Stop if the feature requires unsafe commands, cannot distinguish stale data, or has no measurable owner workload reduction.
