---
type: signal
tags: [sleep, circadian, relapse-risk, biometric, regularity]
sources: ["Huml Health Clinical Evidence Brief (internal, 2025)", "Conroy et al. 2022 (PMC9086148)", "Lunsford-Avery et al. 2022, Sci Reports", "Brower 2010 (PMID 19910125)", "Angarita et al. 2020 (PMC7395935)", "Hasler et al. 2015 (PMC4041815)"]
last-updated: 2025-01-27
---

# Sleep Quality & Regularity

## Summary
Sleep disturbance is among the most robust clinical correlates of relapse across **every** substance type. The critical insight from recent research is that **regularity matters more than duration**: intraindividual variability in total sleep time was associated with **3.55× higher odds of relapse** (Conroy et al., 2022). The Sleep Regularity Index (SRI) independently predicted AUD relapse (Lunsford-Avery et al., 2022). Sleep is bidirectional with substance use — particularly opioids, where persistent sleep problems during abstinence significantly increase OUD relapse risk.

For huml, sleep is the second-most-evidence-supported signal after [HRV](heart-rate-variability), with the advantage that sleep timing and regularity are *behaviorally interpretable* — clinicians and patients understand "your sleep schedule has shifted by 2 hours" without needing to translate physiology.

## Details

### Evidence hierarchy
- **Conroy et al. (2022, PMC9086148):** Greater intraindividual variability in total sleep time → **OR 3.55** for relapse. The headline statistic for sleep monitoring in SUD.
- **Lunsford-Avery et al. (2022, Scientific Reports):** Low Sleep Regularity Index (SRI) independently associated with AUD relapse.
- **Brower (2010, PMID 19910125):** Sleep disturbance is a *universal* relapse risk factor across all SUD categories — not substance-specific.
- **Angarita et al. (2020):** Crosstalk between sleep and OUD — sleep problems both cause and result from opioid use; persistent abstinence-period sleep issues significantly raise relapse risk.
- **Hasler et al. (2015):** Circadian rhythm disruption is associated with neurobiological vulnerability in addiction.

### What "regularity" actually means
- **Sleep Regularity Index (SRI):** quantifies how consistent the timing of sleep is across days (0–100 scale). SRI captures behavioral routine stability that duration alone misses.
- A patient sleeping 7 hours every night from 11pm–6am has high regularity. A patient sleeping 7 hours but from 11pm one night and 4am the next has low regularity — and high relapse risk.

## Clinical Significance in Recovery
- **Routine collapse precedes relapse:** Sleep timing irregularity often precedes overt use; capturing it is a leading indicator.
- **Universal across substances:** Unlike SpO₂ (opioid-specific) or stimulant-driven tachycardia, sleep applies to alcohol, opioids, stimulants, cannabis, and polysubstance.
- **Behaviorally interpretable:** "Your sleep schedule shifted" is a phrase clinicians and patients can act on — lower interpretation friction than HRV.
- **OUD bidirectionality:** For patients on MAT, sleep disturbance during abstinence is a well-established relapse antecedent.

## Baseline & Anomaly Detection Notes
- Build a personalized SRI baseline over the first 14–28 days.
- Track multiple dimensions: total sleep time, sleep onset time, wake time, sleep efficiency, deep/REM proportions.
- The strongest signal is *variability around the personal baseline*, not absolute values.
- Combine with [HRV](heart-rate-variability) (nocturnal HRV is computed during sleep anyway) and [SpO₂](spo2-respiratory) for a unified "night signature."

## huml Relevance
Sleep should be the second-tier headline metric (after HRV) in any huml clinical or commercial pitch — the OR 3.55 statistic is concrete, memorable, and substance-agnostic. Sleep regularity is also the most patient-legible signal: surfacing "your sleep schedule drifted" in the daily wellness report is more actionable for the patient than HRV figures. For [recovery coaches](../entities/recovery-coach), sleep timing is a natural conversation starter that doesn't require physiology training to interpret.

## Related Pages
- [Heart Rate Variability](heart-rate-variability) — co-located signal during sleep window
- [SpO₂ / Respiratory](spo2-respiratory) — completes the "night signature" for opioid populations
- [Conroy 2022 — Sleep Variability & Relapse](../research/conroy-sleep-variability-relapse-2022) — OR 3.55 study
- [Self-Report Insufficiency](../concepts/self-report-insufficiency) — sleep regularity is hard to self-report accurately
- [Recovery Coach](../entities/recovery-coach) — uses sleep changes as outreach trigger
