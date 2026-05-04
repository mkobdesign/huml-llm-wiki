---
type: signal
tags: [spo2, respiratory, opioid, mat, sleep-apnea, biometric]
sources: ["Huml Health Clinical Evidence Brief (internal, 2025)", "Chung et al. 2022 (10.5664/jcsm.9730)", "Khanna et al. 2020 (PMC7467153)", "Walker et al. 2007 (PMC1978331)"]
last-updated: 2025-01-27
---

# SpO₂ / Respiratory Monitoring

## Summary
Blood oxygen saturation (SpO₂) measured continuously via wearable PPG provides a respiratory trend signal that is particularly clinically relevant for **opioid use disorder (OUD) and patients on medication-assisted treatment (MAT)**. Chronic opioid use is associated with both obstructive and central sleep apnea, ataxic breathing, and nocturnal hypoxia. SpO₂ trend data supports clinician awareness of respiratory and sleep-quality patterns in this population — most usefully as a longitudinal trend, not as an acute alerting signal.

For huml, SpO₂ is a population-specific signal: high value for OUD/MAT, lower value for alcohol or stimulant cohorts. It also pairs naturally with [sleep](sleep-quality-regularity) data since the cleanest SpO₂ window is overnight.

## Details

### Evidence
- **Chung et al. (2022):** Chronic opioid use significantly associated with sleep apnea and nocturnal hypoxia.
- **Khanna et al. (2020, PMC7467153):** International prospective trial — continuous oximetry is a clinically valid data stream for monitoring respiratory trends in patients on opioid therapy.
- **Walker et al. (2007):** Chronic opioids associated with central sleep apnea and ataxic breathing — SpO₂ as monitoring input for MAT and pain-management populations.

### Clinical phenomena SpO₂ surfaces
- Opioid-induced respiratory depression patterns (nocturnal desaturation events)
- Central and obstructive sleep apnea (highly prevalent on MAT)
- Ataxic breathing patterns associated with chronic opioid use

## Clinical Significance in Recovery
- **MAT safety surveillance:** Patients on methadone or high-dose buprenorphine have elevated sleep apnea risk; SpO₂ trends inform dose adjustment conversations.
- **Overdose adjacency:** While huml is *not* an overdose-prevention device, sustained nocturnal desaturation patterns are a clinically meaningful flag.
- **Population specificity:** Less useful for alcohol/stimulant cohorts — clinicians should know SpO₂ is OUD/MAT-targeted.

## Baseline & Anomaly Detection Notes
- Wrist-PPG SpO₂ has known accuracy limitations vs. clinical pulse oximetry — it is a **trend signal, not a diagnostic**.
- Best interpreted as overnight averages and desaturation-event counts over rolling windows.
- Combine with sleep stage data: desaturations during REM are higher-signal.
- Per [Clinical Decision Support Framing](../concepts/clinical-decision-support-framing), thresholds are clinician-configured against personal baseline.

## huml Relevance
SpO₂ is a niche-but-defensible signal: it gives huml a credible OUD/MAT story for [FQHC deployment](../concepts/fqhc-deployment-context) and post-MAT-induction monitoring. For non-OUD populations, it should be deprioritized in clinician-facing dashboards to reduce noise. Pairs with [sleep regularity](sleep-quality-regularity) as a unified "night signature."

## Related Pages
- [Sleep Quality & Regularity](sleep-quality-regularity) — co-window night signal
- [HRV](heart-rate-variability) — nocturnal autonomic signal also captured during sleep
- [FQHC Deployment Context](../concepts/fqhc-deployment-context) — many FQHC SUD patients are on MAT
- [Clinical Decision Support Framing](../concepts/clinical-decision-support-framing) — clinician-configured thresholds
