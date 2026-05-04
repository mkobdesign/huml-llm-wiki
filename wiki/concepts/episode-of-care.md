---
type: clinical-concept
tags: [episode-of-care, billing, asam, identity, continuity]
sources: ["Internal interview: Rachel (Apr 14, 2026)", "Customer interview: Tracy (Apr 16, 2026)"]
last-updated: 2026-05-02
---

# Episode of Care

## Summary
In US behavioral health, an **episode of care** is the clinical and billing unit covering a patient's continuous stay at one [ASAM level](asam-levels-of-care). Moving from detox (3.7) to residential (3.5) is a new episode; moving between facilities is a new episode; even moving between houses within the same operator can create a new Kipu medical record number. Each episode has its own authorization, billing cycle, and discharge planning artifact.

This is the structural reason huml's longitudinal biometric story is hard to deliver: the EMR treats each episode as a fresh patient, but the **biology is continuous**. huml's value depends on bridging episodes that the billing and EMR system insist on splitting.

## Details

### What changes between episodes
- New MRN in Kipu (often)
- New authorization request to payer
- New face sheet, biopsychosocial often re-collected
- Watch must be re-paired in huml because client appears as a new identity
- Daily report history doesn't follow the patient unless explicitly reconciled

### What stays the same
- Name, DOB, email
- Underlying biology (sleep architecture, HRV baseline, cravings, comorbid conditions)
- Family relationships and accountability structures
- Recovery goals

### Tracy's pain point (Alter)
Clients move between Alter's six houses (San Diego, San Juan, etc.). When they move, the new house doesn't see them in census, the watch is still paired to the old MRN, and reports go to a closed-out chart. Tracy has to email Jenna to fix it. This is a **direct symptom of the episode-of-care boundary**.

### Why this matters for the AMA-prediction algorithm
The AMA-prediction model relies on **120 datapoints over time**, with the strongest signal being **variability in baseline** (oscillation between high and low days, not a monotonic decline). If a patient is split into two episodes, the model loses the multi-week baseline it needs to detect oscillation. Episode-stitching is therefore not just a UX nicety — it is a prerequisite for the model's accuracy.

## huml Relevance
- **Engineering**: Identity reconciliation across MRNs is a foundational data-layer problem, not a UI problem.
- **Design**: When a client transitions, the care team should see one continuous timeline, not two truncated ones — even if Kipu sees two records.
- **Billing strategy**: Each episode is also a billing opportunity for huml's per-month subscription. The sales pitch ("5.6 extra UR days per month") implicitly assumes per-episode continuity huml doesn't yet fully provide.
- **Post-discharge**: The biggest episode boundary is discharge itself — and Huml Connect is precisely the bridge across that boundary.

## Related Pages
- [ASAM Levels of Care](asam-levels-of-care) — the schema that creates episode boundaries
- [Episode-of-Care Boundary Problem](../design/episode-of-care-boundary) — the design implications
- [Kipu Integration](../product/kipu-integration) — where the boundaries are technically enforced
- [Tracy Interview — Alter Apr 2025](../research/tracy-alter-interview-2025-04) — concrete pain example
- [AMA Prediction Algorithm](../product/ama-prediction) — depends on cross-episode continuity
