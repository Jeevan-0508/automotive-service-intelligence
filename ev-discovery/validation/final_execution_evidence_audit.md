# Final Employment Execution Loop — Evidence Audit

Audit date: 2026-12-02 (Europe/Berlin)

## Scope and method

Read-only audit of `ev-discovery` evidence artifacts only. The showcase and all
other workspace products were excluded. No new discovery, URL fetching,
credentials, outreach, or external service calls were used.

Inputs were `SOURCE_REGISTER.csv`, `data/owner_observations.csv`,
`data/problem_taxonomy.csv`, the Phase 4/5 evidence registers, and the decision,
progress, and validation documents. Checks covered:

1. source/observation referential integrity and access metadata completeness;
2. exact-URL reuse and source-family dependency within owner clusters;
3. severity vocabulary and cross-register normalization;
4. declared-versus-expanded observation counts; and
5. claim-to-evidence traceability and explicit negative evidence.

## Findings

### 1. Source access metadata — traceable, but not independently verifiable

- `SOURCE_REGISTER.csv` has 121 unique source IDs; every row has a URL and
  `date_accessed` (73 dated 2026-12-01, 48 dated 2026-12-02).
- The register has no structured HTTP/access status, retrieval timestamp,
  snapshot or content hash, paywall/login state, or machine-verifiable
  availability field. `evidence_quality` and free-text `notes` are not access
  verification.
- All 150 owner rows have a source ID and source URL, and all 150 source IDs
  resolve to the canonical register. However, only 17/150 owner URLs exactly
  match the URL stored for their source ID; 133/150 depend on source-family or
  landing-page indirection. This is usable traceability, not proof that each
  cited observation was accessible on the audit date.
- Six duplicate URL pairs exist in the source register, including repeated
  Phase 3/4/5 records for the same Porsche, Mercedes, Mercedes API, Smartcar,
  UNECE, and Reddit URLs. They should be treated as reused evidence, not six
  independent sources.

### 2. Owner-observation clusters — material dependency and duplication

- The ledger contains 150 rows across 39 declared duplicate clusters. 33/39
  clusters reuse a source ID within the cluster; because several source IDs
  represent source families, this is a dependency signal rather than proof of
  duplicate text.
- 10 exact owner-URL groups contain 27 rows. Within clusters, five clusters
  contain exact URL reuse across 22 rows. The most material examples are:
  `CL-ACCESS-P3-01` (4 rows from 1 Reddit URL), `CL-STATUS-01` (6 rows from 5
  URLs, including repeated app-store evidence), `CL-PAYMENT-01` (5 rows from 4
  URLs), `CL-RENT-P3-01` (4 rows from 2 URLs), and `CL-OWN-P3-02` (3 rows from 2
  URLs).
- `CL-SYNC-01` (11 rows), `CL-OTA-01` (8), and `CL-OTA-P3-02` (6) are broad
  multi-provider clusters, but their rows remain public-report signals, not
  independent prevalence samples. The existing negative-bias caveat is
  material and must remain attached to all derived counts.

### 3. Severity normalization — not normalized

The owner ledger uses six values: `C` 9, `H` 71, `M` 61, `L/M` 5,
`M/H` 3, and `Positive` 1. `Positive` is counterevidence, not a severity
level; `L/M` and `M/H` are unresolved bands. No legend defines `C`, `H`, `M`, or
how to map bands.

The same mixed vocabulary is repeated in Phase 4 summaries, while the problem
taxonomy uses `H`, `H/C`, and `M/H`, and Phase 5 uses prose such as “medium to
high” and “high if…”. Cross-artifact severity comparisons therefore are not
reproducible. The positive counterexample (`OBS-075`) is present and must not
be folded into a failure severity.

### 4. Count and claim-to-evidence gaps

- Phase 4 range expansion reconciles six theme counts, but two do not: `OTA
  state` declares 34 and expands to 35 IDs; `climate/preconditioning`
  declares 25 and expands to 24 IDs. The register has 213 theme references but
  only 98 unique observations, so theme totals are intentionally non-additive.
- Phase 5 rows `P5-001` through `P5-006` reconcile when compact ranges are
  expanded. `P5-007` stores a textual count (`1 clear fleet maintenance
  signal`) instead of a numeric field, and `P5-008` stores a Phase 4 theme
  summary rather than atomic observation IDs. Those rows are not fully
  machine-auditable.
- The workshop-diary score of 71/100 is a directional synthesis. Its 8
  repair/rework signals are explicitly proxy-only; the repository contains no
  repair-order linkage, measured baseline, buyer commitment, willingness-to-pay
  evidence, or workflow pilot. This supports validation only, not an execution
  or commercial outcome claim.
- The evidence supports incumbent capability and recurring public complaints,
  but not a claim that a new receipt/handoff layer reduces support contacts,
  improves first-visit resolution, or has access to a production OEM/CPO event
  ledger. The required sponsor, permitted read-only data contract, interviews,
  and baseline remain absent by the repository's own decision files.
- “German automotive employer relevance” is explicitly only `PARTIAL`; the
  workspace maps an ecosystem but does not evidence internal employer roadmaps,
  team ownership, a vacancy-specific fit, or an employment outcome.

## Quality-check results

| Check | Result | Evidence |
|---|---|---|
| Unique owner IDs | PASS | 150 rows / 150 unique IDs |
| Owner required linkage fields | PASS | 150/150 have source ID, source URL, cluster, and severity |
| Owner source IDs registered | PASS | 150/150 resolve to `SOURCE_REGISTER.csv` |
| Source register required access fields | PASS/LIMIT | 121/121 have URL and access date; access was not independently verified |
| Exact owner-to-register URL match | LIMIT | 17/150 exact; 133 use source-family/landing-page indirection |
| Phase 4 count reconciliation | FAIL | 2 of 8 theme rows mismatch after range expansion |
| Phase 5 atomic count reconciliation | LIMIT | P5-007 and P5-008 are non-atomic; P5-001–006 reconcile |
| Severity normalization | FAIL | Mixed bands plus `Positive`; no canonical legend |
| Dangling `SRC-*` references in `ev-discovery` | PASS | None found in the pre-report Markdown/CSV scan |

## Audit conclusion

The workspace is suitable as a bounded, caveated research evidence base for
the final employment execution loop. It is not suitable for independent
prevalence, severity-rate, buyer-demand, production-access, or employment-
outcome claims. Preserve the current negative findings: public-report bias,
source reuse, missing buyer validation, missing baselines, incomplete access
verification, and no proprietary or production data access.

Changed path: this report only. The showcase directory was not modified or used
as evidence.
