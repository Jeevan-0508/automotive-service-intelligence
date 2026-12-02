# Test evidence

## Static checks

- `dist/index.html`, `dist/styles.css` and `dist/app.js` served successfully from a local static server.
- No external runtime dependencies or network calls required by the demo.
- Browser console check returned no errors or warnings during the review.

## Functional checks

- Scenario tabs switched between intermittent fault, repeat repair and warranty evidence.
- Workflow controls switched Capture, Handoff and Manage content.
- Impact sliders updated capacity, illustrative labour value, repeat visits and chart state.
- Employer tabs switched all eight company views.
- Risk detail buttons changed state and accessibility expansion status.
- Employer-specific links resolved to the self-contained HTML briefs under `dist/reports/`.
- The evidence-boundary page resolved under `dist/evidence.html`.
- Tab controls exposed `role="tab"`, `aria-selected`, panel relationships and keyboard navigation after the final correction pass.

## Functional synthetic case-loop checks

- Created a synthetic case and recorded multiple symptom occurrences.
- Added synthetic evidence records without accepting real vehicle or customer files.
- Saved and retrieved the case from browser-local storage.
- Generated a structured technician handoff using `textContent` for the output region.
- Exported a Markdown evidence report locally.
- Recomputed the case digest and displayed changed-content status.
- Deleted the local case and confirmed that no external action was performed.

## Portfolio assets

- `screenshots/01-hero-evidence.jpg`
- `screenshots/02-functional-case-loop.jpg`
- `screenshots/03-technician-handoff.jpg`

The browser export test wrote a synthetic Markdown report to the local Downloads folder; it is not treated as a project evidence source.

These checks demonstrate local workflow behavior only. They do not prove authenticated persistence, secure deletion, attachment security, DMS integration or production readiness.

## Responsive check

- Tested at a mobile-width viewport equivalent to approximately 390px.
- DOM remained readable and body scroll width did not exceed the viewport width.
- Responsive layout rules stack workflow, employer and evidence sections for small screens.

## Business-value limitation

These are software and interaction checks only. They do not prove customer need, employer interest, financial value, safety, regulatory compliance, production readiness or independent industry approval.
