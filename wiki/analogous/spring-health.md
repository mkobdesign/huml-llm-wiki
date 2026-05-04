---
type: analogous-product
tags: [employer-benefits, machine-learning, matching-algorithm, mental-health]
sources: ["William Blair Healthcare Mosaic, July 24, 2024"]
last-updated: 2026-04-29
---

# Spring Health

## Summary
Spring Health (founded 2016, NYC) sells "Precision Mental Healthcare" to employers and health plans. Collects symptom, family history, SDOH, preference, and demographic data per member; matches against ML models trained on hundreds of thousands of comparable members to recommend a care plan. Care navigators (humans) then route members to coaching, meditation, therapy, medication, or specialty services. ~2M employees worldwide have access. Raised $71M Series D in April 2023.

## Details
ML-as-triage thesis: the platform is opinionated about *which* care modality fits *which* member, vs. just listing therapists. Care navigators are the human-in-the-loop. Distinct from Lyra (tiered menu) and Headway (marketplace) by its prescriptive ML matching layer.

## UX Patterns Observed
- Comprehensive intake → ML-derived care plan → human navigator handoff. Three-stage funnel.
- Member symptom + SDOH + preference data as the model input — explicitly multi-modal, not just self-report severity.
- Outcome tracking baked in (precision-medicine framing).

## What huml Could Borrow / Avoid
- **Borrow:** the **precision** framing. huml's biometric baseline + composite [Recovery Stability Index](../product/recovery-stability-index) is structurally the same pitch as Spring Health's Precision Mental Healthcare — "we know which intervention this individual needs based on data, not on self-report." Reuse the language.
- **Borrow:** care-navigator-as-mandatory-layer. Spring Health's defense against "AI replaces clinicians" critique is that a human navigator is always the routing decision-maker. huml's analog: the [Recovery Coach](../entities/recovery-coach) and [Case Manager](../entities/case-manager) as required human-in-the-loop. See [Clinical Decision Support Framing](../concepts/clinical-decision-support-framing).
- **Avoid:** purely employer-channel GTM. Spring Health competes head-on with Lyra, Modern Health, Headspace for HR-leader attention.

## Related Pages
- [William Blair BH Mosaic 2024](../research/william-blair-bh-mosaic-2024)
- [Lyra Health](../analogous/lyra-health), [Modern Health](../analogous/modern-health) — closest comps
- [Recovery Stability Index (RSI)](../product/recovery-stability-index) — huml's analog precision-care construct
- [Clinical Decision Support Framing](../concepts/clinical-decision-support-framing) — same human-in-loop principle
