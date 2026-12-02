# Phase 4 Customer Interview Pack

No interviews were conducted in Phase 4. The following neutral guide is prepared for future validation.

## Owner questions

1. Tell me about the last time you used a remote vehicle function. What did you expect to happen?
2. How did you know whether the request was sent, accepted, completed or still pending?
3. Have you ever repeated a command because the first result was unclear?
4. What did the app show, and what did the vehicle actually do?
5. What timestamp, age or source information would have helped?
6. What would make a receipt untrustworthy or annoying?
7. Would you prefer a clear “unknown” state over a possibly stale answer?
8. What did you do when the vehicle was offline or the network was unavailable?
9. Did you contact support? What evidence did support request?
10. Which actions must never be automated or inferred?

## Product-manager questions

1. Which remote-function contacts are most expensive or repetitive?
2. Do you have request IDs, backend acknowledgements, vehicle acknowledgements and observed-state timestamps?
3. Which signals have documented freshness policies?
4. How are duplicate commands and timeouts correlated today?
5. Which model/software/market variants lack the same semantics?
6. What existing feature already addresses this problem?
7. What would be the smallest pilot and success metric?
8. Who owns the event ledger and who owns customer wording?
9. What privacy, cybersecurity and safety reviews are mandatory?
10. What would cause you to reject the feature?

## Customer-support questions

1. How often do customers ask whether a command actually worked?
2. How often are cases reopened because app and vehicle state disagree?
3. What evidence is typically missing at first contact?
4. Can agents distinguish backend acceptance from vehicle execution?
5. Which workarounds are safe to recommend?
6. What would a support-ready receipt need to contain?
7. How do you handle stale or conflicting telemetry today?

## Walkthrough protocol

Use synthetic traces only. Test remote lock, delayed climate acknowledgement, stale status, offline vehicle, duplicate command, conflicting telemetry and unknown execution outcome. Randomize wording and include positive counterexamples. Measure comprehension, time to next action, duplicate retry intent, evidence completeness and confidence before/after.

## Pass criteria

- 80% correctly distinguish requested, acknowledged, stale and unknown.
- 30% reduction in support-case preparation or duplicate-command confusion.
- One named owner accepts a permitted read-only event contract.
- No participant interprets the receipt as a safety or roadworthiness guarantee.
