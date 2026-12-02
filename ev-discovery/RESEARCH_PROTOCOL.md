# Research Protocol

## Objective

Identify overlooked, recurrent EV ownership problems that could be addressed by a practical OEM-integrable software feature, while rejecting ideas that are already solved adequately or require unavailable data.

## Method

1. Broad discovery without commitment to the six seed concepts.
2. Source verification, language and region tagging, and deduplication.
3. Owner-observation mining with paraphrase-only capture.
4. OEM, charging-provider, commercial, open-source, patent, standards, API, accessibility, and regulatory audit.
5. Contradictory-evidence and red-team review.
6. Opportunity scoring with explicit penalties and unanswered questions.
7. Recommended human validation before any build decision.

## Evidence rules

- Prefer primary sources for product behavior, standards, regulations, manuals, and API capabilities.
- Treat forum, store, Trustpilot, and Reddit posts as observations, not prevalence estimates.
- Separate released, announced, prototype, patent, and unknown status.
- Record region, vehicle/model-year, software/contract dependency, and data freshness where visible.
- Do not infer vehicle model, location, or severity when the source does not state it.
- Do not claim global uniqueness or freedom to operate.
- Preserve negative findings, positive counterexamples, and access limitations.

## Observation schema

`observation_id, language, source_type, observed_date, country_signal, manufacturer_model, software_version, provider, journey_stage, category, paraphrased_summary, severity, workaround, frequency_evidence, evidence_quality, duplicate_cluster_id, source_id, source_url`

## Opportunity scoring

Base score out of 100:

- Verified customer pain 20
- Frequency/recurrence 10
- Existing-solution gap 20
- Technical feasibility 15
- Data availability 10
- OEM integration feasibility 10
- Commercial value 10
- German automotive relevance 5

Penalties are applied for duplication, proprietary-data dependence, unsupported safety assumptions, high integration complexity, weak evidence, regulatory uncertainty, and unrealistic partnerships. Scores are directional evidence summaries, not investment valuations.
