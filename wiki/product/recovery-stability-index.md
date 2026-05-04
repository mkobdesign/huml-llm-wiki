---
type: product-surface
tags: [composite-score, clinical-decision-support, value-based-care, dashboard]
sources: ["sources/Pretaa_Updated.pdf — Pretaa / Huml Health Investment Memo"]
last-updated: 2026-04-30
---

# Recovery Stability Index (RSI)

## Summary
The Recovery Stability Index (RSI) is Huml's unifying clinician-facing composite score that combines HRV, sleep, stress, SpO2, and routine/circadian signals into a single number. It is positioned as the artifact that (a) supports intake risk segmentation, (b) enables daily flagging for clinician review, (c) drives data-driven timing of step-downs across [ASAM levels of care](../concepts/asam-levels-of-care), and (d) underwrites value-based-care contracts and audit-ready quality reporting. RSI is the clinical companion to the patient-facing [Hummel Score](hummel-score) — same multi-signal substrate, different audience.

## Details

### Inputs
- **HRV** ([heart-rate-variability](../signals/heart-rate-variability)) — autonomic regulation; nightly RMSSD/frequency-domain
- **Sleep** ([sleep-quality-regularity](../signals/sleep-quality-regularity)) — duration, efficiency, midsleep drift, regularity index
- **Stress** — composite; HRV-derived plus HR reactivity
- **SpO2** ([spo2-respiratory](../signals/spo2-respiratory)) — nocturnal hypoxemia signal especially relevant to OUD/MAT
- **Routine/Circadian** — bedtime drift, midsleep stability, regularity

Voice biomarkers and HR are referenced separately in the broader platform, but RSI as defined in the memo is the five-signal composite above.

### Use Cases
1. **Intake risk segmentation** — first 7-14 days establish baseline; cohort-level risk tiering at admission
2. **Daily clinician review queue** — RSI delta from personal baseline drives caseload prioritization
3. **Step-down timing** — objective data to defend 2.5 → 2.1 → OP transitions vs. subjective "how are you feeling today?"
4. **Value-based contracts** — outcome layer payers can underwrite
5. **Accreditation reporting** — audit trail for Joint Commission, state BSAS

### Relationship to Other Surfaces
- **[Hummel Score](hummel-score)** — patient-facing gamified score; RSI is the clinical sibling
- **[AMA Prediction](ama-prediction)** — separate 120-datapoint model focused on AMA risk; RSI is the broader clinical state metric
- **[Care Team Dashboard](#)** — RSI is the primary sort key

## huml Relevance
RSI is the load-bearing clinical artifact in Huml's pitch to (a) clinicians who need a single number to act on, (b) payers who need an outcome metric to contract against, and (c) accreditors who need defensible reporting. Design implication: RSI must be explainable down to its constituent signals — clinicians will not trust a black-box composite. UX must support drill-down from RSI → which signal moved → which day(s) → patient context.

## Related Pages
- [Hummel Score](hummel-score) — patient-facing companion score
- [AMA Prediction](ama-prediction) — separate predictive model
- [Heart Rate Variability](../signals/heart-rate-variability)
- [Sleep Quality & Regularity](../signals/sleep-quality-regularity)
- [SpO₂ / Respiratory](../signals/spo2-respiratory)
- [Clinical Decision Support Framing](../concepts/clinical-decision-support-framing)
- [Value-Based Care Transition](../concepts/value-based-care-transition)
