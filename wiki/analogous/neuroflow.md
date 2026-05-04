---
type: analogous-product
tags: [measurement-based-care, behavioral-health-it, outcomes, engagement, ehr-integration]
sources: ["William Blair Healthcare Mosaic, July 24, 2024"]
last-updated: 2026-04-29
---

# NeuroFlow

## Summary
NeuroFlow is a behavioral health technology and infrastructure provider that focuses on measurement-based care (MBC) — embedding validated assessments (PHQ-9, GAD-7, etc.) into primary-care and BH workflows so clinicians get standardized outcome data over time. Acquired **Owl** in 2024 to extend feedback-informed care across more healthcare settings. William Blair's framing: NeuroFlow is now "the unparalleled market leader in behavioral health measurement and engagement."

## Details
- MBC is the layer that converts subjective clinician notes into longitudinal numeric outcomes — the prerequisite for value-based contracts.
- Owl was a measurement-based-care vendor independently; combining gives NeuroFlow both the engagement (NeuroFlow's strength) and the assessment-administration (Owl's strength) layers.
- Buyers: health systems and large BH provider organizations.

## UX Patterns Observed
- Validated assessments delivered to patients between visits (often via SMS/app), results summarized for clinician.
- Trend lines, not single snapshots — the 12-week PHQ-9 trajectory is the unit of clinical decision-making.
- Engagement nudges on top of measurement to maintain response rates.

## What huml Could Borrow / Avoid
- **Borrow:** the assessment-trend UX directly maps to huml's biometric-trend UX. Side-by-side display of PHQ-9 trend + HRV/sleep trend would be a powerful clinical screen — and matches the [PHQ-9 / GAD-7](../concepts/phq9-gad7-assessments) anchoring concept already in the wiki.
- **Borrow:** between-visit cadence. NeuroFlow is the closest analog for *what* huml looks like to a clinician (a continuous outcome stream they consult, not real-time alarms).
- **Borrow:** value-based-care positioning — measurement-based care is *the* prerequisite for risk-bearing payer contracts. Same argument applies to huml's [RSI](../product/recovery-stability-index).
- **Consider:** integration partnership rather than replication. NeuroFlow + huml could be a complementary stack (assessments + biometrics).

## Related Pages
- [William Blair BH Mosaic 2024](../research/william-blair-bh-mosaic-2024)
- [PHQ-9 & GAD-7 Validated Assessments](../concepts/phq9-gad7-assessments) — measurement-based care is the workflow that delivers these
- [Recovery Stability Index (RSI)](../product/recovery-stability-index) — biometric analog to MBC trend
- [Value-Based Care Transition](../concepts/value-based-care-transition)
