# Research Progress

Snapshot: 2026-12-02. Statuses are intentionally conservative.

Phase 4 decision: **NO GO for State Receipt Lite implementation or standalone investment; conditional validation only with an OEM sponsor.**

| Acceptance criterion | Status | Evidence / limitation |
|---|---|---|
| 150 unique traceable owner observations; target 500+ | PASS / LIMIT | 150 traceable public observations after Phase 3; 75 new rows focused on non-charging; not representative; 300–500 stretch target blocked by source quality/access limits |
| Broad global manufacturer coverage | PASS / PARTIAL DEPTH | 51 brands in the tracker and 40+ represented across evidence; deep verification remains uneven |
| German and European market analysis | PASS | ADAC, BNetzA, AFIR, German OEM/provider sources, German forums and store reviews |
| Chinese EV innovation analysis | PARTIAL | Chinese-language discovery and selected Tesla China/BYD/NIO evidence; not a full 13-brand deep audit |
| Multilingual owner/forum research | PASS / PARTIAL DEPTH | English, German, Chinese, Korean, Japanese, French, Spanish and Serbian signals represented; English/German remain deepest |
| OEM manuals and application feature research | PASS | BMW, Audi, VW, Tesla, Hyundai, Kia, Porsche, Mercedes-Benz, Ford, BYD, Škoda sources |
| Charging-provider feature research | PASS | IONITY, Fastned, Aral pulse, EnBW, MB.CHARGE, ChargePoint, EVgo, Tesla, PlugShare and others |
| Academic and independent research | PASS | Reliability, user-experience, J.D. Power, ADAC, Which?, CEC and ChargeX evidence |
| Complete EV customer journey analysis | PARTIAL | All stages mapped; evidence density varies by stage |
| Small overlooked problem investigation | PASS | Session-state desync, support ownership, evidence assembly, stale availability, digital-key recovery, OTA/app sync, ownership transfer and fleet workflow gaps identified |
| Commercial competitor duplication audit | PASS | ABRP, PlugShare, Chargeprice, evcc, Smartcar, Enode, OEM and CPO features reviewed; broad CHARGE//RESOLVE rejected |
| Open-source duplication audit | PARTIAL | evcc and OCPP DebugKit verified; broader GitHub sweep pending |
| Patent landscape investigation | PARTIAL | 19 additional patent/application and standards/academic signals reviewed; no legal opinion or exhaustive classification search |
| API and data availability validation | PASS | BNetzA, OCM, AFIR/NAP, OCPI/OCPP, Smartcar/Enode evidence recorded; terms/SLAs remain partly unknown |
| Technical feasibility analysis | PASS | Field-level matrix and failure-mode matrix completed |
| Regulatory applicability review | PARTIAL | GDPR, Data Act, AFIR, EAA, UNECE context mapped; counsel required |
| Accessibility assessment | PARTIAL | Physical and digital constraints sourced; live site-data coverage unverified |
| Commercial viability assessment | PARTIAL | Owners, buyers, KPIs and integration points proposed; cost data unavailable |
| Existing concept falsification | PASS | Red-team found substantial duplication and narrowed the wedge |
| New opportunity discovery | PASS | State Receipt Lite, digital-key recovery, workshop symptom diary and handover privacy receipt emerged; broad CHARGE//RESOLVE and generic passport were narrowed or rejected |
| Top five opportunity deep dives | PASS | See `opportunities/top_5_deep_dives.md` and `opportunities/top_5_commercial_opportunities.md` |
| Human validation plan | PASS | See `validation/interview_plan.md` and `survey_questions.md` |
| German automotive employer relevance | PARTIAL | Ecosystem mapping completed; internal roadmaps/teams not inferred |
| Independent red-team review | PASS | Phase 4 invalidated generic State Receipt Lite; sponsor-led validation exception only |
| Evidence quality audit | PASS | See `validation/evidence_quality_audit.md` |
| Build-versus-abandon recommendation | PASS | Phase 4 NO GO for implementation; sponsor-led validation exception only |
| Phase 4 OEM competitive audit | PASS | 16 official OEM apps reviewed; generic command receipt substantially invalidated |
| Phase 4 quantitative problem extraction | PASS | 99 topical rows; 98 problem rows; 24 remote-command failure, 15 stale-state, 30 conflicting-telemetry rows |
| Phase 4 technical architecture | PASS | Evidence-plane architecture and failure-state model documented; production event contract absent |
| Phase 4 commercial sensitivity model | PASS / LIMIT | Conservative/base/optimistic planning model; no OEM cost or buyer baseline |
| Phase 4 final investment decision | PASS | 56/100; NO GO below threshold; sponsor-led validation exception only |

## Pass checkpoints

### Pass 1 — broad discovery

Observed recurring friction in charging availability, authentication, payment, session state, support routing, and app reliability across Germany, Europe, the US, China, Korea, Japan, and France.

### Pass 2 — deep audit

Verified that OEMs and CPOs already provide route planning, preconditioning, scheduling, charging history, receipts, Plug & Charge, and network-specific recovery. The gap is cross-network and cross-owner evidence continuity.

### Pass 3 — adversarial validation

Patents, open-source tooling, commercial products, standards, OEM support and multilingual owner evidence were used to challenge novelty. Broad CHARGE//RESOLVE was rejected because enterprise platforms and network operators already diagnose, recover and route incidents within their controlled domains. The surviving wedge is a read-only, confidence-labeled cross-network evidence handoff. A service/repair/OTA evidence passport is a credible non-charging alternative, but it needs a named commercial buyer.

### Pass 4 — micro-innovation hunt

Added 75 observations focused on non-charging workflows, challenged charging handoff and service passport against OEM apps, suppliers, third parties, open source, academic work, standards and prior art, and compared 15 small features. The best new candidate is a vehicle-state freshness and command-result receipt: a small app-native evidence feature, not a dashboard.

## Next checkpoint

Before any build: complete 15–20 neutral interviews, 3–5 controlled walkthroughs, one named OEM/dealer/fleet/CPO buyer, and one permitted read-only data contract. The 300–500 observation stretch target remains open because additional public complaints are increasingly duplicate, low-context or inaccessible.

### Pass 5 — State Receipt Lite invalidation

The 16-OEM audit found command history, success/failure notifications, last-known state, timestamps and status flows already distributed across OEM apps. The feature is invalidated as a generic product. The weighted score is 56/100: customer evidence 17/25, differentiation 8/20, technical feasibility 14/20, commercial value 10/20, integration 4/10, regulatory/security 3/5. No prototype was built because the differentiation and integration gates failed.

### Pass 6 — Commercial opportunity discovery

Audited 40 mixed provider/workflow/prior-art register entries, reused the 150-row evidence ledger, extracted the Phase 5-relevant signals, mapped buyers and workflows, and listed 24 public Bavaria organizations without outreach. The workshop symptom diary / intermittent-fault evidence recorder is the only candidate above the conditional-validation threshold at 71/100. No buyer demand, willingness to pay, baseline, interview or production integration has been established. The final decision is **CONDITIONAL GO for validation only**; the portfolio remains **NO GO for implementation or standalone investment**.

Phase 5 evidence and decision files: `research/phase5_competitor_intelligence_register.md`, `research/phase5_comparative_opportunity_matrix.md`, `research/phase5_commercial_models.md`, `research/phase5_technical_feasibility.md`, `data/phase5_problem_evidence_register.csv`, `data/phase5_opportunity_scores.csv`, `data/phase5_bavaria_prospect_list.csv`, `validation/phase5_customer_interview_pack.md`, and `decision/phase5_final_investment_recommendation.md`.
