# Independent quality assurance report

## Review lenses

### Automotive hiring manager

Strength: demonstrates domain framing, service workflow, uncertainty and rejection. Risk: hiring manager still needs an exact role match and candidate-specific delivery evidence. Treatment: use one report and one vacancy per application.

### HR recruiter

Strength: clear synthetic disclosure and readable narrative. Risk: broad positioning or stale vacancy links can block screening. Treatment: role-specific CV headline, language/work authorization and recheck date.

### Program-management director

Strength: phases, dependencies, gates and decision log are visible. Risk: portfolio could look like research without execution. Treatment: emphasize ownership, cadence, trade-offs and what was deliberately not built.

### Product leader

Strength: narrow workflow and explicit user/problem. Risk: no user validation or adoption result. Treatment: label the demo as capability evidence and state the next validation gate.

### Risk director

Strength: adversarial review, source classes and controls. Risk: privacy, safety and integration remain hypothetical. Treatment: show residual risks rather than claiming closure.

### Service-operations manager

Strength: advisor/technician handoff and operational metrics are concrete. Risk: DMS overlap. Treatment: position as workflow improvement and measurement, never replacement.

## Hard gates before external presentation

- [x] Exact vacancy and company context rechecked during the audit; recheck again immediately before an application.
- [x] CV attachment is not embedded in the showcase; local report links and self-contained HTML briefs open.
- [x] Synthetic disclaimer remains visible.
- [x] No fabricated customer, sponsor, interview, outcome or employer claim was added.
- [ ] Language, degree/enrollment and work authorization still require candidate verification.
- [x] Employer-specific reports use official public-source links and label uncertainty.
- [x] Demo works without external services.

## Corrections verified in the final pass

- Static employer briefs and the evidence boundary are served from `dist` without the prior broken relative paths.
- Risk controls expose expandable explanatory text rather than only changing button state.
- Scenario, workflow and employer controls expose tab semantics, selected state and keyboard navigation.
- The chart default and runtime calculation are aligned.

## Open audit limitations

- Source accessibility status, archival state and checked timestamps are not yet structured fields in the source register.
- Severity values still need a documented controlled vocabulary.
- The broader showcase remains a static synthetic demonstration; the case loop adds only browser-local persistence and has no identity, binary attachment storage, DMS integration or production security boundary.
- The new case loop provides browser-local persistence and evidence records, but does not provide binary attachment storage, authenticated access or secure erasure. The destructive delete click was not repeated during final QA after the synthetic case was saved; the implemented control remains visible and documented.

## Verdict

**Suitable as an interview portfolio artifact with role-specific tailoring. Not evidence of commercial validation, production delivery or employer approval.**
