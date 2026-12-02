# Top Five Deep Dives

## 1. Cross-network incident handoff and evidence bundle — 70/100

**User:** EV driver whose session fails, stalls, or produces conflicting states.  
**Job:** “Tell me what happened, who can fix it, and send them the evidence without making me repeat the story.”  
**Evidence:** OBS-007, 010, 014–021, 023–031; SRC-001–003, SRC-029–032; provider and red-team audits.  
**Existing solutions:** network-specific support, receipts, reports, ChargeX taxonomy, OCPP signed meter-value guidance.  
**Gap:** no verified universal cross-owner bundle; roaming dispute flows ask users to assemble screenshots, receipts and photos manually.  
**Data:** station identity, timestamps, app/vehicle state, CPO status/error, auth method, receipt/CDR, user narrative.  
**Integration:** independent local evidence + optional user-authorized vehicle/CPO integrations; OEM/CPO cooperation improves accuracy.  
**KPI:** time to correct owner, repeat-contact rate, successful recovery/alternate-route rate, dispute-resolution time, evidence completeness.  
**Risks:** privacy, stale data, wrong owner, unsafe troubleshooting, missing CPO access.

## 2. Connected-vehicle service/repair/OTA evidence passport — 59/100

**User:** buyer, dealer, warranty administrator, fleet operator or owner transferring a connected vehicle.  
**Job:** “Show me what changed, what was repaired, what is still unresolved, and what data/key access must be transferred or revoked.”  
**Evidence:** Phase 2 observations on ownership transfer, OTA regressions, service transparency and app/vehicle mismatch; EU Data Act and OEM data-access context.  
**Existing solutions:** OEM service portals, dealer records, vehicle-history services and marketplace reports.  
**Gap:** records are fragmented, buyer authorization is inconsistent, and a neutral provenance-preserving handoff is not established across brands.  
**Data:** user-authorized service events, campaign/recall status, OTA version/change log, diagnostic evidence, key/profile revocation, odometer and ownership-transfer timestamps.  
**Buyer gate:** must secure a named paying workflow; a generic owner dashboard is not enough.  
**Recommendation:** investigate only as a buyer-specific evidence export, never as an unsupported claim of complete vehicle history.

## 3. Explainable failure cause and next action — 56/100

**Evidence:** ChargeX MRECs show the domain has recurring failure classes; owner reports show opaque or generic states.  
**Gap:** taxonomy exists, but deployment and cross-network availability are unclear.  
**Recommendation:** build only as an uncertainty-aware layer over available evidence; never infer safety-critical causes.

## 4. Departure-readiness confidence — 54/100

**Evidence:** Hyundai/VW/Audi/Tesla/Kia/Wallbox document scheduling and conditioning.  
**Gap:** users still need to know whether the car will actually be ready when required.  
**Constraint:** schedules, vehicle state, wallbox state, tariff and connectivity are separate.  
**Recommendation:** validate a read-only confidence check with explicit exceptions before considering commands.

## 5. Cross-roaming tariff and receipt reconciliation — 57/100

**Evidence:** IONITY, Fastned, Aral, Mercedes and Škoda expose different invoice/history channels and delays.  
**Gap:** user or fleet must reconcile provider, roaming and payment records.  
**Recommendation:** focus on evidence portability and clear ownership; do not promise authoritative billing correction.

## Deferred: physical fit/accessibility confidence — 44/100

**Evidence:** accessibility guidance and charger-fit prior art show cable reach, geometry and site conditions matter.  
**Gap:** maps rarely hold current, structured geometry and individual needs.  
**Recommendation:** only pursue after site-data and disabled-user validation; show unknowns prominently.
