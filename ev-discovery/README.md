# EV Discovery — Global Automotive Research

Status: **PHASE 5 CONDITIONAL GO — VALIDATION ONLY**  
Research snapshot: 2026-12-02 (Europe/Berlin)

Phase 5 decision: **CONDITIONAL GO for a bounded workshop validation only.** The portfolio and State Receipt Lite remain **NO GO for implementation or standalone investment**.

This workspace contains an evidence-led investigation into EV ownership, charging, automotive software, interoperability, workshop evidence handoffs, accessibility, and data feasibility. It is a research artifact, not a product implementation, legal opinion, patent-clearance opinion, or claim of global novelty.

## Current evidence boundary

- 150 traceable public owner observations are now logged after Phase 3, including 75 new rows focused on non-charging workflows. They are not a population sample and must not be interpreted as failure rates.
- 40+ automotive brands are listed for coverage tracking; only a subset has been deeply verified in this snapshot.
- 25+ charging and mobility providers are tracked; provider-level depth is uneven.
- Languages actively searched: English, German, Chinese, Korean, Japanese, and French. Coverage is multilingual, while detailed owner-observation depth remains strongest in English and German.
- Six research stages are documented: broad discovery, deep feature/data audit, adversarial duplication/red-team review, Phase 2 non-charging/competitor/patent challenge, Phase 3 automotive micro-innovation hunt, and Phase 4 State Receipt Lite invalidation. Phase 5 commercial opportunity discovery is now documented as a validation-only conditional gate.

## Leading research conclusion

Generic route planning, charging maps, charge scheduling, Plug & Charge, basic charging history, and network-specific support are already widely implemented. Phase 3 also found that broad “diagnose and remotely recover any charging failure” and generic service-history passports are crowded. The strongest new micro-innovation is a **vehicle-state freshness and command-result receipt**: show what was requested, what the vehicle acknowledged, when it was observed, and when it became stale. The charging incident handoff remains a separate conditional partner track. These are inferences from the evidence, not novelty claims.

Phase 4 invalidation gate: State Receipt Lite scored 56/100 and remains closed for implementation. Phase 5 compared five commercial directions against 40 providers and found the best surviving candidate to be a manual-first workshop symptom diary / intermittent-fault evidence recorder, scoring 71/100. This is a validation exception only: two workshop sponsors, one warranty administrator, real-case baselines and a >=20% pre-registered improvement are required before any product work.

## How to read the files

- `SOURCE_REGISTER.csv` is the canonical source ledger.
- `data/owner_observations.csv` contains paraphrases only; no personal identifiers or copied articles.
- Every substantive claim in the reports uses a source ID or a direct URL that also appears in the source register where practical.
- Evidence labels: `verified` = directly documented by an accessible source; `observation` = public user report; `inference` = analyst synthesis; `hypothesis` = unvalidated question; `blocked` = evidence inaccessible or insufficient.

## Explicit non-goals

No repository publication, user contact, survey submission, paid API signup, credential collection, vehicle command, safety-critical control, or production integration was performed.
