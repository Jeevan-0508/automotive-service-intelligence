# Known limitations register

| ID | Limitation | Consequence | Required next evidence |
|---|---|---|---|
| L-01 | The 150-row owner ledger contains mixed public source types, duplicate clusters and selection bias. | It cannot establish prevalence, market size or customer willingness to pay. | Independent interviews or a governed service-workflow sample. |
| L-02 | A derived access register now records status for the priority vacancy sources and `url_and_date_recorded_not_rechecked` for the remaining source rows; paywall/archive state, HTTP response and snapshot provenance are still not systematic for all sources. | Reproducibility and source freshness remain uneven. | Re-open high-impact sources and replace provisional statuses with source-specific metadata. |
| L-03 | CSV quoting defects found during the audit were repaired and field-count checks now pass for the repaired registers. | The correction is documented, but future edits still require schema validation. | Add automated schema checks before any new release. |
| L-04 | Severity has been normalized in `ev-discovery/validation/owner_observations_normalized.csv`: H/M/H→High, M/L/M→Medium, while C and Positive remain Unclassified because they are context/counterevidence rather than impact bands. | The original values remain authoritative, but comparisons can use the derived bands with the mapping caveat. | Replace legacy codes at source only after researcher review. |
| L-05 | Manufacturer coverage is uneven: a small deep set, a partial set and planned rows. | Coverage is not equivalent to a balanced market audit. | Complete only where a decision depends on the gap. |
| L-06 | The 40-entry competitor register mixes OEM features, suppliers, providers, APIs and prior-art leads. | It is not evidence that 40 products were independently validated. | Normalize entity type, access date, feature status and evidence strength. |
| L-07 | The showcase is static and synthetic. | No claims can be made about persistence, security, adoption, savings, safety or production readiness. | Conduct an authorized manual workflow pilot before implementation. |
| L-08 | Vacancies and eligibility requirements can change. | Employer fit may become stale or fail on language, enrollment, degree or work authorization. | Recheck the exact vacancy immediately before applying. |
| L-09 | Duplicate/dependent evidence is material: 39 owner clusters, 33 reused source IDs, 10 exact-URL groups covering 27 rows, and 133/150 URLs relying on indirect source-family or landing-page references. | Counts cannot be interpreted as independent owner reports or prevalence. | Use cluster-aware analysis and source-specific primary evidence for any external claim. |

No external validation, customer interview, sponsor, employer endorsement or realized financial outcome is claimed in this package.
